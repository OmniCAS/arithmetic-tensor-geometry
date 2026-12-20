# The asymptotic spectrum

This chapter takes powers of tensors, defines asymptotic rank, asymptotic subrank and asymptotic restriction, defines spectral points, and states the Strassen duality theorem: asymptotic rank is the maximum of the values of all spectral points. It then defines the matrix multiplication tensor and the matrix multiplication exponent $\omega$, proves the classical bounds $2\le \omega \le \log_2 7$, and finally lists several known spectral points. It depends on rank, subrank, border rank, restriction, degeneration, direct sum, Kronecker product and flattening rank from [Chapter 1](#/read/tensors) (Definitions 2.1, 2.5, 3.1, 3.4, 3.5, 4.1, 4.2, 5.1). Throughout, the set of sites $S$ is fixed and logarithms are to base 2.

## Asymptotic rank and asymptotic restriction

This section shows that the rank of tensor powers grows exponentially with a well-defined rate, and defines restriction in the asymptotic sense.

**Lemma 1.1 (Fekete's lemma).** Let $(a_k)_{k\ge1}$ be real numbers with $a_k\ge0$ and $a_{k+l}\le a_k+a_l$. Then $a_k/k$ converges, and

$$\lim_{k\to \infty}\frac{a_k}{k}=\inf_{k\ge1}\frac{a_k}{k}.$$

*Proof.* Fix a block length $m$ and write $k=am+b$ with $0\le b<m$. Then $a_k\le a\,a_m+c_m$, where $c_m$ is the largest of $a_1,\ldots,a_{m-1}$ and 0. Dividing by $k$ and letting $k\to \infty$ shows that the upper limit is at most $a_m/m$. This holds for every $m$, so the upper limit is at most the infimum, which is at most the lower limit. ∎

**Proposition 1.2 (asymptotic rank).** For a nonzero tensor $T$ the following limit exists and equals the infimum:

$$\log_2 \widetilde R(T)=\lim_{k\to \infty}\frac{\log_2 R(T^{\otimes k})}{k}=\inf_{k\ge 1}\frac{\log_2 R(T^{\otimes k})}{k}.$$

The value $\widetilde R(T)$ is the asymptotic rank of $T$.

*Proof.* Put $a_k=\log_2 R(T^{\otimes k})$. Since $T$ is nonzero, $R(T^{\otimes k})\ge1$ and $a_k\ge0$. By Proposition 4.4 of Chapter 1, $a_{k+l}\le a_k+a_l$. Apply Lemma 1.1. ∎

**Definition 1.3 (asymptotic subrank).** For a nonzero tensor $T$ put $\widetilde Q(T)=\lim_{k\to \infty}Q(T^{\otimes k})^{1/k}$.

**Lemma 1.4.** The limit in Definition 1.3 exists and equals the supremum of $Q(T^{\otimes k})^{1/k}$ over $k\ge1$, and $1\le \widetilde Q(T)\le \widetilde R(T)$.

*Proof.* Choosing linear forms that pick out a nonzero coefficient of $T$ gives $D_S(1)≼ T$, so $Q(T^{\otimes k})\ge1$. By Proposition 4.4 of Chapter 1, $b_k=\log_2 Q(T^{\otimes k})$ satisfies $b_{k+l}\ge b_k+b_l$. Pick a site $x$, regard $T$ as a linear map from the dual of the other sites to $V_x$, and let $r_x(T)$ be its rank. By the argument of Lemma 5.2 of Chapter 1, $r_x$ does not increase under restriction, is multiplicative under Kronecker product, and $r_x(D_S(q))=q$; hence $Q(T)\le r_x(T)\le R(T)$ and $Q(T^{\otimes k})\le r_x(T)^k$. So $c_k=k\log_2 r_x(T)-b_k$ is nonnegative and subadditive. Lemma 1.1 applied to $c_k$ shows that the limit exists and equals the supremum. The last inequality follows from $Q(T^{\otimes k})\le R(T^{\otimes k})$. ∎

**Definition 1.5 (asymptotic restriction).** If there is a function $f:\mathbb{N}\to \mathbb{N}$ with $f(n)/n\to0$ such that $T^{\otimes n}≼ T'^{\otimes(n+f(n))}$ for every $n$, then $T$ is an asymptotic restriction of $T'$, written $T≲ T'$.

**Proposition 1.6.** If $T≲ D_S(r)$, then $\widetilde R(T)\le r$.

*Proof.* By Lemma 4.3 of Chapter 1, $D_S(r)^{\otimes m}\simeq D_S(r^m)$, so $R(T^{\otimes n})\le r^{n+f(n)}$. Take $n$th roots and let $n\to \infty$. ∎

**Theorem 1.7 (degeneration implies asymptotic restriction).** Let $k=\mathbb{C}$. If $T⊴ T'$, then $T≲ T'$. In particular, $\widetilde R(T)\le R̲(T)$.

This is a classical result (Bini 1980; Strassen 1987) and is not proved here. The point of the proof is that a degeneration can be written as a polynomial approximation, and the order of approximation only costs a factor of polynomial size, which disappears after taking $n$th roots. The second statement follows from Proposition 3.7 of Chapter 1 and Proposition 1.6 of this chapter.

**Example 1.8.** Take $|S|=3$. By Lemma 4.3 of Chapter 1, $D_S(2)^{\otimes n}\simeq D_S(2^n)$ and $D_S(3)^{\otimes n}\simeq D_S(3^n)$. On each site take the projection that keeps the first $2^n$ basis vectors and sends the others to 0; this gives $D_S(2^n)≼ D_S(3^n)$. So $D_S(2)≲ D_S(3)$, and one may take $f=0$. Conversely, if $D_S(3)^{\otimes n}≼ D_S(2)^{\otimes(n+f(n))}$, then by Lemma 5.2 of Chapter 1 the first flattening rank gives $3^n\le2^{n+f(n)}$, that is, $f(n)\ge(\log_2 3-1)n\approx0.585n$, contradicting $f(n)/n\to0$. So $D_S(3)$ is not an asymptotic restriction of $D_S(2)$.

## Spectral points

This section defines spectral points and proves that each spectral point bounds asymptotic rank from below and asymptotic subrank from above.

**Definition 2.1 (spectral point).** A spectral point on $S$ is a function $F$ on all tensors on $S$ with nonnegative real values such that:

1. if $T'≼ T$ then $F(T')\le F(T)$;
2. $F(T\oplus T')=F(T)+F(T')$;
3. $F(T\otimes T')=F(T)F(T')$;
4. $F(D_S(1))=1$ and $F(0)=0$.

The set of all spectral points on $S$ is the asymptotic spectrum, written $Δ_S$.

**Lemma 2.2.** For every spectral point $F$ and integer $r\ge0$, $F(D_S(r))=r$.

*Proof.* $D_S(r)$ is the direct sum of $r$ copies of $D_S(1)$; use conditions 2 and 4. ∎

**Proposition 2.3.** Let $F$ be a spectral point and $T$ a nonzero tensor. Then for every $k\ge1$,

$$Q(T^{\otimes k})^{1/k}\le F(T)\le R(T^{\otimes k})^{1/k}.$$

Hence $\widetilde Q(T)\le F(T)\le \widetilde R(T)$.

*Proof.* From $D_S(q)≼ T^{\otimes k}≼ D_S(r)$, Lemma 2.2 and conditions 1 and 3 we get $q\le F(T)^k\le r$. Take $q=Q(T^{\otimes k})$ and $r=R(T^{\otimes k})$ and extract $k$th roots. Then let $k\to \infty$ and use Proposition 1.2 and Lemma 1.4. ∎

**Proposition 2.4.** If $T≲ T'$, then $F(T)\le F(T')$ for every spectral point $F$.

