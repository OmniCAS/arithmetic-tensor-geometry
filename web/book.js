// Book model, home, knowledge map, mechanism pages, theory chapters, notation sidebars, and inline figure hydration.
import {escapeHTML as e, inlineHTML, mathHTML, routeURL, githubBlobURL} from './lib.js';
import {readingList, recentResearchHTML} from './papers.js';
import {isEn, tr} from './i18n.js';
import {chapterExperiments, chapterExperimentsHTML, experimentsByChapterHTML} from './experiments.js';
import {
  algorithmDiagramHTML,
  miniDiagramHTML,
  homeArchitectureHTML,
  sharedBitHTML,
  knowledgeMapDAGHTML,
  figureHTML,
  FIGURE_TRIANGLE,
  FIGURE_SMITH,
} from './diagrams.js';
import {meanWidth2D, tripodRatio, smithAdelic, twoLayer} from './lab-core.js';

const ORDINALS = ['一', '二', '三', '四', '五', '六'];
const ROMANS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

// Per-chapter metadata: related mechanisms, lab preset, and notation glossary for the right sidebar.
const ARTICLE_META = {
  introduction: {
    mechanisms: ['mean-width-pricing', 'adelic-smith-comparison'], lab: 'adelic',
    notation: [['v_p(m)', '素数 p 在 m 中的次数', 'Exponent of p in m'], ['W(S)', '平面凸包的半周长', 'Planar hull half-perimeter']],
  },
  'period-orbit-theorem': {
    mechanisms: ['adelic-smith-comparison'], lab: 'adelic',
    notation: [['r(z)', '输入的有理秩', 'Rational rank'], ['M=c^{-1}', '周期矩阵', 'Period matrix'], ['d_w', '权 w 的多重 ζ 值空间维数', 'Dimension in weight w']],
  },
  'dedekind-erh': {
    mechanisms: ['adelic-smith-comparison'], lab: 'adelic',
    notation: [['e(T)', '平均每个输出的额外增量', 'Excess per output'], ['N_S^{(1)}', '截断计数', 'Truncated count'], ['δ(Z)', '特殊缺陷', 'Special defect']],
  },
  'spectral-height-def': {
    mechanisms: ['spectral-height-beal'], lab: 'spectral-height',
    notation: [['(c_v,d_v)', '普通深度与一阶提升深度', 'Ordinary and lifted depths'], ['P(T)', '恰三次整除 T 的素数 p ≥ 5 的积', 'Product of primes ≥ 5 of order exactly three']],
  },
  genealogy: {
    mechanisms: ['mean-width-pricing', 'adelic-smith-comparison'],
    lab: 'mean-width',
    notation: [
      ['\\omega', '矩阵乘法指数（下界与上界焦点 9/4）', 'Matrix multiplication exponent (focus 9/4)'],
      ['\\Delta_S(q)', '点集 S 上的 q 值共享标签张量', 'q-valued shared-label tensor on S'],
      ['A_{\\mathrm{inf}}', 'Fontaine 混合特征周期环', 'Fontaine mixed-characteristic period ring'],
    ],
  },
  'euclidean-cat0': {
    mechanisms: ['mean-width-pricing'],
    lab: 'rect-softw',
    notation: [
      ['W(S)', '归一化平均宽度（平面即半周长 P/2）', 'Normalized mean width (planar half-perimeter P/2)'],
      ['H(T)', '张量价格（log₂ 对数约定）', 'Tensor price (base-2 logarithm)'],
      ['D', '三点共享标签每比特价格率（临界 8/3）', '3-way shared-label rate (critical 8/3)'],
      ['\\omega(a,b,c)', '矩形矩阵乘法指数（对偶 α = 1/2）', 'Rectangular exponent (dual α = 1/2)'],
    ],
  },
  'adelic-comparison': {
    mechanisms: ['adelic-smith-comparison'],
    lab: 'adelic',
    notation: [
      ['\\mathcal{P}(Y)', '全平面价格系统上的上确界', 'Supremum over all planar price systems'],
      ['\\alpha, \\beta', '实范数误差与分母/同余位比 b/(b+q)', 'Norm error α and bit ratio β = b/(b+q)'],
      ['\\operatorname{soft}_w', '带温度 w 的直和聚合函数', 'Temperature-w direct-sum aggregator'],
      ['P_\\lambda, H', 'p 处尺度 λ 局部泛函与几何泛函', 'Scale-λ local functional at p & geometric H'],
    ],
  },
  'number-theory-bridges': {
    mechanisms: ['spectral-height-beal', 'adelic-smith-comparison'],
    lab: 'spectral-height',
    notation: [
      ['\\operatorname{rad}(abc)', '无平方因子素因子乘积', 'Squarefree product of prime divisors'],
      ['\\mathrm{tow}_h(t)', 'h 层指数塔函数', 'Height-h exponential tower function'],
      ['P(T)', '恰三次整除 T 的素数 p ≥ 5 的积', 'Product of primes ≥ 5 of order exactly three'],
      ['(c_v, d_v)', 'Fontaine 两层局部赋值与提升层', 'Fontaine two-layer valuation & lift depth'],
    ],
  },
  'verification-audit': {
    mechanisms: ['spectral-height-beal', 'mean-width-pricing'],
    lab: 'spectral-height',
    notation: [
      ['\\text{stated}', '本地参考声明（含 sorry，非证明）', 'Local reference statement (contains sorry)'],
      ['\\text{Comparator}', '核验解答定理与挑战陈述逐字一致', 'Checks solution statement matches challenge'],
      ['\\text{3 axioms}', 'propext, Classical.choice, Quot.sound', 'propext, Classical.choice, Quot.sound'],
    ],
  },
};

