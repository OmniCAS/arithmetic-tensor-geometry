// Zero-backend interactive visual lab for Arithmetic Tensor Geometry.
// All numerics live in web/lab-core.js (tested against atglab/ vectors); this file handles UI & live SVGs.
import {escapeHTML as e} from './lib.js';
import {tr} from './i18n.js';
import {
  meanWidth2D,
  smithAdelic,
  twoLayer,
  abcStats,
  tripodRatio,
  rectangularExponent,
  softW,
  parsePoints,
  parseIntegers,
} from './lab-core.js';

export const LAB_PRESETS = ['mean-width', 'adelic', 'spectral-height', 'rect-softw'];

const MEAN_PRESETS = [
  {id: 'tri', zh: '单位等边三角形', en: 'Unit Triangle', pts: '0,0\n1,0\n0.5,0.8660254', q: '2'},
  {id: 'tri-in', zh: '含内点（凸包吸收）', en: '+Interior (Absorption)', pts: '0,0\n1,0\n0.5,0.8660254\n0.5,0.2886751', q: '2'},
  {id: 'sq', zh: '单位正方形', en: 'Unit Square', pts: '0,0\n1,0\n1,1\n0,1', q: '2'},
  {id: 'pent', zh: '正五边形', en: 'Pentagon', pts: '0.5,0\n1.2,0.5\n0.93,1.32\n0.07,1.32\n-0.2,0.5', q: '4'},
  {id: 'line', zh: '共线退化', en: 'Collinear', pts: '0,0\n0.5,0.5\n1.5,1.5', q: '2'},
];

const ADELIC_PRESETS = [
  {id: 'ex1', zh: 'diag(1, 6, 36)', en: 'diag(1, 6, 36)', factors: '1, 6, 36', lam: '1'},
  {id: 'ex2', zh: 'diag(1, 12, 360)', en: 'diag(1, 12, 360)', factors: '1, 12, 360', lam: '1'},
  {id: 'pow2', zh: '2 的幂 (1,2,4,8,16)', en: 'Powers of 2', factors: '1, 2, 4, 8, 16', lam: '1'},
  {id: 'scalar', zh: '标量 (2026) 乘积公式', en: 'Scalar (2026)', factors: '2026', lam: '1'},
  {id: 'coprime', zh: '无素因子 (1, 1, 1)', en: 'Units (1, 1, 1)', factors: '1, 1, 1', lam: '2'},
];

const ABC_PRESETS = [
  {id: 'v1', zh: '1 + 2400 (q ≈ 1.46)', en: '1 + 2400 (q ≈ 1.46)', ab: '1, 2400', p: '5', m: '3', T: '2'},
  {id: 'rey', zh: 'Reyssat 2 + 6436341', en: 'Reyssat 2 + 6436341', ab: '2, 6436341', p: '5', m: '5', T: '2'},
  {id: 'v2', zh: '1 + 4374 (q ≈ 1.57)', en: '1 + 4374 (q ≈ 1.57)', ab: '1, 4374', p: '3', m: '3', T: '3'},
  {id: 'v3', zh: '3 + 125 (q ≈ 1.43)', en: '3 + 125 (q ≈ 1.43)', ab: '3, 125', p: '5', m: '1', T: '2'},
];

const RECT_PRESETS = [
  {id: 'alpha', zh: 't = 0.5 (α 临界)', en: 't = 0.5 (dual α)', t: '0.5', w: '0.5', vals: '0, 1, 2'},
  {id: 'sq', zh: 't = 1.0 (方阵 9/4)', en: 't = 1.0 (square 9/4)', t: '1.0', w: '1.0', vals: '0, 1, 2'},
  {id: 'wide', zh: 't = 1.5 (宽矩形)', en: 't = 1.5 (wide)', t: '1.5', w: '2.0', vals: '0, 1, 2'},
  {id: 'hard', zh: 'w = 0 (硬 max)', en: 'w = 0 (hard max)', t: '0.75', w: '0', vals: '0, 1, 2'},
];

