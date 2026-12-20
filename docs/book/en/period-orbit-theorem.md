# The period orbit theorem and Schanuel-type results

This chapter states the period orbit theorem and derives from it, together with comparison tools from the same group of preprints, the complex Schanuel theorem, the algebraic independence of odd zeta values and the $p$-adic Schanuel theorem. Section 1 defines rational rank, period relations and the mean truncated order. Section 2 states the differential independence theorem and proves that it implies the Schanuel inequality. Section 3 states the period orbit theorem, proves it step by step and explains the two steps of its proof that use tensor comparison. Section 4 proves complex Schanuel step by step and derives Lindemann–Weierstrass and four-exponential type statements from complex Schanuel. Section 5 treats odd zeta values and multiple zeta values. Section 6 treats $p$-adic logarithms and $p$-adic Schanuel. Section 7 describes the verification scope. Algebraic independence, transcendence degree, period matrices, monodromy groups, Hodge filtrations and the statement of Schanuel's conjecture are in [Periods](#/read/period-prelims); tensor functionals and local losses are in [Tensor functionals and local losses](#/read/tensor-functionals); the comparison theorems are in [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem) and [The two-error bound](#/read/two-error-bound); Euclidean prices are in [Placements and prices](#/read/placements-prices).

## Period relations and orders of vanishing

This section defines three quantities used throughout the chapter: the rational rank of a tuple of complex numbers, polynomial relations on a period matrix, and the mean truncated order of a space of functions at a point.

**Definition 1.1 (rational rank).** For a finite complex tuple $z=(z_1,\dots,z_m)$, write $r(z)$ for the dimension of the $\mathbb{Q}$-span of $z_1,\dots,z_m$. Write $e^z=(e^{z_1},\dots,e^{z_m})$.

**Example 1.2.** $\pi$ and $\pi^2$ are both transcendental, but $\pi^2$ is the square of $\pi$, so $\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(\pi,\pi^2)=1$. For $z=(i\pi,2i\pi)$ we have $r(z)=1$: a rational multiple adds nothing to the rational rank.

**Proposition 1.3.** Integrating $du/u$ from $1$ to $e^z$ along the path $u(s)=\exp(sz)$, $0\le s\le1$, gives $z$. One extra positive turn around the origin preserves the endpoint and adds $2\pi i$ to the integral.

*Proof.* On this path $du/u=z\,ds$; integrating in $s$ from 0 to 1 gives $z$. The integral of $du/u$ over one turn around the origin is $2\pi i$. ∎

By Proposition 1.3 each $z_j$ is a period, depending both on the differential form and on the path. The period matrix $M$ is as defined in [Periods](#/read/period-prelims): integrate a basis of algebraic de Rham classes over a rational basis of Betti cycles. This chapter keeps the sources' convention that the comparison map $c$ goes from Betti to de Rham, so $M=c^{-1}$.

**Definition 1.4 (period relation).** Let $M$ be the period matrix of an object over a number field. A polynomial $P$ with algebraic coefficients vanishing at the entries of $M$ is a period relation of $M$.

**Lemma 1.5 (linearizing polynomial relations).** Let $P$ be a polynomial of degree at most $d$ in the matrix entries. There is a linear combination $\Lambda$ of entries of $\bigoplus_{k=0}^{d}M^{\otimes k}$ such that $P(N)=\Lambda(\bigoplus_k N^{\otimes k})$ for every matrix $N$. For a group element $g$ we have $(gN)^{\otimes k}=g^{\otimes k}N^{\otimes k}$.

*Proof.* The entries of $N^{\otimes k}$ are exactly the products of $k$ entries of $N$, so each monomial of degree $k$ is an entry of $N^{\otimes k}$. Grouping by degree gives $\Lambda$. The second identity is the multiplicativity of tensor products: the same $g$ acts on every factor. ∎

**Example 1.6.** The two products in $M_{11}M_{22}-M_{12}M_{21}$ are entries of $M\otimes M$. By Lemma 1.5, polynomial relations reduce to linear relations on tensor powers, that is, to row relations.

**Definition 1.7 (vanishing filtration and mean truncated order).** Let $V$ be a finite-dimensional space of functions and let $F^j$ consist of the functions vanishing to order at least $j$ at zero. The decreasing subspaces $(F^j)$ form the **vanishing filtration**. For a positive integer $n$ the **mean truncated order** is

$$\bar{m}_n = \frac{\sum_{j=1}^{n}\dim F^j}{\dim V}$$

**Proposition 1.8.** Take a basis adapted to the filtration, that is, each $F^j$ is spanned by the basis vectors of order at least $j$. Then $\bar{m}_n$ is the average of the orders of the basis vectors truncated at $n$: a vector of order $l$ counts $\min(l,n)$.

*Proof.* $\dim F^j$ is the number of basis vectors of order at least $j$. Summing over $j=1,\dots,n$, a vector of order $l$ is counted exactly for $j=1,\dots,\min(l,n)$. Divide by $\dim V$. ∎

**Example 1.9.** Take $n=6$ and compare two bases in spaces of polynomials of degree two and six.

| Basis, $n=6$ | Orders | $\dim F^1,\dots,\dim F^6$ | Mean |
|---|---|---|---|
| $1,t,t^2$ | $0,1,2$ | $2,1,0,0,0,0$ | $1$ |
| $1,t^3,t^6$ | $0,3,6$ | $2,2,2,1,1,1$ | $3$ |

**Remark 1.10.** In both bases of Example 1.9 evaluation at zero gives the row $(1,0,0)$; that row alone cannot detect the threefold change in the mean. The sources bring in further rows, the translates under the Galois action. These rows are measured at different embeddings; they must first act on the same finite lattice quotient before their small joint kernel becomes useful. The comparison theorems of Section 3 control this step.

## The differential independence theorem

This section states the differential independence theorem (a preprint theorem) in the space of Kähler differentials and proves that it implies the Schanuel inequality.

**Definition 2.1 (Kähler differentials).** $\Omega^1_{\mathbb{C}/\mathbb{Q}}$ denotes the space of Kähler differentials of the field extension $\mathbb{C}/\mathbb{Q}$, and $d:\mathbb{C}\to\Omega^1_{\mathbb{C}/\mathbb{Q}}$ is the universal derivation: it is $\mathbb{Q}$-linear, satisfies $d(xy)=x\,dy+y\,dx$, and every derivation over $\mathbb{Q}$ factors uniquely through it.

**Theorem 2.2 (differential independence; preprint theorem).** For every finite complex tuple $z$, in $\Omega^1_{\mathbb{C}/\mathbb{Q}}$

$$\dim_{\mathbb{C}}⟨dz_j-d(e^{z_j})/e^{z_j}⟩_j = r(z)$$

**Remark 2.3.** The universal derivation is defined only by the rules for sums and products. Imposing the analytic chain rule for the exponential would incorrectly make every term zero.

**Proposition 2.4.** Theorem 2.2 implies that $\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,e^z)\ge r(z)$ for every finite complex tuple $z$.

*Proof.* Put $K=\mathbb{Q}(z,e^z)$. In characteristic zero the complex span of $dK$ in $\Omega^1_{\mathbb{C}/\mathbb{Q}}$ has dimension $\operatorname{trdeg}_{\mathbb{Q}}K$ (a standard fact about Kähler differentials: the differentials of a transcendence basis span this space and are linearly independent). Each term $dz_j-d(e^{z_j})/e^{z_j}$ of Theorem 2.2 lies in this span, so $\operatorname{trdeg}_{\mathbb{Q}}K\ge r(z)$. ∎

