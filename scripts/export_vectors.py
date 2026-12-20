#!/usr/bin/env python3
"""Generate (or verify) the shared numerical vectors used by both implementations.

atglab/ is the reference implementation. This script evaluates it on a fixed list
of inputs and writes tests/fixtures/atg_vectors.json. The same file is replayed by
  - tests/test_vectors.py        (atglab still reproduces every value),
  - scripts/lab-core.test.mjs    (web/lab-core.js agrees to 1e-9),
  - scripts/site.test.mjs        (numbers shown in the SVG figures and worked examples).

Usage:
  python3 scripts/export_vectors.py            # rewrite the fixture
  python3 scripts/export_vectors.py --check    # fail if the committed fixture is stale
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from atglab import (  # noqa: E402
    determinantal_divisors,
    gain_i2,
    placement_quantities,
    rank_mod_p,
    smith_invariant_factors,
    tripod_quantities,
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
from atglab.spectral_height import b_T  # noqa: E402

FIXTURE = ROOT / "tests" / "fixtures" / "atg_vectors.json"
TOLERANCE = 1e-9

SQRT3_2 = math.sqrt(3.0) / 2.0
POINT_SETS = {
    "singleton": [[0.0, 0.0]],
    "unit-segment": [[0.0, 0.0], [1.0, 0.0]],
    "unit-triangle": [[0.0, 0.0], [1.0, 0.0], [0.5, SQRT3_2]],
    "unit-triangle-with-centroid": [[0.0, 0.0], [1.0, 0.0], [0.5, SQRT3_2], [0.5, SQRT3_2 / 3.0]],
    "collinear-three": [[0.0, 0.0], [1.0, 1.0], [3.0, 3.0]],
    "unit-square-with-duplicate": [[0.0, 0.0], [1.0, 0.0], [1.0, 1.0], [0.0, 1.0], [1.0, 1.0]],
    "3-4-5-triangle": [[0.0, 0.0], [4.0, 0.0], [0.0, 3.0]],
}
SOFT_CASES = [
    ([2.0, 2.0, 2.0], 1.5),
    ([1.0, 4.5, 2.0], 0.0),
    ([0.0, 0.0], 1.0),
    ([-3.0, 0.5, 0.25], 0.75),
    ([7.0], 2.0),
    ([0.0, 1.0, 2.0], 0.0),
    ([0.0, 1.0, 2.0], 0.25),
    ([0.0, 1.0, 2.0], 0.5),
    ([0.0, 1.0, 2.0], 1.0),
    ([0.0, 1.0, 2.0], 2.0),
    ([0.0, 1.0, 2.0], 4.0),
]
SMITH_CASES = [([1, 6, 36], 1.0), ([1, 12, 360], 1.0), ([1, 12, 360], 0.25), ([1, 12, 360], 4.0), ([2026], 0.5), ([1, 1, 1], 2.0), ([2, 3], 1.0)]
TWO_LAYER_CASES = [(5, m, T) for m in range(0, 6) for T in (2.0, 3.0)] + [(2, 2, 2.0), (2, 3, 2.0), (3, 3, 3.0), (7, 14, 2.5)]
ABC_CASES = [(1, 80), (3, 125), (1, 2400), (1, 4374), (2, 6436341), (6, 10), (1, 1)]
TRIPOD_CASES = [("1", "8/3"), ("5/2", "8/3"), ("1", "3")]
RECT_EXP_CASES = [
    (1.0, 1.0, 0.25),
    (1.0, 1.0, 0.5),
    (1.0, 1.0, 0.75),
    (1.0, 1.0, 1.0),
    (1.0, 1.0, 1.5),
    (1.0, 1.0, 2.0),
    (2.0, 3.0, 1.0),
]
TWO_ERROR_CASES = [
    (1.0, 1.5, 3.0, 0.01, 2, 20, 1),
    (1.0, 1.5, 3.0, 0.01, 2, 20, 10),
    (1.0, 1.5, 3.0, 0.01, 2, 20, 100),
    (1.0, 1.5, 3.0, 0.0, 0, 8, 1),
]


def build() -> dict:
    from fractions import Fraction

    mean_width = []
    for name, pts in POINT_SETS.items():
        tuples = [tuple(p) for p in pts]
        mean_width.append({
            "name": name,
            "points": pts,
            "hullSize": len(convex_hull_2d(tuples)),
            "perimeter": hull_perimeter(tuples),
            "meanWidth": mean_width_2d(tuples),
            "wireSum": pairwise_wire_sum(tuples),
        })

    smith = []
    for factors, lam in SMITH_CASES:
        r = smith_adelic_comparison(factors, lam=lam)
        smith.append({
            "factors": factors,
            "lambda": lam,
            "rank": r["rank"],
            "frobenius": r["frobenius_norm"],
            "perPrime": [{"prime": x["prime"], "denom": x["denom"], "loss": x["loss"], "rankModP": x["rank_mod_p"]} for x in r["per_prime"]],
            "totalLoss": r["total_loss"],
            "jensenBound": r["jensen_bound"],
            "sharpArchBound": r["sharp_archimedean_bound"],
            "archBound": r["archimedean_bound"],
            "margin": r["margin"],
            "holds": r["holds"],
        })

    two_layer = []
    for p, m, T in TWO_LAYER_CASES:
        r = unramified_two_layers(p, m)
        b = b_T(r["c_v"], r["d_v"], T=T)
        two_layer.append({"p": p, "m": m, "T": T, "c": r["c_v"], "d": r["d_v"], "b": b, "ratio": b / math.log(p)})

    abc = []
    for a, b in ABC_CASES:
        r = abc_stats(a, b)
        abc.append({"a": a, "b": b, "c": r["c"], "coprime": r["coprime"], "gcd": r["gcd"], "rad": r["rad"], "cOverRad": r["c_over_rad"], "quality": r["quality"]})

    tripod = []
    for arm, rate in TRIPOD_CASES:
        r = tripod_matrix_exponent(Fraction(arm), Fraction(rate))
        tripod.append({
            "armLength": float(Fraction(arm)), "unitRate": float(Fraction(rate)),
            "pairwiseDistance": float(r["pairwise_distance"]), "perimeter": float(r["perimeter"]),
            "sharedLabelRate": float(r["shared_label_rate"]), "ratio": float(r["tripod_lower_bound"]),
            "ratioExact": str(r["tripod_lower_bound"]),
        })

    rect_exp = [{"a": a, "b": b, "c": c, "omega": rectangular_exponent(a, b, c)} for a, b, c in RECT_EXP_CASES]
    two_err = []
    for diam_s, delta_s, log2_dy, rel_l, b_bits, q_bits, copies in TWO_ERROR_CASES:
        r = two_error_stability_bound(diam_s, delta_s, log2_dy, rel_l, b_bits, q_bits, copies=copies)
        two_err.append({
            "diamS": diam_s,
            "deltaS": delta_s,
            "log2DY": log2_dy,
            "relLNorm": rel_l,
            "b": b_bits,
            "q": q_bits,
            "copies": copies,
            "alpha": r["alpha"],
            "beta": r["beta"],
            "perCopyLossBound": r["per_copy_loss_bound"],
            "totalLossBound": r["total_loss_bound"],
        })

    return {
        "schemaVersion": 1,
        "generatedBy": "scripts/export_vectors.py (reference implementation: atglab/)",
        "tolerance": TOLERANCE,
        "meanWidth": mean_width,
        "softW": [{"values": vals, "w": w, "value": soft_w(vals, w)} for vals, w in SOFT_CASES],
        "tripod": tripod,
        "rectangularExponent": rect_exp,
        "twoErrorBound": two_err,
        "smithAdelic": smith,
        "twoLayer": two_layer,
        "abc": abc,
        **figure_vectors(),
    }

PLACEMENT_CASES = [
    ("unit-triangle", [[0.0, 0.0], [1.0, 0.0], [0.5, 0.8660254037844386]]),
    ("right-triangle-3-4-5", [[0.0, 0.0], [3.0, 0.0], [0.0, 4.0]]),
    ("obtuse-150", [[0.0, 0.0], [1.0, 0.0], [-0.8660254037844386, 0.5]]),
    ("collinear", [[0.0, 0.0], [1.0, 0.0], [3.0, 0.0]]),
    ("scalene", [[0.0, 0.0], [2.0, 0.3], [0.7, 1.9]]),
]
TRIPOD_ARM_CASES = [[1.0, 1.0, 1.0], [1.0, 2.0, 3.0], [0.5, 0.5, 2.0], [1.0, 1.0, 0.0], [2.5, 2.5, 2.5]]
SMITH_MATRIX_CASES = [
    [[2, 4, 4], [-6, 6, 12], [10, -4, -16]],
    [[1, 2], [3, 4]],
    [[2, 4], [6, 8]],
    [[6, 0, 0], [0, 10, 0], [0, 0, 15]],
    [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
    [[999, -1000, 997, 991], [983, 977, -971, 967], [953, 947, 941, -937], [-929, 919, 911, 907]],
]
GAIN_CASES = [(3.0, 2.0, x) for x in (0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0)] + [(2.0, 2.0, 1.5), (5.0, 1.0, 9.5)]


def figure_vectors() -> dict:
    placement = []
    for name, pts in PLACEMENT_CASES:
        r = placement_quantities(pts)
        placement.append({"name": name, "points": pts, "wires": r["wires"], "perimeter": r["perimeter"], "diam": r["diam"],
                          "treeLength": r["tree_length"], "hubVertex": r["hub_vertex"], "meanWidth": r["mean_width"]})
    tripod = []
    for arms in TRIPOD_ARM_CASES:
        r = tripod_quantities(arms)
        tripod.append({"arms": arms, "wires": r["wires"], "perimeter": r["perimeter"], "lower": r["lower"], "upper": r["upper"],
                       "dStar": r["d_star"], "ratioAtDStar": r["ratio_at_d_star"]})
    smith = []
    for m in SMITH_MATRIX_CASES:
        factors = smith_invariant_factors(m)
        primes = sorted({p for s in factors for p in range(2, 60) if s % p == 0 and all(p % q for q in range(2, p))})
        smith.append({"matrix": m, "divisors": determinantal_divisors(m), "factors": factors, "rank": len(factors),
                      "ranksModP": [{"p": p, "rank": rank_mod_p(m, p)} for p in (primes or [2])]})
    gain = [{"c": c, "d": d, "x": x, "value": gain_i2(x, c, d)} for c, d, x in GAIN_CASES]
    return {"placement": placement, "tripodQuantities": tripod, "smithMatrix": smith, "gainI2": gain}


def close(a, b, path="$"):
    """Structural equality with a numeric tolerance; returns a list of mismatch descriptions."""
    if isinstance(a, bool) or isinstance(b, bool) or isinstance(a, str) or isinstance(b, str):
        return [] if a == b else [f"{path}: {a!r} != {b!r}"]
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return [] if math.isclose(a, b, rel_tol=1e-12, abs_tol=1e-12) else [f"{path}: {a!r} != {b!r}"]
    if isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b):
            return [f"{path}: length {len(a)} != {len(b)}"]
        return [msg for i, (x, y) in enumerate(zip(a, b)) for msg in close(x, y, f"{path}[{i}]")]
    if isinstance(a, dict) and isinstance(b, dict):
        if a.keys() != b.keys():
            return [f"{path}: keys {sorted(a)} != {sorted(b)}"]
        return [msg for k in a for msg in close(a[k], b[k], f"{path}.{k}")]
    return [] if a == b else [f"{path}: {a!r} != {b!r}"]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="verify the committed fixture instead of writing it")
    args = parser.parse_args()
    payload = build()
    if args.check:
        if not FIXTURE.is_file():
            sys.exit(f"[vectors error] {FIXTURE.relative_to(ROOT)} is missing; run python3 scripts/export_vectors.py")
        problems = close(json.loads(FIXTURE.read_text(encoding="utf-8")), payload)
        if problems:
            for msg in problems[:20]:
                print(f"[vectors error] {msg}", file=sys.stderr)
            sys.exit("[vectors error] tests/fixtures/atg_vectors.json is out of date")
        n = sum(len(v) for v in payload.values() if isinstance(v, list))
        print(f"Vector check passed: {n} cases reproduce from atglab/.")
        return
    FIXTURE.parent.mkdir(parents=True, exist_ok=True)
    FIXTURE.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {FIXTURE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