*Proof.* By conditions 1 and 3, $F(T)^n\le F(T')^{n+f(n)}$. If $F(T')=0$ then $F(T)=0$. Otherwise take $n$th roots; since $F(T')^{f(n)/n}\to1$ we get $F(T)\le F(T')$. ∎

**Example 2.5.** Let $|S|=3$ and $T=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_0$. Its flattening ranks are $r_1(T)=r_2(T)=2$ and $r_3(T)=1$, and $R(T)=2$ (second exercise of Chapter 1). By Lemma 5.2 of Chapter 1, $r_3(T^{\otimes k})=1$, so $Q(T^{\otimes k})\le1$ by Proposition 5.3 of Chapter 1; together with Lemma 1.4, $\widetilde Q(T)=1$. Also $2^k=r_1(T^{\otimes k})\le R(T^{\otimes k})\le R(T)^k=2^k$, so $\widetilde R(T)=2$. Proposition 2.3 therefore gives $1\le F(T)\le2$ for every spectral point $F$. The flattening ranks $r_1$ and $r_3$ are spectral points (Proposition 5.1) and take the values $2$ and $1$ on $T$, so both ends are attained.

## The Strassen duality theorem

This section states the converses of Propositions 2.3 and 2.4.

**Theorem 3.1 (Strassen duality theorem).** For tensors $T,T'$ on $S$:

