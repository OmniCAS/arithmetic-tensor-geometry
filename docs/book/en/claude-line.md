# Another line: Lean statements and metric pricing

The main text of this book follows the preprints released by OpenAI: tensor prices, the Euclidean price theorem, adelic comparison, the spectral height inequality, and the number-theoretic results derived from them. Parallel to this line, two groups of results address some of the same problems. One is the proof of VP ≠ VNP signed by Anthropic, which also places the parties of a tensor in a metric space and prices tensors, but with different axioms on prices. The other is a set of 41 number-theoretic statements signed by Alpöge, an anonymous author and Claude, published only as Lean statements and Lean proofs. This chapter has the character of an appendix: Section 1 fixes the notions needed for the comparison, Section 2 states the axioms and main theorem of metric pricing and explains their relation to the Euclidean price theorem of [Chapter 9](#/read/euclidean-price-theorem), Section 3 compares the 41 statements by title with the theorems in [Chapter 19](#/read/vojta-abc), [Chapter 20](#/read/dedekind-erh) and [Hecke and Artin L-functions](#/read/l-functions), and Section 4 lists how the two lines differ in what can be cited. The book's definitions of spectral points, restrictions and prices are in [Chapter 1](#/read/tensors), [Chapter 2](#/read/asymptotic-spectrum) and [Chapter 8](#/read/placements-prices).

## Preliminaries

**Definition 1.1 (three forms of publication).** By its public material, a mathematical result takes one of three forms. (1) Written proof: a human-readable proof is public. (2) Formal proof: a proof accepted by some proof assistant is public, together with the formal statement it proves. (3) Both. When only a formal proof exists, what is proved is the formal statement; whether the formal statement agrees with the proposition in its usual sense has to be checked separately, definition by definition and quantifier by quantifier.

**Definition 1.2 (negative-type quadratic form).** Let $V=\{v_1,\ldots,v_n\}$ be a finite set, $d$ a pseudometric on $V$, and $D$ the matrix $D_{ij}=d(v_i,v_j)^2$. For $\lambda\in\mathbb{R}^n$ put

$$q_D(\lambda)=-\frac{1}{2}\sum_{i,j}\lambda_i\lambda_jD_{ij}.$$

**Theorem 1.3 (Schoenberg).** A finite pseudometric space $(V,d)$ embeds isometrically in some Euclidean space if and only if $q_D(\lambda)\ge0$ for every $\lambda$ with $\sum_i\lambda_i=0$.

**Lemma 1.4 (quadrilaterals).** For four points $x,y,v,u$ and $\lambda=(1,-1,1,-1)$, $q_D(\lambda)=d(x,y)^2+d(y,v)^2+d(v,u)^2+d(u,x)^2-d(x,v)^2-d(y,u)^2$.

*Proof.* $q_D(\lambda)=-\sum_{i<j}\lambda_i\lambda_jD_{ij}$. Adjacent points have coefficients of opposite sign and contribute $+D_{ij}$; diagonal points have coefficients of equal sign and contribute $-D_{ij}$. ∎

So "the squared diagonals of a quadrilateral add up to at most its squared sides" is the statement $q_D(1,-1,1,-1)\ge0$. Every four points of a CAT(0) space satisfy this inequality.

## Tensor prices on metric spaces and VP ≠ VNP

**Problem.** Prove that the permanent and the Hamiltonian cycle polynomial have no arithmetic circuits of polynomial size, so that VP ≠ VNP over every field.

**Definitions needed.** Let 𝕜 be a field. The permanent of an $m\times m$ matrix of variables is $\mathrm{PERM}_m=\sum_{\sigma\in S_m}\prod_ix_{i,\sigma(i)}$; the Hamiltonian cycle polynomial $\mathrm{HC}_m$ is the same sum taken only over the $(m-1)!$ cyclic permutations. An arithmetic circuit is a list of polynomials, each a variable, a constant, or the sum or product of two earlier entries; its size is the length of the list.

**Definition 2.1 (spectral points, wires and the two hypotheses).** Let $V$ be a finite set, whose elements are called parties. A $V$-tensor is an element of $\bigotimes_{v\in V}𝕜^{n_v}$. The product of two $V$-tensors is their tensor product taken party by party; $s$ is a restriction of $t$ if $s=(\bigotimes_vA_v)t$ for linear maps $A_v$. A **spectral point** on $V$ is a function $\phi$ from $V$-tensors to $[0,\infty)$ such that $\phi(1)=1$, $\phi(st)=\phi(s)\phi(t)$, and $\phi(s)\le\sum_j\phi(t_j)$ whenever $s=\sum_js_j$ with every $s_j$ a restriction of $t_j$. The **wire** $⟨q⟩_{uv}$ is the $q\times q$ identity matrix in the indices of the parties $u,v$, with dimension 1 at all other parties. For every spectral point $\phi$ there is a pseudometric $d_\phi$ on $V$ with values in $[0,1]$ such that $\phi(⟨q⟩_{uv})=q^{d_\phi(u,v)}$ for all $q\ge1$.

- **Contracting hypothesis**: there are an integer $\mu\ge2$ and a real number $s$ with $1\le s$ and $s^2<\mu$ such that for every spectral point $\phi$ on $V=\mathrm{Mat}_\mu(\mathbb{F}_2)$, $\mathbb{E}_{a,\,\mathrm{rk}\,W=\mu}\,d_\phi(a,a+W)^2\le s^2\,\mathbb{E}_{a,\,\mathrm{rk}\,W=1}\,d_\phi(a,a+W)^2$, the means taken over all matrices $a$ and all matrices $W$ of the rank shown.
- **Flat hypothesis**: for every finite subset $V$ of a Euclidean space and every $\varepsilon>0$ there are a spectral point $\phi$ on $V$ and a real number $c\ge0$ such that $\mathrm{abs}(c\,d_\phi(u,v)-‖u-v‖)\le\varepsilon$ for all $u,v\in V$.

Here $\mathbb{F}_2$ only supplies the parties and their addition and has nothing to do with the coefficient field 𝕜.

**Definition 2.2 (price).** A **price** on a finite set $V$ is a pointwise limit of functions $c\,d_\phi$ with $c\ge0$ and $\phi$ a spectral point on $V$. For a price on $\mathrm{Mat}_\mu(\mathbb{F}_2)$, $D(r)^2$ denotes the mean of the squared distance between $a$ and $a+W$ over all $a$ and all $W$ of rank $r$.

In terms of prices, the contracting hypothesis says $D(\mu)\le s\,D(1)$ for all prices on $\mathrm{Mat}_\mu(\mathbb{F}_2)$, and the flat hypothesis says that all finite subsets of Euclidean spaces, with their metrics, are prices.

**Lemma 2.3 (relation to the book's spectral points).** Every spectral point in the sense of Definition 2.1 of [Chapter 2](#/read/asymptotic-spectrum) (Strassen's sense, additive on direct sums) is a spectral point in the sense of Definition 2.1.

*Proof.* Let $F$ satisfy Definition 2.1 of Chapter 2. Multiplicativity and $F(1)=1$ hold directly. If $s=\sum_js_j$ with $s_j$ a restriction of $t_j$, then $s$ is a restriction of $\bigoplus_js_j$ (add the direct summands at each party), and $\bigoplus_js_j$ is a restriction of $\bigoplus_jt_j$. Monotonicity and additivity on direct sums give $F(s)\le\sum_jF(t_j)$. ∎

The converse fails: the paper notes that $\phi^a$ is again a spectral point in the sense of Definition 2.1 for $0<a\le1$, although it is in general no longer additive on direct sums. So the class of Definition 2.1 is larger than Strassen's asymptotic spectrum.

**Theorem 2.4 (main theorem) (preprint theorem).** There is an absolute constant $c>0$ such that for every $p$, zero or prime, there is $m_0$ with the following property: over every field of characteristic $p$ and for every $m\ge m_0$, every circuit for $\mathrm{HC}_m$, and every circuit for $\mathrm{PERM}_m$ if $p\ne2$, has more than $m^{c(\log m)^{1/3}}$ gates. Here $\log=\log_2$.

**Corollary 2.5 (preprint theorem).** Over every field, VP is a proper subset of VNP.

**Theorem 2.6 (approximate computation) (preprint theorem).** Theorem 2.4 holds for circuits that approximate $\mathrm{HC}_m$, respectively $\mathrm{PERM}_m$. In particular, over every field VNP is not contained in the closure class of VP. Here a circuit over $𝕜((\varepsilon))$ approximates $f$ if it computes a polynomial of the form $f+\varepsilon g$ with all coefficients of $g$ in $𝕜[[\varepsilon]]$.

**Theorem 2.7 (the two cases) (preprint theorem).** Over every field, at least one of the two hypotheses of Definition 2.1 holds. The paper does not know which one holds, even over $\mathbb{R}$, and does not show that they exclude each other.

**Theorem 2.8 (lower bound in the flat case) (preprint theorem).** In the flat case there is $m_0$ such that for $m\ge m_0$ every circuit for $\mathrm{PERM}_m$ has more than $2^{(\log m)^{4/3}/1600^2}$ gates.

**Theorem 2.9 (lower bound in the contracting case) (preprint theorem).** In the contracting case there are $c>0$ and $m_0$ such that for $m\ge m_0$ every circuit for $\mathrm{PERM}_m$ has more than $2^{c(\log m)^2/\log \log m}$ gates.

**Theorem 2.10 (curvature bound for prices) (preprint theorem).** Let $x,v,m,z$ be points of a price with $\mathrm{dist}(x,m),\mathrm{dist}(v,m)\le D$ and $\mathrm{dist}(x,v)=2D$. Then $\mathrm{dist}(z,m)^2\le\frac{1}{2}\mathrm{dist}(z,x)^2+\frac{1}{2}\mathrm{dist}(z,v)^2-D^2$.

Theorem 2.10 is the CN inequality of Bruhat and Tits. From it the paper proves that every price is pulled back from the metric of a CAT(0) space, so the quadrilateral inequality of Lemma 1.4 holds for prices. For $W,W'$ with $\mathrm{rk}(W+W')=\mathrm{rk}\,W+\mathrm{rk}\,W'$, both diagonals of the quadrilateral $a,a+W,a+W+W',a+W'$ correspond to the difference $W+W'$; averaging over these quadrilaterals gives $D(i+j)^2\le D(i)^2+D(j)^2$, so every price satisfies $D(\mu)\le\sqrt{\mu}\,D(1)$. The contracting hypothesis says that for some $\mu$ this bound can be improved by a constant factor.

