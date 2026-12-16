"""Reproducible computational tools for Arithmetic Tensor Geometry (ATG).

Standard-library-only implementations mirroring key constructions and finite
numerical models from Strassen's asymptotic spectrum, Euclidean / CAT(0)
tensor geometry, adelic Smith rank-drop comparison, and Fontaine A_inf
two-layer local spectral heights.
"""

from .mean_width import (
    convex_hull_2d,
    hull_perimeter,
    mean_width_2d,
    monte_carlo_mean_width_2d,
    pairwise_wire_sum,
    soft_w,
    tripod_matrix_exponent,
)
from .adelic import (
    prime_factorization,
    smith_adelic_comparison,
    scalar_product_formula_check,
)
from .spectral_height import (
    unramified_two_layers,
    b_T,
    abc_stats,
    is_r_full,
    primes_of_exact_order,
)

__all__ = [
    "convex_hull_2d",
    "hull_perimeter",
    "mean_width_2d",
    "monte_carlo_mean_width_2d",
    "pairwise_wire_sum",
    "soft_w",
    "tripod_matrix_exponent",
    "prime_factorization",
    "smith_adelic_comparison",
    "scalar_product_formula_check",
    "unramified_two_layers",
    "b_T",
    "abc_stats",
    "is_r_full",
    "primes_of_exact_order",
]
