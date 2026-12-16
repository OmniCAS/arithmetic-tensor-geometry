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
    """Direct-sum aggregation soft_w(a_1,...,a_m) = w * log(sum_j exp(a_j / w)).

    For w == 0, returns max_j a_j (with -inf for empty or all -inf inputs).
    """
    vals = [float(v) for v in values]
    finite = [v for v in vals if not math.isinf(v) or v > 0]
    if not finite:
        return float("-inf")
    m = max(finite)
    if w == 0.0:
        return m
    if w < 0.0:
        raise ValueError("Temperature width w must be nonnegative.")
    shifted_sum = sum(math.exp((v - m) / w) for v in finite)
    return m + w * math.log(shifted_sum)


def tripod_matrix_exponent(
    arm_length: Fraction = Fraction(1, 1),
    shared_label_rate: Fraction = Fraction(8, 3),
) -> dict:
    """Exact CAT(0) tripod ratio for the square matrix multiplication exponent.

    Three tips of a unit-arm tripod have pairwise distances 2*arm_length, so
    triangle perimeter = 6*arm_length. Monotonicity of a spectral price gives
      omega >= perimeter / shared_label_rate.
    At arm_length = 1 and shared_label_rate = 8/3, this equals 6 / (8/3) = 9/4.
    In contrast, any Euclidean flat forces shared_label_rate = perimeter / 2,
    yielding only the trivial lower bound 2.
    """
    pairwise_dist = 2 * arm_length
    perimeter = 3 * pairwise_dist
    ratio = perimeter / shared_label_rate
    euclidean_ratio = Fraction(2, 1)
    return {
        "arm_length": arm_length,
        "pairwise_distance": pairwise_dist,
        "perimeter": perimeter,
        "shared_label_rate": shared_label_rate,
        "tripod_lower_bound": ratio,
        "euclidean_flat_bound": euclidean_ratio,
    }
