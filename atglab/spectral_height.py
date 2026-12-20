"""Fontaine A_inf two-layer local spectral probes, b_T(c, d) bounds,
abc radical/quality statistics, and Beal r-full witness diagnostics.

Sources and how far each formula has been checked:
  - b_T(c, d) and the unramified layers (c_v, d_v): transcribed from 'Absolute
    spectral height inequalities on the projective line' (Dec 14, 2026),
    Theorem 1.1 and Section 1.1. The introduction of that paper is not in the
    local source cache used for this repository's review, so these two formulas
    are a finite model still to be re-checked line by line against the PDF.
  - r-full integers, P(T) and the Browkin-Brzezinski example: 'Beal's conjecture
    and primes of order three' (Dec 14, 2026), Section 1.1 (checked against the
    LaTeX introduction).
"""

from __future__ import annotations

import math
from typing import Dict, List

from .adelic import is_prime, prime_factorization


def unramified_two_layers(p: int, m: int) -> dict:
    """Compute unramified local layers (c_v, d_v) for t_v = p^m * u (u unit).

    In Fontaine's ring A_inf with partial t_v = m p^{m-1} u + p^m partial u:
      c_v = m * log(p)
      d_v = 0                 if m == 0
          = (m - 1) * log(p)  if m > 0 and p does not divide m
          = m * log(p)        if m > 0 and p divides m
    """
    if not is_prime(p):
        raise ValueError("p must be a prime number.")
    if isinstance(m, bool) or not isinstance(m, int) or m < 0:
        raise ValueError("Order m must be a nonnegative integer.")
    logp = math.log(p)
    c_v = m * logp
    if m == 0:
        d_v = 0.0
    elif m % p != 0:
        d_v = (m - 1) * logp
    else:
        d_v = m * logp
    return {
        "prime": p,
        "order": m,
        "c_v": c_v,
        "d_v": d_v,
        "b2": b_T(c_v, d_v, T=2.0),
        "b3": b_T(c_v, d_v, T=3.0),
    }


def b_T(c: float, d: float, T: float = 2.0) -> float:
    """Theorem 1.1 local contribution function:

      b_T(c, d) = d - (max(0, sqrt(T * max(0, d)) - sqrt(2c - d)))^2 / (T - 1)

    for T > 1, c >= 0, d <= c.
    """
    if not (T > 1.0):
        raise ValueError("Parameter T must satisfy T > 1.")
    if not (c >= 0.0) or d > c + 1e-12:
        raise ValueError("Require c >= 0 and d <= c.")
    d_pos = max(0.0, d)
    gap = max(0.0, math.sqrt(T * d_pos) - math.sqrt(max(0.0, 2.0 * c - d)))
    return d - (gap * gap) / (T - 1.0)


def radical(n: int) -> int:
    """Product of distinct prime divisors of nonzero integer n."""
    prod = 1
    for p in prime_factorization(n):
        prod *= p
    return prod


def abc_stats(a: int, b: int) -> dict:
    """Compute rad(abc), c/rad(abc), and abc quality q = log(c)/log(rad(abc)).

    The quality is only meaningful when the triple is coprime (see "coprime").
    """
    for value in (a, b):
        if isinstance(value, bool) or not isinstance(value, int) or value <= 0:
            raise ValueError("a and b must be positive integers.")
    c = a + b
    g = math.gcd(a, math.gcd(b, c))
    rad = radical(a * b * c)
    ratio = c / rad
    quality = math.log(c) / math.log(rad) if rad > 1 else float("inf")
    return {
        "a": a,
        "b": b,
        "c": c,
        "coprime": g == 1,
        "gcd": g,
        "rad": rad,
        "c_over_rad": ratio,
        "quality": quality,
        "primes": sorted(prime_factorization(a * b * c).keys()),
    }


def is_r_full(n: int, r: int) -> bool:
    """Return True iff every prime divisor of nonzero n has multiplicity >= r."""
    if n == 0:
        return False
    return all(exp >= r for exp in prime_factorization(n).values())


def primes_of_exact_order(n: int, order: int = 3, min_prime: int = 5) -> List[int]:
    """Primes p >= min_prime with v_p(n) == order (enters P(T) in Beal Thm 1.2)."""
    return sorted(
        p for p, exp in prime_factorization(n).items() if p >= min_prime and exp == order
    )


def check_primitive_sum_orders(t1: int, t2: int, t3: int) -> dict:
    """Inspect a primitive sum t1 + t2 + t3 = 0 for r-fullness and order-3 primes."""
    if t1 + t2 + t3 != 0:
        raise ValueError("Terms must satisfy t1 + t2 + t3 == 0.")
    pairwise_coprime = (
        math.gcd(abs(t1), abs(t2)) == 1
        and math.gcd(abs(t2), abs(t3)) == 1
        and math.gcd(abs(t1), abs(t3)) == 1
    )
    M = max(abs(t1), abs(t2), abs(t3))
    p_orders: Dict[str, List[int]] = {
        "t1": primes_of_exact_order(t1),
        "t2": primes_of_exact_order(t2),
        "t3": primes_of_exact_order(t3),
    }
    p_prod = 1
    for plist in p_orders.values():
        for p in plist:
            p_prod *= p
    return {
        "terms": (t1, t2, t3),
        "pairwise_coprime": pairwise_coprime,
        "max_abs": M,
        "all_3_full": all(is_r_full(t, 3) for t in (t1, t2, t3)),
        "all_4_full": all(is_r_full(t, 4) for t in (t1, t2, t3)),
        "order3_primes_ge5": p_orders,
        "P_product": p_prod,
    }


def gain_i2(x: float, c: float, d: float) -> float:
    """Second-order single-frequency gain I_2(x) = min{x, d, 2c - x}, for c >= 0 and d <= c."""
    if not (c >= 0.0) or d > c + 1e-12:
        raise ValueError("Require c >= 0 and d <= c.")
    return min(x, d, 2.0 * c - x)
