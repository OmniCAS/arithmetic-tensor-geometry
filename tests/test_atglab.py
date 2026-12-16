"""Unit tests verifying every mathematical identity and worked example in atglab."""

from fractions import Fraction
import math
import random
import unittest

from atglab import (
    abc_stats,
    b_T,
    convex_hull_2d,
    frobenius_norm,
    hull_perimeter,
    is_prime,
    is_r_full,
    matrix_adelic_comparison,
    mean_width_2d,
    min_shared_label_rate,
    monte_carlo_mean_width_2d,
    padic_valuation,
    pairwise_wire_sum,
    prime_factorization,
    rectangular_exponent,
    scalar_product_formula_check,
    smith_adelic_comparison,
    smith_invariant_factors,
    soft_w,
    tripod_matrix_exponent,
    two_error_stability_bound,
    unramified_two_layers,
)
from atglab.spectral_height import check_primitive_sum_orders


class TestMeanWidthAndTripod(unittest.TestCase):
    def test_unit_segment_and_singleton(self):
        self.assertAlmostEqual(mean_width_2d([(0.0, 0.0)]), 0.0, places=12)
        self.assertAlmostEqual(mean_width_2d([(0.0, 0.0), (1.0, 0.0)]), 1.0, places=12)

    def test_unit_equilateral_triangle(self):
        tri = [(0.0, 0.0), (1.0, 0.0), (0.5, math.sqrt(3.0) / 2.0)]
        self.assertEqual(len(convex_hull_2d(tri)), 3)
        self.assertAlmostEqual(hull_perimeter(tri), 3.0, places=12)
        self.assertAlmostEqual(mean_width_2d(tri), 1.5, places=12)
        self.assertAlmostEqual(pairwise_wire_sum(tri), 3.0, places=12)
        # Interior point does not increase mean width (convex hull invariance)
        tri_with_center = tri + [(0.5, math.sqrt(3.0) / 6.0)]
        self.assertAlmostEqual(mean_width_2d(tri_with_center), 1.5, places=12)
        # Monte Carlo check matches 1.5 within statistical tolerance
        mc = monte_carlo_mean_width_2d(tri, samples=30000, seed=7)
        self.assertAlmostEqual(mc, 1.5, delta=0.05)

    def test_soft_w_properties(self):
        # Equal summands: soft_w(a, ..., a) = a + w * log(m)
        self.assertAlmostEqual(soft_w([2.0, 2.0, 2.0], w=1.5), 2.0 + 1.5 * math.log(3.0), places=12)
        # Zero width recovers max
        self.assertAlmostEqual(soft_w([1.0, 4.5, 2.0], w=0.0), 4.5, places=12)

    def test_tripod_nine_fourths(self):
        res = tripod_matrix_exponent()
        self.assertEqual(res["pairwise_distance"], Fraction(2, 1))
        self.assertEqual(res["perimeter"], Fraction(6, 1))
        self.assertEqual(res["tripod_lower_bound"], Fraction(9, 4))
        self.assertEqual(res["euclidean_flat_bound"], Fraction(2, 1))

    def test_tripod_ratio_is_scale_invariant(self):
        # Prices are homogeneous of degree one, so dilating the tripod cannot change the ratio.
        for arm in (Fraction(1, 7), Fraction(2), Fraction(355, 113)):
            res = tripod_matrix_exponent(arm_length=arm)
            self.assertEqual(res["perimeter"], 6 * arm)
            self.assertEqual(res["shared_label_rate"], Fraction(8, 3) * arm)
            self.assertEqual(res["tripod_lower_bound"], Fraction(9, 4))
        with self.assertRaises(ValueError):
            tripod_matrix_exponent(arm_length=Fraction(0))

    def test_critical_rate_is_forced_by_the_upper_bound(self):
        # perimeter * log n <= D * log r and omega = 9/4 give D >= 6 / (9/4) = 8/3 on the unit tripod,
        # while a Euclidean flat (D = perimeter / 2) only supports omega >= 2.
        self.assertEqual(min_shared_label_rate(6, Fraction(9, 4)), Fraction(8, 3))
        self.assertEqual(Fraction(6) / min_shared_label_rate(6, Fraction(9, 4)), Fraction(9, 4))
        self.assertEqual(min_shared_label_rate(6, 2), Fraction(3))  # = half the perimeter
        with self.assertRaises(ValueError):
            min_shared_label_rate(6, 0)

    def test_degenerate_point_sets(self):
        self.assertEqual(convex_hull_2d([]), [])
        self.assertEqual(mean_width_2d([]), 0.0)
        # Duplicates and collinear points collapse to a segment, counted twice in the perimeter.
        pts = [(0.0, 0.0), (1.0, 1.0), (3.0, 3.0), (1.0, 1.0)]
        self.assertEqual(len(convex_hull_2d(pts)), 2)
        self.assertAlmostEqual(mean_width_2d(pts), 3.0 * math.sqrt(2.0), places=12)
        # W is translation invariant and homogeneous of degree one.
        tri = [(0.0, 0.0), (4.0, 0.0), (0.0, 3.0)]
        self.assertAlmostEqual(mean_width_2d(tri), 6.0, places=12)
        self.assertAlmostEqual(mean_width_2d([(x + 10.0, y - 7.0) for x, y in tri]), 6.0, places=12)
        self.assertAlmostEqual(mean_width_2d([(2.5 * x, 2.5 * y) for x, y in tri]), 15.0, places=12)

    def test_mean_width_is_monotone_and_submodular_on_random_planar_sets(self):
        # Appending a copy at z costs at most (W(S + z) - W(S)) per bit; the increment is >= 0,
        # vanishes inside the hull, and shrinks when S grows (submodularity of the hull perimeter).
        rng = random.Random(2026)
        for _ in range(200):
            pts = [(rng.uniform(-1, 1), rng.uniform(-1, 1)) for _ in range(rng.randint(2, 6))]
            extra = (rng.uniform(-1, 1), rng.uniform(-1, 1))
            z = (rng.uniform(-2, 2), rng.uniform(-2, 2))
            inc_small = mean_width_2d(pts + [z]) - mean_width_2d(pts)
            inc_large = mean_width_2d(pts + [extra, z]) - mean_width_2d(pts + [extra])
            self.assertGreaterEqual(inc_small, -1e-12)
            self.assertLessEqual(inc_large, inc_small + 1e-9)
            inside = ((pts[0][0] + pts[1][0]) / 2.0, (pts[0][1] + pts[1][1]) / 2.0)
            self.assertAlmostEqual(mean_width_2d(pts + [inside]), mean_width_2d(pts), places=9)

    def test_gaussian_formula_matches_half_perimeter_beyond_the_triangle(self):
        square = [(0.0, 0.0), (2.0, 0.0), (2.0, 1.0), (0.0, 1.0)]
        self.assertAlmostEqual(mean_width_2d(square), 3.0, places=12)
        self.assertAlmostEqual(monte_carlo_mean_width_2d(square, samples=40000, seed=11), 3.0, delta=0.06)
        self.assertEqual(monte_carlo_mean_width_2d([]), 0.0)

    def test_soft_w_edge_cases(self):
        ninf = float("-inf")
        self.assertEqual(soft_w([], 1.0), ninf)
        self.assertEqual(soft_w([ninf, ninf], 0.5), ninf)
        self.assertAlmostEqual(soft_w([ninf, 1.0], 0.5), 1.0, places=12)       # zero summands are ignored
        self.assertEqual(soft_w([float("inf"), 1.0], 2.0), float("inf"))
        self.assertAlmostEqual(soft_w([1e6, 1e6], 1.0), 1e6 + math.log(2.0), places=6)  # no overflow
        # soft_w decreases to the maximum as w -> 0 and is bounded by max + w log m.
        vals = [0.3, -1.2, 0.25]
        prev = None
        for w in (2.0, 1.0, 0.1, 0.01, 0.0):
            cur = soft_w(vals, w)
            self.assertGreaterEqual(cur, max(vals) - 1e-12)
            self.assertLessEqual(cur, max(vals) + w * math.log(len(vals)) + 1e-12)
            if prev is not None:
                self.assertLessEqual(cur, prev + 1e-12)
            prev = cur
        with self.assertRaises(ValueError):
            soft_w([1.0], -0.1)
        with self.assertRaises(ValueError):
            soft_w([float("nan")], 1.0)

    def test_rectangular_exponent_properties(self):
        self.assertAlmostEqual(rectangular_exponent(1.0, 1.0, 1.0), 2.25, places=12)
        for t in (0.05, 0.25, 0.5):
            self.assertAlmostEqual(rectangular_exponent(1.0, 1.0, t), 2.0, places=12)
        self.assertGreater(rectangular_exponent(1.0, 1.0, 0.51), 2.0)
        self.assertAlmostEqual(rectangular_exponent(1.0, 2.0, 3.0), rectangular_exponent(3.0, 1.0, 2.0), places=12)
        self.assertAlmostEqual(rectangular_exponent(2.0, 2.0, 2.0), 4.5, places=12)
        with self.assertRaises(ValueError):
            rectangular_exponent(0.0, 1.0, 1.0)

    def test_two_error_stability_bound(self):
        r1 = two_error_stability_bound(1.0, 1.5, 3.0, 0.01, 2, 20, copies=1)
        r10 = two_error_stability_bound(1.0, 1.5, 3.0, 0.01, 2, 20, copies=10)
        r100 = two_error_stability_bound(1.0, 1.5, 3.0, 0.01, 2, 20, copies=100)
        self.assertGreater(r1["per_copy_loss_bound"], r10["per_copy_loss_bound"])
        self.assertGreater(r10["per_copy_loss_bound"], r100["per_copy_loss_bound"])
        with self.assertRaises(ValueError):
            two_error_stability_bound(1.0, 1.5, 3.0, 0.5, 1, 1, copies=1)


