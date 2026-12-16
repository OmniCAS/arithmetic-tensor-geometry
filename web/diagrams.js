// Concrete mathematical SVG diagrams for Arithmetic Tensor Geometry.
// No number is typed by hand: every label is computed by web/lab-core.js, which scripts/lab-core.test.mjs checks
// against the atglab-generated vectors in tests/fixtures/atg_vectors.json.
import {escapeHTML as e} from './lib.js';
import {tr} from './i18n.js';
import {meanWidth2D, tripodRatio, smithAdelic, twoLayer} from './lab-core.js';

// Data behind the three figures (exported so tests can compare them with the shared vectors).
export const FIGURE_TRIANGLE = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
export const FIGURE_SMITH = {factors: [1, 12, 360], lambda: 1};
export const FIGURE_TWO_LAYER = {prime: 5, orders: [0, 1, 2, 3, 4, 5]};
const trim = (x, digits = 2) => String(Number(x.toFixed(digits)));

/**
 * Side-by-side geometric comparison:
 *  - Left: Unit equilateral triangle in R^2 (perimeter P = 3, shared bit W(S) = 1.5, ratio 3 / 1.5 = 2)
 *  - Right: Non-Euclidean CAT(0) unit-arm tripod (tip distances = 2, perimeter = 6, shared rate = 8/3 -> ratio = 9/4)
 */
