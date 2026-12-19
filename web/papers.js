import {escapeHTML as e, inlineHTML, routeURL, searchMatch} from './lib.js';
import {tr, isEn} from './i18n.js';

const groups = [
  ['382', '周期与超越数', 'Periods and transcendence', '12.12'],
  ['383', '丢番图几何', 'Diophantine geometry', '12.12'],
  ['384', '扩展黎曼猜想', 'Extended RH', '12.12'],
  ['385', '高次幂与谱高度', 'Powers and heights', '12.14'],
  ['379', '欧氏几何与复杂度', 'Geometry and complexity', '11.24'],
];

export const paperURL = id => '#/papers/' + id;
export function paperMatches(data, query) {
  return data.papers.items.filter(p => searchMatch([p.id, "OpenAI", p.title, p.zh, p.en], query));
}
function label(p) { return (isEn() ? p.en : p.zh).title; }
function row(p, active = false) {
  return `<a class="paper-row" href="${paperURL(p.id)}"${active ? ' aria-current="page"' : ''}><span>${p.id}</span>${e(label(p))}</a>`;
}
export function readingList(data, chapter) {
  const items = data.papers.items.filter(p => p.chapter === chapter);
  if (!items.length) return '';
  return `<section class="related-papers"><h2>${tr('沿本章回到论文','Papers behind this chapter')}</h2>${items.map(p => row(p)).join('')}</section>`;
}
export function paperPreview(p) {
  const t = isEn() ? p.en : p.zh;
  return `<a class="paper-preview" href="${paperURL(p.id)}">
    <small>${p.id} · ${e(t.title)}</small>
    <strong>${e(t.question)}</strong>
    <span>${inlineHTML(t.result)}</span>
    <b>${tr('推理线索与原文','Argument and source')} →</b>
  </a>`;
}
const out = (url, text) => `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(text)} ↗</a>`;

export function papersHTML(data, id, params) {
  const {items, commit, checkedAt} = data.papers;
  const paper = id && items.find(p => p.id === id);
  if (id && !paper) return null;
  const family = paper ? id.split('-')[0] : params.get('family');
  const subset = group => items.filter(p => p.id.startsWith(group + '-'));
  const nav = `<nav class="paper-nav" aria-label="${tr('按论文组浏览','Browse by family')}">
    ${[['','全部论文','All papers',''],...groups].map(([k,zh,en,date]) =>
      `<a href="${routeURL('/papers',{family:k})}"${(family || '') === k ? ' aria-current="page"' : ''}>
      <small>${k ? date+' · '+k : '2026'}</small><strong>${tr(zh,en)}</strong> <span>${k ? subset(k).length : items.length}</span></a>`).join('')}
  </nav>`;
  const base = 'https://github.com/openai/math/blob/' + commit;
  const overview = tr('研究论文','Papers');
  let html, title;
  if (!paper) {
    title = overview;
    const q = params.get('q') || '';
    const results = paperMatches(data, q).filter(p => !family || p.id.startsWith(family+'-'));
    html = `<header class="chapter-head">
      <p class="home-kicker">OpenAI / math · ${checkedAt} · ${out(base+'/history.md',tr('发布记录','Release history'))}</p>
      <h1>${tr('算术张量几何的论文脉络','The papers behind arithmetic tensor geometry')}</h1>
      <p>${tr('12 月 12 日发布的 12 篇分为三组。可先读 382 的前两篇，再看周期、丢番图和素数三种应用。12 月 14 日的 385 把比较推广到所有尺度，11 月的 379 解释几何从何而来。','The 12 December release has three groups. Start with the first two papers in 382, then follow periods, heights or primes. The 14 December papers extend comparison to all scales. The November papers explain the geometry.')}</p>
      <p class="quiet">${tr('以下为预印本主张。日期按发布记录，编号的后缀按各组原始目录排列。','Claims from preprints. Dates follow the release history. Suffixes follow the source lists.')} <a href="#/read/introduction">${tr('从例子读起','Start with an example')}</a> · <a href="#/read/follow-ups">${tr('后续研究','Follow-up research')}</a> · <a href="#/read/verification-audit">${tr('核验范围','Audit scope')}</a></p>
    </header>${nav}
    <form class="paper-search" data-filter="/papers">
      <input name="q" type="search" value="${e(q)}" placeholder="${tr('查问题、定理或编号','Find by question, theorem or number')}" aria-label="${tr('检索论文','Find papers')}">
      ${family ? `<input type="hidden" name="family" value="${e(family)}">` : ''}
      <button class="button primary">${tr('查找','Find')}</button>
      ${q ? `<a href="#/papers">${tr('清除','Clear')}</a>` : ''}
      <span class="quiet">${results.length} / ${items.length}</span>
    </form>
    ${results.length ? groups.map(([k,zh,en]) => {
      const hit = results.filter(p => p.id.startsWith(k + '-'));
      return hit.length ? `<section class="paper-group"><h2>${k} · ${tr(zh,en)}</h2><div class="paper-grid">${hit.map(paperPreview).join('')}</div></section>` : '';
    }).join('') : `<p>${tr('当前筛选没有匹配项。','No matches in this selection.')} <a href="#/papers">${tr('查看全部','Show all')}</a></p>`}`;
  } else {
    const t = isEn() ? paper.en : paper.zh;
    title = t.title;
    const source = 'https://raw.githubusercontent.com/openai/math/'+commit+'/preprints/'+paper.slug+'/paper.pdf';
    const peers = subset(family);
    const routes = Object.entries(data.learn).filter(([,g]) => g.papers.includes(id));
    const read = data.articles.find(a => a.id === paper.chapter);
    const section = read.toc.filter(t => t.level === 2)[paper.section - 1];
    const related = paper.related.map(k => items.find(p => p.id === k));
    html = `<a class="quiet" href="#/papers">← ${overview}</a>${nav}
    <div class="paper-focus">
      <article>
        <div class="home-kicker">OpenAI · ${paper.id} · ${tr('预印本','Preprint')} · ${paper.pages} ${tr('页','pages')}</div>
        <h1>${e(t.title)}</h1>
        ${isEn() ? '' : `<p class="quiet">${e(paper.title)}</p>`}
        <h2>${e(t.question)}</h2><p>${inlineHTML(t.result)}</p>
        <h3>${tr('这一步为什么重要','Why this step matters')}</h3><p>${inlineHTML(t.bridge)}</p>
        <p><a href="${e(routeURL('/read/'+read.id,{section:section.id}))}">${tr('读解说','Read the discussion')} · ${inlineHTML(section.title)} →</a></p>
        <div class="study-links"><strong>${tr('补读背景','Background')}</strong>${routes.map(([key,g]) => `<a href="#/learn?goal=${e(key)}">${e(g.label)} →</a>`).join('')}</div>
        <section class="paper-source">
          <strong>${e(paper.locator)}</strong>
          <p>${out(source+'#page='+paper.page, 'PDF · p. '+paper.page)}　${out(base+'/preprints/'+paper.slug+'/build/main.tex','TeX')}　${out(base+'/preprints/'+paper.slug+'/README.md',tr('原文说明','Notes'))}</p>
          <p><b>${tr('Lean 覆盖','Lean scope')}</b>　${inlineHTML(t.lean)}</p>
          <p>${out(base+'/lean/docs/'+family+'.md','Family '+family)}　<a href="#/read/verification-audit">${tr('查看独立核验','External checks')} →</a></p>
          <small class="quiet">${tr('核对','Checked')} ${checkedAt} · openai/math @ ${commit.slice(0,12)}</small>
        </section>
      </article>
      <aside><h3>${tr('关联阅读','Read alongside')}</h3>${related.map(p => row(p)).join('')}
        <h3>${tr('同组目录','In this family')}</h3>${peers.map(p => row(p,p.id===id)).join('')}
        <a class="paper-row" href="#/read/follow-ups">${tr('后续研究','Follow-ups')} →</a>
      </aside>
    </div>`;
  }
  return {title,html:`<div class="papers">${html}</div>`,noToc:true,nav:'papers'};
}

