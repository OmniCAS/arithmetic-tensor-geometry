# VP ≠ VNP over every field: the metric pricing route

This preprint addresses Valiant's algebraic version of P versus NP. It claims to prove that over every field, arithmetic circuits computing the Hamiltonian cycle polynomial, and outside characteristic 2 those computing the permanent, need more than $m^{c(\log m)^{1/3}}$ gates, so that VP ≠ VNP; approximating circuits obey the same bound. It was released by Anthropic under the name Claude, as Hexagon 2611.00954v1, dated 23 November 2026, and the same folder holds a Lean 4 formalization. The paper notes that this does not settle P versus NP: algebraic circuits must be correct on all inputs from the field and its extensions, so the bound does not apply to Boolean circuits. Section 2 of [Appendix E](#/read/claude-line) of this book already compares the paper's axioms with the price theorem of this book in detail; this page is a self-contained introduction to the paper.

## Problem and background

On this page $\log=\log_2$, and $𝕜$ denotes the field of coefficients.

**Definition 1.1 (permanent and Hamiltonian cycle polynomial).** For an $m\times m$ matrix of variables $(x_{i,j})$, $\mathrm{PERM}_m=\sum_{\sigma\in S_m}\prod_ix_{i,\sigma(i)}$; $\mathrm{HC}_m$ is the same sum taken only over the $(m-1)!$ $m$-cycles in $S_m$.

**Definition 1.2 (arithmetic circuit).** An arithmetic circuit over a commutative ring $R$ is a list of polynomials, each of which is a variable, a constant from $R$, or the sum or product of two earlier entries; its size is the length of the list. VP and VNP are defined in Valiant's usual way.

**Definition 1.3 (approximating circuit).** Let $𝕜((\varepsilon))$ be the field of formal Laurent series. A circuit over $𝕜((\varepsilon))$ approximates a polynomial $f$ over $𝕜$ if it computes a polynomial of the form $f+\varepsilon g$, where all coefficients of $g$ lie in $𝕜[[\varepsilon]]$. The class defined like VP with approximating circuits in place of circuits is the closure of VP.

The permanent is VNP-complete over fields of characteristic other than 2, and the Hamiltonian cycle polynomial is VNP-complete over every field, so whether VP equals VNP is equivalent to whether these two families have circuits of polynomial size. The prior state listed in the paper: for general arithmetic circuits the best lower bound for an explicit polynomial was the $Ω(n\log d)$ of Strassen and of Baur–Strassen, and no lower bound of order larger than $m^2\log m$ was known for $\mathrm{PERM}_m$; upper bounds are exponential, of the form $2^{O(m)}$. The classical lower bound on the determinantal complexity of the permanent is quadratic in $m$; the paper mentions that a 2026 OpenAI manuscript with a Lean development announced a cubic lower bound.

## Main results

**Theorem 2.1 (main theorem, preprint Theorem 1.1).** There is an absolute constant $c>0$ such that for every $p$, zero or prime, there is $m_0$ with the following property: over every field of characteristic $p$ and for every $m\ge m_0$, every circuit for $\mathrm{HC}_m$, and every circuit for $\mathrm{PERM}_m$ if $p\ne2$, has more than $m^{c(\log m)^{1/3}}$ gates.

The paper does not claim that the exponent $1/3$ is optimal. In characteristic 2 the permanent equals the determinant, which has polynomial-size circuits, so the theorem does not apply to it there.

**Corollary 2.2 (preprint Corollary 1.2).** Over every field, VP is a proper subset of VNP.

**Theorem 2.3 (approximate computation, preprint Theorem 1.4).** Theorem 2.1 holds for circuits that approximate $\mathrm{HC}_m$, respectively $\mathrm{PERM}_m$. In particular, over every field VNP is not contained in the closure of VP.

**Theorem 2.4 (the two cases, preprint Theorem 2.2).** Over every field, at least one of the contracting hypothesis and the flat hypothesis of step 1 of the outline below holds. The paper does not know which one holds (even over the reals), nor does it show that they are mutually exclusive.

**Theorem 2.5 (the bounds in the two cases, preprint Theorems E.11 and K.7).** In the flat case there is $m_0$ such that for $m\ge m_0$ every circuit for $\mathrm{PERM}_m$ has more than $2^{(\log m)^{4/3}/1600^2}$ gates. In the contracting case there are $c>0$ and $m_0$ such that for $m\ge m_0$ it has more than $2^{c(\log m)^2/\log \log m}$ gates.

The weaker flat-case bound can be written $m^{(\log m)^{1/3}/1600^2}$, which gives the form of Theorem 2.1.

## Outline of the proof