class TestAdelicComparison(unittest.TestCase):
    def test_scalar_product_formula_exact(self):
        for c in (12, 360, 2026):
            for lam in (0.5, 1.0, 2.0):
                res = scalar_product_formula_check(c, lam=lam)
                self.assertTrue(res["holds"])
                self.assertAlmostEqual(res["exact_equality_error"], 0.0, places=12)

    def test_diagonal_smith_matrix_bounds(self):
        # Worked example T = diag(1, 6, 36) at lambda = 1
        res = smith_adelic_comparison([1, 6, 36], lam=1.0)
        self.assertTrue(res["holds"])
        self.assertEqual(res["rank"], 3)
        # At p=2: d=(1, 6, 36) -> |d|_2 = (1, 1/2, 1/4), denom = 7/4, loss = log(12/7)
        # At p=3: d=(1, 6, 36) -> |d|_3 = (1, 1/3, 1/9), denom = 13/9, loss = log(27/13)
        expected_loss = math.log(12.0 / 7.0) + math.log(27.0 / 13.0)
        self.assertAlmostEqual(res["total_loss"], expected_loss, places=12)
        self.assertGreater(res["margin"], 0.0)

        # Verify across scales for diag(1, 12, 360)
        for lam in (0.25, 0.5, 1.0, 2.0, 4.0):
            r = smith_adelic_comparison([1, 12, 360], lam=lam)
            self.assertTrue(r["holds"], f"Failed at lambda={lam}")


    def test_inputs_are_validated_not_truncated(self):
        for bad in ([], [1, 0, 3]):
            with self.assertRaises(ValueError):
                smith_adelic_comparison(bad)
        for bad in ([1, 6.9], [True, 2], ["6"]):
            with self.assertRaises(TypeError):
                smith_adelic_comparison(bad)
        for lam in (0.0, -1.0, float("inf"), float("nan")):
            with self.assertRaises(ValueError):
                smith_adelic_comparison([1, 6], lam=lam)
        self.assertEqual(smith_adelic_comparison([-6, 1])["smith_factors"], [6, 1])
        self.assertEqual(prime_factorization(-360), {2: 3, 3: 2, 5: 1})
        self.assertEqual(padic_valuation(-360, 2), 3)
        self.assertTrue(is_prime(2) and is_prime(919) and not is_prime(1) and not is_prime(91))
        with self.assertRaises(ValueError):
            padic_valuation(8, 4)

    def test_limits_in_the_scale(self):
        # lambda -> infinity: the denominator tends to the rank modulo p.
        big = smith_adelic_comparison([1, 12, 360], lam=60.0)
        for row in big["per_prime"]:
            self.assertAlmostEqual(row["loss"], row["log_rank_drop_limit"], places=9)
        # lambda -> 0: total_loss / lambda tends to log(d_1...d_q) / q.
        small = smith_adelic_comparison([1, 12, 360], lam=1e-6)
        self.assertAlmostEqual(small["total_loss"] / 1e-6, math.log(12 * 360) / 3.0, places=4)
        # A unit matrix loses nothing anywhere.
        unit = smith_adelic_comparison([1, 1, 1], lam=2.0)
        self.assertEqual(unit["per_prime"], [])
        self.assertEqual(unit["total_loss"], 0.0)

    def test_smith_invariant_factors(self):
        self.assertEqual(smith_invariant_factors([[2, 0], [0, 3]]), [1, 6])
        self.assertEqual(smith_invariant_factors([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [1, 3])
        self.assertEqual(smith_invariant_factors([[2, 4, 4], [-6, 6, 12], [10, -4, -16]]), [2, 6, 12])
        self.assertEqual(smith_invariant_factors([[0, 0], [0, 0]]), [])
        self.assertEqual(smith_invariant_factors([[6, 10, 15]]), [1])
        with self.assertRaises(ValueError):
            smith_invariant_factors([[1, 2], [3]])
        with self.assertRaises(ValueError):
            matrix_adelic_comparison([[0, 0], [0, 0]])

    def test_inequality_on_random_integer_matrices(self):
        # The theorem is about every integer matrix of rank q > 0 with its own Frobenius norm,
        # not only about diagonal ones. Also check the elementary chain
        #   total_loss <= (lambda/q) log(d_1...d_q) <= lambda log(||T||_F / sqrt q) <= lambda log ||T||_F.
        rng = random.Random(385)
        checked = 0
        for shape in ((2, 2), (3, 3), (2, 3), (3, 4), (4, 4)):
            for _ in range(60):
                matrix = [[rng.randint(-6, 6) for _ in range(shape[1])] for _ in range(shape[0])]
                factors = smith_invariant_factors(matrix)
                if not factors:
                    continue
                for a, b in zip(factors, factors[1:]):
                    self.assertEqual(b % a, 0, f"divisibility chain fails for {matrix}")
                for lam in (0.25, 1.0, 3.0):
                    r = matrix_adelic_comparison(matrix, lam=lam)
                    self.assertTrue(r["holds"], f"{matrix} at lambda={lam}")
                    self.assertAlmostEqual(r["frobenius_norm"], frobenius_norm(matrix), places=12)
                    self.assertLessEqual(r["total_loss"], r["jensen_bound"] + 1e-9)
                    self.assertLessEqual(r["jensen_bound"], r["sharp_archimedean_bound"] + 1e-9)
                    self.assertLessEqual(r["sharp_archimedean_bound"], r["archimedean_bound"] + 1e-12)
                    checked += 1
        self.assertGreater(checked, 800)

    def test_minimal_norm_realization_is_a_sharper_test_than_the_diagonal_one(self):
        # diag(2, 3) and diag(1, 6) share the Smith factors (1, 6) but not the Frobenius norm.
        tight = matrix_adelic_comparison([[2, 0], [0, 3]], lam=1.0)
        loose = smith_adelic_comparison([1, 6], lam=1.0)
        self.assertAlmostEqual(tight["total_loss"], math.log(2.0), places=12)
        self.assertAlmostEqual(tight["total_loss"], loose["total_loss"], places=12)
        self.assertLess(tight["archimedean_bound"], loose["archimedean_bound"])
        self.assertTrue(tight["holds"])


class TestSpectralHeightAndBeal(unittest.TestCase):
    def test_unramified_simple_zero_vanishes_and_double_is_positive(self):
        # Theorem 1.1 Section 1.1: simple zero (m=1) -> d_v = 0, b_2 = b_3 = 0
        s1 = unramified_two_layers(5, 1)
        self.assertAlmostEqual(s1["d_v"], 0.0, places=12)
        self.assertAlmostEqual(s1["b2"], 0.0, places=12)
        self.assertAlmostEqual(s1["b3"], 0.0, places=12)

        # Double zero at odd prime p=5 (m=2): c=2 log 5, d=log 5 -> b_2 = b_3 = log 5
        s2 = unramified_two_layers(5, 2)
        self.assertAlmostEqual(s2["d_v"], math.log(5.0), places=12)
        self.assertAlmostEqual(s2["b2"], math.log(5.0), places=12)
        self.assertAlmostEqual(s2["b3"], math.log(5.0), places=12)

        # Triple zero at p=5 (m=3): c=3 log 5, d=2 log 5 -> b_2 = 2 log 5 (since sqrt(4)=2 <= sqrt(4))
        s3 = unramified_two_layers(5, 3)
        self.assertAlmostEqual(s3["b2"], 2.0 * math.log(5.0), places=12)
        self.assertLess(s3["b3"], 2.0 * math.log(5.0))
        self.assertGreater(s3["b3"], 0.0)

        # Ramified example from paper Section 1.1: t^2 = p -> c = (log p)/2, d = -(log p)/2
        c_ram = 0.5 * math.log(5.0)
        d_ram = -0.5 * math.log(5.0)
        self.assertAlmostEqual(b_T(c_ram, d_ram, T=2.0), d_ram, places=12)

    def test_two_layer_model_properties(self):
        # d_v <= c_v always; b_T <= d_v; b_T is nonincreasing in T; p | m switches d_v to m log p.
        for p in (2, 3, 5, 7, 11):
            for m in range(0, 23):
                r = unramified_two_layers(p, m)
                self.assertLessEqual(r["d_v"], r["c_v"] + 1e-12)
                expected = 0.0 if m == 0 else (m if m % p == 0 else m - 1) * math.log(p)
                self.assertAlmostEqual(r["d_v"], expected, places=12)
                values = [b_T(r["c_v"], r["d_v"], T=T) for T in (1.5, 2.0, 3.0, 10.0)]
                for v in values:
                    self.assertLessEqual(v, r["d_v"] + 1e-12)
                # No penalty while T*d <= 2c - d; it is the m = 3 threshold at T = 2 in the worked example.
                if 2.0 * r["d_v"] <= 2.0 * r["c_v"] - r["d_v"] + 1e-12:
                    self.assertAlmostEqual(values[1], r["d_v"], places=12)
        # Exact value behind the worked example at p = m = 5: b_2 = 5 (2 sqrt 2 - 2) log 5.
        self.assertAlmostEqual(unramified_two_layers(5, 5)["b2"], 5.0 * (2.0 * math.sqrt(2.0) - 2.0) * math.log(5.0), places=12)

    def test_two_layer_inputs_are_validated(self):
        for p, m in ((4, 1), (1, 1), (5, -1), (5, 2.5), (5.0, 2)):
            with self.assertRaises(ValueError):
                unramified_two_layers(p, m)
        with self.assertRaises(ValueError):
            b_T(1.0, 0.5, T=1.0)
        with self.assertRaises(ValueError):
            b_T(1.0, 1.5, T=2.0)   # d > c
        with self.assertRaises(ValueError):
            b_T(-1.0, -2.0, T=2.0)  # c < 0
        with self.assertRaises(ValueError):
            abc_stats(0, 5)
        with self.assertRaises(ValueError):
            abc_stats(2.0, 5)

    def test_abc_non_coprime_and_large_inputs(self):
        r = abc_stats(6, 10)
        self.assertFalse(r["coprime"])
        self.assertEqual(r["gcd"], 2)
        # Reyssat's triple 2 + 3^10 * 109 = 23^5 (quality about 1.6299); a*b*c exceeds 2^53.
        r = abc_stats(2, 3**10 * 109)
        self.assertEqual(r["c"], 23**5)
        self.assertEqual(r["rad"], 2 * 3 * 109 * 23)
        self.assertAlmostEqual(r["quality"], 1.6299, places=4)

    def test_abc_examples_from_video_and_literature(self):
        # 1 + 80 = 81 -> rad=30, ratio=2.70
        r1 = abc_stats(1, 80)
        self.assertTrue(r1["coprime"])
        self.assertEqual(r1["rad"], 30)
        self.assertAlmostEqual(r1["c_over_rad"], 2.7, places=12)

        # 3 + 125 = 128 -> rad=30, ratio=128/30
        r2 = abc_stats(3, 125)
        self.assertEqual(r2["rad"], 30)
        self.assertAlmostEqual(r2["c_over_rad"], 128.0 / 30.0, places=12)

        # 1 + 2400 = 2401 -> rad=210
        r3 = abc_stats(1, 2400)
        self.assertEqual(r3["rad"], 210)
        self.assertAlmostEqual(r3["c_over_rad"], 2401.0 / 210.0, places=12)

    def test_browkin_brzezinski_3_full_example(self):
        # From Beal paper Section 1.1: 919^3 - 271^3 = 9 * 438^3 = 2^3 * 3^5 * 73^3
        t1 = 919**3
        t2 = -(271**3)
        t3 = -(9 * (438**3))
        info = check_primitive_sum_orders(t1, t2, t3)
        self.assertTrue(info["pairwise_coprime"])
        self.assertTrue(info["all_3_full"])
        self.assertFalse(info["all_4_full"])
        self.assertEqual(info["order3_primes_ge5"]["t1"], [919])
        self.assertEqual(info["order3_primes_ge5"]["t2"], [271])
        self.assertEqual(info["order3_primes_ge5"]["t3"], [73])
        self.assertTrue(is_r_full(t3, 3))


if __name__ == "__main__":
    unittest.main()
