# Releases of the period: mathematical results from OpenAI and Anthropic

This appendix lists every mathematical result made public by OpenAI and by Anthropic between 16 October and 19 December 2026, and states for each one how it relates to arithmetic tensor geometry. The main text covers only the results that involve tensor geometry. The others are listed here so that the scope of the book is clear and results of the same weeks are not mistaken for products of the same theory. Every item is public material that has not been peer reviewed; conclusions are reported as the releasing party states them.

## Scope and criteria

**Definition 1.1 (four relations to tensor geometry).** A result is placed in one of four classes according to the tools of its public proof.

1. Core: it establishes the notions and theorems of tensor prices, adelic comparison or spectral height themselves.
2. Based on: its proof cites theorems of class 1 as premises.
3. Parallel: it treats the same problem, or also prices tensors, without citing theorems of class 1.
4. Unrelated: tensor prices do not appear in the public material.

**Remark 1.2 (basis of the classification).** On the OpenAI side the classification follows the description of each family in the release history and this book's reading of the papers. On the Anthropic side it follows the README of its formalization repository and the comparison in [Appendix E](#/read/claude-line). A result with a formal proof and no written proof has no public method; when such a result is called parallel, the title is the same, not the method.

**Remark 1.3 (material not listed).** The OpenAI release of 6 October 2026 and the withdrawals and revisions of 7 October precede the period of this table. Two projects in the Anthropic repository formalize published papers by other authors and are not new results. Neither is listed.

## Releases by OpenAI

The release history has six batches in this period, 34 manuscripts in all.

