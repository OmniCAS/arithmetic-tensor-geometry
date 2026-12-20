// web/lab-core.js against the vectors generated from atglab/ (tests/fixtures/atg_vectors.json),
// plus the browser-specific edge cases (input parsing, 2^53 limits).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as lab from '../web/lab-core.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vectors = JSON.parse(await fs.readFile(path.join(root, 'tests/fixtures/atg_vectors.json'), 'utf8'));
const tol = vectors.tolerance;
const near = (got, want, msg) => assert.ok(Math.abs(got - want) <= tol * Math.max(1, Math.abs(want)), `${msg}: ${got} != ${want}`);

test('mean width, hull and wire sums agree with atglab', () => {
  for (const c of vectors.meanWidth) {
    const r = lab.meanWidth2D(c.points);
    assert.equal(r.hull.length, c.hullSize, c.name);
    near(r.perimeter, c.perimeter, `${c.name} perimeter`);
    near(r.meanWidth, c.meanWidth, `${c.name} W`);
    near(r.wireSum, c.wireSum, `${c.name} wires`);
  }
});

test('soft_w agrees with atglab and handles -Infinity, +Infinity and w = 0', () => {
  for (const c of vectors.softW) near(lab.softW(c.values, c.w), c.value, JSON.stringify(c));
  assert.equal(lab.softW([], 1), -Infinity);
  assert.equal(lab.softW([-Infinity, -Infinity], 0.5), -Infinity);
  near(lab.softW([-Infinity, 1], 0.5), 1, 'zero summand ignored');
  assert.equal(lab.softW([Infinity, 1], 2), Infinity);
  near(lab.softW([1e6, 1e6], 1), 1e6 + Math.log(2), 'no overflow');
  assert.throws(() => lab.softW([1], -0.1), RangeError);
  assert.throws(() => lab.softW([NaN], 1), RangeError);
});

test('tripod ratio is scale invariant and 8/3 is the rate forced by omega = 9/4', () => {
  for (const c of vectors.tripod) {
    const r = lab.tripodRatio(c.armLength, c.unitRate);
    near(r.perimeter, c.perimeter, 'perimeter');
    near(r.sharedLabelRate, c.sharedLabelRate, 'rate');
    near(r.ratio, c.ratio, 'ratio');
  }
  near(lab.tripodRatio(17.5).ratio, 9 / 4, 'dilated tripod');
  near(lab.minSharedLabelRate(6, 9 / 4), 8 / 3, 'critical rate');
  assert.throws(() => lab.tripodRatio(0), RangeError);
});

test('Smith rank-drop comparison agrees with atglab prime by prime', () => {
  for (const c of vectors.smithAdelic) {
    const r = lab.smithAdelic(c.factors, c.lambda);
    assert.equal(r.rank, c.rank);
    assert.equal(r.holds, c.holds);
    assert.deepEqual(r.perPrime.map(x => [x.prime, x.rankModP]), c.perPrime.map(x => [x.prime, x.rankModP]));
    r.perPrime.forEach((x, i) => { near(x.denom, c.perPrime[i].denom, 'denom'); near(x.loss, c.perPrime[i].loss, 'loss'); });
    near(r.totalLoss, c.totalLoss, `${c.factors} total`);
    near(r.jensenBound, c.jensenBound, `${c.factors} jensen`);
    near(r.sharpArchBound, c.sharpArchBound, `${c.factors} sharpArch`);
    near(r.archBound, c.archBound, `${c.factors} arch`);
    near(r.margin, c.margin, `${c.factors} margin`);
    near(r.frobenius, c.frobenius, `${c.factors} frobenius`);
  }
  for (const bad of [[], [1, 0], [1.5], [2 ** 53], [NaN]]) assert.throws(() => lab.smithAdelic(bad, 1), RangeError);
  for (const lam of [0, -1, Infinity, NaN]) assert.throws(() => lab.smithAdelic([1, 6], lam), RangeError);
  assert.deepEqual(lab.smithAdelic([-6, 1], 1).factors, [6, 1]);
});

test('two-layer model and b_T agree with atglab', () => {
  for (const c of vectors.twoLayer) {
    const r = lab.twoLayer(c.p, c.m, c.T);
    near(r.c, c.c, 'c'); near(r.d, c.d, 'd'); near(r.b, c.b, `b_${c.T}(${c.p}^${c.m})`); near(r.ratio, c.ratio, 'ratio');
  }
  for (const [p, m, T] of [[4, 1, 2], [1, 1, 2], [5, -1, 2], [5, 2.5, 2], [5, 2, 1], [5, 2, NaN]]) assert.throws(() => lab.twoLayer(p, m, T), RangeError);
  assert.throws(() => lab.bT(1, 1.5, 2), RangeError);
  assert.throws(() => lab.bT(-1, -2, 2), RangeError);
});

