# Tensor functionals and local loss

This chapter defines the basic objects of arithmetic tensor geometry: the soft sum $\operatorname{soft}_w$ with temperature $w$, tensor functionals, geometric and local tensor functionals, and local losses. It proves only direct consequences of the definitions: bounds for the soft sum, the value of shared labels and the entrywise bounds, the change of scale, and the geometric and local values of an integer matrix. The comparison theorem is the subject of [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). The chapter uses restrictions and direct sums from [Tensors: rank, restriction, direct sum and Kronecker product](#/read/tensors), the fact that the mean width of a planar convex body is half its perimeter from [Metric and convex geometry](#/read/metric-geometry), places, the normalization of absolute values, the Smith normal form and the local loss $L_p(\lambda)$ of an integer matrix (Definition 5.3) from [Valuations and adeles](#/read/valuations), and placed tensors, wires and shared labels from [Placements and prices](#/read/placements-prices). Natural logarithms $\ln$ are used throughout.

## The soft sum with temperature

This section defines an aggregation function depending on a parameter $w\ge0$, called the temperature. For $w=0$ it is the maximum.

**Definition 1.1 (soft sum).** For $w > 0$ and $a_1,\dots,a_m\in \mathbb{R}\cup\{-\infty\}$ put

$$\operatorname{soft}_w(a_1, \dots, a_m) = w \cdot \ln \sum_{j=1}^{m} \exp(a_j / w)$$

with $\exp(-\infty)=0$ and $\ln 0=-\infty$. For $w = 0$ define $\operatorname{soft}_0(a_1,\dots,a_m)=\max_j a_j$.

**Proposition 1.2.** Let $w\ge0$. (a) $\max_j a_j\le \operatorname{soft}_w(a_1,\dots,a_m)\le \max_j a_j+w\ln m$. (b) If all arguments equal $a$, then $\operatorname{soft}_w(a,\dots,a)=a+w\ln m$.

*Proof.* For $w=0$ both statements follow from the definition. Let $w>0$ and $M=\max_j a_j$. The sum $\sum_j\exp(a_j/w)$ is at least $\exp(M/w)$ and at most $m\exp(M/w)$. Applying $w\ln$ gives (a). With equal arguments the sum is exactly $m\exp(a/w)$, which gives (b). ∎

**Proposition 1.3 (dilation).** For $\lambda>0$ and $w\ge0$, $\lambda \operatorname{soft}_{w/\lambda}(a_1,\dots,a_m)=\operatorname{soft}_w(\lambda a_1,\dots,\lambda a_m)$.

*Proof.* For $w=0$ both sides equal $\lambda \max_j a_j$. For $w>0$ the left side is $\lambda \cdot(w/\lambda)\ln \sum_j\exp(\lambda a_j/w)=w\ln \sum_j\exp(\lambda a_j/w)$, which is the right side. ∎

**Remark 1.4.** The soft sum is the logarithmic form of additivity of a spectral point on direct sums. If $F$ is additive on direct sums and $Π=w\ln F$, then $Π(T_1\oplus \cdots \oplus T_m)=w\ln \sum_j F(T_j)=w\ln \sum_j\exp(Π(T_j)/w)$, which is $\operatorname{soft}_w$. The prices of [Placements and prices](#/read/placements-prices) arise from spectral points in exactly this way.

```figure
fig-softw-curve
```

## Tensor functionals

This section defines tensor functionals over a valued field. The points lie in the plane $\mathbb{R}^2$. For a finite planar set $S$, $W(S)$ is half the perimeter of its convex hull, counting a segment twice; by [Metric and convex geometry](#/read/metric-geometry) it equals the mean width of $S$.

**Definition 2.1 (integral map).** Let the field $k$ carry a real additive nonarchimedean valuation $\mathrm{val}$, possibly trivial, with $\mathrm{val}(0)=+\infty$. Elements of nonnegative valuation are called integral. A linear map all of whose coefficients are integral is an integral map. A restriction acting at a single point is called a map at that point.

Placed tensors, restrictions and the direct sum on $S$ are as in [Placements and prices](#/read/placements-prices): distinct summands of a direct sum occupy disjoint blocks at **every** point of $S$.

**Definition 2.2 (tensor functional).** A **tensor functional** $Π$ over $k$ assigns a real number to each nonzero placed tensor and $-\infty$ to each zero tensor, subject to three rules.

1. **Additivity on products**: $Π(T_1 \otimes T_2) = Π(T_1) + Π(T_2)$, and $Π(c) = -\mathrm{val}(c)$ for a scalar $c$.
2. **Monotonicity under integral maps**: an integral map at a single point does not increase the value.
3. **Direct sums at geometric temperature**: a direct sum on the point set $S$ has value $\operatorname{soft}_w$ of the summand values, with temperature $w = W(S)$.

**Proposition 2.3 (value of a shared label).** For a nonempty finite planar set $S$ and a positive integer $q$, the shared label $D_S(q)=\sum_{j=1}^{q}\otimes_{x\in S}e_j$ satisfies $Π(D_S(q))=W(S)\ln q$.

*Proof.* $D_S(q)$ is the direct sum on $S$ of $q$ copies of the scalar $1$. By rule 1, $Π(1)=-\mathrm{val}(1)=0$. By rule 3 and Proposition 1.2(b), $Π(D_S(q))=\operatorname{soft}_{W(S)}(0,\dots,0)=W(S)\ln q$. ∎

**Example 2.4 (wires).** Let $S=\{x,y\}$ be two points at distance $‖x-y‖$. By Proposition 2.3 the $q$-dimensional wire $D_S(q)$ has value $‖x-y‖\ln q$. When the two ends coincide, both legs of $\sum_j e_j\otimes e_j$ lie at one point and the value is $0$: integral maps at that point create it from $1$ and recover $1$ by extracting a diagonal entry.

**Proposition 2.5 (entrywise bounds).** Let $T$ be a nonzero placed tensor on $S$ with $N$ entries, and let $T=\sum_{j=1}^{N}T_j$ be its coordinate expansion, where $T_j$ keeps only the $j$-th entry. Then

$$\max_j Π(T_j)\le Π(T)\le \operatorname{soft}_{W(S)}(Π(T_1),\dots,Π(T_N))\le \max_jΠ(T_j)+W(S)\ln N$$

*Sketch of proof.* Ordinary addition is realized by integral maps: form the direct sum of $T_1,\dots,T_N$ on $S$, then at each point add the blocks into the common coordinate space. Rules 2 and 3 give the middle inequality, and the last one is Proposition 1.2(a). Conversely, projecting at each point onto the coordinates of the $j$-th entry is an integral map taking $T$ to $T_j$, which gives the left inequality. ∎

**Remark 2.6.** By Example 2.4, multiplying by a wire and contracting at one end moves a leg of dimension $q$ from $x$ to $y$ at a cost of at most $‖y-x‖\ln q$; moving it back gives the same bound in the other direction. Hence the value of every nonzero placed tensor is Lipschitz continuous in the placement.

## Geometric and local tensor functionals

This section fixes an algebraic closure $\overline{\mathbb{Q}}$, distinguishes two kinds of tensor functionals on it, and defines the archimedean size. Places and the normalization of absolute values are as in [Valuations and adeles](#/read/valuations).

**Definition 3.1 (geometric tensor functional).** A **geometric tensor functional** over $\overline{\mathbb{Q}}$ is a tensor functional for the trivial valuation that is homogeneous of degree one under a simultaneous positive dilation of all points: $H(T;tx)=tH(T;x)$ for $t>0$. Here $T;x$ denotes the tensor $T$ together with the list $x$ of positions of its legs.

**Definition 3.2 (local tensor functional).** For a prime $p$, a place $v\mid p$ of $\overline{\mathbb{Q}}$ and a scale $\lambda>0$, a **local tensor functional** at $v$ of scale $\lambda$ is a tensor functional for the valuation $-\lambda \ln |\cdot|_v$, where $|p|_v=p^{-1}$. Thus a scalar $c$ has value $\lambda \ln|c|_v$.

**Proposition 3.3 (change of scale).** Let $P_1$ be a local tensor functional at $v$ of scale 1. For $\lambda>0$ put

$$P_\lambda(T; x) = \lambda P_1(T; x / \lambda)$$

Then $P_\lambda$ is a local tensor functional at $v$ of scale $\lambda$.

*Proof.* Products and restrictions commute with a change of placement, so additivity in rule 1 and rule 2 are preserved; the value of a scalar becomes $\lambda \ln|c|_v=-(-\lambda \ln|c|_v)$, matching the valuation $-\lambda \ln|\cdot|_v$. For this valuation the integral elements are those with $|c|_v\le1$, independently of the scale, so the integral maps in rule 2 do not change. For rule 3, $W(S/\lambda)=W(S)/\lambda$, and by Proposition 1.3, $\lambda \operatorname{soft}_{W(S)/\lambda}(a_j)=\operatorname{soft}_{W(S)}(\lambda a_j)$. ∎

**Definition 3.4 (archimedean size).** For a nonzero tensor $T$ over a number field $K$ put

$$h_\infty(T)=\frac{1}{[K:\mathbb{Q}]}\sum_{\sigma}\ln‖\sigma T‖_F,$$

where the sum runs over all complex embeddings $\sigma$ of $K$ and $‖\cdot‖_F$ is the square root of the sum of the squares of all entries (the Frobenius norm). Each embedding has the same number of extensions, so enlarging $K$ does not change this value.

## Local losses

This section defines local losses and computes them for integer matrices.

**Definition 4.1 (local loss).** Fix a geometric tensor functional $H$ and a local tensor functional $P_\lambda$ at $v$ of scale $\lambda$. For a nonzero placed tensor $T$ with algebraic integer entries, $H(T)-P_\lambda(T)$ is called the **local loss** of $T$ at $(v,P_\lambda)$.

**Proposition 4.2 (two values of an integer matrix).** Let $T$ be an integer matrix of rank $q>0$ with nonzero Smith factors $d_1,\dots,d_q$, its two indices placed at two points at distance 1. Then for every geometric tensor functional $H$ and every local tensor functional $P_\lambda$ at $v\mid p$ of scale $\lambda$,

$$H(T)=\ln q,\qquad P_\lambda(T)=\ln \sum_{j=1}^{q}|d_j|_p^{\lambda}.$$

*Proof.* Write $T=UDV$ with $U,V$ unimodular integer matrices and $D$ the Smith form (see [Valuations and adeles](#/read/valuations)). $U,V$ and their inverses are integral maps at every prime, acting at one point each, so by rule 2 the tensors $T$ and $D$ have the same value. Deleting the zero rows and columns of $D$ is an integral map that can be undone integrally, so it does not change the value. What remains is the direct sum of the $q$ scalars $d_j$ on two points at distance 1, so the temperature is 1. For $H$ the trivial valuation gives $H(d_j)=0$, and Proposition 1.2(b) gives $H(T)=\ln q$. For $P_\lambda$ we have $P_\lambda(d_j)=\lambda \ln|d_j|_v=\lambda \ln|d_j|_p$, so $P_\lambda(T)=\ln \sum_j\exp(\lambda \ln|d_j|_p)=\ln \sum_j|d_j|_p^{\lambda}$. ∎

**Remark 4.3 (relation to the local loss of an integer matrix).** Definition 5.3 of [Valuations and adeles](#/read/valuations) defines, for an integer matrix,

$$L_p(\lambda)=\ln q-\ln \sum_{j=1}^q p^{-\lambda v_p(d_j)},$$

where $v_p$ is the $p$-adic valuation. By Proposition 4.2 and $|d_j|_p^{\lambda}=p^{-\lambda v_p(d_j)}$, for the placement of this section $L_p(\lambda)$ is the local loss $H(T)-P_\lambda(T)$ of Definition 4.1 at any $v\mid p$, independently of the choice of $H$ and $P_\lambda$.

**Example 4.4.** This is the matrix of Example 5.4 of [Valuations and adeles](#/read/valuations), now read as a local loss of tensor functionals. Let $m>0$ and $T_m=\mathrm{diag}(1,2^m)$. Over the rationals the two columns are independent; modulo 2 the second column vanishes and the rank drops from 2 to 1, for every $m$. The local loss distinguishes the values of $m$: only the loss at $p=2$ is nonzero, and

$$L_2(\lambda)=\ln 2-\ln(1+2^{-m\lambda}).$$

At $\lambda=1$, $m=1$ gives $\ln(4/3)$ and $m=3$ gives $\ln(16/9)$. As $\lambda \to \infty$, $L_2(\lambda)\to \ln 2$, and the right derivative at zero is $m\ln 2/2$.

```figure
fig-prime-depth
```

**Remark 4.5.** By Proposition 5.1 of [Valuations and adeles](#/read/valuations), the rank of $T$ modulo $p$ is the number of $d_j$ not divisible by $p$. Hence as $\lambda \to \infty$ the sum $\sum_j p^{-\lambda v_p(d_j)}$ tends to the rank of $T$ modulo $p$; if that rank is positive, the local loss tends to $\ln q$ minus the logarithm of the rank modulo $p$. At finite scale each Smith factor contributes $p^{-\lambda v_p(d_j)}$ and so also records the depth of divisibility. The bound on the sum of the local losses over all primes is in Chapter 14. Factors and scale can be changed in the [lab](#/lab?preset=adelic).

## Exercises

> Check: For $T=\mathrm{diag}(2,2)$ with its two indices at two points at distance 1, find the geometric value $H(T)$, the local value $P_\lambda(T)$ at $v\mid 2$ and the local loss.

> Solution: The Smith factors are $2,2$ and $q=2$. By Proposition 4.2, $H(T)=\ln 2$ and $P_\lambda(T)=\ln(2\cdot2^{-\lambda})=\ln 2-\lambda \ln 2$, so the local loss is $\lambda \ln 2$, growing linearly with the scale. The losses at the other primes vanish, so the sum over primes is $\lambda \ln 2=\frac{\lambda}{2}\ln(2\cdot 2)$, and Proposition 5.5 of [Valuations and adeles](#/read/valuations) holds with equality.

> Check: Put both ends of a $q$-dimensional wire at one point and compute, by rule 3, the direct sum of $q$ copies of the scalar $1$ at a single point. Does the result agree with Example 2.4?

> Solution: Yes. A single point has half-perimeter $0$, so the temperature in rule 3 is $0$ and the direct sum takes the maximum of the summands, $\operatorname{soft}_0(0,\dots,0)=0$. This is the value $0$ obtained in Example 2.4 from integral maps.

> Check: In Example 4.4, what is the limit of $L_2(\lambda)$ as $\lambda \to0$, and how does the right derivative depend on $m$?

> Solution: $1+2^{-m\lambda}\to2$, so $L_2(\lambda)\to0$. Differentiating gives $m\ln 2\cdot 2^{-m\lambda}/(1+2^{-m\lambda})$, which is $m\ln 2/2$ at $\lambda=0$. The right derivative is proportional to $m$, so the small-scale end records the average depth of divisibility.

> Check: Place the two indices of the $2\times2$ all-ones matrix at two points at distance 1. What is its geometric value, and how does it compare with the upper bound of Proposition 2.5?

> Solution: Its rank is 1 and its only nonzero Smith factor is 1, so by Proposition 4.2 the geometric value is $\ln 1=0$. All four entries have geometric value $0$, so Proposition 2.5 gives $0\le H(T)\le \ln 4$, with equality in the lower bound.

> Check: The integer matrix $T$ has rows $(2,4)$ and $(4,2)$, with its two indices at two points at distance 1. Find the Smith factors of $T$, its ranks modulo $2,3,5$, and the sum over primes of the local losses at $\lambda=1$; then find the limits of the losses at $p=2$ and $p=3$ as $\lambda \to \infty$.

> Solution: The gcd of all entries is $2$ and the determinant is $4-16=-12$, so the Smith factors are $d_1=2$, $d_2=6$, and $q=2$. Modulo 2 all entries vanish and the rank is $0$; modulo 3 only $d_2$ is divisible by 3 and the rank is $1$; modulo 5 the rank is $2$. By Remark 4.3, $L_2(\lambda)=\ln 2-\ln(2\cdot 2^{-\lambda})=\lambda \ln 2$ and $L_3(\lambda)=\ln 2-\ln(1+3^{-\lambda})$, and the losses at the other primes vanish. At $\lambda=1$ the sum is $\ln 2+\ln(3/2)=\ln 3\approx1.099$, below the bound $\frac{1}{2}\ln 12\approx1.242$ of Proposition 5.5 of [Valuations and adeles](#/read/valuations). As $\lambda \to \infty$, $L_3(\lambda)\to \ln 2=\ln q-\ln 1$, in agreement with Remark 4.5 (the rank modulo 3 is 1); $L_2(\lambda)=\lambda \ln 2$ tends to infinity, which is why Remark 4.5 requires a positive rank modulo $p$.

> Check: Use Propositions 1.2 and 1.3 to check $\operatorname{soft}_1(0,\ln 3)$: compute its value, check the bounds in (a), and verify $2\operatorname{soft}_{1/2}(0,\ln 3)=\operatorname{soft}_1(0,2\ln 3)$.

> Solution: $\operatorname{soft}_1(0,\ln 3)=\ln(e^0+e^{\ln 3})=\ln 4\approx1.386$. The largest entry is $\ln 3\approx1.099$ and $m=2$, so the upper bound is $\ln 3+\ln 2=\ln 6\approx1.792$, and indeed $\ln 3\le \ln 4\le \ln 6$. With $\lambda=2$ and $w=1$, the left side is $2\cdot \frac{1}{2}\ln(1+e^{2\ln 3})=\ln 10$ and the right side is $\ln(1+e^{2\ln 3})=\ln 10$; the two agree.

> Check: Run the proof of Proposition 4.2 on the integer matrix $T$ with rows $(1,1)$ and $(1,-1)$: write down unimodular matrices $U,V$ with $T=UDV$, $D$ in Smith form, and find $H(T)$ and $P_\lambda(T)$ at $v\mid 2$.

> Solution: Subtracting the first row from the second gives rows $(1,1)$, $(0,-2)$; subtracting the first column from the second and multiplying the second column by $-1$ gives $D=\mathrm{diag}(1,2)$. Hence $T=UDV$, where $U$ has rows $(1,0)$, $(1,1)$ and $V$ has rows $(1,1)$, $(0,-1)$. Both have determinant $\pm1$, so they and their inverses are integer matrices and integral maps at every prime, and by rule 2 the values of $T$ and $D$ agree. $D$ is the direct sum of the scalars $1$ and $2$ on two points at distance 1, with $q=2$. The geometric value is $H(T)=\operatorname{soft}_1(0,0)=\ln 2$. At $v\mid 2$, $P_\lambda(1)=0$ and $P_\lambda(2)=\lambda \ln|2|_2=-\lambda \ln 2$, so $P_\lambda(T)=\ln(1+2^{-\lambda})$ and the local loss is $\ln 2-\ln(1+2^{-\lambda})$, the case $m=1$ of Example 4.4.

> Check: The proof of Proposition 4.2 requires the inverses of $U,V$ to be integral as well. Compare the local values of the identity $I_2$ and of $\mathrm{diag}(1,2)$ at $v\mid 2$, and explain why invertibility of $U,V$ over the rationals is not enough.

> Solution: By Proposition 4.2, $P_\lambda(I_2)=\ln 2$ and $P_\lambda(\mathrm{diag}(1,2))=\ln(1+2^{-\lambda})<\ln 2$. Applying the integral map $\mathrm{diag}(1,2)$ at one point turns $I_2$ into $\mathrm{diag}(1,2)$, and rule 2 only gives $P_\lambda(\mathrm{diag}(1,2))\le P_\lambda(I_2)$. The inverse $\mathrm{diag}(1,1/2)$ exists over $\mathbb{Q}$, but $|1/2|_2=2>1$, so it is not an integral map at $v\mid 2$ and gives no inequality in the other direction; the two values do differ. At an odd prime $p$, $|1/2|_p=1$, the inverse is integral, and both values at $v\mid p$ equal $\ln 2$.
