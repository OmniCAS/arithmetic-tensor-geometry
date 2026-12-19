# Tensors: rank, restriction, direct sum and Kronecker product

This chapter defines tensors and the basic operations on them: restriction, degeneration, direct sum and Kronecker product. It defines rank, subrank, border rank and flattening rank, and proves the basic inequalities between them. The main results are: the number of multiplications of a bilinear map equals the rank of its tensor (Proposition 2.3); rank is subadditive under direct sum and submultiplicative under Kronecker product (Proposition 4.4); every flattening rank lies between subrank and border rank (Proposition 5.3). This chapter is the starting point of the book and depends on no other chapter. Throughout, $k$ is a fixed field; when border rank and degeneration are discussed, $k=\mathbb{C}$.

## Tensors and multilinear maps

This section defines elements of tensor products of finite-dimensional vector spaces and matches tensors of order three with bilinear maps.

**Definition 1.1 (tensor of order three).** Let $U,V,W$ be finite-dimensional vector spaces over $k$. An element of $U\otimes V\otimes W$ is a tensor of order three. After choosing bases $(u_a)$, $(v_b)$, $(w_c)$ a tensor is written $T=\sum_{a,b,c}T_{abc}\,u_a\otimes v_b\otimes w_c$, and the coefficients $T_{abc}\in k$ form a three-dimensional array. A nonzero tensor of the form $u\otimes v\otimes w$ is a rank-one tensor.

**Definition 1.2 (tensor on a set of sites).** Let $S$ be a finite set, whose elements are called sites. Give each $x\in S$ a finite-dimensional $k$-vector space $V_x$. A tensor on $S$ is an element of $\otimes_{x\in S}V_x$. Several factors at one site are grouped into one factor, and one-dimensional factors may be inserted or removed. For $|S|=3$ this is Definition 1.1.

**Example 1.3.** Let $B:U\times V\to W$ be a bilinear map. Choose bases of $U,V$ with dual bases $(u_a^*)$, $(v_b^*)$, and put $T_B=\sum_{a,b}u_a^*\otimes v_b^*\otimes B(u_a,v_b)\in U^*\otimes V^*\otimes W$. This element does not depend on the bases, and $B\mapsto T_B$ is a linear isomorphism between bilinear maps and $U^*\otimes V^*\otimes W$. A rank-one tensor $f\otimes g\otimes w$ corresponds to the bilinear map $(x,y)\mapsto f(x)g(y)w$, which uses one multiplication.

**Definition 1.4 (unit tensor).** For an integer $r\ge1$ put

$$D_r=\sum_{i=1}^r e_i\otimes e_i\otimes e_i\in k^r\otimes k^r\otimes k^r.$$

More generally, for a nonempty subset $I$ of $S$ and an integer $q\ge1$ put $D_I(q)=\sum_{j=1}^{q}\otimes_{x\in I}e_j$, with one-dimensional factors at the other sites; it is called the shared label on $I$. $D_r$ is $D_S(r)$ for $|S|=3$. By convention $D_0=0$.

**Remark 1.5.** $D_I(q)$ can be read as the sites of $I$ jointly holding one label $j$ that takes $q$ values. For $|I|=2$ and $q=2$ it is called a binary wire. Later parts place the sites in a metric space and assign prices to these tensors; see Chapter 8.

## Rank and border rank

This section defines rank, shows that it equals the least number of multiplications in a bilinear algorithm, then defines border rank and gives an example where rank and border rank differ.

**Definition 2.1 (rank).** The rank $R(T)$ of a tensor of order three is the least number of rank-one tensors whose sum is $T$:

$$R(T)=\min\{r:T=\sum_{s=1}^r u_s\otimes v_s\otimes w_s\}.$$

The zero tensor has rank 0.

**Definition 2.2 (bilinear rank).** A bilinear algorithm of length $r$ for a bilinear map $B:U\times V\to W$ is an expression $B(x,y)=\sum_{s=1}^r f_s(x)g_s(y)w_s$ with $f_s\in U^*$, $g_s\in V^*$, $w_s\in W$. The least such $r$ is the bilinear rank of $B$.