test('abc statistics agree with atglab and never form a*b*c', () => {
  for (const c of vectors.abc) {
    const r = lab.abcStats(c.a, c.b);
    assert.deepEqual([r.c, r.coprime, r.gcd, r.rad], [c.c, c.coprime, c.gcd, c.rad]);
    near(r.cOverRad, c.cOverRad, 'c/rad'); near(r.quality, c.quality, 'quality');
  }
  // a*b*c is about 8e19 here, far above 2^53; the old lab factored that product as a double.
  const big = lab.abcStats(2, 6436341);
  assert.equal(big.rad, 2 * 3 * 109 * 23);
  for (const [a, b] of [[0, 5], [1.5, 2], [2 ** 53, 1], [-3, 4]]) assert.throws(() => lab.abcStats(a, b), RangeError);
});

test('factorization and input parsing reject what they cannot represent', () => {
  assert.deepEqual([...lab.factorize(360)], [[2, 3], [3, 2], [5, 1]]);
  assert.deepEqual([...lab.factorize(1)], []);
  assert.ok(lab.isPrime(2) && lab.isPrime(919) && !lab.isPrime(1) && !lab.isPrime(91) && !lab.isPrime(2.5));
  assert.throws(() => lab.factorize(2 ** 53), RangeError);
  assert.throws(() => lab.factorize(0), RangeError);
  assert.deepEqual(lab.parsePoints('0,0\r\n\n  1 , 0  \n0.5\t0.8660254\n   \n'), [[0, 0], [1, 0], [0.5, 0.8660254]]);
  for (const bad of ['', '   ', '1', '1,2,3', 'a,b', '1,Infinity']) assert.throws(() => lab.parsePoints(bad), RangeError, bad);
  assert.deepEqual(lab.parseIntegers(' 1, 6  36 '), [1, 6, 36]);
  assert.deepEqual(lab.parseIntegers(''), []);
  for (const bad of ['1e3', '0x10', '1.5', '9007199254740993', 'six']) assert.throws(() => lab.parseIntegers(bad), RangeError, bad);
});

test('rectangular exponent and two-error stability bound agree with atglab', () => {
  for (const c of vectors.rectangularExponent) {
    near(lab.rectangularExponent(c.a, c.b, c.c), c.omega, `omega(${c.a},${c.b},${c.c})`);
  }
  near(lab.rectangularExponent(1, 1, 1), 9 / 4, 'square omega = 9/4');
  near(lab.rectangularExponent(1, 1, 0.5), 2, 'dual alpha = 1/2');
  near(lab.rectangularExponent(1, 1, 0.25), 2, 'below alpha stays 2');
  near(lab.rectangularExponent(1, 2, 3), lab.rectangularExponent(3, 1, 2), 'symmetric');
  assert.throws(() => lab.rectangularExponent(0, 1, 1), RangeError);

  for (const c of vectors.twoErrorBound) {
    const r = lab.twoErrorBound(c.diamS, c.deltaS, c.log2DY, c.relLNorm, c.b, c.q, c.copies);
    near(r.alpha, c.alpha, 'alpha');
    near(r.beta, c.beta, 'beta');
    near(r.perCopyLossBound, c.perCopyLossBound, 'perCopy');
    near(r.totalLossBound, c.totalLossBound, 'total');
  }
  assert.throws(() => lab.twoErrorBound(1, 1.5, 3, 0.5, 1, 1, 1), RangeError);
});

test('figure computations agree with atglab: placement, tripod, Smith form, I_2', () => {
  for (const c of vectors.placement) {
    const r = lab.placementQuantities(c.points);
    r.wires.forEach((w, i) => near(w, c.wires[i], `${c.name} wire ${i}`));
    near(r.perimeter, c.perimeter, `${c.name} perimeter`);
    near(r.treeLength, c.treeLength, `${c.name} tree`);
    near(r.meanWidth, c.meanWidth, `${c.name} W`);
    assert.equal(r.hubVertex, c.hubVertex, `${c.name} hub`);
  }
  for (const c of vectors.tripodQuantities) {
    const r = lab.tripodQuantities(c.arms);
    near(r.dStar, c.dStar, `D* ${c.arms}`); near(r.lower, c.lower, 'lower'); near(r.upper, c.upper, 'upper');
    if (Number.isFinite(c.ratioAtDStar)) near(r.ratioAtDStar, c.ratioAtDStar, 'ratio');
  }
  for (const c of vectors.smithMatrix) {
    const r = lab.smithNormalForm(c.matrix);
    assert.deepEqual(r.factors, c.factors, JSON.stringify(c.matrix));
    assert.deepEqual(r.divisors, c.divisors);
    assert.equal(r.rank, c.rank);
    for (const e of c.ranksModP) assert.equal(lab.rankModP(c.matrix, e.p), e.rank, `rank mod ${e.p}`);
  }
  for (const c of vectors.gainI2) near(lab.gainI2(c.x, c.c, c.d), c.value, `I_2(${c.x})`);
});