export function labPageHTML(params) {
  const raw = params.get('preset');
  const mode = LAB_PRESETS.includes(raw) ? raw : 'mean-width';
  const tabs = [
    ['mean-width', tr('1. 凸包平均宽度画板', '1. Convex-Hull Canvas')],
    ['adelic', tr('2. Smith 降秩与四级界', '2. Smith Adelic Bounds')],
    ['spectral-height', tr('3. 两层探测 & abc 表盘', '3. Two-Layer & abc')],
    ['rect-softw', tr('4. 矩形指数 & soft_w', '4. Rect ω & soft_w')],
  ];

  return `<header class="chapter-head">
      <div class="crumbs"><a href="#/">${e(tr('首页', 'Home'))}</a> › ${e(tr('在线实验', 'Lab'))}</div>
      <h1>${e(tr('算术张量几何交互实验台', 'Arithmetic Tensor Geometry Visual Lab'))}</h1>
      <p class="chapter-lead">${e(tr('纯浏览器本地实时计算与 SVG 可视化：所有数值内核与 Python 包 atglab/ 共用 62 组测试向量，修改参数或直接拖动几何顶点即可即时复算。', 'Zero-backend local verifiers with live SVG plots: all numerics share 62 test vectors with Python atglab/. Adjust controls or drag geometric sites directly.'))}</p>
    </header>
    <div class="lab-tabs" role="tablist" aria-label="${e(tr('实验模块切换', 'Lab modules'))}">
      ${tabs.map(([k, lbl]) => `<button type="button" role="tab" class="lab-tab${mode === k ? ' active' : ''}" aria-selected="${mode === k ? 'true' : 'false'}" data-lab-tab="${e(k)}">${e(lbl)}</button>`).join('')}
    </div>
    <div class="lab-grid">
      <section class="lab-panel">
        <form id="atg-lab-form" novalidate>
          <label class="lab-select-wrap">${e(tr('当前实验模块', 'Experiment'))}
            <select id="lab-mode" name="mode">
              <option value="mean-width"${mode === 'mean-width' ? ' selected' : ''}>${e(tr('凸包平均宽度 W(S) 与导线对比', 'Convex-Hull Mean Width W(S) & Wires'))}</option>
              <option value="adelic"${mode === 'adelic' ? ' selected' : ''}>${e(tr('Smith 降秩阿代尔比较不等式', 'Smith Rank-Drop Adelic Comparison'))}</option>
              <option value="spectral-height"${mode === 'spectral-height' ? ' selected' : ''}>${e(tr('Fontaine 两层探测 & abc 质量', 'Fontaine Two-Layer Probe & abc Quality'))}</option>
              <option value="rect-softw"${mode === 'rect-softw' ? ' selected' : ''}>${e(tr('矩形矩阵乘法指数 ω(1,1,t) 与 soft_w 相变', 'Rectangular Exponent ω(1,1,t) & soft_w'))}</option>
            </select>
          </label>

          <div id="lab-fields-mean"${mode === 'mean-width' ? '' : ' hidden'}>
            <div class="preset-row">
              ${MEAN_PRESETS.map(p => `<button type="button" class="chip" data-preset-mean="${e(p.id)}">${e(tr(p.zh, p.en))}</button>`).join('')}
            </div>
            <label>${e(tr('平面点位（每行 x,y；也可在右侧画布点击加点或拖拽顶点）', '2D sites (one x,y per line; or click/drag on the canvas)'))}
              <textarea name="points" rows="4">0,0
1,0
0.5,0.8660254</textarea>
            </label>
            <label>${e(tr('共享标签维数 q（整数 ≥ 1）', 'Shared-label size q (integer ≥ 1)'))}<input name="qsize" type="number" min="1" step="1" value="2"></label>
          </div>

          <div id="lab-fields-adelic"${mode === 'adelic' ? '' : ' hidden'}>
            <div class="preset-row">
              ${ADELIC_PRESETS.map(p => `<button type="button" class="chip" data-preset-adelic="${e(p.id)}">${e(tr(p.zh, p.en))}</button>`).join('')}
            </div>
            <label>${e(tr('Smith 因子（逗号分隔正整数）', 'Smith factors (comma-separated positive integers)'))}<input name="factors" type="text" value="1, 6, 36"></label>
            <label>${e(tr('尺度参数 λ > 0', 'Scale λ > 0'))}
              <div class="slider-row">
                <input name="lam" type="number" step="any" min="0.01" value="1">
                <input type="range" data-sync-input="lam" min="0.1" max="5" step="0.05" value="1" aria-label="λ slider">
              </div>
            </label>
          </div>

          <div id="lab-fields-height"${mode === 'spectral-height' ? '' : ' hidden'}>
            <div class="preset-row">
              ${ABC_PRESETS.map(p => `<button type="button" class="chip" data-preset-abc="${e(p.id)}">${e(tr(p.zh, p.en))}</button>`).join('')}
            </div>
            <div class="field-row-3">
              <label>${e(tr('素数 p', 'Prime p'))}<input name="prime" type="number" min="2" step="1" value="5"></label>
              <label>${e(tr('重数 m', 'Order m'))}<input name="order" type="number" min="0" step="1" value="3"></label>
              <label>${e(tr('参数 T > 1', 'Param T > 1'))}<input name="paramT" type="number" step="any" min="1.01" value="2"></label>
            </div>
            <label>${e(tr('附加 abc 检验：a, b（计算 c = a + b，留空跳过）', 'Optional abc check: a, b (sets c = a + b, blank to skip)'))}<input name="ab" type="text" value="1, 2400"></label>
          </div>

          <div id="lab-fields-rect"${mode === 'rect-softw' ? '' : ' hidden'}>
            <div class="preset-row">
              ${RECT_PRESETS.map(p => `<button type="button" class="chip" data-preset-rect="${e(p.id)}">${e(tr(p.zh, p.en))}</button>`).join('')}
            </div>
            <label>${e(tr('矩形指数参数 t（N × N 乘 N × Nᵗ）', 'Rectangular parameter t (N × N times N × Nᵗ)'))}
              <div class="slider-row">
                <input name="rectT" type="number" step="any" min="0.05" value="1">
                <input type="range" data-sync-input="rectT" min="0.1" max="2.5" step="0.05" value="1" aria-label="t slider">
              </div>
            </label>
            <label>${e(tr('温度宽度 w ≥ 0（soft_w 聚合）', 'Temperature width w ≥ 0 (soft_w)'))}
              <div class="slider-row">
                <input name="softWVal" type="number" step="any" min="0" value="1">
                <input type="range" data-sync-input="softWVal" min="0" max="4" step="0.05" value="1" aria-label="w slider">
              </div>
            </label>
            <label>${e(tr('直和分量值（逗号分隔实数）', 'Direct-sum values (comma-separated numbers)'))}<input name="softList" type="text" value="0, 1, 2"></label>
          </div>

          <div class="actions"><button class="button primary" type="submit">${e(tr('运行核验 →', 'Run Check →'))}</button></div>
        </form>
      </section>
      <section class="lab-panel lab-result-panel">
        <div class="lab-res-head">
          <h3>${e(tr('实时可视化与边界核对', 'Live Visualization & Bound Check'))}</h3>
          <button type="button" class="text-button" data-copy-py hidden>${e(tr('复制 Python 复现命令', 'Copy Python cmd'))}</button>
        </div>
        <div id="atg-lab-viz" class="lab-viz-box"></div>
        <div id="atg-lab-output" class="lab-output-box" role="status" aria-live="polite"></div>
        <pre id="atg-lab-py" class="lab-py-cmd" hidden><code></code></pre>
      </section>
    </div>`;
}

