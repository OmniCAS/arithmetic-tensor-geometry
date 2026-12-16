// Zero-backend interactive browser lab for Arithmetic Tensor Geometry.
// All numerics live in web/lab-core.js (tested against the same vectors as atglab/); this file is UI only.
import {escapeHTML as e} from './lib.js';
import {tr} from './i18n.js';
import {meanWidth2D, smithAdelic, twoLayer, abcStats, tripodRatio, parsePoints, parseIntegers} from './lab-core.js';

export const LAB_PRESETS = ['mean-width', 'adelic', 'spectral-height'];

export function labPageHTML(params) {
  const raw = params.get('preset');
  const mode = LAB_PRESETS.includes(raw) ? raw : 'mean-width';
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
            <label>${e(tr('共享标签维数 q（整数 ≥ 1）', 'Shared-label size q (integer ≥ 1)'))}<input name="qsize" type="number" min="1" step="1" value="2"></label>
          </div>
          <div id="lab-fields-adelic"${mode === 'adelic' ? '' : ' hidden'}>
            <label>${e(tr('Smith 因子（逗号分隔正整数）', 'Smith factors (comma-separated positive integers)'))}<input name="factors" type="text" value="1, 6, 36"></label>
            <label>${e(tr('尺度参数 λ > 0', 'Scale λ > 0'))}<input name="lam" type="number" step="any" min="0.01" value="1"></label>
          </div>
          <div id="lab-fields-height"${mode === 'spectral-height' ? '' : ' hidden'}>
            <label>${e(tr('素数 p（非分歧处）', 'Prime p (unramified place)'))}<input name="prime" type="number" min="2" step="1" value="5"></label>
            <label>${e(tr('重数 m', 'Multiplicity m'))}<input name="order" type="number" min="0" step="1" value="3"></label>
            <label>${e(tr('参数 T > 1（2 一般 / 3 全实）', 'Parameter T > 1 (2 general / 3 totally real)'))}<input name="paramT" type="number" step="any" min="1.01" value="2"></label>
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
  const fail = (zh, en) => { throw new Error(tr(zh, en)); };
  const run = () => {
    try {
      const fd = new FormData(form);
      const m = modeSel.value;
      if (m === 'mean-width') {
        let pts;
        try { pts = parsePoints(fd.get('points')); } catch { fail('每行请输入一个合法坐标 x,y（空行会被忽略）。', 'Enter one valid x,y point per line (blank lines are ignored).'); }
        const q = Number(fd.get('qsize'));
        if (!Number.isSafeInteger(q) || q < 1) fail('q 必须是 ≥ 1 的整数。', 'q must be an integer ≥ 1.');
        const {hull, perimeter, meanWidth, wireSum} = meanWidth2D(pts);
        const sharedPrice = meanWidth * Math.log2(q);
        const tripod = tripodRatio();
        const triangle = pts.length === 3 && hull.length === 3;
        out.innerHTML = `<p><strong>W(S) = ${meanWidth.toFixed(4)}</strong> (${e(tr('凸包顶点数', 'Hull vertices'))}: ${hull.length}, P = ${perimeter.toFixed(4)})</p>`
          + `<p>${e(tr('共享标签价格', 'Shared-label price'))} H(Δ_S(${q})) = W(S) · log₂ ${q} = <strong>${sharedPrice.toFixed(4)}</strong></p>`
          + `<p>${e(tr('全对导线总长', 'Pairwise wire sum'))} = ${wireSum.toFixed(4)}`
          + (triangle ? ` · ${e(tr('三角形周长 / W(S)', 'triangle perimeter / W(S)'))} = ${(wireSum / meanWidth).toFixed(4)} ${e(tr('（欧氏平直恒为 2）', '(always 2 on a Euclidean flat)'))}` : '') + `</p>`
          + `<p class="quiet">${e(tr('对照临界单位臂三脚架：若共享率为 8/3，则 6 / (8/3) = ', 'Compare the critical unit-arm tripod: if the shared rate is 8/3, then 6 / (8/3) = '))}${tripod.ratio.toFixed(4)}</p>`;
      } else if (m === 'adelic') {
        let factors;
        try { factors = parseIntegers(fd.get('factors')); } catch { fail('请输入十进制正整数 Smith 因子（上限 2^53 − 1）。', 'Enter positive decimal integer Smith factors (limit 2^53 − 1).'); }
        const lam = Number(fd.get('lam'));
        if (!factors.length || factors.some(v => v <= 0)) fail('请输入正整数 Smith 因子。', 'Enter positive integer Smith factors.');
        if (!Number.isFinite(lam) || lam <= 0) fail('尺度 λ 必须 > 0。', 'Scale λ must be > 0.');
        const res = smithAdelic(factors, lam);
        const rows = res.perPrime.map(r => `p = ${r.prime}: denom = ${r.denom.toFixed(4)}, rank mod ${r.prime} = ${r.rankModP}, loss = ${r.loss.toFixed(4)}`);
        out.innerHTML = `<p><strong>${e(tr('总损失', 'Total loss'))} ${res.totalLoss.toFixed(4)} ≤ ${res.archBound.toFixed(4)}</strong> ${res.holds ? '✓' : '✗'}</p>`
          + `<p>${e(tr('秩 q', 'Rank q'))} = ${res.rank}, ‖diag(d)‖_F = ${res.frobenius.toFixed(4)}, ${e(tr('余量', 'Margin'))} = ${res.margin.toFixed(4)}</p>`
          + `<pre style="overflow-x:auto"><code>${e(rows.join('\n') || tr('没有素数整除任何因子：各处损失为 0', 'No prime divides any factor: every local loss is 0'))}</code></pre>`;
      } else {
        const p = Number(fd.get('prime')), ord = Number(fd.get('order')), T = Number(fd.get('paramT'));
        if (!Number.isSafeInteger(p) || p < 2) fail('p 必须是素数。', 'p must be prime.');
        if (!Number.isSafeInteger(ord) || ord < 0) fail('m 必须为非负整数。', 'm must be a nonnegative integer.');
        if (!Number.isFinite(T) || T <= 1) fail('参数 T 必须 > 1。', 'Parameter T must be > 1.');
        let res;
        try { res = twoLayer(p, ord, T); } catch { fail('p 必须是素数。', 'p must be prime.'); }
        let abcLine = '';
        const abText = String(fd.get('ab') ?? '').trim();
        if (abText) {
          let pair;
          try { pair = parseIntegers(abText); } catch { pair = []; }
          if (pair.length !== 2 || pair.some(v => v < 1)) fail('abc 检验需要两个正整数 a, b（留空则跳过）。', 'The abc check needs two positive integers a, b (leave blank to skip).');
          let s;
          try { s = abcStats(pair[0], pair[1]); } catch { fail('a + b 超出浏览器整数范围（2^53 − 1）。', 'a + b exceeds the browser integer range (2^53 − 1).'); }
          abcLine = `<p class="quiet">abc (${s.a} + ${s.b} = ${s.c}, ${e(s.coprime ? tr('互素', 'coprime') : tr(`不互素，gcd = ${s.gcd}，质量无意义`, `not coprime, gcd = ${s.gcd}; quality is not meaningful`))}): rad = ${s.rad}, c/rad = ${s.cOverRad.toFixed(3)}, q = ${s.quality.toFixed(4)}</p>`;
        }
        out.innerHTML = `<p><strong>b_${e(String(T))}(c_v, d_v) = ${res.b.toFixed(4)}</strong> (${res.ratio.toFixed(4)} × ln ${p})</p>`
          + `<p>c_v = ${res.c.toFixed(4)}, d_v = ${res.d.toFixed(4)} ${ord === 1 ? e(tr('（单零点：d_v = 0）', '(simple zero: d_v = 0)')) : ''}</p>`
          + abcLine;
      }
    } catch (err) {
      out.innerHTML = `<p class="lab-error">${e(err.message)}</p>`;
    }
  };
  modeSel.addEventListener('change', () => { sync(); run(); });
  form.addEventListener('submit', ev => { ev.preventDefault(); run(); });
  sync(); run();
}
