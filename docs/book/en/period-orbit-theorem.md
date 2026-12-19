# The period orbit theorem and Schanuel-type results

This chapter states the period orbit theorem and derives from it, together with comparison tools from the same group of preprints, the complex Schanuel theorem, the algebraic independence of odd zeta values and the $p$-adic Schanuel theorem. Section 1 defines rational rank, period relations and the mean truncated order. Section 2 states the differential independence theorem and proves that it implies the Schanuel inequality. Section 3 states the period orbit theorem and explains the two steps of its proof that use tensor comparison. Section 4 derives Lindemann–Weierstrass and four-exponential type statements from complex Schanuel. Section 5 treats odd zeta values and multiple zeta values. Section 6 treats $p$-adic logarithms and $p$-adic Schanuel. Section 7 describes the verification scope. Algebraic independence, transcendence degree, period matrices, monodromy groups, Hodge filtrations and the statement of Schanuel's conjecture are in [Periods](#/read/period-prelims); tensor functionals and local losses are in [Tensor functionals and local losses](#/read/tensor-functionals); the comparison theorems are in [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem) and [The two-error bound](#/read/two-error-bound); Euclidean prices are in [Placements and prices](#/read/placements-prices).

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

**Remark 2.5.** For a fixed object over a number field one can study its period matrix directly. An arbitrary $e^z$ can be transcendental, so treating every endpoint as algebraic would leave a gap. The strategy of the source is to vary the endpoints along the locus defined by the algebraic equations satisfied by $z$ and $e^z$, approximate nearby branches by algebraic points, and compare orders of vanishing. A sketch of this strategy is Proposition 4.2 in Section 4; it uses the mean order bound of Section 3.