// ---------------------------------------------------------------------------
// Live SVG renderers for the 4 lab modes
// ---------------------------------------------------------------------------

function meanWidthVizSVG(pts, res) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const minX = Math.min(-0.3, ...xs), maxX = Math.max(1.3, ...xs);
  const minY = Math.min(-0.3, ...ys), maxY = Math.max(1.2, ...ys);
  const span = Math.max(maxX - minX, maxY - minY, 1);
  const pad = span * 0.18;
  const loX = (minX + maxX) / 2 - span / 2 - pad, hiX = (minX + maxX) / 2 + span / 2 + pad;
  const loY = (minY + maxY) / 2 - span / 2 - pad, hiY = (minY + maxY) / 2 + span / 2 + pad;
  const W = 440, H = 250, ml = 28, mr = 20, mt = 18, mb = 26;
  const pw = W - ml - mr, ph = H - mt - mb;
  const sx = x => ml + ((x - loX) / (hiX - loX)) * pw;
  const sy = y => H - mb - ((y - loY) / (hiY - loY)) * ph;

  const wires = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      wires.push(`<line x1="${sx(pts[i][0]).toFixed(1)}" y1="${sy(pts[i][1]).toFixed(1)}" x2="${sx(pts[j][0]).toFixed(1)}" y2="${sy(pts[j][1]).toFixed(1)}" stroke="var(--edge)" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>`);
    }
  }
  const hullPoly = res.hull.length >= 3
    ? `<polygon points="${res.hull.map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ')}" class="tile-1"/>`
    : res.hull.length === 2
      ? `<line x1="${sx(res.hull[0][0]).toFixed(1)}" y1="${sy(res.hull[0][1]).toFixed(1)}" x2="${sx(res.hull[1][0]).toFixed(1)}" y2="${sy(res.hull[1][1]).toFixed(1)}" stroke="var(--accent)" stroke-width="3"/>`
      : '';
  const hullSet = new Set(res.hull.map(p => `${p[0]},${p[1]}`));
  const dots = pts.map((p, idx) => {
    const onHull = hullSet.has(`${p[0]},${p[1]}`);
    const cx = sx(p[0]).toFixed(1), cy = sy(p[1]).toFixed(1);
    return `<g class="lab-pt-handle" data-pt-idx="${idx}">
      <circle cx="${cx}" cy="${cy}" r="11" fill="transparent"/>
      <circle cx="${cx}" cy="${cy}" r="5.5" class="${onHull ? 'tile-3' : 'tile-2'}"/>
      <text x="${(Number(cx) + 8).toFixed(1)}" y="${(Number(cy) - 7).toFixed(1)}" class="dim-txt" font-size="10.5">P${idx + 1}</text>
    </g>`;
  }).join('');

  return `<div class="lab-canvas-wrap">
    <svg class="lab-canvas" data-canvas-bounds="${loX},${hiX},${loY},${hiY},${ml},${W - mr},${mt},${H - mb}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(tr('可交互 2D 凸包与导线画板', 'Interactive 2D convex hull canvas'))}">
      <rect x="${ml}" y="${mt}" width="${pw}" height="${ph}" rx="6" class="cell-head"/>
      ${sx(0) > ml && sx(0) < W - mr ? `<line x1="${sx(0).toFixed(1)}" y1="${mt}" x2="${sx(0).toFixed(1)}" y2="${H - mb}" stroke="var(--line)" stroke-width="1"/>` : ''}
      ${sy(0) > mt && sy(0) < H - mb ? `<line x1="${ml}" y1="${sy(0).toFixed(1)}" x2="${W - mr}" y2="${sy(0).toFixed(1)}" stroke="var(--line)" stroke-width="1"/>` : ''}
      ${wires.join('')}
      ${hullPoly}
      ${dots}
      <text x="${W / 2}" y="${H - 7}" text-anchor="middle" class="dim-txt" font-size="11">${e(tr('点击空白处加点 · 拖动圆点实时更新凸包（内点蓝色，顶点橙色）', 'Click empty space to add a site · drag vertices to update (blue = interior, orange = hull)'))}</text>
    </svg>
  </div>`;
}

