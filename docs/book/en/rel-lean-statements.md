# The 41 number-theoretic Lean statements

This material consists of Lean formal statements of 41 results in number theory and Diophantine geometry, together with their Lean proofs; the titles cover the abc inequality, Vojta and Bombieri–Lang, effective Mordell and Faltings, the extended Riemann hypothesis and more. They were released only as Lean code, with no written proof. They are credited to Levent Alpöge, an anonymous author and Claude: Alpöge announced the 41 statements on 7 December 2026, Andrew Sutherland received the proofs on 12 December, and on 16 December Sutherland's verification page recorded that every check passed. In one sentence: Lean accepts proofs of the 41 published statements, checked by several independent kernels; whether these statements express the intended mathematical meaning is not answered by the public material. Section 3 of [Appendix E](#/read/claude-line) of this book already discusses this material; this page is a self-contained introduction to it.

## Problem and background

**Definition 1.1 (formal statement and formal proof).** A formal statement is a proposition in a proof assistant, together with the definitions it uses; a formal proof is a proof term for that proposition accepted by the proof assistant's kernel. When there is only a formal proof, what is proved is the formal statement itself; whether it agrees with the mathematical proposition in the usual sense can only be judged by comparing definitions, normalizations and quantifiers item by item.

**Definition 1.2 (comparison check).** A comparison check compiles the published statement on its own as a "challenge" file (with sorry in place of the proof), compiles the proof as a "solution" file, and has a checker confirm that the theorems of the solution have exactly the statements of the challenge and use only Lean's three standard axioms.

Most of the 41 titles are well-known conjectures of number theory or effective forms of them, for example the abc conjecture, Vojta's conjecture, Szpiro's conjecture, the torsion conjecture and the Skolem problem. For each of them, which normalization the formal statement uses, whether the constants are effective and what form the exceptional set takes can only be learned by reading the Lean file; the public material contains no written explanation item by item.

## Main results

The table below groups the 41 statements by title. The grouping is this page's arrangement by title, not one given by the authors; the exact content of a few titles (such as HeightConjecture and ClassGroupsAndFields) requires reading the Lean file, which this page has not done item by item.

| Theme | Count | Lean titles |
|---|---|---|
| abc and Szpiro | 5 | AbcInequalityRationals, AbcInequalityFields, AbcInequalityRelative, SzpiroConjecture, SzpiroConjectureSharp |
| Vojta and Bombieri–Lang | 5 | VojtaConjecture, BombieriLangConjecture, BombieriLangHeights, BombieriLangHypersurface, UniformBombieriLang |
| Mordell and Faltings | 8 | EffectiveMordell, EffectiveMordellSharp, SharpMordellConjecture, MordellPlaneCurves, UniformMordellCount, UniformMordellCountSharp, EffectiveFaltings, EffectiveFaltingsCosets |
| Diophantine approximation | 3 | EffectiveRoth, EffectiveRidout, EffectiveSubspace |
| Shafarevich | 2 | EffectiveShafarevich, ShafarevichVarieties |
| Elliptic curves, torsion and heights | 4 | TorsionConjecture, SerreUniformityQuestion, LangSilvermanConjecture, HeightConjecture |
| Zeros of L-functions | 3 | ExtendedRiemannHypothesis, DedekindConjecture, ArtinHolomorphy |
| Zilber–Pink | 2 | ZilberPinkConjecture, ZilberPinkHeights |
| Other | 9 | BogomolovMiyaokaYau, ClassGroupsAndFields, ErdosSzemeredi, FourTermEquation, FueterPolyaConjecture, FueterPolyaExplicit, PolynomialValues, SkolemProblem, SkolemPositivity |

