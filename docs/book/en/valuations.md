# Valuations and adeles

This chapter defines absolute values and places, $p$-adic valuations, the normalized absolute values of a number field and the adele ring, and states the product formula. It then defines the Smith normal form and determinantal divisors of an integer matrix, studies the rank of an integer matrix modulo each prime, and proves a matrix inequality obtained from the product formula and Hadamard's inequality (Proposition 5.6). This inequality is the matrix case of the simultaneous adelic comparison theorem of Chapter 14. The chapter does not depend on earlier chapters. All logarithms are natural.

## Absolute values and places

This section defines absolute values on a field and their equivalence classes, the places, and states all places of the rational field.

**Definition 1.1 (absolute value).** An absolute value on a field $K$ is a function $|\cdot|:K\to[0,\infty)$ with $|x|=0$ if and only if $x=0$, $|xy|=|x||y|$ and $|x+y|\le|x|+|y|$. If the stronger ultrametric inequality $|x+y|\le \max(|x|,|y|)$ holds, it is non-archimedean; otherwise it is archimedean. The absolute value with $|x|=1$ for $x\ne0$ is trivial.

**Definition 1.2 (equivalence and place).** Two absolute values are equivalent if $|\cdot|_1=|\cdot|_2^c$ for some $c>0$. An equivalence class of nontrivial absolute values is a place of $K$.

**Definition 1.3 ($p$-adic valuation).** Let $p$ be a prime. A nonzero rational number can be written uniquely as $x=p^m a/b$ with integers $a,b$ prime to $p$; put $v_p(x)=m$, $v_p(0)=+\infty$, $|x|_p=p^{-v_p(x)}$ and $|0|_p=0$. The usual absolute value is written $|\cdot|_\infty$.

**Lemma 1.4.** $|\cdot|_p$ is a non-archimedean absolute value on $\mathbb{Q}$ with $|p|_p=p^{-1}$.

*Proof.* By unique factorization, $v_p(xy)=v_p(x)+v_p(y)$. If $x=p^m a/b$ and $y=p^n c/d$ with $m\le n$, then $x+y=p^m(ad+p^{n-m}cb)/(bd)$ with denominator prime to $p$, so $v_p(x+y)\ge \min(v_p(x),v_p(y))$. Applying $p^{-(\cdot)}$ to both statements gives multiplicativity and the ultrametric inequality. ∎