function adelicVizSVG(res) {
  const rows = [
    ...res.perPrime.slice(0, 6).map(r => ({lbl: `p=${r.prime} (rk ${r.rankModP})`, val: r.loss, cls: 'tile-2'})),
    {lbl: tr('总损失 ∑ₚ', 'Total loss'), val: res.totalLoss, cls: 'tile-3'},
    {lbl: tr('Jensen 界', 'Jensen'), val: res.jensenBound, cls: 'tile-1'},
    {lbl: tr('锐化界 /√q', 'Sharp /√q'), val: Math.max(0, res.sharpArchBound), cls: 'tile-1'},
    {lbl: tr('阿基米德界', 'Arch bound'), val: res.archBound, cls: 'bit-on'},
  ];
  const maxVal = Math.max(0.5, ...rows.map(r => r.val)) * 1.12;
  const x0 = 112, barMax = 266, rowH = 26;
  const h = 34 + rows.length * rowH;
  return `<svg class="lab-svg" viewBox="0 0 440 ${h}" role="img" aria-label="${e(tr('Smith 阿代尔比较四级不等式图', 'Smith adelic 4-step bound chart'))}">
    <text x="220" y="18" text-anchor="middle" class="tile-lbl">${e(tr(`λ = ${res.lambda} · 逐素数损失与四级界链`, `λ = ${res.lambda} · Prime losses & 4-step ladder`))}</text>
    ${rows.map((r, i) => {
      const y = 28 + i * rowH;
      const w = Math.max(4, Math.round((r.val / maxVal) * barMax));
      const sep = i === Math.min(6, res.perPrime.length) ? `<line x1="12" y1="${y - 4}" x2="428" y2="${y - 4}" stroke="var(--line)" stroke-dasharray="3 3"/>` : '';
      return `${sep}<text x="${x0 - 8}" y="${y + 14}" text-anchor="end" class="dim-txt" font-size="11">${e(r.lbl)}</text>
        <rect x="${x0}" y="${y + 1}" width="${w}" height="17" rx="3" class="${r.cls}"/>
        <text x="${x0 + w + 6}" y="${y + 14}" class="tile-sub" font-size="11">${r.val.toFixed(4)}</text>`;
    }).join('')}
  </svg>`;
}

function spectralVizSVG(p, activeM, T, abc) {
  const maxM = Math.max(7, activeM + 1);
  const ms = Array.from({length: Math.min(9, maxM + 1)}, (_, i) => i);
  const pts = ms.map(m => ({m, ratio: twoLayer(p, m, T).ratio}));
  const maxV = Math.max(2, ...pts.map(x => x.ratio)) * 1.12;
  const baseY = 148, maxH = 104, x0 = 32, colW = (392 / pts.length);
  const bars = pts.map((pt, i) => {
    const cx = x0 + i * colW + colW / 2;
    const bh = Math.max(2, Math.round((pt.ratio / maxV) * maxH));
    const cls = pt.m === activeM ? 'tile-3' : pt.m <= 1 ? 'bit-off' : 'tile-1';
    return `<g>
      <rect x="${(cx - colW * 0.34).toFixed(1)}" y="${baseY - bh}" width="${(colW * 0.68).toFixed(1)}" height="${bh}" rx="3" class="${cls}"/>
      <text x="${cx.toFixed(1)}" y="${baseY - bh - 5}" text-anchor="middle" class="dim-txt" font-size="10">${pt.ratio.toFixed(2)}</text>
      <text x="${cx.toFixed(1)}" y="${baseY + 15}" text-anchor="middle" class="${pt.m === activeM ? 'tile-gcd' : 'dim-txt'}" font-size="11">m=${pt.m}</text>
    </g>`;
  }).join('');

  let gauge = '';
  if (abc) {
    const qVal = abc.quality;
    const frac = Math.max(0, Math.min(1, qVal / 1.8));
    const gx = 32, gw = 376, gy = 188;
    const x1 = gx + (1.0 / 1.8) * gw, xR = gx + (1.6299 / 1.8) * gw, xCur = gx + frac * gw;
    gauge = `<text x="${gx}" y="${gy - 7}" class="dim-txt" font-size="11">${e(tr(`abc 质量标尺 q = ln c / ln rad(abc) = ${qVal.toFixed(4)}`, `abc quality gauge q = ln c / ln rad(abc) = ${qVal.toFixed(4)}`))}</text>
      <rect x="${gx}" y="${gy}" width="${gw}" height="14" rx="7" class="cell-head"/>
      <rect x="${gx}" y="${gy}" width="${Math.max(4, Math.round(frac * gw))}" height="14" rx="7" class="${abc.coprime ? 'tile-3' : 'bit-off'}"/>
      <line x1="${x1.toFixed(1)}" y1="${gy - 3}" x2="${x1.toFixed(1)}" y2="${gy + 17}" stroke="var(--edge)" stroke-width="1.5"/>
      <line x1="${xR.toFixed(1)}" y1="${gy - 3}" x2="${xR.toFixed(1)}" y2="${gy + 17}" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="2 2"/>
      <circle cx="${xCur.toFixed(1)}" cy="${gy + 7}" r="5" class="tile-3"/>
      <text x="${x1.toFixed(1)}" y="${gy + 29}" text-anchor="middle" class="dim-txt" font-size="10">q = 1.0</text>
      <text x="${xR.toFixed(1)}" y="${gy + 29}" text-anchor="middle" class="dim-txt" font-size="10">Reyssat 1.63</text>`;
  }

  return `<svg class="lab-svg" viewBox="0 0 440 ${abc ? 226 : 174}" role="img" aria-label="${e(tr('两层局部贡献与 abc 质量图', 'Two-layer probe & abc quality chart'))}">
    <text x="220" y="18" text-anchor="middle" class="tile-lbl">p = ${p}, T = ${T} · bₜ / ln ${p} (${e(tr(`当前高亮 m = ${activeM}`, `active m = ${activeM}`))})</text>
    <line x1="22" y1="${baseY}" x2="420" y2="${baseY}" class="dim-line"/>
    ${bars}
    ${gauge}
  </svg>`;
}

