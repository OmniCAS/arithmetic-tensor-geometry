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
    rectangular_exponent,
    soft_w,
    min_shared_label_rate,
    tripod_matrix_exponent,
    two_error_stability_bound,
    steiner_tree_3,
    placement_quantities,
    tripod_quantities,
)
from .adelic import (
    frobenius_norm,
    is_prime,
    matrix_adelic_comparison,
    padic_valuation,
    prime_factorization,
    smith_adelic_comparison,
    smith_invariant_factors,
    scalar_product_formula_check,
    determinantal_divisors,
    rank_mod_p,
)
from .spectral_height import (
    unramified_two_layers,
    b_T,
    gain_i2,
    abc_stats,
    check_primitive_sum_orders,
    is_r_full,
    primes_of_exact_order,
    radical,
)

__all__ = [
    "steiner_tree_3",
    "placement_quantities",
    "tripod_quantities",
    "determinantal_divisors",
    "rank_mod_p",
    "gain_i2",
    "convex_hull_2d",
    "hull_perimeter",
    "mean_width_2d",
    "monte_carlo_mean_width_2d",
    "pairwise_wire_sum",
    "rectangular_exponent",
    "soft_w",
    "min_shared_label_rate",
    "tripod_matrix_exponent",
    "two_error_stability_bound",
    "frobenius_norm",
    "is_prime",
    "matrix_adelic_comparison",
    "padic_valuation",
    "prime_factorization",
    "smith_adelic_comparison",
    "smith_invariant_factors",
    "scalar_product_formula_check",
    "unramified_two_layers",
    "b_T",
    "abc_stats",
    "check_primitive_sum_orders",
    "is_r_full",
    "primes_of_exact_order",
    "radical",
]
