# A counterexample to the invariant subspace problem on separable Hilbert space

This preprint addresses the invariant subspace problem on separable infinite-dimensional complex Hilbert space. It claims to construct a bounded operator on $\ell^2=\ell^2(\mathbb{N},\mathbb{C})$ whose only closed invariant subspaces are $\{0\}$ and $\ell^2$ itself, so that the problem has a negative answer. It was released by Anthropic under the name Claude; the paper's AI usage statement says the proof was produced on 14 November 2026, and the paper gives no separate release date. The same folder holds a Lean 4 formalization. The whole paper, references included, is 5 pages long.

## Problem and background

**Definition 1.1 (closed invariant subspace).** Let $H$ be a complex Hilbert space and $T$ a bounded linear operator on $H$. A closed linear subspace $M\subset H$ with $TM\subset M$ is a closed invariant subspace of $T$; $\{0\}$ and $H$ are called trivial.

**Definition 1.2 (invariant subspace problem).** The question is whether every bounded linear operator on a separable infinite-dimensional complex Hilbert space has a non-trivial closed invariant subspace.

**Definition 1.3 (block).** The paper calls a pair $(K,t)$, with $K$ a finite-dimensional complex Hilbert space of dimension $d\ge1$ and $t$ an operator on it, a block if $t^d=0$ and there is a cyclic vector $e$, that is, $e,te,\ldots,t^{d-1}e$ is a basis (not necessarily orthogonal). Write $I(t)=t^2\mathbb{C}[t]$ and $I_1(t)$ for its elements of norm at most 1.

The background given in the paper is as follows. On Banach spaces the answer is negative: Enflo and Read constructed bounded operators without non-trivial closed invariant subspaces, one of Read's examples on $\ell^1$; on the other hand, on the Argyros–Haydon space every bounded operator has a non-trivial closed invariant subspace. Lomonosov's theorem gives a non-trivial hyperinvariant subspace for every non-scalar operator commuting with a non-zero compact operator. On Hilbert space the problem has remained open. The paper also mentions that in 2023 preprints by Enflo and by Neville each announced a positive solution on Hilbert space, the opposite of the conclusion here.

## Main results

**Theorem 2.1 (preprint Theorem 1.1).** There is a bounded operator $T$ on $\ell^2=\ell^2(\mathbb{N},\mathbb{C})$ whose only closed invariant subspaces are $\{0\}$ and $\ell^2$. The operator constructed satisfies $‖T‖\le1$.

Since every separable infinite-dimensional complex Hilbert space is unitarily equivalent to $\ell^2$, Theorem 2.1 gives a negative answer to the invariant subspace problem on such spaces. The Lean formalization states this consequence separately as `not_ISP`.

## Outline of the proof

The proof has three parts: two lemmas, the construction of a tower, and a three-step argument by contradiction.

