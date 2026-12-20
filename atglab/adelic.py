"""Adelic comparison inequality for integer matrices (Smith normal form prototype)
and scalar product-formula specialization.

Directly models Section 1 of OpenAI's 'Simultaneous adelic comparison and
arithmetic tensor geometry' (December 14, 2026):
  For a rank-q integer matrix T with nonzero Smith factors d_1,...,d_q and
  scale lambda > 0:
    sum_p log( q / sum_{j=1}^q |d_j|_p^lambda ) <= lambda * log ||T||_F.
"""

from __future__ import annotations

from itertools import combinations
import math
from typing import Dict, List, Sequence


def _as_int(value, what: str) -> int:
    """Accept exact integers only (bool and non-integral floats are rejected, never truncated)."""
    if isinstance(value, bool) or not isinstance(value, int):
        raise TypeError(f"{what} must be an integer, got {value!r}.")
    return value


def prime_factorization(n: int) -> Dict[int, int]:
    """Return prime factorization {p: v_p(|n|)} for nonzero integer n."""
    n = _as_int(n, "n")
    if n == 0:
        raise ValueError("Zero has no finite prime factorization.")
    m = abs(n)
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


def is_prime(n: int) -> bool:
    """Deterministic primality by trial division (teaching sizes only)."""
    if isinstance(n, bool) or not isinstance(n, int) or n < 2:
        return False
    return prime_factorization(n) == {n: 1}


def padic_valuation(n: int, p: int) -> int:
    """v_p(n) for a nonzero integer n and a prime p."""
    n = _as_int(n, "n")
    if n == 0:
        raise ValueError("v_p(0) is +infinity.")
    if not is_prime(p):
        raise ValueError("p must be prime.")
    m, v = abs(n), 0
    while m % p == 0:
        m //= p
        v += 1
    return v


def padic_abs(n: int, p: int) -> float:
    """Standard p-adic absolute value |n|_p = p^{-v_p(n)} (and |0|_p = 0)."""
    if _as_int(n, "n") == 0:
        return 0.0
    return float(p) ** (-padic_valuation(n, p))


def smith_adelic_comparison(
    smith_factors: Sequence[int],
    lam: float = 1.0,
    frobenius_norm: float | None = None,
) -> dict:
    """Evaluate the adelic Smith rank-drop inequality for nonzero Smith factors.

    If frobenius_norm is omitted, uses the Frobenius norm of the diagonal matrix
    diag(d_1,...,d_q), i.e. sqrt(sum_j d_j^2). Other integer matrices with the same
    Smith factors can have a smaller norm (diag(2, 3) has Smith factors (1, 6));
    use matrix_adelic_comparison to test the inequality on an actual matrix.

    The local losses only depend on the multiset of valuations v_p(d_j), so the
    divisibility chain d_1 | d_2 | ... is not required of the input.

    Besides the paper's bound lambda * log ||T||_F the result reports two
    elementary intermediate bounds (derived in this repository, see
    docs/REVIEW-AND-ROADMAP.md, Appendix A):
      jensen_bound            = (lambda / q) * log(d_1 ... d_q)      (Jensen, per prime)
      sharp_archimedean_bound = lambda * log(||T||_F / sqrt(q))      (Cauchy-Binet + AM-GM)
    with total_loss <= jensen_bound <= sharp_archimedean_bound <= archimedean_bound
    whenever frobenius_norm is the norm of an integer matrix with these Smith factors.
    """
    if not smith_factors:
        raise ValueError("Provide at least one nonzero Smith factor.")
    if not (lam > 0.0) or math.isinf(lam):
        raise ValueError("Scale lambda must be strictly positive and finite.")
    factors = [abs(_as_int(d, "Smith factor")) for d in smith_factors]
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
    if not (frob > 0.0):
        raise ValueError("Frobenius norm must be positive.")
    arch_bound = lam * math.log(frob)
    jensen_bound = (lam / q) * sum(math.log(d) for d in factors)
    return {
        "rank": q,
        "smith_factors": factors,
        "lambda": lam,
        "frobenius_norm": frob,
        "per_prime": per_prime,
        "total_loss": total_loss,
        "archimedean_bound": arch_bound,
        "jensen_bound": jensen_bound,
        "sharp_archimedean_bound": lam * math.log(frob / math.sqrt(q)),
        "margin": arch_bound - total_loss,
        "holds": total_loss <= arch_bound + 1e-12,
    }


