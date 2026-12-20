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

// ---------------------------------------------------------------------------
// Interactive chapter figures (placements-prices, spectral-flatness, valuations, spectral-height-def).
// ---------------------------------------------------------------------------

/**
 * Shortest tree joining three planar points, auxiliary points allowed (the Fermat–Torricelli tree).
 * If some angle of the triangle is at least 120 degrees (or points coincide / are collinear), the hub is that vertex
 * and the length is the sum of the two sides meeting there; otherwise the hub is the Fermat point, built as the
 * intersection of the lines joining each vertex to the apex of the outward equilateral triangle on the opposite side.
 */
export function steinerTree3(points) {
  if (!Array.isArray(points) || points.length !== 3) throw new RangeError('Provide exactly three points.');
  const P = points.map(p => [Number(p[0]), Number(p[1])]);
  if (P.flat().some(v => !Number.isFinite(v))) throw new RangeError('Points must have finite coordinates.');
  const side = (i, j) => dist(P[i], P[j]);
  // Vertex i is a hub if the angle there is >= 120 degrees, i.e. cos <= -1/2, or if it coincides with another point.
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    const u = side(i, j), w = side(i, k), opp = side(j, k);
    if (u < 1e-12 || w < 1e-12 || (u * u + w * w - opp * opp) / (2 * u * w) <= -0.5 + 1e-12) {
      return {hub: P[i], hubVertex: i, length: u + w};
    }
  }
  const apex = (i, j, k) => {
    // Apex of the equilateral triangle on segment P[i]P[j], on the side opposite to P[k].
    const mx = (P[i][0] + P[j][0]) / 2, my = (P[i][1] + P[j][1]) / 2;
    const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1];
    const h = Math.sqrt(3) / 2;
    const c1 = [mx - dy * h, my + dx * h], c2 = [mx + dy * h, my - dx * h];
    return dist(c1, P[k]) > dist(c2, P[k]) ? c1 : c2;
  };
  const e0 = apex(1, 2, 0), e1 = apex(2, 0, 1);
  // Intersect line P0–e0 with line P1–e1.
  const d0 = [e0[0] - P[0][0], e0[1] - P[0][1]], d1 = [e1[0] - P[1][0], e1[1] - P[1][1]];
  const den = d0[0] * d1[1] - d0[1] * d1[0];
  const t = ((P[1][0] - P[0][0]) * d1[1] - (P[1][1] - P[0][1]) * d1[0]) / den;
  const hub = [P[0][0] + t * d0[0], P[0][1] + t * d0[1]];
  return {hub, hubVertex: -1, length: P.reduce((acc, p) => acc + dist(p, hub), 0)};
}

/**
 * Quantities of a planar three-site placement: wire lengths a = d(A,B), b = d(B,C), c = d(C,A) (Definition 4.1 of
 * placements-prices), the bounds diam(S) <= delta(S) <= shortest tree (Proposition 3.3), the planar mean width
 * W(S) = half the hull perimeter (metric-geometry Propositions 4.4–4.5) and the ratio (a+b+c)/W (Proposition 4.2).
 */
export function placementQuantities(points) {
  const tree = steinerTree3(points);
  const [A, B, C] = points;
  const wires = [dist(A, B), dist(B, C), dist(C, A)];
  const perimeter = wires[0] + wires[1] + wires[2];
  const {meanWidth} = meanWidth2D(points);
  return {wires, perimeter, diam: Math.max(...wires), treeLength: tree.length, hub: tree.hub, hubVertex: tree.hubVertex, meanWidth, ratio: meanWidth > 0 ? perimeter / meanWidth : NaN};
}

/**
 * Tripod configuration with arms alpha, beta, gamma >= 0 (spectral-flatness Definition 3.1): wires, perimeter, the range
 * max(wires) <= D <= alpha+beta+gamma (Proposition 3.3), D* = sum - (sum of reciprocals)^{-1} with the reciprocal term
 * taken as zero when an arm is zero (Proposition 4.1), and the bound 2(alpha+beta+gamma)/D of Proposition 3.4 at D = D*.
 */
export function tripodQuantities(arms) {
  if (!Array.isArray(arms) || arms.length !== 3) throw new RangeError('Provide three arm lengths.');
  const a = arms.map(Number);
  if (a.some(x => !Number.isFinite(x) || x < 0)) throw new RangeError('Arm lengths must be finite and nonnegative.');
  const [al, be, ga] = a;
  const wires = [al + be, be + ga, ga + al];
  const sum = al + be + ga;
  const perimeter = 2 * sum;
  const harmonicTerm = a.some(x => x === 0) ? 0 : 1 / (1 / al + 1 / be + 1 / ga);
  const dStar = sum - harmonicTerm;
  return {arms: a, wires, perimeter, lower: Math.max(...wires), upper: sum, dStar, ratioAtDStar: dStar > 0 ? perimeter / dStar : NaN, ratioAtUpper: sum > 0 ? perimeter / sum : NaN};
}

