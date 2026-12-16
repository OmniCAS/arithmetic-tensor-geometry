// Pure numerical core shared by the browser lab (web/lab.js) and the SVG diagrams (web/diagrams.js).
// No DOM access. Every function mirrors atglab/{mean_width,adelic,spectral_height}.py and is checked against
// the same vectors (tests/fixtures/atg_vectors.json) by scripts/lab-core.test.mjs and tests/test_vectors.py.

const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Andrew's monotone chain; returns hull vertices counter-clockwise (duplicates and collinear points removed). */
export function convexHull2D(points) {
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

/** Planar normalized mean width W(S) = perimeter(conv S) / 2 (a segment counts twice, a point is 0). */
export function meanWidth2D(points) {
  const hull = convexHull2D(points);
  let perimeter = 0;
  if (hull.length === 2) perimeter = 2 * dist(hull[0], hull[1]);
  else if (hull.length >= 3) {
    for (let i = 0; i < hull.length; i++) perimeter += dist(hull[i], hull[(i + 1) % hull.length]);
  }
  let wireSum = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) wireSum += dist(points[i], points[j]);
  }
  return {hull, perimeter, meanWidth: perimeter / 2, wireSum};
}

/** soft_w(a_1..a_m) = w ln sum_j exp(a_j / w) for w > 0, and max_j a_j for w = 0 (-Infinity entries are ignored). */
export function softW(values, w) {
  if (!(w >= 0)) throw new RangeError('Temperature width w must be nonnegative.');
  const vals = values.map(Number);
  if (vals.some(Number.isNaN)) throw new RangeError('soft_w values must be numbers.');
  const finite = vals.filter(v => v !== -Infinity);
  if (!finite.length) return -Infinity;
  const m = Math.max(...finite);
  if (w === 0 || m === Infinity) return m;
  return m + w * Math.log(finite.reduce((acc, v) => acc + Math.exp((v - m) / w), 0));
}

/** Monotonicity perimeter * log n <= D * log r forces D >= perimeter / omega for every admissible price. */
export const minSharedLabelRate = (perimeter, omega) => perimeter / omega;

/**
 * Tripod with three arms of length armLength. Prices are homogeneous of degree one, so the shared-label rate
 * scales with the arms and the ratio perimeter / rate does not depend on armLength.
 */
export function tripodRatio(armLength = 1, unitSharedLabelRate = 8 / 3) {
  if (!(armLength > 0) || !(unitSharedLabelRate > 0)) throw new RangeError('Arm length and unit rate must be positive.');
  const pairwiseDistance = 2 * armLength;
  const perimeter = 3 * pairwiseDistance;
  const sharedLabelRate = unitSharedLabelRate * armLength;
  return {armLength, pairwiseDistance, perimeter, sharedLabelRate, ratio: perimeter / sharedLabelRate, euclideanRatio: 2};
}

/**
 * Rectangular matrix multiplication exponent omega(F; a, b, c) from openai/math lean/docs/379.md:
 * sort positive weights as x >= y >= z > 0, then x + y + [max(0, (x + y)z - xy)]^2 / (4xyz).
 */
export function rectangularExponent(a, b, c) {
  const vals = [Number(a), Number(b), Number(c)];
  if (vals.some(v => !Number.isFinite(v) || v <= 0)) throw new RangeError('Weights a, b, c must be finite positive numbers.');
  const [x, y, z] = vals.sort((u, v) => v - u);
  const excess = Math.max(0, (x + y) * z - x * y);
  return x + y + (excess * excess) / (4 * x * y * z);
}

/**
 * Quantitative two-error stability bound from 'Arithmetic tensor geometry' Eq. (1) & Cor. 1:
 * returns alpha, beta, perCopyLossBound, totalLossBound when alpha + beta < 1.
 */
export function twoErrorBound(diamS, deltaS, log2DY, relLNorm, b, q, copies = 1) {
  if (!Number.isSafeInteger(b) || b < 0) throw new RangeError('b must be a nonnegative integer.');
  if (!Number.isSafeInteger(q) || q < 1) throw new RangeError('q must be a positive integer.');
  if (!Number.isSafeInteger(copies) || copies < 1) throw new RangeError('copies n must be a positive integer.');
  const nums = [Number(diamS), Number(deltaS), Number(log2DY), Number(relLNorm)];
  if (nums.some(v => !Number.isFinite(v) || v < 0)) throw new RangeError('Geometric and norm parameters must be finite and nonnegative.');
  const [ds, dl, ld, rl] = nums;
  const alpha = Math.log2(1 + 3 * rl);
  const beta = b / (b + q);
  if (alpha + beta >= 1) throw new RangeError('Two-error stability requires alpha + beta < 1.');
  const perCopyLossBound = ((alpha + beta) * ds * ld + (dl * Math.log2(3)) / copies) / (1 - alpha - beta);
  return {alpha, beta, copies, perCopyLossBound, totalLossBound: perCopyLossBound * copies};
}

/** Trial-division factorization of a positive safe integer; returns Map(prime -> exponent). */
export function factorize(n) {
  if (!Number.isSafeInteger(n) || n < 1) throw new RangeError('Expected an integer between 1 and 2^53 - 1.');
  let m = n;
  const map = new Map();
  for (let d = 2; d * d <= m; d = d === 2 ? 3 : d + 2) {
    while (m % d === 0) {
      map.set(d, (map.get(d) || 0) + 1);
      m /= d;
    }
  }
  if (m > 1) map.set(m, (map.get(m) || 0) + 1);
  return map;
}

