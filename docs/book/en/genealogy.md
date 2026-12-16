# Genealogy & Originality: From Strassen's Spectrum to ATG

Arithmetic Tensor Geometry (ATG) emerged across November–December 2026 inside OpenAI's public `openai/math` repository (Families 379, 382, 383, 384, and 385), powering claimed resolutions of the matrix multiplication exponent $\omega = 9/4$, Schanuel's conjecture, effective $abc$, truncated Vojta inequalities, the Extended Riemann Hypothesis (ERH), and Beal's conjecture.

Evaluating what is genuinely original requires separating **inherited human mathematical foundations** from **new mid- and high-level structures introduced by the model**.

## Five Human Mathematical Foundations

Inspecting the bibliographies of the six foundational preprints shows that every low-level building block rests on deep human literature:

| Lineage | Key References Cited in `openai/math` | Ingredients Supplied to ATG |
|---|---|---|
| **Asymptotic Spectrum of Tensors** | V. Strassen (1987–1991); Christandl–Vrana–Zuiddam (2019, 2023, 2025); Wigderson–Zuiddam (2026); H. Hirai (2025); Sakabe–Doğan–Walter / Alman–Li–Pratt / Botero et al. (2026) | Asymptotic restriction, spectral points, support and quantum functionals, graph tensors, and convex optimization on Hadamard manifolds. |
| **Nonpositive Curvature & Convex Geometry** | Bridson–Haefliger (1999); Mendel–Naor (2013–2015); Lang–Schroeder (1997); Schneider (1996, 2014); Bryant–Tupper | $\mathrm{CAT}(0)$ metric geometry, nonlinear spectral calculus (bounded-degree port graphs), and normalized mean width of convex bodies. |
| **Algorithms-to-Lower-Bounds & Crossing Decompositions** | Ryan Williams (2013); AKS / Batcher / Beneš / Leighton sorting networks; Oct–Nov 2026 ETH refutations (OpenAI & Anthropic Claude) and K. Khoruzhii's crossing decompositions | Diagonalization from fast compression to circuit lower bounds, plus exterior/Clifford crossing decompositions that force quadrilateral curvature bounds. |
| **Diophantine Heights & Adelic Vector Bundles** | Classical product formula; Bombieri–Gubler; Gaudron–Rémond (2012) tensor slopes; Roth / Ridout / Schmidt / Schlickewei | Projective heights, adelic Hermitian tensor-product minima, and $p$-adic subspace inequalities. |
| **Hodge Theory & Finite-Field Multiplicity** | Griffiths (1968); Schmid (1973); Fontaine / Fargues–Fontaine ($A_{\mathrm{inf}}$); Stepanov (1969) / Bombieri (1974) | Variations of Hodge structure, $p$-adic period evaluation $\theta: A_{\mathrm{inf}} \to O_{\mathbb{C}_p}$, and Frobenius vanishing multiplicities on curves. |

## Five Genuine Structural Inventions

Mathematical originality rarely means working without citations; it means constructing **new conceptual objects and backbone theorems** that connect previously disjoint fields:

1. **Placed Tensors & Existence of Spectral Flats (Nov 24)**: Continuously embedding tensor legs at sites of a real Hilbert space, proving existence of finite-dimensional Euclidean spectral flats over every field, pinning shared-bit costs to normalized mean width $W(S)$, and proving $\mathrm{CAT}(0)$ nonpositive curvature for complete spectral spaces.
2. **Two-Error Stability for Planar Spectral Bounds (Dec 11)**: Breaking the exact/Zariski-closure barrier of algebraic complexity by proving planar spectral lower bounds survive simultaneous archimedean norm error and arbitrarily large $2$-adic congruence error.
3. **Adelic Comparison Theorem — a Higher-Order Product Formula (Dec 11 & 14)**: Replacing missing determinants and Smith forms for order $\ge 3$ tensors with local tensor functionals whose direct sums follow $\operatorname{soft}_{W(S)}$, yielding a global inequality between expected prime-wise spectral losses and archimedean height, plus a transport-energy metric for Hodge filtrations.
4. **Fontaine $A_{\mathrm{inf}}$ Two-Layer Probes & Absolute Spectral Height (Dec 14)**: Combining simultaneous adelic comparison with first-order arithmetic lifts $∂t$ in $A_{\mathrm{inf}}$ to suppress simple zeros ($m=1$) and isolate high-multiplicity primes ($m \ge 2$), reducing Beal's counterexample bound from a six-fold tower to $M < 2^{57}$.
5. **Tensor Stepanov–Bombieri for ERH (Dec 12)**: Introducing an auxiliary prime $q$ with Frobenius shadow $b^m \equiv b \pmod{q}$ and replacing Vandermonde determinants by placed tensors to execute Stepanov's multiplicity method over $\mathbb{Z}$.

## Scope of This Repository

Following OmniCAS's cryptography lab model, this repository organizes ATG into readable bilingual theory chapters, standalone mechanism breakdowns, deterministic Python verifiers (`atglab/`), an interactive browser lab, and a disciplined third-party Lean 4 audit ledger.