/**
 * Exact integer determinant by fraction-free (Bareiss) elimination, in BigInt: for 4 x 4 matrices with entries up to
 * 1000 the intermediate products of 3 x 3 minors exceed 2^53, so Number arithmetic would round.
 */
function detInt(M) {
  const n = M.length;
  const A = M.map(r => r.map(x => BigInt(x)));
  let sign = 1n, prev = 1n;
  for (let k = 0; k < n - 1; k++) {
    if (A[k][k] === 0n) {
      const s = A.findIndex((r, i) => i > k && r[k] !== 0n);
      if (s < 0) return 0n;
      [A[k], A[s]] = [A[s], A[k]];
      sign = -sign;
    }
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev;
    }
    prev = A[k][k];
  }
  return sign * A[n - 1][n - 1];
}

const gcdBig = (a, b) => { let x = a < 0n ? -a : a, y = b < 0n ? -b : b; while (y) [x, y] = [y, x % y]; return x; };

function combinations(n, k) {
  const out = [];
  const rec = (start, acc) => {
    if (acc.length === k) { out.push(acc.slice()); return; }
    for (let i = start; i < n; i++) { acc.push(i); rec(i + 1, acc); acc.pop(); }
  };
  rec(0, []);
  return out;
}

function checkIntMatrix(matrix) {
  if (!Array.isArray(matrix) || !matrix.length || !Array.isArray(matrix[0]) || !matrix[0].length) throw new RangeError('Provide a nonempty integer matrix.');
  const cols = matrix[0].length;
  if (matrix.length > 4 || cols > 4) throw new RangeError('Matrices up to 4 x 4 only.');
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== cols) throw new RangeError('All rows must have the same length.');
    for (const x of row) if (!Number.isSafeInteger(x) || Math.abs(x) > 1000) throw new RangeError('Entries must be integers of absolute value at most 1000.');
  }
  return cols;
}

/**
 * Smith normal form of a small integer matrix through determinantal divisors (valuations Definition 4.2 and
 * Corollary 4.4): Delta_j = gcd of the j x j minors, d_j = Delta_j / Delta_{j-1}; the rank q is the last j with Delta_j != 0.
 */
export function smithNormalForm(matrix) {
  const cols = checkIntMatrix(matrix);
  const rows = matrix.length;
  const divisors = [];
  for (let j = 1; j <= Math.min(rows, cols); j++) {
    let g = 0n;
    for (const R of combinations(rows, j)) for (const C of combinations(cols, j)) g = gcdBig(g, detInt(R.map(r => C.map(c => matrix[r][c]))));
    if (g === 0n) break;
    divisors.push(Number(g)); // Delta_j <= (1000 sqrt(4))^4 < 2^53 by Hadamard, so the conversion is exact
  }
  const factors = divisors.map((D, i) => D / (i ? divisors[i - 1] : 1));
  return {rows, cols, rank: divisors.length, divisors, factors};
}

/** Rank of an integer matrix modulo a prime p, by Gaussian elimination over F_p. */
export function rankModP(matrix, p) {
  checkIntMatrix(matrix);
  if (!isPrime(p)) throw new RangeError('p must be prime.');
  const mod = x => ((x % p) + p) % p;
  const A = matrix.map(r => r.map(mod));
  const inv = x => { for (let y = 1; y < p; y++) if ((x * y) % p === 1) return y; return 0; };
  let rank = 0;
  for (let c = 0; c < A[0].length && rank < A.length; c++) {
    const s = A.findIndex((r, i) => i >= rank && r[c] !== 0);
    if (s < 0) continue;
    [A[rank], A[s]] = [A[s], A[rank]];
    const iv = inv(A[rank][c]);
    A[rank] = A[rank].map(x => (x * iv) % p);
    for (let i = 0; i < A.length; i++) {
      if (i !== rank && A[i][c]) { const f = A[i][c]; A[i] = A[i].map((x, j) => mod(x - f * A[rank][j])); }
    }
    rank++;
  }
  return rank;
}

/** Frobenius norm sqrt(sum of squared entries). */
export const frobeniusNorm = matrix => Math.hypot(...matrix.flat());

/** Second-order single-frequency gain I_2(x) = min{x, d, 2c - x} (spectral-height-def Definition 4.1). */
export function gainI2(x, c, d) {
  if (!(c >= 0) || d > c + 1e-12) throw new RangeError('Require c >= 0 and d <= c.');
  return Math.min(x, d, 2 * c - x);
}