export function recentResearchHTML(data, compact = false) {
  const entries = [
    ['12.16', 'zeta-and-heights', 1, 'Artin L 函数能否排除临界线上的极点？Liu 的两条路线都用到了谱高度稿的定理 8.4。', 'Can Artin L-functions have poles on the line? Both of Liu’s arguments use Theorem 8.4 of the height paper.'],
    ['12.15–16', 'spectral-height', 8, '从 Beal 到阶乘与完全幂的间隔。还有一份条件式分类，允许 2 和 3 出现任意多次。', 'From Beal to gaps between factorials and powers, plus a conditional classification allowing unrestricted orders at 2 and 3.'],
    ['12.14', 'follow-ups', 2, '每个矩阵秩检验都能通过，为什么检索误差仍可能趋近 1？', 'How can every rank test pass while retrieval error approaches one?'],
    ['12.14', 'follow-ups', 4, '把 Γ(1/3) 的三次幂放入周期域，怎样推出无理性指数至多为 6？', 'How can cubing Γ(1/3) give an irrationality exponent of at most six?'],
    ['12.13', 'periods', 7, '相对与椭圆 Schanuel 预印本分别改变了基域和复格。', 'Relative and elliptic Schanuel manuscripts change the base field and the lattice.'],
    ['12.13', 'euclidean-cat0', 6, '量子态允许多大误差，才能继续使用平面稳定性下界？', 'What accuracy lets planar stability constrain quantum state approximations?'],
  ];
  return `<section class="recent-research">
    <h2>${tr('近期研究','Recent research')} <small>${tr('外部预印本 · 2026 年 12 月','External preprints · December 2026')}</small></h2>
    ${entries.slice(0,compact ? 2 : entries.length).map(([date,chapter,n,zh,en]) => {
      const art = data.articles.find(a=>a.id === chapter);
      const section = art.toc.filter(t=>t.level === 2)[n-1].id;
      return `<a href="${e(routeURL('/read/'+chapter,{section}))}"><time>${date}</time><span>${e(tr(zh,en))}</span><b>→</b></a>`;
    }).join('')}
  </section>`;
}