*Sketch of proof.*

1. Common part. A routing lemma through two hubs writes a tensor of rank at most $r$ across a partition as a restriction of a product of wires, giving $\log\phi(t)\le\sum_pd(p,o_1)\log n_p+d(o_1,o_2)\log r$; an estimate for two crossing wires then gives Theorem 2.10.
2. Theorem 2.7. Suppose the contracting hypothesis fails. For $\mu\ge3$, compactness gives a price with $D(r)^2=r$ for all $r\le\mu$; the averaged inequality above is then an equality, and so is every transversal quadrilateral. From this the squared distances are the ranks of the differences, and flat rectangles fill a Euclidean cube, which gives the flat hypothesis.
3. Flat case. Given a circuit with $L'$ gates for $\mathrm{PERM}_m$, the permanent expresses the polynomial $f_{k,\ell}$ of a network of wires on the complete graph, giving a circuit with $L=5L'$ gates. Write $f_{k,\ell}$ as a sum over balanced sets, each term having rank at most $L$ across its balanced set; under the flat hypothesis, placing the parties in a Euclidean space, the balanced sets cost about $k^{3/2}$ bits, and comparing lengths gives $\log L\ge\ell k^{3/2}/16$. Taking $k=r^2$ and $\ell=100r$ gives Theorem 2.8.
4. Contracting case. A Poincaré inequality gives laws, which decompose into tree networks, showing that computations can be cut at all scales; the circuit yields an accelerator, and a diagonal argument shows that accelerators do not exist, giving Theorem 2.9.
5. The weaker of the two lower bounds has the form of Theorem 2.8, and $2^{(\log m)^{4/3}/1600^2}=m^{(\log m)^{1/3}/1600^2}$, which gives Theorem 2.4. The appendices extend the result from $\mathbb{R}$ to all fields and to approximating circuits.