function rectSoftwVizSVG(tVal, wVal, vals) {
  // Top chart: omega(1, 1, t) for t in [0.05, 2.5]
  const x0 = 44, x1 = 420;
  const y0 = 114, y1 = 28;
  const pxT = t => x0 + (Math.min(2.5, Math.max(0, t)) / 2.5) * (x1 - x0);
  const pyW = om => y0 - ((om - 1.9) / 1.8) * (y0 - y1);
  const rectPts = [];
  for (let i = 1; i <= 60; i++) {
    const t = (2.5 * i) / 60;
    rectPts.push(`${pxT(t).toFixed(1)},${pyW(rectangularExponent(1, 1, t)).toFixed(1)}`);
  }
  const curOm = rectangularExponent(1, 1, tVal);

  // Bottom chart: soft_w(vals, w) for w in [0, 4]
  const by0 = 254, by1 = 172;
  const maxS = Math.max(softW(vals, 4), softW(vals, wVal), 1);
  const minS = Math.min(...vals, softW(vals, 0)) - 0.3;
  const pxW = w => x0 + (Math.min(4, Math.max(0, w)) / 4) * (x1 - x0);
  const pyS = s => by0 - ((s - minS) / Math.max(0.5, maxS - minS)) * (by0 - by1);
  const softPts = [];
  for (let i = 0; i <= 60; i++) {
    const w = (4 * i) / 60;
    softPts.push(`${pxW(w).toFixed(1)},${pyS(softW(vals, w)).toFixed(1)}`);
  }
  const curSoft = softW(vals, wVal);

  return `<svg class="lab-svg" viewBox="0 0 440 274" role="img" aria-label="${e(tr('矩形指数与 soft_w 曲线图', 'Rectangular exponent and soft_w curves'))}">
    <text x="220" y="16" text-anchor="middle" class="tile-lbl">ω(1, 1, t) · ${e(tr(`当前 t = ${tVal.toFixed(2)} → ${curOm.toFixed(4)}`, `t = ${tVal.toFixed(2)} → ${curOm.toFixed(4)}`))}</text>
    <rect x="${x0}" y="${y1}" width="${(pxT(0.5) - x0).toFixed(1)}" height="${y0 - y1}" fill="var(--accent-soft)" opacity="0.45"/>
    <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" class="dim-line"/>
    <line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" class="dim-line"/>
    <polyline points="${rectPts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
    <circle cx="${pxT(tVal).toFixed(1)}" cy="${pyW(curOm).toFixed(1)}" r="5" class="tile-3"/>
    <text x="${pxT(0.5).toFixed(1)}" y="${y0 + 14}" text-anchor="middle" class="dim-txt" font-size="10">α=0.5</text>
    <text x="${pxT(1).toFixed(1)}" y="${y0 + 14}" text-anchor="middle" class="dim-txt" font-size="10">1.0</text>
    <text x="${pxT(2).toFixed(1)}" y="${y0 + 14}" text-anchor="middle" class="dim-txt" font-size="10">2.0</text>

    <line x1="20" y1="140" x2="420" y2="140" stroke="var(--line)" stroke-dasharray="3 3"/>
    <text x="220" y="160" text-anchor="middle" class="tile-lbl">soft_w(${e(vals.join(', '))}) · w = ${wVal.toFixed(2)} → ${curSoft.toFixed(4)}</text>
    <line x1="${x0}" y1="${by0}" x2="${x1}" y2="${by0}" class="dim-line"/>
    <line x1="${x0}" y1="${by1}" x2="${x0}" y2="${by0}" class="dim-line"/>
    <line x1="${x0}" y1="${pyS(softW(vals, 0)).toFixed(1)}" x2="${x1}" y2="${pyS(softW(vals, 0)).toFixed(1)}" stroke="var(--accent-2)" stroke-dasharray="3 3"/>
    <polyline points="${softPts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
    <circle cx="${pxW(wVal).toFixed(1)}" cy="${pyS(curSoft).toFixed(1)}" r="5" class="tile-3"/>
    <text x="${x0}" y="${by0 + 13}" text-anchor="middle" class="dim-txt" font-size="10">w=0</text>
    <text x="${pxW(2).toFixed(1)}" y="${by0 + 13}" text-anchor="middle" class="dim-txt" font-size="10">w=2</text>
    <text x="${pxW(4).toFixed(1)}" y="${by0 + 13}" text-anchor="middle" class="dim-txt" font-size="10">w=4</text>
  </svg>`;
}