Source: [complex Schanuel preprint](#/papers/382-4), Theorem 1.5 and Sections 1 and 4–7.

## The period orbit theorem

This section states two forms of the comparison tools for period problems, the mean order bound they yield, and the period orbit theorem. The steps of the proof that use tensor comparison directly are Theorems 3.1 and 3.4.

**Theorem 3.1 (total loss over all places, preprint theorem).** This theorem uses natural logarithms. Let $K$ be a totally imaginary number field and $T$ a nonzero placed tensor over $K$. For each place $v$ of $K$ let $n_v$ be the local degree divided by $[K:\mathbb{Q}]$, and let $F_v$ be the Euclidean norm of the coefficients at infinite places and the maximum norm at finite places. There is a geometric functional $H$ such that for each $\lambda>0$ there are probability distributions on local functionals $P_v$ satisfying

$$g_v=H(T)+\lambda\ln F_v(T)-P_v(T)\ge 0$$

$$\sum_v n_v\mathbb{E}g_v\le\lambda\sum_v n_v\ln F_v(T)$$

Source: [Hodge filtration preprint](#/papers/382-2), Theorem A.1.

**Corollary 3.2.** Under the hypotheses of Theorem 3.1, let $B$ be the right side, that is $\lambda$ times the height. For $a>0$ the total weight $\sum n_v$ of the places with expected loss $\mathbb{E}g_v\ge a$ is at most $B/a$.

*Proof.* Since $g_v\ge0$, the left side is at least the sum of $n_v\mathbb{E}g_v$ over these places, which is at least $a$ times their total weight. ∎

**Remark 3.3.** Theorem 3.1 is the form of the adelic comparison of [Chapter 14](#/read/adelic-comparison-theorem) over a totally imaginary field. It includes infinite places, and its normalization differs from the simultaneous comparison of Chapter 14.

**Theorem 3.4 (simultaneous choice of embeddings, preprint theorem).** Consider a polarized integral variation of Hodge structures of weight zero on a punctured line, encoded in a finite band of binary digits of lattice coordinates. Under the local and relative height hypotheses of §§H1a–H1c of the source, one can choose one embedding from each of two sets at every scale so that all tests on a prescribed bounded list have matching ultralimits of normalized squared displacement on the two sides. Source: [Hodge filtration preprint](#/papers/382-2), Theorem H.1.

**Remark 3.5.** Separate choices for each test would lose control of the joint kernel. Both the vanishing filtration and the Hodge filtration satisfy Griffiths transversality: differentiation lowers the level by at most one. Theorem 5.5 of the [period preprint](#/papers/382-3) (a preprint theorem) extends the comparison of Theorem 3.4 to such transverse filtrations under its compatibility hypotheses.

**Proposition 3.6 (mean order bound, preprint proposition).** Under the hypotheses of the source on height, transversality and the lattice index of the module spanned by the row translates, one can select points at which the upper limit of the mean order is at most $(3-\eta_0)a/(2\eta_0)$. Here $a$ bounds the absolute weights and Hodge indices, and $\eta_0>0$ depends on the scale parameters. The bound is independent of the truncation. Source: [period preprint](#/papers/382-3), Proposition 7.1.

**Corollary 3.7 (fixed line test; preprint corollary).** Let a system over a number field satisfy the hypotheses of the period preprint, and let $b$ be an integral Betti row whose Galois translates span the whole dual over $\mathbb{Q}_2$ even after every finite extension of the field of definition. If an algebraic vector $v$ satisfies $bMv=0$, then $v=0$. Source: period preprint, Corollary 7.2.

*Sketch of proof.* Suppose $v\ne0$. Take steps 1 through $n$ of the filtration all equal to the line through $v$; the mean order is then $n/\dim V$. At a point no differential condition prevents increasing $n$; for $n$ large this exceeds the bound of Proposition 3.6, a contradiction. ∎

**Definition 3.8 (compatible system and arithmetic monodromy group).** A system at a number field point is compatibly presented if the maps between its Betti, de Rham and arithmetic $2$-adic realizations agree under comparison and the Betti maps respect the mixed Hodge structures. For such a system let $G$ be the descent to $\mathbb{Q}$ of the identity component of the Zariski closure of the $2$-adic Galois image; it is called the arithmetic monodromy group. That this identity component is defined over $\mathbb{Q}$ in the Betti marking is part of the conclusion of Theorem 3.9.

**Theorem 3.9 (period orbit theorem; preprint theorem).** Let the system be as in Definition 3.8. For every polynomial $P$ with algebraic coefficients,

$$P(M)=0 \implies P(gM)=0 \quad (g\in G(\mathbb{C}))$$

In particular, writing $\overline{\mathbb{Q}}(M)$ for the field generated over $\overline{\mathbb{Q}}$ by the entries of $M$, we have $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(M)\ge \dim G$. Source: [period preprint](#/papers/382-3), Theorem 7.3.

*Sketch of proof.* If the row translates fail to span the dual, one must retain their common kernel. It need not be a Hodge substructure, so the source pushes the encoded state of the filtration to the quotient; comparing upper and lower bounds again by Proposition 3.6 shows that a vanishing row relation persists under every translate. By Lemma 1.5 polynomial relations become row relations on tensor powers, which gives the first statement. For the second, since $M$ is invertible, $g\mapsto gM$ preserves dimension. The smallest algebraic locus of $M$ over the algebraic numbers must contain the orbit $G(\mathbb{C})M$ after extension to the complex numbers, so its dimension is at least $\dim G$. ∎

**Remark 3.10 (where the comparison tools enter).** The upper bound of Proposition 3.6 comes from Theorem 3.1 (summing expected losses over the places for tensors over a totally imaginary field) and Theorem 3.4 (simultaneous choice of two embeddings): the first keeps the weighted sum of local losses within $\lambda$ times the height, the second makes the same tests comparable on both sides. The two-error bound ([Chapter 15](#/read/two-error-bound)) is invoked directly in the argument for $p$-adic logarithms in Section 6. The containment in Theorem 3.9 leaves the general Grothendieck period conjecture unresolved.

**Corollary 3.11 (elliptic curves without complex multiplication).** Let an elliptic curve be defined over a number field and have no geometric complex multiplication. Serre's open image theorem (a known theorem; the source cites Serre, *Abelian ℓ-adic representations*, IV §2.2; for a modern statement see [the introduction of Zywina 2024](https://arxiv.org/abs/2403.16147)) gives $G=\mathrm{GL}_2$, of dimension 4. If Theorem 3.9 holds, since the period matrix has only four entries, both periods and both quasiperiods are algebraically independent together.

**Theorem 3.12 (Mumford–Tate conjecture for abelian varieties, preprint theorem).** Let $A$ be an abelian variety over a number field $F\subset\mathbb{C}$, let $\ell$ be any prime, and let $G_\ell$ be the identity component of the Zariski closure of the Galois image on the rational Tate module. Then $G_\ell$ equals the base change to $\mathbb{Q}_\ell$ of the Mumford–Tate group of $A$, which is determined by the Hodge structure. The same equality holds at every prime $\ell$ for a finite sum of 1-motives over a number field. Source: [Mumford–Tate preprint](#/papers/382-5), Theorem 1.1 (abelian varieties) and Theorem 1.2 (1-motives). This requires an additional group-theoretic argument; equal commutants alone would be insufficient.

## The complex Schanuel theorem and its consequences

This section states the complex Schanuel theorem, sketches the proof of differential independence, and derives several statements of classical conjectural form.

**Theorem 4.1 (complex Schanuel theorem; preprint theorem).** For every finite complex tuple $z$,

$$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,e^z) \ge r(z)$$

By Proposition 2.4 it follows from Theorem 2.2. Source: [complex Schanuel preprint](#/papers/382-4), Theorem 1.1.

**Proposition 4.2 (group germ for moving endpoints; preprint argument).** In the setting of the complex Schanuel preprint, the local image contains the required group near its identity.

*Sketch of proof.* Section 6 of the source applies the construction of Section 3 to polynomials of degree at most $d$, with $a=2d$ bounding the absolute weights and Hodge indices. Write $C=(3-\eta_0)/\eta_0$. By Proposition 3.6, truncating at $n=Ld$ gives a mean at most $Cd$. If the local image failed to contain the required group germ, a count of Taylor coefficients in Section 7 of the source would give

$$Ld-C_1 h! L^h \le \bar{m}_{Ld} \le Cd$$

where $h$ is the group dimension and has a fixed upper bound. Fix an integer $L>C$ and then take $d$ large; the left side exceeds the right, a contradiction. The source transports this containment back to the original point and uses the nonzero integer residue of a logarithmic differential at a zero or pole of an endpoint function to rule out a minimal counterexample to Theorem 2.2. ∎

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

*Sketch of proof of Theorem 6.1.* The proposed contradiction in the source turns a hypothetical polynomial relation into repeated matrix blocks, allowing more and more labels to bypass the intermediate test, so that the saving grows as in Proposition 6.2. At a complex embedding the same construction approximately copies the labels at the test as well. A weighted field trace and truncation combine both descriptions into one decomposition whose norm error and denominator-bit ratio decay fast enough for the [two-error bound](#/read/two-error-bound) to bound the spectral drop by a constant, contradicting the growing savings. ∎

**Remark 6.3.** If the third point lies between the other two, the saving of Proposition 6.2 vanishes. Hence a non-collinear placement is necessary.

**Corollary 6.4 (ranks of regulators; preprint theorem).** For every number field and prime $p$ the ranks in the table hold. Source: Leopoldt and Gross–Kuz’min preprint, Theorem 1.2.

| For every number field and prime $p$ | Rank given by the source |
|---|---|
| Leopoldt, local logarithms of ordinary units | $r_1+r_2-1$, counting real embeddings and pairs of complex embeddings respectively |
| Gross–Kuz’min, logarithms of local norms of $p$-units at places over $p$ | With $s$ such places the image is the sum-zero hyperplane, of rank $s-1$ |

*Sketch of proof (totally real cubic field).* Two fundamental units give two columns and three embeddings give three rows whose sum is zero. A vanishing determinant in the first two rows gives a quadratic relation. By Theorem 6.1 it is generated by rational linear relations. Clearing denominators turns each into a product of units with zero logarithm, necessarily a root of unity. Replacing the entries by real logarithms of absolute values preserves all these relations, so the real regulator would vanish, contradicting Dirichlet's unit theorem (a known theorem). ∎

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
