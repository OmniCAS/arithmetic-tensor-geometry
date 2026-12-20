// Interactive figures inside the chapters (placements-prices, spectral-flatness, valuations, spectral-height-def).
// Each figure renders a complete static state as HTML (so it means something without JavaScript); bindLiveFigures()
// then attaches pointer and keyboard handlers. Every number is computed by web/lab-core.js; formatting helpers come
// from web/lib.js. Colors and classes follow web/diagrams.js.
import {escapeHTML as e, fractionString} from './lib.js';
import {tr} from './i18n.js';
import {placementQuantities, tripodQuantities, smithNormalForm, rankModP, frobeniusNorm, smithAdelic, twoLayer, padicValuation} from './lab-core.js';

const f4 = x => (Number.isFinite(x) ? x.toFixed(4) : '—');
const f2 = x => (Number.isFinite(x) ? x.toFixed(2) : '—');
const withFrac = x => { const s = fractionString(x); return s ? `${f4(x)} (= ${s})` : f4(x); };
const row = (label, ref, value) => `<div><dt>${label}<span class="live-ref">${e(ref)}</span></dt><dd>${value}</dd></div>`;
const toSvg = (svg, ev) => {
  const pt = svg.createSVGPoint();
  pt.x = ev.clientX; pt.y = ev.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
};
const handleHTML = (i, name, [x, y], aria, labelDx = 11, labelDy = -11) => `<g data-handle="${i}" tabindex="0" role="button" aria-label="${e(aria)}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
      <circle r="24" class="live-hit"/><circle r="11" class="live-ring"/><circle r="6.5" class="tile-3"/>
      <text x="${labelDx}" y="${labelDy}" class="tile-lbl">${name}</text>
    </g>`;

// Arrow keys move by `step` (Shift: 5 steps); returns [dx, dy] in screen directions or null.
function arrowDelta(ev) {
  const k = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[ev.key];
  return k ? k.map(v => v * (ev.shiftKey ? 5 : 1)) : null;
}

// Pointer drag on [data-handle] children of `svg`; onMove(index, svgPoint) / onKey(index, [dx, dy]).
function bindHandles(svg, onMove, onKey) {
  svg.querySelectorAll('[data-handle]').forEach(h => {
    const i = Number(h.dataset.handle);
    h.addEventListener('pointerdown', ev => { ev.preventDefault(); h.focus({preventScroll: true}); h.setPointerCapture(ev.pointerId); h.classList.add('is-dragging'); });
    h.addEventListener('pointermove', ev => { if (h.hasPointerCapture(ev.pointerId)) onMove(i, toSvg(svg, ev)); });
    const end = ev => { if (h.hasPointerCapture(ev.pointerId)) h.releasePointerCapture(ev.pointerId); h.classList.remove('is-dragging'); };
    h.addEventListener('pointerup', end);
    h.addEventListener('pointercancel', end);
    h.addEventListener('keydown', ev => { const d = arrowDelta(ev); if (d) { ev.preventDefault(); onKey(i, d); } });
  });
}

// ---------------------------------------------------------------------------
// 1. Placement and price (placements-prices): three draggable sites in the plane.
// ---------------------------------------------------------------------------
const PL = {ox: 110, oy: 250, s: 160, xmin: -0.6, xmax: 2.15, ymin: -0.22, ymax: 1.48, step: 0.05};
const UNIT_TRIANGLE = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
const plPx = ([x, y]) => [PL.ox + PL.s * x, PL.oy - PL.s * y];
const NAMES = ['A', 'B', 'C'];

