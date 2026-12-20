# Other exponents and circuit lower bounds

This chapter states further complexity results obtained in the same framework of prices: the rectangular matrix multiplication exponent and the dual exponent; state sums on paths, trees and grids separating Valiant's hierarchy; circuit lower bounds for the Hamiltonian cycle polynomial and the permanent; the logarithmic exponents of Fourier transforms of finite abelian groups and of integer multiplication on tapes; an exponential bound for sunflowers; and the use of planar stability in approximating quantum states. The models of computation and the hypotheses differ from result to result and are stated each time. The chapter depends on Theorem 3.1, Corollary 3.2 and Lemma 3.3 of [The matrix multiplication exponent equals 9/4](#/read/omega-nine-fourths), on the matrix multiplication tensor $M_{a,b,c}$ (Definition 4.1) and the fact that flattening ranks are spectral points (Proposition 5.1) from [The asymptotic spectrum](#/read/asymptotic-spectrum), and on border rank (Definition 2.5) and flattening rank (Definition 5.1) from [Tensors: rank, restriction, direct sum and Kronecker product](#/read/tensors). Logarithms are binary unless stated otherwise.

## The rectangular matrix multiplication exponent

**Definition 1.1 (rectangular exponent and dual exponent).** For a field $F$ and positive $a,b,c$, $\omega(F;a,b,c)$ denotes the growth exponent of the cost of multiplying an $n^a\times n^b$ matrix by an $n^b\times n^c$ matrix; the square case is $\omega(F;1,1,1)=\omega_F$. The dual exponent $\alpha_F$ is the supremum of the $\beta\ge0$ for which multiplying an $n\times\lfloor n^\beta\rfloor$ matrix by a $\lfloor n^\beta\rfloor\times n$ matrix has exponent two in $n$.

**Theorem 1.2 (rank of rectangular tensors and the dual exponent, preprint theorem).** For all positive integers $a,b,c$, the geometric border rank of $T_{a,b,c}$ and its asymptotic rank over $F$ are at least

$$\max\{ab,bc,ca,(abc)^{3/4}\}.$$

Over every field, $1/2\le\alpha_F\le2/3$.