**Theorem 2.1 (the verification page's conclusion).** The 41 published statements are proved in 15 Lean projects by 59 theorems in 56 proof files; 15 of the statements are proved through several named parts. Every target depends only on Lean's three standard axioms (propext, Classical.choice, Quot.sound).

Thirteen of the 41 share their titles with the preprints on which [Chapter 19](#/read/vojta-abc) and [Chapter 20](#/read/dedekind-erh) of this book are based, as follows (from Remark 3.2 of Appendix E).

| Title among the 41 | Corresponding preprint of this book | Place in this book |
|---|---|---|
| AbcInequalityRationals, AbcInequalityFields, AbcInequalityRelative | [383-1](#/papers/383-1) abc conjecture | Chapter 19, Section 3 |
| VojtaConjecture, BombieriLangConjecture, BombieriLangHeights, BombieriLangHypersurface, UniformBombieriLang | [383-2](#/papers/383-2) Vojta and strong Bombieri–Lang | Chapter 19 |
| ZilberPinkConjecture, ZilberPinkHeights | [383-3](#/papers/383-3) effective Zilber–Pink | Chapter 19, Section 5 |
| ExtendedRiemannHypothesis, DedekindConjecture, ArtinHolomorphy | [384-1](#/papers/384-1) ERH for Dedekind ζ | Chapter 20 and [Hecke and Artin L-functions](#/read/l-functions) |

## Outline of the proof

There is no public written proof, and the method of proof is not described in writing. Two things are public: the 41 statements announced by Alpöge (an archive containing only the statements), and the 14 archives received by Sutherland, containing 15 Lean projects. Sutherland published a readable edition of these projects on GitHub: the coded identifiers and module names of the release are replaced by readable names and the files arranged in directories; for 2,193 declarations, namespaces and fields a name was chosen individually, and a dictionary assigns one word to each of the other 282,317 codes. The readable edition is still the same Lean code, not a written proof. Counted project by project, the proof files and everything they import come to 100,327 modules and 14,579,190 lines of Lean (Mathlib not included); the toolchain is Lean v4.34.1 with Mathlib d13f23b7 and nothing else.

## Relation to arithmetic tensor geometry

This material treats some of the same questions as the book: the 13 titles in the second table above agree with the preprints behind Chapters 19 and 20 of this book. The relation stays at the level of titles. Without a written proof there is no way to tell whether the proofs use the tensor price, the Euclidean geometry of the asymptotic spectrum of tensors, adelic comparison or spectral heights; this page has not checked whether the Lean code contains corresponding constructions. To assert that a Lean statement and a theorem of a preprint are the same proposition one has to compare, item by item, the normalizations of heights and discriminants, the form of the exceptional sets, whether constants are effective, the order of quantifiers and the range of fields, and this book has not made that comparison. So the book does not treat any of the 41 as an independent proof of the corresponding preprint theorem, nor the other way round; the theorems of this book do not depend on these statements, and these statements do not depend on the book's preprints.

## Status and verification

These results have no written proof, and their mathematical content has not been reviewed. The third-party check was carried out by Sutherland (MIT) with Claude Code, and the verification page records: each project was built in a sandbox from the repository's files without errors; for each proof file, two comparison checkers (con-leche and con-ron) compared it with the published statement, and five kernels and lake comparator rechecked the solution, 448 checks in all, every one passing; the 50 whole-closure replays by Lean's kernel and by lean4lean (Mathlib included) also all passed. As received, Lean's kernel already accepted every target, but some independent checkers stopped on some targets; Sutherland therefore made 12 edits to declarations, on the same Lean and Mathlib and without changing any statement, after which everything passed. A further 62 theorems outside the 41 likewise depend only on the three standard axioms. The verification page states explicitly that these checks show that Lean accepts proofs of the published statements, and that whether those statements say what is intended is a separate question it does not settle.

## Source

Andrew Sutherland, *Verification of the Alpöge–Anonymous–Claude Lean proofs* (statements and proofs credited to Levent Alpöge, an anonymous author and Claude), 16 December 2026, [https://math.mit.edu/~drew/alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/).
