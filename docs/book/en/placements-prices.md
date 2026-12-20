# Placements and prices

This chapter introduces the basic objects of Euclidean tensor geometry. Placing the indices of a tensor at points of a metric space gives a placed tensor; pricing placed tensors by logarithms of spectral points gives prices; requiring the prices on all finite point sets to be compatible gives a spectral space; finally, for three sites we define the shared-label rate and prove that it bounds the matrix multiplication exponent from below. The chapter contains only definitions and basic properties; the existence of prices is the subject of Chapter 9. It depends on tensors on a set of sites (Definition 1.2), shared labels $D_I(q)$ (Definition 1.4), restriction (Definition 3.1), direct sums and Kronecker products (Definitions 4.1, 4.2) from [Tensors: rank, restriction, direct sum and Kronecker product](#/read/tensors), on spectral points (Definition 2.1, Lemma 2.2), the matrix multiplication tensor $M_n$ (Definition 4.1) and the exponent $\omega$ (Definition 4.4, Theorem 4.5) from [The asymptotic spectrum](#/read/asymptotic-spectrum), and on pseudometrics (Definition 1.1) from [Metric and convex geometry](#/read/metric-geometry). Logarithms are binary throughout, with $\log_2 0=-\infty$.

## Placed tensors

**Definition 1.1 (placement).** Let $T\in V_1\otimes\cdots\otimes V_r$ be a tensor over a field $k$. The $i$-th factor is the $i$-th index of $T$, of dimension $q_i=\dim V_i$. Let $X$ be a metric space. A placement of $T$ in $X$ is a tuple of points $x=(x_1,\dots,x_r)\in X^r$ that puts the $i$-th index at $x_i$. The point set $S=\{x_1,\dots,x_r\}$ is the set of sites used by the placement. Indices placed at the same site are grouped into one factor, so that $T$ becomes a tensor on $S$. The pair $(T;x)$ is called a placed tensor.

Changing the placement does not change the coefficient array of $T$; it only changes which indices are grouped and where the grouped factors sit.

**Definition 1.2 (wire and shared label).** Let $I\subset X$ be a nonempty finite set and $q\ge1$ an integer. The shared label on $I$ is the tensor $D_I(q)=\sum_{j=1}^{q}\otimes_{s\in I}e_j$ of Definition 1.4 of the [tensors](#/read/tensors) chapter: the points of $I$ jointly hold one label with $q$ values. When $I=\{a,b\}$ consists of two distinct points we write $E_{ab}(q)=D_I(q)$ and call it a wire of dimension $q$ between $a$ and $b$; for $q=2$ it is a binary wire. When $I$ is a single point, $D_I(q)$ is a nonzero local vector.

**Example 1.3 (placing the matrix multiplication tensor).** Put the three factors of $M_n=\sum_{i,j,k=1}^{n}e_{ij}\otimes e_{jk}\otimes e_{ki}$ at three distinct sites $A,B,C$. Site $A$ sees the pair of indices $(i,j)$, $B$ sees $(j,k)$ and $C$ sees $(k,i)$. Each index occurs at exactly two sites: $j$ at $A,B$, $k$ at $B,C$, and $i$ at $C,A$. Grouping factors by site gives

$$M_n\simeq E_{AB}(n)\otimes E_{BC}(n)\otimes E_{CA}(n),$$

so $M_n$ is the Kronecker product of three wires of dimension $n$.

**Example 1.4 (one bit shared by three sites, three bits shared in pairs).** Take three sites $A,B,C$. One bit shared by the three sites is $D_{ABC}(2)=e_1\otimes e_1\otimes e_1+e_2\otimes e_2\otimes e_2$; only two of its eight coefficients are nonzero. One independent bit on each edge is $E_{AB}(2)\otimes E_{BC}(2)\otimes E_{CA}(2)$, which by Example 1.3 is $M_2$: each site sees two bits, and there are eight combinations. Both tensors are built from bits only; they differ in which sites share which bit.

## Prices

**Definition 2.1 (price).** Let $F$ be a spectral point on a finite set of sites $S$ and let $c>0$. The function $H=c\log_2 F$ is called a price on $S$. It is real-valued on nonzero tensors and equals $-\infty$ on the zero tensor.

**Proposition 2.2 (axioms of prices).** Let $H=c\log_2F$ be a price on $S$. Then

1. if $T'≼ T$, then $H(T')\le H(T)$;
2. $H(T_1\otimes T_2)=H(T_1)+H(T_2)$;
3. $H(T_1\oplus T_2)=c\log_2(2^{H(T_1)/c}+2^{H(T_2)/c})$;
4. for every integer $q\ge1$, $H(D_S(q))=c\log_2 q$; in particular $H(D_S(2))=c$.

*Proof.* Items 1 and 2 follow because a spectral point does not increase under restriction and is multiplicative on Kronecker products. Additivity on direct sums gives $F(T_1\oplus T_2)=2^{H(T_1)/c}+2^{H(T_2)/c}$; apply $c\log_2$ to obtain item 3. By Lemma 2.2 of [the asymptotic spectrum](#/read/asymptotic-spectrum), $F(D_S(q))=q$, which gives item 4. ∎

**Remark 2.3.** Taking logarithms turns products into sums: independent resources (Kronecker products) have additive prices, and local linear maps (restrictions) cannot raise a price. Item 4 shows that the constant $c$ is exactly the price of a bit shared by all of $S$, so pricing amounts to choosing, for each point set, the price of its shared bit together with one spectral point.

**Definition 2.4 (spectral space).** Let $X$ be a metric space. A spectral space structure on $X$ (also called a compatible system of prices) assigns a value $H(T;x)\in\mathbb{R}\cup\{-\infty\}$ to every tensor $T$ over $k$ and every finite placement $x$ of $T$ in $X$, such that:

1. adjoining one-dimensional factors at unused sites does not change $H(T;x)$;
2. every binary wire costs the distance between its ends: $H(E_{ab}(2))=d(a,b)$;
3. for every finite set $S\subset X$ of positive diameter, writing $\delta(S)=H(D_S(2))$, there is a spectral point $F_S$ on $S$ with $H(T;x)=\delta(S)\log_2F_S(T)$ for every tensor placed in $S$.

We set $H(0)=-\infty$. The value $H(T;x)$ is the price of $T$ under the placement $x$.

The multiple in item 3 has to be $\delta(S)$ because $F_S(D_S(2))=2$. Multiplying all prices and all distances by the same positive number gives another spectral space structure.

## Basic properties of prices

In this section we work in a spectral space $X$.

**Lemma 3.1.** For a nonempty finite set $I\subset X$ and an integer $q\ge1$, $H(D_I(q))=\delta(I)\log_2 q$, where $\delta(I)=H(D_I(2))$. In particular wires satisfy $H(E_{ab}(q))=d(a,b)\log_2q$.

*Proof.* If $I$ has positive diameter, item 3 of Definition 2.4 of this chapter and Lemma 2.2 of [the asymptotic spectrum](#/read/asymptotic-spectrum) give $H(D_I(q))=\delta(I)\log_2F_I(D_I(q))=\delta(I)\log_2q$. If $I$ is a single point, $D_I(q)$ is a nonzero local vector; it and $D_I(1)$ are restrictions of each other (by a linear map at that site), and $D_I(1)$ with one-dimensional factors adjoined is a rank-one tensor of price 0, so both sides vanish. ∎

**Proposition 3.2 (wire lengths form a pseudometric).** Let $F$ be a spectral point on a finite set of sites $J$ and put $d_F(a,b)=\log_2F(E_{ab}(2))$. Then $d_F$ is a pseudometric on $J$.

*Proof.* A wire with both ends at one site is a nonzero local vector, so $d_F(a,a)=0$, and $E_{ab}(2)=E_{ba}(2)$ gives symmetry. For the triangle inequality consider

$$E_{ab}(2)\otimes E_{bc}(2)=\sum_{i,j=1}^{2}e_i\otimes(e_i\otimes e_j)\otimes e_j,$$

with the middle factor at $b$. Applying the linear functional $e_i\otimes e_j\mapsto[i=j]$ at $b$ gives $\sum_ie_i\otimes e_i=E_{ac}(2)$. This is a restriction, so $F(E_{ac}(2))\le F(E_{ab}(2))F(E_{bc}(2))$; take logarithms. ∎

**Proposition 3.3 (bounds for the price of a shared bit).** For a finite set $S\subset X$,

$$\operatorname{diam}(S)\le\delta(S)\le\sum_{ab\in\Gamma}d(a,b),$$

where $\Gamma$ is the edge set of any tree joining the points of $S$; the tree may pass through auxiliary points of $X$.

*Proof.* For $a,b\in S$, applying the functional $e_j\mapsto1$ at every other site $s$ restricts $D_S(2)$ to $E_{ab}(2)$, so $d(a,b)\le\delta(S)$. Conversely, put a binary wire on each edge of the tree and take their Kronecker product. At each vertex of the tree apply a linear map that identifies the labels of the incident wires, keeping the common label at vertices in $S$ and discarding it at auxiliary vertices. The result is $D_S(2)$ (with one-dimensional factors at the auxiliary points). By item 1 of Definition 2.4 and Proposition 2.2, $\delta(S)$ is at most the sum of the wire prices. ∎

**Proposition 3.4 (moving indices).** Let $x,y$ be two placements of a nonzero tensor $T$, whose $i$-th index has dimension $q_i$. Then

$$|H(T;x)-H(T;y)|\le\sum_{i=1}^{r}d(x_i,y_i)\log_2q_i.$$

In particular a nonzero tensor with all indices at one site has price 0.

*Proof.* To move the $i$-th index from $x_i$ to $y_i$, take a wire $E_{x_iy_i}(q_i)$ of dimension $q_i$ and contract one end with that index at $x_i$. The contraction is a linear map at $x_i$, so the moved placed tensor is a restriction of $(T;x)\otimes E_{x_iy_i}(q_i)$. By Proposition 2.2 and Lemma 3.1 the price increases by at most $d(x_i,y_i)\log_2q_i$. Moving all indices one by one gives one inequality, and exchanging $x$ and $y$ gives the other. If all indices sit at one site $x_0$, then $T$ is a nonzero tensor at a single point; it and a rank-one tensor are restrictions of each other (by a linear map at $x_0$), so the price is 0. ∎

**Proposition 3.5 (ordinary sums).** Let $T_1,\dots,T_m$ be tensors placed on a finite set $S$ of positive diameter and lying in the same spaces. Then

$$H\Big(\sum_{i=1}^{m}T_i\Big)\le\delta(S)\log_2\sum_{i=1}^{m}2^{H(T_i)/\delta(S)}\le \max_i H(T_i)+\delta(S)\log_2m.$$

*Proof.* At each site $s$ take the summation map $V_s\oplus\cdots\oplus V_s\to V_s$, $(v_1,\dots,v_m)\mapsto v_1+\cdots+v_m$. It sends the direct sum $T_1\oplus\cdots\oplus T_m$ to the ordinary sum $\sum_iT_i$, so the ordinary sum is a restriction of the direct sum. Item 3 of Definition 2.4 and item 3 of Proposition 2.2 give the first inequality; replacing every term by the largest gives the second. ∎

## The shared-label rate

**Definition 4.1 (shared-label rate).** Let $A,B,C$ be three sites and $H=D\log_2F$ a price on $\{A,B,C\}$ with $D>0$. By item 4 of Proposition 2.2, $H(D_{ABC}(r))=D\log_2r$. We call $D$ the price per bit of the three-way shared label, or the shared-label rate. The price per bit of a wire, $a=H(E_{AB}(2))$, is the wire length between $A$ and $B$; $b=H(E_{BC}(2))$ and $c=H(E_{CA}(2))$ are defined likewise. In a spectral space the wire lengths are the distances and the shared-label rate is $\delta(\{A,B,C\})$.

**Proposition 4.2 (the shared-label rate bounds ω).** Let the wire lengths between $A,B,C$ be $a,b,c$ and the shared-label rate $D$. If $M_n$ has a rank decomposition with $r$ terms, then

$$(a+b+c)\log_2n\le D\log_2r,$$

and consequently, for $n\ge2$, $\omega\ge(a+b+c)/D$.

*Proof.* By Example 1.3, item 2 of Proposition 2.2 and Lemma 3.1, $H(M_n)=(a+b+c)\log_2n$. A rank decomposition with $r$ terms shows $M_n≼ D_{ABC}(r)$ (Proposition 3.3 of the [tensors](#/read/tensors) chapter): first take the $r$-valued label shared by the three sites, namely the choice of term, then apply a linear map at each site. Items 1 and 4 of Proposition 2.2 give the first inequality. Apply it to $M_n^{\otimes j}\simeq M_{n^j}$ with $r=R(M_{n^j})$ to get $j(a+b+c)\log_2n\le D\log_2R(M_{n^j})$. Divide by $j$ and let $j\to\infty$; by Theorem 4.5 of [the asymptotic spectrum](#/read/asymptotic-spectrum), $R(M_{n^j})^{1/j}\to\widetilde R(M_n)=n^\omega$, hence $(a+b+c)\log_2n\le D\omega\log_2n$; for $n\ge2$ divide by $\log_2n>0$ to obtain the second conclusion. ∎

**Corollary 4.3.** Every price satisfies $D\ge(a+b+c)/\omega$.

*Proof.* This rewrites the second conclusion of Proposition 4.2. ∎

**Example 4.4 (unit equilateral triangle).** Put $A,B,C$ at the vertices of an equilateral triangle of side 1 in a spectral space, so all wire lengths are 1. By Proposition 3.3, $1\le D\le2$. If the shared-label rate is half the perimeter, $D=3/2$ (Chapter 9 proves that planar prices are exactly of this kind), the three kinds of tensor cost as follows.

| Tensor | Rule | Price |
|---|---|---|
| One bit shared by the three sites | Shared-label rate | 3/2 |
| One independent bit on each edge | Sum of the three wire lengths | 3 |
| An $r$-valued label shared by the three sites | Rate times $\log_2 r$ | $(3/2)\log_2 r$ |

If $M_2≼ D_{ABC}(r)$, then $3\le(3/2)\log_2r$, that is, $r\ge4$. Replacing bits by $n$-valued labels gives $r\ge n^2$, and Proposition 4.2 only gives $\omega\ge2$. This rules out decompositions with fewer than 4 terms; it does not construct a decomposition with 4 terms.

```figure
fig-placement-price
```

**Remark 4.5.** By Proposition 4.2, a lower bound above 2 requires three sites in a spectral space for which the ratio $(a+b+c)/D$ exceeds 2. Chapter 9 proves that this ratio is always 2 in the Euclidean plane; Chapter 10 studies the shared-label rate on a tripod; Chapter 11 explains how the critical value enters the proof of $\omega=9/4$.

## Exercises

> Check: Why can the geometric mean of two cut ranks not serve as a price? On the four corners of a unit square, cut by the vertical and the horizontal midline, and test a horizontal wire $U$ and a vertical wire $V$.

> Solution: The matrix ranks of $U$ across the two cuts are $(2,1)$ and those of $V$ are $(1,2)$, so both geometric means are $\sqrt{2}$. The direct sum $U\oplus V$ has rank 3 across both cuts, with geometric mean 3; additivity on direct sums would require $2\sqrt{2}$. The geometric mean violates the direct-sum axiom, which is why a genuine spectral point is needed.

> Check: In the unit equilateral triangle of Example 4.4, which lower bound for $\omega$ follows from Propositions 3.3 and 4.2 alone?

> Solution: The upper bound of Proposition 3.3 depends on which auxiliary points the spectral space contains. Using only trees whose vertices are the three corners (two sides), $D\le2$, hence $\omega\ge3/D\ge3/2$. If the spectral space also contains the plane of the triangle isometrically, the tree may pass through the centre, with three edges of length $1/\sqrt{3}$, so $D\le\sqrt{3}$ and $\omega\ge\sqrt{3}\approx1.732$. Both are weaker than the bound $\omega\ge2$ from flattening ranks. To reach $\omega\ge2$ one needs to know $D=3/2$.

> Check: Take $T_1=T_2=D_S(1)$ and compute $H(T_1\oplus T_2)$ by item 3 of Proposition 2.2. Compare with item 4.

> Solution: $H(D_S(1))=0$, so $H(T_1\oplus T_2)=c\log_2(1+1)=c$. On the other hand $D_S(1)\oplus D_S(1)\simeq D_S(2)$, and item 4 gives $c$; the two agree.

> Check: In Proposition 3.5 take $m$ equal tensors $T_i=T$. What is the bound? Compare it with the actual price of $\sum_iT_i=mT$.

> Solution: The bound is $H(T)+\delta(S)\log_2m$. If $m$ is nonzero in $k$, then $mT$ is $T$ times a nonzero scalar; an invertible linear map at one site turns each into the other, so the price is $H(T)$ and the bound is not sharp. If the characteristic of $k$ divides $m$, then $mT=0$ and the price is $-\infty$.

> Check: Suppose the Euclidean plane $\mathbb{R}^2$ sits isometrically in a spectral space, so that the trees in Proposition 3.3 may pass through any auxiliary point of the plane. Take $A=(0,0)$, $B=(3,0)$, $C=(0,4)$. Find the wire lengths $a,b,c$, the bounds on the shared-label rate $D$ given by Proposition 3.3, and the lower bound for $\omega$ that follows from these bounds and Proposition 4.2 alone.

> Solution: $a=d(A,B)=3$, $b=d(B,C)=5$, $c=d(C,A)=4$, and the perimeter is 12. The lower bound is the diameter 5. For the upper bound take the shortest tree joining the three points: the largest angle is the right angle, below 120°, so the shortest tree passes through the Fermat point, and its length $L$ satisfies the classical formula $L^2=\frac{a^2+b^2+c^2}{2}+2\sqrt{3}\cdot S$ with area $S=6$. This gives $L^2=25+12\sqrt{3}$, $L\approx6.766$; the tree along the two legs has length 7, which is longer. So $5\le D\le6.766$. By Proposition 4.2, $\omega\ge12/D\ge12/6.766\approx1.773$. Chapter 9 proves that in the plane $D$ equals the half-perimeter 6, and then the ratio is 2.

> Check: In the plane of the previous exercise take $A=(0,0)$, $B=(1,0)$, $C=(1,1)$, and let $T=E(2)$ be the binary wire tensor with two indices. Compare the price difference of the placements $x=(A,B)$ and $y=(A,C)$ with the bound of Proposition 3.4, and write out the restriction used in the proof of Proposition 3.4 to move the second index. Then find the price difference when the second index is moved to $A$.

> Solution: By item 2 of Definition 2.4, $H(T;x)=d(A,B)=1$ and $H(T;y)=d(A,C)=\sqrt{2}$, a difference of $\sqrt{2}-1\approx0.414$. The bound of Proposition 3.4 is $d(A,A)\log_22+d(B,C)\log_22=1$. The restriction in the proof: take the wire $E_{BC}(2)$; then $(T;x)\otimes E_{BC}(2)=\sum_{i,j=1}^{2}e_i\otimes(e_i\otimes e_j)\otimes e_j$ with the middle factor at $B$, and applying $e_i\otimes e_j\mapsto[i=j]$ at $B$ gives $E_{AC}(2)$, so $H(T;y)\le1+1=2$. After moving the second index to $A$ both indices sit at one site and the price is 0; the difference is $1=d(B,A)\log_22$, so the bound is attained.

> Check: Take three sites $J=\{a,b,c\}$ and let $F=r_3$ be the flattening rank that separates the factor at $c$ from the others ([asymptotic spectrum](#/read/asymptotic-spectrum), Proposition 5.1: it is a spectral point). Compute $d_F$ of Proposition 3.2 on the three pairs of sites. Is $d_F$ a metric?

> Solution: $E_{ab}(2)$ has a one-dimensional factor at $c$, so its third flattening is a nonzero $1\times4$ matrix of rank 1, and $d_F(a,b)=0$. The third flattening ranks of $E_{bc}(2)$ and $E_{ca}(2)$ are both 2, so $d_F(b,c)=d_F(c,a)=1$. The triangle inequality holds ($1\le0+1$), but $a\ne b$ while $d_F(a,b)=0$, so $d_F$ is only a pseudometric, and Proposition 3.2 cannot be strengthened to a metric.

> Check: The second conclusion of Proposition 4.2 requires $n\ge2$. What does the first inequality say for $n=1$?

> Solution: $M_1=e\otimes e\otimes e=D_{ABC}(1)$; with $r=1$ both sides are 0, and $0\le0$ holds for every $a,b,c,D$. For general $r$ the left side is 0 and the right side is nonnegative, so again there is no information. Deriving the second conclusion divides by $\log_2n$, which is 0 for $n=1$, so nothing about $\omega$ follows.
