# From period matrices to Schanuel and odd zeta values

How could one rule out every polynomial relation over the rationals between $e$ and $\pi$? The key is to propagate a relation across a family of matrices.

> On 2026-12-16 we checked the relevant statements and arguments in the eight [Family 382 preprints released on December 12](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md#december-12-2026), using the December 11 repository edition. The new results below are claims of the manuscripts. This guide explains key deductions. Independent proof review and Lean coverage have separate scopes.

## Start with two numbers

A tuple is **algebraically independent** over $\mathbb{Q}$ if no nonzero polynomial with rational coefficients vanishes on it. The **transcendence degree** of the field it generates over $\mathbb{Q}$ is the largest size of an algebraically independent set in that field. For example, $\pi$ and $\pi^2$ are both transcendental. Together they contribute only one degree of freedom because the second is the square of the first.

[Theorem 1.1 of the complex Schanuel manuscript](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L155-L167) gives a lower bound we can apply immediately. For a finite complex tuple $z$, write $r(z)$ for the dimension of the rational span of its entries. Take exponentials coordinate by coordinate.

$$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,e^z) \ge r(z)$$

1. Set $z=(1,i\pi)$. Comparing real and imaginary parts gives $r(z)=2$. The exponentials are $e,-1$.
2. Adjoining the algebraic number $i$ leaves transcendence degree unchanged. Thus $\mathbb{Q}(e,\pi)$ has transcendence degree at least 2, forcing its two generators to be algebraically independent. In particular $e+\pi$ would be transcendental. Otherwise its minimal polynomial $P$ would give the relation $P(e+\pi)=0$.

Now try $(i\pi,2i\pi)$. Both exponentials are algebraic, and the right side is just 1. A rational multiple buys no further independence. [Corollary 1.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L281-L301) also gives the four exponentials claim. If each of the pairs $x_1,x_2$ and $y_1,y_2$ is rationally independent, at least one of the four $e^{x_i y_j}$ is transcendental. Take $(\ln 2,\ln 3)$ and $(1,t)$ for real irrational $t$. At least one of $2^t,3^t$ would be transcendental, with no indication which one.

## How periods enter an exponential problem

Follow $u(s)=\exp(sz)$ from $s=0$ to $1$. Since $du/u=z\,ds$, the integral from $1$ to $e^z$ along this path equals $z$. One extra positive turn around the origin preserves the endpoint and adds $2\pi i$ to the integral. Both the form and the path matter.