1. $T≲ T'$ if and only if $F(T)\le F(T')$ for every $F\inΔ_S$;
2. for nonzero $T$, $\widetilde R(T)=\max_{F\inΔ_S}F(T)$ and $\widetilde Q(T)=\min_{F\inΔ_S}F(T)$, and the maximum and minimum are attained.

This is Strassen's theorem of 1988 (*J. Reine Angew. Math.* 384); it holds over every field and for any number of sites, and is not proved here. The proof comes from a representation theorem for preordered semirings in real algebra. Propositions 2.3 and 2.4 use only the four axioms; the difficulty of Theorem 3.1 is to show that spectral points suffice to separate asymptotically infeasible conversions. For a proof see [the lecture notes on the asymptotic spectrum by Wigderson and Zuiddam](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_Final_2025.pdf#page=31).

**Corollary 3.2.** To prove $\widetilde R(T)>c$ it suffices to find one spectral point $F$ with $F(T)>c$; to prove $\widetilde R(T)\le c$ one must prove $F(T)\le c$ for all spectral points.

*Proof.* By part 2 of Theorem 3.1. ∎

**Remark 3.3.** The part on Euclidean tensor geometry works along the first sentence of Corollary 3.2: it constructs spectral points from metric geometry; see Chapter 8.

**Example 3.4.** For the tensor $T$ of Example 2.5, part 2 of Theorem 3.1 says $\max_{F\inΔ_S}F(T)=\widetilde R(T)=2$ and $\min_{F\inΔ_S}F(T)=\widetilde Q(T)=1$. By Example 2.5 the maximum is attained by $r_1$ (or $r_2$) and the minimum by $r_3$. For $D_S(r)$, Lemma 2.2 says every spectral point takes the value $r$, so the maximum and the minimum coincide, in agreement with $\widetilde Q(D_S(r))=\widetilde R(D_S(r))=r$ from the fourth exercise of this chapter.

## The matrix multiplication tensor and the exponent ω

This section defines the matrix multiplication tensor and the matrix multiplication exponent and proves the classical upper and lower bounds.

**Definition 4.1 (matrix multiplication tensor).** For positive integers $a,b,c$ put

$$M_{a,b,c}=\sum_{i=1}^{a}\sum_{j=1}^{b}\sum_{k=1}^{c}e_{ij}\otimes e_{jk}\otimes e_{ki},$$

where the three factors are the spaces of $a\times b$, $b\times c$ and $c\times a$ matrices and $e_{ij}$ are matrix units. Write $M_n=M_{n,n,n}$. After identifying the third factor with its dual by transposition, $M_{a,b,c}$ is the tensor of the bilinear map $(A,B)\mapsto AB$ (Example 1.3 of Chapter 1).

