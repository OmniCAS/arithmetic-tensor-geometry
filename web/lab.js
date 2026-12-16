// Zero-backend interactive browser lab for Arithmetic Tensor Geometry.
// Mirrors deterministic calculations in atglab/{mean_width,adelic,spectral_height}.py.
import {escapeHTML as e} from './lib.js';
import {isEn, tr} from './i18n.js';

function cross(o, a, b) {
  return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}

function dist(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function convexHull2D(points) {
  const pts = [...points].sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const uniq = [];
  for (const p of pts) {
    if (!uniq.length || uniq[uniq.length - 1][0] !== p[0] || uniq[uniq.length - 1][1] !== p[1]) uniq.push(p);
  }
  if (uniq.length <= 1) return uniq;
  const lower = [];
  for (const p of uniq) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = uniq.length - 1; i >= 0; i--) {
    const p = uniq[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

function computeMeanWidth(points) {
  const hull = convexHull2D(points);
  let perim = 0;
  if (hull.length === 2) perim = 2 * dist(hull[0], hull[1]);
  else if (hull.length >= 3) {
    for (let i = 0; i < hull.length; i++) perim += dist(hull[i], hull[(i + 1) % hull.length]);
  }
  let wireSum = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) wireSum += dist(points[i], points[j]);
  }
  return {hull, perimeter: perim, meanWidth: perim / 2, wireSum};
}

function factorizeInt(n) {
  let m = Math.abs(Math.trunc(n));
  const map = new Map();
  let d = 2;
  while (d * d <= m) {
    while (m % d === 0) {
      map.set(d, (map.get(d) || 0) + 1);
      m = Math.trunc(m / d);
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (m > 1) map.set(m, (map.get(m) || 0) + 1);
  return map;
}

function padicAbs(n, p) {
  let m = Math.abs(Math.trunc(n)), v = 0;
  while (m % p === 0) { m = Math.trunc(m / p); v++; }
  return Math.pow(p, -v);
}

function computeSmithAdelic(factors, lam) {
  const q = factors.length;
  const primeSet = new Set();
  for (const d of factors) for (const p of factorizeInt(d).keys()) primeSet.add(p);
  const primes = [...primeSet].sort((a, b) => a - b);
  let totalLoss = 0;
  const rows = [];
  for (const p of primes) {
    let denom = 0, rk = 0;
    for (const d of factors) {
      denom += Math.pow(padicAbs(d, p), lam);
      if (d % p !== 0) rk++;
    }
    const loss = Math.log(q / denom);
    totalLoss += loss;
    rows.push(`p = ${p}: denom = ${denom.toFixed(4)}, rank mod ${p} = ${rk}, loss = ${loss.toFixed(4)}`);
  }
  const frob = Math.sqrt(factors.reduce((acc, d) => acc + d * d, 0));
  const arch = lam * Math.log(frob);
  return {q, frob, totalLoss, arch, margin: arch - totalLoss, rows};
}

function computeTwoLayer(p, m, T) {
  const lp = Math.log(p);
  const c = m * lp;
  const d = m === 0 ? 0 : (m % p !== 0 ? (m - 1) * lp : m * lp);
  const gap = Math.max(0, Math.sqrt(T * Math.max(0, d)) - Math.sqrt(Math.max(0, 2 * c - d)));
  const bVal = d - (gap * gap) / (T - 1);
  return {c, d, bVal, ratio: bVal / lp};
}

function gcdNum(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = x % y; x = y; y = t; }
  return x;
}

export function labPageHTML(params) {
  const raw = params.get('preset');
  const mode = ['mean-width', 'adelic', 'spectral-height'].includes(raw) ? raw : 'mean-width';
  return `<header class="chapter-head">
      <div class="crumbs"><a href="#/">${e(tr('首页', 'Home'))}</a> › ${e(tr('在线实验', 'Lab'))}</div>
      <h1>${e(tr('算术张量几何交互实验台', 'Arithmetic Tensor Geometry Lab'))}</h1>
      <p class="chapter-lead">${e(tr('纯浏览器本地复算：2D 凸包平均宽度、Smith 降秩阿代尔比较、Fontaine 两层局部探测与 abc 质量。', 'Zero-backend local verifiers for 2D convex-hull mean width, Smith adelic rank-drop bounds, Fontaine two-layer probes, and abc quality.'))}</p>
    </header>
    <div class="lab-grid">
      <section class="lab-panel">
        <form id="atg-lab-form" novalidate>
          <label>${e(tr('选择实验模块', 'Experiment'))}
            <select id="lab-mode" name="mode">
              <option value="mean-width"${mode === 'mean-width' ? ' selected' : ''}>${e(tr('凸包平均宽度 W(S) 与导线对比', 'Convex-Hull Mean Width W(S) & Wires'))}</option>
              <option value="adelic"${mode === 'adelic' ? ' selected' : ''}>${e(tr('Smith 降秩阿代尔比较不等式', 'Smith Rank-Drop Adelic Comparison'))}</option>
              <option value="spectral-height"${mode === 'spectral-height' ? ' selected' : ''}>${e(tr('Fontaine 两层探测 & abc 质量', 'Fontaine Two-Layer Probe & abc Quality'))}</option>
            </select>
          </label>
          <div id="lab-fields-mean"${mode === 'mean-width' ? '' : ' hidden'}>
            <label>${e(tr('平面点位（每行 x,y）', '2D sites (one x,y per line)'))}
              <textarea name="points" rows="4">0,0
1,0
0.5,0.8660254</textarea>
            </label>
            <label>${e(tr('共享标签维数 q', 'Shared-label size q'))}<input name="qsize" type="number" min="2" value="2"></label>
          </div>
          <div id="lab-fields-adelic"${mode === 'adelic' ? '' : ' hidden'}>
            <label>${e(tr('Smith 因子（逗号分隔正整数）', 'Smith factors (comma-separated positive integers)'))}<input name="factors" type="text" value="1, 6, 36"></label>
            <label>${e(tr('尺度参数 λ > 0', 'Scale λ > 0'))}<input name="lam" type="number" step="any" min="0.01" value="1"></label>
          </div>
          <div id="lab-fields-height"${mode === 'spectral-height' ? '' : ' hidden'}>
            <label>${e(tr('奇素数 p', 'Prime p'))}<input name="prime" type="number" min="2" value="5"></label>
            <label>${e(tr('重数 m', 'Multiplicity m'))}<input name="order" type="number" min="0" value="3"></label>
            <label>${e(tr('参数 T（2 一般 / 3 全实）', 'Parameter T (2 general / 3 totally real)'))}<input name="paramT" type="number" step="0.5" min="1.5" value="2"></label>
            <label>${e(tr('附加 abc 检验：a, b（计算 c = a + b）', 'Optional abc check: a, b (sets c = a + b)'))}<input name="ab" type="text" value="1, 2400"></label>
          </div>
          <div class="actions"><button class="button primary" type="submit">${e(tr('运行核验 →', 'Run Check →'))}</button></div>
        </form>
      </section>
      <section class="lab-panel">
        <h3>${e(tr('计算结果与边界核对', 'Computed Output & Bound Check'))}</h3>
        <div id="atg-lab-output" class="lab-output-box" role="status" aria-live="polite"></div>
      </section>
    </div>`;
}

export function bindLab(root) {
  const form = root.querySelector('#atg-lab-form');
  if (!form) return;
  const modeSel = form.querySelector('#lab-mode');
  const boxes = {
    'mean-width': form.querySelector('#lab-fields-mean'),
    'adelic': form.querySelector('#lab-fields-adelic'),
    'spectral-height': form.querySelector('#lab-fields-height'),
  };
  const out = root.querySelector('#atg-lab-output');

  const sync = () => {
    for (const [k, el] of Object.entries(boxes)) if (el) el.hidden = modeSel.value !== k;
  };
  const run = () => {
    try {
      const fd = new FormData(form);
      const m = modeSel.value;
      if (m === 'mean-width') {
        const pts = String(fd.get('points')).trim().split(/\n+/).map(line => {
          const [x, y] = line.split(/[\s,]+/).filter(Boolean).map(Number);
          if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error(tr('每行请输入合法坐标 x,y。', 'Enter valid x,y coordinates per line.'));
          return [x, y];
        });
        const q = Number(fd.get('qsize'));
        if (!Number.isFinite(q) || q < 1) throw new Error(tr('q 必须 ≥ 1。', 'q must be ≥ 1.'));
        const {hull, perimeter, meanWidth, wireSum} = computeMeanWidth(pts);
        const sharedPrice = meanWidth * Math.log2(q);
        const ratio = meanWidth > 0 ? wireSum / meanWidth : 0;
        out.innerHTML = `<p><strong>W(S) = ${meanWidth.toFixed(4)}</strong> (${e(tr('凸包顶点数', 'Hull vertices'))}: ${hull.length}, P = ${perimeter.toFixed(4)})</p>`
          + `<p>${e(tr('共享标签价格', 'Shared-label price'))} H(Δ_S(${q})) = <strong>${sharedPrice.toFixed(4)}</strong></p>`
          + `<p>${e(tr('全对导线总长', 'Pairwise wire sum'))} = ${wireSum.toFixed(4)} · ${e(tr('欧氏比值', 'Euclidean ratio'))} = ${ratio.toFixed(4)}</p>`
          + `<p class="quiet">${e(tr('对照 CAT(0) 单位臂三脚架：6 / (8/3) = 9/4 = 2.2500', 'Compare CAT(0) unit-arm tripod: 6 / (8/3) = 9/4 = 2.2500'))}</p>`;
      } else if (m === 'adelic') {
        const factors = String(fd.get('factors')).split(/[\s,]+/).filter(Boolean).map(Number);
        const lam = Number(fd.get('lam'));
        if (!factors.length || factors.some(v => !Number.isInteger(v) || v <= 0)) throw new Error(tr('请输入正整数 Smith 因子。', 'Enter positive integer Smith factors.'));
        if (!Number.isFinite(lam) || lam <= 0) throw new Error(tr('尺度 λ 必须 > 0。', 'Scale λ must be > 0.'));
        const res = computeSmithAdelic(factors, lam);
        const ok = res.totalLoss <= res.arch + 1e-12;
        out.innerHTML = `<p><strong>${e(tr('总损失', 'Total loss'))} ${res.totalLoss.toFixed(4)} ≤ ${res.arch.toFixed(4)}</strong> ${ok ? '✓' : '✗'}</p>`
          + `<p>${e(tr('秩 q', 'Rank q'))} = ${res.q}, ‖T‖_F = ${res.frob.toFixed(4)}, ${e(tr('安全余量', 'Margin'))} = ${res.margin.toFixed(4)}</p>`
          + `<pre style="overflow-x:auto"><code>${e(res.rows.join('\n') || tr('所有素数处无降秩（全为单位）', 'No rank drop at any prime'))}</code></pre>`;
      } else {
        const p = Number(fd.get('prime')), ord = Number(fd.get('order')), T = Number(fd.get('paramT'));
        if (!Number.isInteger(p) || p < 2 || factorizeInt(p).size !== 1 || [...factorizeInt(p).values()][0] !== 1) throw new Error(tr('p 必须是素数。', 'p must be prime.'));
        if (!Number.isInteger(ord) || ord < 0) throw new Error(tr('m 必须为非负整数。', 'm must be a nonnegative integer.'));
        if (!Number.isFinite(T) || T <= 1) throw new Error(tr('参数 T 必须 > 1。', 'Parameter T must be > 1.'));
        const res = computeTwoLayer(p, ord, T);
        const [a, b] = String(fd.get('ab')).split(/[\s,]+/).filter(Boolean).map(Number);
        let abcLine = '';
        if (Number.isInteger(a) && Number.isInteger(b) && a > 0 && b > 0) {
          const c = a + b;
          const coprime = gcdNum(a, b) === 1;
          const rad = [...factorizeInt(a * b * c).keys()].reduce((acc, pr) => acc * pr, 1);
          const qual = Math.log(c) / Math.log(rad);
          abcLine = `<p class="quiet">abc (${a} + ${b} = ${c}, ${e(coprime ? tr('互素', 'coprime') : tr('非互素', 'not coprime'))}): rad = ${rad}, c/rad = ${(c / rad).toFixed(3)}, q = ${qual.toFixed(4)}</p>`;
        }
        out.innerHTML = `<p><strong>b_${T}(c_v, d_v) = ${res.bVal.toFixed(4)}</strong> (${res.ratio.toFixed(4)} × ln ${p})</p>`
          + `<p>c_v = ${res.c.toFixed(4)}, d_v = ${res.d.toFixed(4)} ${ord === 1 ? e(tr('（简单零点归零 ✓）', '(simple zero suppressed ✓)')) : ''}</p>`
          + abcLine;
      }
    } catch (err) {
      out.innerHTML = `<p>${e(err.message)}</p>`;
    }
  };
  modeSel.addEventListener('change', () => { sync(); run(); });
  form.addEventListener('submit', ev => { ev.preventDefault(); run(); });
  sync(); run();
}