function meanWidthTripodSVG() {
  const tri = meanWidth2D(FIGURE_TRIANGLE);
  const tripod = tripodRatio();
  const W = trim(tri.meanWidth), P = trim(tri.perimeter), flat = trim(tri.perimeter / tri.meanWidth);
  const cap = tr(
    `左：欧氏平面单位等边三角形（半周长 W(S) = ${W}，三导线总长 ${P}，比值恒为 ${flat}）；右：单位臂三脚架，三臂在 O 处夹角画成 120° 仅为示意，端点间测地线必经 O，故两两距离为 1 + 1 = 2、周长 ${trim(tripod.perimeter)}；若三点共享率取临界值 8/3，比值为 9/4。`,
    `Left: planar unit equilateral triangle (W(S) = ${W} vs. three wires = ${P}, ratio always ${flat}). Right: unit-arm tripod; the 120° angles are only a drawing convention, tip-to-tip geodesics pass through O, so pairwise distances are 1 + 1 = 2 and the perimeter is ${trim(tripod.perimeter)}; at the critical shared-label rate 8/3 the ratio is 9/4.`
  );
  // Tripod drawn with three equal arms (80 px) at 120 degrees around O = (494, 142).
  const O = [494, 142], arm = 80, h = arm * Math.sin(Math.PI / 6), wdt = arm * Math.cos(Math.PI / 6);
  const tips = {C: [O[0], O[1] - arm], A: [O[0] - wdt, O[1] + h], B: [O[0] + wdt, O[1] + h]};
  const f = x => x.toFixed(1);
  return `<figure class="math-fig">
    <svg viewBox="0 0 660 278" role="img" aria-label="${e(cap)}">
      <!-- Left panel: Euclidean planar triangle -->
      <rect x="14" y="14" width="304" height="250" rx="8" class="cell-head"/>
      <text x="166" y="38" text-anchor="middle" class="tile-lbl">${e(tr('欧氏平直 · 单位等边三角形', 'Euclidean Flat · Unit Triangle'))}</text>

      <polygon points="86,192 246,192 166,53.4" class="tile-1"/>
      <circle cx="86" cy="192" r="5" class="tile-3"/>
      <circle cx="246" cy="192" r="5" class="tile-3"/>
      <circle cx="166" cy="53.4" r="5" class="tile-3"/>

      <text x="166" y="208" text-anchor="middle" class="dim-txt">d = 1</text>
      <text x="112" y="120" text-anchor="end" class="dim-txt">d = 1</text>
      <text x="220" y="120" text-anchor="start" class="dim-txt">d = 1</text>
      <text x="166" y="148" text-anchor="middle" class="tile-sub">W(S) = P/2 = ${W}</text>

      <text x="166" y="232" text-anchor="middle" class="tile-sub">${e(tr(`三导线 = ${P}  ·  共享 1 bit = ${W}`, `3 wires = ${P}  ·  shared bit = ${W}`))}</text>
      <text x="166" y="252" text-anchor="middle" class="dim-txt">${e(tr(`欧氏比值 = ${P} / ${W} = ${flat}（平凡下界）`, `Euclidean ratio = ${P} / ${W} = ${flat} (trivial bound)`))}</text>

      <!-- Right panel: unit-arm tripod (a metric tree, hence CAT(0)) -->
      <rect x="342" y="14" width="304" height="250" rx="8" class="cell-head"/>
      <text x="494" y="38" text-anchor="middle" class="tile-lbl">${e(tr('CAT(0) 非欧 · 单位臂三脚架', 'CAT(0) Space · Unit-Arm Tripod'))}</text>

      ${Object.values(tips).map(t => `<line x1="${O[0]}" y1="${O[1]}" x2="${f(t[0])}" y2="${f(t[1])}" stroke="var(--accent)" stroke-width="3"/>`).join('\n      ')}
      <circle cx="${O[0]}" cy="${O[1]}" r="6" class="tile-3"/>
      ${Object.values(tips).map(t => `<circle cx="${f(t[0])}" cy="${f(t[1])}" r="5" class="tile-2"/>`).join('\n      ')}

      <text x="${f(tips.A[0] - 10)}" y="${f(tips.A[1] + 5)}" text-anchor="end" class="tile-sub">A</text>
      <text x="${f(tips.B[0] + 10)}" y="${f(tips.B[1] + 5)}" text-anchor="start" class="tile-sub">B</text>
      <text x="${O[0] + 11}" y="${f(tips.C[1] + 5)}" text-anchor="start" class="tile-sub">C</text>
      <text x="${O[0] + 10}" y="${O[1] - 6}" text-anchor="start" class="tile-sub">O</text>
      <text x="${O[0] - 8}" y="${O[1] - 36}" text-anchor="end" class="dim-txt">1</text>
      <text x="${f(O[0] - wdt / 2 - 4)}" y="${f(O[1] + h / 2 - 8)}" text-anchor="end" class="dim-txt">1</text>
      <text x="${f(O[0] + wdt / 2 + 4)}" y="${f(O[1] + h / 2 - 8)}" text-anchor="start" class="dim-txt">1</text>
      <text x="494" y="208" text-anchor="middle" class="dim-txt">d(A,B) = d(B,C) = d(C,A) = 1 + 1 = ${trim(tripod.pairwiseDistance)}</text>

      <text x="494" y="232" text-anchor="middle" class="tile-sub">${e(tr(`端点周长 = ${trim(tripod.perimeter)}  ·  临界共享率 D = 8/3`, `Tip perimeter = ${trim(tripod.perimeter)}  ·  critical rate D = 8/3`))}</text>
      <text x="494" y="252" text-anchor="middle" class="tile-gcd">ω ≥ ${trim(tripod.perimeter)} / (8/3) = 9/4 = ${tripod.ratio.toFixed(2)}</text>
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

/**
 * Concrete numerical bar chart of the Smith rank-drop adelic comparison
 * for T = diag(1, 12, 360) at lambda = 1 (exact values from atglab/adelic.py).
 */
function adelicSmithSVG() {
  const res = smithAdelic(FIGURE_SMITH.factors, FIGURE_SMITH.lambda);
  const label = `diag(${res.factors.join(', ')})`;
  const rows = [
    ...res.perPrime.map(r => ({lbl: `p = ${r.prime} (rk mod ${r.prime} = ${r.rankModP})`, val: r.loss, cls: r.rankModP === 1 ? 'tile-2' : 'tile-1'})),
    {lbl: tr('阿代尔总损失 ∑ₚ', 'Total adelic loss ∑ₚ'), val: res.totalLoss, cls: 'tile-3'},
    {lbl: tr('阿基米德上界 λ ln‖T‖', 'Archimedean bound λ ln‖T‖'), val: res.archBound, cls: 'bit-on'},
  ];
  const maxVal = Math.max(...rows.map(r => r.val)) * 1.05;
  const x0 = 196, barMax = 380, rowH = 38;
  const bars = rows.map((r, i) => {
    const y = 46 + i * rowH;
    const w = Math.max(8, Math.round((r.val / maxVal) * barMax));
    return `<g>
      <text x="${x0 - 10}" y="${y + 18}" text-anchor="end" class="dim-txt">${e(r.lbl)}</text>
      <rect x="${x0}" y="${y}" width="${w}" height="24" rx="4" class="${r.cls}"/>
      <text x="${x0 + w + 8}" y="${y + 17}" class="${i >= rows.length - 2 ? 'tile-gcd' : 'tile-sub'}">${r.val.toFixed(4)}</text>
    </g>`;
  }).join('');
  const cap = tr(
    `矩阵 T = ${label} 在尺度 λ = ${res.lambda} 下的逐素数谱损失与阿基米德上界（‖·‖ 为 Frobenius 范数）：总损失 ${res.totalLoss.toFixed(4)} 小于 λ ln‖T‖ = ${res.archBound.toFixed(4)}（余量 ${res.margin.toFixed(4)}）。注意本图用 ${label}，下方手算小例用 diag(1, 6, 36)。`,
    `Prime-by-prime spectral loss for T = ${label} at λ = ${res.lambda} (‖·‖ is the Frobenius norm): total adelic loss ${res.totalLoss.toFixed(4)} stays below λ ln‖T‖ = ${res.archBound.toFixed(4)} (margin ${res.margin.toFixed(4)}). This figure uses ${label}; the worked example below uses diag(1, 6, 36).`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 656 250" role="img" aria-label="${e(cap)}">
      <text x="328" y="24" text-anchor="middle" class="tile-lbl">T = ${label}, q = ${res.rank}, λ = ${res.lambda}  ·  ‖T‖ ≈ ${res.frobenius.toFixed(4)}</text>
      ${bars}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

/**
 * Concrete bar chart of Fontaine A_inf two-layer probe b_2(c_v, d_v) / ln 5
 * at odd prime p = 5 for multiplicities m = 0..5 (exact values from atglab/spectral_height.py).
 */
function fontaineTwoLayerSVG() {
  const P = FIGURE_TWO_LAYER.prime;
  const noteOf = m => (m === 0 ? tr('单位', 'unit') : m === 1 ? 'd = 0' : m % P === 0 ? `${P} | m` : `${m}-full`);
  const pts = FIGURE_TWO_LAYER.orders.map(m => ({m, b2: twoLayer(P, m, 2).ratio, b3: twoLayer(P, m, 3).ratio, note: noteOf(m)}));
  const baseY = 204, maxH = 148, maxV = Math.max(4.5, ...pts.map(p => p.b2)), x0 = 66, colW = 92;
  const cols = pts.map((p, i) => {
    const cx = x0 + i * colW + 32;
    const h2 = Math.round((p.b2 / maxV) * maxH);
    const h3 = Math.round((p.b3 / maxV) * maxH);
    return `<g>
      <rect x="${cx - 24}" y="${baseY - h2}" width="22" height="${Math.max(2, h2)}" rx="3" class="${p.m <= 1 ? 'bit-off' : 'tile-3'}"/>
      <rect x="${cx + 2}" y="${baseY - h3}" width="22" height="${Math.max(2, h3)}" rx="3" class="${p.m <= 1 ? 'bit-off' : 'tile-2'}"/>
      <text x="${cx - 15}" y="${baseY - h2 - 6}" text-anchor="end" class="dim-txt">${p.b2.toFixed(2)}</text>
      <text x="${cx + 15}" y="${baseY - h3 - 6}" text-anchor="start" class="dim-txt">${p.b3.toFixed(2)}</text>
      <text x="${cx}" y="${baseY + 18}" text-anchor="middle" class="tile-sub">m = ${p.m}</text>
      <text x="${cx}" y="${baseY + 34}" text-anchor="middle" class="dim-txt">${e(p.note)}</text>
    </g>`;
  }).join('');
  const cap = tr(
    `素数 p = ${P}（非分歧处）上两层局部量给出的贡献（以 ln ${P} 为单位，左柱 b₂、右柱 b₃）：单零点 m = 1 时 d = 0、贡献为 0；m ≥ 2 起为正；m = ${P} 因 p | m 取 d = m ln p 而多出一截。`,
    `Two-layer local contribution at the unramified prime p = ${P}, in units of ln ${P} (left bar b₂, right bar b₃): a simple zero m = 1 has d = 0 and contributes 0; m ≥ 2 contributes positively; m = ${P} gains an extra step because p | m gives d = m ln p.`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 640 256" role="img" aria-label="${e(cap)}">
      <text x="320" y="22" text-anchor="middle" class="tile-lbl">${e(tr(`两层局部贡献 b₂ / ln ${P}（左柱）与 b₃ / ln ${P}（右柱）`, `Two-layer local contributions b₂ / ln ${P} (left) and b₃ / ln ${P} (right)`))}</text>
      <line x1="44" y1="${baseY}" x2="616" y2="${baseY}" class="dim-line"/>
      ${cols}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

export function algorithmDiagramHTML(id) {
  if (id === 'mean-width-pricing') return meanWidthTripodSVG();
  if (id === 'adelic-smith-comparison') return adelicSmithSVG();
  if (id === 'spectral-height-beal') return fontaineTwoLayerSVG();
  return '';
}