**Theorem 1.5 (Ostrowski's theorem).** Every nontrivial absolute value on $\mathbb{Q}$ is equivalent to $|\cdot|_\infty$ or to exactly one $|\cdot|_p$.

This is a classical result (Ostrowski 1916) and is not proved here. Hence the places of $\mathbb{Q}$ correspond to the set $\{\infty\}\cup\{\text{primes}\}$; $\infty$ is the infinite place and the others are finite places.

**Example 1.6.** $40=2^3\cdot5$, so $v_2(40)=3$, $|40|_2=1/8$, $|40|_5=1/5$, $|40|_3=1$ and $|40|_\infty=40$. The ultrametric inequality can be strict: $|8|_2=|24|_2=1/8$, while $|8+24|_2=|32|_2=1/32$. The usual absolute value is archimedean: $|1+1|_\infty=2>\max(|1|_\infty,|1|_\infty)=1$.

## p-adic valuations and the product formula

This section defines the $p$-adic field and general additive valuations, and proves the product formula over the rationals.

**Definition 2.1 ($p$-adic numbers).** The completion of $\mathbb{Q}$ for $|\cdot|_p$ is written $\mathbb{Q}_p$; $\mathbb{Z}_p=\{x\in \mathbb{Q}_p:|x|_p\le1\}$ is its valuation ring, and $\mathbb{Z}_p/p\mathbb{Z}_p\cong \mathbb{F}_p$ is the residue field. The completion of $\mathbb{Q}$ for $|\cdot|_\infty$ is $\mathbb{R}$.

**Definition 2.2 (additive valuation).** A real additive valuation on a field $K$ is a function $\mathrm{val}:K\to \mathbb{R}\cup\{+\infty\}$ with $\mathrm{val}(x)=+\infty$ if and only if $x=0$, $\mathrm{val}(xy)=\mathrm{val}(x)+\mathrm{val}(y)$ and $\mathrm{val}(x+y)\ge \min(\mathrm{val}(x),\mathrm{val}(y))$. The one with $\mathrm{val}(x)=0$ for nonzero $x$ is the trivial valuation. If $|\cdot|$ is non-archimedean, then $-\ln|\cdot|$ is an additive valuation; for instance $-\ln|x|_p=v_p(x)\ln p$.

**Proposition 2.3 (product formula over $\mathbb{Q}$).** For $x\in \mathbb{Q}^\times$,

$$|x|_\infty \prod_p|x|_p=1.$$

*Proof.* Write $x=\pm \prod_p p^{v_p(x)}$, with only finitely many $v_p(x)\ne0$. Then $|x|_\infty=\prod_p p^{v_p(x)}$, while $\prod_p|x|_p=\prod_p p^{-v_p(x)}$. ∎

**Corollary 2.4.** For a positive integer $n$, $\sum_p v_p(n)\ln p=\ln n$.

*Proof.* Take logarithms in Proposition 2.3 for $x=n$. ∎

**Example 2.5.** For an integer $m>0$, $2^{-m}$ has real absolute value $2^{-m}$ and $2$-adic absolute value $2^m$; for $2^m$ the two are exactly reversed. Hence as $m\to \infty$ the real absolute value of $2^{-m}$ tends to zero while its $2$-adic absolute value grows, and the opposite holds for $2^m$.

## Places of number fields, normalization and the adele ring

This section fixes the normalization of absolute values on a number field, states the product formula for number fields, and defines the adele ring and the idele class group.

**Definition 3.1 (places of a number field and normalization).** Let $K$ be a number field. The infinite places of $K$ correspond to the real embeddings and the pairs of complex embeddings; a finite place $v$ corresponds to a nonzero prime ideal of $K$, which lies over a unique prime $p$, written $v\mid p$. For each place $v$ let $|\cdot|_v$ be the absolute value extending the corresponding one on $\mathbb{Q}$ (the usual modulus at complex places), with weight $n_v=[K_v:\mathbb Q_v]/[K:\mathbb Q]$, where $K_v$ is the completion and $\mathbb Q_v$ in the denominator is the corresponding completion of the base field. Complex places have local degree 2, so they count twice in the weight. Put $\nu_v=-\ln|\cdot|_v$, so that $\nu_v(p)=\ln p$.

**Remark 3.2.** Let the finite place $v$ correspond to the prime ideal $𝔭$ with ramification index $e$. From $|p|_v=p^{-1}$ we get $\nu_v(x)=(\ln p/e)\,\mathrm{ord}_{𝔭}(x)$. Since $\sum_{v\mid p}[K_v:\mathbb{Q}_p]=[K:\mathbb{Q}]$, we have $\sum_{v\mid p}n_v=1$ for every $p$, and likewise $\sum_{v\mid \infty}n_v=1$.

**Theorem 3.3 (product formula).** For $a\in K^\times$ we have $\sum_v n_v\ln |a|_v=0$.

This is a standard result of algebraic number theory and is not proved here. The point of the proof is that $\prod_{v\mid p}|a|_v^{[K_v:\mathbb{Q}_p]}=|N_{K/\mathbb{Q}}(a)|_p$ for each $p$, likewise at the infinite places, and then Proposition 2.3 applies to the norm $N_{K/\mathbb{Q}}(a)\in \mathbb{Q}^\times$. If $L/K$ is a finite extension and $a\in K$, then $\sum_{w\mid v}n_w\ln|a|_w=n_v\ln|a|_v$, so these weighted sums do not depend on the number field used.

**Proposition 3.4.** If $a\in K^\times$ is an algebraic integer, then $\ln|a|_v\le0$ at every finite place $v$, and

$$\sum_{v\nmid \infty} n_v(-\ln |a|_v)=\sum_{v\mid \infty} n_v\ln |a|_v.$$

*Proof.* An algebraic integer lies in the valuation ring at every finite place, so $|a|_v\le1$. Moving the finite terms of Theorem 3.3 to the other side gives the identity. ∎

**Remark 3.5.** The terms on the left of Proposition 3.4 are nonnegative and measure how far $a$ is divisible at each prime. So if $a$ is divisible to high order at many primes at once, the right side is large, that is, $a$ is large under some complex embedding. If denominators are allowed, terms of opposite sign appear on the left and the constraint is lost.

**Definition 3.6 (adele ring and idele class group).** The adele ring $𝔸_K$ of $K$ is the restricted product of all $K_v$ with respect to the valuation rings $\mathcal{O}_v$: its elements are $(x_v)_v$ with $x_v\in K_v$ and $x_v∉\mathcal{O}_v$ for only finitely many finite places $v$. Its unit group $𝔸_K^\times$ is the idele group; $K^\times$ embeds diagonally, and the quotient $C_K=𝔸_K^\times/K^\times$ is the idele class group. The absolute value of an idele is $‖x‖=\prod_v|x_v|_v^{[K_v:\mathbb{Q}_v]}$.

**Remark 3.7.** Theorem 3.3 is equivalent to $‖a‖=1$ for $a\in K^\times$. Hence $‖\cdot‖$ is defined on $C_K$. Chapter 6 uses $C_K$ to define Hecke characters.

**Example 3.8.** Take $K=\mathbb{Q}(i)$ and $a=1+2i$, with norm $a\bar{a}=5$. $K$ has a single infinite place, which is complex, with $n_v=2/2=1$ and $|a|_v=\sqrt{5}$. The ring of integers of $K$ is $\mathbb{Z}[i]$. The norm of $1\pm2i$ is the prime $5$, so $(1+2i)$ and $(1-2i)$ are prime ideals with residue field $\mathbb{F}_5$; since $(1+2i)/(1-2i)=(-3+4i)/5$ is not in $\mathbb{Z}[i]$, they are distinct and $a$ is not divisible by $1-2i$. Hence the prime $5=(1+2i)(1-2i)$ splits in $K$ into these two prime ideals, with ramification index and residue degree 1; the corresponding places $v,v'$ have $K_v=\mathbb{Q}_5$ and $n_v=n_{v'}=1/2$. By Remark 3.2, $\nu_v(a)=\ln 5$ and $\nu_{v'}(a)=0$. As $a$ has norm 5, it is a unit at all other finite places. Hence

$$\sum_v n_v\ln|a|_v=1\cdot \ln \sqrt{5}+\frac{1}{2}(-\ln 5)+\frac{1}{2}\cdot0=0,$$

in agreement with Theorem 3.3; both sides of Proposition 3.4 equal $\frac{1}{2}\ln 5$.

## The Smith normal form and determinantal divisors

This section states the Smith normal form of an integer matrix and proves its uniqueness by determinantal divisors.

**Theorem 4.1 (Smith normal form).** Let $T$ be an integer matrix of rank $q$. There are integer matrices $U,V$ of determinant $\pm1$ such that $UTV$ is diagonal, its first $q$ diagonal entries $d_1,\ldots,d_q$ are positive integers with $d_1\mid d_2\mid \cdots \mid d_q$, and all other entries vanish. $d_1,\ldots,d_q$ are the nonzero Smith invariant factors of $T$.

Existence is a classical result (Smith 1861); a proof follows. Uniqueness follows from Corollary 4.4 below.

*Proof (existence).* Elementary row and column operations over the integers (swapping two rows or columns; adding an integer multiple of one row or column to another; multiplying a row or column by $-1$) are left or right multiplications by integer matrices of determinant $\pm1$. Call a matrix obtained from $T$ by a sequence of such operations equivalent to $T$. We induct on the sum of the numbers of rows and columns; there is nothing to prove for $T=0$. Let $T\ne0$. Among the nonzero entries of all matrices equivalent to $T$ choose one of least absolute value $a$, move it to position $(1,1)$ and, if necessary, multiply by $-1$ so that this position equals $a$. (i) $a$ divides every entry of the first row: otherwise write $t_{1j}=ka+r$ with $0<r<a$ and add $-k$ times the first column to column $j$; position $(1,j)$ becomes $r$, contradicting the minimality of $a$. The same holds for the first column. Column and row operations then clear the rest of the first row and the first column, leaving $a$ at $(1,1)$. (ii) $a$ divides every other entry $t_{ij}$: otherwise add row $i$ to the first row, which then contains an entry not divisible by $a$, contradicting (i). (iii) Apply the induction hypothesis to the submatrix obtained by deleting the first row and column, using operations that involve only rows and columns from the second on. The entries of the submatrix are multiples of $a$ and remain so under integer operations, so all its diagonal entries are divisible by $a$. Putting $d_1=a$ gives a diagonal form with $d_1\mid d_2\mid \cdots$. Invertible integer operations do not change the rank, so there are exactly $q$ nonzero diagonal entries. ∎

**Definition 4.2 (determinantal divisor).** For $1\le j\le q$, the greatest common divisor of all minors of order $j$ of $T$ is written $Δ_j(T)$, and $Δ_0(T)=1$.

**Lemma 4.3.** If $U,V$ are integer matrices of determinant $\pm1$, then $Δ_j(UTV)=Δ_j(T)$.

*Proof.* By the Cauchy–Binet formula, every minor of order $j$ of $UT$ is an integer combination of minors of order $j$ of $T$, so $Δ_j(T)$ divides $Δ_j(UT)$. Also $T=U^{-1}(UT)$ with $U^{-1}$ an integer matrix, so the reverse divisibility holds. Right multiplication by $V$ is the same. ∎

**Corollary 4.4.** $d_1\cdots d_j=Δ_j(T)$, so $d_j=Δ_j(T)/Δ_{j-1}(T)$ and the Smith factors are determined by $T$.

*Proof.* By Lemma 4.3 it suffices to compute for the Smith form $D$. The nonzero minors of order $j$ of $D$ are products of $j$ distinct $d_i$; $d_1\cdots d_j$ divides all such products and occurs among them, so the greatest common divisor is $d_1\cdots d_j$. ∎

**Example 4.5.** For the matrix with rows $(2,4)$ and $(6,8)$, $Δ_1=2$, the determinant is $-8$ and $Δ_2=8$, so the Smith factors are $2,4$. The row matrix $(2,2)$ has the single nonzero Smith factor 2.

**Theorem 4.6 (Hadamard's inequality).** The absolute value of the determinant of a real square matrix is at most the product of the Euclidean lengths of its rows.

*Proof.* Let the rows of the real square matrix $A$ be $a_1,\dots,a_n$. If they are linearly dependent, $\det A=0$. Otherwise apply Gram–Schmidt: let $b_i$ be the projection of $a_i$ onto the orthogonal complement of the span of $a_1,\dots,a_{i-1}$. Then $a_i=b_i+\sum_{j<i}c_{ij}b_j$ and $b_1,\dots,b_n$ are pairwise orthogonal. Hence $A=CB$, where $C$ is lower triangular with diagonal entries 1 and $B$ has rows $b_i$, so $\det A=\det B$. Moreover $BB^{\mathrm{T}}=\mathrm{diag}(‖b_1‖^2,\dots,‖b_n‖^2)$, so $|\det B|=\prod_i‖b_i‖$. By Pythagoras, $‖b_i‖\le‖a_i‖$. ∎

## Ranks of integer matrices at each prime

This section expresses the rank of an integer matrix modulo $p$ through its Smith factors, replaces the yes-or-no question of whether the rank drops by a continuous family of weights, and proves that the sum of the rank deficiencies over all primes is bounded by the Frobenius norm. Below, the integer matrix $T$ has rank $q>0$ and nonzero Smith factors $d_1,\ldots,d_q$, and $‖T‖_F$ is the square root of the sum of the squares of its entries.

**Proposition 5.1.** The rank of $T$ modulo $p$ equals the number of Smith factors $d_j$ not divisible by $p$. In particular, the rank drops only at the finitely many primes dividing $d_q$.

*Proof.* Write $T=U^{-1}DV^{-1}$ with $D$ the Smith form. $U,V$ have determinant $\pm1$ and remain invertible modulo $p$, so the rank of $T$ modulo $p$ equals that of $D$ modulo $p$, which is the number of $j$ with $p\nmid d_j$. Since $d_1\mid \cdots \mid d_q$, the rank drops if and only if $p\mid d_q$. ∎

**Example 5.2.** $A=\mathrm{diag}(1,2)$ and $B=\mathrm{diag}(1,8)$ have the same rank over every finite field: 1 modulo 2 and 2 modulo every other prime. Yet the second Smith factor of $B$ has two more factors of 2. Rank modulo $p$ does not see this difference.

**Definition 5.3 (rank deficiency).** For a prime $p$ and $\lambda>0$,

$$L_p(\lambda)=\ln q-\ln \sum_{j=1}^q p^{-\lambda v_p(d_j)}.$$

If $p\nmid d_1\cdots d_q$, every term of the sum is 1 and $L_p(\lambda)=0$.

**Example 5.4.** Let $m>0$ and $T_m=\mathrm{diag}(1,2^m)$. Only the rank deficiency at $p=2$ is nonzero, and $L_2(\lambda)=\ln 2-\ln(1+2^{-m\lambda})$. As $\lambda \to \infty$, $L_2(\lambda)\to \ln 2$, and the right derivative at zero is $m\ln 2/2$. So the end $\lambda \to \infty$ only sees how many dimensions survive modulo $p$, while the end $\lambda \to0$ sees how deeply the factors are divisible by $p$ on average. For $A$ and $B$ of Example 5.2 at $\lambda=1$, the rank deficiency of $A$ is $\ln 2-\ln(3/2)=\ln(4/3)$ and the rank deficiency of $B$ is $\ln 2-\ln(9/8)=\ln(16/9)$; they differ.

*Proof.* The first statement follows from the remark after Definition 5.3, and the second by substitution. $2^{-m\lambda}\to0$ gives the limit. Differentiating in $\lambda$ gives $m\ln 2\cdot 2^{-m\lambda}/(1+2^{-m\lambda})$, which is $m\ln 2/2$ at $\lambda=0$. The last two values come from $m=1$ and $m=3$. ∎

**Proposition 5.5.** For every $\lambda>0$,

$$\sum_p L_p(\lambda)\le \frac{\lambda}{q}\sum_j\sum_p v_p(d_j)\ln p=\frac{\lambda}{q}\ln(d_1\cdots d_q).$$

*Proof.* For fixed $p$, the arithmetic–geometric mean inequality gives $\frac{1}{q}\sum_j p^{-\lambda v_p(d_j)}\ge p^{-(\lambda/q)\sum_j v_p(d_j)}$; taking logarithms gives $L_p(\lambda)\le(\lambda/q)\sum_j v_p(d_j)\ln p$. Only finitely many $p$ divide $d_1\cdots d_q$; summing over $p$ and exchanging the finite sums gives the inequality. Corollary 2.4 gives the equality. ∎

**Proposition 5.6 (matrix case).** $d_1\cdots d_q\le‖T‖_F^q$, and hence for every $\lambda>0$,

$$\sum_p L_p(\lambda)\le \lambda \ln ‖T‖_F.$$

*Proof.* By Corollary 4.4, $d_1\cdots d_q=Δ_q(T)$. Pick a nonzero minor of order $q$; it is a nonzero multiple of $Δ_q(T)$, so its absolute value is at least $d_1\cdots d_q$. By Theorem 4.6 its absolute value is at most the product of the Euclidean lengths of the chosen $q$ rows (restricted to the chosen columns); each is at most $‖T‖_F$, so the minor is at most $‖T‖_F^q$. Then Proposition 5.5 gives $\sum_p L_p(\lambda)\le(\lambda/q)\cdot q\ln‖T‖_F$. ∎

```figure
fig-smith-ranks
```

**Remark 5.7.** Integer invertible transformations do not preserve the Frobenius norm in general, so the right side of Proposition 5.6 uses the norm of the original matrix. When matrices are replaced by higher-order tensors, flattening loses the constraint that the legs must be operated on separately; the simultaneous adelic comparison theorem of Chapter 14 treats general placed tensors.

## Exercises

> Check: If every $d_j$ is divisible by $p$, does $L_p(\lambda)$ have a finite limit as $\lambda \to \infty$?

> Solution: No. Let $m=\min_j v_p(d_j)>0$ and factor $p^{-\lambda m}$ out of the sum. The residual sum tends to the number of minimizing terms, so $L_p(\lambda)$ grows like $\lambda m\ln p$. The weighted rank before taking logarithms tends to zero.

> Check: Proposition 5.6 is an equality for a nonzero one-by-one integer matrix. Is it an equality for the row matrix $(2,2)$?

> Solution: Its only nonzero Smith factor is 2. The two sides are $\lambda \ln 2$ and $\lambda \ln(2\sqrt{2})$, with a gap of $\lambda \ln 2/2$, which comes from $‖T‖_F=2\sqrt{2}$ exceeding $d_1=2$.

> Check: For the matrix of Example 4.5 with rows $(2,4)$ and $(6,8)$, find its rank modulo 2 and modulo 3.

> Solution: The Smith factors are $2,4$. Both are divisible by $2$, so the rank modulo $2$ is $0$; neither is divisible by $3$, so the rank modulo $3$ is $2$. Directly, all entries vanish modulo $2$, and modulo $3$ the determinant $-8$ is nonzero, in agreement.

> Check: Verify Proposition 2.3 place by place for $x=12/5$.

> Solution: $|x|_\infty=12/5$, $|x|_2=1/4$, $|x|_3=1/3$, $|x|_5=5$, and all others are $1$. The product is $(12/5)\cdot(1/4)\cdot(1/3)\cdot5=1$.

> Check: Show that if $|\cdot|$ is non-archimedean and $|x|\ne|y|$, then $|x+y|=\max(|x|,|y|)$. Test it with $p=2$ and $(x,y)=(12,2)$, $(12,20)$.

> Solution: From $|-1|^2=|1|=1$ we get $|-x|=|x|$. Suppose $|x|<|y|$. Then $|y|=|(x+y)-x|\le \max(|x+y|,|x|)$; if the maximum were $|x|$ we would get $|y|\le|x|$, a contradiction, so $|y|\le|x+y|$. Also $|x+y|\le|y|$, so they are equal. $|12|_2=1/4$, $|2|_2=1/2$, $|14|_2=1/2$: equality. For $|12|_2=|20|_2=1/4$ the hypothesis fails, and $|32|_2=1/32$ is strictly smaller.

> Check: Follow the steps of the existence proof of Theorem 4.1 to bring the matrix with rows $(2,4)$ and $(6,8)$ to Smith form, and compare with Example 4.5.

> Solution: The nonzero entry of least absolute value is the $2$ at $(1,1)$. Since $2\mid4$, add $-2$ times the first column to the second; the rows become $(2,0)$ and $(6,-4)$. Since $2\mid6$, add $-3$ times the first row to the second, giving $(0,-4)$. Multiplying the second row by $-1$ gives $\mathrm{diag}(2,4)$. Since $2\mid4$, this agrees with the factors $2,4$ computed from determinantal divisors in Example 4.5.

> Check: For $T=\mathrm{diag}(2,3)$ compute the Smith factors and $\sum_p L_p(1)$, and compare with the bounds of Propositions 5.5 and 5.6.

> Solution: $Δ_1=\gcd(2,3)=1$ and $Δ_2=6$, so the Smith factors are $1,6$. $L_2(1)=\ln 2-\ln(1+\frac{1}{2})=\ln \frac{4}{3}$ and $L_3(1)=\ln 2-\ln(1+\frac{1}{3})=\ln \frac{3}{2}$, with sum $\ln 2\approx0.693$. The bound of Proposition 5.5 is $\frac{1}{2}\ln 6\approx0.896$; with $‖T‖_F=\sqrt{13}$ the bound of Proposition 5.6 is $\frac{1}{2}\ln 13\approx1.282$.

> Check: The proof of Proposition 5.1 uses that $U,V$ have determinant $\pm1$. If $U$ is only required to be invertible over the rationals, does the conclusion still hold?

> Solution: No. Take $U=\mathrm{diag}(1,2)$, invertible over $\mathbb{Q}$ with determinant $2$. The identity matrix $I$ has rank $2$ modulo $2$, while $UI=\mathrm{diag}(1,2)$ has rank $1$ modulo $2$. The reason is that $U$ is not invertible modulo $2$.