**Proposition 2.3.** The bilinear rank of a bilinear map $B$ equals $R(T_B)$.

*Proof.* Under the isomorphism of Example 1.3 a bilinear algorithm $\sum_s f_s(x)g_s(y)w_s$ of length $r$ corresponds exactly to $T_B=\sum_s f_s\otimes g_s\otimes w_s$, and conversely. ∎

**Remark 2.4.** Bilinear rank counts only products of two linear forms; linear preprocessing before the products and linear recombination after them are free. General arithmetic circuits also charge for additions and other operations, so the two models cannot be equated at a fixed size.

**Definition 2.5 (border rank).** Let $k=\mathbb{C}$. The border rank $R̲(T)$ of a tensor of order three is the least $r$ such that $T$ is a limit of tensors of rank at most $r$ (in the usual topology of a finite-dimensional space). Clearly $R̲(T)\le R(T)$.

**Example 2.6 (the W tensor).** Let $W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1\in \mathbb{C}^2\otimes \mathbb{C}^2\otimes \mathbb{C}^2$. Then $R(W)=3$ and $R̲(W)=2$.

*Proof.* For $\epsilon \ne0$, expanding $(e_0+\epsilon e_1)^{\otimes 3}$ gives

$$\frac{1}{\epsilon}((e_0+\epsilon e_1)^{\otimes 3}-e_0^{\otimes 3})=W+\epsilon(e_1\otimes e_1\otimes e_0+e_1\otimes e_0\otimes e_1+e_0\otimes e_1\otimes e_1)+\epsilon^2e_1^{\otimes 3}.$$

The left side has rank at most 2; letting $\epsilon \to0$ gives $R̲(W)\le2$. By Proposition 5.3 and Example 5.4, $R̲(W)\ge2$.

The definition has three terms, so $R(W)\le3$. Suppose $W=a_1\otimes b_1\otimes c_1+a_2\otimes b_2\otimes c_2$. Expanding the third factor in $e_0,e_1$ gives $W=S_0\otimes e_0+S_1\otimes e_1$ with $S_0=e_1\otimes e_0+e_0\otimes e_1$ and $S_1=e_0\otimes e_0$. As $2\times2$ matrices, $S_0$ has rows $(0,1)$ and $(1,0)$, and $S_1$ has rows $(1,0)$ and $(0,0)$. Both $S_0$ and $S_1$ lie in the span of $a_1\otimes b_1$ and $a_2\otimes b_2$. $S_0$ is invertible of rank 2, so $a_1,a_2$ are linearly independent and so are $b_1,b_2$. Hence there are invertible matrices $A,B$ and diagonal matrices $\Lambda_0,\Lambda_1$ with $S_0=A\Lambda_0B^{\mathrm{T}}$, $S_1=A\Lambda_1B^{\mathrm{T}}$ and $\Lambda_0$ invertible. Then $S_0^{-1}S_1=(B^{\mathrm{T}})^{-1}\Lambda_0^{-1}\Lambda_1B^{\mathrm{T}}$ is diagonalizable. But $S_0^{-1}=S_0$, and a direct computation shows that $S_0^{-1}S_1$ has rows $(0,0)$ and $(1,0)$; it is a nonzero nilpotent matrix and not diagonalizable, a contradiction. So $R(W)=3$. ∎

## Restriction and degeneration

This section defines two preorders for comparing tensors, restriction and its closure, degeneration, and uses them to recast rank and border rank.

**Definition 3.1 (restriction).** Let $T\in \otimes_{x\in S}V_x$ and $T'\in \otimes_{x\in S}V'_x$. If there are linear maps $f_x:V_x\to V'_x$ with $T'=(\otimes_{x\in S}f_x)T$, then $T'$ is a restriction of $T$, written $T'≼ T$.

**Lemma 3.2.** Restriction is a preorder: $T≼ T$, and $T''≼ T'$ with $T'≼ T$ implies $T''≼ T$.

*Proof.* Identity maps give reflexivity. If $T'=(\otimes_x f_x)T$ and $T''=(\otimes_x g_x)T'$, then $T''=(\otimes_x g_xf_x)T$. ∎

