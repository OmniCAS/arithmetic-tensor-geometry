import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setLang, localizedData} from '../web/i18n.js';
import {mathHTML, inlineHTML, parseRoute, routeURL, githubBlobURL} from '../web/lib.js';
import {bookModel, homeHTML, learnHTML, contentsHTML, algorithmsIndexHTML, algorithmPageHTML, articlePageHTML, frame} from '../web/book.js';
import {paperMatches, papersHTML} from '../web/papers.js';
import {paintPrimeDepth, algorithmDiagramHTML, FIGURE_SMITH, FIGURE_TWO_LAYER, FIGURE_TRIANGLE} from '../web/diagrams.js';
import {labPageHTML, bindLab, LAB_PRESETS} from '../web/lab.js';
import {renderMarkdown, summarize} from './markdown.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = JSON.parse(await fs.readFile(path.join(root, 'dist/data.json'), 'utf8'));
const vectors = JSON.parse(await fs.readFile(path.join(root, 'tests/fixtures/atg_vectors.json'), 'utf8'));
const SEMINAR = ['tensors', 'valuations', 'period-prelims', 'zeta-l', 'heights'];
const ARTICLES = ['preface', 'introduction', 'asymptotic-spectrum', 'metric-geometry', 'placements-prices', 'euclidean-price-theorem', 'spectral-flatness', 'omega-nine-fourths', 'exponents-circuits', 'tensor-functionals', 'adelic-comparison-theorem', 'two-error-bound', 'spectral-height-def', 'absolute-height-inequality', 'period-orbit-theorem', 'vojta-abc', 'dedekind-erh', 'beal-theorem', 'price-geometry', 'spectrum-applications', 'follow-ups', 'period-applications', 'transcendence-applications', 'l-functions', 'vojta-applications', 'alternative-routes', 'power-equations', 'multiplicities', 'other-fields', 'notation', 'number-theory-bridges', 'genealogy', 'verification-audit', 'claude-line', 'releases', 'bibliography', 'rel-local-smoothing', 'rel-eth-openai', 'rel-vp-vnp-openai', 'rel-strongly-polynomial-lp', 'rel-polytope-diameter', 'rel-khovanov-four-spheres', 'rel-skein-width', 'rel-knotted-two-sphere', 'rel-monopole-degrees', 'rel-yamabe-four-sphere', 'rel-connected-sum-monoid', 'rel-eth-claude', 'rel-rh-lean', 'rel-vp-vnp-claude', 'rel-lattice-quantum', 'rel-lattice-svp-sis-lwe', 'rel-lattice-dual-attack', 'rel-lattice-pke', 'rel-invariant-subspace', 'rel-lean-statements'];
const ORDER = ['preface', 'introduction', 'tensors', 'asymptotic-spectrum', 'metric-geometry', 'valuations', 'heights', 'zeta-l', 'period-prelims', 'placements-prices', 'euclidean-price-theorem', 'spectral-flatness', 'omega-nine-fourths', 'exponents-circuits', 'tensor-functionals', 'adelic-comparison-theorem', 'two-error-bound', 'spectral-height-def', 'absolute-height-inequality', 'period-orbit-theorem', 'vojta-abc', 'dedekind-erh', 'beal-theorem', 'price-geometry', 'spectrum-applications', 'follow-ups', 'period-applications', 'transcendence-applications', 'l-functions', 'vojta-applications', 'alternative-routes', 'power-equations', 'multiplicities', 'other-fields', 'rel-local-smoothing', 'rel-eth-openai', 'rel-vp-vnp-openai', 'rel-strongly-polynomial-lp', 'rel-polytope-diameter', 'rel-khovanov-four-spheres', 'rel-skein-width', 'rel-knotted-two-sphere', 'rel-monopole-degrees', 'rel-yamabe-four-sphere', 'rel-connected-sum-monoid', 'rel-eth-claude', 'rel-rh-lean', 'rel-vp-vnp-claude', 'rel-lattice-quantum', 'rel-lattice-svp-sis-lwe', 'rel-lattice-dual-attack', 'rel-lattice-pke', 'rel-invariant-subspace', 'rel-lean-statements', 'mean-width-pricing', 'adelic-smith-comparison', 'spectral-height-beal', 'notation', 'number-theory-bridges', 'genealogy', 'verification-audit', 'claude-line', 'releases', 'bibliography'];
const MECHANISMS = ['mean-width-pricing', 'adelic-smith-comparison', 'spectral-height-beal'];
const text = html => html.replace(/<pre>[\s\S]*?<\/pre>/g, ' ').replace(/<code>[\s\S]*?<\/code>/g, ' ').replace(/<[^>]+>/g, '');

