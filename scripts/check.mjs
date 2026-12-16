#!/usr/bin/env node
// Content and output checks (ZH + EN). Fails the build when:
//   1. the two languages differ in structure (ids, order, formulas, pseudocode, headings, links, list lengths);
//   2. the book does not place every article and mechanism page exactly once, or names a page that does not exist;
//   3. any rendered text keeps TeX or Markdown markup (checked on text with tags stripped, in every field);
//   4. an internal link, lab preset, source path or Lean link target leads nowhere;
//   5. a four-decimal number in a worked example is not one of the values in tests/fixtures/atg_vectors.json;
//   6. a private filesystem path or an unexpected file reaches dist/.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildSite} from './build.mjs';
import {mathHTML, inlineHTML} from '../web/lib.js';
import {LAB_PRESETS} from '../web/lab.js';
import {KNOWN_FIGURES} from '../web/diagrams.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = await buildSite();
const errors = [];
const fail = msg => errors.push(msg);
const exists = async rel => { try { await fs.access(path.join(root, rel)); return true; } catch { return false; } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---------- rendered-text residue ----------
const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const stripTags = s => decode(s.replace(/<[^>]+>/g, ''));
function residue(html) {
  const found = [];
  const noCode = html.replace(/<pre>[\s\S]*?<\/pre>/g, ' ').replace(/<code>[\s\S]*?<\/code>/g, ' ');
  const prose = noCode.replace(/<(span|div) class="math(?:-display)?">([\s\S]*?)<\/\1>/g, (_, _tag, inner) => {
    const text = stripTags(inner);
    const hit = text.match(/\\[A-Za-z]*|\$|[\uE000\uE001]/);
    if (hit) found.push(`math keeps "${hit[0]}" in "${text.slice(0, 60)}"`);
    return ' ';
  });
  const text = stripTags(prose);
  const hit = text.match(/\\[A-Za-z]+|\$|\*\*|[A-Za-z0-9)|]\^[{(\dA-Za-z]|_\{/);
  if (hit) found.push(`text keeps "${hit[0]}" near "${text.slice(Math.max(0, hit.index - 30), hit.index + 30)}"`);
  return found;
}
const plainResidue = text => (String(text ?? '').match(/\\[A-Za-z]+|\$|\*\*|`/) || [null])[0];

// ---------- routes ----------
function routeChecker(locale) {
  const articleIds = locale.articles.map(a => a.id), algIds = locale.algorithms.map(a => a.id), partIds = locale.book.parts.map(p => p.id);
  return href => {
    const [route, query = ''] = href.replace(/^#/, '').split('?');
    const [, head, id, extra] = route.split('/');
    const params = new URLSearchParams(query);
    if (extra !== undefined) return false;
    if (route === '/' || route === '') return true;
    if (['contents', 'algorithms', 'search'].includes(head)) return id === undefined;
    if (head === 'learn') return !id && (!params.has('goal') || Object.hasOwn(locale.learn, params.get('goal')));
    if (head === 'papers') return !id || data.papers.items.some(p => p.id === id);
    if (head === 'lab') return id === undefined && (!params.has('preset') || LAB_PRESETS.includes(params.get('preset')));
    if (head === 'part') return partIds.includes(id);
    if (head === 'algorithm') return algIds.includes(id);
    if (head === 'read') {
      const target = locale.articles.find(a => a.id === id), section = params.get('section');
      return Boolean(target) && (!section || target.toc.some(t => t.id === section));
    }
    return false;
  };
}
const hrefsOf = html => [...html.matchAll(/href="([^"]+)"/g)].map(m => decode(m[1]));

// ---------- per-language checks ----------
const vectors = JSON.parse(await fs.readFile(path.join(root, 'tests/fixtures/atg_vectors.json'), 'utf8'));
const fourDecimals = new Set();
(function collect(node) {
  if (typeof node === 'number') fourDecimals.add(node.toFixed(4));
  else if (Array.isArray(node)) node.forEach(collect);
  else if (node && typeof node === 'object') Object.values(node).forEach(collect);
})(vectors);

const ALG_TEXT_KEYS = ['intuition', 'input', 'output', 'conditions'];
const ALG_REQUIRED = ['id', 'title', 'kind', 'maturity', 'githubPath', 'labPreset', 'pseudocode', ...ALG_TEXT_KEYS];

async function checkLocale(locale, tag) {
  const routeExists = routeChecker(locale);
  const articleIds = locale.articles.map(a => a.id), algIds = locale.algorithms.map(a => a.id);
  if (new Set([...articleIds, ...algIds]).size !== articleIds.length + algIds.length) fail(`[${tag}] duplicate page ids`);

  // Book: every page placed exactly once, every ref resolves.
  const placed = locale.book.parts.flatMap(p => p.chapters.map(c => `${c.kind}:${c.ref}`));
  if (new Set(placed).size !== placed.length) fail(`[${tag}] book: a page is placed twice`);
  for (const part of locale.book.parts) {
    if (!part.id || !part.title || !part.intro || !part.chapters.length) fail(`[${tag}] book part ${part.id}: needs id, title, intro and chapters`);
    for (const ch of part.chapters) {
      const ok = ch.kind === 'article' ? articleIds.includes(ch.ref) : ch.kind === 'algorithm' ? algIds.includes(ch.ref) : false;
      if (!ok) fail(`[${tag}] book: unknown ${ch.kind} "${ch.ref}"`);
      if (!ch.title) fail(`[${tag}] book: chapter ${ch.ref} has no title`);
    }
  }
  for (const id of articleIds) if (!placed.includes(`article:${id}`)) fail(`[${tag}] article ${id} is not in book.json`);
  for (const id of algIds) if (!placed.includes(`algorithm:${id}`)) fail(`[${tag}] mechanism ${id} is not in book.json`);
  for (const text of [locale.book.title, ...locale.book.parts.flatMap(p => [p.title, p.intro, ...p.chapters.map(c => c.title)])]) {
    const hit = plainResidue(text);
    if (hit) fail(`[${tag}] book.json: plain-text field keeps "${hit}" in "${String(text).slice(0, 50)}"`);
  }

  for (const [id, goal] of Object.entries(locale.learn)) {
    for (const {article,section,until,task} of goal.steps) {
      if (!task || !Number.isInteger(section) || section<1 || section>until || !locale.articles.find(x => x.id === article)?.toc.filter(t => t.level === 2)[until-1])
        fail(`[${tag}] missing study step ${id}/${article}/${section}`);
    }
    if (!goal.papers.every(pid => data.papers.items.some(p => p.id === pid))) fail('Unknown paper in study path ' + id);
  }
  // Articles.
  for (const a of locale.articles) {
    if (!a.title || !a.summary) fail(`[${tag}] article ${a.id}: missing title or summary`);
    if (new Set(a.toc.map(t => t.id)).size !== a.toc.length) fail(`[${tag}] article ${a.id}: duplicate heading ids`);
    if (a.toc.filter(t => t.level === 1).length !== 1) fail(`[${tag}] article ${a.id}: needs exactly one level-1 heading`);
    for (const r of residue(a.html)) fail(`[${tag}] article ${a.id}: ${r}`);
    for (const r of residue(`<p>${inlineHTML(a.summary)}</p>`)) fail(`[${tag}] article ${a.id} summary: ${r}`);
    for (const m of a.html.matchAll(/<table><thead><tr>([\s\S]*?)<\/tr><\/thead><tbody>([\s\S]*?)<\/tbody><\/table>/g)) {
      const cols = (m[1].match(/<th>/g) || []).length;
      for (const row of m[2].split('</tr>').filter(Boolean)) {
        if ((row.match(/<td>/g) || []).length !== cols) fail(`[${tag}] article ${a.id}: a table row does not have ${cols} cells (a "|" inside a cell?)`);
      }
    }
    for (const m of a.html.matchAll(/data-figure="([^"]+)"/g)) {
      if (!KNOWN_FIGURES.has(m[1])) fail(`[${tag}] article ${a.id}: unknown figure "${m[1]}"`);
    }
    for (const href of hrefsOf(a.html)) {
      if (href.startsWith('#/')) { if (!routeExists(href)) fail(`[${tag}] article ${a.id}: no such page ${href}`); }
      else if (!/^https:\/\//.test(href)) fail(`[${tag}] article ${a.id}: link is neither internal nor https: ${href}`);
    }
  }

  // Mechanism pages.
  for (const alg of locale.algorithms) {
    const where = `[${tag}] mechanism ${alg.id}`;
    for (const key of ALG_REQUIRED) if (typeof alg[key] !== 'string' || !alg[key].trim()) fail(`${where}: missing ${key}`);
    if (!(alg.math?.length >= 2 && alg.steps?.length >= 3 && alg.pitfalls?.length >= 2 && alg.sources?.length >= 1)) fail(`${where}: needs >= 2 formulas, >= 3 steps, >= 2 pitfalls and >= 1 source`);
    if (!(alg.example?.walkthrough?.length >= 3 && alg.example.input && alg.example.result && alg.example.verification)) fail(`${where}: incomplete worked example`);
    if (!LAB_PRESETS.includes(alg.labPreset)) fail(`${where}: unknown lab preset ${alg.labPreset}`);
    if (!(await exists(alg.githubPath || '\u0000'))) fail(`${where}: source file ${alg.githubPath} does not exist`);
    for (const key of ['title', 'kind', 'maturity']) { const hit = plainResidue(alg[key]); if (hit) fail(`${where}: plain-text field ${key} keeps "${hit}"`); }
    for (const s of alg.steps || []) { const hit = plainResidue(s.title); if (hit) fail(`${where}: step title keeps "${hit}"`); }
    const rendered = [
      ...(alg.math || []).flatMap(m => [`<div class="math-display">${mathHTML(m.formula)}</div>`, inlineHTML(m.label), inlineHTML(m.explanation)]),
      ...ALG_TEXT_KEYS.map(k => inlineHTML(alg[k])),
      ...(alg.steps || []).map(s => inlineHTML(s.body)),
      ...(alg.example?.walkthrough || []).map(inlineHTML),
      ...['input', 'result', 'verification'].map(k => inlineHTML(alg.example?.[k])),
      ...(alg.pitfalls || []).map(inlineHTML),
      ...(alg.sources || []).map(inlineHTML),
    ];
    for (const html of rendered) {
      for (const r of residue(`<p>${html}</p>`)) fail(`${where}: ${r}`);
      for (const href of hrefsOf(html)) if (href.startsWith('#/') ? !routeExists(href) : !/^https:\/\//.test(href)) fail(`${where}: bad link ${href}`);
    }
    // Reproducible numbers: four-decimal values in the worked example must come from the shared vectors.
    const exampleText = [...(alg.example?.walkthrough || []), alg.example?.result || ''].join(' ');
    for (const m of exampleText.matchAll(/(?<![\d.])\d+\.\d{4}(?!\d)/g)) {
      if (!fourDecimals.has(m[0])) fail(`${where}: worked-example number ${m[0]} is not backed by tests/fixtures/atg_vectors.json`);
    }
  }

  // Paper metadata is shared across languages and read by both search and chapter links.
  const ids = new Set(data.papers.items.map(p => p.id));
  if (ids.size !== data.papers.items.length) fail('duplicate paper id');
  for (const p of data.papers.items) {
    const sections = locale.articles.find(a => a.id === p.chapter)?.toc.filter(t => t.level === 2);
    if (!sections?.[p.section - 1]) fail('Invalid discussion section ' + p.id);
    if (!articleIds.includes(p.chapter) || !p.related.every(id => ids.has(id) && id !== p.id)) fail('Broken paper link ' + p.id);
    if (!/^[a-zA-Z0-9-]+$/.test(p.slug) || !(p.page > 0 && p.page <= p.pages) || !p.locator) fail('Invalid primary source ' + p.id);
    for (const field of ['title', 'question', 'result', 'bridge', 'lean']) {
      const value = p[tag][field];
      if (!value || residue(inlineHTML(value)).length) fail('Missing or malformed paper text ' + tag + '/' + p.id + '/' + field);
    }
  }
  // Home.
  const h = locale.home;
  for (const item of [...h.actions, ...h.doors]) if (!routeExists(item.href)) fail(`[${tag}] home: no such page ${item.href}`);
  const homeRendered = [...String(h.statement).split(/\n\n+/).map(inlineHTML), inlineHTML(h.about), ...h.standing.flatMap(f => [inlineHTML(f.figure), inlineHTML(f.text)])];
  for (const html of homeRendered) for (const r of residue(`<p>${html}</p>`)) fail(`[${tag}] home: ${r}`);
  for (const text of [h.kicker, h.title, h.standingTitle, h.doorsTitle, ...h.actions.map(a => a.label), ...h.doors.flatMap(d => [d.label, d.title, d.text])]) {
    const hit = plainResidue(text);
    if (hit) fail(`[${tag}] home: plain-text field keeps "${hit}" in "${String(text).slice(0, 50)}"`);
  }
}

await checkLocale(data.zh, 'zh');
await checkLocale(data.en, 'en');

// ---------- ZH/EN parity ----------
const zh = data.zh, en = data.en;
if (!same(zh.articles.map(a => a.id), en.articles.map(a => a.id))) fail('ZH/EN article id mismatch');
if (!same(zh.algorithms.map(a => a.id), en.algorithms.map(a => a.id))) fail('ZH/EN mechanism id or order mismatch');
const pathShape = l => Object.entries(l.learn).map(([id,g]) => [id,g.steps.map(s => [s.article,s.section,s.until]),g.papers]);
if (!same(pathShape(zh),pathShape(en))) fail('ZH/EN study paths differ');
const bookShape = b => b.parts.map(p => [p.id, p.chapters.map(c => [c.kind, c.ref])]);
if (!same(bookShape(zh.book), bookShape(en.book))) fail('ZH/EN book.json: parts or chapter order differ');
for (const a of zh.articles) {
  const b = en.articles.find(x => x.id === a.id);
  if (!b) continue;
  const shape = art => ({
    headings: art.toc.map(t => t.level),
    exercises: (art.html.match(/class="self-check"/g) || []).length,
    display: (art.html.match(/<div class="math-display">/g) || []).length,
    figures: [...art.html.matchAll(/data-figure="([^"]+)"/g)].map(m => m[1]),
    tables: [...art.html.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)].map(m => (m[1].match(/<tr>/g) || []).length),
    internal: hrefsOf(art.html).filter(h => h.startsWith('#/')).sort(),
    external: hrefsOf(art.html).filter(h => !h.startsWith('#/')).sort(),
  });
  const sa = shape(a), sb = shape(b);
  for (const key of Object.keys(sa)) if (!same(sa[key], sb[key])) fail(`ZH/EN article ${a.id}: ${key} differ (${JSON.stringify(sa[key]).slice(0, 80)} vs ${JSON.stringify(sb[key]).slice(0, 80)})`);
  const displays = art => [...art.html.matchAll(/<div class="math-display">([\s\S]*?)<\/div>/g)].map(m => stripTags(m[1]).replace(/[\u4e00-\u9fff]+|[A-Za-z]{6,}/g, '·'));
  if (!same(displays(a), displays(b))) fail(`ZH/EN article ${a.id}: display formulas differ beyond translated words`);
}
zh.algorithms.forEach((a, i) => {
  const b = en.algorithms[i];
  if (!b || a.id !== b.id) return;
  const where = `ZH/EN mechanism ${a.id}`;
  if (!same(Object.keys(a).sort(), Object.keys(b).sort())) fail(`${where}: different keys`);
  for (const key of ['githubPath', 'labPreset', 'pseudocode']) if (a[key] !== b[key]) fail(`${where}: ${key} differs`);
  if (!same(a.math.map(m => m.formula), b.math.map(m => m.formula))) fail(`${where}: formulas differ`);
  for (const key of ['steps', 'pitfalls', 'sources']) if ((a[key] || []).length !== (b[key] || []).length) fail(`${where}: ${key} have different lengths`);
  if (!same(a.sources, b.sources)) fail(`${where}: sources differ`);
  if (a.example.walkthrough.length !== b.example.walkthrough.length) fail(`${where}: walkthrough lengths differ`);
  const decimals = t => (String(t).match(/\d+\.\d+/g) || []).sort();
  a.example.walkthrough.forEach((line, j) => { if (!same(decimals(line), decimals(b.example.walkthrough[j]))) fail(`${where}: walkthrough step ${j + 1} quotes different decimals`); });
  if (!same(decimals(a.example.result), decimals(b.example.result))) fail(`${where}: example results quote different decimals`);
});
if (!same(zh.home.actions.map(a => a.href), en.home.actions.map(a => a.href)) || !same(zh.home.doors.map(d => d.href), en.home.doors.map(d => d.href))) fail('ZH/EN home: links differ');
if (!same(zh.home.standing.map(s => s.figure.replace(/[^\d./–-]/g, '')), en.home.standing.map(s => s.figure.replace(/[^\d./–-]/g, '')))) fail('ZH/EN home: standing figures differ');
if (zh.home.statement.split(/\n\n+/).filter(p => p.startsWith('$$')).join() !== en.home.statement.split(/\n\n+/).filter(p => p.startsWith('$$')).join()) fail('ZH/EN home: statement formulas differ');

// ---------- local Lean export ----------
const form = data.formalization;
if (!form) fail('lean/docs/formalization.json is missing from the build');
else {
  for (const item of form.items) {
    for (const target of item.linkedTargets || []) {
      const [kind, id] = target.split(':');
      const ok = kind === 'algorithm' ? zh.algorithms.some(a => a.id === id) : kind === 'article' ? zh.articles.some(a => a.id === id) : false;
      if (!ok) fail(`formalization ${item.id}: linked target ${target} does not exist`);
    }
    if (['certified', 'proved'].includes(item.status) && item.lean.some(d => d.hasSorry)) fail(`formalization ${item.id}: ${item.status} but contains sorry`);
    for (const decl of item.lean) if (!(await exists(path.join(form.leanDir, decl.file)))) fail(`formalization ${item.id}: missing ${decl.file}`);
  }
}

// ---------- audits data ----------
if (!data.audits?.items?.length) fail('content/audits.json is missing or empty');
else {
  for (const item of data.audits.items) {
    if (!item.id || !item.titleZh || !item.titleEn || !/^https:\/\//.test(item.url || '')) fail(`audits ${item.id}: missing fields or invalid url`);
    for (const field of [item.titleZh, item.titleEn, item.noteZh, item.noteEn]) {
      const hit = plainResidue(field);
      if (hit) fail(`audits ${item.id}: plain-text field keeps "${hit}"`);
    }
  }
}

// ---------- output hygiene ----------
const rawDist = await fs.readFile(path.join(root, 'dist/data.json'), 'utf8');
if (/\/Users\/|\/home\/[^/"\s]+\/|file:\/\/|[A-Za-z]:\\\\Users\\\\/.test(rawDist)) fail('Private filesystem path leaked into dist/data.json');
const webFiles = new Set(await fs.readdir(path.join(root, 'web')));
for (const file of await fs.readdir(path.join(root, 'dist'))) {
  if (!webFiles.has(file) && !['data.json', 'version.json'].includes(file)) fail(`unexpected file in dist/: ${file}`);
}

if (errors.length) { for (const e of errors) console.error(`[check error] ${e}`); console.error(`${errors.length} problem(s).`); process.exit(1); }
console.log(`Content checks passed (ZH + EN): ${zh.articles.length} articles, ${zh.algorithms.length} mechanism pages, ${zh.book.parts.length} parts, ${LAB_PRESETS.length} lab presets; structure parity, links, rendered-text residue and worked-example numbers verified.`);
