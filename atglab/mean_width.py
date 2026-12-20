"""Planar convex-hull normalized mean width, soft_w direct-sum functional,
and the CAT(0) tripod geometry for matrix multiplication (omega = 9/4).
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
from typing import Iterable, List, Sequence, Tuple

Point2D = Tuple[float, float]


def _cross(o: Point2D, a: Point2D, b: Point2D) -> float:
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])


def _dist(a: Point2D, b: Point2D) -> float:
    return math.hypot(a[0] - b[0], a[1] - b[1])


def convex_hull_2d(points: Sequence[Point2D]) -> List[Point2D]:
    """Andrew's monotone chain 2D convex hull in counter-clockwise order."""
    pts = sorted(set((float(x), float(y)) for x, y in points))
    if len(pts) <= 1:
        return pts

    lower: List[Point2D] = []
    for p in pts:
        while len(lower) >= 2 and _cross(lower[-2], lower[-1], p) <= 0.0:
            lower.pop()
        lower.append(p)

    upper: List[Point2D] = []
    for p in reversed(pts):
        while len(upper) >= 2 and _cross(upper[-2], upper[-1], p) <= 0.0:
            upper.pop()
        upper.append(p)

    return lower[:-1] + upper[:-1]


def hull_perimeter(points: Sequence[Point2D]) -> float:
    """Perimeter of the 2D convex hull (counting a segment twice)."""
    hull = convex_hull_2d(points)
    n = len(hull)
    if n <= 1:
        return 0.0
    if n == 2:
        return 2.0 * _dist(hull[0], hull[1])
    return sum(_dist(hull[i], hull[(i + 1) % n]) for i in range(n))


def mean_width_2d(points: Sequence[Point2D]) -> float:
    """Normalized mean width W(S) in R^2: half the convex hull perimeter.

    Matches the convention in 'Euclidean geometry in the asymptotic spectrum
    of tensors' and 'Simultaneous adelic comparison':
      - singleton -> 0
      - pair {u, v} -> ||u - v||
      - polygon -> perimeter(conv(S)) / 2
    """
    return 0.5 * hull_perimeter(points)


def monte_carlo_mean_width_2d(
    points: Sequence[Point2D], samples: int = 20000, seed: int = 42
) -> float:
    """Estimate W(S) = sqrt(2*pi) * E[max_{s in S} <g, s>] via Gaussian g."""
    if not points:
        return 0.0
    rng = random.Random(seed)
    total = 0.0
    for _ in range(samples):
        gx = rng.gauss(0.0, 1.0)
        gy = rng.gauss(0.0, 1.0)
        total += max(gx * x + gy * y for x, y in points)
    return math.sqrt(2.0 * math.pi) * (total / samples)


def pairwise_wire_sum(points: Sequence[Point2D]) -> float:
    """Sum of Euclidean lengths of all pairwise edges (e.g., 3 wires on a triangle)."""
    n = len(points)
    total = 0.0
    for i in range(n):
        for j in range(i + 1, n):
            total += _dist(points[i], points[j])
    return total


def soft_w(values: Iterable[float], w: float) -> float:
    """Direct-sum aggregation from 'Simultaneous adelic comparison', Section 1.1:

      soft_w(a_1,...,a_m) = w * log(sum_j exp(a_j / w))   for w > 0,
      soft_0(a_1,...,a_m) = max_j a_j,

    with exp(-inf) = 0 and log(0) = -inf. Entries equal to -inf (zero tensors)
    are ignored; an empty or all -inf input returns -inf; +inf dominates.
    """
    if not (w >= 0.0):
        raise ValueError("Temperature width w must be nonnegative.")
    vals = [float(v) for v in values]
    if any(math.isnan(v) for v in vals):
        raise ValueError("soft_w values must be numbers.")
    finite = [v for v in vals if v != float("-inf")]
    if not finite:
        return float("-inf")
    m = max(finite)
    if w == 0.0 or math.isinf(m):
        return m
    shifted_sum = sum(math.exp((v - m) / w) for v in finite)
    return m + w * math.log(shifted_sum)


def min_shared_label_rate(perimeter: Fraction, omega: Fraction) -> Fraction:
    """Least shared-label rate compatible with an exponent omega.

    For any price, a rank-r decomposition of the matrix multiplication tensor
    T_n gives  perimeter * log n <= D * log r  ('The matrix multiplication
    exponent is nine fourths', Section 1.3). Letting n grow along tensor powers
    turns log r / log n into omega, hence  D >= perimeter / omega.
    With perimeter 6 and omega = 9/4 this is D >= 8/3.
    """
    perimeter, omega = Fraction(perimeter), Fraction(omega)
    if perimeter <= 0 or omega <= 0:
        raise ValueError("Perimeter and omega must be positive.")
    return perimeter / omega