**Remark 2.5.** For a fixed object over a number field one can study its period matrix directly. An arbitrary $e^z$ can be transcendental, so treating every endpoint as algebraic would leave a gap. The strategy of the source is to vary the endpoints along the locus defined by the algebraic equations satisfied by $z$ and $e^z$, approximate nearby branches by algebraic points, and compare orders of vanishing. The step-by-step proof of this strategy is Proposition 4.2 in Section 4 and what follows it; it uses the mean order bound of Section 3.

Source: [complex Schanuel preprint](#/papers/382-4), Theorem 1.5 and Sections 1 and 4–7.

## The period orbit theorem

This section states two forms of the comparison tools for period problems, the mean order bound they yield, and the period orbit theorem. The steps of the proof that use tensor comparison directly are Theorems 3.1 and 3.4.

**Theorem 3.1 (total loss over all places, preprint theorem).** This theorem uses natural logarithms. Let $K$ be a totally imaginary number field and $T$ a nonzero placed tensor over $K$. For each place $v$ of $K$ let $n_v$ be the local degree divided by $[K:\mathbb{Q}]$, and let $F_v$ be the Euclidean norm of the coefficients at infinite places and the maximum norm at finite places. There is a geometric functional $H$ such that for each $\lambda>0$ there are probability distributions on local functionals $P_v$ satisfying

$$g_v=H(T)+\lambda\ln F_v(T)-P_v(T)\ge 0$$

$$\sum_v n_v\mathbb{E}g_v\le\lambda\sum_v n_v\ln F_v(T)$$

Source: [Hodge filtration preprint](#/papers/382-2), Theorem A.1.

**Corollary 3.2.** Under the hypotheses of Theorem 3.1, let $B$ be the right side, that is $\lambda$ times the height. For $a>0$ the total weight $\sum n_v$ of the places with expected loss $\mathbb{E}g_v\ge a$ is at most $B/a$.

*Proof.* Since $g_v\ge0$, the left side is at least the sum of $n_v\mathbb{E}g_v$ over these places, which is at least $a$ times their total weight. ∎

**Remark 3.3.** Theorem 3.1 is exactly part (3) of Theorem A.1 of 382-2, a comparison over a single totally imaginary field. Theorem 3.1 of [Chapter 14](#/read/adelic-comparison-theorem) (Theorem 1.3 of 385-3) is deduced from it: for tensors with algebraic integer entries take scale one, use $F_v\le1$ at finite places and bound the infinite terms by the first inequality; then a compactness limit along a sequence of totally imaginary fields gives one probability law over $\overline{\mathbb{Q}}$ shared by all scales. So the theorem of Chapter 14 is stated only for integral tensors and only at finite places, whereas Theorem 3.1 includes the infinite places and applies to non-integral tensors.

**Theorem 3.4 (simultaneous choice of embeddings, preprint theorem).** Consider a polarized integral variation of Hodge structures of weight zero on a punctured line, encoded in a finite band of binary digits of lattice coordinates. Under the local and relative height hypotheses of §§H1a–H1c of the source, one can choose one embedding from each of two sets at every scale so that all tests on a prescribed bounded list have matching ultralimits of normalized squared displacement on the two sides. Source: [Hodge filtration preprint](#/papers/382-2), Theorem H.1.

**Remark 3.5.** Separate choices for each test would lose control of the joint kernel. Both the vanishing filtration and the Hodge filtration satisfy Griffiths transversality: differentiation lowers the level by at most one. Theorem 5.5 of the [period preprint](#/papers/382-3) (a preprint theorem) extends the comparison of Theorem 3.4 to such transverse filtrations under its compatibility hypotheses.

**Proposition 3.6 (mean order bound, preprint proposition).** Under the hypotheses of the source on height, transversality and the lattice index of the module spanned by the row translates, one can select points at which the upper limit of the mean order is at most $(3-\eta_0)a/(2\eta_0)$. Here $a$ bounds the absolute weights and Hodge indices, and $\eta_0>0$ depends on the scale parameters. The bound is independent of the truncation. Source: [period preprint](#/papers/382-3), Proposition 7.1.

**Corollary 3.7 (fixed line test; preprint corollary).** Let a system over a number field satisfy the hypotheses of the period preprint, and let $b$ be an integral Betti row whose Galois translates span the whole dual over $\mathbb{Q}_2$ even after every finite extension of the field of definition. If an algebraic vector $v$ satisfies $bMv=0$, then $v=0$. Source: period preprint, Corollary 7.2.

*Proof, step by step.* Write $U$ for the system, take $Q=U_B$ with no perturbation and $q=\dim U$; let $a$ bound the absolute weights and Hodge indices, and let $\eta_0$ be as in Proposition 3.6. Suppose $v\ne0$; we derive a contradiction.

**Step 1 (the line filtration).** Choose an integer $n$ with $2n>(3-\eta_0)aq/\eta_0$ and take on the de Rham side the filtration $F^0=U_{dR}$, $F^1=\dots=F^n=\overline{\mathbb{Q}}\,v$, $F^{n+1}=0$. At a point there is no differential condition, so transversality is automatic. Uses: Definition 1.7, Remark 3.5, and the proof of Corollary 7.2 of the period preprint. This step is only a choice and is complete in this book.

**Step 2 (the row kills the first step in every packet).** Claim: in every packet of embeddings used for the selection in Proposition 3.6, the row $e$ kills the first step $(F')^1$ of the induced filtration, and the module spanned by the translates of $e$ has a fixed bounded index in the dual lattice. Uses: $e(Mv)=0$; all packet embeddings fix the data defining this flag and the analytic comparison is computed in the same complex fiber each time, only the finite instructions change; the spanning hypothesis still holds over the finite extension needed to define the flag. The argument for this step is in the proof of Corollary 7.2 of the period preprint and is not repeated here.

**Step 3 (the mean order).** Claim: $\sum_{j=1}^{n}\dim F^j=n$, hence $\bar{m}_n=n/q>(3-\eta_0)a/(2\eta_0)$. This step is complete in this book: steps 1 through $n$ are one-dimensional; substitute into Definition 1.7 and use the choice of $n$ in Step 1.

**Step 4 (contradiction).** Proposition 3.6 bounds the upper limit of $\bar{m}_n$ by $(3-\eta_0)a/(2\eta_0)$, whereas the value in Step 3 equals the same $n/q$ at every scale and exceeds this number. Hence $v=0$. This step is complete in this book. ∎

**Definition 3.8 (compatible system and arithmetic monodromy group).** A system at a number field point is compatibly presented if the maps between its Betti, de Rham and arithmetic $2$-adic realizations agree under comparison and the Betti maps respect the mixed Hodge structures. For such a system let $G$ be the descent to $\mathbb{Q}$ of the identity component of the Zariski closure of the $2$-adic Galois image; it is called the arithmetic monodromy group. That this identity component is defined over $\mathbb{Q}$ in the Betti marking is part of the conclusion of Theorem 3.9.

**Theorem 3.9 (period orbit theorem; preprint theorem).** Let the system be as in Definition 3.8. For every polynomial $P$ with algebraic coefficients,

$$P(M)=0 \implies P(gM)=0 \quad (g\in G(\mathbb{C}))$$

In particular, writing $\overline{\mathbb{Q}}(M)$ for the field generated over $\overline{\mathbb{Q}}$ by the entries of $M$, we have $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(M)\ge \dim G$. Source: [period preprint](#/papers/382-3), Theorem 7.3.

*Proof, step by step.* Write $U$ for the system, $M$ for its period matrix (the inverse of the comparison from Betti to de Rham), $a$ for a bound on the absolute weights and Hodge indices on $U$, and let $\eta_0$ be as in Proposition 3.6. The row translates need not span the dual, so Corollary 3.7 cannot be applied directly; Steps 3–6 handle this by keeping the common kernel of the translates.

**Step 1 (connectedness).** Claim: after a finite extension of the field of definition, the Zariski closure of the $2$-adic Galois image is connected and equals the identity component of the original closure; further finite extensions do not change it. Uses: the first paragraph of the proof of Theorem 7.3 of the period preprint. This step is complete in this book: the identity component has finite index in the closure; its preimage in the Galois group is a closed subgroup of finite index, hence open, and corresponds to a finite extension; the image of this subgroup lies in the identity component, and its closure has finite index in the connected identity component, so the two are equal.

**Step 2 (descent of the group to $\mathbb{Q}$).** Claim: in the Betti marking the identity component is defined by equations over $\mathbb{Q}$; write $G$ for the resulting rational group. Uses: for each $d$ take $B=\bigoplus_{j=0}^{d}(U^{∨})^{\otimes j}$ and apply Theorem 6.1 of the period preprint to orbit vectors (the $2$-adic span of an orbit is defined over $\mathbb{Q}$, and the index of the orbit module in its saturation is controlled); the annihilator of the span gives rational defining equations degree by degree. The argument for this step is in the paragraph "Descent of the group" of the proof of Theorem 7.3 of the period preprint and is not repeated here.

**Step 3 (the common kernel).** Let $e$ be any integral Betti row on $U$ and $v$ a nonzero algebraic de Rham vector with $e(Mv)=0$. Let $J$ be the common kernel of all rows $eg$ with $g\in G$, put $Q=U_B/J$, $q=\dim Q$ and $\ell=\mathbb{C}\,Mv$. Claim: $J$ is a rational subspace. Uses: these conditions are vanishing conditions in the coordinate ring $\mathbb{Q}[G]$, so $J$ is defined over $\mathbb{Q}$ (complete in this book); over $\mathbb{Q}_2$ any arithmetic image of finite index gives the same kernel by density (in the same proof of the source, not repeated here). Steps 4–6 prove $\ell\subset J_{\mathbb{C}}$.

**Step 4 (upper bound).** Suppose $\ell⊄ J_{\mathbb{C}}$, so $q>0$. Take a line filtration as in Step 1 of Corollary 3.7, now with $n>3aq/\eta_0$. On the same packets and the same subdivision into digit bands as for Proposition 3.6, push the state $X_U$ encoding the filtration on $U$ forward along the quotient map $\pi:U_B\to Q$, and write $X_Q$ for the result. Claim:

$$\operatorname{size}X_{Q,(0)}\le(2R+3a)q$$

where $\operatorname{size}$ is the size of §5.1 of the source, $R$ is the half-width of the band and the subscript $(0)$ denotes the original packet. Uses: on each subband the joint kernel of the $q$ translated rows has bounded order, and inequality (5.1) of the source splits the size over the rows; Theorem 5.5 of the period preprint (the comparison of Remark 3.5 extending Theorem 3.4 to transverse filtrations, with Theorem 3.1 as input) moves the size of each row, at embeddings chosen once, to the receiving packet $i$, where the translated row becomes the row $\bar{e}$ induced by $e$ on the quotient; then inequality (5.2) of the source and $\bar{e}\pi=e$; finally, since $e$ kills $\ell$, the arrow from $U$ to a single wire bounds each row by $2R+3a$. The argument for this step is in the paragraph "The common kernel of the translates" of the proof of Theorem 7.3 of the period preprint and is not repeated here.

**Step 5 (lower bound).** Let $Y$ be the auxiliary state in packet 0 that puts pure weight $a$ and a single dormant index $-a$ on $U_B$ and keeps the active line filtration. Claim:

$$\operatorname{size}Y_Q\ge 2Rq-3aq+2\eta_0 n,\qquad \operatorname{size}Y_Q\le \operatorname{size}X_{Q,(0)}$$

Uses: the identity from $Y$ to $X_U$ respects weights and both flags and order is preserved under pushforward, which gives the second inequality; Theorem 5.2(4) of the source gives the exact value $\operatorname{size}Y_Q=2Rq-aq+2\eta n-2(1-\eta)aq$, where the active length $\eta$ satisfies $\eta_0\le\eta\le1$. The order statement and the exact value are argued in the same proof of the source and are not repeated here. Deducing the first inequality from the exact value is complete in this book: $2\eta n\ge2\eta_0 n$, and $1-\eta\le1$ gives $-aq-2(1-\eta)aq\ge-3aq$.

**Step 6 (the row relation holds on the whole group).** By Steps 4 and 5, $2Rq-3aq+2\eta_0 n\le(2R+3a)q$, that is $n\le3aq/\eta_0$, contradicting the choice of $n$ in Step 4. Hence $\ell\subset J_{\mathbb{C}}$: from $e(Mv)=0$ we get $e(gMv)=0$ for every $g\in G(\mathbb{C})$. This step is complete in this book; the band width $R$ cancels, leaving only the constants $a$ and $\eta_0$.

**Step 7 (polynomial relations).** Claim: for every polynomial $P$ with algebraic coefficients, $P(M)=0\implies P(gM)=0$. Uses: by Lemma 1.5, write $P$ as a row evaluation on $\bigoplus_{k}M^{\otimes k}$, with one tensor power per monomial (degree zero allowed), a row selecting the positions of the monomials and an algebraic vector supplying the coefficients; the same $g$ acts on every summand. Applying Steps 3–6 to this sum gives the claim. The part from Lemma 1.5 is complete in this book; that the arithmetic image on this sum is dense in the image of $G$ is in the same proof of the source.

**Step 8 (transcendence degree).** Claim: $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(M)\ge \dim G$. This step is complete in this book: let $Z$ be the algebraic locus of $M$ among invertible matrices, the common zero set of all polynomials with algebraic coefficients satisfied by $M$. Its dimension is $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(M)$ and does not change on extension to $\mathbb{C}$. By Step 7, $Z(\mathbb{C})⊇ G(\mathbb{C})M$. Since $M$ is invertible, $g\mapsto gM$ is an isomorphism from $G(\mathbb{C})$ onto the orbit, which therefore has dimension $\dim G$. ∎

The dependencies of the proof of Theorem 3.9 are as follows.

| Step | Results used | Complete in this book |
|---|---|---|
| 1 connectedness | first paragraph of the proof of Theorem 7.3 of the source | yes |
| 2 descent to $\mathbb{Q}$ | Theorem 6.1 of the source | no, see §6 and the proof of Theorem 7.3 of the source |
| 3 common kernel | proof of Theorem 7.3 of the source | partly: rationality yes, density in the source |
| 4 upper bound | (5.1), (5.2), Theorem 5.5 of the source; Theorems 3.1 and 3.4 of this chapter | no, see the proof of Theorem 7.3 of the source |
| 5 lower bound | Theorem 5.2(4) of the source | partly: the inequality from the exact value |
| 6 row relation on the whole group | Steps 4 and 5 | yes |
| 7 polynomial relations | Lemma 1.5; density in the source | partly |
| 8 transcendence degree | Step 7 | yes |

**Remark 3.10 (where the comparison tools enter).** The upper bound of Proposition 3.6 comes from Theorem 3.1 (summing expected losses over the places for tensors over a totally imaginary field) and Theorem 3.4 (simultaneous choice of two embeddings): the first keeps the weighted sum of local losses within $\lambda$ times the height, the second makes the same tests comparable on both sides. The two-error bound ([Chapter 15](#/read/two-error-bound)) is invoked directly in the argument for $p$-adic logarithms in Section 6. The containment in Theorem 3.9 leaves the general Grothendieck period conjecture unresolved.

**Corollary 3.11 (elliptic curves without complex multiplication).** Let an elliptic curve be defined over a number field and have no geometric complex multiplication. Serre's open image theorem (a known theorem; the source cites Serre, *Abelian ℓ-adic representations*, IV §2.2; for a modern statement see [the introduction of Zywina 2024](https://arxiv.org/abs/2403.16147)) gives $G=\mathrm{GL}_2$, of dimension 4. If Theorem 3.9 holds, since the period matrix has only four entries, both periods and both quasiperiods are algebraically independent together.

**Theorem 3.12 (Mumford–Tate conjecture for abelian varieties, preprint theorem).** Let $A$ be an abelian variety over a number field $F\subset\mathbb{C}$, let $\ell$ be any prime, and let $G_\ell$ be the identity component of the Zariski closure of the Galois image on the rational Tate module. Then $G_\ell$ equals the base change to $\mathbb{Q}_\ell$ of the Mumford–Tate group of $A$, which is determined by the Hodge structure. The same equality holds at every prime $\ell$ for a finite sum of 1-motives over a number field. Source: [Mumford–Tate preprint](#/papers/382-5), Theorem 1.1 (abelian varieties) and Theorem 1.2 (1-motives). This requires an additional group-theoretic argument; equal commutants alone would be insufficient.

## The complex Schanuel theorem and its consequences

This section states the complex Schanuel theorem, sketches the proof of differential independence, and derives several statements of classical conjectural form.

**Theorem 4.1 (complex Schanuel theorem; preprint theorem).** For every finite complex tuple $z$,

$$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,e^z) \ge r(z)$$

By Proposition 2.4 it follows from Theorem 2.2. Source: [complex Schanuel preprint](#/papers/382-4), Theorem 1.1.

**Proposition 4.2 (group germ for moving endpoints; preprint proposition).** Let $\theta=2\pi i,z_1,\dots,z_s$ be linearly independent over $\mathbb{Q}$, put $y_j=e^{z_j}$, and suppose $y_1$ is transcendental. Let $W$ be a smooth affine open subset of the locus over $\overline{\mathbb{Q}}$ of the point $x=(\theta,z,y)$ (the common zero set of all polynomials with algebraic coefficients it satisfies, an irreducible variety), with coordinate functions $(t,z,y)$, and near $x$ choose local logarithms agreeing with $z$ at $x$. Consider the affine group $\mathrm{Aff}_s=\mathrm{G}_m⋉\mathrm{G}_a^{s}$ with product $(a,b)(a',b')=(aa',b+ab')$, and the map and its left logarithmic differential

$$Φ=\left(\frac{t}{\theta},\frac{z-\log y}{\theta}\right),\qquad \omega=Φ^{-1}dΦ$$

Then there are an algebraic subgroup $H\subset\mathrm{Aff}_s(\mathbb{C})$ whose germ at the identity lies in the image germ $Φ(W,x)$ and a vector $v\in T_xW$ with $\omega_x(v)\in\mathrm{Lie}\,H$ and $dy_1(v)\ne0$. Source: complex Schanuel preprint, Proposition 2.1, proved in Sections 4–7 of the source.

*Proof, step by step.* For $p$ near $x$ put $Φ_p(w)=Φ(p)^{-1}Φ(w)$, and let $Y_p=Φ_p(W,p)$ be its image germ at the identity $1$.

**Step 1 (approximating branches and the arithmetic monodromy group).** Claim: $x$ can be approximated by points $p$ on small analytic branches $S$ of algebraic varieties; each branch determines an arithmetic monodromy group $H$ of Kummer type (Lemma 3.1 of the source), and $Φ_p(S,p)\subseteq(H,1)$. The argument for this step is in Section 4 of the source and is not repeated here.

**Step 2 (the vanishing filtration).** Write $h=\dim H$. Let $Q_d$ be the space of polynomials of degree at most $d$ on $\mathrm{Aff}_s$ modulo those vanishing on $H$, so $q=\dim Q_d=(d+h)!/(d!\,h!)$. Claim: there is an algebraic transverse filtration whose induced filtration on $Q_d$ is

$$(F'_p)^j=\operatorname{ker}\big(Q_{d,\mathbb{C}}\to 𝒪/(J_H+J_Y+𝔪^j)\big)\qquad(1\le j\le n)$$

where $𝒪$ is the analytic local ring of $\mathrm{Aff}_s$ at $1$ with maximal ideal $𝔪$, and $J_H,J_Y$ are the ideals of $H$ and $Y_p$; in particular $(F'_p)^1$ is the kernel of evaluation at $1$. Uses: Section 5.1 and Lemma 5.2 of the source. The argument for this step is in the source and is not repeated here.

**Step 3 (codimension bound).** Claim: if $(H,1)⊈ Y_p$, then $\operatorname{codim}(F'_p)^j\le C_1 j^{h-1}$ with $C_1$ independent of $p,H,j$. Uses: Lemma 5.1 of the source (uniform order of contact and constructibility). The argument for this step is in the source and is not repeated here.

**Step 4 (lower bound).** Truncate at $n=Ld$ with $L$ a positive integer. Claim: if $(H,1)⊈ Y_p$, then

$$\bar{m}_{n}\ge Ld-C_1 h!\,L^{h}$$

This step is complete in this book. By Definition 1.7, $q\,\bar{m}_n=\sum_{j=1}^{n}\dim(F'_p)^j=nq-\sum_{j=1}^{n}\operatorname{codim}(F'_p)^j$. By Step 3 the sum of codimensions is at most $C_1\sum_{j=1}^{n}j^{h-1}\le C_1 n^h$. Also $q=(d+h)!/(d!\,h!)\ge d^h/h!$. Hence $\bar{m}_n\ge n-C_1 h!\,n^h/d^h=Ld-C_1h!\,L^h$.

**Step 5 (upper bound).** Claim: for fixed $d,n$, on sufficiently late branches $\bar{m}_n\le(3-\eta_0)/(2\eta_0)\cdot2d=Cd$, where $C=(3-\eta_0)/\eta_0$ and $\eta_0>0$ depends only on the scale parameters, not on $d,n$. Uses: Proposition 3.6 with $a=2d$; the bound $2d$ for the absolute weights and Hodge indices on $Q_d$ comes from the weights of the Tate line and the relative cohomology together with strictness (Section 3.3 of the source). The hypotheses of Proposition 3.6 are verified one by one in the proof of Proposition 6.1 of the source (Section 6.2) and are not repeated here; the substitution $a=2d$ is complete in this book.

**Step 6 (containment).** Claim: $(H,1)\subseteq Y_p$. This step is complete in this book: first fix an integer $L>C$; since $1\le h\le s+1$, then fix $d$ with $(L-C)d>C_1h!\,L^h$ for every such $h$, that is $Ld-C_1h!\,L^h>Cd$. The lower bound of Step 4 then exceeds the upper bound of Step 5, so the hypothesis of Step 4 fails.

**Step 7 (tangent vector and return to the original point).** Claim: some $v\in T_pS$ moves $y_1$ and satisfies $\omega_p(v)\in\mathrm{Lie}\,H$; moreover the same kind of $H$ and $v$ exist at $x$ itself, and $Y_x=Φ(W,x)$. Uses: differentiate the inclusion of Step 1 along $v$; Lemma 5.1 of the source shows that the points admitting such $H,v$ form a constructible set over $\overline{\mathbb{Q}}$, whose Zariski closure contains $x$, hence equals $W$ by genericity of $x$, and so contains $x$. The argument for this step is in Section 7 of the source and is not repeated here. ∎

*Proof of Theorems 2.2 and 4.1, step by step.* Write $w(z)=dz-d(e^z)/e^z\in\Omega^1_{\mathbb{C}/\mathbb{Q}}$ and $\theta=2\pi i$.

**Step 1 (properties of $w$).** Claim: $w(z+z')=w(z)+w(z')$, so $w$ is $\mathbb{Q}$-linear; $w(\theta)=d\theta$; and if $e^z$ is algebraic, then $w(z)=dz$. This step is complete in this book: from $e^{z+z'}=e^ze^{z'}$ and the product rule, $d(e^{z+z'})/e^{z+z'}=d(e^z)/e^z+d(e^{z'})/e^{z'}$, and $d$ itself is additive, so $w$ is additive; an additive map is linear over the rationals. If $\alpha$ is algebraic with minimal polynomial $f$, then $0=d(f(\alpha))=f'(\alpha)\,d\alpha$ with $f'(\alpha)\ne0$, so $d\alpha=0$; this covers $e^{\theta}=1$ and every algebraic $e^z$.

**Step 2 (a minimal counterexample).** Claim: if Theorem 2.2 fails for some tuple, there is $s\ge0$ such that $\theta,z_1,\dots,z_s$ are linearly independent over $\mathbb{Q}$ while $d\theta,w(z_1),\dots,w(z_s)$ are linearly dependent over $\mathbb{C}$; take $s$ minimal. This step is complete in this book: by Step 1 the image under $w$ of the rational span of the tuple is spanned by $r(z)$ vectors, so always $\dim_{\mathbb{C}}⟨w(z_j)⟩_j\le r(z)$, and failure means strict inequality. Adjoining $\theta$ raises the rational rank by at most one and the differential rank by at most the same amount, so the deficit stays positive; take a rational basis beginning with $\theta$ and then a shortest such basis.

**Step 3 (all endpoints algebraic).** Claim: if every $y_j=e^{z_j}$ is algebraic, then $\theta,z_1,\dots,z_s$ are algebraically independent, contradicting Step 2; hence we may assume $y_1$ transcendental. Uses: Proposition 3.2 of the source, which applies Corollary 3.7 (the fixed line test) to the polynomial spaces $A_d$, with the spanning of translates supplied by the Kummer image of Lemma 3.1 of the source; this part is in Section 3.3 of the source and is not repeated here. The contradiction from algebraic independence is complete in this book: then $w(z_j)=dz_j$ by Step 1, and the differentials of algebraically independent elements are linearly independent (the standard fact in the proof of Proposition 2.4).

**Step 4 (the image space contains no rational translation).** Put $A_p=\omega_p(T_pW)$. Claim: $A_x$ is a proper subspace of codimension one in $\mathrm{Lie}\,\mathrm{Aff}_s(\mathbb{C})$, and $(0,m)∉ A_x$ for every nonzero $m\in\mathbb{Q}^s$. Uses: every tangent vector at $x$ comes from a field derivation, and pairing gives exactly the dependent differentials of Step 2 divided by $\theta$; then the minimality of $s$. The argument for this step is in Section 2 of the source and is not repeated here.

**Step 5 (group germ).** Proposition 4.2 supplies the algebraic subgroup $H$ and the tangent vector $v$.

**Step 6 (residues).** Claim: there is a nonzero $m\in\mathbb{Z}^s$ with $(0,m)\in A_x$, contradicting Step 4. Uses: take the Zariski closure of the graph of $Φ$ over the inverse image of $H$ and, on a projective model, a prime divisor along which $y_1$ has nonzero order; the residues of the $dy_j/y_j$ are the integer orders $m_j$ and exact differentials have zero residue (Rosenlicht's simple-pole argument), so $m$ lies in a fixed image space; then $\mathrm{Ad}(a,b)(0,m)=(0,am)$ moves it back to $A_x$. The argument for this step is in Section 2 of the source and is not repeated here. Hence Theorem 2.2 holds.

**Step 7 (the Schanuel inequality).** By Proposition 2.4, Theorem 2.2 implies Theorem 4.1. This step is complete in this book. ∎

The dependencies of the proof of Theorem 4.1 are as follows.

| Step | Results used | Complete in this book |
|---|---|---|
| 1 properties of $w$ | Definition 2.1 | yes |
| 2 minimal counterexample | Step 1 | yes |
| 3 algebraic endpoints | Corollary 3.7; Proposition 3.2 and Lemma 3.1 of the source | partly: the contradiction yes |
| 4 no rational translation | Section 2 of the source | no, see Section 2 of the source |
| 5 group germ | Proposition 4.2 (Steps 4 and 6 complete, Step 5 uses Proposition 3.6) | partly |
| 6 residues | Section 2 of the source | no, see Section 2 of the source |
| 7 Schanuel inequality | Proposition 2.4 | yes |

**Corollary 4.3.** If Theorem 4.1 holds, then $e$ and $\pi$ are algebraically independent over $\mathbb{Q}$; in particular $e+\pi$ is transcendental.

*Proof.*

1. Set $z=(1,i\pi)$. Comparing real and imaginary parts gives $r(z)=2$. The exponentials are $e,-1$.
2. By Theorem 4.1, $\mathbb{Q}(1,i\pi,e,-1)=\mathbb{Q}(e,i\pi)$ has transcendence degree at least 2. Adjoining the algebraic number $i$ leaves transcendence degree unchanged, so $\mathbb{Q}(e,\pi)$ has transcendence degree at least 2 and its two generators are algebraically independent. If $e+\pi$ were algebraic, its minimal polynomial $P$ would give the relation $P(e+\pi)=0$, a contradiction. ∎

**Corollary 4.4 (Lindemann–Weierstrass theorem).** If algebraic numbers $z_1,\dots,z_m$ are linearly independent over $\mathbb{Q}$, then $e^{z_1},\dots,e^{z_m}$ are algebraically independent over $\mathbb{Q}$. This is a known theorem (Lindemann 1882, Weierstrass 1885); we show that it is a special case of Theorem 4.1.

*Proof.* Here $r(z)=m$, and the $z_j$ are algebraic, so $\mathbb{Q}(z,e^z)$ is algebraic over $\mathbb{Q}(e^z)$ and the two fields have the same transcendence degree. By Theorem 4.1, $\mathbb{Q}(e^{z_1},\dots,e^{z_m})$ has transcendence degree at least $m$; it is generated by $m$ elements, so these are algebraically independent. ∎

**Corollary 4.5 (four exponentials; preprint corollary).** If each of the pairs $x_1,x_2$ and $y_1,y_2$ of complex numbers is linearly independent over $\mathbb{Q}$, at least one of the four $e^{x_i y_j}$ is transcendental. Source: complex Schanuel preprint, Corollary 1.3.

**Example 4.6.** Take $(\ln 2,\ln 3)$ and $(1,t)$ for real irrational $t$. Corollary 4.5 says that at least one of $2^t,3^t$ is transcendental, without indicating which one.

**Example 4.7.** Take $z=(\ln 2,2\pi i)$. Comparing real and imaginary parts gives $r(z)=2$, and the exponentials are $2,1$, so by Theorem 4.1 the numbers $\ln 2$ and $2\pi i$ are algebraically independent. The two-dimensional example of [Periods](#/read/period-prelims) gives the same conclusion assuming the period orbit theorem: the arithmetic monodromy group is the two-dimensional affine group, whose orbit on the second column of the period matrix is Zariski dense.

## Odd zeta values and the example of weight 8

This section states the algebraic independence of odd zeta values and the Hoffman basis, and computes the dimension recurrence for the basis.

**Theorem 5.1 (odd zeta values; preprint theorem).** $\pi,\zeta(3),\zeta(5),\dots$ are jointly algebraically independent over the field $\overline{\mathbb{Q}}$ of all algebraic numbers, that is, every finite subfamily is algebraically independent. Source: [odd zeta preprint](#/papers/382-6), Theorem 1.1.

**Remark 5.2.** Even values cannot join the list because, for instance, $6\zeta(2)=\pi^2$.

**Example 5.3 ($\zeta(3)$ as an iterated integral).** On the projective line punctured at $0,1,\infty$, integrating $dt/(1-t),dt/t,dt/t$ in succession along the unit interval gives $\zeta(3)$.

*Proof.* The first integral is $-\ln(1-t)=\sum_{k\ge1}t^k/k$. Each of the remaining two integrations of $dt/t$ from 0 divides the term indexed by $k$ by one more factor of $k$. Evaluation at 1 yields $\sum_{k\ge1}1/k^3$. ∎

**Remark 5.4 (structure of the proof).** These iterated integrals fit into finite truncations of path period data and so fall within the scope of Theorem 3.9. The source also needs Zariski density of the $2$-adic image in the relevant group at each length cutoff. Only then is the orbit large enough to ensure that evaluating Brown's motivic multiple zeta algebra at its numerical periods introduces no new relations. A basis in the motivic algebra alone gives no such guarantee.

**Definition 5.5 (multiple zeta values).** For positive integers $n_1,\dots,n_r$ with $n_r\ge2$, let $\zeta(n_1,\dots,n_r)$ be the sum of $1/(m_1^{n_1}\cdots m_r^{n_r})$ over $0<m_1<\dots<m_r$. Its **weight** is $n_1+\dots+n_r$. The multiple zeta values using only 2 and 3 as exponents form the **Hoffman family**.

**Theorem 5.6 (Brown, known theorem).** The Hoffman family spans all multiple zeta values over $\mathbb{Q}$. Source: [Brown 2011](https://arxiv.org/abs/1102.1312).

**Theorem 5.7 (Hoffman basis, preprint theorem).** Let $E=\mathbb{Q}$ or $\overline{\mathbb{Q}}$. The Hoffman family is an $E$-basis of the $E$-algebra generated by the multiple zeta values; in each weight $w$ the corresponding subfamily is a basis of the $E$-span of the multiple zeta values of weight $w$. Source: odd zeta preprint, Theorem 1.2.

**Proposition 5.8.** Let $d_w$ be the number of Hoffman words of weight $w$. Then

$$d_w=d_{w-2}+d_{w-3}\quad(w\ge1),\qquad d_0=1,\quad d_j=0\ (j<0)$$

If Theorem 5.7 holds, $d_w$ is the dimension of the span of the multiple zeta values of weight $w$.

*Proof.* The empty word is the only word of weight 0. Sort the words of weight $w\ge1$ by their last exponent: removing a final 2 gives a word of weight $w-2$, removing a final 3 gives a word of weight $w-3$, and both correspondences are bijections. ∎

**Example 5.9.** The four words of weight 8 are $(2,2,2,2)$, $(2,3,3)$, $(3,2,3)$ and $(3,3,2)$, giving $d_6+d_5=2+2=4$. Counting words gives only the size of the proposed basis; linear independence depends on Theorem 5.7.

## The p-adic side

This section states the algebraic independence of $p$-adic logarithms, its consequence for regulators and the full $p$-adic Schanuel theorem, and explains the geometric saving in the proof by mean width.

**Theorem 6.1 ($p$-adic logarithms; preprint theorem).** Fix an embedding of the algebraic numbers into $\mathbb{C}_p$ and normalize $\log_p p=0$. If $p$-adic logarithms of nonzero algebraic numbers are linearly independent over $\mathbb{Q}$, they are algebraically independent over $\overline{\mathbb{Q}}$. In general the rational linear relations generate all polynomial relations. Source: [Leopoldt and Gross–Kuz’min preprint](#/papers/382-7), Theorem 1.1.

**Proposition 6.2 (saving at an intermediate test).** Assume the prices of the [Euclidean price theorem](#/read/euclidean-price-theorem). Put the input $A$, an intermediate test $B$ and the output $C$ at three points of the plane. If $B$ need not read a block label with $q$ possible values, the saving is

$$\frac{|AB|+|BC|-|AC|}{2}\log_2 q$$

For a unit equilateral triangle a bit shared by the endpoints costs 1 and sharing it at all three sites costs $3/2$.

*Proof.* Sharing the label at all three points costs the mean width $W(\{A,B,C\})$ times $\log_2 q$, and sharing it only at the endpoints costs $W(\{A,C\})\log_2 q$. In the plane $W$ is the semiperimeter of the convex hull: the first is the semiperimeter $(|AB|+|BC|+|AC|)/2$ and the second is $|AC|$. Their difference is the stated formula. The semiperimeter of a unit equilateral triangle is $3/2$. ∎

*Proof of Theorem 6.1, step by step.* Write $L_i=\log_p\alpha_i$. We quote one lemma of the source: for a nonzero algebraic $\alpha$, $\log_p\alpha=0$ if and only if $\alpha^m\in p^{\mathbb{Z}}$ for some positive integer $m$ (Lemma 2.1 of the source; its proof uses only that the $p$-adic logarithm and exponential are inverse on a small disk, and is not repeated here).

**Step 1 (normalization).** Claim: the $\alpha_i$ can be replaced by local units so that $\ell_i=cL_i$, for one positive integer $c$, lie in the disk on which the $p$-adic logarithm and exponential are inverse, and the $\ell_i$ remain linearly independent over $\mathbb{Q}$. This step is complete in this book: choose a positive integer $c_0$ with every $c_0v_p(\alpha_i)$ an integer and replace $\alpha_i$ by $\alpha_i^{c_0}p^{-c_0v_p(\alpha_i)}$; since $\log_p p=0$ the logarithm becomes $c_0L_i$. A further common power enters the disk. All logarithms are multiplied by the same positive integer, so linear independence is preserved.

**Step 2 (an integral relation).** Claim: if $L$ satisfies a nonzero polynomial relation with algebraic coefficients, there is a nonzero primitive integer polynomial $A$ of degree at most $k$ vanishing at $\ell$, whose height $H(A)$ (largest absolute coefficient) is a constant independent of the later scale. This step is complete in this book: take the product of the conjugate polynomials over all embeddings of the coefficient field; it is Galois invariant, so its coefficients are rational; it is nonzero and has the original polynomial as a factor, so it vanishes at $L$. Clearing denominators gives an integer polynomial $A_0$; clearing denominators in $A_0(Z/c)$ and dividing by the gcd of the coefficients gives $A$.

**Step 3 (character basis).** Claim: for every sufficiently large scale $M$ there are an integer $m\in[M,2M]$ prime to $p$ and a subgroup $S$ of index $m$ such that the character data are well conditioned, and for the image $S'$ of $S$ under every invertible linear relabeling and every nonzero rational subspace $W$ of dimension less than $\dim W_0$, the reduction of $W$ meets few cosets of $S'$ (written $d_W(S')\ge D$ in the source), with $D\to\infty$ and $D$ satisfying the growth condition $R^{\omega(1)}\le D\le m^{o(1)}$ of (3.6) in the source ($R=2(\log X)^2$, $X=\log m$), which Step 4 requires. Uses: Proposition 3.3 of the source, proved in Section 10 of the source with Proposition 4.2 of the source (the obstruction at complex places). The argument for this step is in the source and is not repeated here.

**Step 4 (the obstruction at finite places).** Claim: with the data of Step 3 there is no sequence of nonzero primitive integer polynomials $A$ of degree at most $k$ with

$$H(A)=D^{o(1)},\qquad |A(\ell)|_p\le2^{-M^2}$$

Uses: Proposition 3.4 of the source, deduced from Proposition 4.3 of the source. If such $A$ existed, a tensor power of a product could be approximated by interpolation at the places above $p$, with samples having repeated blocks at the complex embeddings; Section 5 of the source uses a shared-index saving as in Proposition 6.2 to show that every model with repeated blocks has value of the geometric tensor functional below that of the target by at least a constant times $U^{-40}$ (so stated in Section 4.2 of the source; Lemmas 5.1, 5.2 and Section 5.4 write this difference as “at least $\gamma/2$”, where $\gamma$ is fixed by the placement parameter $\eta=U^{-20}$ and $1+2\gamma=\sqrt{1+4\eta^2}$, so $\gamma\sim U^{-40}$; the two statements are the same quantity, with any constant below $1/2$); Section 6 of the source combines the local models by a weighted field trace into a decomposition $Y=A'+Z+E$ with the entries of $A'$ divisible by $2^q$ and those of $Z$ in $2^{-m}\mathbb{Z}$; Lemma 5.3 of the source uses Theorem 3.1 of [Chapter 15](#/read/two-error-bound) (the two-error bound) to get $t\,w(T_{\mathrm{id}})-\mathcal{P}(Z)\le O(1)$; Sections 3.4 and 5.1 of the source take logarithms in the estimates to base two, so $\alpha=\log(1+3‖E‖_F/‖Y‖_F)$, $\log D_Y$ and $w$ in (5.4) of the source are all $\log_2$, in agreement with Theorem 3.1 of Chapter 15 (whose source 382-1 also uses binary logarithms). The argument for this step is in Sections 4–9 and 11 of the source and is not repeated here. The comparison of exponents is complete in this book: with $t=U^{100}$ copies in the tensor power and a difference of at least a constant times $U^{-40}$ per copy, the total difference is at least a constant times $U^{60}$; summing $2^{O(U)}$ terms adds only $O(U)$ to the upper bound (by the sum rule (5.1) of the source the increase is at most $Δ\log_2 2^{O(U)}$ with $Δ$ bounded), and rounding to the dyadic grid also costs only $O(U)$ (Section 6 of the source), so the total difference tends to infinity and cannot be bounded by $O(1)$.

**Step 5 (algebraic independence).** The polynomial $A$ of Step 2 is fixed, so $H(A)$ is bounded while $D\to\infty$, hence $H(A)=D^{o(1)}$; and $A(\ell)=0$. This contradicts Step 4. Hence linearly independent $L_i$ are algebraically independent. This step is complete in this book.

**Step 6 (the ideal of relations in general).** Claim: the ideal of all polynomial relations with algebraic coefficients among $L_1,\dots,L_s$ is generated by linear forms $\sum_in_iX_i$ with $n_i\in\mathbb{Z}$ and $(\prod_i\alpha_i^{n_i})^m\in p^{\mathbb{Z}}$ for some $m>0$. Uses: Proposition 2.2 of the source. This step is complete in this book: let $L_1,\dots,L_r$ be a basis of their rational span and write the others as $L_j=\sum_i c_{ji}L_i$ with $c_{ji}\in\mathbb{Q}$. Let $I$ be the ideal generated by the linear forms $X_j-\sum_ic_{ji}X_i$. Every polynomial $P$ is congruent modulo $I$ to a polynomial $\tilde P$ in $X_1,\dots,X_r$ only. If $P(L)=0$, then $\tilde P(L_1,\dots,L_r)=0$, so $\tilde P=0$ by Step 5 and $P\in I$. Clearing denominators makes these forms integral, and $\sum_in_iL_i=0$ means $\log_p\prod_i\alpha_i^{n_i}=0$, which by the quoted lemma is the stated condition. ∎

The dependencies of the proof of Theorem 6.1 are as follows.

| Step | Results used | Complete in this book |
|---|---|---|
| 1 normalization | $\log_p p=0$ | yes |
| 2 integral relation | product of conjugates | yes |
| 3 character basis | Propositions 3.3 and 4.2 of the source | no, see Section 10 of the source |
| 4 obstruction at finite places | Propositions 3.4 and 4.3 and Lemma 5.3 of the source; Proposition 6.2; Theorem 3.1 of Chapter 15 | partly: the comparison of exponents yes |
| 5 algebraic independence | Steps 2 and 4 | yes |
| 6 ideal of relations | Lemma 2.1 and Proposition 2.2 of the source | yes (Lemma 2.1 quoted from the source) |

**Remark 6.3.** If the third point lies between the other two, the saving of Proposition 6.2 vanishes. Hence a non-collinear placement is necessary.

**Corollary 6.4 (ranks of regulators; preprint theorem).** For every number field and prime $p$ the ranks in the table hold. Source: Leopoldt and Gross–Kuz’min preprint, Theorem 1.2.

| For every number field and prime $p$ | Rank given by the source |
|---|---|
| Leopoldt, local logarithms of ordinary units | $r_1+r_2-1$, counting real embeddings and pairs of complex embeddings respectively |
| Gross–Kuz’min, logarithms of local norms of $p$-units at places over $p$ | With $s$ such places the image is the sum-zero hyperplane, of rank $s-1$ |

*Proof, step by step (the Leopoldt part for a totally real cubic field).* Let $F$ be a totally real cubic field, $u,v$ a system of fundamental units and $\rho_1,\rho_2,\rho_3$ the three embeddings of $F$ into $\overline{\mathbb{Q}}$; fix embeddings of $\overline{\mathbb{Q}}$ into $\mathbb{C}_p$ and into $\mathbb{C}$. The argument for general number fields and for the Gross–Kuz’min part is in Section 2.3 of the source and is not repeated here.

**Step 1 (reduction to one determinant).** Claim: the rank is $2=r_1+r_2-1$ if and only if $\Delta_p=\log_p\rho_1(u)\log_p\rho_2(v)-\log_p\rho_1(v)\log_p\rho_2(u)\ne0$. This step is complete in this book: the sum of the three rows is $\log_p$ of the norm $\pm1$, which is zero, so the third row is minus the sum of the first two.

**Step 2 (the quadratic relation is generated by linear ones).** Suppose $\Delta_p=0$. Claim: as a polynomial in four variables, $\Delta$ lies in the ideal generated by the rational linear forms vanishing at the four $p$-adic logarithms. Uses: the second sentence of Theorem 6.1. This step is complete in this book, given Theorem 6.1.

**Step 3 (the linear relations hold for real logarithms).** Claim: if $\sum_{i,j}n_{ij}\log_p\rho_i(u_j)=0$ with $u_1=u$, $u_2=v$ and $n_{ij}\in\mathbb{Z}$, then $\sum_{i,j}n_{ij}\ln|\rho_i(u_j)|=0$. This step is complete in this book: $\beta=\prod_{i,j}\rho_i(u_j)^{n_{ij}}$ is a unit with $\log_p\beta=0$; by Lemma 2.1 of the source, quoted in the proof of Theorem 6.1, $\beta^m\in p^{\mathbb{Z}}$, and since $\beta$ is a unit, $\beta^m=1$, so $|\beta|=1$; take real logarithms.

**Step 4 (contradiction).** By Step 2, $\Delta$ is a polynomial combination of these linear forms, and by Step 3 each of them vanishes at the real logarithms, so the real regulator determinant $\ln|\rho_1(u)|\ln|\rho_2(v)|-\ln|\rho_1(v)|\ln|\rho_2(u)|$ vanishes, contradicting Dirichlet's unit theorem (a known theorem: the regulator is nonzero). This step is complete in this book. ∎

**Theorem 6.5 ($p$-adic Schanuel theorem; preprint theorem).** Normalize $v_p(p)=1$. If every input $z_j$ lies in the open disk $v_p(z_j)>1/(p-1)$, then $\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,\exp_p z)\ge r(z)$. Transcendental exponential values are allowed. Source: [$p$-adic Schanuel preprint](#/papers/382-8), Theorem A.

**Example 6.6.** For $p=2$ the condition is $v_2(z_j)>1$. Since $v_2(4)=2$, the input 4 qualifies; since $v_2(2)=1$, the input 2 lies on the excluded boundary.

**Remark 6.7.** The full argument uses Theorem 6.1 for algebraic endpoints and also invokes the comparison of transverse filtrations mentioned in Remark 3.5.

## Verification scope

This section describes the formal coverage of the results above.

**Remark 7.1 (Lean coverage).** The [Family 382 Lean scope](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/382.md#L16-L25) lists complex and $p$-adic Schanuel, regulator ranks, odd zeta values and multiple zeta values among its targets. General tensor bounds, Hodge comparison, the period orbit theorem and the Mumford–Tate conjecture are outside the Comparator statements.

**Remark 7.2 (curve-period approximation).** A separate [curve-period approximation statement](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/CurvePeriodApproximation.lean#L22-L61) concerns the field generated over the algebraic numbers by iterated integrals between algebraic endpoints on smooth affine curves over the algebraic numbers; it asserts irrationality exponent 2 for every irrational real element of this field. Challenge files state the targets, and external replays are tracked in the [verification records of the appendix](#/read/verification-audit). This book did not rerun these proofs.

**Remark 7.3.** Follow-up preprints that depend on the results of this chapter (relative Schanuel, elliptic Schanuel, irrationality measures and others) are treated in the chapters "Applications of period orbits" and "Transcendence and irrationality measures" of the frontier part.

## Exercises

> Check: Would adjoining $\ln 4$ raise the Schanuel lower bound to 3? What about adjoining $\ln 3$ instead? (Consider the tuples $(\ln 2,2\pi i,\ln 4)$ and $(\ln 2,2\pi i,\ln 3)$.)

> Solution: The first choice cannot work because $\ln 4=2\ln 2$. The second works. Taking imaginary parts eliminates $2\pi i$. Clearing denominators in the remaining rational relation and exponentiating gives $2^m3^n=1$, forcing $m=n=0$. The new exponential remains algebraic.

> Check: In the two-dimensional example of [Periods](#/read/period-prelims), replace the endpoint 2 by $-1$ and use the upper semicircle. Where does the orbit argument for the two-dimensional affine group break?

> Solution: The integral becomes $\pi i$, half of $2\pi i$, giving a linear relation. The selected $N$th root is a primitive root of unity of order $2N$, already fixed when we fix all roots of unity of $2$-power order. Translation is tied to scaling, so the argument for the full two-dimensional group fails.

> Check: Take $p=3$. Which integers may be substituted in Theorem 6.5? Do $3$ and $1$ satisfy the condition?

> Solution: The condition is $v_3(z_j)>1/2$, which for integers means $3\mid z_j$ ($z_j=0$ also qualifies, since $v_3(0)=\infty$). Since $v_3(3)=1>1/2$, the input 3 qualifies; since $v_3(1)=0$, the input 1 does not.

> Check: Use Proposition 5.8 to compute $d_9$ and $d_{10}$, and list all Hoffman words of weight 9.

> Solution: From $d_5=2$, $d_6=2$, $d_7=d_5+d_4=3$ and $d_8=4$ we get $d_9=d_7+d_6=5$ and $d_{10}=d_8+d_7=7$. The words of weight 9 are $(3,3,3)$ and the four arrangements of three 2s and one 3, namely $(3,2,2,2)$, $(2,3,2,2)$, $(2,2,3,2)$, $(2,2,2,3)$, five in all.

> Check: Verify from the definitions that $w(\ln 2)=d(\ln 2)$, $w(1)=-de/e$ and $w(2\pi i+\ln 2)=d(2\pi i)+d(\ln 2)$, where $w(z)=dz-d(e^z)/e^z$.

> Solution: $e^{\ln 2}=2$ is algebraic, so $d2=0$ and $w(\ln 2)=d(\ln 2)$. Since $1$ is rational, $d1=0$, and $e^1=e$, so $w(1)=-de/e$. Since $e^{2\pi i+\ln 2}=2$ is algebraic, $w(2\pi i+\ln 2)=d(2\pi i+\ln 2)=d(2\pi i)+d(\ln 2)$; this agrees with additivity, $w(2\pi i)+w(\ln 2)=d(2\pi i)+d(\ln 2)$.

> Check: In Steps 4–6 of Proposition 4.2 take $h=2$, $C_1=1$ and $\eta_0=1/2$. (a) For $L=4$ and $d=10$, compute the value $n-C_1\sum_{j\le n}j^{h-1}/q$ from Step 4, the lower bound $Ld-C_1h!\,L^h$ of Step 4 and the upper bound $Cd$ of Step 5, and explain why there is no contradiction. (b) For $L=6$, how large must $d$ be to obtain a contradiction?

> Solution: $C=(3-\eta_0)/\eta_0=5$. (a) $n=40$, $\sum_{j=1}^{40}j=820$ and $q=12!/(10!\,2!)=66$, so $40-820/66\approx27.58$; the lower bound of Step 4 is $40-2\cdot16=8$; the upper bound is $Cd=50$. The lower bound is below the upper bound, so there is no contradiction; the reason is $L=4<C$, for which $Ld-32<5d$ holds for every $d$. (b) We need $6d-2\cdot36>5d$, that is $d>72$. For $d=73$ the lower bound $438-72=366$ exceeds the upper bound $365$.

> Check: In Steps 4–6 of Theorem 3.9 take $a=2$, $q=3$ and $\eta_0=1/2$. What is the least admissible integer $n$? Verify that the lower bound of Step 5 then exceeds the upper bound of Step 4. In Corollary 3.7 take $\dim U=2$, $a=2$ and $\eta_0=1/2$, find the least $n$ in the same way, and verify that the mean order exceeds the bound of Proposition 3.6.

> Solution: We need $n>3aq/\eta_0=36$, so the least choice is $n=37$. The lower bound $2Rq-3aq+2\eta_0n=6R-18+37=6R+19$ exceeds the upper bound $(2R+3a)q=6R+18$ by 1. Corollary 3.7 requires $2n>(3-\eta_0)a\dim U/\eta_0=20$, so the least choice is $n=11$; the mean order is $11/2=5.5$, while the bound of Proposition 3.6 is $(3-\eta_0)a/(2\eta_0)=5$.

> Check: Let $F$ be a real quadratic field with fundamental unit $u$. Explain why the Leopoldt part (rank $r_1+r_2-1=1$) follows here from Lemma 2.1 of the source alone, without Theorem 6.1. Why does the conclusion fail if $u$ is replaced by the unit $-1$?

> Solution: The two embeddings give $\log_p\rho_1(u)+\log_p\rho_2(u)=\log_p(\pm1)=0$, so the rank is 1 exactly when $\log_p\rho_1(u)\ne0$. If it were zero, Lemma 2.1 of the source would give $\rho_1(u)^m\in p^{\mathbb{Z}}$; since $u$ is a unit, $\rho_1(u)^m=1$, so $u$ would be a root of unity, contradicting the infinite order of a fundamental unit. There is no quadratic relation to exclude, so Theorem 6.1 is not needed. Since $-1$ is a root of unity, $\log_p(-1)=0$ and the rank is 0; without the hypothesis that the unit has infinite order the conclusion fails.
