# The matrix multiplication exponent equals 9/4

This chapter states and explains the result that the matrix multiplication exponent equals $9/4$ over every field. Section 1 recalls the placement of the matrix multiplication tensor and the relation between the shared-label rate and $\omega$; Section 2 states the upper bound; Section 3 states the main lower-bound theorem and its corollary, with a complete proof of the lemma that reduces general circuits to bilinear algorithms; Section 4 gives the structure of the lower-bound argument by contradiction: the compression theorem for tensor powers and the volume lower bound for testing list distinctness, with a complete proof of the contradiction derived from them and the dependencies of the two theorems themselves. The chapter depends on Example 1.3, the shared-label rate (Definition 4.1) and Proposition 4.2 from [Placements and prices](#/read/placements-prices), on Theorem 3.3 of [The Euclidean price theorem](#/read/euclidean-price-theorem), on the tripod principle and the critical shared-label rate (Propositions 4.1, 4.3) from [Spectral flatness and the tripod](#/read/spectral-flatness), on the matrix multiplication tensor, the exponent $\omega$ and its rank characterization (Definitions 4.1, 4.4, Theorem 4.5) from [The asymptotic spectrum](#/read/asymptotic-spectrum), and on rank, border rank and flattening rank (Definitions 2.1, 2.5, 5.1) from [Tensors: rank, restriction, direct sum and Kronecker product](#/read/tensors). Logarithms are binary throughout.

## The matrix multiplication tensor and the shared-label rate

This chapter keeps the notation of the paper, $T_n=\sum_{i,j,k=1}^{n}e_{ij}\otimes e_{jk}\otimes e_{ki}$; it is $M_n$ of Definition 4.1 of [The asymptotic spectrum](#/read/asymptotic-spectrum) and satisfies $T_n^{\otimes j}\simeq T_{n^j}$. In the rectangular case we write $T_{a,b,c}=M_{a,b,c}$.

By Example 1.3 of [Placements and prices](#/read/placements-prices), with the three factors of $T_n$ at sites $A,B,C$, the tensor is the Kronecker product of three $n$-valued wires, and a rank decomposition with $r$ terms lets the three sites jointly hold one $r$-valued label (the choice of term). By Proposition 4.2 of that chapter, every price gives

$$(\text{perimeter})\cdot \log_2n\le D\cdot \log_2r,$$

where the perimeter is the sum of the three wire lengths and $D$ is the shared-label rate. So the ratio of the perimeter of the triangle to the shared-label rate is a lower bound for $\omega$. By Theorem 3.3 of [The Euclidean price theorem](#/read/euclidean-price-theorem), prices on Euclidean flats always give the ratio 2; by Example 3.5 of [Spectral flatness and the tripod](#/read/spectral-flatness), the unit-arm tripod with shared-label rate $8/3$ gives the ratio $9/4$.

**Definition 1.1 (formal arithmetic circuit).** A formal arithmetic circuit over a field $F$ has independent variables as inputs, constants in $F$, and gates that add, subtract, multiply or divide by a nonzero rational function. Each output must agree with the corresponding entry of the product as an identity of rational functions. This convention applies also over finite fields. $\omega_F$ is the infimum of the real numbers $s$ for which two $n\times n$ matrices can be multiplied in $O_{F,s}(n^s)$ scalar operations.

## The upper bound

**Theorem 2.1 (upper bound, preprint theorem).** For every $\gamma>0$ there is an explicit recursive algorithm that, for every positive integer $n$, multiplies two $n\times n$ integer matrices with $O(n^{9/4+\gamma})$ integer arithmetic operations; in particular $\omega\le9/4$. The hidden constants are enormous.

Source: Theorem 1.1 of [arXiv:2610.28627](https://arxiv.org/abs/2610.28627).

*Sketch of proof.* Pack several polynomial products into a fixed block identity and apply it recursively. In the language of the asymptotic spectrum, the proof tracks how spectral points value polynomial multiplication as the two input degrees grow: degenerations give a lower bound on the growth of this profile, interpolation gives an upper bound that depends on the value at matrix multiplication, and comparing the two yields $9/4$.

**Theorem 2.2 (arbitrary fields and rectangular case, preprint theorem).** The upper bound $\omega_F\le9/4$ holds over every field $F$, with a rectangular generalization.

Source: Theorems 1.1–1.2 of [arXiv:2610.30054](https://arxiv.org/abs/2610.30054).

**Remark 2.3.** The same work also proves that $9/4$ is optimal for polynomial multiplication within a specified set of degenerations and combination rules; this barrier concerns only that method. Another preprint ([arXiv:2611.09716](https://arxiv.org/abs/2611.09716)) uses a fractional symmetrized tensor value for block sums with a shared leg. The lower bound of [379-6](#/papers/379-6) must address every allowed circuit, hence the compression argument of Section 4.

## The main lower-bound theorem

**Theorem 3.1 (matrix multiplication exponent, preprint theorem).** Over every field $F$ the exponent of square matrix multiplication is $\omega_F=9/4$.

Source: Theorem 1.1 of [379-6](#/papers/379-6).

**Corollary 3.2 (rank at each size, preprint theorem).** For every $n\ge2$ and every field $F$, the geometric border rank of $T_n$ is at least $n^{9/4}$, and the asymptotic rank of $T_n$ over $F$ equals $n^{9/4}$. Every formal arithmetic circuit over $F$ for this product has at least $\lceil n^{9/4}/2\rceil$ nonscalar multiplication or division gates. In particular an exact bilinear algorithm at side $n$ uses at least $\lceil n^{9/4}\rceil$ products.

Source: Corollary 1.2 of [379-6](#/papers/379-6). Here geometric border rank allows the tensor to belong to the Zariski closure, over $F$, of the tensors computed with a given number of products.

**Lemma 3.3 (bilinearization of a formal circuit).** If a formal circuit over $F$ multiplies two $s\times s$ matrices using $q$ nonscalar multiplication or division gates, then $\operatorname{rank}_F(T_s)\le2q$. Here $q$ counts a multiplication when both inputs are nonconstant and a division when its divisor is nonconstant.

*Proof.* The argument of the paper takes place over an infinite field $F$. Choose matrices $A,B$ at which all intermediate rational functions are regular and every divisor is nonzero. Evaluate the circuit on $A+uX$, $B+vY$ with $u^2=v^2=0$. Each gate has a unique expansion

$$f=f_{00}+uf_{10}+vf_{01}+uvf_{11},$$

where $f_{00}$ is a scalar, $f_{10}$ is linear in $X$ and $f_{01}$ is linear in $Y$. At a product gate $f=ab$ the mixed coefficient satisfies $f_{11}=a_{00}b_{11}+a_{11}b_{00}+a_{10}b_{01}+a_{01}b_{10}$, and only the last two terms require new products of linear forms. At a quotient gate $f=a/b$, $bf=a$ and $b_{00}\ne0$ give $b_{00}f_{11}=a_{11}-b_{11}f_{00}-b_{10}f_{01}-b_{01}f_{10}$, which again requires at most two new products. Linear operations, including multiplication or division by a field scalar, contribute none. The mixed coefficients of the outputs are the entries of $XY$; they all lie in the span of at most $2q$ products of an $X$-linear form and a $Y$-linear form, which is a bilinear algorithm of rank at most $2q$. ∎

**Lemma 3.4 (finite specialization).** If $\omega_F<9/4$ over a field $F$, then $\omega_k<9/4$ over some finite field $k$.

Source: Lemma 2.5 of [379-6](#/papers/379-6).

*Sketch of proof.* By Lemma 3.3, at a sufficiently large side $s\ge2$ there is a rank decomposition of $T_s$ over $F$ with $r<s^{9/4}$ terms. Its coefficients generate a finitely generated ring $R$, and the decomposition identities are polynomial equations over $R$. Choose a maximal ideal of $R$; the residue field $k$ is finitely generated as a $\mathbb{Z}$-algebra, hence finite by Zariski's lemma, and reduction gives $\operatorname{rank}_k(T_s)\le r$. Taking $j$-th powers of this fixed bilinear algorithm and applying the linear maps one coordinate at a time gives $\omega_k\le \log_s r<9/4$.

## Structure of the lower-bound proof

**Definition 4.1 (bit tensor network).** A bit tensor of arity $u$ is a function $\{0,1\}^u\to k$. In a tensor network each vertex carries a bit tensor; a wire pairs two argument positions, and each unpaired position is a named exterior bit. For a fixed setting of the exterior bits, multiplying the vertex entries and summing over all settings of the internal wires gives the tensor represented by the network. A network is trivalent if each vertex has arity at most 3. Its size counts the vertices and exterior bits, and its volume counts the vertices and all wires, including the exterior wires; for trivalent networks the two agree up to an absolute factor.

**Theorem 4.2 (compression of tensor powers, preprint theorem).** Suppose the finite field $k$ satisfies $\omega_k<9/4$. For every $\eta>0$ there is a $\gamma>0$ such that the following holds for all sufficiently large $n$. Write $h=\lceil\log_2n\rceil$. If a trivalent $k$-network of size $m\le n^{1.05}$ with $e\ge n$ exterior bits represents $V$, then for some integer $d\ge1$ the power $V^{\otimes d}$ has a trivalent $k$-network with $de$ distinct exterior bits and size at most

$$d(mh^{-\gamma}+eh^{\eta}).$$

Here $d\le n^{o(1)}$ uniformly in the input network for fixed $k,\eta$.

Source: Theorem 2.1 of [379-6](#/papers/379-6).

**Theorem 4.3 (volume of list distinctness, preprint theorem).** For $w\ge1$ let $D_w$ be the zero-one tensor for a list of $2^w$ words of $2w$ bits each: its value is one exactly when the words are pairwise distinct, and it has $n_w=2^w\cdot2w$ exterior bits. Write $\mathrm{vol}_k$ for the minimum trivalent volume over $k$. There is a constant $\sigma>0$, depending only on $k$, such that for all sufficiently large $w$ and every integer $1\le t\le2^w$,

$$\mathrm{vol}_k(D_w^{\otimes t})>tn_ww^{\sigma}.$$

Source: Theorem 2.2 of [379-6](#/papers/379-6). The network may connect vertices across lists; uniformity in $t$ is essential because the replication factor in Theorem 4.2 is chosen by the compression.

**Proposition 4.4 (the lower bound over finite fields).** Assume Theorems 4.2 and 4.3. Then $\omega_k\ge9/4$ over every finite field $k$.

*Proof.* A sorting network on $2^w$ records uses $O(2^ww^2)$ comparisons, and comparing and conditionally exchanging two $2w$-bit words takes $O(w)$ Boolean gates. After sorting, the conjunction of the inequalities between adjacent words computes $D_w$. Using the zero-one table of each gate as a vertex, copying bits at fan-outs with equality tables and pinning the output to one gives a trivalent network over $k$ of size $m_0=O(n_ww^2)$; for each accepted input there is exactly one consistent assignment of the internal wires.

Suppose $\omega_k<9/4$. Choose $0<\eta<\sigma$, take $\gamma$ from Theorem 4.2 and fix an integer $J>2/\gamma$. Set $n=n_w$ and $h=\lceil\log_2n\rceil=w+O(\log w)$; these parameters stay fixed through the $J$ applications of Theorem 4.2. At step $j$ write $t_j$ for the number of lists, $m_j$ for the network size and $x_j=m_j/(t_jn)$ for the size per exterior bit; initially $t_0=1$ and $x_0=O(w^2)$. With replication factor $d_j$, Theorem 4.2 gives $t_{j+1}=d_jt_j$ and $x_{j+1}\le h^{-\gamma}x_j+h^{\eta}$. Inductively, at each of the first $J$ steps the network has at least $n$ exterior bits and $t_j=n^{o(1)}$, since the bound on $d_j$ is uniform and $J$ is fixed. The recurrence gives $x_j=O(w^2+h^\eta)$, so $m_j=t_jnx_j\le n^{1.05}$ for large $w$, which verifies the size hypothesis at each step. Summing the recurrence gives

$$x_J\le h^{-J\gamma}x_0+h^{\eta}\sum_{r=0}^{J-1}h^{-r\gamma}=O(w^{\eta}).$$

Since $\log_2t_J=o(w)$, Theorem 4.3 applies to these $t_J$ lists, while by trivalency their network has volume $O(t_Jnw^{\eta})$. As $\eta<\sigma$, this contradicts Theorem 4.3 for sufficiently large $w$. ∎

**Structure of the proof of Theorem 3.1.** Lower bound: Proposition 4.4 gives the bound over every finite field, and Lemma 3.4 transfers it to every field. Upper bound: Theorem 2.2. Corollary 3.2 follows from Theorem 3.1 together with Lemma 3.3 and the closure argument for border rank.

Theorem 4.2 occupies most of the paper. It consists of four parts; the table lists their content and dependencies. The first part uses the exclusion of Proposition 4.3 (b) of [Spectral flatness and the tripod](#/read/spectral-flatness) together with Proposition 4.1: if varying the parameters of a tensor were to move its preferred site in a certain family of prices, the motion would produce a homogeneous tripod.

| Part | Content | Depends on |
|---|---|---|
| Part I: sphere tensors and their prices (Sections 5–15 of the paper) | A rectangular multiplication decoder first determines the limiting shared-label rate when one arm is long, and the rigidity of polynomial multiplication near contact carries the equality to the tripod with three equal arms (the tripod principle); ruling out that motion lets a whole family of tensors be priced in a single extension of the sites (synchronization) and determines the largest prices of sphere tensors | The strict-saving hypothesis and the exclusion of the tripod |
| Part II: sorting and table lookup (Sections 16–18) | Incidence inequalities from sphere tensors route records; for $2^u$ records of width $O(u)$ the stable sort costs $O(u^p)$ per record for some $p<2$ | The prices of Part I |
| Part III: concentrating arity on spheres (Sections 19–22) | Realize the wiring with sphere tensors, move insertions across their seams and merge them, concentrating the incident bits at fewer stations while controlling the sum of squared widths | Parts I and II |
| Part IV: from arity to network volume (Sections 23–27) | Apply these identities in rounds; one network describes the possible wirings, routes the records, looks up the entries and sums the contributions, and counting the four operations gives the logarithmic saving of Theorem 4.2 | Parts II and III |

**Remark 4.5.** The strict inequality $p<2$ matters because the quantity controlled by collisions is proportional to the square of a leg width.

## Exercises

> Check: For $n=2$, what lower bound does Corollary 3.2 give for the number of products in an exact bilinear algorithm for $2\times2$ matrix multiplication? For general circuits? Compare with the 7 products of Strassen's algorithm.

> Solution: $2^{9/4}\approx4.757$, so a bilinear algorithm needs at least $5$ products, and a general circuit at least $\lceil4.757/2\rceil=3$ nonscalar multiplication or division gates. Strassen's algorithm uses 7, which is compatible with these bounds.

> Check: In the proof of Lemma 3.3, why does a product gate $f=ab$ need at most two new products?

> Solution: $a_{00},b_{00}$ are scalars, so $a_{00}b_{11}+a_{11}b_{00}$ is a linear combination of existing mixed coefficients and needs no new product. Only $a_{10}b_{01}$ and $a_{01}b_{10}$ are products of an $X$-linear form and a $Y$-linear form, each needing one new product.

> Check: In the proof of Proposition 4.4, derive the bound on $x_J$ from $x_{j+1}\le h^{-\gamma}x_j+h^{\eta}$, and explain why one takes $J>2/\gamma$.

> Solution: Substituting step by step gives $x_J\le h^{-J\gamma}x_0+h^{\eta}\sum_{r=0}^{J-1}h^{-r\gamma}$, and the last sum is at most a geometric series in $h^{-\gamma}$, hence bounded. Since $x_0=O(w^2)$ and $h=w+O(\log w)$, the condition $J\gamma>2$ makes $h^{-J\gamma}x_0\to0$, so $x_J=O(w^{\eta})$.

> Check: For $n=4$, what lower bound does Corollary 3.2 give for the number of products in an exact bilinear algorithm? Compare with one level of recursion of Strassen's algorithm.

> Solution: $4^{9/4}=2^{4.5}\approx22.63$, so the lower bound is 23. One level of recursion of Strassen's algorithm uses $7^2=49$ products.

> Check: For $n=3$, what lower bounds does Corollary 3.2 give for the number of products of an exact bilinear algorithm and for the number of nonscalar multiplication or division gates of a formal circuit? Compare with the $3^3$ products of the definition.

> Solution: $3^{9/4}=9\cdot3^{1/4}\approx11.845$, so a bilinear algorithm needs at least 12 products and a formal circuit at least $\lceil11.845/2\rceil=\lceil5.922\rceil=6$ nonscalar multiplication or division gates. The definition uses 27 products, compatible with the bounds. The two bounds differ by about a factor of two because each gate contributes at most two products in Lemma 3.3.

> Check: Walk through the proof of Lemma 3.3 for $s=1$. The circuit first computes $g=1/y$ and then $f=x/g$, with output $f=xy$; both divisors are nonconstant, so $q=2$. Take $B\ne0$, compute the expansion coefficients gate by gate on $x=A+uX$, $y=B+vY$, and count the new products.

> Solution: Gate $g=1/y$: the numerator is 1 and the divisor $b=y$ has $b_{00}=B$, $b_{10}=0$, $b_{01}=Y$, $b_{11}=0$. Comparing coefficients in $bg=1$ gives $g_{00}=1/B$, $g_{10}=0$, $g_{01}=-Y/B^2$, $g_{11}=0$; the products $b_{10}g_{01}$ and $b_{01}g_{10}$ in the formula are zero, so no new product is needed. Gate $f=x/g$: the numerator $a=x$ has $a_{00}=A$, $a_{10}=X$, and the rest zero. In turn $f_{00}=AB$, $f_{10}=BX$, $f_{01}=AY$, and $g_{00}f_{11}=a_{11}-g_{11}f_{00}-g_{10}f_{01}-g_{01}f_{10}=(Y/B^2)(BX)$ gives $f_{11}=XY$. Only one new product was used, $g_{01}\cdot f_{10}$, a linear form in $Y$ times a linear form in $X$. The mixed coefficient $XY$ of the output lies in the span of one product, so $\operatorname{rank}(T_1)\le1\le2q=4$.

> Check: The proof of Lemma 3.3 requires a point at which every divisor is nonzero. Use the circuit $f=(x\cdot x\cdot y)/x$ with $s=1$ to show why the expansion fails at $A=0$.

> Solution: At $A=0$ we have $x=uX$, so the numerator is $a=(uX)^2(B+vY)=0$ because $u^2=0$, and the divisor $b=uX$ has $b_{00}=0$. The equation $bf=a$ becomes $uXf_{00}+uvXf_{01}=0$, which only gives $f_{00}=f_{01}=0$ and leaves $f_{10}$ and $f_{11}$ unconstrained; the formula $b_{00}f_{11}=\dots$ cannot be solved for $f_{11}$. So the expansion does not determine the mixed coefficient of the output gate by gate. At $A\ne0$ every divisor is nonzero and the argument goes through, giving $\operatorname{rank}(T_1)\le2q=6$.

> Check: In the proof of Proposition 4.4 take $w=10$. Find $n_w$ and $h=\lceil\log_2n_w\rceil$ and compare them with $w$. If Theorem 4.2 gave $\gamma=\frac{1}{10}$, what is the smallest admissible integer $J$?

> Solution: $n_{10}=2^{10}\cdot20=20480$. Since $2^{14}=16384<20480\le32768=2^{15}$, $h=15$. In general $\log_2n_w=w+\log_2(2w)$, and for $w=10$ the excess is $\log_220\approx4.32$; this is $h=w+O(\log w)$. $J>2/\gamma=20$, so the smallest choice is $J=21$.