**Proposition 3.3.** For tensors of order three, $R(T)=\min\{r:T≼ D_r\}$.

*Proof.* If $T=\sum_{s=1}^r u_s\otimes v_s\otimes w_s$, take three linear maps sending $e_s$ to $u_s$, $v_s$, $w_s$ respectively; they send $D_r$ to $T$. Conversely, if $T=(A_1\otimes A_2\otimes A_3)D_r$, let $u_s,v_s,w_s$ be the $s$th columns of $A_1,A_2,A_3$; this gives a decomposition with $r$ terms. ∎

By Proposition 3.3, for a general set of sites $S$ the rank is defined as $R(T)=\min\{r:T≼ D_S(r)\}$.

**Definition 3.4 (subrank).** $Q(T)=\max\{q:D_S(q)≼ T\}$.

**Definition 3.5 (degeneration).** Let $k=\mathbb{C}$. If $T'$ lies in the closure of the set $\{(\otimes_x f_x)T\}$, that is, $T'$ is a limit of restrictions of $T$, then $T'$ is a degeneration of $T$, written $T'⊴ T$.

**Lemma 3.6.** Degeneration is a preorder, and $T'≼ T$ implies $T'⊴ T$.

*Proof.* The second statement is immediate from the definition and also gives reflexivity. Let $T''⊴ T'$ and $T'⊴ T$. For a fixed family of maps $f=(f_x)$, the map $X\mapsto(\otimes_x f_x)X$ is continuous, so $(\otimes_x f_x)T'$ lies in the closure of the set of all restrictions of $T$. Hence all restrictions of $T'$ lie in this closure, and so does their closure. $T''$ lies in the latter, so $T''⊴ T$. ∎

**Proposition 3.7.** For complex tensors of order three, $R̲(T)=\min\{r:T⊴ D_r\}$.

*Proof.* By Proposition 3.3 the restrictions of $D_r$ are exactly the tensors of rank at most $r$. $T⊴ D_r$ means that $T$ lies in the closure of this set, that is, $R̲(T)\le r$. ∎

## Direct sum and Kronecker product

This section defines the two ways of combining tensors and proves that rank is compatible with them.

**Definition 4.1 (direct sum).** Let $T\in \otimes_{x\in S}V_x$ and $T'\in \otimes_{x\in S}V'_x$. Regarding $V_x$ and $V'_x$ as subspaces of $V_x\oplus V'_x$, $T\oplus T'$ is the element $T+T'$ of $\otimes_x(V_x\oplus V'_x)$. The two summands occupy disjoint blocks at every site.

**Definition 4.2 (Kronecker product).** $T\otimes T'$ is the element of $\otimes_x(V_x\otimes V'_x)$ obtained by regrouping the factors of $T\otimes T'\in(\otimes_xV_x)\otimes(\otimes_xV'_x)$ site by site. The $n$th power $T^{\otimes n}$ of a tensor $T$ is the Kronecker product of $n$ copies of $T$.

**Lemma 4.3.** $D_S(r)\oplus D_S(s)\simeq D_S(r+s)$ and $D_S(r)\otimes D_S(s)\simeq D_S(rs)$, where $\simeq$ means equality after invertible linear maps at each site. If $T_1≼ T_2$, then $T_1\oplus T≼ T_2\oplus T$ and $T_1\otimes T≼ T_2\otimes T$ for every $T$.

*Proof.* For the first, join the two bases into one basis. For the second, $D_S(r)\otimes D_S(s)=\sum_{i,j}\otimes_x(e_i\otimes e_j)$, and taking $e_i\otimes e_j$ as the new basis gives $D_S(rs)$. If $T_1=(\otimes_xf_x)T_2$, then $T_1\oplus T=(\otimes_x(f_x\oplus \mathrm{id}))(T_2\oplus T)$ and $T_1\otimes T=(\otimes_x(f_x\otimes \mathrm{id}))(T_2\otimes T)$. ∎

