# The two-error bound

This chapter proves that the lower bound on the wire length needed to share indices survives two simultaneous errors: an archimedean error that is small in relative Frobenius norm, and a 2-adic error whose entries are divisible by a high power of 2 and whose norm may be arbitrarily large. Section 1 defines the weighted wire length; Section 2 defines the two errors and the supremum of complex spectral functionals; Section 3 states the two-error bound; Section 4 proves the lower bound per copy; Section 5 compares it with the two-error bound for cut ranks and with the single-error cases. The chapter uses shared labels, wires and prices from [Placements and prices](#/read/placements-prices), the existence of prices from [The Euclidean price theorem](#/read/euclidean-price-theorem), the fact that the planar mean width is half the perimeter from [Metric and convex geometry](#/read/metric-geometry), and restrictions, direct sums and flattenings from [Tensors: rank, restriction, direct sum and Kronecker product](#/read/tensors). Binary logarithms $\log_2$ are used throughout; they differ from the natural logarithms of Chapters 13 and 14 by the constant factor $\ln 2$.

## Half-perimeters and weighted wire length

In this section the points lie in the plane, and $S$ is a fixed nonempty finite point set.

**Definition 1.1 (half-perimeter and shared indices).** For a nonempty subset $I \subseteq S$ let $Δ(I)$ be half the perimeter of its convex hull, using the length for a segment and 0 for a point; by [Metric and convex geometry](#/read/metric-geometry), $Δ(I)$ equals the mean width of $I$. $D_I(d) = \sum_{j=1}^{d} \otimes_{x \in I} e_j$ is the shared label of Definition 1.4 of the [tensors](#/read/tensors) chapter, the diagonal tensor sharing one $d$-valued index on $I$, with one-dimensional factors at the other points; when $|I|=2$ it is a wire (Definition 1.2 of [Placements and prices](#/read/placements-prices)).

**Definition 1.2 (weighted wire length).** Let $Y = \otimes_{\nu} D_{I_\nu}(d_\nu)$ be a product of independent shared indices. The **weighted wire length** of $Y$ is $w(Y) = \sum_{\nu} Δ(I_\nu) \log_2 d_\nu$.

**Remark 1.3.** If $I$ consists of two points at distance 1, $D_I(d)$ is the $d\times d$ identity matrix and $w(D_I(d))=\log_2 d$ is the logarithm of its rank. Dilating the placement by $t\ge0$ multiplies every half-perimeter by $t$, so $w(Y)$ becomes $t\,w(Y)$.

**Example 1.4.** In $x_1y_1+x_2y_2$ the index $j\in\{1,2\}$ carries one bit and is shared by the two points $x,y$ at distance 1; the weighted wire length is $1$. In $x_1w_1y_1+x_2w_2y_2$, with $w$ at the third vertex of a unit equilateral triangle, the same $j$ is shared by three factors, and the weighted wire length is the half-perimeter $3/2$ of the triangle. The gap grows by $1/2$ with each additional tensor copy.

## Two errors and complex spectral functionals

This section defines the two errors and the supremum of complex spectral functionals used to measure approximating tensors.

**Definition 2.1 (two-error decomposition).** Fix a product $Y$ of shared indices. A decomposition

$$Y = Z + G + L$$

is a two-error decomposition if the entries of $Z$ are integer multiples of $2^{-b}$ (an integer $b\ge0$) and the two errors are:

1. **a small archimedean error** $L$, measured by the relative Frobenius norm $‖L‖_F/‖Y‖_F$;
2. **a large 2-adic congruence error** $G$, whose entries are divisible by $2^{q}$, that is $G \in 2^{q}\mathbb{Z}$ (an integer $q\ge1$), and whose Euclidean norm may be arbitrarily large.

For tensor powers write $Y^{\otimes n} = Z_n + G_n + L_n$, with corresponding integers $b_n,q_n$.

**Example 2.2.** For an integer $m>0$, the real absolute value of $2^{-m}$ is $2^{-m}$ and its 2-adic absolute value is $2^m$; for $2^m$ the two are exchanged. Hence as $m\to \infty$, $2^{-m}$ tends to zero in the real sense while its 2-adic absolute value grows, and $2^m$ does the opposite. An error small at one place can be large at another.

**Remark 2.3.** In Diophantine approximation one often takes a field trace to turn local estimates into a bound on an integer. When the trace is taken for tensors, terms of small real norm and terms divisible by high prime powers can occur together, and some conjugates may have large entries even when they have a simple description as sums of products. With a lower bound only for exact decompositions, neither kind of term can be ignored.

**Definition 2.4 (supremum of complex spectral functionals).** Consider compatible complex price systems on the whole plane ([Placements and prices](#/read/placements-prices)), that is, compatible spectral functionals $H$ on complex tensors with $H(D_I(d))=Δ(I)\log_2 d$ for every nonempty $I\subseteq S$; for $Δ(S)>0$ the functional on $S$ has the form $Δ(S)\log_2\varphi_S$ with $\varphi_S$ a spectral point. Such systems exist by the planar case of [The Euclidean price theorem](#/read/euclidean-price-theorem). For a given placement, let $\mathcal{P}$ be the pointwise supremum of all such systems.

**Remark 2.5.** By multiplicativity before taking logarithms, every such system has the same value $w(Y)$ on a product $Y$ of shared indices, so $\mathcal{P}(Y)=w(Y)$. $\mathcal{P}$ assumes neither homogeneity nor agreement of the systems on the approximating tensor $Z$.

## Statement of the main theorem

This section states the main theorem.

**Theorem 3.1 (two-error bound, preprint theorem).** Let $Y$ be a product of shared indices on $S$ and $Y=Z+G+L$, where $Z$ has entries in $2^{-b}\mathbb{Z}$ and $G$ has entries in $2^{q}\mathbb{Z}$, for integers $b \ge 0$, $q \ge 1$. Put

$$\alpha=\log_2(1+3‖L‖_F/‖Y‖_F),\qquad \beta=\frac{b}{b+q}.$$

Let $D_Y$ be the number of entries of $Y$, zeros included, and $Δ(S)$ the half-perimeter of the convex hull of $S$. If $\alpha + \beta < 1$, then

$$(1 - \alpha - \beta)(\mathcal{P}(Y) - \mathcal{P}(Z)) \le (\alpha + \beta) \operatorname{diam}(S) \log_2 D_Y + Δ(S) \log_2 3$$

Source: [382-1, Theorem 1.1](#/papers/382-1).

**Remark 3.2.** $\alpha$ measures the norm error, and $\beta$ is the share of denominator bits among denominator bits plus congruence bits. The first term on the right becomes small with both errors; the second is a constant independent of the tensor power. Since $L=Y-Z-G$, the entries of $L$ also lie in $2^{-b}\mathbb{Z}$; the small error $L$ need not respect the congruence.

```figure
fig-two-error-decay
```

*Sketch of proof.* The paper starts from a single decomposition at fixed precision and repeats it in a lattice box. In the expansion, terms with many error factors gain precision in proportion to the volume of the box, while only a surface layer contributes boundary bits. A product containing both errors need not be small, so the divisible terms are summed first wherever a norm estimate is needed; only after removing the terms with too many small errors are the remaining factors expanded to test divisibility. The coefficient of each error measures the fraction of copies that may need correction, and an entropy term bounds the logarithm of the number of ways to place the corrections. This step uses the paper's existence theorem for Euclidean flats for modular comparison and its recovery of a lower bound from boundary data. ∎

## The lower bound per copy

This section derives the asymptotic lower bound per copy from Theorem 3.1 and shows that cut ranks do not detect it.

**Corollary 4.1 (lower bound per copy, preprint corollary).** In the setting of Definition 2.1, suppose $b_n / q_n \to 0$ and $‖L_n‖_F / ‖Y‖_F^n \to 0$. Then $\liminf_n \mathcal{P}(Z_n) / n \ge w(Y)$. If moreover $Z_n$ is a sum of $2^{o(n)}$ restrictions of products of wires, then some product has weighted wire length at least $n \cdot w(Y) - o(n)$.

Source: Corollary 1.2 of [382-1](#/papers/382-1).

*Proof.* Apply Theorem 3.1 to $Y^{\otimes n}$. From $b_n/q_n\to0$ we get $\beta_n=b_n/(b_n+q_n)\to0$, and from $‖L_n‖_F/‖Y‖_F^n\to0$ we get $\alpha_n\to0$, so $\alpha_n+\beta_n<1$ for large $n$. Also $D_{Y^{\otimes n}} = D_Y^n$, and $Y^{\otimes n}$ is again a product of shared indices with $\mathcal{P}(Y^{\otimes n}) = n \cdot w(Y)$. Dividing the inequality of Theorem 3.1 by $n$, the right side tends to 0 while $1-\alpha_n-\beta_n\to1$, so the upper limit of $w(Y)-\mathcal{P}(Z_n)/n$ is at most 0, which is the first assertion.

For the second, let $Z_n$ be a sum of $m=2^{o(n)}$ restrictions of products. Form the direct sum of these products and map each block to the common output space at each point; this restriction produces $Z_n$. For each functional, additivity on direct sums before taking logarithms bounds the value on $Z_n$ by the largest value of a summand plus $Δ(S)\log_2 m$. Each summand has value at most the weighted wire length of its product, uniformly in the functional. Hence some product has weighted wire length at least $\mathcal{P}(Z_n)-Δ(S)\log_2 m=\mathcal{P}(Z_n)-o(n)$. By the first assertion, $\mathcal{P}(Z_n)\ge n\cdot w(Y)-o(n)$. ∎

**Example 4.2.** Let $S$ be the vertices of a unit equilateral triangle and $Y=D_S(2)$ one bit shared by the three points. $Δ(S)=3/2$, so $w(Y)=3/2$. By Corollary 4.1, sharing $n$ bits among the three vertices requires at least $3n/2 - o(n)$ bits of wire capacity in some summand.

**Definition 4.3 (cuts and flattening ranks).** A partition of $S$ into two nonempty sets $S_1,S_2$ is called a cut. Grouping all indices on each side gives a matrix called the flattening; its rank is the cut rank. This generalizes the flattening rank of Definition 5.1 of the [tensors](#/read/tensors) chapter: for three points a cut separates one point from the other two.

**Example 4.4 (a difference cut ranks miss, example from a preprint).** On the unit equilateral triangle take $Y=D_S(d)$ and

$$U=\sum_{j=2}^d (e_1\otimes e_j\otimes e_j+e_j\otimes e_1\otimes e_j+e_j\otimes e_j\otimes e_1),\qquad d\ge2.$$

Both have rank $d$ across every nontrivial cut. But $U$ is a sum of three wires, each with a fixed vector at its third point; taking the direct sum and then adding locally gives $\mathcal{P}(U)\le \log_2(d-1)+\frac{3}{2}\log_2 3$, while $w(Y)=\frac{3}{2}\log_2 d$. The gap tends to infinity with $d$, although all three cut ranks agree. For $d\ge3$, $U$ is the little Coppersmith–Winograd tensor.

**Remark 4.5.** Corollary 4.1 allows the congruence error $G_n$ to have arbitrarily large norm, so large fluctuations of conjugate entries in a field trace do not destroy it.

## Comparison with the single-error cases

This section states a lower bound for cut ranks under both errors and specializes Theorem 3.1 to a single error.

**Theorem 5.1 (cut rank under two errors, preprint theorem).** Let $Y$ be a product of shared indices and

$$Y=Z+G+E,\qquad ‖E‖_F\le \epsilon‖Y‖_F,$$

where $Z$ has entries in $2^{-b}\mathbb{Z}$, $G$ has entries in $2^{q}\mathbb{Z}$, $b\ge0$ and $q\ge1$ are integers, and $0\le \epsilon<1$. Fix a cut and let $r$ be the flattening rank of $Y$. Then the flattening rank $R$ of $Z$ satisfies

$$R\ge(1-\epsilon^2)r\frac{q-\log_2(1+\epsilon/\sqrt{1-\epsilon^2})}{q+b}.$$

Source: [382-1, Theorem 2.1](#/papers/382-1).

*Sketch of proof.* First find an identity block on which the relative Frobenius error is small. Then take a nonzero minor of the perturbed block: divisibility bounds it from below and singular values bound it from above. ∎

**Remark 5.2 (single-error cases).** $G=0$ lies in $2^q\mathbb{Z}$ for every $q\ge1$; letting $q\to \infty$ gives $\beta \to0$, and Theorem 3.1 becomes the bound with a norm error only, $(1-\alpha)(\mathcal{P}(Y)-\mathcal{P}(Z))\le \alpha \operatorname{diam}(S)\log_2 D_Y+Δ(S)\log_2 3$, under the condition $\alpha<1$. If $L=0$, then $\alpha=0$, and one obtains the bound with a congruence error only, $(1-\beta)(\mathcal{P}(Y)-\mathcal{P}(Z))\le \beta \operatorname{diam}(S)\log_2 D_Y+Δ(S)\log_2 3$. The paper also has a theorem bounding the contribution of each error separately, valid in any finite Euclidean dimension; with no norm error it gives the lower bound $w(Y)$ for integral approximations modulo two before the asymptotic limit is taken.

**Remark 5.3.** Theorem 5.1 controls only the rank across each cut, and Example 4.4 shows that the cut ranks can all agree while the weighted wire lengths differ arbitrarily. Theorem 3.1 controls the supremum of all complex spectral functionals and so contains information the cut ranks do not see.

## Exercises

> Check: What is $w(Y)$ for one bit shared by the four vertices of a unit square? And for one bit shared by the two endpoints of one side?

> Solution: The convex hull of the four vertices is the square, of half-perimeter $2$, so $w(D_S(2))=2$. Between the two endpoints of a side the hull is a segment whose half-perimeter is its length $1$, so $w=1$.

> Check: What does Theorem 3.1 give with no denominators ($b=0$) and no norm error ($L=0$)?

> Solution: Then $\alpha=\beta=0$, the condition $\alpha+\beta<1$ holds, and the inequality becomes $\mathcal{P}(Y)-\mathcal{P}(Z)\le Δ(S)\log_2 3$. For an integral approximation modulo $2^q$, $\mathcal{P}(Z)$ falls short of $w(Y)$ by at most a constant independent of $q$ and of the size of $Y$.

> Check: Why does Corollary 4.1 require $b_n/q_n\to0$ rather than just $q_n\to \infty$?

> Solution: $\beta_n=b_n/(b_n+q_n)$ tends to zero only when $b_n/q_n\to0$. If denominator bits and congruence bits grow at the same rate, $\beta_n$ stays positive, the term $\beta_n\operatorname{diam}(S)\log_2 D_Y^n$ on the right is of order $n$, and after division by $n$ it does not tend to zero.

> Check: In Example 4.4, why does $U$ have rank $d$ across every cut?

> Solution: Flatten with the first point on one side. The row for $e_1$ in the first leg is $\sum_{j\ge2}e_j\otimes e_j$, and the row for $e_j$ ($j\ge2$) is $e_1\otimes e_j+e_j\otimes e_1$. These $d$ rows are nonzero with pairwise disjoint supports, so the rank is $d$. The other two cuts follow by symmetry.

> Check: Let $S$ be the vertices of a unit equilateral triangle and $Y=D_S(2)$. Consider a two-error decomposition of $Y'=Y^{\otimes 100}$ with $‖L‖_F/‖Y'‖_F=0.01$, $b=1$ and $q=99$. Find $\alpha$ and $\beta$, and use Theorem 3.1 to bound $\mathcal{P}(Z)$ from below.

> Solution: $\alpha=\log_2(1.03)\approx0.0426$ and $\beta=1/100=0.01$, so $\alpha+\beta\approx0.0526<1$. $Y$ is a $2\times2\times2$ tensor, so $D_{Y'}=8^{100}$ and $\log_2 D_{Y'}=300$; $\operatorname{diam}(S)=1$ and $Δ(S)=3/2$. The right side is $0.0526\cdot300+\frac{3}{2}\log_2 3\approx15.79+2.38=18.17$; dividing by $1-\alpha-\beta\approx0.947$ gives $\mathcal{P}(Y')-\mathcal{P}(Z)\le19.18$. Since $\mathcal{P}(Y')=w(Y')=100\cdot\frac{3}{2}=150$, we get $\mathcal{P}(Z)\ge130.8$.

> Check: In Theorem 5.1 fix a cut where $Y$ has flattening rank $r=8$, and take $\epsilon=0.6$, $b=0$, $q=10$. How large must the flattening rank of $Z$ be?

> Solution: $1-\epsilon^2=0.64$, $\epsilon/\sqrt{1-\epsilon^2}=0.6/0.8=0.75$ and $\log_2 1.75\approx0.807$. Substituting gives $R\ge0.64\cdot8\cdot(10-0.807)/10\approx4.71$. Ranks are integers, so $R\ge5$.

> Check: Run the second part of the proof of Corollary 4.1 on the tensor $U$ of Example 4.4 to obtain $\mathcal{P}(U)\le \log_2(d-1)+\frac{3}{2}\log_2 3$, and find the smallest $d$ for which this bound is below $w(Y)=\frac{3}{2}\log_2 d$.

> Solution: Each of the three terms of $U$ is a wire times a fixed vector. For example, the first term $\sum_{j\ge2}e_1\otimes e_j\otimes e_j$ shares a $(d-1)$-valued index between the second and third points, which are at distance 1, and has the fixed vector $e_1$ at the first point; its value is at most its weighted wire length $\log_2(d-1)$, and likewise for the other two terms. Take the direct sum of the three terms on $S$ and then, at each point, add the blocks into a common coordinate space; this is a restriction. By additivity on direct sums before taking logarithms, the value of the direct sum is at most the largest value of a term plus $Δ(S)\log_2 3=\frac{3}{2}\log_2 3$, and a restriction does not increase the value, which gives the bound. Comparing $\log_2(d-1)+\frac{3}{2}\log_2 3$ with $\frac{3}{2}\log_2 d$: for $d=24$ the numbers are $6.901$ against $6.877$, so the bound is larger; for $d=25$ they are $6.962$ against $6.966$, so the bound is smaller. The difference $\frac{3}{2}\log_2 d-\log_2(d-1)$ increases with $d$ for $d\ge3$, so the smallest $d$ is $25$.

> Check: Theorem 3.1 requires $\alpha+\beta<1$. Consider the decomposition $Y=0+0+Y$ ($Z=0$, $G=0$, $L=Y$, $b=0$), compute $\alpha$, and explain why this condition cannot be dropped.

> Solution: $‖L‖_F/‖Y‖_F=1$, so $\alpha=\log_2 4=2$ and $\beta=0$, and the condition fails. This decomposition exists for every $Y$, and $\mathcal{P}(Z)=\mathcal{P}(0)=-\infty$, so no finite lower bound depending on $w(Y)$ is possible for it; the condition cannot be dropped altogether. When $\alpha+\beta\ge1$ the coefficient $1-\alpha-\beta$ on the left is $\le0$, and the inequality (here with $-\infty$ on the left and a finite number on the right, so still true) no longer bounds $\mathcal{P}(Z)$ from below. This example has $\alpha=2$; it does not show that the threshold 1 is optimal. For $b=0$ the condition $\alpha<1$ is equivalent to $‖L‖_F<‖Y‖_F/3$.
