"""Replay tests/fixtures/atg_vectors.json against atglab (the reference implementation).

The same file is replayed against web/lab-core.js by scripts/lab-core.test.mjs, so a
drift between the Python package and the browser lab fails on one side or the other.
"""

from fractions import Fraction
import json
import math
from pathlib import Path
import unittest

from atglab import (
    abc_stats,
    convex_hull_2d,
    hull_perimeter,
    mean_width_2d,
    pairwise_wire_sum,
    rectangular_exponent,
    smith_adelic_comparison,
    soft_w,
    tripod_matrix_exponent,
    two_error_stability_bound,
    unramified_two_layers,
)
from atglab.spectral_height import b_T

VECTORS = json.loads((Path(__file__).parent / "fixtures" / "atg_vectors.json").read_text(encoding="utf-8"))
TOL = VECTORS["tolerance"]


class TestSharedVectors(unittest.TestCase):
    def near(self, got, want, msg=""):
        self.assertTrue(math.isclose(got, want, rel_tol=TOL, abs_tol=TOL), f"{msg}: {got!r} != {want!r}")

    def test_fixture_is_not_empty(self):
        for key in ("meanWidth", "softW", "tripod", "rectangularExponent", "twoErrorBound", "smithAdelic", "twoLayer", "abc"):
            self.assertGreaterEqual(len(VECTORS[key]), 3, key)

    def test_mean_width(self):
        for case in VECTORS["meanWidth"]:
            pts = [tuple(p) for p in case["points"]]
            self.assertEqual(len(convex_hull_2d(pts)), case["hullSize"], case["name"])
            self.near(hull_perimeter(pts), case["perimeter"], case["name"])
            self.near(mean_width_2d(pts), case["meanWidth"], case["name"])
            self.near(pairwise_wire_sum(pts), case["wireSum"], case["name"])

    def test_soft_w(self):
        for case in VECTORS["softW"]:
            self.near(soft_w(case["values"], case["w"]), case["value"], str(case))

    def test_tripod(self):
        for case in VECTORS["tripod"]:
            r = tripod_matrix_exponent(Fraction(case["armLength"]).limit_denominator(1000), Fraction(case["unitRate"]).limit_denominator(1000))
            self.assertEqual(str(r["tripod_lower_bound"]), case["ratioExact"])
            self.near(float(r["perimeter"]), case["perimeter"])
            self.near(float(r["shared_label_rate"]), case["sharedLabelRate"])

    def test_smith_adelic(self):
        for case in VECTORS["smithAdelic"]:
            r = smith_adelic_comparison(case["factors"], lam=case["lambda"])
            self.assertEqual(r["rank"], case["rank"])
            self.assertEqual(r["holds"], case["holds"])
            self.assertEqual([x["prime"] for x in r["per_prime"]], [x["prime"] for x in case["perPrime"]])
            for got, want in zip(r["per_prime"], case["perPrime"]):
                self.assertEqual(got["rank_mod_p"], want["rankModP"])
                self.near(got["denom"], want["denom"])
                self.near(got["loss"], want["loss"])
            for key, name in (("total_loss", "totalLoss"), ("jensen_bound", "jensenBound"), ("sharp_archimedean_bound", "sharpArchBound"), ("archimedean_bound", "archBound"), ("margin", "margin"), ("frobenius_norm", "frobenius")):
                self.near(r[key], case[name], f"{case['factors']} {name}")

    def test_two_layer(self):
        for case in VECTORS["twoLayer"]:
            r = unramified_two_layers(case["p"], case["m"])
            self.near(r["c_v"], case["c"])
            self.near(r["d_v"], case["d"])
            self.near(b_T(r["c_v"], r["d_v"], T=case["T"]), case["b"], str(case))

    def test_abc(self):
        for case in VECTORS["abc"]:
            r = abc_stats(case["a"], case["b"])
            self.assertEqual((r["c"], r["coprime"], r["gcd"], r["rad"]), (case["c"], case["coprime"], case["gcd"], case["rad"]))
            self.near(r["c_over_rad"], case["cOverRad"])
            self.near(r["quality"], case["quality"])

    def test_rectangular_exponent(self):
        for case in VECTORS["rectangularExponent"]:
            self.near(rectangular_exponent(case["a"], case["b"], case["c"]), case["omega"], str(case))

    def test_two_error_bound(self):
        for case in VECTORS["twoErrorBound"]:
            r = two_error_stability_bound(case["diamS"], case["deltaS"], case["log2DY"], case["relLNorm"], case["b"], case["q"], copies=case["copies"])
            self.near(r["alpha"], case["alpha"])
            self.near(r["beta"], case["beta"])
            self.near(r["per_copy_loss_bound"], case["perCopyLossBound"])
            self.near(r["total_loss_bound"], case["totalLossBound"])


if __name__ == "__main__":
    unittest.main()