A **period matrix** pairs the two kinds of data. Integrate a basis of algebraic de Rham classes over a rational basis of Betti cycles to obtain a matrix $M$. In the [period paper's convention](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L139-L155), $c$ goes from Betti to de Rham, so $M=c^{-1}$. This works directly for a fixed object over a number field. An arbitrary $e^z$ can be transcendental, so treating every endpoint as algebraic would leave a gap.

[Sections 1 and 4–7 of the complex Schanuel manuscript](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L170-L215) vary the endpoints subject to the algebraic equations satisfied by $z$ and $e^z$. They approximate nearby branches by algebraic points and compare orders of vanishing. [Theorem 1.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L401-L421) states the resulting rank identity in the space of Kähler differentials of $\mathbb{C}/\mathbb{Q}$.

$$\dim_{\mathbb{C}}\langle dz_j-d(e^{z_j})/e^{z_j}\rangle_j = r(z)$$

Here $d$ is the universal field derivation. Its defining rules for sums and products do not impose the analytic chain rule for the exponential, which would incorrectly make every term zero. Each displayed form lies in the complex span of the differentials of $\mathbb{Q}(z,e^z)$. In characteristic zero that span has dimension equal to the transcendence degree, giving the first inequality.

## Bounding orders of vanishing

In a function space $V$, let $F^j$ consist of functions vanishing to order at least $j$ at zero. These decreasing subspaces form a filtration. Truncate orders at $n$. In an adapted basis a vector of order $l$ gets counted $\min(l,n)$ times, so the mean truncated order is

$$\bar{m}_n = \frac{\sum_{j=1}^{n}\dim F^j}{\dim V}$$

| Basis, $n=6$ | Orders | $\dim F^1,\dots,\dim F^6$ | Mean |
|---|---|---|---|
| $1,t,t^2$ | $0,1,2$ | $2,1,0,0,0,0$ | $1$ |
| $1,t^3,t^6$ | $0,3,6$ | $2,2,2,1,1,1$ | $3$ |

In both bases evaluation at zero gives the row $(1,0,0)$. That row cannot detect even a threefold change in the mean. The paper brings in its translates under the Galois action. The challenge is to compare rows measured at different embeddings on the same finite lattice quotient so that their small joint kernel becomes useful.

**Step 1. Bound the total loss over all places.** [Theorem A.1 in the Hodge paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L386-L436) uses natural logarithms. Take a nonzero placed tensor $T$ over a totally imaginary number field $K$. Let $n_v$ be the local degree divided by $[K:\mathbb{Q}]$. Write $F_v$ for the Euclidean norm of the coefficients at infinity and the maximum norm at finite places. The paper claims a geometric functional $H$ such that for each $\lambda>0$ there are distributions on local functionals $P_v$ satisfying

$$g_v=H(T)+\lambda\ln F_v(T)-P_v(T)\ge 0$$

$$\sum_v n_v\mathbb{E}g_v\le\lambda\sum_v n_v\ln F_v(T)$$

The right side is $\lambda$ times the height. If it equals $B$, the total weight of places with expected loss at least $a>0$ is at most $B/a$. This controls exceptional places. The normalization here includes infinite places and differs from the [later simultaneous adelic comparison](#/read/adelic-comparison).

**Step 2. Choose embeddings simultaneously.** [Theorem H.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L13937-L13974) uses a finite band of binary digits of lattice coordinates to encode a polarized integral variation of Hodge structures of weight zero on a punctured line. Under the local and relative height hypotheses of §§H1a–H1c, one can choose one embedding from each of two sets at every scale. All tests on a prescribed bounded list then have matching ultralimits of normalized squared displacement. Separate choices for each test would lose control of the joint kernel. Differentiation lowers both Hodge and vanishing filtrations by at most one step. [Theorem 5.5 of the period paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L2633-L2653) extends the comparison to transverse filtrations under its compatibility hypotheses.

**Step 3. Test a single line.** Under hypotheses on height, transversality and the lattice index of the row translates, [Proposition 7.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L3046-L3055) bounds the upper limit of the mean order at selected points by $(3-\eta_0)a/(2\eta_0)$. Here $a$ bounds the absolute weights and Hodge indices, and $\eta_0>0$ depends on the scale parameters. Crucially, the bound is independent of the truncation.

Consider the [fixed-point case in Corollary 7.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L3176-L3202). Suppose the Galois translates of an integral Betti row $b$ span the whole dual over $\mathbb{Q}_2$ even after every finite extension. If a nonzero algebraic vector $v$ satisfied $bMv=0$, take steps 1 through $n$ of the filtration all equal to the line through $v$. The mean becomes $n/\dim V$. At a point, no differential condition prevents us from increasing $n$ until this exceeds the bound.

**How does this bound handle moving endpoints?** [Section 6 of the complex Schanuel paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L1464-L1478) applies the construction to polynomials of degree at most $d$, with $a=2d$ bounding the absolute weights and Hodge indices. Write $C=(3-\eta_0)/\eta_0$. Truncating at $n=Ld$ gives a mean at most $Cd$. If the local image failed to contain the required group near its identity, a [count of Taylor coefficients in §7](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L1728-L1765) would force

$$Ld-C_1 h! L^h \le \bar{m}_{Ld} \le Cd$$

Here $h$ is the group dimension and has a fixed upper bound. Fix an integer $L>C$ and then take $d$ large. The left side exceeds the right, forcing containment of the group germ. The manuscript transports this containment back to the original point and uses the nonzero integer residue of a logarithmic differential at a zero or pole of an endpoint function to rule out a minimal counterexample to the rank identity.

## From a row to an orbit

If the rows fail to span the dual, one must retain their common kernel. It need not be a Hodge substructure, so the authors push the encoded state of the filtration to the quotient. Comparing upper and lower bounds again shows that a vanishing row relation persists under every translate. [Theorem 7.3 and its proof](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L3210-L3340) then handle polynomials by tensor powers.

For example, the two products in $M_{11}M_{22}-M_{12}M_{21}$ are entries of $M\otimes M$. A direct sum of tensor powers accommodates different degrees, turning a polynomial equation into one linear relation. The **same group element** acts on every factor.

For a compatibly presented system at a number field point, let $G$ be the descent to the rationals of the identity component of the Zariski closure of the $2$-adic Galois image. For every polynomial $P$ with algebraic coefficients the manuscript claims

$$P(M)=0 \implies P(gM)=0 \quad (g\in G(\mathbb{C}))$$

Compatibility here requires maps to agree across the Betti, de Rham and arithmetic $2$-adic realizations under comparison and to respect the corresponding mixed Hodge structures. Since $M$ is invertible, $g\mapsto gM$ preserves dimension. The smallest algebraic locus of $M$ over the algebraic numbers must contain this orbit after extension to the complex numbers. The entries of $M$ thus have transcendence degree at least $\dim G$. This containment leaves the general Grothendieck period conjecture unresolved.

- **Elliptic curves without complex multiplication.** For such a curve over a number field, with no geometric complex multiplication, [Serre's open image theorem](https://arxiv.org/abs/2403.16147) gives $G=\mathrm{GL}_2$, of dimension 4. There are only four entries, so the [paper deduces algebraic independence of both periods and both quasiperiods together](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L188-L211).
- **General abelian varieties.** [Theorems 1.1 and 1.2 of the Mumford–Tate manuscript](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/build/main.tex#L99-L167) concern abelian varieties and finite sums of 1-motives over number fields. For every prime $\ell$ they identify the connected algebraic Galois group $G_\ell$ with the Mumford–Tate group of the Hodge structure after base change to $\mathbb{Q}_\ell$. This requires an additional group-theoretic argument. Equal commutants alone would be insufficient.

## Odd zeta values and four basis elements of weight 8

[Theorems 1.1 and 1.2 of the odd zeta manuscript](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/build/main.tex#L116-L173) claim joint algebraic independence of $\pi,\zeta(3),\zeta(5),\dots$ over the algebraic numbers. This means independence of every finite subfamily. Even values cannot join the list because, for instance, $6\zeta(2)=\pi^2$.

Where do matrices enter? On the projective line punctured at $0,1,\infty$, integrate $dt/(1-t),dt/t,dt/t$ in succession along the unit interval. The first integral gives $-\ln(1-t)=\sum_{k\ge1}t^k/k$. Each remaining integration divides the term indexed by $k$ by one more factor of $k$. Evaluation at 1 yields $\sum_{k\ge1}1/k^3=\zeta(3)$. These iterated integrals fit into finite truncations of path period data.

[Sections 3–5 of the paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/build/main.tex#L223-L305) also need Zariski density of the $2$-adic image in the relevant group at each length cutoff. Only then is the orbit large enough to ensure that evaluating Brown's motivic multiple zeta algebra at its numerical periods introduces no new relations. A basis in the motivic algebra alone gives no such guarantee.

A multiple zeta value $\zeta(n_1,\dots,n_r)$ sums $1/(m_1^{n_1}\cdots m_r^{n_r})$ over $0<m_1<\dots<m_r$, with positive $n_i$ and $n_r\ge2$. Its weight is the sum of the exponents. [Brown showed in 2011](https://arxiv.org/abs/1102.1312) that the Hoffman family, using only 2 and 3 as exponents, spans all multiple zeta values over the rationals. The new claim is that it forms a basis over both the rationals and the algebraic numbers and remains linearly independent across weights. If the numerical basis claim holds, sorting by the last exponent gives the dimension recurrence

$$d_w=d_{w-2}+d_{w-3}\quad(w\ge1),\qquad d_0=1,\quad d_j=0\ (j<0)$$

The four words of weight 8 are $(2,2,2,2)$, $(2,3,3)$, $(3,2,3)$ and $(3,3,2)$, giving $d_6+d_5=2+2=4$. Counting words establishes the size of the proposed basis. Linear independence needs the preceding argument.

## A second route through p-adic logarithms

[Theorem 1.1 in the Leopoldt and Gross–Kuz’min paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/build/main.tex#L199-L220) fixes an embedding of the algebraic numbers into $\mathbb{C}_p$ and normalizes $\log_p p=0$. For $p$-adic logarithms of nonzero algebraic numbers the authors claim that rational linear independence implies algebraic independence over the algebraic numbers. In general the rational linear relations generate the ideal of all polynomial relations.

Here the geometry is visible directly. Put the input $A$, an intermediate test $B$ and the output $C$ at the vertices of a unit equilateral triangle. A bit shared by the endpoints costs 1. Sharing it at all three sites costs $3/2$. If $B$ need not read a block label with $q$ possible values, the saving is

$$\frac{|AB|+|BC|-|AC|}{2}\log_2 q$$

[The proposed contradiction](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/build/main.tex#L825-L889) turns a hypothetical polynomial relation into repeated matrix blocks, allowing more and more labels to bypass the intermediate test. At a complex embedding the same construction approximately copies the labels at the test as well. A weighted field trace and truncation combine both descriptions into one decomposition. Its norm error and denominator-bit ratio decay fast enough for [ATG Theorem 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L234-L265) to bound the spectral drop by a constant, contradicting the growing savings. Move the third point between the other two on the [convex hull canvas](#/lab?preset=mean-width). The saving vanishes, showing why the geometry matters.

[Theorem 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/build/main.tex#L361-L416) applies the weak logarithm result to regulator minors. For a totally real cubic field, two fundamental units give two columns and three embeddings give three rows whose sum is zero. A vanishing determinant in the first two rows gives a quadratic relation. Under the weak result it follows from rational linear relations. Clearing denominators turns each into a product of units with zero logarithm, necessarily a root of unity. Replacing the entries by real logarithms of absolute values preserves all these relations. The real regulator would vanish, contradicting Dirichlet's unit theorem.

| For every number field and prime $p$ | Claimed rank |
|---|---|
| Leopoldt, local logarithms of ordinary units | $r_1+r_2-1$, counting real embeddings and pairs of complex embeddings respectively |
| Gross–Kuz’min, logarithms of local norms of $p$-units at places over $p$ | With $s$ such places the image is the sum-zero hyperplane, of rank $s-1$ |

[Theorem A in the full p-adic Schanuel paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/build/main.tex#L215-L255) allows transcendental exponential values. Normalize $v_p(p)=1$. The claim $\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,\exp_p z)\ge r(z)$ requires every input in the open disk $v_p(z_j)>1/(p-1)$. For $p=2$, the input 4 qualifies and 2 lies on the excluded boundary. The proof uses the weak result for algebraic endpoints and also invokes [comparison of transverse filtrations](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/build/main.tex#L726-L752).

## Verification scope and follow-up work

The [Family 382 Lean scope](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/382.md#L16-L25) lists complex and $p$-adic Schanuel, regulator ranks, odd zeta values and multiple zeta values among its targets. General tensor bounds, Hodge comparison, the period orbit theorem and the Mumford–Tate conjecture are outside the Comparator statements. A separate [curve-period approximation statement](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/CurvePeriodApproximation.lean#L22-L61) concerns the field generated over the algebraic numbers by iterated integrals between algebraic endpoints on smooth affine curves over the algebraic numbers. It gives irrationality exponent 2 for every irrational real element of this field. Challenge files state the targets. The [audit ledger](#/read/verification-audit) tracks external replays. This site did not rerun these proofs.

Two December 13 preprints build on this work. The following descriptions use their abstracts and author disclosures. We have not independently checked their proofs.

- [Long and Le Blanc's relative Schanuel manuscript](https://hexagonmath.org/2612.01535) enlarges the base field from the rationals to fields generated by periods. For the algebraic closure of the field generated by abelian periods and all multiple zeta values, the authors propose computing the differential rank via rational rank modulo $2\pi i\mathbb{Q}$. Elements of the base field already have zero relative differential. The authors report Lean checks of selected reductions under explicit hypotheses.
- [Goel's elliptic Schanuel manuscript](https://hexagonmath.org/2612.01656) treats arbitrary complex lattices, including the case of transcendental $j$-invariant, where an argument for fixed curves over number fields does not directly apply. Neither manuscript provides independent peer review of the eight original preprints.
