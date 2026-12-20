# The Lean proof of the Riemann hypothesis and of GRH for Dirichlet L-functions

This item is a Lean 4 development whose final theorems state the Riemann hypothesis and the generalized Riemann hypothesis (GRH) for Dirichlet L-functions. In one sentence: Lean accepts proofs of these formal statements, and third parties have checked them by machine; there is no public written proof, and the mathematical content has not been reviewed. It cannot be read as "the Riemann hypothesis has been proved". It is credited to Levent Alpöge and Claude and was released on 20 November 2026 as a 4-page announcement and an archive of Lean source, which the Lean community then arranged into a public repository.

## Problem and background

**Definition 1.1 (Riemann zeta function and Riemann hypothesis).** The Riemann zeta function is the meromorphic continuation of $\sum_{n\ge1}n^{-s}$ to $\mathbb{C}$ minus $s=1$. The Riemann hypothesis says: if $\zeta(s)=0$ and $s$ is not a trivial zero $-2,-4,\ldots$, then $\mathrm{Re}\,s=1/2$. Mathlib defines this proposition as `RiemannHypothesis` and gives ζ a non-zero conventional value at $s=1$, so the extra condition $s\ne1$ in the statement changes nothing.

**Definition 1.2 (Dirichlet L-function and GRH).** For a Dirichlet character $\chi$ of modulus $N\ge1$, $L(s,\chi)$ is the analytic continuation of $\sum_{n\ge1}\chi(n)n^{-s}$; in Mathlib it is `DirichletCharacter.LFunction`, and for $N=1$ it is ζ. GRH for Dirichlet L-functions says that the zeros of $L(s,\chi)$ in the critical strip $0<\mathrm{Re}\,s<1$ all lie on $\mathrm{Re}\,s=1/2$.

**Definition 1.3 (formal statement and third-party machine check).** A formal statement is a proposition in a proof assistant written with the definitions of a given library only (here Mathlib). A third-party machine check means that someone other than the developers rebuilds the development, prints the axioms the theorems depend on, and rechecks the proof terms with independently implemented kernels or comparison checkers. A machine check shows that Lean accepts a proof; it does not show that a person has understood the proof.

Both propositions are classical conjectures of number theory with no previous proof. The statements of this development reach only Dirichlet L-functions; they do not cover Dedekind zeta functions, Hecke L-functions or general automorphic L-functions.

## Main results

`Main.lean` of the development has five final theorems, stated with Mathlib's definitions only (through `Statements.lean`, which imports only Mathlib). They are stated below in the sense "the development claims it, and Lean accepts it".

**Theorem 2.1 (Lean theorems `riemannHypothesis` and `riemannZeta_eq_zero_re`).** Mathlib's `RiemannHypothesis` holds; the second theorem writes out the same proposition: if $\zeta(s)=0$, $s$ is not $-2,-4,\ldots$ and $s\ne1$, then $\mathrm{Re}\,s=1/2$.

**Theorem 2.2 (Lean theorem `LFunction_ne_zero_of_half_lt_re`).** For every $N\ge1$ and every Dirichlet character $\chi$ of modulus $N$ (not necessarily primitive), if $\mathrm{Re}\,s>1/2$ and either $\chi$ is non-trivial or $s\ne1$, then $L(s,\chi)\ne0$.

**Theorem 2.3 (Lean theorems `LFunction_eq_zero_re` and `LFunction_eq_zero_re_of_isPrimitive`).** For every Dirichlet character $\chi$, if $0<\mathrm{Re}\,s<1$ and $L(s,\chi)=0$, then $\mathrm{Re}\,s=1/2$; the second theorem is the same statement restricted to primitive characters.

The Euler factors by which a non-primitive character differs from the corresponding primitive one vanish only on $\mathrm{Re}\,s=0$, so including non-primitive characters does not weaken the statement in the critical strip.

## Outline of the proof

There is no public written proof. What is public is a 4-page announcement, which gives only ideas and a timeline, and the Lean source. From the source one can read off only the top-level structure:

1. **The endgame.** Theorems 2.1 and 2.3 follow from Theorem 2.2: through the functional equations of ζ and of the completed L-functions, "no zeros in the right half-plane $\mathrm{Re}\,s>1/2$" implies that all zeros lie on the critical line. The files for this part import only Mathlib, and the argument is classical.
2. **The single deep input.** In the development, Theorem 2.2 comes from one statement made of three pieces: a weak local–global statement, a partial local Langlands statement, and a bound of window type. The mathematical proofs of these pieces exist only in the Lean code.
3. **Readers' reconstructions.** After the release, readers working with Claude wrote expository texts from the code, which trace the top-level reduction (the endgame, a Landau criterion with windows, averaging over characters) completely but trace four load-bearing arguments only at the level of statements; the ideas mentioned in the announcement were not clearly found in the parts traced. None of these reconstructions has been reviewed.

The development is very large: the original archive has 175,187 modules and about 17.37 million lines of Lean. Several intermediate statements of the development whose names come from classical theorems are in fact weakened forms or trivial propositions; this does not affect the correctness of the final theorems in the kernel's sense, but it means that intermediate names cannot be read as the classical theorems.

## Relation to arithmetic tensor geometry

[Chapter 20](#/read/dedekind-erh) of this book treats another route, OpenAI's: the extended Riemann hypothesis for Dedekind zeta functions, proved through arithmetic tensor geometry in a preprint with a written proof. That statement is wider than GRH for Dirichlet L-functions, and its method goes through tensor prices, adelic comparison and spectral heights. The public material on this development (the announcement, the source documentation, audit reports) does not mention the tensor price, the Euclidean geometry of the asymptotic spectrum of tensors, adelic comparison or spectral heights. There is no public methodological connection between the two, and the theorems of this book do not depend on this Lean development.

## Status and verification

There is no public written proof, and the mathematical content has not been reviewed. The formal facts that have been checked are these. The development as first released is pinned to the toolchain Lean v4.33.1 and Mathlib commit 0df444a (tag v4.33.1); it has no sorry and introduces no additional axioms, and the five theorems depend only on Lean's three standard axioms (propext, Classical.choice, Quot.sound). The final statements use only Mathlib's `RiemannHypothesis`, `riemannZeta` and `DirichletCharacter.LFunction`, and a static review found no redefinition or alias. The deep statements were checked by third parties by machine: Andrew Sutherland at MIT recorded a full build, a module-by-module kernel replay, checks by nanoda, lean4lean, con-leche and con-ron, and a comparison against the published statements; the Lean community then arranged the source into a public repository with a comparator configuration and verification notes. On 25 November a rewritten, expanded version was released in a follow-up repository, on Lean v4.35.0, and the MIT record of its checks has also finished. An independent audit project certified with comparator only the endgame (Theorem 2.2 implies Theorems 2.1 and 2.3) and did not reproduce the deep statements itself. What Lean checks is that these formal statements have proofs; it checks no human-readable argument.

## Source

Levent Alpöge and Claude, Lean 4 proof of the Riemann hypothesis and of GRH for Dirichlet L-functions, 20 November 2026, community repository [https://github.com/leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis).