export function placementDyn(pts) {
  const q = placementQuantities(pts);
  const px = pts.map(plPx);
  const cx = (px[0][0] + px[1][0] + px[2][0]) / 3, cy = (px[0][1] + px[1][1] + px[2][1]) / 3;
  const sideLabel = (i, j, name, val) => {
    const mx = (px[i][0] + px[j][0]) / 2, my = (px[i][1] + px[j][1]) / 2;
    let dx = mx - cx, dy = my - cy;
    const n = Math.hypot(dx, dy) || 1;
    dx /= n; dy /= n;
    const anchor = dx > 0.35 ? 'start' : dx < -0.35 ? 'end' : 'middle';
    return `<text x="${(mx + dx * 10).toFixed(1)}" y="${(my + dy * 10 + 4 + (anchor === 'middle' ? dy * 6 : 0)).toFixed(1)}" text-anchor="${anchor}" class="dim-txt">${name} = ${f2(val)}</text>`;
  };
  const hub = plPx(q.hub);
  const tree = px.map(p => `<line x1="${hub[0].toFixed(1)}" y1="${hub[1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" class="live-tree"/>`).join('');
  const svg = `<polygon points="${px.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" class="tile-1"/>
      ${tree}${q.hubVertex < 0 ? `<circle cx="${hub[0].toFixed(1)}" cy="${hub[1].toFixed(1)}" r="3.5" class="live-hub"/>` : ''}
      ${sideLabel(0, 1, 'a', q.wires[0])}${sideLabel(1, 2, 'b', q.wires[1])}${sideLabel(2, 0, 'c', q.wires[2])}`;
  const readout = [
    row(e(tr('导线长度 a, b, c', 'Wire lengths a, b, c')), tr('定义 4.1、引理 3.1', 'Def. 4.1, Lemma 3.1'), q.wires.map(f4).join(' · ')),
    row(e(tr('周长 a + b + c', 'Perimeter a + b + c')), tr('命题 4.2', 'Prop. 4.2'), f4(q.perimeter)),
    row(e(tr('共享率下界 diam(S)', 'Lower bound diam(S)')), tr('命题 3.3', 'Prop. 3.3'), f4(q.diam)),
    row(e(tr('共享率上界：最短连接树', 'Upper bound: shortest tree')), tr('命题 3.3', 'Prop. 3.3'), f4(q.treeLength)),
    row(e(tr('平面共享率 D = W(S)（半周长）', 'Planar rate D = W(S) (half perimeter)')), tr('第 3 章命题 4.5；第 9 章命题 3.2', 'Ch. 3 Prop. 4.5; Ch. 9 Prop. 3.2'), f4(q.meanWidth)),
    row(e(tr('ω 的下界 (a + b + c)/D', 'Bound on ω: (a + b + c)/D')), tr('命题 4.2、注 4.5', 'Prop. 4.2, Rem. 4.5'), f4(q.ratio)),
  ].join('');
  return {svg, readout};
}