const ALG_NOTATION = {
  'mean-width-pricing': [
    ['W(S)', '凸包半周长 P(conv S)/2', 'Convex-hull half-perimeter P(conv S)/2'],
    ['H(\\Delta_S(q))', '共享标签价格 W(S) log₂ q', 'Shared-label price W(S) log₂ q'],
    ['D', '三脚架共享率（临界 8/3）', 'Tripod shared rate (critical 8/3)'],
  ],
  'adelic-smith-comparison': [
    ['d_1,\\dots,d_q', '整矩阵非零 Smith 不变因子', 'Nonzero Smith invariant factors'],
    ['|d_j|_p', 'p-adic 绝对值（vₚ 越大越小）', 'p-adic absolute value'],
    ['\\|T\\|_F', 'Frobenius 范数 √(∑ Tᵢⱼ²)', 'Frobenius norm'],
  ],
  'spectral-height-beal': [
    ['c_v', '非分歧处普通深度 m ln p', 'Ordinary unramified depth m ln p'],
    ['d_v', '一阶提升深度（m=1 时为 0）', 'First-order lift depth (0 at m=1)'],
    ['b_T(c,d)', 'Theorem 1.1 局部谱高度贡献', 'Theorem 1.1 local spectral contribution'],
  ],
};

function hydrateFigures(html, data) {
  return html.replace(/<div class="figure" data-figure="([^"]+)"><\/div>/g, (whole, id) => {
    const rendered = figureHTML(id, data);
    return rendered || whole;
  });
}

function notationCardHTML(entries) {
  if (!entries?.length) return '';
  return `<section class="aside-card">
    <h4>${e(tr('本页核心记号', 'Key Notation'))}</h4>
    <dl class="notation-mini">${entries.map(([sym, zh, en]) => `<div><dt><span class="math">${mathHTML(sym)}</span></dt><dd>${e(tr(zh, en))}</dd></div>`).join('')}</dl>
  </section>`;
}

export function bookModel(data) {
  const en = isEn();
  const parts = [], chapters = [];
  let num = 0, pnum = 0, anum = 0, lnum = 0, rnum = 0;
  data.book.parts.forEach(src => {
    const front = src.id === 'front', app = src.id === 'appendix', lab = src.id === 'lab', rel = src.id === 'period';
    const idx = front || app || lab || rel ? -1 : pnum++;
    const part = {
      id: src.id, title: src.title, intro: src.intro, href: `#/part/${src.id}`,
      label: front || app || lab || rel ? '' : en ? `Part ${ROMANS[idx] ?? idx + 1}` : `第${ORDINALS[idx] ?? idx + 1}部分`,
      chapters: [],
    };
    for (const item of src.chapters) {
      const n = front ? '' : app ? String.fromCharCode(65 + anum++) : lab ? String(++lnum) : rel ? String(++rnum) : String(++num);
      const ch = {
        kind: item.kind, ref: item.ref, title: item.title, part, number: n,
        label: front ? '' : app ? (en ? `Appendix ${n}` : `附录 ${n}`) : lab ? (en ? `Experiment ${n}` : `实验 ${n}`) : rel ? (en ? `Paper ${n}` : `同期论文 ${n}`) : en ? `Chapter ${n}` : `第 ${n} 章`,
        href: item.kind === 'algorithm' ? `#/algorithm/${item.ref}` : `#/read/${item.ref}`,
      };
      part.chapters.push(ch);
      chapters.push(ch);
    }
    parts.push(part);
  });
  return {
    parts, chapters,
    chapter: (k, r) => chapters.find(c => c.kind === k && c.ref === r) ?? null,
    part: id => parts.find(p => p.id === id) ?? null,
  };
}

export function renumberLinks(model, html) {
  return html.replace(/(<a\b[^>]*\bhref="(#\/[^"]*)"[^>]*>)(第 ?\d+ ?章|Chapter \d+)(<\/a>)/g, (w, open, href, _t, close) => {
    const ch = model.chapters.find(c => c.href === href.split('?')[0]);
    return ch ? `${open}${ch.label}${close}` : w;
  });
}

const numbered = ch => `<span class="book-num">${e(ch.number)}</span><span>${e(ch.title)}</span>`;