1. **Spectral points and prices.** The paper follows Strassen's asymptotic spectrum but relaxes its axioms: a spectral point on a finite set $V$ is a function from $V$-tensors to the non-negative reals that is normalized and multiplicative and satisfies "if $s$ is a sum of restrictions, then $\phi(s)$ is at most the sum of the corresponding $\phi(t_j)$". Each spectral point induces a pseudometric $d_\phi$ on $V$ with values in $[0,1]$, given by its values on wires (identity-matrix tensors). A price is a pointwise limit of functions $c\,d_\phi$. The contracting hypothesis says that there are $\mu\ge2$ and $s^2<\mu$ such that in every price on $\mathrm{Mat}_\mu(\mathbb{F}_2)$ the mean squared distance of rank-$\mu$ translations is at most $s^2$ times that of rank-1 translations; the flat hypothesis says that every finite subset of a Euclidean space, with its metric, can be approximated arbitrarily well by prices. The precise statements are Definitions 2.1 and 2.2 of [Appendix E](#/read/claude-line).
2. **Common part.** A routing lemma through two hubs writes a tensor of rank at most $r$ across a split as a restriction of a product of wires, turning ranks into distances; an estimate for two crossing wires gives the Bruhat–Tits CN inequality for prices (preprint Theorem C.1), so every price is the pull-back of the metric of a space of nonpositive curvature. Hence every price satisfies $D(\mu)\le\sqrt{\mu}\,D(1)$.
3. **Theorem 2.4.** If the contracting hypothesis fails, compactness gives a price with $D(r)^2=r$, the averaged inequality is an equality throughout, and flat rectangles then fill a Euclidean cube, which gives the flat hypothesis. This step is not effective.
4. **The flat case.** An explicit form of Valiant's completeness theorem turns a circuit for the permanent into a circuit for the polynomial $f_{k,\ell}$ of a network of wires on the complete graph (with 5 times as many gates). A decomposition lemma splits the polynomial at every gate along balanced sets, so the coefficient tensor of $f_{k,\ell}$ is a sum of terms of rank at most the number $L$ of gates across balanced sets; under the flat hypothesis the parties are placed in a Euclidean space, the balanced sets cost about $k^{3/2}$ bits, and comparing lengths gives $\log L\ge\ell k^{3/2}/16$, with $k=r^2$, $\ell=100r$.
5. **The contracting case.** A Poincaré inequality gives laws, then a decomposition into tree networks, showing that computations can be cut at all scales; for the polynomial of weighted runs of a universal nondeterministic automaton, a small circuit would give an "accelerator", and a diagonal argument shows that there is none. This case uses no property of polynomials other than low degree.
6. **Extensions.** The appendices carry the argument over the reals to every field and to approximating circuits. The permanent enters the proof only in two places, by substitution, and only two steps look inside the circuit; the paper uses this to explain why the argument applies neither to the determinant nor to Boolean circuits.

## Relation to arithmetic tensor geometry

This paper is directly related to the book. It defines spectral points through restrictions and tensor products of tensors, cites Strassen's asymptotic spectrum and the survey of Wigderson–Zuiddam, and defines distances between parties as prices; but its spectral points are only required to be subadditive, not additive on direct sums, so the class is larger than the spectral points of the asymptotic spectrum in [Chapter 2](#/read/asymptotic-spectrum). The paper does not cite the OpenAI tensor-price preprints this book is based on and uses neither adelic comparison nor spectral heights. Proposition 2.11 of Appendix E shows that if the Euclidean price theorem of [Chapter 9](#/read/euclidean-price-theorem) ([379-1](#/papers/379-1) Theorem 1.1) holds, then the flat hypothesis holds over every field, and step 4 above then suffices for a lower bound of the form of Theorem 2.1; whether the contracting case also occurs remains unknown. [Chapter 12](#/read/exponents-circuits) of this book uses tensor prices for other exponents and circuit lower bounds, and the OpenAI paper on the same question is on [another page](#/read/rel-vp-vnp-openai).

## Status and verification

The paper has not been peer reviewed. Both the paper and the repository page state that the proofs were found and written by AI and that no human mathematician has checked the proofs, the statement file or the formalization. Except for Remark N.6 (the consequence of Theorem 2.3 for determinantal complexity), every numbered statement of the paper has a Lean counterpart proved from Mathlib and the three standard axioms; the toolchain is Lean 4.33.1 with Mathlib 0df444a; Comparator accepted these theorems against `Challenge.lean` and re-checked them with Lean's kernel and the independent kernel nanoda. `Statement.lean` imports only Mathlib and states Theorems 2.1 and 2.3 and Corollary 2.2; whether the statements say what is meant was judged only by AI readers. Appendix E records two later preprints that cite intermediate steps of this paper; the geometric part of one of them was checked by a human. The public material I read mentions no third-party mathematical review of the main proof.

## Source

Claude (Anthropic), *VP ≠ VNP over every field*, 23 November 2026, [https://github.com/anthropics/formal-math/tree/main/vp-vnp](https://github.com/anthropics/formal-math/tree/main/vp-vnp).