def tripod_matrix_exponent(
    arm_length: Fraction = Fraction(1, 1),
    unit_shared_label_rate: Fraction = Fraction(8, 3),
) -> dict:
    """Ratio perimeter / shared-label rate at the three tips of an equal-arm tripod.

    Tips are pairwise 2*arm_length apart (geodesics pass through the centre), so
    the perimeter is 6*arm_length. Prices are homogeneous of degree one under
    dilation, so the shared-label rate is unit_shared_label_rate * arm_length and
    the ratio does not depend on arm_length.

    The paper's statement is conditional: *if* the rate on the unit tripod is 8/3,
    the ratio is 6 / (8/3) = 9/4, and under a strict saving omega < 9/4 such a
    tripod cannot occur. 8/3 is exactly min_shared_label_rate(6, 9/4). This
    function only performs that arithmetic; it does not derive the rate.
    Any Euclidean flat has rate = perimeter / 2 and therefore ratio 2.
    """
    arm_length = Fraction(arm_length)
    unit_shared_label_rate = Fraction(unit_shared_label_rate)
    if arm_length <= 0 or unit_shared_label_rate <= 0:
        raise ValueError("Arm length and unit rate must be positive.")
    pairwise_dist = 2 * arm_length
    perimeter = 3 * pairwise_dist
    shared_label_rate = unit_shared_label_rate * arm_length
    return {
        "arm_length": arm_length,
        "pairwise_distance": pairwise_dist,
        "perimeter": perimeter,
        "shared_label_rate": shared_label_rate,
        "tripod_lower_bound": perimeter / shared_label_rate,
        "euclidean_flat_bound": Fraction(2, 1),
    }


def rectangular_exponent(a: float, b: float, c: float) -> float:
    """Rectangular matrix multiplication exponent omega(F; a, b, c) from openai/math lean/docs/379.md.

    Sort positive weights a, b, c in decreasing order x >= y >= z > 0. Then
      omega(a, b, c) = x + y + [max(0, (x + y) * z - x * y)]^2 / (4 * x * y * z).

    Key checks:
      - omega(1, 1, 1) = 9/4 = 2.25
      - omega(1, 1, t) = 2 iff 0 < t <= 1/2 (dual exponent alpha = 1/2)
      - symmetric in (a, b, c) and homogeneous of degree 1
    """
    vals = [float(a), float(b), float(c)]
    if any(not math.isfinite(v) or v <= 0.0 for v in vals):
        raise ValueError("Weights a, b, c must be finite positive numbers.")
    x, y, z = sorted(vals, reverse=True)
    excess = max(0.0, (x + y) * z - x * y)
    return x + y + (excess * excess) / (4.0 * x * y * z)


def two_error_stability_bound(
    diam_s: float,
    delta_s: float,
    log2_d_y: float,
    rel_l_norm: float,
    b: int,
    q: int,
    copies: int = 1,
) -> dict:
    """Quantitative two-error stability bound from 'Arithmetic tensor geometry' Eq. (1) and Cor. 1.

    For Y^{otimes n} = Z_n + G_n + L_n with Z_n in 2^{-b} Z, G_n in 2^q Z:
      alpha = log_2(1 + 3 * ||L_n||_F / ||Y||_F^n)
      beta  = b / (b + q)
      (P(Y^{otimes n}) - P(Z_n)) / n <= ((alpha + beta) * diam(S) * log_2(D_Y) + (Delta(S) * log_2 3) / n) / (1 - alpha - beta)
    valid whenever alpha + beta < 1.
    """
    if isinstance(b, bool) or not isinstance(b, int) or b < 0:
        raise ValueError("Denominator bits b must be a nonnegative integer.")
    if isinstance(q, bool) or not isinstance(q, int) or q < 1:
        raise ValueError("Congruence bits q must be a positive integer.")
    if isinstance(copies, bool) or not isinstance(copies, int) or copies < 1:
        raise ValueError("Tensor power copies n must be a positive integer.")
    diam_s, delta_s, log2_d_y, rel_l_norm = float(diam_s), float(delta_s), float(log2_d_y), float(rel_l_norm)
    if any(not math.isfinite(v) or v < 0.0 for v in (diam_s, delta_s, log2_d_y, rel_l_norm)):
        raise ValueError("diam_s, delta_s, log2_d_y, and rel_l_norm must be finite and nonnegative.")
    alpha = math.log2(1.0 + 3.0 * rel_l_norm)
    beta = b / (b + q)
    if alpha + beta >= 1.0:
        raise ValueError("Two-error stability requires alpha + beta < 1.")
    per_copy = ((alpha + beta) * diam_s * log2_d_y + (delta_s * math.log2(3.0)) / copies) / (1.0 - alpha - beta)
    return {
        "alpha": alpha,
        "beta": beta,
        "copies": copies,
        "per_copy_loss_bound": per_copy,
        "total_loss_bound": per_copy * copies,
    }