Source: Corollary 1.3 of [379-6](#/papers/379-6).

*Proof.* The three one-factor flattenings have ranks $ab$, $bc$, $ca$; matrix-rank conditions are closed, so these bound the geometric border rank from below, and flattening ranks are spectral points (Proposition 5.1 of [The asymptotic spectrum](#/read/asymptotic-spectrum)), so they also bound the asymptotic rank. Grouping corresponding factors,

$$T_{a,b,c}\otimes T_{b,c,a}\otimes T_{c,a,b}\simeq T_{abc},$$

turns each index into a tuple with $abc$ possibilities. Both ranks are invariant under cyclic relabeling of the factors and submultiplicative under Kronecker products, so the cube of each of their values on $T_{a,b,c}$ is at least its value on $T_{abc}$, which is at least $(abc)^{9/4}$ by Corollary 3.2 of [The matrix multiplication exponent equals 9/4](#/read/omega-nine-fourths); the case $abc=1$ is immediate. For the upper bound on $\alpha_F$, take $a=c=n$ and $b=\lfloor n^\beta\rfloor$; the geometric border bound is $\Omega(n^{3(2+\beta)/4})$, and the bilinearization of Lemma 3.3 of that chapter applies entrywise to rectangular products, so a quadratic exponent requires $3(2+\beta)/4\le2$, that is, $\beta\le2/3$. The lower endpoint comes from the known algorithm with inner dimension $\lfloor\sqrt{n}\rfloor$ ([arXiv:2610.30054](https://arxiv.org/abs/2610.30054)). ∎

**Theorem 1.3 (rectangular exponent formula, formalized statement).** Write the positive weights $a,b,c$ in decreasing order as $x\ge y\ge z>0$. Then

$$\omega(F;a,b,c)=x+y+\frac{\max(0,(x+y)z-xy)^2}{4xyz}.$$

Source: the rectangular formula listed in the [379 formalization scope document](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/379.md). The same document lists the value $\alpha(F)=1/2$ of the dual exponent.

**Example 1.4.** Let the two outer dimensions be $n$ and the inner dimension $n^t$ with $0<t\le1$. After ordering, $x=y=1$ and $z=t$, and the formula becomes $\omega=2+\max(0,2t-1)^2/(4t)$. For $t\le1/2$ the square term vanishes and the exponent is 2; at $t=3/4$ it adds $(1/2)^2/3=1/12$, giving $25/12$; at $t=1$ it adds $1/4$, giving $9/4$.

*Proof.* Substitute $x=y=1$, $z=t$: $(x+y)z-xy=2t-1$ and $4xyz=4t$. For $t\le1/2$, $2t-1\le0$. At $t=3/4$, $(2t-1)^2/(4t)=(1/4)/3$. At $t=1$ it is $1/4$. ∎

```figure
fig-rect-exponent
```

**Remark 1.5.** By Example 1.4, Theorem 1.3 gives $\omega(F;1,1,t)=2$ exactly when $t\le1/2$, in agreement with the value $\alpha(F)=1/2$ in the formalization scope document and at the lower endpoint of the interval $[1/2,2/3]$ of Theorem 1.2. [Move the short side](#/lab?preset=rect-softw) to see the curve rise smoothly out of its flat part. The exponent describes asymptotic growth. It gives no hardware timing.

## Arithmetic circuit lower bounds

**Definition 2.1 (state sum on a graph).** Let $G=(V,E)$ be a finite loopless multigraph and $E(v)$ the list of edges at a vertex $v$. For each assignment $\alpha\in[q]^{E(v)}$, where $[q]=\{1,\dots,q\}$, let $X_{v,\alpha}$ be the corresponding table-entry variable. With $q$ states per edge, the state sum is the polynomial

$$Z_{G,q}(X)=\sum_{a\in[q]^E}\prod_{v\in V}X_{v,a|E(v)}.$$

That is, label each edge, let each vertex look up a table entry using the labels of its incident edges, take the product of the entries as the contribution of a labeling, and sum the contributions over all labelings.

**Remark 2.2.** A path allows sequential updates of local summaries, and a tree lets us reuse subtree results. A grid cut crosses many edges at once. Width gives intuition only; excluding arbitrary cancellations and reuse still requires a genuine circuit lower bound.

**Definition 2.3 (degree-component border size).** For a form $f$ of degree $D$, its degree-component border size $L^{[D]}_F(f)$ is the least $s$ such that $f$ belongs to the Zariski closure, over $F$, of the degree-$D$ components of outputs of circuits with at most $s$ gates. Each gate performs one binary addition, subtraction or multiplication; variables and scalar inputs are free, and intermediate polynomials may have arbitrary degree. Since this model permits limits as well as output components in other degrees, lower bounds in it apply to exact circuits and to ordinary border complexity.

**Theorem 2.4 (three separations, preprint theorem).** Over every field $F$,

$$\mathrm{VF}_F⊊\mathrm{VBP}_F⊊\mathrm{VP}_F⊊\mathrm{VNP}_F.$$

With $n$ states per edge, the graph families in the table witness the three strict inclusions; the lower bounds hold in degree-component border complexity, with absolute constants for all sufficiently large $n$.

| Graph | Upper class | Lower bound |
|---|---|---|
| $n\times n$ square grid | $\mathrm{VNP}_F$ | Circuit size $n^{\Omega((\log n)^{1/12})}$ |
| Complete binary tree with $\lfloor\log_2(2n)\rfloor$ levels | $\mathrm{VP}_F$ | Algebraic branching program size $n^{\Omega(\sqrt{\log\log n})}$ |
| Path on $n$ vertices | $\mathrm{VBP}_F$ | Formula size $n^{\Omega(\log\log n)}$ |

The determinant of an $n\times n$ matrix of independent variables also has degree-component border formula size at least $n^{\Omega(\log\log n)}$. Source: Theorem 1.1 of [379-2](#/papers/379-2).

**Theorem 2.5 (Hamiltonian cycle and permanent, preprint theorem).** There is an absolute constant $c>0$ such that, for each characteristic $\chi$ (including zero), there is an $N_0(\chi)$ with the following property: over every field $F$ of characteristic $\chi$ and at every order $N\ge N_0(\chi)$, the degree-component border size of the directed Hamiltonian cycle polynomial $\mathrm{HC}_N$ satisfies

$$L^{[N]}_F(\mathrm{HC}_N)\ge \exp\Big(c\frac{(\log N)^2}{(\log\log N)^2}\Big).$$

The same bound holds for the permanent $\mathrm{Per}_N$ if $\chi\ne2$. Here $\mathrm{HC}_N$ and $\mathrm{Per}_N$ are forms of degree $N$ in the entries of an $N\times N$ matrix: a permutation $\pi$ contributes the monomial $\prod_iX_{i,\pi(i)}$, always to the permanent and to $\mathrm{HC}_N$ exactly when $\pi$ is a single cycle. Source: Theorem 1.1 of [379-3](#/papers/379-3).

## Logarithmic exponents of Fourier transforms and integer multiplication

**Theorem 3.1 (the Fourier exponent, preprint theorem).** Let $G_1,\dots,G_J$ be finite abelian groups of common order $N\ge2$, where $J\ge1$. Suppose $N$ is invertible in the field $K$ and $K$ contains a primitive root of unity of order $\exp(G_j)$ for each $j$. Let $T$ be the direct sum of their Fourier transforms, choosing the forward or inverse transform independently in each block, and write $C_K(T)$ for the least number of binary linear gates (each forming a weighted sum of two wires) computing $T$. There are an absolute constant $c>0$ and a constant $C_\epsilon$ depending only on $\epsilon>0$ such that

$$cJN\sqrt{\log N}\le C_K(T)\le C_\epsilon JN(1+\log N)^{1/2+\epsilon}.$$

Source: Theorem 1.1 of [379-4](#/papers/379-4). Both bounds scale linearly in the number $J$ of copies, even when gates combine values from different transforms.

**Theorem 3.2 (integer multiplication on tapes, preprint theorem).** (a) There is a deterministic multitape Turing machine that, for every $n$, computes the full product of two $n$-bit integers in worst-case time at most $n(1+\log n)^{1/2+o(1)}$, visiting $O(n)$ tape cells. (b) Assume variable-count Weak ETH: for no fixed $0<\delta<1$ can a deterministic algorithm decide 3-SAT on $v$ variables in time $2^{O(v^{1-\delta})}$ times a polynomial in the input length. Then for every deterministic multitape machine that multiplies exactly there are constants $c>0$ and $n_0$ such that, for each $n\ge n_0$, some pair of $n$-bit operands requires at least $cn\sqrt{\log n}$ steps.

Source: Theorems 1.1 and 1.2 of [379-5](#/papers/379-5). Under this hypothesis the infimum of achievable logarithmic exponents is $1/2$; whether the exponent $1/2$ itself is attained is left open.

**Remark 3.3.** The logarithmic exponent in Theorems 3.1 and 3.2 is $1/2$ in both cases, but neither gives a matching upper bound attained exactly at the endpoint $1/2$.

## Sunflowers

**Definition 4.1 (sunflower).** An $r$-petal sunflower is a collection of $r$ distinct sets whose pairwise intersections are all equal.

**Proposition 4.2.** Let $r\ge3$ and $k\ge1$. There is a family of $(r-1)^k$ distinct $k$-element sets containing no $r$-petal sunflower. Hence the threshold that guarantees an $r$-petal sunflower grows at least exponentially in $k$.

*Proof.* Partition a universe into $k$ blocks of $r-1$ elements and choose one element in each block; this yields $(r-1)^k$ sets of $k$ elements. Suppose $r$ of them form a sunflower with common intersection $Y$. In any block, if two of the sets choose the same element, that element lies in their intersection $Y$ and hence in all $r$ sets; so the $r$ choices in each block are either all equal or all distinct. All distinct needs $r$ elements, but each block has only $r-1$. Hence every block has all choices equal, the $r$ sets coincide, and this contradicts distinctness. ∎

**Theorem 4.3 (sunflower upper bound, preprint theorem).** For each integer $r\ge3$ there is a constant $B_r$ such that, for every integer $k\ge1$, every family of distinct sets of size at most $k$ containing no $r$-petal sunflower has at most $B_r^k$ members. With logarithms to base two one may take

$$B_r=2^{CH^4L^{5/2}},\qquad H=\log_2(2r),\qquad L=\log_2(2H),$$

where $C$ is an absolute constant. The bound is independent of the ground set.

Source: Theorem 1.1 of [379-7](#/papers/379-7). Together with Proposition 4.2 this puts the growth of the threshold between two exponentials; the optimal base is left open.

## Planar stability for approximate quantum states

**Definition 5.1 (approximate stabilizer count).** For a target state and $\delta>0$, write $\chi_\delta$ for the fewest stabilizer states in a linear combination within Euclidean error $\delta$ of the target.

**Theorem 5.2 (approximation lower bounds for T states, preprint theorem).** Consider $m$ copies of a T state.

1. Under Hypothesis 3 of the paper, at error $2^{-m}$, $\liminf_m (\log_2\chi_{2^{-m}})/m\ge1/448$.
2. Under the same hypothesis, for fixed error below $1/\sqrt{2}$, $\chi$ grows superpolynomially.
3. Assuming in addition the transfer inequality (14) of the paper, there is an exponential lower bound at every fixed error below one.

Source: [Theorem 1 and Corollary 2 of arXiv:2612.01650](https://hexagonmath.org/pdf/2612.01650v1#page=2). The three precision regimes must not be mixed.

*Sketch of proof.* The paper converts a CCZ approximation into an approximation of two crossing identity wires, which makes [planar stability](#/papers/382-1), the two-error bound of Chapter 15, applicable.

## Exercises

> Check: Use Theorem 1.3 to compute $\omega(F;1,1,2/3)$, and compare it with the exponent of the rank lower bound that Theorem 1.2 gives for an $n\times n^{2/3}$ matrix times an $n^{2/3}\times n$ matrix.

> Solution: $x=y=1$, $z=2/3$, $(x+y)z-xy=1/3$ and $4xyz=8/3$, so $\omega=2+(1/9)/(8/3)=2+1/24=49/24$. The exponent of the lower bound of Theorem 1.2 is $3(2+2/3)/4=2$, smaller than the value of the formula.

> Check: What lower bound does Theorem 1.2 give for $T_{n,1,n}$? Is it exact?

> Solution: $\max\{n,n,n^2,n^{3/2}\}=n^2$. $T_{n,1,n}$ is the outer product of a column and a row, with $n^2$ output entries, and $n^2$ products suffice, so the bound is exact.

> Check: Take $r=3$, $k=2$, write down the family of Proposition 4.2 and verify that it contains no 3-petal sunflower.

> Solution: The blocks are $\{a_1,a_2\}$ and $\{b_1,b_2\}$, and the family is $\{a_1,b_1\},\{a_1,b_2\},\{a_2,b_1\},\{a_2,b_2\}$. Among any three, two choose the same element of the first block and two choose different ones; the first pair's intersection contains that element and the second pair's does not, so the pairwise intersections are not all equal.

> Check: Explain from Theorem 1.3 why $\omega(F;1,1,t)=2$ for $t\le1/2$, and compare with the interval for $\alpha_F$ in Theorem 1.2.

> Solution: For $t\le1/2$, $(x+y)z-xy=2t-1\le0$, the square term vanishes and the exponent is $x+y=2$; for $t>1/2$ it exceeds 2. So the formula gives $\alpha=1/2$, the lower endpoint of the interval $[1/2,2/3]$. The interval comes from the corollary of the preprint, the exact value from the formula listed in the formalization scope document.

> Check: Use Theorem 1.3 to compute $\omega(F;3,2,2)$, the exponent for multiplying an $n^3\times n^2$ matrix by an $n^2\times n^2$ matrix, and compare it with the exponent of the rank lower bound of Theorem 1.2 for $T_{n^3,n^2,n^2}$.

> Solution: Sorted, $x=3$ and $y=z=2$; $(x+y)z-xy=10-6=4$ and $4xyz=48$, so $\omega=5+\frac{16}{48}=\frac{16}{3}\approx5.333$. The exponents of the four quantities in Theorem 1.2 are $ab$: 5, $bc$: 4, $ca$: 5, $(abc)^{3/4}$: $\frac{3}{4}\cdot7=\frac{21}{4}=5.25$. The largest is $5.25$, below $\frac{16}{3}$, so the two are compatible.

> Check: Walk through the proof of Theorem 1.2 for $(a,b,c)=(1,2,3)$: write down the three flattening ranks and $(abc)^{3/4}$, say what the cube argument gives, and determine the rank of $T_{1,2,3}$.

> Solution: $ab=2$, $bc=6$, $ca=3$, $(abc)^{3/4}=6^{3/4}\approx3.834$, so the bound is the maximum 6. The cube argument: $T_{1,2,3}\otimes T_{2,3,1}\otimes T_{3,1,2}\simeq T_6$, and by Corollary 3.2 the geometric border rank of $T_6$ is at least $6^{9/4}\approx56.34$; so the cube of the geometric border rank of $T_{1,2,3}$ is at least this number, i.e. it is at least $6^{3/4}\approx3.834$. Here the flattening rank 6 is stronger. $T_{1,2,3}$ multiplies a $1\times2$ row vector by a $2\times3$ matrix; each of the 3 outputs is a sum of 2 products, so 6 products suffice and the rank is at most 6. The rank is at least the geometric border rank, so the rank is exactly 6.

> Check: Proposition 4.2 requires $r\ge3$. What does the construction give for $r=2$? What is the threshold that guarantees a 2-petal sunflower?

> Solution: For $r=2$ each block has $r-1=1$ element, and the construction gives $1^k=1$ set. Two distinct sets have only one pairwise intersection, so the condition holds automatically and any two distinct sets form a 2-petal sunflower; a family without a 2-petal sunflower has at most 1 member, and the threshold is 2, independent of $k$. The step "all distinct needs $r$ elements" in the proof excludes nothing for $r=2$; exponential growth needs $r\ge3$.

> Check: Use Theorem 1.3 to find $t\in(0,1]$ with $\omega(F;1,1,t)=2.1$. Solving the equation produces two roots; which one is genuine?

> Solution: By Example 1.4 we need $\frac{\max(0,2t-1)^2}{4t}=\frac{1}{10}$. Ignoring the $\max$ gives $(2t-1)^2=\frac{2t}{5}$, i.e. $20t^2-22t+5=0$, so $t=\frac{11\pm\sqrt{21}}{20}$, approximately $0.7791$ and $0.3209$. The second is below $\frac{1}{2}$, where $\max(0,2t-1)=0$ and the exponent is 2, not $2.1$, so it is spurious. The answer is $t=\frac{11+\sqrt{21}}{20}\approx0.7791$.
