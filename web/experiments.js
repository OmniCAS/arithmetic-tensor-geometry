// Experiments by chapter: which in-chapter interactive figures, experiment pages and lab tabs
// belong to each chapter of the main text. One table feeds the box at the end of a chapter
// and the "by chapter" list on the experiments index.
import {escapeHTML as e, routeURL} from './lib.js';
import {tr} from './i18n.js';

const FIGURES = {
  'fig-prime-depth': ['素数 2 处的局部损失随重数的变化', 'Local loss at the prime 2 as the multiplicity varies'],
  'fig-smith-ranks': ['Smith 标准形、模 p 的秩与秩亏损（可改矩阵）', 'Smith normal form, ranks modulo p and rank losses (editable matrix)'],
  'fig-placement-price': ['三点放置的价格：半周长、Steiner 树与导线和（可拖动）', 'Prices of a three-point placement: half-perimeter, Steiner tree and wire sum (draggable)'],
  'fig-hull-absorption': ['凸包内部的点不改变共享价格', 'Points inside the hull do not change the shared price'],
  'fig-tripod-rate': ['三脚架的共享率下界与比值 9/4（可拖动臂长）', 'Shared rate bound on a tripod and the ratio 9/4 (draggable arms)'],
  'fig-rect-exponent': ['矩形矩阵乘法指数随形状参数的变化', 'The rectangular exponent as the shape parameter varies'],
  'fig-softw-curve': ['直和规则 soft_w 的曲线', 'The curve of the direct-sum rule soft_w'],
  'fig-two-error-decay': ['两种误差同时趋于零时界的衰减', 'Decay of the bound as both errors tend to zero'],
  'fig-two-layer-calc': ['两层局部量与谱高度的计算器', 'Calculator for the two-layer local quantities and the spectral height'],
};

const LABS = {
  'mean-width': ['实验台：凸包平均宽度', 'Lab: convex-hull mean width'],
  adelic: ['实验台：各素数处的秩亏损与高度', 'Lab: rank losses at the primes and the height'],
  'spectral-height': ['实验台：abc 三元组与两层局部量', 'Lab: abc triples and two-layer quantities'],
  'rect-softw': ['实验台：矩形指数与 soft_w', 'Lab: rectangular exponents and soft_w'],
};

// chapter id -> {figures, pages, labs}
export const CHAPTER_EXPERIMENTS = {
  introduction: {figures: ['fig-prime-depth'], pages: ['mean-width-pricing', 'adelic-smith-comparison'], labs: ['mean-width', 'adelic']},
  'metric-geometry': {pages: ['mean-width-pricing'], labs: ['mean-width']},
  valuations: {figures: ['fig-smith-ranks'], pages: ['adelic-smith-comparison'], labs: ['adelic']},
  heights: {labs: ['spectral-height']},
  'placements-prices': {figures: ['fig-placement-price'], pages: ['mean-width-pricing'], labs: ['mean-width']},
  'euclidean-price-theorem': {figures: ['fig-hull-absorption'], pages: ['mean-width-pricing'], labs: ['mean-width']},
  'spectral-flatness': {figures: ['fig-tripod-rate'], pages: ['mean-width-pricing']},
  'omega-nine-fourths': {pages: ['mean-width-pricing'], labs: ['rect-softw']},
  'exponents-circuits': {figures: ['fig-rect-exponent'], labs: ['rect-softw']},
  'tensor-functionals': {figures: ['fig-prime-depth', 'fig-softw-curve'], pages: ['adelic-smith-comparison'], labs: ['rect-softw']},
  'adelic-comparison-theorem': {pages: ['adelic-smith-comparison'], labs: ['adelic']},
  'two-error-bound': {figures: ['fig-two-error-decay']},
  'spectral-height-def': {figures: ['fig-two-layer-calc'], pages: ['spectral-height-beal'], labs: ['spectral-height']},
  'absolute-height-inequality': {pages: ['spectral-height-beal'], labs: ['spectral-height']},
  'vojta-abc': {labs: ['spectral-height']},
  'dedekind-erh': {pages: ['adelic-smith-comparison'], labs: ['adelic']},
  'beal-theorem': {pages: ['spectral-height-beal'], labs: ['spectral-height']},
};

export function chapterExperiments(id) { return CHAPTER_EXPERIMENTS[id] || null; }

function itemsHTML(x, data, {withFigures}) {
  const out = [];
  if (withFigures) for (const f of x.figures || []) out.push(`<li><span class="exp-kind">${e(tr('本章内的图', 'Figure in this chapter'))}</span>${e(tr(...FIGURES[f]))}</li>`);
  for (const p of x.pages || []) {
    const a = data.algorithms.find(t => t.id === p);
    if (a) out.push(`<li><span class="exp-kind">${e(tr('实验页', 'Experiment page'))}</span><a href="#/algorithm/${e(a.id)}">${e(a.title)}</a></li>`);
  }
  for (const l of x.labs || []) out.push(`<li><span class="exp-kind">${e(tr('可改参数', 'Editable'))}</span><a href="${e(routeURL('/lab', {preset: l}))}">${e(tr(...LABS[l]))}</a></li>`);
  return out.join('');
}

// Box at the end of a chapter.
export function chapterExperimentsHTML(id, data) {
  const x = CHAPTER_EXPERIMENTS[id];
  if (!x) return '';
  return `<section class="chapter-experiments" aria-label="${e(tr('相关实验', 'Related experiments'))}">
    <h2>${e(tr('相关实验', 'Related experiments'))}</h2>
    <p class="quiet">${e(tr('实验在正文之外，用来把本章的定义和例子换成自己的数再算一遍。', 'Experiments lie outside the main text; they let you redo the definitions and examples of this chapter with your own numbers.'))}</p>
    <ul>${itemsHTML(x, data, {withFigures: true})}</ul>
  </section>`;
}

// Table on the experiments index: one row per chapter that has experiments.
export function experimentsByChapterHTML(model, data) {
  const rows = Object.entries(CHAPTER_EXPERIMENTS).map(([id, x]) => {
    const ch = model.chapter('article', id);
    if (!ch) return '';
    const figs = (x.figures || []).map(f => `<li>${e(tr(...FIGURES[f]))}</li>`).join('');
    return `<tr><th scope="row"><a href="#/read/${e(id)}">${e(ch.label)} ${e(ch.title)}</a></th>
      <td>${figs ? `<ul>${figs}</ul>` : '<span class="quiet">—</span>'}</td>
      <td><ul>${itemsHTML(x, data, {withFigures: false})}</ul></td></tr>`;
  }).join('');
  return `<section class="exp-by-chapter">
    <h2>${e(tr('按章查找', 'By chapter'))}</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>${e(tr('章', 'Chapter'))}</th><th>${e(tr('章内的互动图', 'Interactive figures in the chapter'))}</th><th>${e(tr('实验页与实验台', 'Experiment pages and lab'))}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>`;
}