**Proposition 2.11 (the Euclidean price theorem implies the flat hypothesis).** Assume Theorem 1.1 of [Chapter 9](#/read/euclidean-price-theorem) (Euclidean prices, Theorem 1.1 of [379-1](#/papers/379-1)). Then the flat hypothesis holds over every field.

*Proof.* Let $V$ be a finite subset of a real Hilbert space $K$, and take the compatible price given by Theorem 2.4 with its spectral point $F_V$ on $V$. For $u\ne v$ the wire $⟨q⟩_{uv}$ is $D_I(q)$ with $I=\{u,v\}$, so by compatibility (padding unused parties with one-dimensional factors does not change the price) and Proposition 4.2 of Chapter 3 (the mean width of two points is $‖u-v‖$), $W(V)\log_2F_V(⟨q⟩_{uv})=‖u-v‖\log_2q$. Hence $d_{F_V}(u,v)=‖u-v‖/W(V)$. By Lemma 2.3, $F_V$ is a spectral point in the sense of Definition 2.1; with $c=W(V)$ the inequality of the flat hypothesis holds for $\varepsilon=0$. ∎

Proposition 2.11 does not change the statement of Theorem 2.4, since Theorem 2.4 gives a lower bound in both cases. It shows that, assuming 379-1, the flat case always occurs; whether the contracting case also occurs remains unknown.

**Proposition 2.12 (characterization of the contracting hypothesis) (preprint theorem).** (1) The contracting hypothesis holds over a field 𝕜 if and only if, for some $\mu\ge3$, the function $\sqrt{\mathrm{rk}(A-B)}$ on $\mathrm{Mat}_\mu(\mathbb{F}_2)$ is not a price. (2) For $\mu\ge3$, maps from $\mathrm{Mat}_\mu(\mathbb{F}_2)$ to a Hilbert space satisfy $D_f(\mu)^2\le2(1-2^{-\mu})D_f(1)^2$, with equality attained by a cut metric that is a price. (3) The metric $\sqrt{\mathrm{rk}(A-B)}$ embeds isometrically in a complete CAT(0) space, with $D(t)^2=t$. (4) The contracting hypothesis depends only on the characteristic of 𝕜; if it holds over $\mathbb{C}$, it holds in all but finitely many positive characteristics.

Parts (2) and (3) show that neither Hilbert geometry nor CAT(0) curvature alone decides the contracting hypothesis: the former caps the ratio at $2(1-2^{-\mu})$, far below $\mu$, while the latter allows the ratio $\mu$.

**Example 2.13 (a five-point obstruction).** In $\mathrm{Mat}_2(\mathbb{F}_2)$ take the five points $P_0=0$, $E_{11}$, $E_{12}$, $E_{21}$, $E_{12}+E_{21}$, and let $D$ be the ranks of the pairwise differences. Then $\lambda=(-1,-1,2,2,-2)$ satisfies $\sum\lambda_i=0$ and $q_D(\lambda)=-1$. By Theorem 1.3, $\sqrt{\mathrm{rk}(A-B)}$ does not embed isometrically in a Euclidean space on these five points.

*Proof.* In the order above, the ranks of the differences are: from $P_0$ to the other four, $1,1,1,2$; from $E_{11}$ to $E_{12},E_{21},E_{12}+E_{21}$, $1,1,2$; from $E_{12}$ to $E_{21},E_{12}+E_{21}$, $2,1$; from $E_{21}$ to $E_{12}+E_{21}$, $1$. With $q_D(\lambda)=-\sum_{i<j}\lambda_i\lambda_jD_{ij}$, the four terms containing $P_0$ give $-(1\cdot1-2\cdot1-2\cdot1+2\cdot2)=-1$; the three terms containing $E_{11}$ but not $P_0$ give $-(-2-2+2\cdot2)=0$; the two terms of $E_{12}$ with $E_{21}$ and $E_{12}+E_{21}$ give $-(4\cdot2-4\cdot1)=-4$; the last term gives $-(-4\cdot1)=4$. The total is $-1$. ∎

The paper also states that every subset of at most four of these points embeds in a Euclidean space, so five points form a minimal obstruction.

**Lemma 2.14 (average slack identity).** For a price on $\mathrm{Mat}_\mu(\mathbb{F}_2)$ put $\bar{q}_j=2(D(j)^2+D(1)^2-D(j+1)^2)$. Then for $n\le\mu$, $D(n)^2=nD(1)^2-\frac{1}{2}\sum_{j=1}^{n-1}\bar{q}_j$. Hence the contracting hypothesis is equivalent to: there are $\mu\ge2$ and $s^2<\mu$ such that $\sum_{j=1}^{\mu-1}\bar{q}_j\ge2(\mu-s^2)D(1)^2$ for all prices.

*Proof.* $\frac{1}{2}\sum_{j=1}^{n-1}\bar{q}_j=\sum_{j=1}^{n-1}(D(j)^2-D(j+1)^2)+(n-1)D(1)^2=nD(1)^2-D(n)^2$. The second sentence restates $D(\mu)^2\le s^2D(1)^2$ through the first. ∎

By the averaging argument above, each $\bar{q}_j$ is an average of the values $q_D(1,-1,1,-1)$ of a family of quadrilaterals as in Lemma 1.4, hence non-negative. The contracting hypothesis asks for a lower bound on the total slack of these quadrilaterals that does not depend on the price.

**Conditions and verification.** Theorems 2.4 to 2.10 come from an unrefereed preprint; the paper states that every numbered statement except one remark on determinantal complexity is formalized under Lean 4.33.1 and Mathlib 0df444a360e using only Lean's standard axioms, and that no human mathematician has checked the proofs. Proposition 2.11 assumes Theorem 1.1 of [379-1](#/papers/379-1). Proposition 2.12 comes from another preprint, whose part (1) cites Steps 2 to 7 of the proof of Theorem D.2 of the VP ≠ VNP paper; that preprint was written by three AI systems and states that no human has checked it. Example 2.13 and Lemma 2.14 come from a third preprint, whose geometric parts were checked by a human and whose complexity parts were not; it recalls spectral points with Strassen's definition, additive on direct sums, which differs from Definition 2.1, so citations should keep the distinction of Lemma 2.3.

**Source.** Anthropic, Hexagon 2611.00954v1, 2026-11-23, [https://hexagonmath.org/2611.00954v1](https://hexagonmath.org/2611.00954v1); Floris Alderliefste, Hexagon 2612.01168v1, 2026-12-11, [https://hexagonmath.org/2612.01168v1](https://hexagonmath.org/2612.01168v1); Esther Notik, Hexagon 2612.03160v1, 2026-12-17, [https://hexagonmath.org/2612.03160v1](https://hexagonmath.org/2612.03160v1).

## Forty-one number-theoretic results published only as Lean statements

**Problem.** Forty-one number-theoretic statements were published as Lean files, followed by their Lean proofs. State what this material proves, what it does not prove, and how it can be compared with the theorems of this book that have written proofs.

**Definitions needed.** In the terms of Definition 1.1 these 41 results are of form (2): formal statements and formal proofs, without written proofs. The "readable edition" is the same Lean code with the coded identifiers and module names replaced by readable names and the files arranged in directories; it is not a written proof.

**Remark 3.1 (the public material).** On 7 December 2026 Levent Alpöge announced 41 Lean statements; on 12 December 2026 Andrew Sutherland received 14 tarballs containing 15 Lean projects, the Lean proofs of these statements. Sutherland's verification page records the following.

1. Versions and size: Lean v4.34.1 and Mathlib d13f23b7, nothing else. Counted project by project, the proof files and their imports come to 100,327 modules and 14,579,190 lines of Lean on top of Mathlib.
2. Readable edition: names were chosen individually for 2,193 declarations, namespaces and fields; all other names come from a dictionary assigning one word to each of 282,317 codes.
3. Coverage: the 41 statements are proved in these projects by 59 theorems in 56 proof files; for 15 statements the proofs are of their named parts.
4. Checks: each target was compared with its statement by two comparison checkers and rechecked by five kernels and lake comparator, 448 checks in all, all passing; all 50 whole-closure replays (Lean's kernel and lean4lean) pass. Every target depends only on Lean's three standard axioms.
5. A further 62 theorems outside the 41 are listed in the repository's README, likewise depending only on the three standard axioms.

The page states explicitly that these checks show that Lean accepts proofs of the published statements, and that whether those statements say what is intended is a separate question which the page does not settle.

**Remark 3.2 (comparison by title).** Thirteen of the 41 statements have titles matching the subjects of the preprints this book follows.

| Titles among the 41 | Preprint used in this book | Place in this book |
|---|---|---|
| AbcInequalityRationals, AbcInequalityFields, AbcInequalityRelative | [383-1](#/papers/383-1) abc conjecture | [Chapter 19](#/read/vojta-abc), Sections 2 and 3 |
| VojtaConjecture, BombieriLangConjecture, BombieriLangHeights, BombieriLangHypersurface, UniformBombieriLang | [383-2](#/papers/383-2) Vojta and strong Bombieri–Lang | Same section |
| ZilberPinkConjecture, ZilberPinkHeights | [383-3](#/papers/383-3) effective Zilber–Pink | Chapter 19, Section 5 |
| ExtendedRiemannHypothesis, DedekindConjecture, ArtinHolomorphy | [384-1](#/papers/384-1) ERH for Dedekind zeta | [Chapter 20](#/read/dedekind-erh) and [Hecke and Artin L-functions](#/read/l-functions) |

The other 28 have no preprint of the same name among those this book follows; their titles concern effective Mordell and Faltings, effective Roth, Ridout and the subspace theorem, Szpiro, Shafarevich, torsion, Serre uniformity, Lang–Silverman, the Skolem problem, Fueter–Pólya, Erdős–Szemerédi, Bogomolov–Miyaoka–Yau and others.

**Remark 3.3 (same title does not mean same statement).** The table of Remark 3.2 compares titles only. To assert that a Lean statement and a theorem of a preprint are the same proposition one has to compare item by item: normalization of heights and discriminants, the form of exceptional sets, whether constants are effective, the order of quantifiers, and the range of fields. This book has not made that comparison, so it treats none of the 41 as an independent proof of the corresponding preprint theorem, nor conversely. In the other direction, for the 383 and 384 series Lean covers only selected statements, and the rest has only written proofs.

**Conditions and verification.** The status of the 41 results is: the formal proofs pass third-party multi-kernel checks, there is no public written proof, and the method of proof is not described in writing. They do not depend on the preprints of this book, and the theorems of this book do not depend on them. The verification page also gives short Lean files deriving some statements of the Formal Conjectures library from these theorems; these files relate statements and check no new proof.

**Source.** Andrew Sutherland, Verification of the Alpöge–Anonymous–Claude Lean proofs, 2026-12-16, [https://math.mit.edu/~drew/alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/).

## How the two lines differ

**Problem.** Compare the main line of this book with the two groups of results of this chapter with respect to what can be cited.

**Remark 4.1 (three criteria).** The table compares the forms of Definition 1.1, whether the method is public, and whether third parties can build on intermediate steps of the proof.

| Criterion | Main line of this book (OpenAI preprints) | VP ≠ VNP (Anthropic) | The 41 statements |
|---|---|---|---|
| Written proof | Yes | Yes | No |
| Formal proof | For selected statements | For almost every numbered statement | Yes |
| Method public | Yes, through arithmetic tensor geometry | Yes, metric pricing and two cases | Not described in writing |
| Unit a third party can cite | Numbered theorems and intermediate lemmas | Numbered theorems and intermediate lemmas | The 41 formal statements |

**Remark 4.2 (consequences for citation).** A theorem with a written proof can be cited through its intermediate lemmas: the results of the chapters [Applications of period orbits](#/read/period-applications) and [Tensor prices in other fields](#/read/other-fields) all cite numbered theorems of the OpenAI preprints, such as the period orbit theorem, the spectral height inequality and the local comparison lemma. A theorem with only a formal proof can also be cited, but only as a whole formal statement: the transcendence of Gieseking's constant in the chapter on period orbits is derived from a Lean library theorem without a written proof. The 41 statements are currently in the second situation. The VP ≠ VNP paper has both a written and a formal proof, and Proposition 2.12 and Example 2.13 of Section 2 cite its intermediate steps.

## Summary

| Result | Depends on | Type of condition |
|---|---|---|
| Theorem 1.3, Lemma 1.4 | Nothing | Classical |
| Lemma 2.3 | Chapter 2, Definition 2.1 | Unconditional |
| Theorems 2.4 to 2.10 | 2611.00954 itself (with Lean) | Unconditional (preprint) |
| Proposition 2.11 | 379-1 Theorem 1.1 | Assumes a preprint theorem |
| Proposition 2.12 | Proof of Theorem D.2 of 2611.00954 | Assumes a preprint theorem |
| Example 2.13, Lemma 2.14 | Nothing | Unconditional |
| The 41 statements | Lean proofs, no written proof | Formal proofs checked by a third party |