function placementHTML() {
  const pts = UNIT_TRIANGLE;
  const {svg, readout} = placementDyn(pts);
  const cap = tr(
    '拖动 A、B、C，或聚焦后用方向键移动（Shift 加大步长）。三角形是凸包，虚线是可经过辅助点的最短连接树。读数依次是：导线长度（定义 4.1、引理 3.1）；共享率 D 的上下界，即直径与最短连接树长（命题 3.3）；凸包半周长 W(S)（第 3 章命题 4.4、4.5），即例 4.4 所取的平面共享率；命题 4.2 的比值 (a + b + c)/D，平面上恒为 2（注 4.5）。初始位置是例 4.4 的单位等边三角形。',
    'Drag A, B, C, or focus one and use the arrow keys (Shift for larger steps). The triangle is the convex hull; the dashed lines are the shortest connecting tree, auxiliary points allowed. Readings: wire lengths (Definition 4.1, Lemma 3.1); the bounds on the shared-label rate D, namely the diameter and the shortest tree (Proposition 3.3); the half perimeter W(S) of the hull (Chapter 3, Propositions 4.4–4.5), the planar rate used in Example 4.4; and the ratio (a + b + c)/D of Proposition 4.2, always 2 in the plane (Remark 4.5). The start is the unit equilateral triangle of Example 4.4.'
  );
  return `<figure class="math-fig live-fig" data-live="placement" data-points="${e(JSON.stringify(pts))}">
    <svg viewBox="0 0 468 300" role="group" aria-label="${e(tr('平面上的三点放置', 'Three sites in the plane'))}">
      <rect x="4" y="4" width="460" height="292" rx="8" class="cell-head"/>
      <g data-dyn>${svg}</g>
      ${pts.map((p, i) => handleHTML(i, NAMES[i], plPx(p), tr(`点 ${NAMES[i]}，方向键移动`, `Site ${NAMES[i]}, arrow keys move it`), ...[[-24, 20], [12, 20], [12, -10]][i])).join('')}
    </svg>
    <dl class="live-readout" aria-live="polite">${readout}</dl>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function bindPlacement(fig) {
  const svg = fig.querySelector('svg');
  const pts = JSON.parse(fig.dataset.points);
  const clamp = ([x, y]) => [Math.min(PL.xmax, Math.max(PL.xmin, x)), Math.min(PL.ymax, Math.max(PL.ymin, y))];
  const paint = () => {
    const {svg: dyn, readout} = placementDyn(pts);
    svg.querySelector('[data-dyn]').innerHTML = dyn;
    fig.querySelector('.live-readout').innerHTML = readout;
    svg.querySelectorAll('[data-handle]').forEach((h, i) => { const [x, y] = plPx(pts[i]); h.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); });
  };
  bindHandles(svg,
    (i, p) => { pts[i] = clamp([(p.x - PL.ox) / PL.s, (PL.oy - p.y) / PL.s]); paint(); },
    (i, [dx, dy]) => { pts[i] = clamp([pts[i][0] + dx * PL.step, pts[i][1] - dy * PL.step]); paint(); });
}

// ---------------------------------------------------------------------------
// 2. Tripod and shared-label rate (spectral-flatness): three tips sliding along their arms.
// ---------------------------------------------------------------------------
const TP = {O: [234, 186], s: 68, min: 0.1, max: 2.4, step: 0.05, dirs: [[-Math.sqrt(3) / 2, 0.5], [Math.sqrt(3) / 2, 0.5], [0, -1]], barX: 30, barW: 408, barMax: 7.5, barY: 300};
const ARM_NAMES = ['α', 'β', 'γ'];
const tipPx = (i, len) => [TP.O[0] + TP.dirs[i][0] * TP.s * len, TP.O[1] + TP.dirs[i][1] * TP.s * len];

export function tripodDyn(arms) {
  const q = tripodQuantities(arms);
  const armLines = arms.map((a, i) => {
    const [x, y] = tipPx(i, a), [mx, my] = tipPx(i, a / 2);
    const off = i === 2 ? [12, 4] : [TP.dirs[i][0] > 0 ? 6 : -6, -8];
    return `<line x1="${TP.O[0]}" y1="${TP.O[1]}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="live-arm"/>
      <text x="${(mx + off[0]).toFixed(1)}" y="${(my + off[1]).toFixed(1)}" text-anchor="${i === 2 || TP.dirs[i][0] > 0 ? 'start' : 'end'}" class="dim-txt">${ARM_NAMES[i]} = ${f2(a)}</text>`;
  }).join('');
  const bx = v => TP.barX + (Math.min(v, TP.barMax) / TP.barMax) * TP.barW;
  const y = TP.barY;
  const bar = `<line x1="${TP.barX}" y1="${y + 9}" x2="${TP.barX + TP.barW}" y2="${y + 9}" class="dim-line"/>
      <rect x="${bx(q.lower).toFixed(1)}" y="${y}" width="${Math.max(2, bx(q.upper) - bx(q.lower)).toFixed(1)}" height="18" rx="3" class="tile-1"/>
      <line x1="${bx(q.dStar).toFixed(1)}" y1="${y - 5}" x2="${bx(q.dStar).toFixed(1)}" y2="${y + 23}" class="live-mark"/>
      <text x="${bx(q.dStar).toFixed(1)}" y="${y - 9}" text-anchor="middle" class="tile-gcd">D* = ${f2(q.dStar)}</text>
      <text x="${bx(q.lower).toFixed(1)}" y="${y + 36}" text-anchor="end" class="dim-txt">${e(tr('最大导线', 'max wire'))} ${f2(q.lower)}</text>
      <text x="${bx(q.upper).toFixed(1)}" y="${y + 36}" text-anchor="start" class="dim-txt">α+β+γ = ${f2(q.upper)}</text>`;
  const svg = armLines + bar;
  const readout = [
    row(e(tr('臂长 α, β, γ', 'Arms α, β, γ')), tr('定义 3.1', 'Def. 3.1'), arms.map(f2).join(' · ')),
    row(e(tr('导线 α+β, β+γ, γ+α', 'Wires α+β, β+γ, γ+α')), tr('定义 3.1', 'Def. 3.1'), q.wires.map(f2).join(' · ')),
    row(e(tr('周长 2(α+β+γ)', 'Perimeter 2(α+β+γ)')), tr('定义 3.1', 'Def. 3.1'), f4(q.perimeter)),
    row(e(tr('共享率 D 的范围', 'Range of the rate D')), tr('命题 3.3', 'Prop. 3.3'), `[${f4(q.lower)}, ${f4(q.upper)}]`),
    row(e(tr('D* = Σaᵢ − (Σ1/aᵢ)⁻¹，D ≥ D*', 'D* = Σaᵢ − (Σ1/aᵢ)⁻¹, D ≥ D*')), tr('命题 4.1、例 4.2', 'Prop. 4.1, Ex. 4.2'), withFrac(q.dStar)),
    row(e(tr('ω ≥ 2(α+β+γ)/D，取 D = D*', 'ω ≥ 2(α+β+γ)/D at D = D*')), tr('命题 3.4、例 3.5', 'Prop. 3.4, Ex. 3.5'), withFrac(q.ratioAtDStar)),
    row(e(tr('同一比值，取 D = α+β+γ', 'Same ratio at D = α+β+γ')), tr('命题 3.4', 'Prop. 3.4'), f4(q.ratioAtUpper)),
  ].join('');
  return {svg, readout};
}

function tripodHTML() {
  const arms = [1, 1, 1];
  const unit = tripodQuantities(arms);
  const {svg, readout} = tripodDyn(arms);
  const cap = tr(
    `拖动三个端点沿各自的臂滑动，或聚焦后用方向键改变臂长（步长 0.05，Shift 为 0.25）；臂间的夹角只是画法，三脚架是度量树，端点间的距离经过中心 o。读数：臂长、导线与周长（定义 3.1），共享率范围（命题 3.3），命题 4.1 的下界 D*，以及命题 3.4 的比值 2(α+β+γ)/D 分别取 D = D* 与 D = α+β+γ。下方横条是命题 3.3 的范围，竖线是 D*。初始为单位臂三脚架：D* = ${fractionString(unit.dStar)}，比值 ${fractionString(unit.ratioAtDStar)}（例 3.5、例 4.2）。`,
    `Drag the three tips along their arms, or focus one and use the arrow keys (step 0.05, Shift 0.25). The angles between the arms are only a drawing convention: the tripod is a metric tree and tip-to-tip distances pass through the centre o. Readings: arms, wires and perimeter (Definition 3.1), the range of the rate (Proposition 3.3), the lower bound D* of Proposition 4.1, and the ratio 2(α+β+γ)/D of Proposition 3.4 at D = D* and at D = α+β+γ. The bar is the range of Proposition 3.3, the tick is D*. The start is the unit-arm tripod: D* = ${fractionString(unit.dStar)}, ratio ${fractionString(unit.ratioAtDStar)} (Examples 3.5 and 4.2).`
  );
  const track = [0, 1, 2].map(i => { const [x, y] = tipPx(i, TP.max); return `<line x1="${TP.O[0]}" y1="${TP.O[1]}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="live-track"/>`; }).join('');
  return `<figure class="math-fig live-fig" data-live="tripod" data-arms="${e(JSON.stringify(arms))}">
    <svg viewBox="0 0 468 350" role="group" aria-label="${e(tr('三脚架：中心 o 与三个端点', 'Tripod: centre o and three tips'))}">
      <rect x="4" y="4" width="460" height="342" rx="8" class="cell-head"/>
      ${track}
      <g data-dyn>${svg}</g>
      <circle cx="${TP.O[0]}" cy="${TP.O[1]}" r="5" class="tile-2"/>
      <text x="${TP.O[0] - 16}" y="${TP.O[1] - 8}" class="tile-sub">o</text>
      ${arms.map((a, i) => handleHTML(i, NAMES[i], tipPx(i, a), tr(`端点 ${NAMES[i]}，臂长 ${ARM_NAMES[i]}，方向键调整`, `Tip ${NAMES[i]}, arm ${ARM_NAMES[i]}, arrow keys adjust it`), ...[[-14, 28], [4, 28], [12, 4]][i])).join('')}
    </svg>
    <div class="live-controls"><button type="button" class="chip" data-tripod-reset>${e(tr('单位臂三脚架', 'Unit-arm tripod'))}</button></div>
    <dl class="live-readout" aria-live="polite">${readout}</dl>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function bindTripod(fig) {
  const svg = fig.querySelector('svg');
  const arms = JSON.parse(fig.dataset.arms);
  const snap = v => Math.min(TP.max, Math.max(TP.min, Math.round(v / TP.step) * TP.step));
  const paint = () => {
    const {svg: dyn, readout} = tripodDyn(arms);
    svg.querySelector('[data-dyn]').innerHTML = dyn;
    fig.querySelector('.live-readout').innerHTML = readout;
    svg.querySelectorAll('[data-handle]').forEach((h, i) => { const [x, y] = tipPx(i, arms[i]); h.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); });
  };
  bindHandles(svg,
    (i, p) => { const [dx, dy] = TP.dirs[i]; arms[i] = snap(((p.x - TP.O[0]) * dx + (p.y - TP.O[1]) * dy) / TP.s); paint(); },
    (i, [dx, dy]) => { const k = dx > 0 || dy < 0 ? 1 : -1; arms[i] = snap(arms[i] + k * Math.max(Math.abs(dx), Math.abs(dy)) * TP.step); paint(); });
  fig.querySelector('[data-tripod-reset]')?.addEventListener('click', () => { arms.splice(0, 3, 1, 1, 1); paint(); });
}

// ---------------------------------------------------------------------------
// 3. Smith normal form and ranks at each prime (valuations).
// ---------------------------------------------------------------------------
export const SMITH_PRESETS = [
  {id: 'ex45', zh: '例 4.5', en: 'Ex. 4.5', matrix: [[2, 4], [6, 8]]},
  {id: 'exA', zh: '例 5.2 的 A', en: 'A of Ex. 5.2', matrix: [[1, 0], [0, 2]]},
  {id: 'exB', zh: '例 5.2 的 B', en: 'B of Ex. 5.2', matrix: [[1, 0], [0, 8]]},
  {id: 'm3', zh: '3 × 3', en: '3 × 3', matrix: [[2, 4, 4], [-6, 6, 12], [10, -4, -16]]},
];
const SUB = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

export function smithState(matrix, lambda) {
  const snf = smithNormalForm(matrix);
  if (!snf.rank) return {snf, adelic: null, primes: [], frob: frobeniusNorm(matrix)};
  const adelic = smithAdelic(snf.factors, lambda);
  const primes = adelic.perPrime.map(r => ({...r, rankByElimination: rankModP(matrix, r.prime)}));
  return {snf, adelic, primes, frob: frobeniusNorm(matrix), lambda};
}

export function smithDyn(matrix, lambda) {
  const st = smithState(matrix, lambda);
  const {snf, adelic} = st;
  const head = [
    row(e(tr('行列式因子 Δⱼ', 'Determinantal divisors Δⱼ')), tr('定义 4.2', 'Def. 4.2'), snf.divisors.map((d, j) => `Δ${SUB(j + 1)} = ${d}`).join(', ') || '—'),
    row(e(tr('Smith 因子 dⱼ = Δⱼ/Δⱼ₋₁', 'Smith factors dⱼ = Δⱼ/Δⱼ₋₁')), tr('定理 4.1、推论 4.4', 'Thm. 4.1, Cor. 4.4'), snf.rank ? `diag(${snf.factors.join(', ')})` : '—'),
    row(e(tr('秩 q', 'Rank q')), tr('定理 4.1', 'Thm. 4.1'), String(snf.rank)),
  ].join('');
  if (!adelic) return {head, table: `<p class="live-hint">${e(tr('零矩阵没有非零 Smith 因子。', 'The zero matrix has no nonzero Smith factor.'))}</p>`, svg: ''};
  const table = st.primes.length
    ? `<table class="live-table"><thead><tr><th>p</th><th>${e(tr('模 p 的秩', 'rank mod p'))}</th><th>${e(tr('p ∤ dⱼ 个数', '#{p ∤ dⱼ}'))}</th><th>Lₚ(λ)</th></tr></thead><tbody>${st.primes.map(r => `<tr><td>${r.prime}</td><td>${r.rankByElimination}</td><td>${r.rankModP}</td><td>${f4(r.loss)}</td></tr>`).join('')}</tbody></table>
      <p class="live-hint">${e(tr(`列 2 由模 p 消元直接算出，与列 3 相等是命题 5.1；Lₚ 按定义 5.3。其余素数处秩为 ${snf.rank}，Lₚ = 0。`, `Column 2 comes from elimination mod p; it agrees with column 3 by Proposition 5.1; Lₚ follows Definition 5.3. At every other prime the rank is ${snf.rank} and Lₚ = 0.`))}</p>`
    : `<p class="live-hint">${e(tr(`所有 Smith 因子都是 1：每个素数处秩都是 ${snf.rank}，Lₚ = 0（命题 5.1、定义 5.3）。`, `All Smith factors are 1: the rank is ${snf.rank} at every prime and Lₚ = 0 (Proposition 5.1, Definition 5.3).`))}</p>`;
  const bars = [
    ...st.primes.map(r => ({lbl: e(`L${SUB(r.prime)}(λ)`), val: r.loss, cls: 'tile-2'})),
    {lbl: '∑ₚ Lₚ(λ)', val: adelic.totalLoss, cls: 'tile-3', strong: true},
    {lbl: `(λ/q) ln(d₁⋯d<tspan class="live-sub" dy="3">q</tspan><tspan dy="-3">)  ${e(tr('命题 5.5', 'Prop. 5.5'))}</tspan>`, val: adelic.jensenBound, cls: 'tile-1'},
    {lbl: `λ ln‖T‖<tspan class="live-sub" dy="3">F</tspan><tspan dy="-3">  ${e(tr('命题 5.6', 'Prop. 5.6'))}</tspan>`, val: lambda * Math.log(st.frob), cls: 'bit-on'},
  ];
  const maxVal = Math.max(1e-9, ...bars.map(b => b.val)) * 1.08;
  const x0 = 172, barMax = 120, rowH = 30;
  const body = bars.map((b, i) => {
    const y = 12 + i * rowH;
    const w = Math.max(2, (Math.max(0, b.val) / maxVal) * barMax);
    const sep = i === st.primes.length && i > 0 ? `<line x1="6" y1="${y - 4}" x2="354" y2="${y - 4}" stroke="var(--line)" stroke-dasharray="4 3"/>` : '';
    return `${sep}<text x="${x0 - 8}" y="${y + 15}" text-anchor="end" class="dim-txt">${b.lbl}</text>
      <rect x="${x0}" y="${y}" width="${w.toFixed(1)}" height="20" rx="4" class="${b.cls}"/>
      <text x="${(x0 + w + 6).toFixed(1)}" y="${y + 15}" class="${b.strong ? 'tile-gcd' : 'tile-sub'}">${f4(b.val)}</text>`;
  }).join('');
  const svg = `<svg viewBox="0 0 360 ${20 + bars.length * rowH}" role="img" aria-label="${e(tr('各素数处的秩亏损与命题 5.5、5.6 的上界', 'Rank deficiencies at each prime and the bounds of Propositions 5.5 and 5.6'))}">${body}</svg>`;
  return {head, table, svg};
}

function smithMatrixInputs(matrix) {
  return `<div class="smith-grid" style="grid-template-columns: repeat(${matrix[0].length}, auto)">${matrix.map((r, i) => r.map((v, j) => `<input type="number" min="-99" max="99" step="1" value="${v}" data-cell="${i},${j}" aria-label="${e(tr(`第 ${i + 1} 行第 ${j + 1} 列`, `Row ${i + 1}, column ${j + 1}`))}">`).join('')).join('')}</div>`;
}

function smithHTML() {
  const preset = SMITH_PRESETS[3], lambda = 1;
  const {head, table, svg} = smithDyn(preset.matrix, lambda);
  const cap = tr(
    '选一个预设或改动矩阵元素（−99 到 99），拖动 λ。读数：行列式因子（定义 4.2）与由它得到的 Smith 标准形（定理 4.1、推论 4.4）；每个整除某个 dⱼ 的素数 p 处，直接消元得到的模 p 的秩与命题 5.1 的计数，以及秩亏损 Lₚ(λ)（定义 5.3）；条形图比较 ∑ₚ Lₚ(λ) 与命题 5.5、5.6 的两个上界。',
    'Pick a preset or edit the entries (−99 to 99) and move λ. Readings: the determinantal divisors (Definition 4.2) and the Smith normal form they give (Theorem 4.1, Corollary 4.4); at each prime p dividing some dⱼ, the rank mod p by direct elimination next to the count of Proposition 5.1, and the rank deficiency Lₚ(λ) (Definition 5.3); the bars compare ∑ₚ Lₚ(λ) with the two bounds of Propositions 5.5 and 5.6.'
  );
  return `<figure class="math-fig live-fig" data-live="smith" data-matrix="${e(JSON.stringify(preset.matrix))}" data-lambda="${lambda}">
    <div class="live-controls" role="group" aria-label="${e(tr('预设矩阵', 'Preset matrices'))}">${SMITH_PRESETS.map(p => `<button type="button" class="chip${p === preset ? ' active' : ''}" data-smith-preset="${p.id}">${e(tr(p.zh, p.en))}</button>`).join('')}</div>
    <div class="smith-input"><span class="smith-t">T =</span><div data-smith-cells>${smithMatrixInputs(preset.matrix)}</div>
      <label class="smith-lambda">λ <input type="range" min="0.25" max="4" step="0.25" value="${lambda}" data-smith-lambda><output>${lambda.toFixed(2)}</output></label></div>
    <dl class="live-readout" data-smith-head aria-live="polite">${head}</dl>
    <div data-smith-table>${table}</div>
    <div data-smith-svg>${svg}</div>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function bindSmith(fig) {
  let matrix = JSON.parse(fig.dataset.matrix);
  let lambda = Number(fig.dataset.lambda);
  const paint = () => {
    const {head, table, svg} = smithDyn(matrix, lambda);
    fig.querySelector('[data-smith-head]').innerHTML = head;
    fig.querySelector('[data-smith-table]').innerHTML = table;
    fig.querySelector('[data-smith-svg]').innerHTML = svg;
  };
  const bindCells = () => fig.querySelectorAll('[data-cell]').forEach(inp => inp.addEventListener('input', () => {
    const n = Number(inp.value);
    if (!Number.isInteger(n) || Math.abs(n) > 99) return;
    const [i, j] = inp.dataset.cell.split(',').map(Number);
    matrix[i][j] = n;
    fig.querySelectorAll('[data-smith-preset]').forEach(b => b.classList.remove('active'));
    paint();
  }));
  fig.querySelectorAll('[data-smith-preset]').forEach(btn => btn.addEventListener('click', () => {
    matrix = SMITH_PRESETS.find(p => p.id === btn.dataset.smithPreset).matrix.map(r => r.slice());
    fig.querySelectorAll('[data-smith-preset]').forEach(b => b.classList.toggle('active', b === btn));
    fig.querySelector('[data-smith-cells]').innerHTML = smithMatrixInputs(matrix);
    bindCells();
    paint();
  }));
  const lam = fig.querySelector('[data-smith-lambda]');
  lam.addEventListener('input', () => { lambda = Number(lam.value); lam.nextElementSibling.textContent = lambda.toFixed(2); paint(); });
  bindCells();
}

// ---------------------------------------------------------------------------
// 4. Two-layer local quantities (spectral-height-def): c_v, d_v, the peak of I_2 and b_T.
// ---------------------------------------------------------------------------
export const TWO_LAYER_PRIMES = [2, 3, 5, 7, 11, 13];
const TL = {x0: 40, x1: 448, y0: 176, y1: 40};

export function twoLayerDyn(p, m, T) {
  const r = twoLayer(p, m, T);
  const lp = Math.log(p);
  const cU = m, dU = Math.round(r.d / lp); // unramified: both are integer multiples of ln p
  const vpm = m > 0 ? padicValuation(m, p) : 0;
  const xMax = Math.max(1, 2 * cU, T * dU) * 1.08, yMax = Math.max(1, dU) * 1.25;
  const X = x => TL.x0 + (x / xMax) * (TL.x1 - TL.x0), Y = y => TL.y0 - (y / yMax) * (TL.y0 - TL.y1);
  const pts = cU > 0 ? [[0, 0], [dU, dU], [2 * cU - dU, dU], [2 * cU, 0]] : [[0, 0]];
  const poly = pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
  const fits = T * dU <= 2 * cU - dU + 1e-12;
  const win = dU > 0 ? `<rect x="${X(dU).toFixed(1)}" y="${TL.y1 - 14}" width="${(X(T * dU) - X(dU)).toFixed(1)}" height="${(TL.y0 - TL.y1 + 14).toFixed(1)}" class="${fits ? 'live-window' : 'live-window-bad'}"/>
      <text x="${((X(dU) + X(T * dU)) / 2).toFixed(1)}" y="${TL.y1 - 1}" text-anchor="middle" class="dim-txt">[w, Tw], w = d</text>` : '';
  const tick = (x, lbl, dy = 0) => `<line x1="${X(x).toFixed(1)}" y1="${TL.y0}" x2="${X(x).toFixed(1)}" y2="${TL.y0 + 5}" class="dim-line"/><text x="${X(x).toFixed(1)}" y="${TL.y0 + 18 + dy}" text-anchor="middle" class="dim-txt">${lbl}</text>`;
  const ticks = cU > 0 ? (dU > 0 && dU < cU ? tick(dU, 'd') + tick(2 * cU - dU, '2c−d') : dU === cU ? tick(dU, 'c = d') : '') + tick(2 * cU, '2c') + (dU > 0 && T * dU !== 2 * cU - dU && T * dU !== 2 * cU ? tick(T * dU, 'Td', 14) : '') : '';
  const svg = `<svg viewBox="0 0 468 216" role="img" aria-label="${e(tr('I₂(x) = min{x, d, 2c − x} 的图像与权重窗口', 'Graph of I₂(x) = min{x, d, 2c − x} and the weight window'))}">
      <rect x="4" y="4" width="460" height="208" rx="8" class="cell-head"/>
      ${win}
      <line x1="${TL.x0}" y1="${TL.y0}" x2="${TL.x1}" y2="${TL.y0}" class="dim-line"/>
      <line x1="${TL.x0}" y1="${TL.y0}" x2="${TL.x0}" y2="${TL.y1 - 8}" class="dim-line"/>
      <polyline points="${poly}" class="live-graph"/>
      ${dU > 0 ? `<line x1="${TL.x0 - 4}" y1="${Y(dU).toFixed(1)}" x2="${TL.x0}" y2="${Y(dU).toFixed(1)}" class="dim-line"/><text x="${TL.x0 - 7}" y="${(Y(dU) + 4).toFixed(1)}" text-anchor="end" class="dim-txt">d</text>` : ''}
      ${ticks}
      <text x="14" y="22" class="tile-sub">I₂(x)  ·  ${e(tr('单位', 'unit'))} ln ${p}</text>
    </svg>`;
  const lnp = k => `${Number.isInteger(k) ? k : f4(k)} ln ${p}`;
  const readout = [
    row(e(tr('普通深度 cᵥ = m ln p', 'Ordinary depth cᵥ = m ln p')), tr('定义 2.2、推论 2.6', 'Def. 2.2, Cor. 2.6'), m ? `${lnp(cU)} = ${f4(r.c)}` : '0'),
    row(e(tr('第二层 dᵥ = min(m, m−1+vₚ(m)) ln p', 'Second layer dᵥ = min(m, m−1+vₚ(m)) ln p')), tr('命题 2.5、推论 2.6', 'Prop. 2.5, Cor. 2.6'), m ? `${e(tr(`vₚ(m) = ${vpm}`, `vₚ(m) = ${vpm}`))}; ${lnp(dU)} = ${f4(r.d)}` : '0'),
    row(e(tr('I₂ 的峰值区间 [d, 2c − d]', 'Peak interval of I₂: [d, 2c − d]')), tr('定义 4.1', 'Def. 4.1'), dU > 0 ? `[${dU}, ${2 * cU - dU}] ln ${p}` : e(tr('d = 0，无正峰值', 'd = 0, no positive peak'))),
    row(e(tr('单个权重保持峰值：Td ≤ 2c − d', 'One weight keeps the peak: Td ≤ 2c − d')), tr('引理 4.2、注 4.5', 'Lemma 4.2, Rem. 4.5'), dU > 0 ? `${f2(T * dU)} ${fits ? '≤' : '>'} ${2 * cU - dU}  ${fits ? '✓' : '✗'}` : tr('d ≤ 0：b<sub>T</sub> = d', 'd ≤ 0: b<sub>T</sub> = d')),
    row(tr(`谱高度 b<sub>T</sub>(c, d)，T = ${f2(T)}`, `Spectral height b<sub>T</sub>(c, d), T = ${f2(T)}`), tr('定义 4.4', 'Def. 4.4'), `${f4(r.b)} = ${f4(r.ratio)} ln ${p}`),
  ].join('');
  return {svg, readout};
}

function twoLayerHTML() {
  const p = 5, m = 3, T = 2;
  const {svg, readout} = twoLayerDyn(p, m, T);
  const cap = tr(
    '在非分歧位取 tᵥ = pᵐu，选素数 p、重数 m 与区间参数 T。读数：普通深度 cᵥ 与第二层 dᵥ（定义 2.2、命题 2.5、推论 2.6）；图中折线是定义 4.1 的二阶收益 I₂，平台是峰值区间 [d, 2c − d]；阴影是取 w = d 时频率 u ∈ [1, T] 扫过的 [w, Tw]，落在平台内当且仅当 Td ≤ 2c − d（引理 4.2、注 4.5）；最后是谱高度 b<sub>T</sub>(c, d)（定义 4.4）。初始值 p = 5、m = 3、T = 2 是例 4.6。',
    'At an unramified place take tᵥ = pᵐu and choose the prime p, the multiplicity m and the interval parameter T. Readings: the ordinary depth cᵥ and the second layer dᵥ (Definition 2.2, Proposition 2.5, Corollary 2.6); the graph is the second-order gain I₂ of Definition 4.1, whose plateau is the peak interval [d, 2c − d]; the shaded band is [w, Tw] swept by the frequencies u ∈ [1, T] for w = d, which lies in the plateau exactly when Td ≤ 2c − d (Lemma 4.2, Remark 4.5); last, the spectral height b<sub>T</sub>(c, d) (Definition 4.4). The start p = 5, m = 3, T = 2 is Example 4.6.'
  );
  return `<figure class="math-fig live-fig" data-live="two-layer" data-p="${p}" data-m="${m}" data-t="${T}">
    <div class="live-controls">
      <label>p <select data-tl-p>${TWO_LAYER_PRIMES.map(q => `<option value="${q}"${q === p ? ' selected' : ''}>${q}</option>`).join('')}</select></label>
      <label>m <input type="range" min="0" max="12" step="1" value="${m}" data-tl-m><output>${m}</output></label>
      <label>T <input type="range" min="1.25" max="4" step="0.25" value="${T}" data-tl-t><output>${T.toFixed(2)}</output></label>
    </div>
    <div data-tl-svg>${svg}</div>
    <dl class="live-readout" aria-live="polite">${readout}</dl>
    <figcaption>${cap}</figcaption>
  </figure>`;
}

function bindTwoLayer(fig) {
  const sel = fig.querySelector('[data-tl-p]'), mIn = fig.querySelector('[data-tl-m]'), tIn = fig.querySelector('[data-tl-t]');
  const paint = () => {
    const p = Number(sel.value), m = Number(mIn.value), T = Number(tIn.value);
    mIn.nextElementSibling.textContent = String(m);
    tIn.nextElementSibling.textContent = T.toFixed(2);
    const {svg, readout} = twoLayerDyn(p, m, T);
    fig.querySelector('[data-tl-svg]').innerHTML = svg;
    fig.querySelector('.live-readout').innerHTML = readout;
  };
  [sel, mIn, tIn].forEach(el => el.addEventListener('input', paint));
}

// ---------------------------------------------------------------------------
export const LIVE_FIGURES = {
  'fig-placement-price': placementHTML,
  'fig-tripod-rate': tripodHTML,
  'fig-smith-ranks': smithHTML,
  'fig-two-layer-calc': twoLayerHTML,
};

const BINDERS = {placement: bindPlacement, tripod: bindTripod, smith: bindSmith, 'two-layer': bindTwoLayer};

export function bindLiveFigures(root) {
  root.querySelectorAll('[data-live]').forEach(fig => {
    if (fig.dataset.bound) return;
    fig.dataset.bound = '1';
    BINDERS[fig.dataset.live]?.(fig);
  });
}