1. **Multipliers (Lemma 3.1).** For $d\ge1$ and $\tau\in(0,1]$ there are $D\ge2d+1$ and complex numbers $u_0=-1$, $u_{D-1}=1$, all others with $|u_j|\le\tau$, such that $\prod_j(1-u_jz)\equiv1 \pmod{z^d}$. The proof truncates the power series of $(1-w)^{-1/\nu}$ and controls the size of the roots by coefficient estimates.
2. **The step (Lemma 3.2).** Let $(K,t)$ be a block of dimension $d$ with $‖t‖+\tau\le1$. On the orthogonal sum $K^D$ of $D$ copies of $K$ the paper builds a block $(K^D,S)$ and $\mu>0$ with three properties: (a) $S$ differs in norm by at most $\tau$ from "$t$ acting in every copy"; (b) **Reach**: if vectors $v,w$ have norm at most 2 and the component of $v$ in copy 0 and that of $w$ in the last copy are large enough, some $A\in I_1(S)$ has $⟨Av,w⟩$ with real part at least $\mu$; (c) **Split**: for $A_\pm\in I_1(t)$ some $G\in I_1(S)$ is within $24L\tau$ of the operator acting by $A_-$ in copy 0, by $A_+$ in the last copy and by 0 elsewhere, where $L$ is a constant depending only on $t$. The construction sets $S=x+\varepsilon R$, where $x$ is $t$ acting in every copy and $R$ is a shift-like operator whose coefficients come from Lemma 3.1. $\mu$ is the minimum of a continuous function on a compact set.
3. **The tower (Section 4).** Starting from $K_0=\mathbb{C}$, $T_0=0$, repeated use of Lemma 3.2 gives blocks $(K_{n+1},T_{n+1})=(K_n^D,S)$, with $\tau_{n+1}$ chosen so small that the sum of the errors $\gamma_{n+1}=24L_n\tau_{n+1}$ is controlled by all earlier $\mu_m$. The map $b\mapsto([b]_0+[b]_{D-1})/\sqrt{2}$ embeds $K_n$ isometrically in $K_{n+1}$, and the completion of the union is unitarily equivalent to $\ell^2$. The $T_n$ extend to $\ell^2$, the extensions converge in norm, and the limit is $T$.
4. **The contradiction (Section 5).** Suppose $M$ is a non-trivial closed invariant subspace; take unit vectors $\xi\in M$ and $\zeta ⊥ M$, so that $⟨q(T)\xi,\zeta⟩=0$ for every polynomial $q$. The **Fibers** step projects down the tower level by level and uses Chebyshev's inequality to show that at least half of the projection paths meet the conditions of Reach, giving an averaged operator $C$ with $⟨Cv,w⟩$ of real part at least $\mu/2$. The **Splitting** step inducts on the level and uses Split to replace $C$, within error $\rho_N=\sum_{n<m\le N}\gamma_m$, by an element $A$ of $I_1(T_N)$. The **Limit** step writes $A$ as a polynomial in $T_N$ and replaces it by the same polynomial $q(T)$ in $T$, with total error below $\mu/4$; so $⟨q(T)\xi,\zeta⟩$ has positive real part, a contradiction.

The whole proof uses only standard tools such as finite-dimensional linear algebra, compactness and Chebyshev's inequality, and relies on no computation. Section 7 of the paper says that while writing the proof Claude read a construction from OpenAI's October 2026 result on hyperinvariant subspaces (as summarized in a survey by Xie) and took inspiration from it: both build an operator from shift-like blocks; there the blocks are separated by projections commuting with the operator, while here copies of a block are coupled by small perturbations.

## Relation to arithmetic tensor geometry

A search of the full text for tensor, asymptotic spectrum, price, adelic and height finds none of them. The notation $A\otimes1$ in the paper only means "$A$ acting in every copy". The paper cites neither the tensor price, nor the Euclidean geometry of the asymptotic spectrum of tensors, nor adelic comparison, nor spectral heights, and involves no number theory. This book has no chapter on operator theory; the two are unrelated.

## Status and verification

The paper has not been peer reviewed. It relies on no additional assumptions. The repository page says that the result was discovered by an internal Claude research model and that Anthropic researchers read and confirmed the argument and worked with Claude to improve the presentation. The Lean formalization was also written by Claude: `Statement.lean` imports only Mathlib and states the theorem on $\ell^2$ (`onL2`), the invariant subspace problem as usually posed (`ISP`) and its negation (`not_ISP`), and the existential form on an arbitrary separable infinite-dimensional complex Hilbert space; there is no sorry, no axiom is declared, and only the three standard axioms are used; the versions are Lean 4.34.1 and Mathlib commit d13f23b7. Section 6 of the paper says that besides Lean's own kernel, two external checkers of kernel exports, con-leche and con-ron, accepted the export of the main theorems; the repository's CI compares the statements with Comparator and re-checks the proofs with the independent kernel nanoda. `DEVIATIONS.md` lists the differences between the Lean proof and the paper, chiefly: the extended operators are not built, $T$ is taken as the strong limit of $T_nP_n$, the last estimate of the Limit step comes out as $2\delta_N$ where the paper has $\delta_N$, and $\mu$ in Reach comes from a finite subcover. Lean checks only the proofs; whether the statement file matches the paper is for the reader to judge.

## Source

Claude (Anthropic), *A counterexample to the invariant subspace problem on ℓ²*, November 2026, [https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces).
