# The Euclidean price theorem

This chapter states the Euclidean price theorem: every real Hilbert space carries a spectral space structure in which the price of a shared bit is the Gaussian mean width of the point set. It also states that this formula is forced on Euclidean flats, proves hull absorption as a consequence of the incremental bound, and proves that in the plane the sum of the three edge prices divided by the shared price is always 2, so the Euclidean plane only gives $\omega\ge2$. The chapter depends on spectral spaces (Definition 2.4), the price $\delta(S)$ of a shared bit, the shared-label rate (Definition 4.1) and Proposition 4.2 from [Placements and prices](#/read/placements-prices), and on the mean width $W$ (Definition 4.1, Proposition 4.2), the half-perimeter formula in the plane (Propositions 4.4, 4.5) and CAT(0) spaces (Definition 3.2) from [Metric and convex geometry](#/read/metric-geometry). Logarithms are binary throughout.

## Statement of the theorem

**Theorem 1.1 (Euclidean prices, preprint theorem).** Let $k$ be any field and $K$ any real Hilbert space. There is a compatible assignment $H(T;x)$, defined for every tensor over $k$ and every placement $x=(x_1,\dots,x_r)$ of its indices in $K$, with the following properties.

1. A binary wire between $u$ and $v$ costs $‖u-v‖$. More generally, $H(D_S(q))=W(S)\log_2q$ for every nonempty finite $S\subset K$ and every integer $q\ge1$.
2. For each finite set $S\subset K$ of positive diameter there is a spectral point $F_S$ such that $H(T;x)=W(S)\log_2F_S(T)$ for every tensor placed in $S$. In evaluating $F_S$, group the indices at each site and adjoin a one-dimensional factor at each unused site. Compatibility means that enlarging $S$ leaves $H(T;x)$ unchanged.
3. For each nonzero $T$, the price depends on $x$ only through the labeled distances $‖x_i-x_j‖$, and $H(T;tx)=tH(T;x)$ for $t\ge0$.

Source: Theorem 1.1 of [379-1](#/papers/379-1).

**Remark 1.2.** In the language of Definition 2.4 of [Placements and prices](#/read/placements-prices), Theorem 1.1 says that $K$ carries a spectral space structure whose shared-bit price is $\delta(S)=W(S)$. By Proposition 4.2 (a) of [Metric and convex geometry](#/read/metric-geometry) the mean width of two points is their distance, so the two sentences of item 1 agree. The paper also notes that for nonzero $T$ the chosen price is a seminorm on placements modulo common translation, and that applying a linear contraction to every site can only decrease the price.

## The forced mean-width formula

**Theorem 2.1 (mean width of a shared label, preprint theorem).** Suppose $\mathbb{R}^D$ embeds isometrically in a spectral space. For every nonempty finite set $V\subseteq\mathbb{R}^D$, the price of its binary shared label is $\delta(V)=W(V)$; consequently the price of a $q$-valued shared label on $V$ is $W(V)\log_2q$.

Source: Theorem 5.3 of [379-1](#/papers/379-1).

*Sketch of proof.* Fix $V$ and give the shared label one additional leg; its price is a convex function of that leg's position. At each point of $V$ the new leg can be copied locally, so all these values equal $\delta(V)$; hence the price is at most $\delta(V)$ throughout the convex hull, and discarding the added leg gives the reverse inequality, so $\delta$ depends only on the convex hull. Interpolation and a copying inequality then show that $\delta$ is subadditive under Minkowski sums and positively homogeneous, tensor restrictions determine its values on segments and triangles, and approximating the support function of a polygon by linear combinations of triangle support functions determines it on every finite set. Dependencies: convexity of prices along simultaneous geodesics (Corollary 3.4 of the paper) and Proposition 2.2.

**Proposition 2.2 (incremental bound, preprint proposition).** Let $I$ be a nonempty finite set of sites in a spectral space, and suppose that $T$ carries the same $q$-valued basis label at each site of $I$, so its coefficients vanish unless the marked indices agree. Let $z∉I$ and let $T'$ be the tensor obtained by appending a copy of this label at $z$. Then

$$H(T')\le H(T)+(\delta(I\cup\{z\})-\delta(I))\log_2q.$$

In particular $\delta$ is submodular on intersecting sets: $\delta(A\cup B)+\delta(A\cap B)\le\delta(A)+\delta(B)$ if $A,B$ are finite and $A\cap B$ is nonempty.

Source: Proposition 5.2 of [379-1](#/papers/379-1).

**Corollary 2.3 (hull absorption).** In the spectral space of Theorem 1.1, a copy can be inserted anywhere on the segment joining two existing copies at no extra price.

*Proof.* Let $u,v\in I$ and let $z$ lie on the segment $[u,v]$. Then $z$ lies in the convex hull of $I$, and by Proposition 4.2 (d) of [Metric and convex geometry](#/read/metric-geometry), $W(I\cup\{z\})=W(I)$. By item 1 of Theorem 1.1, $\delta=W$, and by Proposition 2.2 the increase in price is at most 0. ∎

```figure
fig-hull-absorption
```

## The planar case

**Proposition 3.1 (shared bits in the plane).** In the spectral space of Theorem 1.1, if a finite set $S$ lies in a two-dimensional affine plane of $K$, then $\delta(S)$ is half the perimeter of the convex hull of $S$, a segment counted there and back.

*Proof.* By item 1 of Theorem 1.1, $\delta(S)=W(S)$; by Proposition 4.4 of [Metric and convex geometry](#/read/metric-geometry), $W$ of a finite planar set is half the perimeter of its convex hull. ∎

**Proposition 3.2 (planar triangle).** In the spectral space of Theorem 1.1, let $A,B,C$ be the vertices of a triangle in $K$ of perimeter $P$. Then one bit shared by the three vertices, $D_{ABC}(2)$, costs $P/2$, and the Kronecker product of one independent binary wire on each edge costs $P$.

*Proof.* Three points always lie in a two-dimensional affine plane, so by Proposition 3.1, $H(D_{ABC}(2))=P/2$. The three wires cost the three edge lengths, and prices are additive on Kronecker products, so their product costs $P$. ∎

**Theorem 3.3 (the planar ratio is always 2).** In the spectral space of Theorem 1.1, take any three sites $A,B,C$ with wire lengths $a,b,c$ and shared-label rate $D$. If $A,B,C$ do not all coincide, then

$$\frac{a+b+c}{D}=2.$$

Hence Proposition 4.2 of [Placements and prices](#/read/placements-prices), applied to any three sites of $K$, only gives $\omega\ge2$.

*Proof.* By Definition 4.1 of [Placements and prices](#/read/placements-prices), the wire lengths are the distances, so $a+b+c=P$ is the perimeter of the triangle, and the shared-label rate is $\delta(\{A,B,C\})$, which equals $P/2$ by Proposition 3.2. When the three points do not all coincide, $P>0$ and the ratio is $P/(P/2)=2$, whatever the shape of the triangle. ∎

**Remark 3.4.** Theorem 3.3 uses only the prices at three sites and does not depend on whether the triangle is degenerate: for collinear points the convex hull is a segment, counted there and back, and the ratio is still 2. A ratio above 2 requires three sites that do not lie together in a Euclidean flat to which Theorem 2.1 applies; see Chapter 10.

## Structure of the proof

The proof of Theorem 1.1 splits into two questions: if a spectral space contains a Euclidean flat, which tensor prices does its geometry force, and why are there Euclidean flats of arbitrarily large dimension. The second question is the existence theorem for spectral flats in Chapter 10. This section states the geometric result used in the first part.

**Theorem 4.1 (curvature, preprint theorem).** Every complete geodesic spectral space is CAT(0). In particular every spectral space embeds with prices in such a space, called a Hadamard spectral space.

Source: Theorem 4.3 of [379-1](#/papers/379-1).

*Sketch of proof.* Contracting two wires at a common end gives a wire, so wire prices satisfy the triangle inequality (Proposition 3.2 of [Placements and prices](#/read/placements-prices)). Theorem 3.1 of the paper allows a new site to be inserted at any prescribed position along an interval; hence every spectral space embeds with prices into a complete uniquely geodesic spectral space, and prices are convex along simultaneous geodesics (Corollary 3.4 of the paper). Exterior algebra shows that when several indices move along their intervals together, a tensor's price is convex in their common parameter; a shifted crossing identity bounds the wire prices in a quadrilateral and gives nonpositive curvature in the sense of Alexandrov.

**Remark 4.2 (assembling Theorem 1.1).** On a Euclidean flat, Theorem 2.1 determines the prices of shared labels. Given flats of unbounded dimension, concentration on high-dimensional frames makes the prices of congruent placements agree in the limit, which yields one system on the prescribed Hilbert space, also when its dimension is uncountable. Thus Theorem 1.1 follows from Theorem 2.1, Theorem 4.1 and the existence theorem for spectral flats in Chapter 10.

**Remark 4.3 (formalization scope).** Per `lean/docs/379.md` in `openai/math`, Lean constructs prices in Euclidean space of any finite dimension; in a CAT(0) space the mean-width formula carries hypotheses, namely a convex finite-dimensional Euclidean chart and jointly convex diagonal prices; the extension to infinite-dimensional real Hilbert spaces is not formalized.

## Exercises

> Check: Take the six vertices of a regular hexagon of side 1 in the plane. What does one bit shared by them cost? Does the price change if the center of the hexagon is added?

> Solution: The perimeter is 6, so by Proposition 3.1 the price is 3. The center lies in the convex hull, so by Corollary 2.3 (or because adding a point of the hull does not change the mean width) the price stays 3.

> Check: Take the points $0,1,2$ on a line. Find $\delta$ by Proposition 3.1 and compare it with the bounds of Proposition 3.3 of [Placements and prices](#/read/placements-prices).

> Solution: The convex hull is a segment of length 2, whose perimeter counted there and back is 4, so $\delta=2$. The diameter is 2, and the tree through the midpoint has total length $1+1=2$; both bounds are attained.

> Check: In the plane take $A=(0,0)$, $B=(1,0)$ and the tensor $E_{AB}(q)$. Appending a copy of the label at $z=(0,1)$, what upper bound does Proposition 2.2 give for the increase in price? What is the actual increase?

> Solution: $W(\{A,B\})=1$ and $W(\{A,B,z\})=(2+\sqrt{2})/2$, so the bound is $(\sqrt{2}/2)\log_2q$. The new tensor is $D_{ABz}(q)$, of price $(1+\sqrt{2}/2)\log_2q$, so the actual increase equals the bound.

> Check: Use item 2 of Theorem 1.1 to show that $H(T\oplus T)=H(T)+W(S)$ for a nonzero tensor $T$ placed in a set $S$ of positive diameter.

> Solution: $F_S(T\oplus T)=2F_S(T)$, so $H(T\oplus T)=W(S)\log_2(2F_S(T))=W(S)+H(T)$.
