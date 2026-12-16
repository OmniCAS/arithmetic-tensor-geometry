// Concrete mathematical SVG diagrams for Arithmetic Tensor Geometry.
// Every numerical label is backed by deterministic tests in atglab/ & tests/test_atglab.py.
import {escapeHTML as e} from './lib.js';
import {tr} from './i18n.js';

/**
 * Side-by-side geometric comparison:
 *  - Left: Unit equilateral triangle in R^2 (perimeter P = 3, shared bit W(S) = 1.5, ratio 3 / 1.5 = 2)
 *  - Right: Non-Euclidean CAT(0) unit-arm tripod (tip distances = 2, perimeter = 6, shared rate = 8/3 -> ratio = 9/4)
 */
function meanWidthTripodSVG() {
  const cap = tr(
    '左：欧氏平面单位等边三角形（半周长 W(S)=1.5，三导线总长 3，比值锁死在 2）；右：CAT(0) 单位臂三脚架（端点距均为 2、周长 6、共享率 8/3，比值精确等于 9/4）。',
    'Left: planar unit equilateral triangle (W(S) = 1.5 vs. 3 wires = 3, ratio locked at 2). Right: CAT(0) unit-arm tripod (tip distances 2, perimeter 6, shared rate 8/3 ⇒ ratio 9/4).'
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 660 278" role="img" aria-label="${e(cap)}">
      <!-- Left panel: Euclidean planar triangle -->
      <rect x="14" y="14" width="304" height="250" rx="8" class="cell-head"/>
      <text x="166" y="38" text-anchor="middle" class="tile-lbl">${e(tr('欧氏平直 · 单位等边三角形', 'Euclidean Flat · Unit Triangle'))}</text>

      <polygon points="86,192 246,192 166,54" class="tile-1"/>
      <line x1="86" y1="192" x2="246" y2="192" class="dim-line"/>
      <line x1="246" y1="192" x2="166" y2="54" class="dim-line"/>
      <line x1="166" y1="54" x2="86" y2="192" class="dim-line"/>
      <circle cx="86" cy="192" r="5" class="tile-3"/>
      <circle cx="246" cy="192" r="5" class="tile-3"/>
      <circle cx="166" cy="54" r="5" class="tile-3"/>

      <text x="166" y="208" text-anchor="middle" class="dim-txt">d = 1</text>
      <text x="112" y="120" text-anchor="end" class="dim-txt">d = 1</text>
      <text x="220" y="120" text-anchor="start" class="dim-txt">d = 1</text>
      <text x="166" y="148" text-anchor="middle" class="tile-sub">W(S) = P/2 = 1.5</text>

      <text x="166" y="232" text-anchor="middle" class="tile-sub">${e(tr('三导线 = 3.0  ·  共享 1 bit = 1.5', '3 wires = 3.0  ·  shared bit = 1.5'))}</text>
      <text x="166" y="252" text-anchor="middle" class="dim-txt">${e(tr('欧氏比值 = 3 / 1.5 = 2（平凡下界）', 'Euclidean ratio = 3 / 1.5 = 2'))}</text>

      <!-- Right panel: CAT(0) unit-arm tripod -->
      <rect x="342" y="14" width="304" height="250" rx="8" class="cell-head"/>
      <text x="494" y="38" text-anchor="middle" class="tile-lbl">${e(tr('CAT(0) 非欧 · 单位臂三脚架', 'CAT(0) Space · Unit-Arm Tripod'))}</text>

      <!-- Dashed pairwise tip triangle (distance 2 along arms) -->
      <polygon points="414,192 574,192 494,64" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="4 4"/>
      <!-- Three unit arms meeting at center O=(494,148) -->
      <line x1="494" y1="148" x2="494" y2="64" stroke="var(--accent)" stroke-width="3"/>
      <line x1="494" y1="148" x2="414" y2="192" stroke="var(--accent)" stroke-width="3"/>
      <line x1="494" y1="148" x2="574" y2="192" stroke="var(--accent)" stroke-width="3"/>
      <circle cx="494" cy="148" r="6" class="tile-3"/>
      <circle cx="494" cy="64" r="5" class="tile-2"/>
      <circle cx="414" cy="192" r="5" class="tile-2"/>
      <circle cx="574" cy="192" r="5" class="tile-2"/>

      <text x="506" y="108" class="dim-txt">1</text>
      <text x="444" y="164" class="dim-txt">1</text>
      <text x="536" y="164" class="dim-txt">1</text>
      <text x="494" y="208" text-anchor="middle" class="dim-txt">d(A,B) = 2</text>
      <text x="494" y="138" text-anchor="middle" class="tile-sub">O</text>

      <text x="494" y="232" text-anchor="middle" class="tile-sub">${e(tr('端点周长 = 6  ·  共享率 D = 8/3', 'Tip perimeter = 6  ·  shared rate D = 8/3'))}</text>
      <text x="494" y="252" text-anchor="middle" class="tile-gcd">ω ≥ 6 / (8/3) = 9/4 = 2.25</text>
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

/**
 * Concrete numerical bar chart of the Smith rank-drop adelic comparison
 * for T = diag(1, 12, 360) at lambda = 1 (exact values from atglab/adelic.py).
 */
function adelicSmithSVG() {
  const rows = [
    {lbl: 'p = 2 (rk mod 2 = 1)', val: 0.7802, cls: 'tile-2'},
    {lbl: 'p = 3 (rk mod 3 = 1)', val: 0.7309, cls: 'tile-2'},
    {lbl: 'p = 5 (rk mod 5 = 2)', val: 0.3102, cls: 'tile-1'},
    {lbl: tr('阿代尔总损失 ∑_p', 'Total adelic loss ∑_p'), val: 1.8212, cls: 'tile-3'},
    {lbl: tr('阿基米德上界 ln‖T‖_F', 'Archimedean bound ln‖T‖_F'), val: 5.8867, cls: 'bit-on'},
  ];
  const maxVal = 6.2;
  const x0 = 196, barMax = 380, rowH = 38;
  const bars = rows.map((r, i) => {
    const y = 46 + i * rowH;
    const w = Math.max(8, Math.round((r.val / maxVal) * barMax));
    return `<g>
      <text x="${x0 - 10}" y="${y + 18}" text-anchor="end" class="dim-txt">${e(r.lbl)}</text>
      <rect x="${x0}" y="${y}" width="${w}" height="24" rx="4" class="${r.cls}"/>
      <text x="${x0 + w + 8}" y="${y + 17}" class="${i >= 3 ? 'tile-gcd' : 'tile-sub'}">${r.val.toFixed(4)}</text>
    </g>`;
  }).join('');
  const cap = tr(
    '矩阵 T = diag(1, 12, 360) 在尺度 λ = 1 下的逐素数谱损失与阿基米德上界：总损失 1.8212 远小于 ln‖T‖_F = 5.8867（余量 4.0655）。',
    'Prime-by-prime spectral loss for T = diag(1, 12, 360) at λ = 1: total adelic loss 1.8212 stays strictly below archimedean ceiling ln‖T‖_F = 5.8867 (margin 4.0655).'
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 656 250" role="img" aria-label="${e(cap)}">
      <text x="328" y="24" text-anchor="middle" class="tile-lbl">T = diag(1, 12, 360), q = 3, λ = 1  ·  ‖T‖_F ≈ 360.2013</text>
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
  const pts = [
    {m: 0, b2: 0.0000, b3: 0.0000, note: 'unit'},
    {m: 1, b2: 0.0000, b3: 0.0000, note: 'm=1 → 0'},
    {m: 2, b2: 1.0000, b3: 1.0000, note: '2-full'},
    {m: 3, b2: 2.0000, b3: 1.8990, note: '3-full'},
    {m: 4, b2: 2.9545, b3: 2.7082, note: '4-full'},
    {m: 5, b2: 4.1421, b3: 3.6603, note: '5 | 5'},
  ];
  const baseY = 204, maxH = 148, maxV = 4.5, x0 = 66, colW = 92;
  const cols = pts.map((p, i) => {
    const cx = x0 + i * colW + 32;
    const h2 = Math.round((p.b2 / maxV) * maxH);
    const h3 = Math.round((p.b3 / maxV) * maxH);
    return `<g>
      <rect x="${cx - 24}" y="${baseY - h2}" width="22" height="${Math.max(2, h2)}" rx="3" class="${p.m <= 1 ? 'bit-off' : 'tile-3'}"/>
      <rect x="${cx + 2}" y="${baseY - h3}" width="22" height="${Math.max(2, h3)}" rx="3" class="${p.m <= 1 ? 'bit-off' : 'tile-2'}"/>
      <text x="${cx - 13}" y="${baseY - h2 - 6}" text-anchor="middle" class="dim-txt">${p.b2.toFixed(2)}</text>
      <text x="${cx}" y="${baseY + 18}" text-anchor="middle" class="tile-sub">m = ${p.m}</text>
      <text x="${cx}" y="${baseY + 34}" text-anchor="middle" class="dim-txt">${e(p.note)}</text>
    </g>`;
  }).join('');
  const cap = tr(
    '奇素数 p = 5 上 Fontaine 两层探测贡献（以 ln 5 为单位，左柱 b₂、右柱 b₃）：简单零点 m = 1 被精确归零，从 m ≥ 2 起急剧爬升，m = 5 因 p | m 产生额外跃迁。',
    'Fontaine two-layer local contribution at p = 5 in units of ln 5 (left bar b₂, right bar b₃): simple zeros m = 1 vanish identically while m ≥ 2 ramp sharply, with a p | m jump at m = 5.'
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 640 256" role="img" aria-label="${e(cap)}">
      <text x="320" y="22" text-anchor="middle" class="tile-lbl">${e(tr('Fontaine A_inf 两层局部贡献 b₂ / ln 5（左）与 b₃ / ln 5（右）', 'Fontaine A_inf Local Contributions b₂ / ln 5 (left) & b₃ / ln 5 (right)'))}</text>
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