def steiner_tree_3(points: Sequence[Point2D]) -> dict:
    """Shortest tree joining three points of the plane (Fermat-Torricelli).

    If some angle of the triangle is at least 120 degrees, or two points coincide,
    the tree consists of the two sides at that vertex ("hub_vertex" is its index).
    Otherwise the hub is the Fermat point, where the three segments meet at 120
    degrees ("hub_vertex" is -1). Mirrors steinerTree3 in web/lab-core.js.
    """
    if len(points) != 3:
        raise ValueError("Provide exactly three points.")
    P = [(float(x), float(y)) for x, y in points]
    if any(not math.isfinite(v) for pt in P for v in pt):
        raise ValueError("Points must have finite coordinates.")
    for i in range(3):
        j, k = (i + 1) % 3, (i + 2) % 3
        u, w, opp = _dist(P[i], P[j]), _dist(P[i], P[k]), _dist(P[j], P[k])
        if u < 1e-12 or w < 1e-12 or (u * u + w * w - opp * opp) / (2 * u * w) <= -0.5 + 1e-12:
            return {"hub": P[i], "hub_vertex": i, "length": u + w}

    def apex(i: int, j: int, k: int) -> Point2D:
        mx, my = (P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2
        dx, dy = P[j][0] - P[i][0], P[j][1] - P[i][1]
        h = math.sqrt(3) / 2
        c1, c2 = (mx - dy * h, my + dx * h), (mx + dy * h, my - dx * h)
        return c1 if _dist(c1, P[k]) > _dist(c2, P[k]) else c2

    e0, e1 = apex(1, 2, 0), apex(2, 0, 1)
    d0 = (e0[0] - P[0][0], e0[1] - P[0][1])
    d1 = (e1[0] - P[1][0], e1[1] - P[1][1])
    den = d0[0] * d1[1] - d0[1] * d1[0]
    s = ((P[1][0] - P[0][0]) * d1[1] - (P[1][1] - P[0][1]) * d1[0]) / den
    hub = (P[0][0] + s * d0[0], P[0][1] + s * d0[1])
    return {"hub": hub, "hub_vertex": -1, "length": sum(_dist(pt, hub) for pt in P)}


def placement_quantities(points: Sequence[Point2D]) -> dict:
    """Readouts of a three-point placement: wires, perimeter, diameter, Steiner tree, mean width."""
    tree = steiner_tree_3(points)
    A, B, C = [(float(x), float(y)) for x, y in points]
    wires = [_dist(A, B), _dist(B, C), _dist(C, A)]
    perimeter = sum(wires)
    width = mean_width_2d([A, B, C])
    return {
        "wires": wires,
        "perimeter": perimeter,
        "diam": max(wires),
        "tree_length": tree["length"],
        "hub": tree["hub"],
        "hub_vertex": tree["hub_vertex"],
        "mean_width": width,
        "ratio": perimeter / width if width > 0 else float("nan"),
    }


def tripod_quantities(arms: Sequence[float]) -> dict:
    """Tripod with arm lengths alpha, beta, gamma >= 0.

    Wires are the pairwise sums, the perimeter is 2(alpha+beta+gamma), the shared rate
    D lies between the largest wire and alpha+beta+gamma, and
    D* = (alpha+beta+gamma) - (1/alpha + 1/beta + 1/gamma)^{-1}, the reciprocal term
    being zero when an arm is zero. Mirrors tripodQuantities in web/lab-core.js.
    """
    if len(arms) != 3:
        raise ValueError("Provide three arm lengths.")
    a = [float(x) for x in arms]
    if any(not math.isfinite(x) or x < 0 for x in a):
        raise ValueError("Arm lengths must be finite and nonnegative.")
    al, be, ga = a
    wires = [al + be, be + ga, ga + al]
    total = al + be + ga
    harmonic = 0.0 if any(x == 0 for x in a) else 1.0 / (1.0 / al + 1.0 / be + 1.0 / ga)
    d_star = total - harmonic
    return {
        "arms": a,
        "wires": wires,
        "perimeter": 2 * total,
        "lower": max(wires),
        "upper": total,
        "d_star": d_star,
        "ratio_at_d_star": 2 * total / d_star if d_star > 0 else float("nan"),
        "ratio_at_upper": 2.0 if total > 0 else float("nan"),
    }
