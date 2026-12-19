# The geometry of prices: realizable metrics and sharing rates

The [Euclidean price theorem](#/read/euclidean-price-theorem) states that every finite subset of a Euclidean space occurs as the wire metric of a system of compatible prices, and that the price of one bit shared by a set $S$ equals the mean width $W(S)$. This chapter treats three questions that follow the theorem: which metrics can be the wire distances of a compatible price system; once the wire distances are fixed, how much freedom remains in the price of a bit shared by several sites; and how these constraints relate to classical objects of distance geometry such as tree metrics, CAT(0) spaces, the Ptolemy inequality and Cayley–Menger determinants. Tensors, restrictions, spectral points and prices are defined in [Chapter 1](#/read/tensors), [Chapter 2](#/read/asymptotic-spectrum) and [Chapter 8](#/read/placements-prices); price comparison on a tripod is in Section 3 of [Chapter 10](#/read/spectral-flatness). The upstream preprint theorems used here are mainly the Euclidean price theorem of [379-1](#/papers/379-1) and the tripod principle of [379-6](#/papers/379-6); background on graph tensors is in Section 1 of [Follow-up work](#/read/follow-ups). Logarithms are to base 2, except in Sections 7 and 9, which use natural logarithms.

## Preliminaries

This section lists the definitions and classical facts of distance geometry used throughout the chapter. Let $V$ be a finite set. A **pseudometric** on $V$ is a function $d:V\times V\to[0,\infty)$ with $d(i,i)=0$ that is symmetric and satisfies the triangle inequality; distinct points may be at distance 0.

**Definition 1.1 (tree pseudometric).** Let $T$ be a finite tree whose edges have nonnegative lengths. If a map $\psi:V\to T$ makes $d(i,j)$ equal to the length of the unique path between $\psi(i)$ and $\psi(j)$, then $d$ is called a **tree pseudometric** on $V$. Points of $\psi(V)$ may be internal vertices and may coincide. The smallest subtree containing $\psi(V)$ is the **spanned subtree** of $V$.

**Lemma 1.2 (four-point condition).** A pseudometric $d$ on $V$ is a tree pseudometric if and only if for all $i,j,k,l\in V$ the two largest of the three sums $d_{ij}+d_{kl}$, $d_{ik}+d_{jl}$, $d_{il}+d_{jk}$ are equal.

This is a classical result; we omit the proof.

**Definition 1.3 (real tree).** A metric space $T$ is a **real tree** if any two points are joined by a unique topological arc and this arc is a geodesic. Equivalently, $T$ is geodesic and every geodesic triangle in it is a possibly degenerate tripod. The induced metric on a finite subset of a real tree is a tree pseudometric.

**Definition 1.4 (CAT(0) space).** A complete geodesic metric space $X$ is a **CAT(0) space** if for all $x,y,z\in X$ and the midpoint $m$ of a geodesic segment $[y,z]$,

$$d(x,m)^2\le\frac{1}{2}d(x,y)^2+\frac{1}{2}d(x,z)^2-\frac{1}{4}d(y,z)^2.$$

Euclidean spaces, real trees and the hyperbolic plane are CAT(0) spaces.

**Lemma 1.5 (quadrilateral inequality).** Let $X$ be a CAT(0) space, $x_1,x_2,x_3,x_4\in X$, and $d_{ij}=d(x_i,x_j)$. Then

$$d_{13}^2+d_{24}^2\le d_{12}^2+d_{23}^2+d_{34}^2+d_{41}^2.$$

*Proof.* Let $m$ be the midpoint of $[x_1,x_3]$. Definition 1.4 with $x=x_2$ and with $x=x_4$ gives $d(x_2,m)^2\le\frac{1}{2}(d_{12}^2+d_{23}^2)-\frac{1}{4}d_{13}^2$ and $d(x_4,m)^2\le\frac{1}{2}(d_{14}^2+d_{34}^2)-\frac{1}{4}d_{13}^2$. By the triangle inequality and $(u+v)^2\le2u^2+2v^2$, $d_{24}^2\le2d(x_2,m)^2+2d(x_4,m)^2$. Substituting the two bounds gives the claim. ∎

**Definition 1.6 (Ptolemy inequality).** A pseudometric $d$ is a **Ptolemaic pseudometric** if for all four points $i,j,k,l$,

$$d_{ij}d_{kl}\le d_{ik}d_{jl}+d_{il}d_{jk}.$$

**Theorem 1.7.** Distances in a CAT(0) space satisfy the Ptolemy inequality. In particular, distances on finite subsets of Euclidean spaces and of real trees are Ptolemaic pseudometrics.

This is a classical result; we omit the proof. The converse fails: a Ptolemaic pseudometric need not embed isometrically in a CAT(0) space.

**Definition 1.8 (distance form and Cayley–Menger determinant).** For distances $d_{ij}$ between $m+1$ points ($1\le i,j\le m+1$), let $D=(d_{ij}^2)$ be the matrix of squared distances. On the hyperplane $\sum_i\lambda_i=0$ define the quadratic form $q_D(\lambda)=-\frac{1}{2}\lambda^{\mathrm{T}}D\lambda$. The **Cayley–Menger determinant** is the determinant of the matrix $B$ obtained by bordering $D$ with one row and one column:

$$\mathrm{CM}(D)=\det B,\qquad B_{00}=0,\quad B_{0j}=B_{j0}=1,\quad B_{ij}=d_{ij}^2\quad(1\le i,j\le m+1).$$

**Theorem 1.9 (Schoenberg criterion and volume formula).** Distances $d_{ij}$ are realized by points of some Euclidean space if and only if $q_D$ is positive semidefinite on the hyperplane $\sum_i\lambda_i=0$. If $P_0,\dots,P_m\in\mathbb R^m$, then $\mathrm{CM}(D)=(-1)^{m+1}2^m(m!)^2\mathrm{Vol}_m(P_0,\dots,P_m)^2$, where $\mathrm{Vol}_m$ is the volume of the simplex they span.

These are classical results. For $m=1$ the volume formula gives $2d_{01}^2$, and for $m=2$ it gives $-16$ times the squared area of the triangle.

**Definition 1.10 (intrinsic volumes).** Let $K\subset\mathbb R^n$ be a convex body, $B$ the unit ball and $\kappa_j$ the volume of the $j$-dimensional unit ball. The coefficients $V_j(K)$ in the Steiner formula $\mathrm{Vol}_n(K+tB)=\sum_{j=0}^n\kappa_{n-j}V_j(K)t^{n-j}$ are the **intrinsic volumes** of $K$. $V_1$ is the first intrinsic volume.

**Proposition 1.11.** For a finite set $S\subset\mathbb R^n$ the mean width equals the first intrinsic volume of its convex hull: $W(S)=V_1(\mathrm{conv}\,S)$.

This is a classical identity: both sides equal $\sqrt{2\pi}\,\mathbb E\max_{s\in S}⟨g,s⟩$, where $g$ is a standard Gaussian vector. The $V_1$ of a segment is its length and the $V_1$ of a planar convex set is half its perimeter, in agreement with Propositions 4.2 and 4.4 of [Chapter 3](#/read/metric-geometry). Mean width is computed in [Mean-width pricing](#/algorithm/mean-width-pricing).

**Definition 1.12 (cut pseudometric).** For a partition $V=A\cup B$, let $\delta_{A\mid B}(i,j)=1$ when $i$ and $j$ lie on different sides and 0 otherwise. A tree pseudometric is a nonnegative combination of mutually compatible cut pseudometrics: each tree edge gives one cut, with its length as coefficient.

**Definition 1.13 (mass lower bound and tour upper bound).** Let $d$ be a pseudometric on $V$, let $S\subseteq V$ be nonempty, and let $\Delta(S)$ be the probability simplex on $S$. Put

$$Q_d(p)=2\sum_{i,j\in S}p_ip_jd_{ij},\qquad C_d(S)=\max_{p\in\Delta(S)}Q_d(p),\qquad L_d(S)=\frac{1}{2}\min_{\text{tours}}\ell(\text{tour}).$$

The sum runs over ordered pairs; a tour is a cyclic ordering of $S$, and $\ell$ adds the distances of consecutive points including the return step. $C_d$ equals $4\max_p\sum_{i<j}p_ip_jd_{ij}$. Both quantities vanish on a single point.

**Lemma 1.14 (three-arm mass bound).** Let $a_1,a_2,a_3>0$ and let three points $1,2,3$ have distances $d_{ij}=a_i+a_j$ ($i\ne j$), that is, the tips of a tripod. Put $R=(a_1^{-1}+a_2^{-1}+a_3^{-1})^{-1}$. Then

$$C_d(\{1,2,3\})=a_1+a_2+a_3-R,$$

with the maximum attained at $p_i=\frac{1}{2}(1-R/a_i)$.

*Proof.* Since $\sum_{j\ne i}p_j=1-p_i$,

$$Q_d(p)=2\sum_{i\ne j}p_ip_j(a_i+a_j)=4\sum_ia_ip_i(1-p_i).$$

Each term is concave in $p_i$, so $Q_d$ is concave on the simplex and an interior point satisfying the Lagrange condition is a global maximum. The condition reads $a_i(1-2p_i)=\mu$, that is, $p_i=\frac{1}{2}(1-\mu/a_i)$. From $\sum_ip_i=1$ we get $3-\mu\sum_ia_i^{-1}=2$, so $\mu=R$. Since $R<\min_ia_i$, every $p_i>0$ and the point is interior. There $4a_ip_i(1-p_i)=a_i(1-R^2/a_i^2)=a_i-R^2/a_i$, and summing gives $\sum_ia_i-R^2\sum_ia_i^{-1}=\sum_ia_i-R$. ∎

**Lemma 1.15.** If $d$ is a tree pseudometric on $V$, then for nonempty $S\subseteq V$ the value $L_d(S)$ is the total length of the spanned subtree of $S$.

*Proof.* Each edge of the spanned subtree splits $S$ into two nonempty parts, so every closed tour crosses it at least twice, and the tour length is at least twice the total length. The tour that visits $S$ in depth-first order traverses each edge exactly twice and attains this bound. ∎

## The price interval of a shared bit on tree metrics

**Problem**

Fix a pseudometric $d$ on a set of sites $V$ and consider all spectral points with wire distances $d$. This section answers three questions: which values the price of a bit shared by $V$ can take; whether one spectral point can give every subset its smallest possible value at once; and how far a space that is not a real tree is forced away from this smallest value.

**Definitions needed**

**Definition 2.1 (price profile).** Let $k$ be a field, $V$ a finite set of sites, $\phi$ a spectral point for tensor restriction on $V$, and $s>0$. For nonempty $S\subseteq V$ let $D_S(2)$ be the tensor of one bit shared by $S$ (Definition 1.4 of [Chapter 1](#/read/tensors), with one-dimensional factors at the other sites), and put

$$\delta(S)=s\log_2\phi(D_S(2)),\qquad d_{ij}=\delta(\{i,j\}).$$

Set $\delta(\varnothing)=0$. We call $\delta$ a **price profile**, $d$ its **wire table** and $s$ its **scale**. A singleton costs zero, $d$ is a pseudometric, and $\delta(V)=s$. A family of price profiles on several site sets is a **compatible spectral price system** if profiles agree on all tensors over common subsets.

In Theorem 1.1 of [Chapter 9](#/read/euclidean-price-theorem) the scale is fixed to be $W(S)$; here the scale may vary from one site set to another and is the price of the bit shared by the whole set.

**Lemma 2.2 (sandwich; preprint theorem).** For every price profile $\delta$ with wire table $d$ and every nonempty $S\subseteq V$, $C_d(S)\le\delta(S)\le L_d(S)$.

*Sketch of proof.* The lower bound is the mass inequality $\delta(S)\ge4\sum_{i<j}p_ip_jd_{ij}$, which the paper quotes from another preprint. The upper bound follows from two price laws: submodularity $\delta(U\cup W)+\delta(U\cap W)\le\delta(U)+\delta(W)$ and the three-point case $2\delta(\{x,y,z\})\le d_{xy}+d_{yz}+d_{zx}$; adding the points of a tour one by one gives $\delta(S)\le L_d(S)$.

**Theorems**

**Theorem 2.3 (simultaneous minimum; preprint theorem).** For every field $k$ and every real tree $T$ there is a compatible spectral price system over $k$ whose wire distances are the metric $d_T$ of $T$ and such that for every nonempty finite subset $S$ of $T$,

$$\delta(S)=C_{d_T}(S).$$

**Theorem 2.4 (tree interval; preprint theorem).** Let $d$ be a nonzero tree pseudometric on a finite set $V$, with arbitrary nonnegative real edge lengths and with internal or repeated points allowed. Over every field, the values of the full shared-bit price $\delta(V)$ over price profiles with wire table $d$ form exactly the interval

$$[C_d(V),\,L_d(V)].$$

By Lemma 1.15, $L_d(V)$ is the length of the spanned subtree. In particular, $d$ is the wire table of a profile of scale 1 if and only if $C_d(V)\le1\le L_d(V)$. Moreover, for every nonempty closed connected subtree $K$ of the spanned subtree, with $\pi_K$ the nearest-point projection onto $K$, the formula $\delta_K(S)=C_d(\pi_KS)+L_d(S)-L_d(\pi_KS)$ defines a realizable price profile.

**Corollary 2.5 (equidistant sites).** Let $m\ge2$ sites be at pairwise distance $x$ and let the profile have scale 1. Such a profile exists if and only if

$$\frac{2}{m}\le x\le\frac{m}{2(m-1)}.$$

*Proof.* An equidistant metric is a star tree pseudometric: each site sits at the end of an arm of length $x/2$. The spanned subtree has length $mx/2$, so $L=mx/2$. Further $Q_d(p)=2x\sum_{i\ne j}p_ip_j=2x(1-\sum_ip_i^2)$, which is maximal at the uniform distribution with value $2x(1-1/m)$, so $C=2x(1-1/m)$. By Theorem 2.4 the condition $C\le1\le L$ is the stated range. ∎

**Example 2.6 (critical sharing rate on the unit tripod).** Place three sites at the tips of three unit arms, so that $d_{ij}=2$ ($i\ne j$), and write $V=\{1,2,3\}$. Then:

1. $C_d(V)=8/3$ and $L_d(V)=3$.
2. If Theorem 2.4 holds, then among profiles with wire table $d$ the value $\delta(V)$ takes exactly the values in $[8/3,3]$.
3. The lower end $8/3$ equals the tripod bound $D^*(1,1,1)=3-1/3$ of Proposition 8.1 in [379-6](#/papers/379-6). More generally, for a tripod with arms $a_i>0$ the tripod bound $D^*(a)=\sum_ia_i-(\sum_ia_i^{-1})^{-1}$ equals the mass bound $C_d$.
4. If a profile has $\delta(V)=c$ on $V$ and the $n\times n$ matrix multiplication tensor has rank at most $r$, then $r\ge n^{6/c}$. Taking $c=8/3$ gives $r\ge n^{9/4}$; taking $c=3$ gives only $r\ge n^2$.

*Proof.* (1) By Lemma 1.14 with $a_i=1$ we have $R=1/3$ and $C_d(V)=3-1/3=8/3$, attained at the uniform distribution. By Lemma 1.15, $L_d(V)$ is the total arm length 3. (2) Follows from (1) and Theorem 2.4. (3) Compare the formula of Lemma 1.14 with the definition of $D^*(a)$. (4) Place the three indices of the matrix multiplication tensor on the pairs $\{1,2\}$, $\{2,3\}$, $\{3,1\}$; the tensor is the product of three wires of dimension $n$. Since $\phi(D_{ij}(n))=n^{d_{ij}/s}$ (multiplicativity and monotonicity of spectral points), a wire of dimension $n$ costs $d_{ij}\log_2n=2\log_2n$, and the three wires cost $6\log_2n$. Rank at most $r$ means the tensor is a restriction of $D_V(r)$, whose price is $s\log_2\phi(D_V(r))=c\log_2r$. Prices do not increase under restriction, so $6\log_2n\le c\log_2r$. ∎

**Remark 2.7.** Example 2.6 shows that the "contact on the tripod" in [379-6](#/papers/379-6) is exactly the lower end of the tree interval $[8/3,3]$. Theorem 2.3 asserts that every real tree carries a system attaining the lower end everywhere, so Example 2.6(4) reads off $\omega\ge9/4$. The proof of Theorem 2.3, however, uses the spectral family of Sections 7 and 8 of 379-6 and the contact conclusion of its Proposition 8.1, so this is not an independent proof of $\omega\ge9/4$.

**Theorem 2.8 (sharp converse for non-trees; preprint theorem).** Let $X$ be a geodesic spectral space with at least two points. For $m\in\{3,4,\dots\}\cup\{\infty\}$ put

$$\rho_m(X)=\sup_{2\le|S|\le m}\frac{\delta(S)}{C(S)},\qquad R_m=\frac{m^2}{2}\mathrm{sin}^2\frac{\pi}{2m},\qquad R_\infty=\frac{\pi^2}{8},$$

the supremum running over finite subsets of $X$ with between 2 and $m$ points. If $X$ is not a real tree, then $\rho_m(X)\ge R_m$, and this persists when only subsets of arbitrarily small diameter are considered. The Euclidean plane attains equality for every $m$.

Hence a geodesic space with at least two points carries a system with $\rho_m<R_m$ for some $m$ if and only if it is a real tree. For three points the threshold is $R_3=9/8$: the planar equilateral triangle of side 1 has $\delta=3/2$ and $C=4/3$.

**Sketch of proof**

1. The sandwich (Lemma 2.2) gives necessity: every price lies in $[C,L]$.
2. The construction for Theorem 2.3 takes place inside the spectral family of 379-6. It uses the construction of Sections 7–8 of 379-6, its Lemmas 5.3 and 6.2, the contact-at-infinity conclusion of its Proposition 8.1, and the point-gluing formula $\delta(S)=\delta_X(p_XS)+\delta_Y(p_YS)$ (for two spaces glued at a point, $p_X$ and $p_Y$ are the projections to the two parts). It also uses the compression implication in the Lean library accompanying 379-6 and the joint field extension of [379-1](#/papers/379-1). The paper states that the construction uses neither the value of $\omega$ nor the strict-saving hypothesis.
3. Necessity in Theorem 2.4 is Lemma 2.2. For sufficiency, the projected profile $\delta_K$ gives $\delta_K(V)=L_d(V)$ when $K$ is a point and $\delta_K(V)=C_d(V)$ when $K$ is the whole spanned subtree; the paper obtains the full interval from this family and further constructions.
4. The proof of Theorem 2.8 uses the CAT(0) extension, ultralimits and the mean width theorem of 379-1 to reduce to planar polygons; its core is the polygon inequality $C\ge P/(\sum_j\mathrm{sin}(\theta_j/4))^2\ge P/(m^2\mathrm{sin}^2(\pi/(2m)))$, where $P$ is the perimeter and $\theta_j$ are the exterior angles. In the plane $\delta=P/2$, so the ratio is at least $R_m$.

**Conditions and checks**

Theorems 2.3, 2.4 and 2.8 rest on the unrefereed preprints 379-6 and 379-1: the first two on Sections 5–8 of 379-6, the last on the CAT(0) extension and ultralimit construction of 379-1. The tripod principle of 379-6 is stated over algebraically closed fields; the paper uses the joint field extension of 379-1 to pass to arbitrary fields. The paper's Lean checks cover only a numerical implication, collision residues, the polygon inequality for given data and a four-site construction; they do not cover compression, motion, the comparison laws or field transfer. Corollary 2.5 and Example 2.6(1)(3)(4) are unconditional elementary computations.

**Source.** Mack Grenfell, Hexagon 2612.03435v1, 2026-12-17, [hexagonmath.org/2612.03435v1](https://hexagonmath.org/2612.03435v1).

## Wire metrics of explicit spectral families and the square-root rank metric

**Problem**

Which wire metrics do the known explicit spectral points produce (flattenings, quantum functionals, Strassen support functionals and their extensions), and do the spectral points of the Euclidean price theorem lie outside the closure of these families? Separately, where does the square-root rank metric $\sqrt{\mathrm{rk}(A-B)}$ sit with respect to the "contracting hypothesis" on binary matrices?

**Definitions needed**

This section uses a different price framework.

**Definition 3.1 (covering spectral points and prices).** A spectral point on a finite set of sites $I$ is a nonnegative function $\phi$ on tensors with $\phi(1)=1$, $\phi(ST)=\phi(S)\phi(T)$, and $\phi(T)\le\sum_j\phi(S_j)$ whenever $T$ is a sum of restrictions of $S_1,\dots,S_r$. Then $\phi(D_P(q))=q^{g_\phi(P)}$ with $0\le g_\phi(P)\le1$, and $d_\phi(i,j)=g_\phi(\{i,j\})$ is a pseudometric. A **price** on a finite set is a pointwise limit of functions $c\,d_\phi$ with $c\ge0$; on an arbitrary set it is a function whose pullback to every finite subset is a price. A complete CAT(0) space whose metric is a price is a **price space**.

The structure theorem cited by the paper states that every price is the pullback of the metric of a price space, and hence satisfies the quadrilateral inequality of Lemma 1.5.

**Definition 3.2 (clustered-star pseudometric).** Partition $V$ into blocks and give each block $B$ a weight $a_B\ge0$. Points in the same block are at distance 0; points $u,v$ in different blocks are at distance $a_{B(u)}+a_{B(v)}$. Such a pseudometric is a **clustered-star pseudometric**.

**Definition 3.3 (contraction ratio).** For a price $d$ on $\mathrm{Mat}_\mu(\mathbb F_2)$ and $1\le r\le\mu$, let $D_d(r)^2$ be the mean of $d(A,A+W)^2$ with $A$ uniform and $W$ uniform among matrices of rank $r$. Put $R_\mu(k)=\max\{D_d(\mu)^2:d\text{ a price over }k,\ D_d(1)=1\}$. The **contracting hypothesis** asks for an integer $\mu\ge2$ and a real $s<\sqrt\mu$ such that every price over $k$ satisfies $D_d(\mu)\le sD_d(1)$.

**Theorems**

**Theorem 3.4 (wire metrics of explicit spectral families; preprint theorem).** Let $V$ be a finite set of at least two sites.

1. Up to positive scaling, the wire metrics of grouped singleton quantum functionals and Strassen support functionals are exactly the clustered-star pseudometrics; those of laminar quantum extensions are exactly the finite tree pseudometrics.
2. In the supremum norm on unordered pairs, the unit square (with or without its centre) is at distance exactly $(\sqrt2-1)/2$ from both closed cones above; every unit-radius cross-polytope $\{\pm e_1,\dots,\pm e_D\}$ ($D\ge2$, with or without the origin) is at distance exactly $1-1/\sqrt2$ from both.
3. The square is not a price plus a positive star metric. Every crossing four-party ordered upper quantum functional fails cover subadditivity or multiplicativity even after tensor-power regularization.

**Theorem 3.5 (Hilbert ceiling and CAT(0) realization; preprint theorem).** Let $\mu\ge3$ and let $k$ be any field.

1. Every map $f:\mathrm{Mat}_\mu(\mathbb F_2)\to H$ into a real Hilbert space $H$ satisfies

$$D_f(\mu)^2\le2(1-2^{-\mu})D_f(1)^2,$$

with equality for an injective map to $\mathbb R^{\mu^2}$ and for a single linear cut $A\mapsto u^{\mathrm{T}}Av$, which is a tensor price over $k$. Hence $2(1-2^{-\mu})\le R_\mu(k)\le\mu$.

2. The metric $d(A,B)=\sqrt{\mathrm{rk}(A-B)}$ on $\mathrm{Mat}_\mu(\mathbb F_2)$ embeds isometrically in a complete CAT(0) space and satisfies $D_d(t)^2=t$ for $1\le t\le\mu$, so $D_d(\mu)^2=\mu D_d(1)^2$.

**Corollary 3.6 (preprint theorem).** Assume Steps 1–7 of the proof of Theorem D.2 in the covering-framework preprint. Then the contracting hypothesis holds over $k$ if and only if there is $\mu\ge3$ such that $\sqrt{\mathrm{rk}(A-B)}$ is not a price over $k$. Moreover, the price cone on a finite set is invariant under field extension and depends only on the characteristic of $k$; a metric that is not a price over $\mathbb C$ fails to be a price in all but finitely many positive characteristics.

**Sketch of proof**

1. Theorem 3.4(1): evaluate each functional on wire networks. A flattening rank is the product of the dimensions of the wires crossing the cut; a support functional takes on a wire network a weighted product of wire dimensions. The wire metrics are therefore nonnegative combinations of cut pseudometrics; the grouped singleton family gives stars and the laminar family gives compatible cuts, that is, tree pseudometrics (Definition 1.12).
2. The square part of Theorem 3.4(2) can be written out in full. The three pairing sums of the unit square are $2$, $2$ and $2\sqrt2$. If a tree pseudometric $t$ differs from the square by at most $\epsilon$ on each pair, its three pairing sums differ from $2,2,2\sqrt2$ by at most $2\epsilon$. By Lemma 1.2 the two largest sums are equal, so $2+2\epsilon\ge2\sqrt2-2\epsilon$, that is, $\epsilon\ge(\sqrt2-1)/2$. The star metric with four arms of length $(1+\sqrt2)/4$ has all distances $(1+\sqrt2)/2$, which differ from both 1 and $\sqrt2$ by $(\sqrt2-1)/2$, so the value is attained; this star is also a clustered-star pseudometric.
3. Theorem 3.4(3): if the square were a price $d$ plus a positive star, $d$ would violate the quadrilateral inequality of Lemma 1.5.
4. Theorem 3.5(1): expand in Fourier characters on $\mathrm{Mat}_\mu(\mathbb F_2)$. $D_f(r)^2$ is a linear combination of the averages of the character components over rank-$r$ increments, and comparing the eigenvalue ratio between rank 1 and rank $\mu$ gives the ceiling. The linear cut $A\mapsto u^{\mathrm{T}}Av$ separates a uniform invertible increment with probability $q=2^{\mu-1}/(2^\mu-1)$ and a uniform rank-one increment with probability $q^2$, so after normalization the ratio is $1/q=2(1-2^{-\mu})$.
5. Theorem 3.5(2): use the orthoscheme complex of the subspace lattice of $\mathbb F_2^\mu\oplus\mathbb F_2^\mu$, which is CAT(0). Send $A$ to its graph $U_A$; the squared distance between two graphs is $2\,\mathrm{rk}(A-B)$, and one rescales by $1/\sqrt2$.

**Conditions and checks**

The whole framework and Corollary 3.6 depend on the unrefereed [VP≠VNP covering-framework preprint](https://hexagonmath.org/2611.00954v1): its structure theorem (prices are pullbacks of price spaces), its covering duality theorem and the proof steps of its Theorem D.2. Theorem 3.5(2) relies on the published CAT(0) theorem for orthoscheme complexes. For $\mu=3$ the Hilbert ceiling is $7/4$ and the CAT(0) realization gives 3; whether intermediate values are attained by prices is posed by the paper as a question: is there $\mu\ge3$ for which $\sqrt{\mathrm{rk}}$ is not a price. The paper has no Lean formalization and states that no human has checked it.

**Source.** Floris Alderliefste, Hexagon 2612.01168v1, 2026-12-11, [hexagonmath.org/2612.01168v1](https://hexagonmath.org/2612.01168v1).

## Mass distributions, Cayley–Menger determinants and cross-ratios

**Problem**

Can the geometric conditions that the two VP≠VNP preprints impose on prices (the quadrilateral inequality, the contracting hypothesis, a shared-bit price equal to the mean width, and others) be stated uniformly through classical objects of distance geometry? This section writes them as values of the distance form $q_D$ on particular mass distributions and gives a minimal witness that the square-root rank metric is not Euclidean.

**Definitions needed**

We use $q_D$ and $\mathrm{CM}(D)$ from Definition 1.8. For four points $1,2,3,4$ put the cross-ratios $c_1=\frac{d_{12}d_{34}}{d_{13}d_{24}}$ and $c_2=\frac{d_{14}d_{23}}{d_{13}d_{24}}$. The instance of the Ptolemy inequality (Definition 1.6) with the product of the diagonals on the left is equivalent to $c_1+c_2\ge1$.

**Theorems**

**Proposition 4.1 (symmetric quadrilaterals; preprint theorem).** Let four points have sides $d_{12}=d_{34}=a$, $d_{23}=d_{41}=b$ and diagonals $d_{13}=d_{24}=e$. Take $h_1=(1,-1,1,-1)$, $h_2=(1,1,-1,-1)$, $h_3=(1,-1,-1,1)$ and put $q_i=q_D(h_i)$. Then

$$q_1=2(a^2+b^2-e^2),\quad q_2=2(b^2+e^2-a^2),\quad q_3=2(a^2+e^2-b^2),\quad 2\,\mathrm{CM}(D)=q_1q_2q_3,$$

and the four points are Euclidean-realizable if and only if $q_1,q_2,q_3\ge0$. $q_1$ is the difference of the two sides of the quadrilateral inequality of Lemma 1.5, and $c_1+c_2-1=q_1/(2e^2)$.

*Proof.* $\lambda^{\mathrm{T}}D\lambda=2\sum_{i<j}\lambda_i\lambda_jd_{ij}^2$. For $h_1$ the pairs $(12)$, $(14)$, $(23)$, $(34)$ get a minus sign and $(13)$, $(24)$ a plus sign, so $h_1^{\mathrm{T}}Dh_1=2(2e^2-2a^2-2b^2)$ and $q_1=2(a^2+b^2-e^2)$. The same computation gives $q_2$ and $q_3$. By symmetry, $h_1,h_2,h_3$ form a $q_D$-orthogonal basis of the hyperplane $\sum\lambda_i=0$; the Schoenberg criterion (Theorem 1.9) gives the realizability condition, and the determinant identity is computed in this basis. The two sides of the quadrilateral inequality differ by $2a^2+2b^2-2e^2=q_1$. Finally $c_1+c_2-1=(a^2+b^2-e^2)/e^2=q_1/(2e^2)$. ∎

**Proposition 4.2 (minimal five-point obstruction; preprint theorem).** Among $2\times2$ matrices take $P_0=0$, $P_1=E_{11}$, $P_2=E_{12}$, $P_3=E_{21}$, $P_4=E_{12}+E_{21}$. Over any field the rows of the squared-distance matrix $D_{ij}=\mathrm{rk}(P_i-P_j)$ are $(0,1,1,1,2)$, $(1,0,1,1,2)$, $(1,1,0,2,1)$, $(1,1,2,0,1)$, $(2,2,1,1,0)$, and $\lambda=(-1,-1,2,2,-2)$ satisfies $\sum\lambda_i=0$ and $q_D(\lambda)=-1$. Hence $\sqrt{\mathrm{rk}(A-B)}$ on these five points is not Euclidean-realizable. On the other hand, the square root of every metric on at most four points is Euclidean-realizable, so five points is minimal.

*Proof.* The ranks can be checked entry by entry; for instance $P_1-P_4$ has determinant $-1$ and rank 2, and $P_1-P_3=E_{11}-E_{21}$ has only one nonzero column and rank 1. The ten terms of $\sum_{i<j}\lambda_i\lambda_jD_{ij}$ are $1,-2,-2,4,-2,-2,4,8,-4,-4$, with sum 1, so $q_D(\lambda)=-1<0$. By Theorem 1.9 the points are not Euclidean-realizable. For four points the paper uses a cut decomposition: every metric on at most four points is a nonnegative combination of cut pseudometrics, with weights given explicitly in the paper, and the square root of a nonnegative combination of cut pseudometrics is always Euclidean-realizable. ∎

**Theorem 4.3 (Hilbert distortion of the square-root rank metric; preprint theorem).** Let $M=\mathrm{Mat}_{m\times n}(\mathbb F_q)$, $k_0=\min(m,n)$ and $K_j=(1-q^{-j})/(1-q^{-1})$. The minimal squared distortion of an embedding of $\sqrt{\mathrm{rk}(A-B)}$ in Hilbert space equals $k_0/K_{k_0}$.

For $q=2$ and $m=n=\mu$ we have $K_\mu=2(1-2^{-\mu})$, in agreement with the Hilbert ceiling of Theorem 3.5(1).

**Proposition 4.4 (mean width of a tetrahedron; preprint theorem).** For a nondegenerate tetrahedron with edge lengths $\ell_{ij}$ and dihedral angles $\theta_{ij}$,

$$W=\frac{1}{2\pi}\sum_{i<j}\ell_{ij}(\pi-\theta_{ij}),$$

where $\mathrm{cos}\,\theta_{ij}$ is given by cofactors of the bordered Cayley–Menger matrix. The regular unit tetrahedron has mean width $3(\pi-\mathrm{arccos}(1/3))/\pi$.

**Proposition 4.5 (hyperbolic four-site gap; preprint theorem).** Let $A,B,C,D$ be the vertices of a strictly convex quadrilateral in the hyperbolic plane whose six distances are realized by four points in a Euclidean space. Then the hyperbolic half-perimeter minus the Euclidean mean width equals the weight of the cut $AC\mid BD$ in the Euclidean realization, and it has a positive cubic lower bound in terms of the size of the quadrilateral.

**Sketch of proof**

1. Propositions 4.1 and 4.2 are direct computations with $q_D$, given above.
2. The paper further averages binary matrix quadrilaterals $A$, $A+X$, $A+X+Y$, $A+Y$ over $\mathrm{rk}X=j$, $\mathrm{rk}Y=1$, $\mathrm{rk}(X+Y)=j+1$, obtaining the mean slack $\bar{q}_j=2(\rho(j)^2+\rho(1)^2-\rho(j+1)^2)$, where $\rho(j)^2$ is the mean squared distance across a rank-$j$ increment. Hence $\rho(n)^2=n\rho(1)^2-\frac{1}{2}\sum_{j=1}^{n-1}\bar{q}_j$, and the contracting hypothesis becomes a lower bound on mean quadrilateral slacks.
3. The lower bound in Theorem 4.3 comes from the eigenvalue comparison $L_j\le K_jL_1$ on a distance-regular graph ($L_j$ is the mean squared increment at rank $j$); the upper bound is attained by a rescaling of the map $A\mapsto(e_{Av})_{v\in\mathbb F_q^n}$.
4. Proposition 4.4 is the polytope formula for $V_1$, with the dihedral cosines read off from the inverse of the Cayley–Menger matrix.

**Conditions and checks**

The geometric statements of this section are unconditional. They explain the conditions in the two VP≠VNP preprints; they neither prove that these conditions hold nor decide the contracting hypothesis. The paper's finite checks are in Python: among the 1365 five-point sets in $\mathrm{Mat}_2(\mathbb F_2)$ containing the zero matrix, 300 are not Euclidean-realizable; the paper reports Cayley–Menger determinant 4 for the minimal witness. The author checked the geometric parts (Sections 3–9) but not the complexity parts; there is no Lean formalization. The constant in the lower bound of Proposition 4.5 depends on quadrilateral quantities defined in the paper and is not reproduced here.

**Source.** Esther Notik, Hexagon 2612.03160v1, 2026-12-17, [hexagonmath.org/2612.03160v1](https://hexagonmath.org/2612.03160v1).

## Cut rounding for metrics with the Ptolemy inequality and a mass constraint

**Problem**

The asymptotic rank exponent of a graph tensor lies between two optimization problems over wire distances. The upper relaxation uses only two constraints: the Ptolemy inequality and the mass constraint $C_d(V)\le1$. This section asks by what factor such a metric can exceed the distance that a random cut retains.

**Definitions needed**

**Definition 5.1 (Ptolemy–mass pseudometric).** A pseudometric $D$ on a finite set $I$ is a **PZ pseudometric** if it satisfies the Ptolemy inequality (Definition 1.6) and

$$Z(D)=\max_{\pi\in\Delta(I)}2\pi^{\mathrm{T}}D\pi\le1,$$

so $Z(D)$ is $C_D(I)$ of Definition 1.13. For nonnegative weights $w$ on pairs write $w\cdot D=\sum_{i<j}w_{ij}D_{ij}$, let $\mathrm{BP}(w)=\max w\cdot D$ over PZ pseudometrics, and let $C_k(w)$ be the largest weight separated by an assignment of $I$ to at most $k$ labels.

**Definition 5.2 (tight tripod).** A pseudometric $R_{ij}=r_i+r_j$ ($i\ne j$, $r_i\ge0$) on two or three labels is a tripod. If $q$ is a positive probability vector with $Rq=\frac{1}{2}\mathrm{1}$, the pair $(R,q)$ is **tight**; then $Z(R)=1$.

**Theorems**

**Theorem 5.3 (rounding with prescribed marginals; preprint theorem).** For every finite PZ pseudometric $D$ and every tight tripod $(R,q)$ there is a joint assignment $(X_i)_{i\in I}$ of the points of $I$ to the labels of $R$, with each $X_i$ of law $q$, such that

$$D_{ij}\le\sqrt2\,\mathbb E\,R_{X_iX_j}\qquad(i,j\in I).$$

Consequently $\mathrm{BP}(w)\le\sqrt2\min\{C_2(w),\frac{3}{4}C_3(w)\}$.

**Theorem 5.4 (sharpness; preprint theorem).** Over nonzero weighted graphs of all finite orders, the suprema of $\mathrm{BP}/C_2$, $\mathrm{BP}/L_3$ and $\mathrm{BP}/\mathrm{US}$ are $\sqrt2$, and the supremum of $\mathrm{BP}/C_3$ is $3/(2\sqrt2)$. Here $L_3$ is the maximum over tripod pullback tables and $\mathrm{US}$ is the semidefinite relaxation of maximum cut. One sequence of simple unweighted graphs attains all four limits, and the witnessing metrics are Euclidean-realizable on every subset of bounded size and are expectations of random cuts.

**Theorem 5.5 (conditional uniform improvement; preprint theorem).** There is an absolute constant $\eta>0$ with the following property. Suppose every restriction of a PZ pseudometric $D$ to at most six points embeds in a CAT(0) space that carries prices bounded by 1 and satisfying four price laws (monotonicity, intersecting submodularity, joint geodesic convexity, and two-point price equal to distance). Then $w\cdot D\le(\sqrt2-\eta)\min\{C_2(w),\frac{3}{4}C_3(w)\}$.

**Sketch of proof**

1. For a tight tripod the quadratic form satisfies $(q+b)^{\mathrm{T}}R(q+b)=\frac{1}{2}+b^{\mathrm{T}}Rb$ and $b^{\mathrm{T}}Rb=-2\sum_ir_ib_i^2$ (for $\mathrm{1}^{\mathrm{T}}b=0$). The balanced unit cut and the equilateral tripod of side $3/4$ are tight and give the two consequences with $C_2$ and $\frac{3}{4}C_3$.
2. The core of the rounding is a four-point inequality (Lemma 2.1 of the paper). The Ptolemy inequality controls distances on four points, and the mass constraint controls the mean distance between two independent samples; from these the paper constructs the joint distribution.
3. Sharpness uses a sequence of graphs of large girth, with metrics that are locally Euclidean. Near equality the paper shows that six points approach a regular octahedron: three pairs have distance tending to $1/\sqrt2$ and the twelve cross distances tend to $1/2$.
4. Theorem 5.5: in a CAT(0) space the vertices of a regular octahedron span a flat solid octahedron, and a zonotope of ten segments gives the price lower bound $\delta(rV)\ge r(2\sqrt2+(4\sqrt3-6)/3)$; with $r=1/(2\sqrt2)$ this contradicts prices bounded by 1, since $1+(4\sqrt3-6)/(6\sqrt2)>1$. The paper obtains an absolute constant $\eta$ from this but gives no numerical value.

**Conditions and checks**

Theorems 5.3 and 5.4 are unconditional statements about finite metrics. Theorem 5.5 assumes a geometric hypothesis: on six-point restrictions there is a CAT(0) price extension satisfying the four price laws. The paper's corollary linking it to graph tensor exponents needs two further inputs: Strassen duality expressing the exponent as a maximum over PZ-type wire tables, and the CAT(0) extension of [379-1](#/papers/379-1) with its four price laws. The paper gives no numerical value of $\eta$, has not been checked by a human, and has no formal verification.

**Source.** Josh Winters, Hexagon 2612.03635v1, 2026-12-17, [hexagonmath.org/2612.03635v1](https://hexagonmath.org/2612.03635v1).

## The extremal edge sum on the line graph of the Petersen graph

**Problem**

Section 1 of [Follow-up work](#/read/follow-ups) introduces the exponent $\tau(G)$ of a graph tensor and its upper and lower bounds. For the line graph of the Petersen graph a gap remained between them. This section determines the exact value of the Ptolemaic and CAT(0) relaxations on this graph and finds all extremal metrics.

**Definitions needed**

**Definition 6.1.** Let $P$ be the Petersen graph and $\Lambda$ its line graph: its 15 vertices are the edges of $P$, two being adjacent when the edges share an endpoint; $\Lambda$ is 4-regular with 30 edges. For a pseudometric $d$ on the vertices of $\Lambda$ put $F(d)=\sum_{uv\in E(\Lambda)}d(u,v)$ and $C(d)=C_d(V(\Lambda))$ (Definition 1.13). Let $\kappa_P(\Lambda)$ be the supremum of $F(d)/C(d)$ over Ptolemaic pseudometrics, and $\kappa_{\mathrm{CAT}}(\Lambda)$ the supremum over pseudometrics induced by maps to CAT(0) spaces.

**Theorems**

**Theorem 6.2 (preprint theorem).** $\kappa_{\mathrm{CAT}}(\Lambda)=\kappa_P(\Lambda)=64/3$. Every Ptolemaic pseudometric with $C(d)\le1$ has $F(d)\le64/3$. Equality holds for exactly 150 pseudometrics, which form two orbits of sizes 120 and 30 under $\mathrm{Aut}(P)\cong S_5$; each has $C(d)=1$, takes values in $\{0,2/3,8/9\}$, and is induced by the three planar points

$$a=(-\frac{4}{9},0),\qquad b=(0,\frac{2\sqrt5}{9}),\qquad c=(\frac{4}{9},0)$$

through a partition of the vertices into classes $A$, $B$, $C$ of sizes 6, 4, 5 mapped to $a$, $b$, $c$.

**Corollary 6.3 (preprint theorem).** The gap between the triangle bound $45/2$ and $\kappa_P(\Lambda)$ is $45/2-64/3=7/6$. If hypotheses H1, H3, H5, H6 and H13 of the [graph tensor preprint](https://hexagonmath.org/2612.00226v5) hold, then over every field the asymptotic rank of the graph tensor of $\Lambda$ is $n^{64/3}$.

**Example 6.4 (values of the extremal metrics).** The metrics of Theorem 6.2 satisfy $F(d)=64/3$ and $C(d)=1$, so $\kappa_{\mathrm{CAT}}(\Lambda)\ge64/3$.

*Proof.* $|a-b|=|b-c|=\sqrt{16/81+20/81}=2/3$ and $|a-c|=8/9$. The edges between classes number 8 for $A$–$B$, 12 for $A$–$C$, 8 for $B$–$C$, and 2 inside $A$, 30 in all. Hence $F(d)=8\cdot\frac{2}{3}+12\cdot\frac{8}{9}+8\cdot\frac{2}{3}=\frac{64}{3}$. For $C(d)$ the mass of a class can be merged at one point, so $C(d)$ is the mass bound on the three points $a,b,c$. The three-point metric is the tripod metric with arms $r_a=r_c=4/9$ and $r_b=2/9$. By Lemma 1.14, $R=(9/4+9/2+9/4)^{-1}=1/9$ and $C=10/9-1/9=1$, attained at $(3/8,1/4,3/8)$. Points of the plane satisfy the Ptolemy inequality and lie in a CAT(0) space, so $\kappa_{\mathrm{CAT}}(\Lambda)\ge64/3$. The edge counts here are counts for the classification given in the paper. ∎

**Sketch of proof**

1. The lower bound is Example 6.4.
2. The upper bound is a rational certificate. The paper splits the 30 edges into 7 boxes by the matching sums of two kinds $S_3$ and $S_1$, applies on each box the split inequality $Q=2(x+y)q_0-(x-y)^2\ge0$ (a consequence of the Ptolemy inequality), and writes

$$\frac{64}{3}-F(d)=\sum_iw_iQ_i+(d-d_0)^{\mathrm{T}}A(d-d_0),\qquad A≻0.$$

3. The paper classifies all extremal metrics from the equality conditions of the terms of the certificate.
4. The exponent identity of Corollary 6.3 combines the three-class pullback lower bound $64/3$ with $\tau\le\kappa_{\mathrm{CAT}}$.

**Conditions and checks**

Theorem 6.2 is an unconditional statement about finite metrics, with an exact rational certificate and Python checkers archived on Zenodo. Earlier results: the graph tensor preprint proved $64/3\le\kappa_P<45/2$, and another preprint proved the interval $[64/3,439/20]$ in Lean. Corollary 6.3 depends on the five hypotheses of the graph tensor preprint, of which H13 is the general rectangular result from the Lean library accompanying 379-6. The paper also notes that the wire prices $(2/3,8/9,2/3)$ at the extremal points equal the gradient of $\omega(x)=(x_1x_2+x_1x_3+x_2x_3)^2/(4x_1x_2x_3)$. The paper has no Lean formalization.

**Source.** Justin Bronder, Hexagon 2612.03183v1, 2026-12-17, [hexagonmath.org/2612.03183v1](https://hexagonmath.org/2612.03183v1).

## Direct-sum defects of the cut-rank integral on the unit square

**Problem**

This section uses natural logarithms. Section 2 of [Arithmetic tensor geometry](#/papers/382-1) considers a candidate: place the four legs of a tensor at the vertices of the unit square and integrate the logarithm of the flattening rank over all line cuts against the Crofton measure. If this were a price it would satisfy the direct-sum law. This section computes exactly how far it departs from that law.

**Definitions needed**

**Definition 7.1 (Crofton score).** Place the legs of a four-leg tensor at $A=(0,0)$, $B=(1,0)$, $C=(1,1)$, $D=(0,1)$. A line cut splits the vertices into two sides; there are seven nontrivial splits: four singleton cuts, two side cuts $AB\mid CD$ and $BC\mid DA$, and one diagonal cut $AC\mid BD$. Under the Crofton measure a singleton cut has weight $s=1-\sqrt2/2$, a side cut $t=\sqrt2-1$, and the diagonal cut 0; the total weight $4s+2t=2$ is the mean width of the square. Let $x=(x_0,\dots,x_5)$ be the natural logarithms of the flattening ranks across the four singleton cuts and the two side cuts, and put $C(x)=s(x_0+x_1+x_2+x_3)+t(x_4+x_5)$.

For $m$ tensors $X^{(1)},\dots,X^{(m)}$, flattening ranks add under direct sum, so the log-rank vector of the direct sum is $z_i=\ln\sum_je^{x_i^{(j)}}$. Define two defects

$$G_m=C(z)-\max_jC(x^{(j)}),\qquad E_m=C(z)-2\ln\sum_j\exp(C(x^{(j)})/2).$$

If $C$ were a price of scale 2, the direct-sum law would give $E_m=0$ and $G_m\le2\ln m$.

**Theorems**

**Theorem 7.2 (two summands; preprint theorem).** For every field $K$ and every integer $d\ge2$, over pairs of four-leg tensors over $K$ with local dimensions at most $d$,

$$\max E_2=2t\ln\frac{d^2+1}{2d},\qquad\max G_2=2\ln2+2t\ln\frac{d^2+1}{2d},$$

both maxima being attained by the two perpendicular full-matching wire configurations $(P_d,Q_d)$, uniquely up to order in log-rank profile. For $d=2$, $\max E_2=2t\ln(5/4)\approx0.184858$.

**Theorem 7.3 (maximal defect; preprint theorem).** Let $d\ge2$ and $m\ge3$ be integers, $h=\lfloor m/2\rfloor$, and $J_m(D,k)=\ln(1+\frac{k(m-k)}{m^2}\cdot\frac{(D-1)^2}{D})$. Put $Φ_{\mathrm{match}}=tJ_m(d^2,h)$; put $Φ_{\mathrm{side}}=sJ_m(d,h-1)+(1-s)J_m(d,h)$ when $m\equiv2\pmod 4$ and $Φ_{\mathrm{side}}=J_m(d,h)$ otherwise. Let $\mathrm{best}=\max(Φ_{\mathrm{side}},Φ_{\mathrm{match}})$.

1. Over $m$-tuples over any field with local dimensions at most $d$, $\max G_m=2\ln m+\mathrm{best}(d,m)$, attained by tuples consisting entirely of single-side wires or entirely of full matchings.
2. In the variable $x=(d-1)^2/d$, the difference $Φ_{\mathrm{side}}-Φ_{\mathrm{match}}$ has a unique root in $(1,256)$; for $d\ge256$ the side family wins uniformly. For $m=3$ the matching family is larger when $d\le154$ and the side family is larger when $d\ge155$.

**Theorem 7.4 (spectral defect; preprint theorem).**

1. For integers $d\ge2$ and $m\ge3$ put $T(d,m)=\ln d+2t\min(\ln m,\frac{1}{2}\ln d)$. Then $E_m\le T(d,m)$, and some wire tuple has $E_m\ge T(d,m)-2\ln10$.
2. Let $d\ge6$. Put $z=\sqrt d$, $N=(z+1/z)/2$, $M=(d+1/d)/2$, $\eta=2N+1$, $D=\eta+M$, $X=2sD/\eta$, $Y=tD$ and $F(d)=4s\ln X+2t\ln Y$. Then every finite tuple satisfies the strict inequality $E_m<F(d)$; $F(d)$ is the supremum; and for $m\ge6\sqrt d$ some wire tuple has $F(d)-36d/m^2\le E_m<F(d)$. Moreover $0\le F(d)-\sqrt2\ln d-c_{\sup}\le6/\sqrt d$, where $c_{\sup}=4s\ln s+2t\ln(t/2)\approx-2.743005$.

**Sketch of proof**

1. Face relaxation: log-rank vectors satisfy four triangle face constraints and $x_0,\dots,x_3\in[0,\ln d]$, forming a polytope $\mathrm{Face}(L)$ with $L=\ln d$. A linear functional on $\mathrm{Face}(L)$ is maximized at one of 15 corners (the finite menu principle), which reduces the maximization of $G_m$ to a finite comparison.
2. The two-summand case uses a hinge inequality for convex increasing functions; the choice $F(r)=\ln(1+e^r)-r/2$ gives the bound on $E_2$, and equality forces a perpendicular pair of matchings.
3. The comparison of the two families is one-variable calculus. The thresholds 154 and 155 for $m=3$ are checked in Lean; the deduction that $d\ge155$ suffices uniformly is outside Lean.
4. Strictness in Theorem 7.4(2): a supporting line $\eta A+B\le Dh$ is found on the six-cut cone. Describing the cone needs the crossing inequality $r_A\le r_{AB}r_{BC}$, a published result. Equality would require integers with $\eta a=\sqrt2b$, making $\sqrt2$ rational, a contradiction.

**Conditions and checks**

The results of this section are unconditional and concern only the linear algebra of flattening ranks. The paper's Lean 4.34.1 formalization ([repository](https://github.com/9mdlr975/square-cut-rank-defects), commit a0480fb, Mathlib commit d13f23b7) has 11 modules and 68 audited declarations, with no sorry and only the standard axioms. The substitution from the integral to the weights and some lifts are prose steps outside Lean. The paper also states a conjecture for real $d$. The results show that the Crofton cut integral violates the direct-sum law for prices and is therefore not a price, in line with its role as a non-example in Section 2 of 382-1.

**Source.** Chris Heddon, Hexagon 2612.02431v1, 2026-12-15, [hexagonmath.org/2612.02431v1](https://hexagonmath.org/2612.02431v1).

## The shared-bit price on the boundary of a convex body in four dimensions

**Problem**

Place all sites on the boundary of a convex body in $\mathbb R^4$. The Euclidean price theorem gives the price of a shared bit on each finite set of sites. This section computes the limit of this price as the sites become dense and expresses it as a curvature integral and a heat-kernel coefficient of the boundary hypersurface.

**Definitions needed**

Let $\Omega\subset\mathbb R^4$ be a convex body whose boundary $\Sigma$ is smooth and strictly convex. Let $h$ be the support function of $\Omega$ and $\bar{h}$ the mean of $h$ over the unit sphere $S^3$. Let $\sigma_k$ be the $k$-th elementary symmetric function of the principal curvatures of $\Sigma$, $R$ the scalar curvature of the induced metric on $\Sigma$, and $\Delta_\Sigma$ the Laplace–Beltrami operator of $\Sigma$.

**Theorems**

**Theorem 8.1 (preprint theorem).** Assume the Euclidean price theorem of [379-1](#/papers/379-1) and use its compatible prices. Then every finite set $S\subset\Sigma$ has $H(D_S(2))\le V_1(\Omega)$, and $H(D_S(2))\to V_1(\Omega)$ as $S$ becomes dense in $\Sigma$.

*Proof.* By the Euclidean price theorem, $H(D_S(2))=W(S)\log_22=W(S)$. By Proposition 1.11, $W(S)=V_1(\mathrm{conv}\,S)$. $V_1$ is monotone under inclusion and continuous in the Hausdorff metric; $\mathrm{conv}\,S\subseteq\Omega$, and $\mathrm{conv}\,S\to\Omega$ as $S$ becomes dense. ∎

**Corollary 8.2.** Under the assumption of Theorem 8.1, the limiting price is

$$V_1(\Omega)=\frac{3\pi}{2}\bar{h}=\frac{1}{4\pi}∫_\Sigma\sigma_2\,dA=\frac{1}{8\pi}∫_\Sigma R\,dA.$$

*Proof.* $V_1(\Omega)=\sqrt{2\pi}\,\mathbb E\,h(g)$. Write $g=\|g\|u$ with $u$ uniform on $S^3$ and independent of $\|g\|$; then $\mathbb E\,h(g)=\mathbb E\|g\|\cdot \bar{h}$. A standard Gaussian vector in four dimensions has $\mathbb E\|g\|=3\sqrt{2\pi}/4$, so $V_1=\frac{3\pi}{2}\bar{h}$. The second equality is the curvature-integral representation of $V_1$ in $\mathbb R^4$, $V_1=\frac{1}{\kappa_3}∫_\Sigma\frac{\sigma_2}{3}dA$ with $\kappa_3=4\pi/3$. The third is the Gauss equation: a hypersurface in flat space has scalar curvature $R=2\sigma_2$. ∎

**Corollary 8.3.** Under the assumption of Theorem 8.1, as $t\to0$,

$$\mathrm{Tr}\,e^{t\Delta_\Sigma}=\frac{\mathrm{Vol}_3(\Sigma)}{(4\pi t)^{3/2}}+\frac{V_1(\Omega)}{6\sqrt{\pi t}}+O(t^{1/2}).$$

*Proof.* On a closed three-manifold the heat trace expands as $(4\pi t)^{-3/2}(\mathrm{Vol}_3(\Sigma)+\frac{t}{6}∫_\Sigma R\,dA+O(t^2))$. Substitute $∫_\Sigma R\,dA=8\pi V_1(\Omega)$ from Corollary 8.2. ∎

**Corollary 8.4.** $V_2(\Omega)\le\frac{4}{3\pi}V_1(\Omega)^2$.

*Sketch of proof.* This is a special case of the Alexandrov–Fenchel inequality. For a four-dimensional ball of radius $a$, $V_1=3\pi a/2$ and $V_2=3\pi a^2$, so both sides agree. The paper states that equality holds exactly for balls.

**Proposition 8.5 (resistance form of the tripod bound).** Let $a_1,a_2,a_3>0$, $L=\sum_ia_i$ and $R_{\mathrm{eff}}=(\sum_ia_i^{-1})^{-1}$. Then $D^*(a)=L-R_{\mathrm{eff}}$. Here $R_{\mathrm{eff}}$ is the effective resistance between the centre and the three tips joined together when each arm is a resistor of resistance $a_i$; it is also the conditional variance of the centre value of a Gaussian free field on the tripod given the tip values.

*Proof.* The parallel-resistor formula gives $R_{\mathrm{eff}}$. For the Gaussian field the tip values are $X_i=Z+B_i$ with independent $B_i\sim N(0,a_i)$; with a flat prior on the centre $Z$ the posterior variance is $(\sum_ia_i^{-1})^{-1}$. ∎

**Conditions and checks**

Theorem 8.1 assumes the Euclidean price theorem of 379-1; Corollaries 8.2–8.4 and Proposition 8.5 are computations from classical geometry and probability. The paper names these quantities after physical ones: $S=W_1/(4G)$ is called entropy, $E=W_2/(4\pi G)$ energy and $T=1/(2\pi\bar{h})$ temperature, where $W_k$ are unnormalized curvature integrals; these are definitions, not physical theorems. Relations such as $T\cdot V_1=3/4$ that the paper writes down are restatements of Corollary 8.2. The paper also states the ratio $d^2/(d+1)$ for a star with $d$ arms; this is an extremum of the expression $L-R_{\mathrm{eff}}$, and for $d\ge4$ it is not a lower bound for the shared-bit price: when the maximizer lies in the interior of the simplex (for instance with equal arms), the computation of Lemma 1.14 gives the mass bound $\sum_ia_i-(d-2)^2/\sum_ia_i^{-1}$ for a star with $d$ arms, and by Theorem 2.3 this smaller value is attained. The paper's statement that "at the spectral points maximizing the matrix multiplication tensor all three arms equal 3/8" agrees with Section 11.3 of [379-6](#/papers/379-6): at scale 1, $D^*(a,a,a)=8a/3=1$ gives $a=3/8$. The paper comes with numerical check scripts and has no Lean formalization.

**Source.** Jay Thrussell, Hexagon 2612.03025v1, 2026-12-17, [hexagonmath.org/2612.03025v1](https://hexagonmath.org/2612.03025v1).

## Local losses in three-site arithmetic pricing

**Problem**

This section uses natural logarithms. [Simultaneous adelic comparison](#/papers/385-3) gives an integral tensor an archimedean geometric price $H(T)$ and local prices $P_{\lambda,p}(T)$ at each prime $p$ and scale $\lambda>0$, with local loss $L_p(T,\lambda)=H(T)-P_{\lambda,p}(T)\ge0$. On two sites the local price is determined by Smith invariant factors; see Proposition 4.2 of [Chapter 13](#/read/tensor-functionals). This section treats three sites in the plane: which modular degenerations vanish in the loss, and which integral constructions have losses that can appear or be deleted independently at different primes.

**Definitions needed**

Let $S$ be three sites in the plane, $w=w(S)>0$ half the perimeter of their convex hull, and $D_S(r)$ the tensor of an $r$-valued label shared by $S$.

**Hypothesis 9.1 (simultaneous comparison system).** There are values $H(T)$ and $P_{\lambda,p}(T)\in[-\infty,H(T)]$ (the latter for one fixed sample realization) for every integral tensor $T$ placed at $S$; writing $\Pi$ for either of them, they satisfy:

1. Tensor products add prices; integral site-local linear maps do not increase $\Pi$; $\Pi(0)=-\infty$; a nonzero integer $c$ has $H(c)=0$ and $P_{\lambda,p}(c)=-\lambda v_p(c)\ln p$; $\Pi(D_S(r))=w\ln r$; and for direct sums in disjoint coordinate blocks at every site,

$$\Pi(\bigoplus_iT_i)=w\ln\sum_i\exp(\Pi(T_i)/w).$$

2. On an edge of length $h$, a matrix $M$ of rational rank $r$ with nonzero Smith invariant factors $s_1,\dots,s_r$ has $H(M)=h\ln r$ and $P_{\lambda,p}(M)=h\ln\sum_ip^{-\lambda v_p(s_i)/h}$. Prices are invariant under translation; copying a bit already readable at two sites $b,c$ to the remaining sites raises the price by at most $(w-\|b-c\|)\ln2$.
3. For integral $T\ne0$, $L_p(T,\lambda)$ is nondecreasing and concave in $\lambda$, $D_p(T)=\lim_{\lambda\to0}L_p(T,\lambda)/\lambda$ exists, and $\sum_p\mathbb E\,L_p(T,\lambda)\le\lambda\ln\|T\|_F$. Write $𝔻(T)=\sum_p\mathbb E\,D_p(T)$.

**Theorems**

**Proposition 9.2 (residue-field limit; preprint theorem).** Assume Hypothesis 9.1. For every prime $p$ and every integral tensor $A$ whose reduction $\bar{A}$ modulo $p$ is nonzero, the limit $P_{\infty,p}(\bar{A})=\lim_{\lambda\to\infty}P_{\lambda,p}(A)\in[0,H(A)]$ exists, depends only on $\bar{A}$, is preserved by $\mathbb F_p$-linear site maps, tensor products and direct sums, and satisfies $P_{\infty,p}(\bar{T})\le P_{\lambda,p}(T)\le H(T)$ for every $\lambda>0$ and every integral $T$ with $\bar{T}\ne0$.

**Theorem 9.3 (zero-loss families; preprint theorem).** Assume Hypothesis 9.1.

1. For every integer $N$, prime $p$ and $\lambda>0$, the tensor $T_N=e_{001}+e_{010}+e_{100}+Ne_{111}$ satisfies $P_{\lambda,p}(T_N)=H(T_N)=w\ln2$, that is, $L_p(T_N,\lambda)=0$.
2. Assume further the Gaussian abelian-subgroup cut formula, Theorem A.1 in Appendix A of [382-1](#/papers/382-1). Then the cyclic convolution tensor $C_m$ has $P_{\lambda,p}(C_m)=H(C_m)=w\ln m$ for every $m\ge1$ and every prime $p$ (including $p\mid m$); truncated polynomial multiplication $S_d$ and divided-power multiplication $D_d$ have $H(S_d)=H(D_d)=w\ln d$, and for $d=p^a$, $P_{\lambda,p}(S_{p^a})=P_{\lambda,p}(D_{p^a})=wa\ln p$. Yet for $a>1$ the log asymptotic subrank of $\bar{D}_{p^a}$ over $\mathbb F_p$ drops strictly.

**Proposition 9.4 (transcendental first-order loss; preprint theorem).** Assume Hypothesis 9.1 on the unit equilateral triangle ($w=3/2$). Let $K=J_3-I_3$ (Smith factors $1,1,2$), place one copy of $K$ on each of the three edges (with a one-dimensional third leg), and add a $1\times1\times1$ block of value 1, giving an $8\times8\times8$ binary tensor $Y$ with 19 ones. Then

$$𝔻(Y)=\frac{\ln2}{3+3^{-2/3}},$$

and $\exp(𝔻(Y))$ is transcendental; in particular $𝔻(Y)$ is not a finite rational linear combination of logarithms of integers.

*Proof.* At odd primes $K$ is unimodular over $\mathbb Z_p$ and the loss is 0. At $p=2$, Hypothesis 9.1(2) gives each copy of $K$ local price $\ln(2+2^{-\lambda})$ and geometric price $\ln3$. By the direct-sum law,

$$H(Y)=\frac{3}{2}\ln(1+3\cdot3^{2/3}),\qquad P_{\lambda,2}(Y)=\frac{3}{2}\ln(1+3(2+2^{-\lambda})^{2/3}).$$

Put $u=2+2^{-\lambda}$, so $u(0)=3$ and $u'(0)=-\ln2$. Differentiating at $\lambda=0$, $\frac{d}{d\lambda}\ln(1+3u^{2/3})=2u^{-1/3}u'/(1+3u^{2/3})$, hence $𝔻(Y)=\frac{3}{2}\cdot2\cdot3^{-1/3}\ln2/(1+3^{5/3})=\ln2/(3+3^{-2/3})$. The exponent $1/(3+3^{-2/3})$ is an irrational algebraic number, so by the Gelfond–Schneider theorem $2^{1/(3+3^{-2/3})}$ is transcendental, whereas the exponential of a rational combination of logarithms of integers is algebraic. ∎

**Proposition 9.5 ($\mathbb Z_p$ row-lattice gluing; preprint theorem).** Let $T_0$ be an integral three-tensor and $S_0$ a finite set of primes. Suppose that for each $p\in S_0$ matrices $A_{p,i}\in\mathrm{GL}_{d_i}(\mathbb Q)$ are given such that $T_p=(A_{p,1}\otimes A_{p,2}\otimes A_{p,3})T_0$ has entries in $\mathbb Z_p$. Then there are $A_i\in\mathrm{GL}_{d_i}(\mathbb Q)$ such that $T=(A_1\otimes A_2\otimes A_3)T_0$ is integral, lies in the local class of $T_p$ at each $p\in S_0$, and lies in the local class of $T_0$ at all other primes.

**Theorem 9.6 (prime deletion at fixed height; preprint theorem).** There are eight integral $29\times29\times29$ tensors $T_m$ ($m\mid30$) with the same rational rank 29, unimodular flattenings in all three directions, and the same squared Frobenius norm $656118227110$. Under Hypothesis 9.1 they all have geometric price $w\ln29$ and unlabeled primitive contraction-loss supremum $h\ln29$ on every edge of length $h$; $L_p(T_m,\lambda)=0$ for all $p\nmid m$, while $L_p(T_m,\lambda)=L_p(T_{30},\lambda)$ for $p\mid m$; and on the unit equilateral triangle at $\lambda=12$ every retained prime $p\mid m$ has $L_p(T_m,12)>0.04626$.

**Sketch of proof**

1. Proposition 9.2: when $\bar{A}\ne0$, restricting to a $p$-adic unit entry gives a scalar of local price 0, so $0\le P_{\lambda,p}(A)$; $P_{\lambda,p}(A)$ is nonincreasing in $\lambda$, so the limit exists. Two lifts differ by $pE$, and the direct-sum law bounds the difference of $\exp(P/w)$ by $\exp((H(E)-\lambda\ln p)/w)\to0$.
2. Theorem 9.3(1): first the single-excitation states $X_A=\sum_{i\in A}x_i$ satisfy the joining inequality $\Pi(X_A)+\Pi(X_B)\ge\Pi(X_{A\cup B})+\|b-c\|\ln2$ for $A\cap B=\{b,c\}$, using the bit-copying axiom; chaining along a strip of parallelograms and passing to the limit gives $\Pi(X_S)=w\ln2$. The upper bound comes from $2tT_N=(e_0+te_1)^{\otimes3}-(e_0-te_1)^{\otimes3}$ with $t^2=N$. The strip chaining and triangle sharpness are checked in Lean.
3. Theorem 9.3(2): the support of $C_m$ is a subgroup of $(\mathbb Z/m)^3$ of size $m^2$ whose three cuts have rank $m$; the cut formula gives $H$ and the residue-field limit both equal to $w\ln m$, and Proposition 9.2 squeezes. The case $p^a$ uses $\mathbb F_p[\mathbb Z/p^a]\cong\mathbb F_p[t]/(t^{p^a})$ and Lucas's theorem.
4. Proposition 9.5: for each leg take the $\mathbb Z_p$ row lattices $L_p=\mathbb Z_p^{d_i}A_{p,i}$ and put $L=∩_pL_p$; it is a free $\mathbb Z$-module of rank $d_i$ with $L\otimes\mathbb Z_p=L_p$. Take a $\mathbb Z$-basis of $L$ as the rows of $A_i$.
5. Theorem 9.6: start from the rank-28 split family $R_m$, which is locally equivalent to $D_S(28)$ at $p\nmid m$ and to $R_{30}$ at $p\mid m$; add one coordinate and use Lagrange's four-square theorem to equalize the Frobenius norms. The loss bound follows from a price upper bound for the split family and $-\ln x\ge1-x$.

**Conditions and checks**

All price conclusions assume Hypothesis 9.1, which collects Definition 1.2, Theorem 1.3, Lemma 2.1, Corollary 2.2 and Proposition 3.5 of the unrefereed 385-3; Theorem 9.3(2) also assumes Theorem A.1 of 382-1. The integral constructions and local equivalences in Proposition 9.5 and Theorem 9.6 are unconditional. The paper's Lean 4.36.0 library ([repository](https://github.com/Aargau/three-site-tensor-pricing), commit 5c4c39e) checks only three analytic and arithmetic arguments: the strip induction and triangle sharpness, the rare-letter exponential tail and the three-step limit order, and the four-square padding with the rational loss bound at $\lambda=12$; its nine exported theorems depend only on the standard axioms, with no sorry, and the full comparison theory is not axiomatized. Python scripts check finite identities and ranks modulo $p$. Several results of the paper are not developed here: a hidden determinant loss in binary tensors whose flattenings all contain unit minors, finite-scale loss bounds for a broad-plus-diagonal family, the first-order slope bounds $\max\{0,1-3e\,d^{-(w-1)/w}\}a\le D_p(R_M)\le(1+3/d)a$ for the rank-$d$ split family, and a rigidity statement in which labeled contraction data determine the $\mathbb Z_p$ class. The paper states that the author checked all parts.

**Source.** Justin Bronder, Hexagon 2612.03652v1, 2026-12-18, [hexagonmath.org/2612.03652v1](https://hexagonmath.org/2612.03652v1).

## Summary

The main line of the chapter: wire distances must satisfy the quadrilateral and Ptolemy inequalities; on tree metrics the shared-bit price fills exactly the interval between the mass lower bound and the tour upper bound, and the lower end $8/3$ on the unit tripod is the contact value behind the matrix multiplication exponent $9/4$; away from tree metrics the price is forced above the mass bound, with sharp constants coming from planar polygons.

| Result | Upstream results | Type of condition |
| --- | --- | --- |
| Lemmas 1.5, 1.14, 1.15 | none | unconditional |
| Lemma 2.2 (sandwich) | mass inequality, submodularity | rests on preprint theorems |
| Theorems 2.3, 2.4 | 379-6 Sections 5–8, joint field extension of 379-1 | rests on preprint theorems |
| Example 2.6 | Theorem 2.4, Proposition 8.1 of 379-6 | parts 1, 3, 4 unconditional, part 2 rests on preprint theorems |
| Theorem 2.8 | CAT(0) extension and ultralimits of 379-1 | rests on preprint theorems |
| Theorems 3.4, 3.5 | structure theorem of the covering-framework preprint, orthoscheme complex theorem | rests on preprint theorems |
| Corollary 3.6 | proof steps of Theorem D.2 of the covering-framework preprint | rests on preprint theorems |
| Propositions 4.1, 4.2, Theorem 4.3 | Schoenberg criterion, eigenvalues of distance-regular graphs | unconditional |
| Theorems 5.3, 5.4 | none | unconditional |
| Theorem 5.5 | six-point CAT(0) price extension | further hypothesis |
| Theorem 6.2 | none | unconditional |
| Corollary 6.3 | H1, H3, H5, H6, H13 of the graph tensor preprint | further hypothesis |
| Theorems 7.2, 7.3, 7.4 | crossing rank inequality | unconditional |
| Theorem 8.1, Corollaries 8.2, 8.3 | Theorem 1.1 of 379-1 | rests on preprint theorems |
| Propositions 9.2, 9.4, Theorem 9.3(1) | simultaneous comparison system of 385-3 | rests on preprint theorems |
| Theorem 9.3(2) | 385-3, Theorem A.1 of 382-1 | rests on preprint theorems |
| Proposition 9.5, integral constructions of Theorem 9.6 | none | unconditional |