export const isPrime = n => Number.isSafeInteger(n) && n >= 2 && factorize(n).get(n) === 1;

export function padicValuation(n, p) {
  if (!Number.isSafeInteger(n) || n === 0) throw new RangeError('Expected a nonzero safe integer.');
  let m = Math.abs(n), v = 0;
  while (m % p === 0) { m /= p; v++; }
  return v;
}

/**
 * Smith rank-drop comparison for nonzero Smith factors d_1..d_q at scale lambda > 0:
 *   sum_p ln(q / sum_j |d_j|_p^lambda) <= lambda ln ||T||_F, with ||T||_F taken for diag(d_1..d_q).
 */
export function smithAdelic(factors, lam = 1) {
  if (!Array.isArray(factors) || !factors.length) throw new RangeError('Provide at least one nonzero Smith factor.');
  if (!(lam > 0) || !Number.isFinite(lam)) throw new RangeError('Scale lambda must be strictly positive.');
  const ds = factors.map(d => {
    if (!Number.isSafeInteger(d) || d === 0) throw new RangeError('Smith factors must be nonzero integers below 2^53.');
    return Math.abs(d);
  });
  const q = ds.length;
  const primes = [...new Set(ds.flatMap(d => [...factorize(d).keys()]))].sort((a, b) => a - b);
  let totalLoss = 0;
  const perPrime = primes.map(prime => {
    let denom = 0, rankModP = 0;
    for (const d of ds) {
      denom += Math.pow(prime, -lam * padicValuation(d, prime));
      if (d % prime !== 0) rankModP++;
    }
    const loss = Math.log(q / denom);
    totalLoss += loss;
    return {prime, denom, loss, rankModP};
  });
  const frobenius = Math.hypot(...ds);
  const archBound = lam * Math.log(frobenius);
  const jensenBound = (lam / q) * ds.reduce((acc, d) => acc + Math.log(d), 0);
  const sharpArchBound = lam * Math.log(frobenius / Math.sqrt(q));
  return {rank: q, factors: ds, lambda: lam, frobenius, perPrime, totalLoss, jensenBound, sharpArchBound, archBound, margin: archBound - totalLoss, holds: totalLoss <= archBound + 1e-12};
}

/** b_T(c, d) = d - max(0, sqrt(T max(0, d)) - sqrt(2c - d))^2 / (T - 1) for T > 1, c >= 0, d <= c. */
export function bT(c, d, T = 2) {
  if (!(T > 1)) throw new RangeError('Parameter T must satisfy T > 1.');
  if (!(c >= 0) || d > c + 1e-12) throw new RangeError('Require c >= 0 and d <= c.');
  const gap = Math.max(0, Math.sqrt(T * Math.max(0, d)) - Math.sqrt(Math.max(0, 2 * c - d)));
  return d - (gap * gap) / (T - 1);
}

/** Unramified two-layer model for t_v = p^m u: c_v = m ln p; d_v = 0 (m = 0), (m - 1) ln p (p ∤ m), m ln p (p | m). */
export function twoLayer(p, m, T = 2) {
  if (!isPrime(p)) throw new RangeError('p must be prime.');
  if (!Number.isSafeInteger(m) || m < 0) throw new RangeError('m must be a nonnegative integer.');
  const lp = Math.log(p);
  const c = m * lp;
  const d = m === 0 ? 0 : (m % p !== 0 ? (m - 1) * lp : m * lp);
  const b = bT(c, d, T);
  return {prime: p, order: m, T, c, d, b, ratio: b / lp};
}

const gcd = (a, b) => { let x = Math.abs(a), y = Math.abs(b); while (y) [x, y] = [y, x % y]; return x; };

/** abc statistics for a + b = c: the radical is assembled prime by prime, so a*b*c is never formed. */
export function abcStats(a, b) {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 1 || b < 1 || !Number.isSafeInteger(a + b)) {
    throw new RangeError('a and b must be positive integers with a + b below 2^53.');
  }
  const c = a + b;
  const g = gcd(a, b);
  const primes = [...new Set([a, b, c].flatMap(n => [...factorize(n).keys()]))].sort((x, y) => x - y);
  const logRad = primes.reduce((acc, p) => acc + Math.log(p), 0);
  const radBig = primes.reduce((acc, p) => acc * BigInt(p), 1n);
  const rad = radBig <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(radBig) : radBig;
  return {a, b, c, coprime: g === 1, gcd: g, rad, primes, cOverRad: Math.exp(Math.log(c) - logRad), quality: Math.log(c) / logRad};
}

/** Parse "x,y" lines into points; blank lines are skipped, anything else malformed throws. */
export function parsePoints(text) {
  const lines = String(text ?? '').split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length) throw new RangeError('Enter at least one point.');
  return lines.map(line => {
    const parts = line.split(/[\s,]+/).filter(Boolean).map(Number);
    if (parts.length !== 2 || !parts.every(Number.isFinite)) throw new RangeError(`Not a point "x,y": ${line}`);
    return parts;
  });
}

/** Parse a comma/space separated list of decimal integers (no exponents, no hex). */
export function parseIntegers(text) {
  const tokens = String(text ?? '').split(/[\s,]+/).filter(Boolean);
  return tokens.map(tok => {
    if (!/^[+-]?\d+$/.test(tok)) throw new RangeError(`Not an integer: ${tok}`);
    const n = Number(tok);
    if (!Number.isSafeInteger(n)) throw new RangeError(`Integer too large for the browser lab (limit 2^53 - 1): ${tok}`);
    return n;
  });
}