**Proposition 4.4.** $R(T\oplus T')\le R(T)+R(T')$ and $R(T\otimes T')\le R(T)R(T')$; subrank satisfies $Q(T\oplus T')\ge Q(T)+Q(T')$ and $Q(T\otimes T')\ge Q(T)Q(T')$.

*Proof.* Let $T≼ D_S(r)$ and $T'≼ D_S(s)$. By Lemmas 4.3 and 3.2, $T\oplus T'≼ D_S(r)\oplus T'≼ D_S(r)\oplus D_S(s)\simeq D_S(r+s)$, and likewise for the product. The two statements on subrank reverse the direction of restriction and are proved the same way. ∎

**Remark 4.5.** The inequalities of Proposition 4.4 can be strict. Rank can be strictly submultiplicative under the Kronecker product; this is why the next chapter takes powers of tensors and studies asymptotic rank.

## Flattenings and flattening rank

This section regards a tensor of order three as a matrix and uses matrix rank to bound rank and subrank.

**Definition 5.1 (flattening rank).** Separate the $i$th factor of $T\in X_1\otimes X_2\otimes X_3$ from the other two and regard $T$ as a linear map from the dual of the other two factors to $X_i$. Its matrix is the $i$th flattening, and its rank is the $i$th flattening rank $r_i(T)$.

**Lemma 5.2.** Each $r_i$ does not increase under restriction, is additive under direct sum and multiplicative under Kronecker product, and $r_i(D_r)=r$.

*Proof.* Take $i=1$. If $T'=(A_1\otimes A_2\otimes A_3)T$, the first flattening of $T'$ is the first flattening of $T$ multiplied on the left by $A_1$ and on the right by the transpose of $A_2\otimes A_3$, so the rank does not increase. The flattening of a direct sum is block diagonal with the two flattenings as blocks, so ranks add. The flattening of a Kronecker product is the Kronecker product of the two flattenings, so ranks multiply. The flattening of $D_r$ is a sum of $r$ linearly independent rank-one matrices and has rank $r$. ∎

**Proposition 5.3.** For $i=1,2,3$, $Q(T)\le r_i(T)\le R̲(T)\le R(T)$.

*Proof.* $D_q≼ T$ and Lemma 5.2 give $q\le r_i(T)$. The matrices of rank at most $r$ form a closed set (defined by the vanishing of all minors of order $r+1$). If $T$ is a limit of tensors of rank at most $r$, their $i$th flattening ranks are at most $r$, and so is that of the limit; hence $r_i(T)\le R̲(T)$. The last inequality is in Definition 2.5. ∎

**Example 5.4.** The first flattening of $W$ from Example 2.6 sends the $e_1$ direction to $e_0\otimes e_0$ and the $e_0$ direction to $e_1\otimes e_0+e_0\otimes e_1$, which are linearly independent, so $r_1(W)=2$. By symmetry all three flattening ranks equal 2.

**Remark 5.5.** By Proposition 5.3, flattening ranks bound rank from below. For $D_r$ all the inequalities are equalities; for $W$ we have $r_i(W)=R̲(W)=2<3=R(W)$.

## Exercises

> Check: Use Lemma 4.3 to compute $R(D_2\otimes D_3)$ and $Q(D_2\otimes D_3)$.

> Solution: $D_2\otimes D_3\simeq D_6$. Proposition 3.3 gives $R\le6$; $D_6≼ D_6$ gives $Q\ge6$; by Proposition 5.3 and Lemma 5.2, $Q\le r_1(D_6)=6\le R$. So both equal $6$.

> Check: What are the three flattening ranks of $e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_0$? What is its rank?

> Solution: It equals $(e_0\otimes e_0+e_1\otimes e_1)\otimes e_0$. The first two flattening ranks are $2$ and the third is $1$. The expression itself gives $R\le2$, and Proposition 5.3 gives $R\ge2$, so the rank is $2$.

> Check: In Example 2.6, why can one not deduce $R(W)=2$ directly from $R̲(W)=2$?

> Solution: Border rank only requires $W$ to be a limit of tensors of rank at most $2$. The two-term expression in the example carries the coefficient $1/\epsilon$; as $\epsilon \to0$ each term diverges, and only their difference converges to $W$.
