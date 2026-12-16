"""Unit tests verifying every mathematical identity and worked example in atglab."""

from fractions import Fraction
import math
import unittest

from atglab import (
    abc_stats,
    b_T,
    convex_hull_2d,
    hull_perimeter,
    is_r_full,
    mean_width_2d,
    monte_carlo_mean_width_2d,
    pairwise_wire_sum,
    scalar_product_formula_check,
    smith_adelic_comparison,
    soft_w,
    tripod_matrix_exponent,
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