def _det(rows: Sequence[Sequence[int]]) -> int:
    """Exact integer determinant by Laplace expansion (small matrices only)."""
    n = len(rows)
    if n == 0:
        return 1
    if n == 1:
        return rows[0][0]
    total = 0
    for j, entry in enumerate(rows[0]):
        if entry:
            minor = [row[:j] + row[j + 1:] for row in rows[1:]]
            total += (-1) ** j * entry * _det(minor)
    return total


def smith_invariant_factors(matrix: Sequence[Sequence[int]]) -> List[int]:
    """Nonzero Smith invariant factors s_1 | s_2 | ... | s_r of an integer matrix.

    Uses determinantal divisors: D_k = gcd of all k-by-k minors and s_k = D_k / D_{k-1}.
    Exponential in the size, which keeps the code obviously correct; limited to
    matrices with at most 6 rows and 6 columns.
    """
    rows = [list(row) for row in matrix]
    if not rows or not rows[0] or any(len(row) != len(rows[0]) for row in rows):
        raise ValueError("Matrix must be rectangular and nonempty.")
    for row in rows:
        for entry in row:
            _as_int(entry, "Matrix entry")
    n_rows, n_cols = len(rows), len(rows[0])
    if n_rows > 6 or n_cols > 6:
        raise ValueError("smith_invariant_factors is limited to 6x6 matrices.")
    divisors = [1]
    for k in range(1, min(n_rows, n_cols) + 1):
        g = 0
        for rsel in combinations(range(n_rows), k):
            for csel in combinations(range(n_cols), k):
                g = math.gcd(g, _det([[rows[i][j] for j in csel] for i in rsel]))
        if g == 0:
            break
        divisors.append(g)
    return [divisors[k] // divisors[k - 1] for k in range(1, len(divisors))]


def frobenius_norm(matrix: Sequence[Sequence[int]]) -> float:
    """Euclidean norm of the array of entries."""
    return math.sqrt(sum(entry * entry for row in matrix for entry in row))


def matrix_adelic_comparison(matrix: Sequence[Sequence[int]], lam: float = 1.0) -> dict:
    """Smith rank-drop comparison for an actual nonzero integer matrix.

    Computes the Smith factors of the matrix and evaluates the inequality with
    the matrix's own Frobenius norm, which is what the theorem states.
    """
    factors = smith_invariant_factors(matrix)
    if not factors:
        raise ValueError("The zero matrix has rank 0; the comparison needs rank q > 0.")
    return smith_adelic_comparison(factors, lam=lam, frobenius_norm=frobenius_norm(matrix))


def scalar_product_formula_check(c: int, lam: float = 1.0) -> dict:
    """Special case q=1: total adelic loss equals lambda * log(|c|) identically."""
    res = smith_adelic_comparison([c], lam=lam, frobenius_norm=abs(c))
    res["exact_equality_error"] = abs(res["total_loss"] - res["archimedean_bound"])
    return res


def determinantal_divisors(matrix: Sequence[Sequence[int]]) -> List[int]:
    """Nonzero determinantal divisors Delta_1, Delta_2, ...: gcd of all j-by-j minors."""
    factors = smith_invariant_factors(matrix)
    out, running = [], 1
    for s in factors:
        running *= s
        out.append(running)
    return out


def rank_mod_p(matrix: Sequence[Sequence[int]], p: int) -> int:
    """Rank over F_p of an integer matrix, by Gaussian elimination."""
    if not is_prime(p):
        raise ValueError("p must be prime.")
    A = [[_as_int(x, "Matrix entry") % p for x in row] for row in matrix]
    if not A or not A[0] or any(len(row) != len(A[0]) for row in A):
        raise ValueError("Matrix must be rectangular and nonempty.")
    rank = 0
    for c in range(len(A[0])):
        if rank == len(A):
            break
        pivot = next((i for i in range(rank, len(A)) if A[i][c]), None)
        if pivot is None:
            continue
        A[rank], A[pivot] = A[pivot], A[rank]
        inv = pow(A[rank][c], -1, p)
        A[rank] = [(x * inv) % p for x in A[rank]]
        for i in range(len(A)):
            if i != rank and A[i][c]:
                f = A[i][c]
                A[i] = [(x - f * y) % p for x, y in zip(A[i], A[rank])]
        rank += 1
    return rank