export function frame(model, current, body, {aside = '', wide = false, noToc = false} = {}) {
  if (noToc) return `<div class="page book-layout wide no-toc"><div class="book-main"><div class="book-body">${body}</div></div></div>`;
  const toc = `<nav class="book-toc" aria-label="${e(tr('目录', 'Contents'))}">
    <a class="book-toc-intro${current === 'contents' ? ' current' : ''}" href="#/contents">${e(tr('目录', 'Contents'))}</a>
    ${model.parts.map(p => `<details class="book-part" open>
      <summary><a href="${e(p.href)}">${e(`${p.label} ${p.title}`)}</a></summary>
      <ol>${p.chapters.map(ch => `<li><a href="${e(ch.href)}"${ch === current ? ' class="current" aria-current="page"' : ''}>${numbered(ch)}</a></li>`).join('')}</ol>
    </details>`).join('')}
  </nav>`;
  return `<div class="page book-layout${wide || !aside ? ' wide' : ''}">
    <aside class="book-left">${toc}</aside>
    <div class="book-main"><button type="button" class="book-toc-button" data-book-toc aria-expanded="false">☰ ${e(tr('目录', 'Contents'))}</button><div class="book-body">${body}</div></div>
    ${aside && !wide ? `<aside class="book-right">${aside}</aside>` : ''}
  </div>`;
}

function pagerHTML(model, ch) {
  const i = model.chapters.indexOf(ch), prev = model.chapters[i - 1], next = model.chapters[i + 1];
  const side = (item, cls, w) => item ? `<a class="${cls}" href="${e(item.href)}"><small>${e(w)} · ${e(item.label)}</small><span>${e(item.title)}</span></a>` : '';
  return `<nav class="book-pager">${side(prev, 'prev', tr('上一章', 'Previous'))}${side(next, 'next', tr('下一章', 'Next'))}</nav>`;
}

function optionalLeanCard(formalization, targetKey) {
  const items = (formalization?.items || []).filter(i => (i.linkedTargets || []).includes(targetKey));
  if (!items.length) return '';
  return `<section class="lean-inline-box" id="lean-card">
    <h2>${e(tr('本地 Lean 4 参考陈述', 'Local Lean 4 reference statements'))}</h2>
    <p class="quiet">${e(tr('下列声明只供对照阅读，状态由 lean/docs/formalization.json 给出；外部多内核审计记录见“四维证据”一章，二者不可混读。', 'These declarations are for side-by-side reading only; their status comes from lean/docs/formalization.json. External multi-kernel audit records live in the evidence chapter and are a separate dimension.'))}</p>
    ${items.map(it => {
      const title = isEn() ? it.titleEn : it.titleZh;
      const summary = isEn() ? it.summaryEn : it.summaryZh;
      const decls = (it.lean || []).map(d => {
        const gh = githubBlobURL(formalization.repository, formalization.ref, `${formalization.leanDir}/${d.file}`, d.line);
        return `<p class="quiet"><code>${e(d.name)}</code> · <a href="${e(gh)}" target="_blank" rel="noopener noreferrer">${e(d.file)}:${e(d.line)} ↗</a></p><pre><code>${e(d.statement)}</code></pre>`;
      }).join('');
      const sorry = (it.lean || []).some(d => d.hasSorry);
      const status = `<span class="badge status-${e(it.status)}">${e(tr('本地状态', 'local status'))}: ${e(it.status)}</span>`
        + (sorry ? `<span class="badge status-open">${e(tr('证明体为 sorry（仅陈述）', 'proof body is sorry (statement only)'))}</span>` : '')
        + (it.paperRef ? `<span class="badge">${e(it.paperRef)}</span>` : '');
      return `<div><strong>${e(title)}</strong><div class="badges">${status}</div><p class="quiet">${e(summary)}</p>${decls}</div>`;
    }).join('')}
  </section>`;
}

function evidenceStripHTML(data) {
  const localStated = data.formalization?.summary?.stated ?? 0;
  const auditItems = data.audits?.items || [];
  const passAudits = auditItems.filter(i => i.status === 'pass').length;
  const partial = auditItems.filter(i => i.status === 'partial').length;
  const own = auditItems.filter(i => i.id.startsWith('mit-') && i.id !== 'mit-alpoge-claude');
  const ownPass = own.filter(i => i.status === 'pass').length;
  const cells = [
    {k: tr('1. 数学状态', '1. Math Status'), v: tr('2026.11–12 预印本（未同行评审）', 'Nov–Dec 2026 preprints (unrefereed)'), tone: 'neutral', href: '#/read/genealogy'},
    {k: tr('2. MIT 外部审计', '2. MIT Audits'), v: tr(`OpenAI ${own.length} 份：${ownPass} 通过 · ${partial} 部分完成；对照 ${passAudits - ownPass} 份通过`, `OpenAI ${own.length}: ${ownPass} pass · ${partial} partial; comparison ${passAudits - ownPass} pass`), tone: 'warn', href: '#/read/verification-audit'},
    {k: tr('3. 本地 Lean 4', '3. Local Lean 4'), v: tr(`${localStated} 条 stated（0 本地证明）`, `${localStated} stated (0 proved locally)`), tone: 'neutral', href: '#/algorithm/spectral-height-beal'},
    {k: tr('4. 数值核验', '4. Numerics'), v: tr('atglab ↔ 浏览器 62 组向量对齐', 'atglab ↔ Browser 62 shared vectors'), tone: 'ok', href: '#/lab'},
  ];
  return `<section class="evidence-strip" aria-label="${e(tr('四维证据口径速览', 'Four-dimensional evidence overview'))}">
    ${cells.map(c => `<a class="ev-cell ev-${c.tone}" href="${e(c.href)}"><span class="ev-k">${e(c.k)}</span><strong class="ev-v">${e(c.v)}</strong></a>`).join('')}
  </section>`;
}

