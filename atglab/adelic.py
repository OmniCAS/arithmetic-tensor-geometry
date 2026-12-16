"""Adelic comparison inequality for integer matrices (Smith normal form prototype)
and scalar product-formula specialization.

Directly models Section 1 of OpenAI's 'Simultaneous adelic comparison and
arithmetic tensor geometry' (December 14, 2026):
  For a rank-q integer matrix T with nonzero Smith factors d_1,...,d_q and
  scale lambda > 0:
    sum_p log( q / sum_{j=1}^q |d_j|_p^lambda ) <= lambda * log ||T||_F.
"""

from __future__ import annotations

import math
from typing import Dict, List, Sequence


def prime_factorization(n: int) -> Dict[int, int]:
    """Return prime factorization {p: v_p(|n|)} for nonzero integer n."""
    if n == 0:
        raise ValueError("Zero has no finite prime factorization.")
    m = abs(int(n))
    factors: Dict[int, int] = {}
    d = 2
    while d * d <= m:
        while m % d == 0:
            factors[d] = factors.get(d, 0) + 1
            m //= d
        d = 3 if d == 2 else d + 2
    if m > 1:
        factors[m] = factors.get(m, 0) + 1
    return factors


def padic_abs(n: int, p: int) -> float:
    """Standard p-adic absolute value |n|_p = p^{-v_p(n)}."""
    if n == 0:
        return 0.0
    m = abs(int(n))
    v = 0
    while m % p == 0:
        m //= p
        v += 1
    return float(p) ** (-v)


def smith_adelic_comparison(
    smith_factors: Sequence[int],
    lam: float = 1.0,
    frobenius_norm: float | None = None,
) -> dict:
    """Evaluate the adelic Smith rank-drop inequality for nonzero Smith factors.

    If frobenius_norm is omitted, uses the Frobenius norm of diag(d_1,...,d_q),
    i.e., sqrt(sum_j d_j^2), which is the minimal Frobenius norm achievable for
    a diagonal realization of the Smith factors.
    """
    if not smith_factors:
        raise ValueError("Provide at least one nonzero Smith factor.")
    if lam <= 0.0:
        raise ValueError("Scale lambda must be strictly positive.")
    factors = [abs(int(d)) for d in smith_factors]
    if any(d == 0 for d in factors):
        raise ValueError("All Smith factors must be nonzero.")

    q = len(factors)
    primes = sorted({p for d in factors for p in prime_factorization(d)})
    per_prime: List[dict] = []
    total_loss = 0.0
    for p in primes:
        denom = sum(padic_abs(d, p) ** lam for d in factors)
        loss = math.log(q / denom)
        rank_mod_p = sum(1 for d in factors if d % p != 0)
        per_prime.append(
            {
                "prime": p,
                "denom": denom,
                "loss": loss,
                "rank_mod_p": rank_mod_p,
                "log_rank_drop_limit": (
                    math.log(q / rank_mod_p) if rank_mod_p > 0 else float("inf")
                ),
            }
        )
        total_loss += loss

    frob = (
        float(frobenius_norm)
        if frobenius_norm is not None
        else math.sqrt(sum(d * d for d in factors))
    )
    arch_bound = lam * math.log(frob)
    return {
        "rank": q,
        "smith_factors": factors,
        "lambda": lam,
        "frobenius_norm": frob,
        "per_prime": per_prime,
        "total_loss": total_loss,
        "archimedean_bound": arch_bound,
        "margin": arch_bound - total_loss,
        "holds": total_loss <= arch_bound + 1e-12,
    }


def scalar_product_formula_check(c: int, lam: float = 1.0) -> dict:
    """Special case q=1: total adelic loss equals lambda * log(|c|) identically."""
    res = smith_adelic_comparison([c], lam=lam, frobenius_norm=abs(c))
    res["exact_equality_error"] = abs(res["total_loss"] - res["archimedean_bound"])
    return res