| Released | Family | Papers | Content | Relation | Place in this book |
|---|---|---|---|---|---|
| 26 October | 079 | 1 | Local smoothing for the Euclidean wave equation | Unrelated | Papers of the period |
| 26 October | 378 | 1 | The Exponential Time Hypothesis is false | Unrelated | Papers of the period |
| 23 November | none | 1 | VP and VNP are different | Precursor: prices the wires of a tensor network by length in Euclidean space; its results are contained in two papers of family 379 | [Chapter 12](#/read/exponents-circuits) covers those two papers |
| 24 November | 379 | 7 | Euclidean geometry in the asymptotic spectrum of tensors, the matrix multiplication exponent, Valiant's hierarchy, circuit lower bounds, finite Fourier transforms, integer multiplication, sunflowers | Core (Euclidean part) | [Chapter 8](#/read/placements-prices) to Chapter 12 |
| 24 November | 380 | 2 | Strongly polynomial linear programming, superpolynomial graph diameter of polytopes | Unrelated | Papers of the period |
| 4 December | 381 | 6 | Exotic four-spheres and the smooth Poincaré conjecture | Unrelated | Papers of the period |
| 12 December | 382 | 8 | Arithmetic tensor geometry, adelic comparison, algebraic relations among periods, Schanuel's conjecture, the Mumford–Tate conjecture, odd zeta values, the conjectures of Leopoldt and Gross–Kuz'min, the p-adic Schanuel conjecture | The first two are core, the other six based on | [Chapter 13](#/read/tensor-functionals) to Chapter 15, [Chapter 18](#/read/period-orbit-theorem) |
| 12 December | 383 | 3 | The abc conjecture, Vojta's conjecture and strong Bombieri–Lang, effective Zilber–Pink | Based on | [Chapter 19](#/read/vojta-abc) |
| 12 December | 384 | 1 | The extended Riemann hypothesis for Dedekind zeta functions | Based on | [Chapter 20](#/read/dedekind-erh) |
| 14 December | 385 | 4 | Beal's conjecture, the Erdős–Mollin–Walsh conjecture, simultaneous adelic comparison, absolute spectral height inequalities on the projective line | The last two are core, the first two based on | [Chapter 14](#/read/adelic-comparison-theorem), [Chapter 16](#/read/spectral-height-def), [Chapter 17](#/read/absolute-height-inequality), [Chapter 21](#/read/beal-theorem) |

**Remark 2.1.** The single manuscript of 23 November has no family number. The release history states that its results are contained in the two papers of family 379 on the separation of the hierarchy and on circuit lower bounds, and that the original manuscript is kept unchanged. Its abstract states that the proof uses the rigidity of tensor networks priced in Euclidean space, and the text places wires in Euclidean space and charges for their length, but neither the asymptotic spectrum of tensors nor the price axioms of family 379 appear. This book records it as a precursor of family 379, in a class of its own.

## Releases by Anthropic

The material on the Anthropic side has two sources: the company's formal mathematics repository, and Lean material signed by Levent Alpöge and Claude that was made public outside the repository.

| Made public | Result | Signed by | Form | Relation | Place in this book |
|---|---|---|---|---|---|
| Late October | The Exponential Time Hypothesis is false | Claude | Paper and Lean | Unrelated | Papers of the period |
| 20 November | The Riemann hypothesis and the generalized Riemann hypothesis for Dirichlet L-functions | Alpöge and Claude | Lean only | Unrelated | Papers of the period |
| 23 November | VP ≠ VNP over every field | Claude | Paper and Lean | Parallel: prices tensors in a metric space under different axioms | [Appendix E](#/read/claude-line), Section 2 |
| End of November | Four papers on lattice problems and lattice-based cryptography | Claude | Paper and Lean | Unrelated | Papers of the period |
| Early December | A counterexample to the invariant subspace problem on separable Hilbert space | Claude | Paper and Lean | Unrelated | Papers of the period |
| Statements 7 December, proofs 12 December | 41 number-theoretic statements, among them abc, Vojta, effective Mordell and the extended Riemann hypothesis | Alpöge, an anonymous author and Claude | Lean only | Parallel: 13 share a title with families 383 and 384, the method is not public | [Appendix E](#/read/claude-line), Section 3 |

**Remark 3.1 (dates).** The three dates given only approximately come from secondary reports; the exact days were not checked against primary sources for this book. The repository README gives the statement and the Lean version of each project and no dates.

**Remark 3.2.** No result on the Anthropic side cites a theorem of arithmetic tensor geometry. Two items meet this book: the proof of VP ≠ VNP uses a different set of axioms for tensor prices, and 13 of the 41 statements share a title with main theorems of this book. Both are compared in Appendix E.

## A page for each paper

Every manuscript has a page of its own. The 23 papers covered by the main text have their pages under Source papers and are developed in the corresponding chapters:

- [379-1](#/papers/379-1) *Euclidean geometry in the asymptotic spectrum of tensors*
- [379-6](#/papers/379-6) *The matrix multiplication exponent is nine fourths*
- [379-2](#/papers/379-2) *Paths, trees and grids separate Valiant’s hierarchy*
- [379-3](#/papers/379-3) *Circuit lower bounds for Hamiltonian cycle and the permanent*
- [379-4](#/papers/379-4) *The logarithmic exponent of finite Fourier transforms*
- [379-5](#/papers/379-5) *The logarithmic exponent of integer multiplication on tapes*
- [379-7](#/papers/379-7) *An exponential bound for sunflowers*
- [382-1](#/papers/382-1) *Arithmetic tensor geometry*
- [382-2](#/papers/382-2) *Adelic comparison for tensors and Hodge filtrations*
- [382-3](#/papers/382-3) *Monodromy and algebraic relations among periods*
- [382-4](#/papers/382-4) *Schanuel’s conjecture*
- [382-5](#/papers/382-5) *The Mumford–Tate conjecture for abelian varieties*
- [382-6](#/papers/382-6) *Algebraic independence of odd zeta values*
- [382-7](#/papers/382-7) *The conjectures of Leopoldt and Gross–Kuz’min*
- [382-8](#/papers/382-8) *The p-adic Schanuel conjecture*
- [383-1](#/papers/383-1) *The abc conjecture*
- [383-2](#/papers/383-2) *Vojta’s conjecture and strong Bombieri–Lang*
- [383-3](#/papers/383-3) *Effective Zilber–Pink for mixed Shimura varieties*
- [384-1](#/papers/384-1) *The extended Riemann hypothesis for Dedekind zeta functions*
- [385-3](#/papers/385-3) *Simultaneous adelic comparison and arithmetic tensor geometry*
- [385-2](#/papers/385-2) *The Erdős–Mollin–Walsh conjecture and gaps in powerful progressions*
- [385-4](#/papers/385-4) *Absolute spectral height inequalities on the projective line*
- [385-1](#/papers/385-1) *Beal’s conjecture and primes of order three*

The other 11 papers from OpenAI:

- [Local smoothing for the Euclidean wave equation](#/read/rel-local-smoothing)
- [The Exponential Time Hypothesis is false: subexponential counting for k-CNF](#/read/rel-eth-openai)
- [VP and VNP are different](#/read/rel-vp-vnp-openai)
- [Strongly polynomial linear programming](#/read/rel-strongly-polynomial-lp)
- [Superpolynomial graph diameter of simple polytopes](#/read/rel-polytope-diameter)
- [Exotic four-spheres detected by Khovanov homology](#/read/rel-khovanov-four-spheres)
- [Gluing, sweep operators and skein width in dimension four](#/read/rel-skein-width)
- [A smoothly knotted two-sphere with infinite cyclic knot group](#/read/rel-knotted-two-sphere)
- [Polynomial monopole degrees and infinitely many exotic four-spheres](#/read/rel-monopole-degrees)
- [The exact Yamabe invariant of an exotic four-sphere](#/read/rel-yamabe-four-sphere)
- [The connected-sum monoid of smooth homotopy four-spheres](#/read/rel-connected-sum-monoid)

The 9 papers on the Anthropic side (the four lattice papers have a page each):

- [The Exponential Time Hypothesis is false: counting k-CNF on a Turing machine](#/read/rel-eth-claude)
- [The Lean proof of the Riemann hypothesis and of GRH for Dirichlet L-functions](#/read/rel-rh-lean)
- [VP ≠ VNP over every field: the metric pricing route](#/read/rel-vp-vnp-claude)
- [Quasi-polynomial quantum algorithms for integral and module lattices](#/read/rel-lattice-quantum)
- [From search SVP to SIS and LWE](#/read/rel-lattice-svp-sis-lwe)
- [The converse of the dual attack](#/read/rel-lattice-dual-attack)
- [Public-key encryption from classical hardness of GapSVP](#/read/rel-lattice-pke)
- [A counterexample to the invariant subspace problem on separable Hilbert space](#/read/rel-invariant-subspace)
- [The 41 number-theoretic Lean statements](#/read/rel-lean-statements)

## Summary

| Class | OpenAI | Anthropic |
|---|---|---|
| Core | 11 papers: 7 in family 379, 2 in family 382, 2 in family 385 | None |
| Based on | 12 papers: 6 in family 382, 3 in family 383, 1 in family 384, 2 in family 385 | None |
| Parallel | None | 2 items |
| Unrelated | 10 papers | 4 items |
| Precursor | 1 paper: the single manuscript of 23 November | None |

The main text of this book covers exactly the 23 papers of the first two rows.

**Source.** OpenAI release history, [https://github.com/openai/math/blob/main/history.md](https://github.com/openai/math/blob/main/history.md), read on 19 December 2026. README of the Anthropic formal mathematics repository, [https://github.com/anthropics/formal-math](https://github.com/anthropics/formal-math), read on the same day. Andrew Sutherland's verification page, [https://math.mit.edu/~drew/alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/).