function homeFigure() {
  const pts = [[60, 196], [250, 214], [138, 44]];
  const f = [142, 158];
  const names = ['x₁', 'x₂', 'x₃'];
  const off = [[-22, 16], [10, 16], [-8, -12]];
  return `<figure class="home-figure">
    <svg viewBox="0 0 310 250" role="img" aria-label="${e(tr('三个指标放在平面上的三个点', 'Three indices placed at three points of the plane'))}">
      <polygon points="${pts.map(q => q.join(',')).join(' ')}" class="hf-tri"/>
      ${pts.map(q => `<line x1="${q[0]}" y1="${q[1]}" x2="${f[0]}" y2="${f[1]}" class="hf-leg"/>`).join('')}
      <circle cx="${f[0]}" cy="${f[1]}" r="4" class="hf-centre"/>
      ${pts.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="6" class="hf-pt"/><text x="${q[0] + off[i][0]}" y="${q[1] + off[i][1]}" class="hf-label">${names[i]}</text>`).join('')}
    </svg>
    <figcaption>${e(tr('把张量的三个指标放到度量空间的三个点上，由放置的形状给张量定价。第 8 章从这里开始。', 'Place the three indices of a tensor at three points of a metric space and price the tensor by the shape of the placement. Chapter 8 starts here.'))}</figcaption>
  </figure>`;
}

export function homeHTML(model, data) {
  const h = data.home;
  const spine = ['prelim', 'euclid', 'arith', 'main', 'frontier'].map(id => model.parts.find(p => p.id === id)).filter(Boolean);
  const main = model.parts.find(p => p.id === 'main');
  const range = p => { const a = p.chapters[0].number, b = p.chapters[p.chapters.length - 1].number; return tr(`第 ${a}–${b} 章`, `Chapters ${a}–${b}`); };
  return `<div class="page home">
    <section class="home-hero home-cover">
      <div class="home-cover-text">
        <p class="home-kicker">${e(h.kicker)}</p>
        <h1>${e(h.title)}</h1>
        <p class="home-about">${inlineHTML(h.about)}</p>
        <div class="actions">${h.actions.map(a => `<a class="button${a.primary ? ' primary' : ''}" href="${e(a.href)}">${e(a.label)}</a>`).join('')}</div>
      </div>
      ${homeFigure()}
    </section>
    <section class="home-spine-sec">
      <h2 class="home-title">${e(tr('全书脉络', 'How the book is built'))}</h2>
      <ol class="home-spine">${spine.map(p => `<li><a href="${e(p.chapters[0].href)}">
        <span class="hs-range">${e(range(p))}</span>
        <strong>${e(p.title)}</strong>
        <span class="hs-intro">${e(p.intro)}</span></a></li>`).join('')}</ol>
    </section>
    ${main ? `<section class="home-main-sec">
      <h2 class="home-title">${e(main.title)}<span class="home-title-note">${e(tr('2026 年预印本，未经同行评审', '2026 preprints, not peer reviewed'))}</span></h2>
      <div class="home-theorems">${main.chapters.map(ch => `<a class="home-theorem" href="${e(ch.href)}"><span class="ht-num">${e(tr(`第 ${ch.number} 章`, `Chapter ${ch.number}`))}</span><strong>${e(ch.title)}</strong></a>`).join('')}</div>
    </section>` : ''}
    <section class="home-toc">
      <h2 class="home-title">${e(tr('目录', 'Contents'))}</h2>
      ${model.parts.map(p => `<div class="home-part"><h3>${e(`${p.label} ${p.title}`.trim())}</h3>
        <ol>${p.chapters.map(ch => `<li><a href="${e(ch.href)}"><span class="book-num">${e(ch.number)}</span><span>${e(ch.title)}</span></a></li>`).join('')}</ol></div>`).join('')}
    </section>
  </div>`;
}

export function contentsHTML(model, data) {
  const figCountOf = art => ((art?.html || '').match(/data-figure="/g) || []).length;
  return `<header class="chapter-head">
      <h1>${e(tr('目录', 'Contents'))}</h1>
      <p class="chapter-lead">${e(tr('全书按依赖顺序排列：预备知识、欧氏张量几何、算术张量几何、四个主定理、前沿文献、附录。每章下面列出它的各节。', 'The book is ordered by dependency: preliminaries, Euclidean tensor geometry, arithmetic tensor geometry, the four main theorems, the frontier, appendices. The sections of each chapter are listed under it.'))}</p>
    </header>
    ${model.parts.map(p => `<section id="part-${e(p.id)}" class="map-part-sec">
      <div class="map-part-head">
        <h2>${e(`${p.label} ${p.title}`)}</h2>
        <span class="badge">${p.chapters.length} ${e(tr('节', 'items'))}</span>
      </div>
      <p class="quiet">${e(p.intro)}</p>
      <div class="card-grid">${p.chapters.map(ch => {
        const isAlg = ch.kind === 'algorithm';
        const alg = isAlg ? data.algorithms.find(a => a.id === ch.ref) : null;
        const art = !isAlg ? data.articles.find(a => a.id === ch.ref) : null;
        const desc = isAlg ? (alg?.intuition || '') : (art?.summary || '');
        const figs = isAlg ? 1 : figCountOf(art);
        const typeLbl = isAlg ? tr('实验', 'Experiment') : ch.ref === 'verification-audit' ? tr('审计与证据', 'Audit') : tr('章', 'Chapter');
        return `<a class="card-link map-card" href="${e(ch.href)}">
          <div class="card-top-row">
            <span class="quiet">${e(ch.label)}</span>
            <div class="card-pills">
              <span class="badge">${e(typeLbl)}</span>
              ${figs ? `<span class="badge">${figs} ${e(tr('图示', figs === 1 ? 'figure' : 'figures'))}</span>` : ''}
              ${isAlg ? `<span class="badge">${e(tr('可试算', 'Lab'))}</span>` : ''}
            </div>
          </div>
          <h3>${e(ch.title)}</h3>
          <p>${isAlg ? inlineHTML(desc) : inlineHTML((art?.toc || []).filter(t => t.level === 2).map(t => t.title).join(' · '))}</p>
        </a>`;
      }).join('')}</div>
    </section>`).join('')}`;
}

export function algorithmsIndexHTML(model, data) {
  return `<header class="chapter-head">
      <div class="crumbs"><a href="#/">${e(tr('首页', 'Home'))}</a> › ${e(tr('实验', 'Experiments'))}</div>
      <h1>${e(tr('实验', 'Experiments'))}</h1>
      <p class="chapter-lead">${e(tr('实验在正文之外。每个实验页把正文的一组定义和例子写成可以运行的计算：浏览器里实时算出图和数值，给出伪代码和手算小例，并与仓库中的 Python 库 atglab 的结果对账。下面先按章列出各章对应的实验，再列出三个实验页。', 'The experiments lie outside the main text. Each experiment page turns a group of definitions and examples of the text into a computation that runs: figures and values are computed live in the browser, with pseudocode and a small worked example, and are reconciled with the Python library atglab in the repository. Below, the experiments are first listed chapter by chapter, followed by the three experiment pages.'))}</p>
    </header>
    ${experimentsByChapterHTML(model, data)}
    <h2 class="exp-pages-head">${e(tr('实验页', 'Experiment pages'))}</h2>
    <div class="card-grid alg-index-grid">${data.algorithms.map(a => {
      const ch = model.chapter('algorithm', a.id);
      const thumb = miniDiagramHTML(a.id);
      const previewFormula = a.math?.[0]?.formula ? `<div class="alg-preview-math">${mathHTML(a.math[0].formula)}</div>` : '';
      return `<article class="card alg-index-card">
        <a class="alg-card-main" href="#/algorithm/${e(a.id)}">
          <div class="badges"><span class="badge">${e(a.kind)}</span><span class="badge" title="${e(tr('一手来源（不是验证状态）', 'Primary source (not a verification status)'))}">${e(a.maturity)}</span></div>
          <h3>${e(a.title)}</h3>
          ${thumb ? `<div class="mini-svg-wrap">${thumb}</div>` : ''}
          ${previewFormula}
          <p class="quiet">${inlineHTML(a.intuition)}</p>
        </a>
        <div class="alg-card-foot">
          <a class="text-button" href="#/algorithm/${e(a.id)}">${e(ch?.label || '')} · ${e(tr('进入实验页 →', 'Read page →'))}</a>
          <a class="button secondary btn-sm" href="${e(routeURL('/lab', {preset: a.labPreset}))}">${e(tr('交互试算 →', 'Try in Lab →'))}</a>
        </div>
      </article>`;
    }).join('')}</div>`;
}

function algorithmMetricsHTML(id) {
  if (id === 'mean-width-pricing') {
    const tri = meanWidth2D(FIGURE_TRIANGLE);
    const tripod = tripodRatio();
    return `<div class="kpi-strip">
      <div class="kpi-tile"><span class="kpi-val">${tri.meanWidth.toFixed(2)}</span><span class="kpi-lbl">${e(tr('单位三角形 W(S)', 'Unit triangle W(S)'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${(tri.perimeter / tri.meanWidth).toFixed(2)}</span><span class="kpi-lbl">${e(tr('欧氏平直比值', 'Euclidean ratio'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">8/3</span><span class="kpi-lbl">${e(tr('三脚架临界共享率', 'Critical tripod rate'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${tripod.ratio.toFixed(2)}</span><span class="kpi-lbl">${e(tr('临界比值 9/4', 'Critical ratio 9/4'))}</span></div>
    </div>`;
  }
  if (id === 'adelic-smith-comparison') {
    const r = smithAdelic(FIGURE_SMITH.factors, FIGURE_SMITH.lambda);
    return `<div class="kpi-strip">
      <div class="kpi-tile"><span class="kpi-val">${r.totalLoss.toFixed(4)}</span><span class="kpi-lbl">${e(tr('总谱损失（diag 1,12,360）', 'Total loss (diag 1,12,360)'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${r.jensenBound.toFixed(4)}</span><span class="kpi-lbl">${e(tr('Jensen 中间界', 'Jensen bound'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${r.sharpArchBound.toFixed(4)}</span><span class="kpi-lbl">${e(tr('锐化界 λ ln(‖T‖/√q)', 'Sharp bound'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${r.archBound.toFixed(4)}</span><span class="kpi-lbl">${e(tr('阿基米德界 λ ln‖T‖', 'Archimedean bound'))}</span></div>
    </div>`;
  }
  if (id === 'spectral-height-beal') {
    const m1 = twoLayer(5, 1, 2), m3 = twoLayer(5, 3, 2), m5 = twoLayer(5, 5, 2), r3 = twoLayer(5, 3, 3);
    return `<div class="kpi-strip">
      <div class="kpi-tile"><span class="kpi-val">${m1.ratio.toFixed(2)}</span><span class="kpi-lbl">${e(tr('单零点 m=1（无贡献）', 'Simple zero m=1'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${m3.ratio.toFixed(2)}</span><span class="kpi-lbl">${e(tr('三重零点 b₂/ln 5', 'Triple zero b₂/ln 5'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${m5.ratio.toFixed(2)}</span><span class="kpi-lbl">${e(tr('p|m 处 m=5（b₂/ln 5）', 'p|m at m=5 (b₂/ln 5)'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${r3.ratio.toFixed(2)}</span><span class="kpi-lbl">${e(tr('全实 T=3（m=3）', 'Totally real T=3 (m=3)'))}</span></div>
    </div>`;
  }
  return '';
}

export function algorithmPageHTML(model, data, id) {
  const alg = data.algorithms.find(a => a.id === id), ch = model.chapter('algorithm', id);
  if (!alg || !ch) return null;
  const sections = [];
  const sec = (k, t, b) => { sections.push([k, t]); return `<section class="ch-section" id="${e(k)}"><h2>${e(t)}</h2>${b}</section>`; };
  const ghUrl = githubBlobURL(data.config.repository, data.formalization?.ref || 'main', alg.githubPath || '');
  const diagram = algorithmDiagramHTML(id);
  const leanCard = optionalLeanCard(data.formalization, `algorithm:${id}`);
  if (leanCard) sections.push(['lean-card', tr('Lean 4 对应', 'In Lean 4')]);
  const stepLen = alg.example?.walkthrough?.length || 0;

  const html = `<header class="chapter-head">
      <div class="crumbs"><a href="#/contents">${e(tr('目录', 'Contents'))}</a> › ${e(ch.part.title)}</div>
      <h1><span class="book-num">${e(ch.number)}</span>${e(alg.title)}</h1>
      <div class="badges"><span class="badge">${e(alg.kind)}</span><span class="badge" title="${e(tr('一手来源（不是验证状态）', 'Primary source (not a verification status)'))}">${e(alg.maturity)}</span></div>
      <p class="chapter-lead">${inlineHTML(alg.intuition)}</p>
      <div class="actions">
        <a class="button primary" href="${e(routeURL('/lab', {preset: alg.labPreset}))}">${e(tr('在交互实验台试算 →', 'Open in Interactive Lab →'))}</a>
        <a class="button secondary" href="${e(ghUrl)}" target="_blank" rel="noopener noreferrer">${e(tr('GitHub 源码 ↗', 'Source on GitHub ↗'))}</a>
      </div>
    </header>`
    + algorithmMetricsHTML(id)
    + (diagram ? sec('diagram', tr('数学几何 / 数值直观图', 'Visual Intuition'), diagram) : '')
    + sec('math', tr('核心数学陈述', 'Core Statements'), alg.math.map(m => `<div class="card"><h3>${inlineHTML(m.label)}</h3><div class="math-display">${mathHTML(m.formula)}</div><p>${inlineHTML(m.explanation)}</p></div>`).join(''))
    + sec('pseudocode', tr('计算配方 / 伪代码', 'Computational Recipe / Pseudocode'), `<div class="pseudocode-card"><div class="pseudocode-head"><span>${e(alg.githubPath)}</span><button type="button" class="text-button" data-copy-pseudo>${e(tr('复制', 'Copy'))}</button></div><pre><code>${e(alg.pseudocode)}</code></pre></div>`)
    + sec('steps', tr('执行步骤', 'Steps'), `<ol>${alg.steps.map(s => `<li><strong>${e(s.title)}</strong>${e(tr('：', ': '))}${inlineHTML(s.body)}</li>`).join('')}</ol>`)
    + sec('example', tr('步进手算演示', 'Worked Example'), `<div class="ch-example" data-stepper><p><strong>${inlineHTML(alg.example.input)}</strong></p><div class="stepper-bar"><button type="button" class="button secondary" data-step-prev>← ${e(tr('上一步', 'Prev'))}</button><button type="button" class="button secondary" data-step-next>${e(tr('下一步', 'Next'))} →</button><button type="button" class="text-button" data-step-all>${e(tr('全部显示', 'Show all'))}</button><span class="stepper-status" data-step-status>${e(isEn() ? `${stepLen} steps` : `共 ${stepLen} 步`)}</span></div><div class="stepper-progress"><div class="stepper-progress-bar" data-step-bar style="width:100%"></div></div><ol class="stepper-list">${alg.example.walkthrough.map((l, i) => `<li data-step-item="${i}">${inlineHTML(l)}</li>`).join('')}</ol><p><strong>${e(tr('结果：', 'Result: '))}</strong>${inlineHTML(alg.example.result)}</p><p class="quiet"><strong>${e(tr('核对：', 'Check: '))}</strong>${inlineHTML(alg.example.verification)}</p></div>`)
    + sec('io', tr('输入、输出与适用条件', 'Input, Output & Conditions'), `<dl class="ch-facts"><dt>${e(tr('输入', 'Input'))}</dt><dd>${inlineHTML(alg.input)}</dd><dt>${e(tr('输出', 'Output'))}</dt><dd>${inlineHTML(alg.output)}</dd><dt>${e(tr('适用条件', 'Conditions'))}</dt><dd>${inlineHTML(alg.conditions)}</dd></dl>`)
    + sec('pitfalls', tr('常见误读与适用边界', 'Pitfalls & Scope'), `<ul>${alg.pitfalls.map(p => `<li>${inlineHTML(p)}</li>`).join('')}</ul>`)
    + ((alg.sources || []).length ? sec('sources', tr('一手出处', 'Primary Sources'), `<ul>${alg.sources.map(src => `<li>${inlineHTML(src)}</li>`).join('')}</ul><p class="quiet">${e(tr('出处核对日期', 'Sources checked on'))} ${e(data.config.checkedAt || '')}${e(tr('；预印本，未经同行评审。', '; preprints, not peer reviewed.'))}</p>`) : '')
    + leanCard
    + pagerHTML(model, ch);

  const aside = `<section><h4>${e(tr('本页导航', 'On this page'))}</h4><ul class="book-links">${sections.map(([k, t]) => `<li><a href="${e(routeURL(`/algorithm/${id}`, {section: k}))}">${e(t)}</a></li>`).join('')}</ul></section>`
    + notationCardHTML(ALG_NOTATION[id]);
  return {html, aside, chapter: ch, title: `${ch.label} ${alg.title}`};
}

export function articlePageHTML(model, data, id, params = new URLSearchParams()) {
  const art = data.articles.find(a => a.id === id), ch = model.chapter('article', id);
  if (!art) return null;
  const pathInfo = pathContext(data, id, params);
  const rawBody = renumberLinks(model, art.html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/, ''));
  let body = hydrateFigures(rawBody, data);
  if (pathInfo.before) {
    const marker = '<h2 id="' + pathInfo.before + '">';
    body = body.replace(marker, pathInfo.footer + marker);
  }
  const figCount = (rawBody.match(/data-figure="/g) || []).length;
  const prose = art.text.replace(/\]\(https?:\/\/[^)]+\)/g, ']').replace(/\]\(#\/[^)]+\)/g, ']');
  const wordEst = Math.max(2, Math.round(isEn() ? prose.split(/\s+/).length / 210 : prose.length / 420));
  const meta = ARTICLE_META[id] || {};
  const exp = chapterExperiments(id) || {};
  const metaLab = (exp.labs || [])[0];
  const relatedAlgs = (exp.pages || []).map(mid => data.algorithms.find(a => a.id === mid)).filter(Boolean);

  const metaBar = `<div class="chapter-meta-bar">
    <span class="badge">${e(ch?.part.label || '')}</span>
    <span class="badge">${e(isEn() ? `~${wordEst} min read` : `预计阅读 ${wordEst} 分钟`)}</span>
    ${figCount ? `<span class="badge">${figCount} ${e(tr('张可视化图示', figCount === 1 ? 'visual figure' : 'visual figures'))}</span>` : ''}
    ${metaLab ? `<a class="badge meta-jump" href="${e(routeURL('/lab', {preset: metaLab}))}">${e(tr('打开相关实验 →', 'Open related lab →'))}</a>` : ''}
  </div>`;

  const relatedAside = relatedAlgs.length ? `<section class="aside-card">
    <h4>${e(tr('相关实验', 'Related experiments'))}</h4>
    <ul class="book-links">
      ${relatedAlgs.map(a => `<li><a href="#/algorithm/${e(a.id)}">${e(a.title)}</a></li>`).join('')}
      ${metaLab ? `<li><a href="${e(routeURL('/lab', {preset: metaLab}))}">${e(tr('交互实验台试算 →', 'Try in Lab →'))}</a></li>` : ''}
    </ul>
  </section>` : '';

  const sectionNav = `<section><h4>${e(tr('本章目录', 'Contents'))}</h4><ul class="book-links">${(art.toc || []).filter(t => t.level === 2).map(t => `<li><a href="${e(routeURL(`/read/${id}`, {section: t.id}))}">${inlineHTML(t.title)}</a></li>`).join('')}</ul></section>`;
  const aside = pathInfo.side + sectionNav + notationCardHTML(meta.notation)
    + relatedAside;

  return {
    html: `<header class="chapter-head"><div class="crumbs"><a href="#/contents">${e(tr('目录', 'Contents'))}</a> › ${e(ch?.part.title || '')}</div><h1><span class="book-num">${e(ch?.number || '')}</span>${e(ch?.title || art.title)}</h1>${metaBar}</header>${pathInfo.bar}<details class="mobile-sections"><summary>${tr("本章目录","On this page")}</summary>${sectionNav}</details><article class="prose">${body}${chapterExperimentsHTML(id, data)}</article>${pathInfo.before ? "" : pathInfo.footer}${readingList(data, id)}${ch ? pagerHTML(model, ch) : ''}`,
    aside, chapter: ch, title: ch ? `${ch.label} ${ch.title}` : art.title,
  };
}

// Section numbers are shared across languages. Resolve the localized anchor at render time.
function studyStep(data, key, idx) {
  const entry = data.learn[key].steps[idx];
  const art = data.articles.find(a => a.id === entry.article);
  const heading = art.toc.filter(t => t.level === 2)[entry.section - 1];
  const href = routeURL('/read/' + entry.article, {via:key,step:idx+1,section:entry.section === 1 ? '' : heading.id});
  const name = entry.section===1 && entry.until>1 ? art.title : heading.title.replace(/^(?:第.步：|Step [0-9]+: )/, '');
  return {...entry, name, href};
}

export function learnHTML(data, goal) {
  const key = Object.hasOwn(data.learn, goal) ? goal : 'core';
  const g = data.learn[key], shared = key === 'core';
  const selected = g.steps.map((_,i) => studyStep(data,key,i));
  const papers = g.papers.map(id => data.papers.items.find(p => p.id === id));
  const title = tr('学习路线','Study paths');
  const tab = ([id,p]) => `<a href="#/learn?goal=${e(id)}"${id === key ? ' aria-current="page"' : ''}>${e(p.label)}<span aria-hidden="true">›</span></a>`;
  const html = `<div class="study">
    <nav class="study-topics" aria-label="${title}"><b>${title}</b>${Object.entries(data.learn).map(tab).join('')}</nav>
    <div class="study-main">
      <div class="home-kicker">${tr('研究生导读','Graduate guide')}　/　${e(g.label)}</div>
      <h1>${e(g.title)}</h1>
      <p class="study-question">${e(g.problem)}</p>
      <p>${e(g.reason)}</p>
      ${shared ? '' : `<div class="study-links"><a href="#/papers/${e(papers[0].id)}">${tr('直达论文导读','Go directly to the paper')} · ${e(papers[0].locator)} →</a> <span>${tr('预印本','Preprint')}</span></div>`}
      <details class="recall"><summary>${tr('快速回顾','Quick refresher')}</summary><p>${e(g.recall)}</p></details>
      <h2>${shared ? tr('先读这四步','Four steps to start') : tr('按需补读','What to read next')}</h2>
      <p class="study-skip">${e(g.later)}</p>
      <ol class="study-sequence">${selected.map((s,i) => `<li><a href="${e(s.href)}"><span>0${i+1}</span><div><strong>${inlineHTML(s.name)}</strong> <small class="study-range">§${s.section}${s.section<s.until?'–'+s.until:''}</small><p>${e(s.task)}</p></div><span>→</span></a></li>`).join('')}</ol>
      <h2>${tr('回到论文','Back to the papers')}</h2>
      <p class="study-skip">${tr('首篇是本路线的切入点，其余供对照或延伸。近期结果按预印本陈述。','Start with the first paper. The others provide context or extensions. Recent results are preprint claims.')} <a href="#/read/verification-audit">${tr('核验范围','Scope of checks')} ↗</a></p>
      <div class="study-sources">${papers.map(p=>`<a href="#/papers/${e(p.id)}"><small>${e(p.id)}</small><strong>${e((isEn()?p.en:p.zh).title)}</strong><span>${e(p.locator)} →</span></a>`).join('')}</div>
    </div>
  </div>`;
  return {title:g.label + ' · ' + title,html,noToc:true,nav:'learn'};
}

function pathContext(data,id,params) {
  const key = params.get('via'), idx = Number(params.get('step'))-1;
  const g = Object.hasOwn(data.learn,key) ? data.learn[key] : null;
  const active = g && g.steps[idx]?.article === id;
  const back = (k,label) => `<a href="#/learn?goal=${e(k)}">${e(label)}</a>`;
  const associated = Object.entries(data.learn).filter(([,p])=>p.steps.some(s=>s.article===id));
  const links = associated.length ? associated.map(([k,p])=>back(k,p.label)).join('') : back('core',tr('共同主线','Shared ideas'));
  if (!active) return {bar:'',side:'',footer:''};
  const next = idx+1 < g.steps.length ? studyStep(data,key,idx+1) : null;
  const end = key==='core' ? back(key,tr('选一个问题继续 →','Choose a problem →')) : `<a href="#/papers/${e(g.papers[0])}">${tr('读目标论文','Read target paper')} →</a>`;
  const endAt = g.steps[idx].until;
  const before = data.articles.find(a=>a.id===id).toc.filter(t=>t.level===2)[endAt]?.id;
  const jump = next ? `<a href="${e(next.href)}">${tr('下一步','Next')} · ${inlineHTML(next.name)} →</a>` : end;
  const route = `${back(key,g.label)} · ${idx+1}/${g.steps.length}`;
  const step = g.steps[idx];
  const task = `<strong>§${step.section}${step.section<step.until?'–'+step.until:''} · ${e(step.task)}</strong>`;
  return {
    before,
    bar:`<div class="study-context">${route}${task}${jump}</div>`,
    side:`<section class="aside-card study-aside">${route}${task}${jump}</section>`,
    footer:`<div class="study-links study-resume">${route} ${jump}</div>`
  };
}