**Proposition 4.2.** $M_{a,b,c}\otimes M_{a',b',c'}\simeq M_{aa',bb',cc'}$. In particular $M_n\otimes M_m\simeq M_{nm}$ and $M_2^{\otimes k}\simeq M_{2^k}$.

*Proof.* In each factor regard the index pairs $(i,i')$, $(j,j')$, $(k,k')$ as single indices. Then $e_{ij}\otimes e_{i'j'}$ is a matrix unit of $aa'\times bb'$ matrices, and expanding both sides gives the same terms. ∎

**Example 4.3 (Strassen's algorithm).** Split $2\times2$ matrices $A,B$ into entries $A_{ij},B_{ij}$. The seven products in the table satisfy $C_{11}=P_1+P_4-P_5+P_7$, $C_{12}=P_3+P_5$, $C_{21}=P_2+P_4$, $C_{22}=P_1-P_2+P_3+P_6$, where $C=AB$.

| Product | Expression |
|---|---|
| $P_1$ | $(A_{11}+A_{22})(B_{11}+B_{22})$ |
| $P_2$ | $(A_{21}+A_{22})B_{11}$ |
| $P_3$ | $A_{11}(B_{12}-B_{22})$ |
| $P_4$ | $A_{22}(B_{21}-B_{11})$ |
| $P_5$ | $(A_{11}+A_{12})B_{22}$ |
| $P_6$ | $(A_{21}-A_{11})(B_{11}+B_{12})$ |
| $P_7$ | $(A_{12}-A_{22})(B_{21}+B_{22})$ |

The four identities can be checked by expanding. This is Strassen's algorithm of 1969, which shows $R(M_2)\le7$. It is known that $R(M_2)=7$ (Winograd 1971).

**Definition 4.4 (matrix multiplication exponent).** $\omega$ is the infimum of the real numbers $\tau$ such that $n\times n$ matrices can be multiplied with $O(n^\tau)$ arithmetic operations in the field. $\omega$ may depend on the characteristic of the field; when needed it is written $\omega_k$.

**Theorem 4.5 (rank characterization of the matrix multiplication exponent).** $\omega=\log_2\widetilde R(M_2)$. More generally, $\widetilde R(M_n)=n^\omega$ for every $n\ge2$.

This is a standard result of algebraic complexity theory (Strassen 1969; see Chapter 15 of *Algebraic Complexity Theory* by Bürgisser, Clausen and Shokrollahi) and is not proved here. The direction from rank to operation count analyses block recursion; the reverse direction makes arithmetic circuits bilinear.

**Corollary 4.6.** $\omega \le \log_2 7$.

*Proof.* By Example 4.3 and Proposition 4.2 of this chapter and Proposition 4.4 of Chapter 1, $R(M_{2^k})\le7^k$, so $\widetilde R(M_2)\le7$. Apply Theorem 4.5. ∎

**Proposition 4.7.** $r_i(M_n)=n^2$ for $i=1,2,3$, and hence $\omega \ge2$.

*Proof.* Fixing the coordinate $(i,j)$ of the first factor leaves the slice $\sum_k e_{jk}\otimes e_{ki}$. There are $n^2$ such slices with pairwise disjoint supports, so they are linearly independent and $r_1(M_n)=n^2$. The other two flattenings are similar. By Proposition 5.3 and Lemma 5.2 of Chapter 1, $R(M_2^{\otimes k})\ge r_1(M_2^{\otimes k})=4^k$, so $\widetilde R(M_2)\ge4$. Apply Theorem 4.5. ∎

**Remark 4.8.** By Proposition 1.2, $\widetilde R(M_2)$ is the infimum of all $R(M_{2^k})^{1/k}$, so the search for better algorithms may treat many matrix products at once. After Strassen's algorithm the upper bound was improved many times, while the lower bound $\omega \ge2$ comes from the flattenings, one family of spectral points. Chapter 11 returns to the matrix multiplication exponent.

## Examples of known spectral points

This section lists several classical spectral points and their values on matrix multiplication tensors.

**Proposition 5.1.** Each flattening rank $r_i$ is a spectral point on tensors of order three.

*Proof.* By Lemma 5.2 of Chapter 1. ∎

**Example 5.2.** By Proposition 4.7, all three flattening ranks take the value $n^2$ on $M_n$. By Corollary 3.2 they only give $\widetilde R(M_n)\ge n^2$.

**Definition 5.3 (support functional).** Let $Θ$ be the simplex of triples $\theta$ with $\theta_i\ge0$ and $\theta_1+\theta_2+\theta_3=1$. For a tensor $T$ of order three, choose a basis in each factor; the indices of the nonzero coefficients of $T$ form the support $\mathrm{supp}(T)\subseteq I_1\times I_2\times I_3$. For a probability distribution $P$ on $\mathrm{supp}(T)$ let $P_i$ be its marginal on the $i$th coordinate and $H$ the Shannon entropy to base 2. The upper support functional is

$$\zeta^\theta(T)=\min_{g}\max_{P}2^{\theta_1H(P_1)+\theta_2H(P_2)+\theta_3H(P_3)},$$

where $g$ runs over invertible linear maps on the three factors and $P$ over probability distributions on $\mathrm{supp}(gT)$.

**Definition 5.4 (oblique tensor and free tensor).** $T$ is oblique if in some bases its support is an antichain for the coordinatewise partial order on $I_1\times I_2\times I_3$ (after suitable total orders on each $I_i$). $T$ is free if in some bases any two distinct elements of its support differ in at least two coordinates.

**Theorem 5.5 (Strassen 1991).** For every $\theta \inΘ$, $\zeta^\theta$ satisfies the four conditions of Definition 2.1 on the subsemiring of oblique tensors, and is therefore a spectral point of this subsemiring.

This is a classical result (Strassen, *J. Reine Angew. Math.* 413) and is not proved here.

**Theorem 5.6 (quantum functional).** Let $k=\mathbb{C}$. For $\theta \inΘ$ put

$$F^\theta(T)=\max\{2^{\theta_1H(\lambda_1)+\theta_2H(\lambda_2)+\theta_3H(\lambda_3)}:(\lambda_1,\lambda_2,\lambda_3)\in Δ(T)\},$$

where the moment polytope $Δ(T)$ is the set of spectra $(\lambda_1,\lambda_2,\lambda_3)$ of the reduced density matrices on the three factors of unit vectors in the closure of the orbit of $T$ under invertible maps. Then each $F^\theta$ is a spectral point on all complex tensors of order three, and $F^\theta=\zeta^\theta$ on free tensors.

This is a theorem of [Christandl, Vrana and Zuiddam](https://arxiv.org/abs/1709.07851) and is not proved here.

**Example 5.7.** For every $\theta \inΘ$, $F^\theta(M_n)=n^2$.

*Proof.* $M_n$ has $n^3$ terms with coefficient 1; dividing by $n^{3/2}$ gives a unit vector whose reduced density matrix on each factor is $1/n^2$ times the identity of size $n^2$; its spectrum has entropy $\log_2 n^2$, so $F^\theta(M_n)\ge n^2$. On the other hand each factor has dimension $n^2$, so the entropy of a spectrum is at most $\log_2 n^2$, and $F^\theta(M_n)\le n^2$. ∎

**Remark 5.8.** The spectral points of this section all take the value $n^2$ on $M_n$, so they all give only $\omega \ge2$. By Corollary 3.2, a stronger lower bound needs a spectral point whose value on $M_2$ exceeds 4.

## Exercises

> Check: Would a proof of $R(M_2)=7$ imply $\omega \ge \log_2 7$?

> Solution: No. The one-copy cost is only the first term in the limit. A single strict improvement $R(M_{2^k})<7^k$ would give a better exponent by recursion with that block size.

> Check: Why not take the geometric mean of the three flattening ranks as a new spectral point? Try two tensors with ranks $(2,2,1)$ and $(1,2,2)$.

> Solution: Let the first pair of parties share a bit in one tensor and the last pair share it in the other, fixing the remaining party. The direct sum has ranks $(3,4,3)$, whose mean is $36^{1/3}$. The sum of the individual means is $2\cdot 4^{1/3}$. Additivity fails.

> Check: Use the tensor $W$ of Example 2.6 of Chapter 1 to find $\widetilde R(W)$.

> Solution: By Theorem 1.7, $\widetilde R(W)\le R̲(W)=2$. By Propositions 5.1 and 2.3, $\widetilde R(W)\ge r_1(W)=2$. Hence $\widetilde R(W)=2$, although $R(W)=3$.

> Check: Use Proposition 2.3 to show $\widetilde Q(D_S(r))=\widetilde R(D_S(r))=r$.

> Solution: $D_S(r)^{\otimes k}\simeq D_S(r^k)$, whose subrank and rank are both $r^k$; after $k$th roots both are $r$. Every spectral point also takes the value $r$ on $D_S(r)$, in agreement with Lemma 2.2.

> Check: Find the three flattening ranks, the rank, the asymptotic rank and the asymptotic subrank of $M_{1,1,n}$.

> Solution: $M_{1,1,n}=\sum_{k=1}^n e_{11}\otimes e_{1k}\otimes e_{k1}$, and the three factors have dimensions $1,n,n$. So $r_1=1$ and $r_2=r_3=n$. The $n$-term expression gives $R\le n$, and Proposition 5.3 of Chapter 1 gives $R\ge r_2=n$, so $R(M_{1,1,n})=n$. By Proposition 4.2, $M_{1,1,n}^{\otimes k}\simeq M_{1,1,n^k}$, of rank $n^k$, so $\widetilde R=n$. Also $Q(M_{1,1,n}^{\otimes k})\le r_1=1$, so $\widetilde Q=1$.

> Check: Use Example 4.3, Proposition 4.2 and Proposition 4.7 to bound $R(M_4)$ from above and below.

> Solution: $M_4\simeq M_2\otimes M_2$, so by Proposition 4.4 of Chapter 1, $R(M_4)\le7^2=49$, fewer than the $4^3=64$ multiplications of the definition. By Proposition 4.7, $r_1(M_4)=16$, and by Proposition 5.3 of Chapter 1, $R(M_4)\ge r_1(M_4)$. So $16\le R(M_4)\le49$.

> Check: Run the proof of Lemma 1.1 on the sequence $a_k=\lceil k/2\rceil$, with block lengths $m=2$ and $m=3$.

> Solution: $a_{k+l}\le a_k+a_l$ holds. For $m=2$: $a_2=1$ and $c_2=a_1=1$, so $a_k\le a+1$ for $k=2a+b$; dividing by $k$, the upper limit is at most $1/2$. For $m=3$: $a_3=2$ and $c_3=\max(a_1,a_2)=1$, so $a_k\le2a+1$ and the upper limit is at most $2/3$. The infimum is $1/2$ (attained at even $k$), so the limit is $1/2$, and block length $m=2$ already gives the best bound.

> Check: Proposition 2.4 requires $f(n)/n\to0$. Without this condition, take $T=D_S(3)$, $T'=D_S(2)$ and $f(n)=n$. Does the conclusion still hold?

> Solution: Since $3^n\le4^n$, a projection gives $D_S(3)^{\otimes n}≼ D_S(2)^{\otimes 2n}$. But every spectral point has $F(D_S(3))=3>2=F(D_S(2))$, so the conclusion fails. In the proof $F(T')^{f(n)/n}=2$ does not tend to $1$, and taking $n$th roots only gives $F(T)\le F(T')^2=4$.
