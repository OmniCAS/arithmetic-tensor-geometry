// Concrete mathematical & architectural SVG visualizations for Arithmetic Tensor Geometry.
// Every numerical label is computed live via web/lab-core.js (checked against atglab/ vectors)
// or read from structured data (content/audits.json). All colors use CSS tokens for light & dark themes.
import {escapeHTML as e} from './lib.js';
import {isEn, tr} from './i18n.js';
import {LIVE_FIGURES} from './live-figures.js';
import {meanWidth2D, tripodRatio, smithAdelic, twoLayer, rectangularExponent, twoErrorBound, softW} from './lab-core.js';

export const FIGURE_TRIANGLE = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
export const FIGURE_TRIANGLE_CENTROID = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2], [0.5, Math.sqrt(3) / 6]];
export const FIGURE_SMITH = {factors: [1, 12, 360], lambda: 1};
export const FIGURE_TWO_LAYER = {prime: 5, orders: [0, 1, 2, 3, 4, 5]};
const trim = (x, digits = 2) => String(Number(x.toFixed(digits)));
const fmtInt = n => Number(n).toLocaleString('en-US');

// ---------------------------------------------------------------------------
// 1. Core Mechanism Figures (used on #/algorithm/:id)
// ---------------------------------------------------------------------------

function meanWidthTripodSVG() {
  const tri = meanWidth2D(FIGURE_TRIANGLE);
  const tripod = tripodRatio();
  const W = trim(tri.meanWidth), P = trim(tri.perimeter), flat = trim(tri.perimeter / tri.meanWidth);
  const cap = tr(
    `左：欧氏平面单位等边三角形（半周长 W(S) = ${W}，三导线总长 ${P}，比值恒为 ${flat}）；右：单位臂三脚架，三臂在 O 处夹角画成 120° 仅为示意，端点间测地线必经 O，故两两距离为 1 + 1 = 2、周长 ${trim(tripod.perimeter)}；若三点共享率取临界值 8/3，比值为 9/4。`,
    `Left: planar unit equilateral triangle (W(S) = ${W} vs. three wires = ${P}, ratio always ${flat}). Right: unit-arm tripod; the 120° angles are only a drawing convention, tip-to-tip geodesics pass through O, so pairwise distances are 1 + 1 = 2 and the perimeter is ${trim(tripod.perimeter)}; at the critical shared-label rate 8/3 the ratio is 9/4.`
  );
  const O = [494, 142], arm = 80, h = arm * Math.sin(Math.PI / 6), wdt = arm * Math.cos(Math.PI / 6);
  const tips = {C: [O[0], O[1] - arm], A: [O[0] - wdt, O[1] + h], B: [O[0] + wdt, O[1] + h]};
  const f = x => x.toFixed(1);
  return `<figure class="math-fig">
    <svg viewBox="0 0 660 278" role="img" aria-label="${e(cap)}">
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

function adelicSmithSVG() {
  const res = smithAdelic(FIGURE_SMITH.factors, FIGURE_SMITH.lambda);
  const label = `diag(${res.factors.join(', ')})`;
  const rows = [
    ...res.perPrime.map(r => ({lbl: `p = ${r.prime} (rk mod ${r.prime} = ${r.rankModP})`, val: r.loss, cls: r.rankModP === 1 ? 'tile-2' : 'tile-1'})),
    {lbl: tr('阿代尔总损失 ∑ₚ', 'Total adelic loss ∑ₚ'), val: res.totalLoss, cls: 'tile-3'},
    {lbl: tr('Jensen 中间界 (λ/q) ln∏dⱼ', 'Jensen step (λ/q) ln∏dⱼ'), val: res.jensenBound, cls: 'tile-2'},
    {lbl: tr('锐化阿基米德界 λ ln(‖T‖/√q)', 'Sharp bound λ ln(‖T‖/√q)'), val: res.sharpArchBound, cls: 'tile-1'},
    {lbl: tr('阿基米德上界 λ ln‖T‖', 'Archimedean bound λ ln‖T‖'), val: res.archBound, cls: 'bit-on'},
  ];
  const maxVal = Math.max(...rows.map(r => r.val)) * 1.06;
  const x0 = 210, barMax = 358, rowH = 34;
  const bars = rows.map((r, i) => {
    const y = 44 + i * rowH;
    const w = Math.max(8, Math.round((r.val / maxVal) * barMax));
    const sep = i === res.perPrime.length
      ? `<line x1="20" y1="${y - 6}" x2="640" y2="${y - 6}" stroke="var(--line)" stroke-dasharray="4 3"/>`
      : '';
    return `${sep}<g>
      <text x="${x0 - 10}" y="${y + 16}" text-anchor="end" class="dim-txt">${e(r.lbl)}</text>
      <rect x="${x0}" y="${y}" width="${w}" height="22" rx="4" class="${r.cls}"/>
      <text x="${x0 + w + 8}" y="${y + 15}" class="${i === res.perPrime.length || i === rows.length - 1 ? 'tile-gcd' : 'tile-sub'}">${r.val.toFixed(4)}</text>
    </g>`;
  }).join('');
  const cap = tr(
    `矩阵 T = ${label} 在 λ = ${res.lambda} 下的逐素数损失与四级不等式链：总损失 ${res.totalLoss.toFixed(4)} ≤ Jensen 界 ${res.jensenBound.toFixed(4)} ≤ 锐化界 ${res.sharpArchBound.toFixed(4)} ≤ λ ln‖T‖ = ${res.archBound.toFixed(4)}（余量 ${res.margin.toFixed(4)}）。本图用 ${label}，下方手算小例用 diag(1, 6, 36)。`,
    `Prime-by-prime spectral loss and 4-step bound chain for T = ${label} at λ = ${res.lambda}: total loss ${res.totalLoss.toFixed(4)} ≤ Jensen ${res.jensenBound.toFixed(4)} ≤ sharp ${res.sharpArchBound.toFixed(4)} ≤ λ ln‖T‖ = ${res.archBound.toFixed(4)} (margin ${res.margin.toFixed(4)}). This figure uses ${label}; the worked example below uses diag(1, 6, 36).`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 660 ${56 + rows.length * rowH}" role="img" aria-label="${e(cap)}">
      <text x="330" y="24" text-anchor="middle" class="tile-lbl">T = ${label}, q = ${res.rank}, λ = ${res.lambda}  ·  ‖T‖ ≈ ${res.frobenius.toFixed(4)}</text>
      ${bars}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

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

// Compact thumbnail SVGs for mechanism index cards (#/algorithms).
export function miniDiagramHTML(id) {
  if (id === 'mean-width-pricing') {
    return `<svg class="mini-svg" viewBox="0 0 220 74" aria-hidden="true">
      <polygon points="24,60 88,60 56,14" class="tile-1"/>
      <circle cx="24" cy="60" r="3" class="tile-3"/><circle cx="88" cy="60" r="3" class="tile-3"/><circle cx="56" cy="14" r="3" class="tile-3"/>
      <line x1="162" y1="39" x2="162" y2="12" stroke="var(--accent)" stroke-width="2.2"/>
      <line x1="162" y1="39" x2="138" y2="54" stroke="var(--accent)" stroke-width="2.2"/>
      <line x1="162" y1="39" x2="186" y2="54" stroke="var(--accent)" stroke-width="2.2"/>
      <circle cx="162" cy="39" r="3.5" class="tile-3"/>
      <circle cx="162" cy="12" r="3" class="tile-2"/><circle cx="138" cy="54" r="3" class="tile-2"/><circle cx="186" cy="54" r="3" class="tile-2"/>
      <text x="112" y="42" text-anchor="middle" class="dim-txt">2 vs 9/4</text>
    </svg>`;
  }
  if (id === 'adelic-smith-comparison') {
    const r = smithAdelic([1, 12, 360], 1);
    const scale = v => Math.max(8, Math.round((v / r.archBound) * 145));
    return `<svg class="mini-svg" viewBox="0 0 220 74" aria-hidden="true">
      <rect x="44" y="10" width="${scale(r.perPrime[0].loss)}" height="11" rx="2.5" class="tile-2"/>
      <rect x="44" y="25" width="${scale(r.totalLoss)}" height="11" rx="2.5" class="tile-3"/>
      <rect x="44" y="40" width="${scale(r.jensenBound)}" height="11" rx="2.5" class="tile-1"/>
      <rect x="44" y="55" width="${scale(r.archBound)}" height="11" rx="2.5" class="bit-on"/>
      <text x="38" y="19" text-anchor="end" class="dim-txt">p=2</text>
      <text x="38" y="34" text-anchor="end" class="dim-txt">∑ₚ</text>
      <text x="38" y="49" text-anchor="end" class="dim-txt">Jen</text>
      <text x="38" y="64" text-anchor="end" class="dim-txt">‖T‖</text>
    </svg>`;
  }
  if (id === 'spectral-height-beal') {
    const vals = [0, 1, 2, 3, 4, 5].map(m => twoLayer(5, m, 2).ratio);
    const maxV = Math.max(...vals);
    return `<svg class="mini-svg" viewBox="0 0 220 74" aria-hidden="true">
      <line x1="16" y1="62" x2="204" y2="62" class="dim-line"/>
      ${vals.map((v, i) => {
        const h = Math.max(2, Math.round((v / maxV) * 46));
        return `<rect x="${24 + i * 30}" y="${62 - h}" width="18" height="${h}" rx="2.5" class="${i <= 1 ? 'bit-off' : 'tile-3'}"/>`;
      }).join('')}
    </svg>`;
  }
  return '';
}

// ---------------------------------------------------------------------------
// 2. Home Hero Architecture Map & Knowledge Map Interactive DAG
// ---------------------------------------------------------------------------

export function homeArchitectureHTML() {
  const cap = tr(
    '算术张量几何研究体系三层总览（可点击节点直达章节或实验台）：左侧为人类已有经典地基，中栏为 AI 提出的张量谱几何与阿代尔比较引擎，右侧为四个数论应用家族，底部为外部多内核 Lean 审计与本地可复现实验轨。',
    'Three-tier architecture of Arithmetic Tensor Geometry (click any node to jump): classical human foundations on the left, the new tensor spectral & adelic engine in the center, four number-theory families on the right, and independent multi-kernel Lean audits + reproducible numerics below.'
  );
  return `<figure class="math-fig hero-map-fig">
    <svg viewBox="0 0 780 306" role="img" aria-label="${e(cap)}">
      <defs>
        <marker id="atg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--edge)"/>
        </marker>
      </defs>

      <!-- Column backdrops -->
      <rect x="10" y="10" width="222" height="222" rx="10" class="cell-head"/>
      <rect x="256" y="10" width="256" height="222" rx="10" class="cell-head"/>
      <rect x="536" y="10" width="234" height="222" rx="10" class="cell-head"/>

      <text x="121" y="32" text-anchor="middle" class="dim-txt">${e(tr('Ⅰ 人类已有经典地基', 'I. Inherited Foundations'))}</text>
      <text x="384" y="32" text-anchor="middle" class="tile-lbl">${e(tr('Ⅱ 新建张量谱与阿代尔引擎', 'II. New ATG Engine'))}</text>
      <text x="653" y="32" text-anchor="middle" class="dim-txt">${e(tr('Ⅲ 四大数论预印本家族', 'III. Four NT Families'))}</text>

      <!-- Connecting arrows -->
      <line x1="224" y1="84" x2="266" y2="84" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#atg-arr)"/>
      <line x1="224" y1="158" x2="266" y2="158" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#atg-arr)"/>
      <line x1="504" y1="84" x2="546" y2="74" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#atg-arr)"/>
      <line x1="504" y1="158" x2="546" y2="120" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#atg-arr)"/>
      <line x1="504" y1="158" x2="546" y2="164" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#atg-arr)"/>
      <line x1="504" y1="158" x2="546" y2="206" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#atg-arr)"/>

      <!-- Left nodes (Inherited) -->
      <a href="#/read/genealogy" class="svg-node">
        <rect x="22" y="46" width="198" height="48" rx="7" class="cell-mid"/>
        <text x="121" y="67" text-anchor="middle" class="tile-sub">${e(tr('Strassen 渐近谱 (1986)', 'Strassen Spectrum (1986)'))}</text>
        <text x="121" y="84" text-anchor="middle" class="dim-txt">${e(tr('张量限制 · 对偶 · CAT(0)', 'Restriction · Duality · CAT(0)'))}</text>
      </a>
      <a href="#/read/genealogy" class="svg-node">
        <rect x="22" y="106" width="198" height="48" rx="7" class="cell-mid"/>
        <text x="121" y="127" text-anchor="middle" class="tile-sub">${e(tr('交叉分解 · 算术斜率', 'Cross-Decomp · Arakelov'))}</text>
        <text x="121" y="144" text-anchor="middle" class="dim-txt">${e(tr('Gaudron–Rémond · 乘积公式', 'Gaudron–Rémond · Product Formula'))}</text>
      </a>
      <a href="#/read/number-theory-bridges" class="svg-node">
        <rect x="22" y="166" width="198" height="52" rx="7" class="cell-mid"/>
        <text x="121" y="188" text-anchor="middle" class="tile-sub">Fontaine A<tspan baseline-shift="sub" font-size="9">inf</tspan> &amp; Stepanov</text>
        <text x="121" y="206" text-anchor="middle" class="dim-txt">${e(tr('周期环 · 重数法 · 高度', 'Period Rings · Multiplicity'))}</text>
      </a>

      <!-- Center nodes (ATG Engine) -->
      <a href="#/read/euclidean-price-theorem" class="svg-node">
        <rect x="268" y="46" width="232" height="52" rx="7" class="tile-1"/>
        <text x="384" y="68" text-anchor="middle" class="tile-lbl">${e(tr('欧氏 / CAT(0) 张量谱几何', 'Euclidean / CAT(0) Geometry'))}</text>
        <text x="384" y="86" text-anchor="middle" class="dim-txt">${e(tr('379 · 平均宽度 W(S) · 三脚架 9/4', '379 · Mean Width W(S) · Tripod 9/4'))}</text>
      </a>
      <a href="#/read/adelic-comparison-theorem" class="svg-node">
        <rect x="268" y="108" width="232" height="52" rx="7" class="tile-1"/>
        <text x="384" y="130" text-anchor="middle" class="tile-lbl">${e(tr('双误差稳定性与同时阿代尔比较', 'Two-Error & Simultaneous Adelic'))}</text>
        <text x="384" y="148" text-anchor="middle" class="dim-txt">Y<tspan baseline-shift="super" font-size="9">⊗n</tspan> = Z + G + L · soft_w · ${e(tr('Smith 原型', 'Smith'))}</text>
      </a>
      <a href="#/algorithm/spectral-height-beal" class="svg-node">
        <rect x="268" y="170" width="232" height="48" rx="7" class="tile-3"/>
        <text x="384" y="191" text-anchor="middle" class="tile-lbl">${e(tr('绝对谱高度不等式 (385)', 'Absolute Spectral Heights (385)'))}</text>
        <text x="384" y="208" text-anchor="middle" class="dim-txt">${e(tr('两层局部探测 (cᵥ, dᵥ) · bₜ', 'Two-Layer Probe (cᵥ, dᵥ) · bₜ'))}</text>
      </a>

      <!-- Right nodes (4 Families) -->
      <a href="#/read/period-orbit-theorem" class="svg-node">
        <rect x="548" y="46" width="210" height="38" rx="7" class="tile-2"/>
        <text x="653" y="69" text-anchor="middle" class="tile-sub">${e(tr('382 · Schanuel / 周期 / Leopoldt', '382 · Schanuel / Periods / Leopoldt'))}</text>
      </a>
      <a href="#/read/dedekind-erh" class="svg-node">
        <rect x="548" y="92" width="210" height="38" rx="7" class="tile-2"/>
        <text x="653" y="115" text-anchor="middle" class="tile-sub">${e(tr('383 · abc / Vojta / Zilber–Pink', '383 · abc / Vojta / Zilber–Pink'))}</text>
      </a>
      <a href="#/read/dedekind-erh" class="svg-node">
        <rect x="548" y="138" width="210" height="38" rx="7" class="tile-2"/>
        <text x="653" y="161" text-anchor="middle" class="tile-sub">${e(tr('384 · ERH / RH / GRH', '384 · ERH / RH / GRH'))}</text>
      </a>
      <a href="#/read/beal-theorem" class="svg-node">
        <rect x="548" y="184" width="210" height="38" rx="7" class="tile-3"/>
        <text x="653" y="207" text-anchor="middle" class="tile-sub">${e(tr('385 · Beal / FLT / EMW', '385 · Beal / FLT / EMW'))}</text>
      </a>

      <!-- Bottom independent evidence & verification strip -->
      <a href="#/read/verification-audit" class="svg-node">
        <rect x="10" y="246" width="498" height="48" rx="8" class="cell-mid"/>
        <text x="259" y="267" text-anchor="middle" class="tile-lbl">${e(tr('独立外部审计轨 · MIT 多内核 Lean 4 重放（176k – 14.58M 行）', 'Independent External Audit Track · MIT Multi-Kernel Lean 4 Replay (176k – 14.58M LOC)'))}</text>
        <text x="259" y="284" text-anchor="middle" class="dim-txt">${e(tr('leanchecker · lean4lean · nanoda · con-leche · con-ron · Comparator', 'leanchecker · lean4lean · nanoda · con-leche · con-ron · Comparator'))}</text>
      </a>
      <a href="#/lab" class="svg-node">
        <rect x="522" y="246" width="248" height="48" rx="8" class="tile-1"/>
        <text x="646" y="267" text-anchor="middle" class="tile-lbl">${e(tr('交互实验台 & 62 组共享向量', 'Interactive Lab & 62 Vectors'))}</text>
        <text x="646" y="284" text-anchor="middle" class="dim-txt">${e(tr('atglab Python ↔ 浏览器实时对齐 →', 'atglab Python ↔ Browser Verified →'))}</text>
      </a>
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

export function knowledgeMapDAGHTML() {
  const nodes = [
    {id: 'genealogy', col: 0, y: 58, domain: 'foundation', cls: 'cell-mid', href: '#/read/genealogy', label: tr('谱系与原创性', 'Genealogy & Originality'), sub: tr('经典工具与新构造', 'Classical and new tools')},
    {id: 'euclidean', col: 1, y: 40, domain: 'geometry', cls: 'tile-1', href: '#/read/euclidean-price-theorem', label: tr('欧氏与 CAT(0) 几何', 'Euclidean & CAT(0)'), sub: tr('W(S) · ω = 9/4 · 矩形指数', 'W(S) · ω = 9/4 · Rect exp')},
    {id: 'adelic', col: 1, y: 124, domain: 'arithmetic', cls: 'tile-1', href: '#/read/adelic-comparison-theorem', label: tr('双误差与阿代尔比较', 'Two-Error & Adelic'), sub: tr('双误差分解 · soft_w · Hodge', 'Two-error · soft_w · Hodge')},
    {id: 'm-mean', col: 2, y: 28, domain: 'geometry', cls: 'tile-2', href: '#/algorithm/mean-width-pricing', label: tr('机制：平均宽度定价', 'Mech: Mean-Width'), sub: tr('半周长 · 临界三脚架 8/3', 'Half-perimeter · Tripod 8/3')},
    {id: 'm-smith', col: 2, y: 98, domain: 'arithmetic', cls: 'tile-2', href: '#/algorithm/adelic-smith-comparison', label: tr('机制：Smith 降秩比较', 'Mech: Smith Adelic'), sub: tr('四级初等证明链 · 逐素数', '4-step chain · Prime-by-prime')},
    {id: 'm-beal', col: 2, y: 168, domain: 'arithmetic', cls: 'tile-3', href: '#/algorithm/spectral-height-beal', label: tr('机制：两层探测与 Beal', 'Mech: Two-Layer & Beal'), sub: tr('(c_v, d_v) · b_T · 3-full', '(c_v, d_v) · b_T · 3-full')},
    {id: 'bridges', col: 3, y: 44, domain: 'arithmetic', cls: 'tile-3', href: '#/read/number-theory-bridges', label: tr('四大数论家族', 'Four NT Families'), sub: tr('382–385 · 对照 Alpöge', '382–385 · vs Alpöge')},
    {id: 'audit', col: 3, y: 120, domain: 'evidence', cls: 'cell-mid', href: '#/read/verification-audit', label: tr('四维证据与 MIT 审计', 'Evidence & MIT Audits'), sub: tr('8 项外部审计 + 本地 stated', 'external audits + local')},
    {id: 'lab', col: 3, y: 190, domain: 'lab', cls: 'tile-1', href: '#/lab', label: tr('在线交互实验台', 'Interactive Visual Lab'), sub: tr('4 模式实时画板与曲线', 'live visual modes')},
  ];
  const colX = [14, 206, 398, 590];
  const w = 176, h = 56;
  const byId = Object.fromEntries(nodes.map(n => [n.id, {...n, x: colX[n.col]}]));
  const edges = [
    ['genealogy', 'euclidean'], ['genealogy', 'adelic'],
    ['euclidean', 'adelic'], ['euclidean', 'm-mean'],
    ['adelic', 'm-smith'], ['adelic', 'm-beal'],
    ['m-mean', 'bridges'], ['m-smith', 'bridges'], ['m-beal', 'bridges'],
    ['bridges', 'audit'], ['m-beal', 'lab'], ['m-smith', 'lab'],
  ];
  const edgeSVG = edges.map(([u, v]) => {
    const a = byId[u], b = byId[v];
    if (a.col === b.col) return `<line x1="${a.x + w / 2}" y1="${a.y + h}" x2="${b.x + w / 2}" y2="${b.y}" stroke="var(--edge)" stroke-width="1.3" stroke-dasharray="3 2"/>`;
    const x1 = a.x + w, y1 = a.y + h / 2, x2 = b.x, y2 = b.y + h / 2, mx = (x1 + x2) / 2;
    return `<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="var(--edge)" stroke-width="1.4" marker-end="url(#map-arr)"/>`;
  }).join('\n      ');
  const nodeSVG = nodes.map(n => {
    const x = colX[n.col];
    return `<a href="${e(n.href)}" class="svg-node map-dag-node" data-domain="${e(n.domain)}">
      <rect x="${x}" y="${n.y}" width="${w}" height="${h}" rx="8" class="${n.cls}"/>
      <text x="${x + w / 2}" y="${n.y + 23}" text-anchor="middle" class="tile-sub" font-weight="650">${e(n.label)}</text>
      <text x="${x + w / 2}" y="${n.y + 42}" text-anchor="middle" class="dim-txt">${e(n.sub)}</text>
    </a>`;
  }).join('\n      ');

  const filters = [
    ['all', tr('全部节点', 'All')],
    ['geometry', tr('欧氏 / CAT(0) (379)', 'Euclidean / CAT(0)')],
    ['arithmetic', tr('算术与数论 (382–385)', 'Arithmetic & NT')],
    ['evidence', tr('证据与审计', 'Evidence & Audits')],
    ['lab', tr('交互实验', 'Interactive Lab')],
  ];
  return `<section class="map-dag-box" data-map-dag>
    <div class="map-dag-head">
      <div>
        <strong>${e(tr('依赖拓扑地图（点击节点直达）', 'Dependency Topology Map (click any node)'))}</strong>
        <span class="quiet">${e(tr('按“地基 → 核心引擎 → 可手算机制 → 数论应用与审计”从左到右展开', 'Left to right: Foundations → Core Engine → Hand-Computable Mechanisms → Applications & Audits'))}</span>
      </div>
      <div class="chip-bar" role="group" aria-label="${e(tr('按领域高亮', 'Highlight domain'))}">
        ${filters.map(([k, lbl], idx) => `<button type="button" class="chip${idx === 0 ? ' active' : ''}" data-map-filter="${e(k)}">${e(lbl)}</button>`).join('')}
      </div>
    </div>
    <svg viewBox="0 0 780 260" role="img" aria-label="${e(tr('算术张量几何知识依赖拓扑图', 'Arithmetic Tensor Geometry dependency map'))}">
      <defs>
        <marker id="map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--edge)"/>
        </marker>
      </defs>
      <text x="${colX[0] + w / 2}" y="18" text-anchor="middle" class="dim-txt">${e(tr('起点 · 谱系', 'Start · Genealogy'))}</text>
      <text x="${colX[1] + w / 2}" y="18" text-anchor="middle" class="dim-txt">${e(tr('核心理论', 'Core Theory'))}</text>
      <text x="${colX[2] + w / 2}" y="18" text-anchor="middle" class="dim-txt">${e(tr('可手算机制', 'Mechanisms'))}</text>
      <text x="${colX[3] + w / 2}" y="18" text-anchor="middle" class="dim-txt">${e(tr('数论桥接与验证', 'Bridges & Audit'))}</text>
      ${edgeSVG}
      ${nodeSVG}
    </svg>
  </section>`;
}

// ---------------------------------------------------------------------------
// 3. Inline Chapter Figures (hydrated from ```figure blocks in docs/book/*)
// ---------------------------------------------------------------------------

function figGenealogyTimeline() {
  const milestones = [
    {x: 64, date: '1986–2018', title: tr('Strassen 谱', 'Strassen'), sub: tr('渐近谱 & 对偶', 'Spectrum & duality'), cls: 'cell-mid', yOff: 0},
    {x: 184, date: '2026-10–11', title: tr('交叉分解', 'Cross-Decomp'), sub: tr('张量谱边界', 'Spectral bounds'), cls: 'cell-mid', yOff: 1},
    {x: 304, date: '2026-11-24', title: 'Family 379', sub: tr('欧氏/CAT(0) 9/4', 'Euclidean & 9/4'), cls: 'tile-1', yOff: 0},
    {x: 424, date: '2026-12-07', title: 'Alpöge–Claude', sub: tr('41 声明 · 14.58M', '41 stmts · 14.58M'), cls: 'tile-2', yOff: 1},
    {x: 544, date: '2026-12-12', title: '382 / 383 / 384', sub: tr('ATG · abc · ERH', 'ATG · abc · ERH'), cls: 'tile-1', yOff: 0},
    {x: 664, date: '2026-12-14', title: 'Family 385', sub: tr('同时阿代尔 · Beal', 'Simult. Adelic · Beal'), cls: 'tile-3', yOff: 1},
  ];
  const cap = tr(
    '从 Strassen 渐近谱（1986）到 2026 年 11–12 月四波数论与复杂度预印本的时间演化（蓝灰：人类经典地基；青色：OpenAI ATG 主线；琥珀：独立同期 Alpöge–Claude 路线；红褐：最新 Beal / 绝对谱高度）。',
    'Timeline from Strassen asymptotic spectrum (1986) through the Nov–Dec 2026 waves (neutral: human foundations; teal: OpenAI ATG track; blue: peer Alpöge–Claude track; amber-red: Family 385 Beal & absolute spectral heights).'
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 740 218" role="img" aria-label="${e(cap)}">
      <line x1="36" y1="112" x2="704" y2="112" stroke="var(--edge)" stroke-width="2.4"/>
      ${milestones.map(m => {
        const top = m.yOff === 0;
        const boxY = top ? 18 : 138;
        const lineY1 = top ? boxY + 56 : 112;
        const lineY2 = top ? 112 : boxY;
        return `<g>
          <line x1="${m.x}" y1="${lineY1}" x2="${m.x}" y2="${lineY2}" stroke="var(--edge)" stroke-width="1.4"/>
          <circle cx="${m.x}" cy="112" r="6" class="${m.cls}"/>
          <rect x="${m.x - 56}" y="${boxY}" width="112" height="56" rx="7" class="${m.cls}"/>
          <text x="${m.x}" y="${boxY + 17}" text-anchor="middle" class="dim-txt" font-size="11">${e(m.date)}</text>
          <text x="${m.x}" y="${boxY + 34}" text-anchor="middle" class="tile-sub" font-weight="650">${e(m.title)}</text>
          <text x="${m.x}" y="${boxY + 49}" text-anchor="middle" class="dim-txt" font-size="11">${e(m.sub)}</text>
        </g>`;
      }).join('')}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function figHullAbsorption() {
  const base = meanWidth2D(FIGURE_TRIANGLE);
  const withIn = meanWidth2D(FIGURE_TRIANGLE_CENTROID);
  const withOut = meanWidth2D([...FIGURE_TRIANGLE, [1.2, 0.75]]);
  const cap = tr(
    `凸包吸收与增量界实算：左图在单位等边三角形内部追加重心点，凸包不变，W(S) 仍为 ${base.meanWidth.toFixed(4)}（与原值 ${withIn.meanWidth.toFixed(4)} 完全相同，增量 = 0）；右图追加凸包外一点 (1.2, 0.75)，新平均宽度升至 ${withOut.meanWidth.toFixed(4)}（增量 +${(withOut.meanWidth - base.meanWidth).toFixed(4)}）。`,
    `Convex-hull absorption vs. exterior increment: left adds the interior centroid to the unit triangle, leaving W(S) unchanged at ${base.meanWidth.toFixed(4)} (identical to ${withIn.meanWidth.toFixed(4)}, increment = 0); right adds exterior point (1.2, 0.75), raising W(S) to ${withOut.meanWidth.toFixed(4)} (+${(withOut.meanWidth - base.meanWidth).toFixed(4)}).`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 660 228" role="img" aria-label="${e(cap)}">
      <rect x="14" y="12" width="304" height="204" rx="8" class="cell-head"/>
      <text x="166" y="34" text-anchor="middle" class="tile-lbl">${e(tr('凸包内部加点 · 免费吸收', 'Interior Site · Zero Increment'))}</text>
      <polygon points="88,166 244,166 166,56" class="tile-1"/>
      <circle cx="88" cy="166" r="4.5" class="tile-3"/><circle cx="244" cy="166" r="4.5" class="tile-3"/><circle cx="166" cy="56" r="4.5" class="tile-3"/>
      <circle cx="166" cy="129" r="5.5" class="tile-2"/>
      <text x="166" y="117" text-anchor="middle" class="dim-txt">${e(tr('内点 ∈ conv(S)', 'interior ∈ conv(S)'))}</text>
      <text x="166" y="196" text-anchor="middle" class="tile-sub">W(S ∪ {x}) = W(S) = ${withIn.meanWidth.toFixed(4)}  (Δ = 0)</text>

      <rect x="342" y="12" width="304" height="204" rx="8" class="cell-head"/>
      <text x="494" y="34" text-anchor="middle" class="tile-lbl">${e(tr('凸包外部加点 · 严格增量', 'Exterior Site · Strict Increment'))}</text>
      <polygon points="402,166 530,166 556,74 466,56" class="tile-2"/>
      <polygon points="402,166 530,166 466,56" class="tile-1"/>
      <circle cx="402" cy="166" r="4.5" class="tile-3"/><circle cx="530" cy="166" r="4.5" class="tile-3"/><circle cx="466" cy="56" r="4.5" class="tile-3"/>
      <circle cx="556" cy="74" r="5.5" class="tile-3"/>
      <text x="564" y="70" class="dim-txt">x</text>
      <text x="494" y="196" text-anchor="middle" class="tile-gcd">W = ${withOut.meanWidth.toFixed(4)}  (+${(withOut.meanWidth - base.meanWidth).toFixed(4)})</text>
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function figRectExponent() {
  const x0 = 64, x1 = 610, y0 = 196, y1 = 36;
  const tMin = 0, tMax = 2.0, wMin = 1.9, wMax = 3.25;
  const px = t => x0 + ((t - tMin) / (tMax - tMin)) * (x1 - x0);
  const py = w => y0 - ((w - wMin) / (wMax - wMin)) * (y0 - y1);
  const pts = [];
  for (let i = 1; i <= 80; i++) {
    const t = 0.025 * i;
    pts.push(`${px(t).toFixed(1)},${py(rectangularExponent(1, 1, t)).toFixed(1)}`);
  }
  const key = [
    {t: 0.5, lbl: 'α = 1/2, ω = 2'},
    {t: 1.0, lbl: 'ω(1,1,1) = 9/4 = 2.25'},
    {t: 2.0, lbl: `ω(1,1,2) = ${rectangularExponent(1, 1, 2).toFixed(3)}`},
  ];
  const cap = tr(
    `矩形矩阵乘法指数曲线 ω(F; 1, 1, t)（取自 openai/math lean/docs/379.md 公式并由 lab-core.js 实时绘制）：在 0 < t ≤ 1/2 区间恒平为 2（对偶指数 α = 1/2）；过 t = 1/2 后单调抬升，经方阵点 ω(1,1,1) = 9/4 = 2.25。`,
    `Rectangular matrix multiplication exponent curve ω(F; 1, 1, t) (from openai/math lean/docs/379.md, computed live via lab-core.js): flat at 2 on 0 < t ≤ 1/2 (dual exponent α = 1/2), rising smoothly through the square point ω(1,1,1) = 9/4 = 2.25.`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 650 236" role="img" aria-label="${e(cap)}">
      <rect x="${px(0).toFixed(1)}" y="${y1}" width="${(px(0.5) - px(0)).toFixed(1)}" height="${y0 - y1}" fill="var(--accent-soft)" opacity="0.45"/>
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="dim-line"/>
      <line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" class="dim-line"/>
      ${[2.0, 2.25, 2.5, 3.0].map(v => `<line x1="${x0}" y1="${py(v).toFixed(1)}" x2="${x1}" y2="${py(v).toFixed(1)}" stroke="var(--line)" stroke-dasharray="3 3"/><text x="${x0 - 8}" y="${(py(v) + 4).toFixed(1)}" text-anchor="end" class="dim-txt">${v}</text>`).join('')}
      ${[0, 0.5, 1.0, 1.5, 2.0].map(t => `<text x="${px(t).toFixed(1)}" y="${y0 + 18}" text-anchor="middle" class="dim-txt">${t}</text>`).join('')}
      <text x="${(x0 + x1) / 2}" y="228" text-anchor="middle" class="dim-txt">${e(tr('矩形维度指数 t（矩阵尺寸 N × N 乘 N × Nᵗ）', 'Rectangular exponent t (N × N times N × Nᵗ)'))}</text>
      <text x="${(px(0) + px(0.5)) / 2}" y="62" text-anchor="middle" class="tile-sub">${e(tr('平直区 ω = 2', 'Flat plateau ω = 2'))}</text>
      <polyline points="${pts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.8"/>
      ${key.map(k => {
        const w = rectangularExponent(1, 1, k.t);
        const cx = px(k.t), cy = py(w);
        const anchor = k.t === 2.0 ? 'end' : 'start';
        const dx = k.t === 2.0 ? -10 : 10;
        const dy = k.t === 0.5 ? -10 : -12;
        return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" class="tile-3"/>
          <text x="${(cx + dx).toFixed(1)}" y="${(cy + dy).toFixed(1)}" text-anchor="${anchor}" class="tile-gcd">${e(k.lbl)}</text>`;
      }).join('')}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function figTwoErrorDecay() {
  const ns = [1, 2, 5, 10, 25, 50, 100];
  const samples = ns.map(n => ({n, r: twoErrorBound(1, 1.5, 3, 0.01, 2, 20, n)}));
  const floor = samples[samples.length - 1].r.perCopyLossBound;
  const maxVal = samples[0].r.perCopyLossBound * 1.08;
  const x0 = 66, x1 = 330, baseY = 186, maxH = 128;
  const barW = 26, gap = 11;
  const bars = samples.map((s, i) => {
    const x = x0 + i * (barW + gap);
    const h = Math.max(4, Math.round((s.r.perCopyLossBound / maxVal) * maxH));
    return `<g>
      <rect x="${x}" y="${baseY - h}" width="${barW}" height="${h}" rx="3" class="${i === 0 ? 'tile-3' : 'tile-1'}"/>
      <text x="${x + barW / 2}" y="${baseY - h - 5}" text-anchor="middle" class="dim-txt" font-size="10.5">${s.r.perCopyLossBound.toFixed(2)}</text>
      <text x="${x + barW / 2}" y="${baseY + 15}" text-anchor="middle" class="dim-txt" font-size="11">n=${s.n}</text>
    </g>`;
  }).join('');
  const cap = tr(
    `左：双误差分解结构 Y⊗ⁿ = Zₙ + Gₙ + Lₙ（可任意大的 2 的 q 次幂同余误差 Gₙ 与小实数范数误差 Lₙ 同时存在）；右：固定 α, β（‖L‖/‖Y‖=0.01, b=2, q=20）时，单份亏损上界从 n=1 的 ${samples[0].r.perCopyLossBound.toFixed(4)} 随张量幂 n 衰减至 n=100 的 ${floor.toFixed(4)}（当 α, β → 0 时趋于 0）。`,
    `Left: two-error split Y⊗ⁿ = Zₙ + Gₙ + Lₙ (arbitrarily large modular error Gₙ plus small norm error Lₙ). Right: for fixed α, β (‖L‖/‖Y‖=0.01, b=2, q=20), the per-copy loss bound decays from ${samples[0].r.perCopyLossBound.toFixed(4)} at n=1 to ${floor.toFixed(4)} at n=100 (and to 0 as α, β → 0).`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 660 222" role="img" aria-label="${e(cap)}">
      <rect x="14" y="14" width="290" height="194" rx="8" class="cell-head"/>
      <text x="159" y="36" text-anchor="middle" class="tile-lbl">${e(tr('双误差分解', 'Two-Error Split'))} Y<tspan baseline-shift="super" font-size="9">⊗n</tspan> = Z<tspan baseline-shift="sub" font-size="9">n</tspan> + G<tspan baseline-shift="sub" font-size="9">n</tspan> + L<tspan baseline-shift="sub" font-size="9">n</tspan></text>
      <rect x="30" y="52" width="258" height="36" rx="6" class="tile-1"/>
      <text x="159" y="75" text-anchor="middle" class="tile-sub">Z<tspan baseline-shift="sub" font-size="9">n</tspan> ∈ 2<tspan baseline-shift="super" font-size="9">−b</tspan>ℤ  ·  ${e(tr('目标近似（受控）', 'Target approx'))}</text>
      <rect x="30" y="100" width="258" height="36" rx="6" class="tile-2"/>
      <text x="159" y="123" text-anchor="middle" class="tile-sub">G<tspan baseline-shift="sub" font-size="9">n</tspan> ∈ 2<tspan baseline-shift="super" font-size="9">q</tspan>ℤ  ·  ${e(tr('模同余误差（范数可极大）', 'Modular error (unbounded)'))}</text>
      <rect x="30" y="148" width="258" height="36" rx="6" class="tile-3"/>
      <text x="159" y="171" text-anchor="middle" class="tile-sub">L<tspan baseline-shift="sub" font-size="9">n</tspan>  ·  ${e(tr('实范数小扰动 α = log₂(1+3‖L‖/‖Y‖)', 'Small norm noise α'))}</text>

      <rect x="318" y="14" width="328" height="194" rx="8" class="cell-head"/>
      <text x="482" y="36" text-anchor="middle" class="tile-lbl">${e(tr('张量幂摊销：每份亏损上界随 n 下降', 'Amortization: Per-Copy Bound vs n'))}</text>
      <g transform="translate(278, 0)">
        <line x1="56" y1="${baseY}" x2="352" y2="${baseY}" class="dim-line"/>
        ${bars}
      </g>
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function figSoftwCurve() {
  const vals = [0, 1, 2];
  const x0 = 62, x1 = 610, y0 = 188, y1 = 36;
  const wMax = 4.0, yMin = 1.8, yMax = 6.8;
  const px = w => x0 + (w / wMax) * (x1 - x0);
  const py = y => y0 - ((y - yMin) / (yMax - yMin)) * (y0 - y1);
  const pts = [];
  for (let i = 0; i <= 80; i++) {
    const w = (wMax * i) / 80;
    pts.push(`${px(w).toFixed(1)},${py(softW(vals, w)).toFixed(1)}`);
  }
  const marks = [0, 0.5, 1, 2, 4].map(w => ({w, v: softW(vals, w)}));
  const cap = tr(
    `温度直和函数 soft_w(0, 1, 2) 随宽度 w ∈ [0, 4] 的相变曲线（由 lab-core.js 实时计算）：w = 0 时退化为硬最大值 max = ${marks[0].v.toFixed(2)}；随 w 增大严格抬升（w = 1 时为 ${marks[2].v.toFixed(4)}，w = 4 时为 ${marks[4].v.toFixed(4)}），按 w ln m 控制直和上界。`,
    `Temperature direct-sum curve soft_w(0, 1, 2) for w ∈ [0, 4] (computed live via lab-core.js): equals hard max = ${marks[0].v.toFixed(2)} at w = 0, rising smoothly to ${marks[2].v.toFixed(4)} at w = 1 and ${marks[4].v.toFixed(4)} at w = 4.`
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 650 226" role="img" aria-label="${e(cap)}">
      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="dim-line"/>
      <line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" class="dim-line"/>
      <line x1="${x0}" y1="${py(2).toFixed(1)}" x2="${x1}" y2="${py(2).toFixed(1)}" stroke="var(--accent-2)" stroke-dasharray="4 3"/>
      <text x="${x1 - 4}" y="${(py(2) - 6).toFixed(1)}" text-anchor="end" class="dim-txt">max(0, 1, 2) = 2</text>
      ${[2, 3, 4, 5, 6].map(y => `<line x1="${x0}" y1="${py(y).toFixed(1)}" x2="${x1}" y2="${py(y).toFixed(1)}" stroke="var(--line)" stroke-dasharray="2 3"/><text x="${x0 - 8}" y="${(py(y) + 4).toFixed(1)}" text-anchor="end" class="dim-txt">${y}</text>`).join('')}
      ${[0, 1, 2, 3, 4].map(w => `<text x="${px(w).toFixed(1)}" y="${y0 + 18}" text-anchor="middle" class="dim-txt">w = ${w}</text>`).join('')}
      <polyline points="${pts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.8"/>
      ${marks.map(m => `<circle cx="${px(m.w).toFixed(1)}" cy="${py(m.v).toFixed(1)}" r="4.5" class="tile-3"/><text x="${px(m.w).toFixed(1)}" y="${(py(m.v) - 10).toFixed(1)}" text-anchor="${m.w === 4 ? 'end' : m.w === 0 ? 'start' : 'middle'}" class="tile-sub">${m.v.toFixed(2)}</text>`).join('')}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function figFourFamilies() {
  const cap = tr(
    '统一引擎到四大数论预印本家族（382 / 383 / 384 / 385）的依赖分流图，右侧并列同期独立路线 Alpöge–Anonymous–Claude（41 条声明，分列核验）。',
    'Dependency fan-out from the unified ATG engine to the four number-theory preprint families (382 / 383 / 384 / 385), contrasted with the independent peer track Alpöge–Anonymous–Claude (41 statements, audited separately).'
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 720 236" role="img" aria-label="${e(cap)}">
      <defs>
        <marker id="fam-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--edge)"/>
        </marker>
      </defs>
      <a href="#/read/euclidean-price-theorem" class="svg-node">
        <rect x="14" y="42" width="146" height="62" rx="8" class="tile-1"/>
        <text x="87" y="68" text-anchor="middle" class="tile-lbl">Family 379</text>
        <text x="87" y="88" text-anchor="middle" class="dim-txt">${e(tr('欧氏 / CAT(0)', 'Euclidean / CAT(0)'))}</text>
      </a>
      <a href="#/read/adelic-comparison-theorem" class="svg-node">
        <rect x="14" y="130" width="146" height="66" rx="8" class="tile-1"/>
        <text x="87" y="158" text-anchor="middle" class="tile-lbl">${e(tr('ATG 核心引擎', 'ATG Core Engine'))}</text>
        <text x="87" y="178" text-anchor="middle" class="dim-txt">${e(tr('双误差 · 阿代尔比较', 'Two-Error · Adelic'))}</text>
      </a>
      <line x1="87" y1="104" x2="87" y2="128" stroke="var(--edge)" stroke-width="1.6" marker-end="url(#fam-arr)"/>

      ${[
        {y: 16, f: '382', name: tr('周期与超越（8 篇）', 'Periods & Transcendence (8)'), desc: tr('Hodge 传输 · Schanuel · 奇数 ζ · Leopoldt', 'Hodge transport · Schanuel · odd ζ'), cls: 'tile-2', href: '#/read/period-orbit-theorem'},
        {y: 70, f: '383', name: tr('丢番图高度（3 篇）', 'Diophantine Heights (3)'), desc: tr('有效 abc · Vojta · Bombieri–Lang · Zilber–Pink', 'Effective abc · Vojta · Zilber–Pink'), cls: 'tile-2', href: '#/read/dedekind-erh'},
        {y: 124, f: '384', name: tr('扩展黎曼猜想（1 篇）', 'Extended RH (1)'), desc: tr('张量版 Stepanov–Bombieri · Dedekind ζ', 'Tensor Stepanov–Bombieri · Dedekind ζ'), cls: 'tile-2', href: '#/read/dedekind-erh'},
        {y: 178, f: '385', name: tr('Beal 与强幂数（4 篇）', 'Beal & Powerful Gaps (4)'), desc: tr('Fontaine A_inf 两层探测 · Beal · FLT · EMW', 'Fontaine A_inf two-layer · Beal · FLT'), cls: 'tile-3', href: '#/read/beal-theorem'},
      ].map(row => `
        <path d="M 160 163 C 195 163, 195 ${row.y + 22}, 224 ${row.y + 22}" fill="none" stroke="var(--edge)" stroke-width="1.5" marker-end="url(#fam-arr)"/>
        <a href="${row.href}" class="svg-node">
          <rect x="226" y="${row.y}" width="298" height="44" rx="7" class="${row.cls}"/>
          <text x="240" y="${row.y + 19}" class="tile-sub" font-weight="650">${row.f} · ${e(row.name)}</text>
          <text x="240" y="${row.y + 36}" class="dim-txt">${e(row.desc)}</text>
        </a>
      `).join('')}

      <a href="#/read/verification-audit" class="svg-node">
        <rect x="544" y="16" width="162" height="206" rx="8" class="cell-head"/>
        <text x="625" y="46" text-anchor="middle" class="tile-lbl">${e(tr('独立对照路线', 'Peer Track'))}</text>
        <text x="625" y="72" text-anchor="middle" class="tile-sub">Alpöge–Claude</text>
        <text x="625" y="98" text-anchor="middle" class="dim-txt">${e(tr('2026-12-07 公布', 'Dec 7, 2026'))}</text>
        <text x="625" y="122" text-anchor="middle" class="dim-txt">${e(tr('41 条 Lean 声明', '41 Lean statements'))}</text>
        <text x="625" y="146" text-anchor="middle" class="dim-txt">${e(tr('15 项目 · 14.58M 行', '15 proj · 14.58M LOC'))}</text>
        <text x="625" y="176" text-anchor="middle" class="tile-gcd">${e(tr('同期独立工作', 'Parallel work'))}</text>
        <text x="625" y="200" text-anchor="middle" class="dim-txt">${e(tr('MIT 核验记录 →', 'MIT audited →'))}</text>
      </a>
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

function figFermatSignatures() {
  // Plot (1/x, 1/y) for z = 3; boundary 1/x + 1/y = 2/3 separates spherical (>1) vs hyperbolic (<1).
  const x0 = 70, x1 = 590, y0 = 204, y1 = 26;
  const maxU = 0.6;
  const px = u => x0 + (u / maxU) * (x1 - x0);
  const py = v => y0 - (v / maxU) * (y0 - y1);
  // Hyperbolic region for z=3: u + v < 2/3, and Beal region: u <= 1/3 and v <= 1/3 (so x,y,z >= 3)
  const pts = [
    {x: 2, y: 2, lbl: '(2,2,3)', cls: 'tile-2'},
    {x: 2, y: 3, lbl: '(2,3,3)', cls: 'tile-2'},
    {x: 3, y: 3, lbl: '(3,3,3)', cls: 'tile-3'},
    {x: 3, y: 4, lbl: '(3,4,3)', cls: 'tile-1'},
    {x: 4, y: 6, lbl: '(4,6,3)', cls: 'tile-1'},
  ];
  const cap = tr(
    '固定 z = 3，横纵坐标是 1/x、1/y。虚线表示倒数和等于 1。青色方框内的 Beal 指数除右上角 (3,3,3) 外均在双曲区。',
    'Fix z = 3 and plot 1/x against 1/y. The dashed line marks reciprocal sum one. All Beal signatures in the teal box are hyperbolic except the top right corner (3,3,3).'
  );
  return `<figure class="math-fig">
    <svg viewBox="0 0 640 236" role="img" aria-label="${e(cap)}">
      <!-- Beal box u <= 1/3, v <= 1/3 -->
      <rect x="${x0}" y="${py(1 / 3).toFixed(1)}" width="${(px(1 / 3) - x0).toFixed(1)}" height="${(y0 - py(1 / 3)).toFixed(1)}" class="tile-1" opacity="0.55"/>
      <text x="${(x0 + px(0.28)) / 2}" y="${(py(1 / 3) + 28).toFixed(1)}" text-anchor="middle" class="tile-lbl">${e(tr('Beal 区域 (x, y, z ≥ 3)', 'Beal (x, y ≥ 3)'))}</text>
      <!-- Hyperbolic boundary u + v = 2/3 (z = 3) -->
      <line x1="${px(1 / 15).toFixed(1)}" y1="${py(0.6).toFixed(1)}" x2="${px(0.6).toFixed(1)}" y2="${py(1 / 15).toFixed(1)}" stroke="var(--accent-2)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="${px(0.39).toFixed(1)}" y="${py(0.08).toFixed(1)}" class="tile-gcd">${e(tr('1/x + 1/y + 1/3 = 1', '1/x + 1/y + 1/3 = 1'))}</text>

      <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="dim-line"/>
      <line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" class="dim-line"/>
      ${[0, 0.2, 1 / 3, 0.5].map(v => {
        const lbl = v === 1 / 3 ? '1/3' : String(v);
        return `<text x="${px(v).toFixed(1)}" y="${y0 + 16}" text-anchor="middle" class="dim-txt">${lbl}</text>
                <text x="${x0 - 8}" y="${(py(v) + 4).toFixed(1)}" text-anchor="end" class="dim-txt">${lbl}</text>`;
      }).join('')}
      <text x="${(x0 + x1) / 2}" y="231" text-anchor="middle" class="dim-txt">1/x</text>
      <text x="20" y="${(y0 + y1) / 2}" text-anchor="middle" class="dim-txt">1/y</text>

      ${pts.map(p => {
        const cx = px(1 / p.x), cy = py(1 / p.y);
        return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" class="${p.cls}"/>
          <text x="${(cx + 8).toFixed(1)}" y="${(cy + 4).toFixed(1)}" class="dim-txt">${e(p.lbl)}</text>`;
      }).join('')}
    </svg>
    <figcaption>${e(cap)}</figcaption>
  </figure>`;
}

// ---------------------------------------------------------------------------
// 4. Data-Driven Visual MIT Audit Dashboard (embedded in verification-audit)
// ---------------------------------------------------------------------------

function figAuditDashboard(data) {
  const audits = data?.audits;
  if (!audits?.items?.length) return '';
  const items = audits.items;
  const audited = items.filter(it => it.lines > 0);
  const totalLines = audited.reduce((s, it) => s + it.lines, 0);
  const passCount = items.filter(it => it.status === 'pass').length;
  const partialCount = items.filter(it => it.status === 'partial').length;
  const unreconciledCount = items.filter(it => !it.reconciled).length;

  // Log-scale bar chart of Lean line counts with crisp non-truncating axis labels
  const SHORT_LBL = {
    'mit-beal': tr('385 · Beal / FLT', '385 · Beal / FLT'),
    'mit-erh': tr('384 · ERH / RH', '384 · ERH / RH'),
    'mit-abc': tr('383 · abc 猜想', '383 · abc Conjecture'),
    'mit-vojta': tr('383 · Vojta / BL', '383 · Vojta / BL'),
    'mit-schanuel': tr('382 · Schanuel', '382 · Schanuel'),
    'mit-leopoldt': tr('382 · Leopoldt / ζ', '382 · Leopoldt / ζ'),
    'mit-zilber-pink': tr('383 · Zilber–Pink', '383 · Zilber–Pink'),
    'mit-alpoge-claude': tr('对照 · Alpöge–Claude', 'Peer · Alpöge–Claude'),
  };
  const minLog = Math.log10(100000), maxLog = Math.log10(20000000);
  const x0 = 158, barMax = 415, rowH = 29;
  const clsOf = st => (st === 'pass' ? 'tile-1' : st === 'running' ? 'tile-2' : 'tile-3');
  const bars = audited.map((it, i) => {
    const y = 36 + i * rowH;
    const frac = Math.max(0.06, (Math.log10(it.lines) - minLog) / (maxLog - minLog));
    const w = Math.round(frac * barMax);
    const shortName = SHORT_LBL[it.id] || (isEn() ? it.titleEn : it.titleZh);
    const loc = it.lines >= 1e6 ? `${(it.lines / 1e6).toFixed(2)}M` : `${Math.round(it.lines / 1000)}k`;
    return `<g>
      <text x="${x0 - 10}" y="${y + 15}" text-anchor="end" class="dim-txt">${e(shortName)}</text>
      <rect x="${x0}" y="${y + 1}" width="${w}" height="19" rx="4" class="${clsOf(it.status)}"/>
      <text x="${x0 + w + 8}" y="${y + 15}" class="${it.reconciled ? 'tile-sub' : 'tile-gcd'}">${loc}${it.reconciled ? '' : ' !'}</text>
    </g>`;
  }).join('');

  const checkerLabel = st => ({
    pass: tr('通过', 'pass'),
    fail: tr('未过', 'fail'),
    running: tr('运行中', 'running'),
    incomplete: tr('未完', 'incomplete'),
    na: '—',
  }[st] || st);

  const statusText = st => ({
    pass: tr('原页总评通过', 'Pass on source page'),
    running: tr('全闭包运行中', 'Running'),
    partial: tr('部分完成', 'Partial'),
    'upstream-only': tr('仅上游说明', 'Upstream only'),
  }[st] || st);

  const filterBtns = [
    ['all', tr('全部', 'All')],
    ['pass', tr('原页总评通过', 'Pass on source page')],
    ['partial', tr('部分完成', 'Partial')],
    ['upstream-only', tr('仅上游说明', 'Upstream only')],
    ['openai-atg', 'OpenAI ATG'],
    ['alpoge-claude', 'Alpöge–Claude'],
  ];

  const cards = items.map(it => {
    const title = isEn() ? it.titleEn : it.titleZh;
    const note = isEn() ? it.noteEn : it.noteZh;
    const checkerPills = audits.checkers.map(ck => {
      const st = it.checks?.[ck] || 'na';
      return `<span class="ck-pill ck-${e(st)}" title="${e(ck)}: ${e(checkerLabel(st))}">${e(ck)} · ${e(checkerLabel(st))}</span>`;
    }).join('');
    return `<article class="audit-card${it.reconciled ? '' : ' audit-flagged'}" data-audit-status="${e(it.status)}" data-audit-route="${e(it.route)}" data-audit-reconciled="${it.reconciled ? 'true' : 'false'}">
      <div class="audit-card-head">
        <div>
          <span class="badge">${e(it.family === 'Ref' ? tr('同期对照', 'Peer') : `Family ${it.family}`)}</span>
          <span class="badge audit-st-${e(it.status)}">${e(statusText(it.status))}</span>
          ${it.reconciled ? '' : `<span class="badge audit-warn-badge">⚠ ${e(tr('快照待人工对账', 'Snapshot unreconciled'))}</span>`}
        </div>
        <a href="${e(it.url)}" target="_blank" rel="noopener noreferrer" class="quiet">${e(tr('MIT 原页 ↗', 'MIT page ↗'))}</a>
      </div>
      <h3>${e(title)}</h3>
      <p class="audit-meta quiet">
        <code>${e(it.commit)}</code>
        ${it.lines ? ` · ${fmtInt(it.modules)} ${e(tr('模块', 'modules'))} · ${fmtInt(it.lines)} ${e(tr('行 Lean', 'LOC'))} · ${it.challenges} ${e(tr('挑战', 'challenges'))}` : ''}
        · ${e(tr('页面更新', 'Updated'))}: ${e(it.pageUpdatedAt)}
      </p>
      <div class="ck-row">${checkerPills}</div>
      <p class="quiet audit-note">${e(note)}</p>
    </article>`;
  }).join('');

  return `<section class="audit-dash" data-audit-dashboard>
    <div class="kpi-strip">
      <div class="kpi-tile"><span class="kpi-val">${(totalLines / 1e6).toFixed(2)}M</span><span class="kpi-lbl">${e(tr('逐页累计行数（有重复）', 'LOC summed with overlaps'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${passCount}</span><span class="kpi-lbl">${e(tr('原页总评通过（含对照）', 'Source pages reporting pass'))}</span></div>
      <div class="kpi-tile"><span class="kpi-val">${partialCount}</span><span class="kpi-lbl">${e(tr('原页部分完成', 'Partial on source page'))}</span></div>
      <div class="kpi-tile kpi-warn"><span class="kpi-val">${unreconciledCount}</span><span class="kpi-lbl">${e(tr('待核对快照', 'Needs manual reconciliation'))}</span></div>
    </div>

    <figure class="math-fig">
      <svg viewBox="0 0 650 ${46 + audited.length * rowH}" role="img" aria-label="${e(tr('MIT 外部审计 Lean 代码规模对数柱状图', 'Log-scale bar chart of MIT-audited Lean line counts'))}">
        <text x="325" y="22" text-anchor="middle" class="tile-lbl">${e(tr('MIT 独立审计 Lean 4 代码规模对比（对数刻度）', 'MIT-Audited Lean 4 Scale Comparison (log₁₀ scale)'))}</text>
        ${bars}
      </svg>
      <figcaption>${e(tr(`数据源：content/audits.json（核查日 ${audits.checkedAt}，逐项取自 Andrew Sutherland MIT 页面快照）。仅表示外部工具对挑战陈述的重放结果，不等同于人工同行评审。`, `Source: content/audits.json (checked ${audits.checkedAt} from Andrew Sutherland's MIT snapshots). Tracks external checker verdicts on challenge statements only — separate from peer review.`))}</figcaption>
    </figure>

    <div class="audit-filter-bar">
      <div class="chip-bar" role="group" aria-label="${e(tr('筛选审计记录', 'Filter audits'))}">
        ${filterBtns.map(([k, lbl], idx) => `<button type="button" class="chip${idx === 0 ? ' active' : ''}" data-audit-filter="${e(k)}">${e(lbl)}</button>`).join('')}
      </div>
      <span class="quiet" data-audit-count>${items.length} / ${items.length}</span>
    </div>
    <div class="audit-grid">${cards}</div>
  </section>`;
}

export const KNOWN_FIGURES = new Set([
  'fig-prime-depth',
  'fig-genealogy-timeline',
  'fig-hull-absorption',
  'fig-rect-exponent',
  'fig-two-error-decay',
  'fig-softw-curve',
  'fig-four-families',
  'fig-fermat-signatures',
  'fig-audit-dashboard',
  ...Object.keys(LIVE_FIGURES),
]);

export function figureHTML(id, data) {
  switch (id) {
    case 'fig-prime-depth': return primeDepthHTML();
    case 'fig-genealogy-timeline': return figGenealogyTimeline();
    case 'fig-hull-absorption': return figHullAbsorption();
    case 'fig-rect-exponent': return figRectExponent();
    case 'fig-two-error-decay': return figTwoErrorDecay();
    case 'fig-softw-curve': return figSoftwCurve();
    case 'fig-four-families': return figFourFamilies();
    case 'fig-fermat-signatures': return figFermatSignatures();
    case 'fig-audit-dashboard': return figAuditDashboard(data);
    default: return LIVE_FIGURES[id]?.() ?? '';
  }
}

// The two-column experiment in the opening chapter uses the same kernel as the full lab.
function primeDepthHTML() {
  return `<figure class="math-fig depth-figure" data-depth>
    <label>diag(1, 2ᵐ) · m <input type="range" min="0" max="8" step="1" value="1"><output></output></label>
    <div class="depth-bars" aria-live="polite"></div>
    <figcaption>${tr('拨动指数，比较模 2 的秩和尺度 1 下的局部损失。两条刻度分别以 2 和 ln 2 为上限。','Move the exponent to compare rank modulo two and local loss at scale one. The two scales end at 2 and ln 2 respectively.')}</figcaption>
  </figure>`;
}

export function paintPrimeDepth(box, m) {
  const result = smithAdelic([1, 2 ** m], 1);
  const rank = result.perPrime[0]?.rankModP ?? result.rank;
  const loss = result.totalLoss;
  box.querySelector('output').textContent = m + ' → diag(1, ' + result.factors[1] + ')';
  const bar = (txt, n, bound, value) => `<div><span>${txt}</span><meter value="${n}" max="${bound}" aria-label="${txt}"></meter><b>${value}</b></div>`;
  box.querySelector('.depth-bars').innerHTML = bar(tr('模 2 的秩','Rank mod 2'), rank, result.rank, rank)
    + bar(tr('局部损失','Local loss'), loss, Math.log(result.rank), loss.toFixed(4));
}

export function sharedBitHTML() {
  const {meanWidth,wireSum} = meanWidth2D(FIGURE_TRIANGLE);
  const vertices = FIGURE_TRIANGLE.map(([x,y]) => [29+116*x,124-116*y]);
  function triangle(shared) {
    const labels = shared ? ['s','s','s'] : ['ki','ij','jk'];
    const color = shared ? 'var(--accent)' : 'var(--accent-2)';
    const cost = trim(shared ? meanWidth : wireSum);
    const name = shared ? tr('三人共享','Shared bit') : tr('三对独立','Pairwise bits');
    const pts = vertices.map(v=>v.join(',')).join(' ');
    return `<g transform="translate(${shared?0:183},0)" text-anchor="middle">
      <polygon points="${pts}" stroke="${color}" fill="${shared?'var(--accent-soft)':'none'}" stroke-width="2.2" stroke-dasharray="${shared?'4 4':'none'}"/>
      ${shared ? '<text x="87" y="93" font-size="22" fill="var(--accent)">s</text>' :
        '<g font-size="16" fill="var(--accent-2)"><text x="87" y="115">i</text><text x="133" y="72">j</text><text x="41" y="72">k</text></g>'}
      ${vertices.map(([x,y],i) => `<g><circle cx="${x}" cy="${y}" r="17" stroke="${color}" stroke-width="1.6" fill="var(--surface)"/><text x="${x}" y="${y+5}" font-size="16" fill="var(--text)">${labels[i]}</text></g>`).join('')}
      <text x="87" y="166" fill="var(--text)" font-size="14">${name}</text>
      <text x="87" y="191" font-size="21" font-weight="650" fill="${color}">${cost}</text>
    </g>`;
  }
  return `<a class="hero-bits" href="#/read/introduction" aria-label="${tr('比较两种标签的价格','Compare the two prices')}">
    <svg role="img" viewBox="0 0 357 202" aria-label="${tr('左侧共享一个 s，右侧每条边共享不同的 i、j、k','One common s on the left, separate i, j and k on the right')}">${triangle(true)}${triangle(false)}</svg>
  </a>`;
}