function withLang(lang, fn) {
  setLang(lang, {persist: false, emit: false});
  try { return fn(localizedData(raw, lang)); } finally { setLang('zh', {persist: false, emit: false}); }
}

test('every page renders in ZH and EN with its figure, sources, Lean card and no leftover markup', () => {
  for (const lang of ['zh', 'en']) {
    withLang(lang, d => {
      const model = bookModel(d);
      const pages = {home: homeHTML(model, d), contents: contentsHTML(model, d), index: algorithmsIndexHTML(model, d)};
      for (const id of MECHANISMS) {
        const page = algorithmPageHTML(model, d, id);
        assert.ok(page, `missing ${lang} mechanism ${id}`);
        for (const section of ['diagram', 'math', 'pseudocode', 'steps', 'example', 'io', 'pitfalls', 'sources']) assert.ok(page.html.includes(`id="${section}"`), `${lang}/${id}: no ${section} section`);
        if (['genealogy','euclidean-price-theorem','two-error-bound','number-theory-bridges','verification-audit'].includes(id)) assert.ok(page.html.includes('<svg viewBox='), `${lang}/${id}: no figure`);
        pages[id] = frame(model, page.chapter, page.html, page);
      }
      for (const goal of Object.keys(d.learn)) pages['learn-'+goal] = learnHTML(d,goal).html;
      for (const id of [...SEMINAR,...ARTICLES]) {
        const page = articlePageHTML(model, d, id);
        assert.ok(page && page.chapter, `missing ${lang} article ${id}`);
        if (['genealogy','euclidean-price-theorem','two-error-bound','number-theory-bridges','verification-audit'].includes(id)) assert.ok(page.html.includes('<svg viewBox='), `${lang}/${id}: chapter has hydrated visual SVG`);
        assert.ok(!page.html.includes('data-figure="'), `${lang}/${id}: all figure placeholders hydrated`);
        pages[id] = frame(model, page.chapter, page.html, page);
      }
      assert.equal(algorithmPageHTML(model, d, 'no-such-page'), null);
      assert.equal(articlePageHTML(model, d, 'no-such-page'), null);

      assert.ok(pages.home.includes('home-toc') && pages.home.includes('#/read/preface'));
      assert.ok(pages.contents.includes('map-part-sec') && pages.index.includes('mini-svg'));
      assert.ok(pages['verification-audit'].includes('data-audit-dashboard') && pages['verification-audit'].includes('data-audit-status="partial"') && !pages['verification-audit'].includes('audit-flagged'));
      assert.ok(pages['mean-width-pricing'].includes('9/4 = 2.25'), 'tripod figure states the ratio');
      assert.ok(pages['adelic-smith-comparison'].includes('1.8212'), 'Smith figure shows the total loss');
      assert.ok(pages['spectral-height-beal'].includes('4.14'), 'two-layer figure shows b_2 at m = 5');

      // Lean cards show the local status structurally, not only inside a hand-written title.
      for (const id of ['mean-width-pricing', 'spectral-height-beal']) {
        assert.ok(pages[id].includes('id="lean-card"') && pages[id].includes('badge status-stated'), `${lang}/${id}: Lean card with status badge`);
        assert.ok(pages[id].includes('badge status-open'), `${lang}/${id}: sorry is flagged`);
      }
      assert.ok(!pages['adelic-smith-comparison'].includes('id="lean-card"'), 'no Lean card where nothing is linked');

      for (const [name, html] of Object.entries(pages)) {
        // A source label must never be dressed as a verification status.
        assert.ok(!/badge status-certified|badge status-proved/.test(html), `${lang}/${name}: nothing local is certified or proved`);
        const leftover = text(html).match(/\\[A-Za-z]+|\$|\*\*|[\uE000\uE001]|[A-Za-z0-9)|]\^[{(\dA-Za-z]|_\{/);
        assert.equal(leftover, null, `${lang}/${name}: leftover markup "${leftover?.[0]}" near "${leftover ? text(html).slice(Math.max(0, leftover.index - 40), leftover.index + 40) : ''}"`);
        // Every internal link leads to a page of the book or a known route.
        for (const m of html.matchAll(/href="(#\/[^"]*)"/g)) {
          const {path: route, params} = parseRoute(m[1].replaceAll('&amp;', '&'));
          const [, head, id] = route.split('/');
          const ok = route === '/' || ['contents', 'algorithms', 'search'].includes(head)
            || (head === 'learn' && (!params.has('goal') || Object.hasOwn(d.learn,params.get('goal'))))
            || (head === 'papers' && (!id || d.papers.items.some(p => p.id === id)))
            || (head === 'lab' && (!params.has('preset') || LAB_PRESETS.includes(params.get('preset'))))
            || (head === 'part' && model.part(id)) || (head === 'algorithm' && model.chapter('algorithm', id)) || (head === 'read' && model.chapter('article', id));
          assert.ok(ok, `${lang}/${name}: dead link ${m[1]}`);
        }
      }
      // Previous/next navigation covers the whole book in order.
      assert.deepEqual(model.chapters.map(c => c.ref), ORDER);
    });
  }
});

test('figures show only numbers that the shared vectors contain', () => {
  const allowed = new Set();
  (function collect(node) {
    if (typeof node === 'number') { allowed.add(node.toFixed(2)); allowed.add(node.toFixed(4)); allowed.add(String(Number(node.toFixed(2)))); }
    else if (Array.isArray(node)) node.forEach(collect);
    else if (node && typeof node === 'object') Object.values(node).forEach(collect);
  })(vectors);
  assert.ok(vectors.smithAdelic.some(c => JSON.stringify(c.factors) === JSON.stringify(FIGURE_SMITH.factors) && c.lambda === FIGURE_SMITH.lambda), 'Smith figure input is a vector');
  for (const m of FIGURE_TWO_LAYER.orders) for (const T of [2, 3]) assert.ok(vectors.twoLayer.some(c => c.p === FIGURE_TWO_LAYER.prime && c.m === m && c.T === T), `two-layer figure input m=${m}, T=${T} is a vector`);
  assert.ok(vectors.meanWidth.some(c => JSON.stringify(c.points) === JSON.stringify(FIGURE_TRIANGLE)), 'triangle figure input is a vector');
  for (const lang of ['zh', 'en']) withLang(lang, () => {
    for (const id of MECHANISMS) {
      const svg = algorithmDiagramHTML(id).match(/<svg[\s\S]*<\/svg>/)[0].replace(/<[^>]+>/g, ' ');
      const numbers = svg.match(/(?<![\d.])\d+\.\d{1,4}(?!\d)/g) || [];
      assert.ok(numbers.length >= 2, `${id}: figure has numbers`);
      for (const n of numbers) assert.ok(allowed.has(n), `${lang}/${id}: figure number ${n} is not in tests/fixtures/atg_vectors.json`);
    }
    assert.equal(algorithmDiagramHTML('unknown'), '');
  });
});

test('worked examples quote the reference values', () => {
  const smith = vectors.smithAdelic.find(c => JSON.stringify(c.factors) === '[1,6,36]' && c.lambda === 1);
  const b2 = m => vectors.twoLayer.find(c => c.p === 5 && c.m === m && c.T === 2).ratio.toFixed(4);
  for (const lang of ['zh', 'en']) {
    const algs = raw[lang].algorithms;
    const adelic = JSON.stringify(algs.find(a => a.id === 'adelic-smith-comparison').example);
    for (const value of [smith.perPrime[0].loss, smith.perPrime[1].loss, smith.totalLoss, smith.archBound, smith.margin, smith.frobenius]) assert.ok(adelic.includes(value.toFixed(4)), `${lang}: Smith example quotes ${value.toFixed(4)}`);
    const height = JSON.stringify(algs.find(a => a.id === 'spectral-height-beal').example);
    for (const m of [1, 2, 3, 4, 5]) assert.ok(height.includes(b2(m)), `${lang}: two-layer example quotes b_2 at m=${m}`);
    assert.ok(height.includes(vectors.twoLayer.find(c => c.p === 5 && c.m === 3 && c.T === 3).ratio.toFixed(4)));
  }
});

test('mathHTML expands nested TeX into stacked fractions/radicals, keeps operator names upright, and leaves unknown commands visible', () => {
  const plain = tex => mathHTML(tex).replace(/<[^>]+>/g, '');
  assert.ok(mathHTML('\\frac{9}{4}').includes('class="mfrac"') && mathHTML('\\sqrt{2c - d}').includes('class="msqrt"'));
  assert.equal(plain('\\sum_{p} \\ln \\frac{q}{\\sum_{j=1}^{q} |d_j|_p^{\\lambda}} \\le \\lambda \\ln ‖T‖_F'), '∑p ln q/∑j=1q |dj|pλ ≤ λ ln ‖T‖F');
  assert.equal(plain('\\frac{9}{4}'), '9/4');
  assert.equal(plain('\\frac{2 + 2 + 2}{8/3}'), '2 + 2 + 2/8/3');
  assert.equal(plain('\\frac{\\frac{a}{b}}{\\sqrt{c + d}}'), 'a/b/√c + d');
  assert.equal(plain('\\sqrt{3}/2 + \\sqrt 2 + \\sqrt{2\\pi}'), '√3/2 + √2 + √2π');
  assert.equal(plain('b_T(c, d) = d - \\frac{(\\max(0, \\sqrt{T \\max(0, d)} - \\sqrt{2c - d}))^2}{T - 1}'), 'bT(c, d) = d - (max(0, √T max(0, d) - √2c - d))2/T - 1');
  assert.equal(plain('\\theta: A_{\\mathrm{inf}} \\to O_{\\mathbb{C}_p}'), 'θ: Ainf → Oℂp');
  assert.equal(plain('\\mathbb{E}_{\\lambda, p}[H(T) - P_\\lambda(T)]'), '𝔼λ, p[H(T) - Pλ(T)]');
  assert.equal(plain('\\partial t = \\theta((\\tilde{t} - \\langle t \\rangle)/\\xi)'), '∂t = θ((t\u0303 - ⟨t⟩)/ξ)');
  assert.equal(plain('d_v = \\begin{cases} (m - 1) \\ln p & p \\nmid m \\\\ m \\ln p & p \\mid m \\end{cases}').replace(/\s+/g, ' '), 'dv = { (m - 1) ln p p ∤ m ; m ln p p ∣ m }');
  assert.equal(plain('S = \\{x_1, \\dots, x_r\\} \\subset \\mathbb{R}^2'), 'S = {x1, …, xr} ⊂ ℝ2');
  // Short operator names stay upright (no per-letter <i>), ordinary variables are italic.
  for (const name of ['tow', 'rad', 'val', 'soft', 'diag', 'conv', 'diam']) {
    const html = mathHTML(`\\operatorname{${name}}(x)`);
    assert.ok(html.startsWith(`${name}(`), `${name} is upright: ${html}`);
    assert.ok(html.includes('<i>x</i>'));
  }
  assert.ok(mathHTML('\\mathrm{tow}_6(43 \\cdot 10^{15})').startsWith('tow<sub>6</sub>(43 · 10<sup>15</sup>)'));
  assert.ok(!/[\uE000\uE001]/.test(mathHTML('\\text{perimeter} \\cdot \\log_2 n')));
  // Anything the renderer does not know stays as a visible backslash, which scripts/check.mjs rejects.
  assert.ok(mathHTML('\\mathfrak{g}').includes('\\'));
  assert.equal(plain('a < b & c'), 'a &lt; b &amp; c');
  assert.ok(mathHTML('a < b').includes('&lt;'));
});

test('inlineHTML and the Markdown renderer handle emphasis, links, tables and safe summaries', () => {
  assert.equal(inlineHTML('*Euclidean geometry* and **bold** and `code*x*`'), '<em>Euclidean geometry</em> and <strong>bold</strong> and <code>code*x*</code>');
  assert.equal(inlineHTML('2 * 3 * 4'), '2 * 3 * 4');
  assert.equal(inlineHTML('$a * b$ *c*'), '<span class="math"><i>a</i> * <i>b</i></span> <em>c</em>');
  assert.ok(inlineHTML('[x](#/read/genealogy)').startsWith('<a href="#/read/genealogy">'));
  assert.ok(inlineHTML('[x](https://example.org/a)').includes('rel="noopener noreferrer"'));
  assert.ok(!inlineHTML('[x](javascript:alert(1))').includes('<a '), 'only internal and http(s) links become anchors');
  assert.equal(inlineHTML('<script>'), '&lt;script&gt;');

  const md = '# T\n\nFirst **bold start** with $x^{2} + \\frac{1}{2}$ and a long tail ' + 'word '.repeat(60) + '\n\n| a | b |\n|---|---|\n| 1 | $c$ |\n\n1. one\n   - nested a\n   - nested b\n2. two\n\n> quoted\n';
  const out = renderMarkdown(md);
  assert.equal(out.title, 'T');
  assert.ok(out.html.includes('<table><thead><tr><th>a</th><th>b</th></tr></thead>') && out.html.includes('<ol><li>one<ul><li>nested a</li><li>nested b</li></ul></li><li>two</li></ol>') && out.html.includes('<blockquote>'));
  assert.ok(out.summary.endsWith('…') && out.summary.length < 200);
  for (const source of ['Intro with math cut $\\omega = ' + '9/4 + '.repeat(40) + '1$ end.', 'Intro **' + 'very long bold '.repeat(20) + '** end.', '短句。']) {
    const summary = summarize('# T\n\n' + source);
    const leftover = inlineHTML(summary).replace(/<[^>]+>/g, '').match(/\$|\*\*|\\/);
    assert.equal(leftover, null, `summary cut inside a token: ${summary}`);
  }
  for (const lang of ['zh', 'en']) for (const a of raw[lang].articles) {
    assert.equal(inlineHTML(a.summary).replace(/<[^>]+>/g, '').match(/\$|\*\*|\\[A-Za-z]/), null, `${lang}/${a.id}: summary`);
  }
});

test('routing helpers and the lab page', () => {
  assert.deepEqual(parseRoute('#/read/genealogy?section=s-a').path, '/read/genealogy');
  assert.equal(parseRoute('#/lab?preset=adelic').params.get('preset'), 'adelic');
  assert.equal(routeURL('/lab', {preset: 'adelic', empty: ''}), '#/lab?preset=adelic');
  assert.equal(githubBlobURL('OmniCAS/arithmetic-tensor-geometry', 'main', 'lean/Challenge/Main.lean', 27), 'https://github.com/OmniCAS/arithmetic-tensor-geometry/blob/main/lean/Challenge/Main.lean#L27');
  for (const lang of ['zh', 'en']) withLang(lang, () => {
    assert.ok(labPageHTML(new URLSearchParams('preset=mean-width')).includes('id="lab-fields-mean">'));
    assert.ok(labPageHTML(new URLSearchParams('preset=adelic')).includes('id="lab-fields-adelic">'));
    assert.ok(labPageHTML(new URLSearchParams('preset=spectral-height')).includes('id="lab-fields-height">'));
    assert.ok(labPageHTML(new URLSearchParams('preset=rect-softw')).includes('id="lab-fields-rect">'));
    const fallback = labPageHTML(new URLSearchParams('preset=bogus'));
    assert.ok(fallback.includes('id="lab-fields-mean">') && fallback.includes('id="lab-fields-adelic" hidden'));
  });
  for (const lang of ['zh', 'en']) for (const alg of raw[lang].algorithms) assert.ok(LAB_PRESETS.includes(alg.labPreset));
});

test('lab form glue: each mode computes, and bad input yields a message instead of a wrong number', () => {
  // Minimal stand-ins for the DOM pieces bindLab touches.
  const run = (mode, values) => {
    const out = {innerHTML: ''};
    const viz = {innerHTML: ''};
    const boxes = {'#lab-fields-mean': {hidden: false}, '#lab-fields-adelic': {hidden: false}, '#lab-fields-height': {hidden: false}, '#lab-fields-rect': {hidden: false}};
    const modeSel = {value: mode, addEventListener() {}};
    const form = {values, querySelector: sel => (sel === '#lab-mode' ? modeSel : boxes[sel]), addEventListener() {}};
    const rootEl = {querySelector: sel => (sel === '#atg-lab-form' ? form : sel === '#atg-lab-output' ? out : sel === '#atg-lab-viz' ? viz : null)};
    const saved = globalThis.FormData;
    globalThis.FormData = class { constructor(f) { this.v = f.values; } get(k) { return this.v[k] ?? null; } };
    try { bindLab(rootEl); } finally { globalThis.FormData = saved; }
    assert.equal(boxes['#lab-fields-mean'].hidden, mode !== 'mean-width');
    return out.innerHTML;
  };
  const triangle = '0,0\n1,0\n0.5,0.8660254037844386';
  withLang('en', () => {
    const mw = run('mean-width', {points: triangle + '\n\n', qsize: '8'});
    assert.ok(mw.includes('W(S) = 1.5000') && mw.includes('<strong>4.5000</strong>') && mw.includes('2.0000') && mw.includes('2.2500'), mw);
    assert.ok(!run('mean-width', {points: '0,0\n1,0\n2,0\n3,5', qsize: '2'}).includes('always 2'), 'the ratio line is only shown for a triangle');
    for (const bad of [{points: '', qsize: '2'}, {points: '0,0\n1', qsize: '2'}, {points: triangle, qsize: '2.5'}, {points: triangle, qsize: '0'}]) {
      assert.ok(run('mean-width', bad).includes('lab-error'), JSON.stringify(bad));
    }
    const ad = run('adelic', {factors: '1, 6, 36', lam: '1'});
    assert.ok(ad.includes('1.2699 ≤ 3.5976') && ad.includes('✓') && ad.includes('p = 2: denom = 1.7500, rank mod 2 = 1, loss = 0.5390'), ad);
    assert.ok(run('adelic', {factors: '1 1 1', lam: '2'}).includes('every local loss is 0'));
    for (const bad of [{factors: '', lam: '1'}, {factors: '1, 0', lam: '1'}, {factors: '1, -6', lam: '1'}, {factors: '1e3', lam: '1'}, {factors: '9007199254740993', lam: '1'}, {factors: '1, 6', lam: '0'}, {factors: '1, 6', lam: 'x'}]) {
      assert.ok(run('adelic', bad).includes('lab-error'), JSON.stringify(bad));
    }
    const sh = run('spectral-height', {prime: '5', order: '5', paramT: '2', ab: '1, 2400'});
    assert.ok(sh.includes('4.1421 × ln 5') && sh.includes('rad = 210') && sh.includes('coprime'), sh);
    assert.ok(run('spectral-height', {prime: '5', order: '1', paramT: '3', ab: ''}).includes('simple zero: d_v = 0'));
    assert.ok(run('spectral-height', {prime: '5', order: '2', paramT: '2', ab: '6, 10'}).includes('not coprime, gcd = 2'));
    assert.ok(run('spectral-height', {prime: '5', order: '2', paramT: '2', ab: '2, 6436341'}).includes('rad = 15042'), 'a*b*c above 2^53 is handled');
    for (const bad of [{prime: '4', order: '1', paramT: '2', ab: ''}, {prime: '5', order: '-1', paramT: '2', ab: ''}, {prime: '5', order: '1.5', paramT: '2', ab: ''}, {prime: '5', order: '1', paramT: '1', ab: ''}, {prime: '5', order: '1', paramT: '2', ab: '1'}, {prime: '5', order: '1', paramT: '2', ab: 'a, b'}]) {
      assert.ok(run('spectral-height', bad).includes('lab-error'), JSON.stringify(bad));
    }
    const rs = run('rect-softw', {rectT: '1', softWVal: '1', softList: '0, 1, 2'});
    assert.ok(rs.includes('2.2500') && rs.includes('2.4076'), rs);
    assert.ok(run('rect-softw', {rectT: '0.5', softWVal: '0', softList: '0, 1, 2'}).includes('2.0000'));
    assert.ok(run('rect-softw', {rectT: '0', softWVal: '1', softList: '0, 1'}).includes('lab-error'));
  });
  withLang('zh', () => assert.ok(run('adelic', {factors: '1, 0', lam: '1'}).includes('请输入正整数')));
});

test('local Lean export stays honest and points at real declarations', async () => {
  const form = JSON.parse(await fs.readFile(path.join(root, 'lean/docs/formalization.json'), 'utf8'));
  assert.equal(form.summary.certified, 0);
  assert.equal(form.summary.proved, 0);
  assert.equal(form.summary.stated, form.items.length);
  assert.equal(form.ref, 'main', 'the committed export uses the branch name, not a commit that cannot contain it');
  const source = (await fs.readFile(path.join(root, 'lean/Challenge/Main.lean'), 'utf8')).split('\n');
  for (const item of form.items) for (const decl of item.lean) {
    assert.ok(source[decl.line - 1].includes(decl.name.split('.').pop()), `${decl.name} is at line ${decl.line}`);
    assert.equal(decl.hasSorry, decl.role === 'challenge');
  }
  // The local Beal statement is a paraphrase and says so.
  assert.ok(/NOT character-identical/.test(source.join('\n')));

  const html = await fs.readFile(path.join(root, 'dist/index.html'), 'utf8');
  assert.ok(html.includes('id="github"') && html.includes('id="lang"') && !html.includes('#/code'));
  for (const file of ['app.js', 'book.js', 'diagrams.js', 'lab.js', 'lab-core.js', 'lib.js', 'i18n.js', 'style.css', 'tokens.css', 'data.json', 'version.json']) {
    await fs.access(path.join(root, 'dist', file));
  }
});

test('the 12 December papers, November foundations and subsequent release have bilingual guides and primary locators', () => {
  for (const lang of ['zh','en']) withLang(lang, d => {
    const {commit,items} = d.papers;
    assert.match(commit, /^[0-9a-f]{40}$/);
    assert.equal(items.length, 23);
    for (const [family,n] of Object.entries({379:7,382:8,383:3,384:1,385:4})) {
      const view = papersHTML(d, null, new URLSearchParams({family}));
      assert.equal(view.html.match(/class="paper-preview"/g)?.length, n);
      for (let i=1;i<=n;i++) assert.ok(view.html.includes('href="#/papers/'+family+'-'+i+'"'));
    }
    for (const p of items) {
      const view = papersHTML(d, p.id, new URLSearchParams());
      assert.equal(view.title, p[lang].title);
      assert.ok(view.html.includes(commit+'/preprints/'+p.slug+'/paper.pdf#page='+p.page));
      assert.ok(view.html.includes('/lean/docs/'+p.id.split('-')[0]+'.md'));
      assert.ok(!/[\uE000-\uE006]|\$|\\[A-Za-z]+|\^\{/.test(text(view.html)), p.id);
      const target = d.articles.find(a=>a.id===p.chapter);
      const section = target.toc.filter(t=>t.level===2)[p.section-1];
      assert.ok(view.html.includes(routeURL('/read/'+p.chapter,{section:section.id})));
    }
    assert.deepEqual(paperMatches(d, '385-4').map(p=>p.id), ['385-4']);
    assert.ok(paperMatches(d, 'Schanuel').some(p=>p.id==='382-4'));
    assert.ok(paperMatches(d, '强幂数').some(p=>p.id==='385-2'));
    assert.equal(papersHTML(d,'382-9',new URLSearchParams()),null);
  });
});

test('local loss separates equal mod-two ranks at different depths', () => {
  const fields = {output:{},'.depth-bars':{}};
  for (const [m, expected] of [[0,'0.0000'],[1,'0.2877'],[3,'0.5754'],[8,'0.6892']]) {
    paintPrimeDepth({querySelector:key=>fields[key]},m);
    assert.ok(fields.output.textContent.includes('diag(1, '+(2**m)+')'));
    assert.ok(fields['.depth-bars'].innerHTML.includes('<b>'+expected+'</b>'));
    assert.ok(fields['.depth-bars'].innerHTML.includes('<b>'+(m ? 1 : 2)+'</b>'));
  }
});

test('all study paths traverse the intended section ranges and reconnect to the literature', () => {
  for (const lang of ['zh','en']) withLang(lang, d => {
    const book = bookModel(d);
    const papers = new Set();
    for (const [key,g] of Object.entries(d.learn)) {
      const page = learnHTML(d,key);
      const links = [...page.html.matchAll(/href="(#\/read\/[^"]+via=[^"]+)"/g)];
      assert.equal(links.length, g.steps.length);
      for (const [i,step] of g.steps.entries()) {
        const {path,params} = parseRoute(links[i][1].replaceAll('&amp;','&'));
        assert.equal(path,'/read/'+step.article);
        assert.equal(params.get('via'),key);
        const page = articlePageHTML(book,d,step.article,params);
        const sections = d.articles.find(a=>a.id===step.article).toc.filter(t=>t.level===2);
        if (step.section>1) assert.equal(params.get('section'),sections[step.section-1].id);
        const pos = page.html.indexOf('study-resume');
        assert.ok(pos>page.html.indexOf('<h2 id="'+sections[step.until-1].id+'"'),key+' after assigned range');
        if (step.until<sections.length) assert.ok(pos<page.html.indexOf('<h2 id="'+sections[step.until].id+'"'),key+' before next section');
      }
      for (const pid of g.papers) {
        papers.add(pid);
        assert.ok(papersHTML(d,pid,new URLSearchParams()).html.includes('#/learn?goal='+key));
      }
    }
    assert.equal(papers.size,d.papers.items.length);
    for (const a of d.articles.filter(a=>SEMINAR.includes(a.id))) {
      assert.ok((a.html.match(/class="self-check"/g)||[]).length>=2);
      assert.doesNotMatch(a.html,/Solution:|解答：/);
    }
  });
});