export function bindLab(root) {
  const form = root.querySelector('#atg-lab-form');
  if (!form) return;
  const modeSel = form.querySelector('#lab-mode');
  const boxes = {
    'mean-width': form.querySelector('#lab-fields-mean'),
    'adelic': form.querySelector('#lab-fields-adelic'),
    'spectral-height': form.querySelector('#lab-fields-height'),
    'rect-softw': form.querySelector('#lab-fields-rect'),
  };
  const out = root.querySelector('#atg-lab-output');
  const viz = root.querySelector('#atg-lab-viz');
  const pyBox = root.querySelector('#atg-lab-py');
  const pyCode = pyBox?.querySelector?.('code');
  const pyCopyBtn = root.querySelector('[data-copy-py]');
  const tabs = [...(root.querySelectorAll?.('[data-lab-tab]') || [])];

  const sync = () => {
    for (const [k, el] of Object.entries(boxes)) if (el) el.hidden = modeSel.value !== k;
    for (const tab of tabs) {
      const on = tab.dataset.labTab === modeSel.value;
      tab.classList.toggle('active', on);
      tab.setAttribute('aria-selected', String(on));
    }
  };
  const setPy = cmd => {
    if (!pyBox || !pyCode) return;
    pyBox.hidden = !cmd;
    if (pyCopyBtn) pyCopyBtn.hidden = !cmd;
    pyCode.textContent = cmd || '';
  };
  const fail = (zh, en) => { throw new Error(tr(zh, en)); };

  // Bind interactive drag/click on the 2D convex-hull canvas
  const bindCanvas = pts => {
    const svg = viz?.querySelector?.('.lab-canvas');
    if (!svg || !svg.addEventListener) return;
    const ptsField = form.querySelector?.('[name="points"]');
    if (!ptsField) return;
    const [loX, hiX, loY, hiY, ml, mrX, mt, mbY] = svg.dataset.canvasBounds.split(',').map(Number);
    const toMath = ev => {
      const rect = svg.getBoundingClientRect();
      const vx = ((ev.clientX - rect.left) / rect.width) * 440;
      const vy = ((ev.clientY - rect.top) / rect.height) * 250;
      const x = loX + ((vx - ml) / (mrX - ml)) * (hiX - loX);
      const y = hiY - ((vy - mt) / (mbY - mt)) * (hiY - loY);
      return [Number(x.toFixed(3)), Number(y.toFixed(3))];
    };
    const writePts = list => {
      ptsField.value = list.map(p => `${p[0]},${p[1]}`).join('\n');
    };

    let dragIdx = -1;
    svg.addEventListener('pointerdown', ev => {
      const h = ev.target?.closest?.('[data-pt-idx]');
      if (h) {
        dragIdx = Number(h.dataset.ptIdx);
        svg.setPointerCapture?.(ev.pointerId);
        ev.preventDefault();
      } else {
        const next = [...pts, toMath(ev)];
        writePts(next);
        run();
      }
    });
    svg.addEventListener('pointermove', ev => {
      if (dragIdx < 0) return;
      const next = pts.map((p, i) => (i === dragIdx ? toMath(ev) : p));
      writePts(next);
      pts = next;
      run(true);
    });
    const endDrag = () => { if (dragIdx >= 0) { dragIdx = -1; run(); } };
    svg.addEventListener('pointerup', endDrag);
    svg.addEventListener('pointercancel', endDrag);
  };

  const run = (skipRebindCanvas = false) => {
    try {
      const fd = new FormData(form);
      const m = modeSel.value;
      if (m === 'mean-width') {
        let pts;
        try { pts = parsePoints(fd.get('points')); } catch { fail('每行请输入一个合法坐标 x,y（空行会被忽略）。', 'Enter one valid x,y point per line (blank lines are ignored).'); }
        const q = Number(fd.get('qsize'));
        if (!Number.isSafeInteger(q) || q < 1) fail('q 必须是 ≥ 1 的整数。', 'q must be an integer ≥ 1.');
        const res = meanWidth2D(pts);
        const {hull, perimeter, meanWidth, wireSum} = res;
        const sharedPrice = meanWidth * Math.log2(q);
        const tripod = tripodRatio();
        const triangle = pts.length === 3 && hull.length === 3;
        if (viz && !skipRebindCanvas) { viz.innerHTML = meanWidthVizSVG(pts, res); bindCanvas(pts); }
        else if (viz) { viz.innerHTML = meanWidthVizSVG(pts, res); }
        out.innerHTML = `<p><strong>W(S) = ${meanWidth.toFixed(4)}</strong> (${e(tr('凸包顶点数', 'Hull vertices'))}: ${hull.length}, P = ${perimeter.toFixed(4)})</p>`
          + `<p>${e(tr('共享标签价格', 'Shared-label price'))} H(Δ_S(${q})) = W(S) · log₂ ${q} = <strong>${sharedPrice.toFixed(4)}</strong></p>`
          + `<p>${e(tr('全对导线总长', 'Pairwise wire sum'))} = ${wireSum.toFixed(4)}`
          + (triangle ? ` · ${e(tr('三角形周长 / W(S)', 'triangle perimeter / W(S)'))} = ${(wireSum / meanWidth).toFixed(4)} ${e(tr('（欧氏平直恒为 2）', '(always 2 on a Euclidean flat)'))}` : '') + `</p>`
          + `<p class="quiet">${e(tr('对照临界单位臂三脚架：若共享率为 8/3，则 6 / (8/3) = ', 'Compare the critical unit-arm tripod: if the shared rate is 8/3, then 6 / (8/3) = '))}${tripod.ratio.toFixed(4)}</p>`;
        const ptsPy = `[${pts.map(p => `(${p[0]}, ${p[1]})`).join(', ')}]`;
        setPy(`python3 -c "from atglab import mean_width_2d, hull_perimeter; pts = ${ptsPy}; print('W(S)=', round(mean_width_2d(pts), 6), 'P=', round(hull_perimeter(pts), 6))"`);
      } else if (m === 'adelic') {
        let factors;
        try { factors = parseIntegers(fd.get('factors')); } catch { fail('请输入十进制正整数 Smith 因子（上限 2^53 − 1）。', 'Enter positive decimal integer Smith factors (limit 2^53 − 1).'); }
        const lam = Number(fd.get('lam'));
        if (!factors.length || factors.some(v => v <= 0)) fail('请输入正整数 Smith 因子。', 'Enter positive integer Smith factors.');
        if (!Number.isFinite(lam) || lam <= 0) fail('尺度 λ 必须 > 0。', 'Scale λ must be > 0.');
        const res = smithAdelic(factors, lam);
        if (viz) viz.innerHTML = adelicVizSVG(res);
        const rows = res.perPrime.map(r => `p = ${r.prime}: denom = ${r.denom.toFixed(4)}, rank mod ${r.prime} = ${r.rankModP}, loss = ${r.loss.toFixed(4)}`);
        out.innerHTML = `<p><strong>${e(tr('总损失', 'Total loss'))} ${res.totalLoss.toFixed(4)} ≤ ${res.archBound.toFixed(4)}</strong> ${res.holds ? '✓' : '✗'}</p>`
          + `<p>${e(tr('四级链', '4-step chain'))}: ${res.totalLoss.toFixed(4)} ≤ ${res.jensenBound.toFixed(4)} (Jensen) ≤ ${res.sharpArchBound.toFixed(4)} (‖T‖/√q) ≤ ${res.archBound.toFixed(4)}</p>`
          + `<p>${e(tr('秩 q', 'Rank q'))} = ${res.rank}, ‖diag(d)‖_F = ${res.frobenius.toFixed(4)}, ${e(tr('余量', 'Margin'))} = ${res.margin.toFixed(4)}</p>`
          + `<pre style="overflow-x:auto"><code>${e(rows.join('\n') || tr('没有素数整除任何因子：各处损失为 0', 'No prime divides any factor: every local loss is 0'))}</code></pre>`;
        setPy(`python3 -c "from atglab import smith_adelic_comparison; print(smith_adelic_comparison([${factors.join(', ')}], lam=${lam}))"`);
      } else if (m === 'spectral-height') {
        const p = Number(fd.get('prime')), ord = Number(fd.get('order')), T = Number(fd.get('paramT'));
        if (!Number.isSafeInteger(p) || p < 2) fail('p 必须是素数。', 'p must be prime.');
        if (!Number.isSafeInteger(ord) || ord < 0) fail('m 必须为非负整数。', 'm must be a nonnegative integer.');
        if (!Number.isFinite(T) || T <= 1) fail('参数 T 必须 > 1。', 'Parameter T must be > 1.');
        let res;
        try { res = twoLayer(p, ord, T); } catch { fail('p 必须是素数。', 'p must be prime.'); }
        let abcLine = '', abcObj = null;
        const abText = String(fd.get('ab') ?? '').trim();
        if (abText) {
          let pair;
          try { pair = parseIntegers(abText); } catch { pair = []; }
          if (pair.length !== 2 || pair.some(v => v < 1)) fail('abc 检验需要两个正整数 a, b（留空则跳过）。', 'The abc check needs two positive integers a, b (leave blank to skip).');
          try { abcObj = abcStats(pair[0], pair[1]); } catch { fail('a + b 超出浏览器整数范围（2^53 − 1）。', 'a + b exceeds the browser integer range (2^53 − 1).'); }
          abcLine = `<p class="quiet">abc (${abcObj.a} + ${abcObj.b} = ${abcObj.c}, ${e(abcObj.coprime ? tr('互素', 'coprime') : tr(`不互素，gcd = ${abcObj.gcd}，质量无意义`, `not coprime, gcd = ${abcObj.gcd}; quality is not meaningful`))}): rad = ${abcObj.rad}, c/rad = ${abcObj.cOverRad.toFixed(3)}, q = ${abcObj.quality.toFixed(4)}</p>`;
        }
        if (viz) viz.innerHTML = spectralVizSVG(p, ord, T, abcObj);
        out.innerHTML = `<p><strong>b_${e(String(T))}(c_v, d_v) = ${res.b.toFixed(4)}</strong> (${res.ratio.toFixed(4)} × ln ${p})</p>`
          + `<p>c_v = ${res.c.toFixed(4)}, d_v = ${res.d.toFixed(4)} ${ord === 1 ? e(tr('（单零点：d_v = 0）', '(simple zero: d_v = 0)')) : ''}</p>`
          + abcLine;
        setPy(`python3 -c "from atglab import unramified_two_layers, b_T; r = unramified_two_layers(${p}, ${ord}); print(r, 'b_T=', b_T(r['c_v'], r['d_v'], T=${T}))"`);
      } else {
        const tVal = Number(fd.get('rectT'));
        const wVal = Number(fd.get('softWVal'));
        const rawList = String(fd.get('softList') ?? '').split(/[\s,]+/).filter(Boolean).map(Number);
        if (!Number.isFinite(tVal) || tVal <= 0) fail('矩形指数参数 t 必须 > 0。', 'Parameter t must be > 0.');
        if (!Number.isFinite(wVal) || wVal < 0) fail('温度 w 必须 ≥ 0。', 'Temperature w must be ≥ 0.');
        if (!rawList.length || rawList.some(v => !Number.isFinite(v))) fail('请输入逗号分隔的实数列表。', 'Enter a comma-separated list of real numbers.');
        const om = rectangularExponent(1, 1, tVal);
        const sw = softW(rawList, wVal);
        const hardMax = softW(rawList, 0);
        if (viz) viz.innerHTML = rectSoftwVizSVG(tVal, wVal, rawList);
        out.innerHTML = `<p><strong>ω(F; 1, 1, ${tVal.toFixed(3)}) = ${om.toFixed(4)}</strong> ${tVal <= 0.5 ? e(tr('（落在对偶平直区 t ≤ α = 1/2，恒等于 2）', '(inside dual plateau t ≤ α = 1/2, equals 2)')) : ''}</p>`
          + `<p><strong>soft_${wVal.toFixed(2)}(${e(rawList.join(', '))}) = ${sw.toFixed(4)}</strong> · ${e(tr('相对硬最大值增量', 'Excess over max'))} = +${(sw - hardMax).toFixed(4)} (≤ w ln ${rawList.length} = ${(wVal * Math.log(rawList.length)).toFixed(4)})</p>`;
        setPy(`python3 -c "from atglab import rectangular_exponent, soft_w; print('omega=', rectangular_exponent(1, 1, ${tVal}), 'soft_w=', soft_w([${rawList.join(', ')}], ${wVal}))"`);
      }
    } catch (err) {
      if (viz) viz.innerHTML = '';
      setPy('');
      out.innerHTML = `<p class="lab-error">${e(err.message)}</p>`;
    }
  };

  // Tab bar sync
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      modeSel.value = tab.dataset.labTab;
      sync();
      run();
    });
  }

  // Range slider <-> number input two-way sync
  for (const rng of (form.querySelectorAll?.('[data-sync-input]') || [])) {
    const target = form.querySelector?.(`[name="${rng.dataset.syncInput}"]`);
    if (!target) continue;
    rng.addEventListener('input', () => { target.value = rng.value; run(); });
    target.addEventListener('input', () => {
      const v = Number(target.value);
      if (Number.isFinite(v)) rng.value = String(Math.min(Number(rng.max), Math.max(Number(rng.min), v)));
      run();
    });
  }

  // One-click presets
  const setVal = (name, val) => {
    const el = form.querySelector?.(`[name="${name}"]`);
    if (el) el.value = val;
    const rng = form.querySelector?.(`[data-sync-input="${name}"]`);
    if (rng) rng.value = val;
  };
  for (const btn of (form.querySelectorAll?.('[data-preset-mean]') || [])) {
    btn.addEventListener('click', () => {
      const p = MEAN_PRESETS.find(x => x.id === btn.dataset.presetMean);
      if (p) { setVal('points', p.pts); setVal('qsize', p.q); run(); }
    });
  }
  for (const btn of (form.querySelectorAll?.('[data-preset-adelic]') || [])) {
    btn.addEventListener('click', () => {
      const p = ADELIC_PRESETS.find(x => x.id === btn.dataset.presetAdelic);
      if (p) { setVal('factors', p.factors); setVal('lam', p.lam); run(); }
    });
  }
  for (const btn of (form.querySelectorAll?.('[data-preset-abc]') || [])) {
    btn.addEventListener('click', () => {
      const p = ABC_PRESETS.find(x => x.id === btn.dataset.presetAbc);
      if (p) { setVal('ab', p.ab); setVal('prime', p.p); setVal('order', p.m); setVal('paramT', p.T); run(); }
    });
  }
  for (const btn of (form.querySelectorAll?.('[data-preset-rect]') || [])) {
    btn.addEventListener('click', () => {
      const p = RECT_PRESETS.find(x => x.id === btn.dataset.presetRect);
      if (p) { setVal('rectT', p.t); setVal('softWVal', p.w); setVal('softList', p.vals); run(); }
    });
  }

  pyCopyBtn?.addEventListener?.('click', async () => {
    try {
      await navigator.clipboard.writeText(pyCode?.textContent || '');
      pyCopyBtn.textContent = tr('已复制 ✓', 'Copied ✓');
      setTimeout(() => { pyCopyBtn.textContent = tr('复制 Python 复现命令', 'Copy Python cmd'); }, 1200);
    } catch {}
  });

  modeSel.addEventListener('change', () => { sync(); run(); });
  form.addEventListener('submit', ev => { ev.preventDefault(); run(); });
  sync();
  run();
}
