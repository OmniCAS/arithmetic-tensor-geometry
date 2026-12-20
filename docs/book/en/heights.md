# Heights

This chapter defines the Weil height on projective space, proves that it does not depend on the representative or the number field, and states the Northcott property. It then defines the radical of an integer and states the abc conjecture, defines divisors and counting functions on the projective line, states Vojta's conjecture, and proves that its special case on the projective line with three marked points implies the abc conjecture (Proposition 4.14). Finally it states Fermat–Catalan type equations and the Beal conjecture and shows how the abc conjecture constrains their solutions (Proposition 5.8). The chapter states only conjectures and classical results. It depends on the normalization (Definition 3.1) and the product formula (Proposition 2.3, Theorem 3.3) of [Chapter 4](#/read/valuations). All logarithms are natural, and the running example is $1+8=9$.

## The Weil height on projective space

This section defines the height of a projective point, proves that it is well defined, and gives a variant that uses the Euclidean norm at the infinite places.

**Definition 1.1 (Weil height).** Let $K$ be a number field and $P=[x_0:\cdots:x_n]\in \mathbb{P}^n(K)$. With all places $v$ of $K$ normalized as in Definition 3.1 of Chapter 4, put

$$h(P)=\sum_v n_v\ln \max_i|x_i|_v.$$

For $x\in K$ put $h(x)=h([x:1])$.

**Lemma 1.2.** $h(P)$ does not depend on the choice of homogeneous coordinates or on the number field $K$ containing them, so it is defined on $\mathbb{P}^n(\overline{\mathbb{Q}})$; moreover $h(P)\ge0$.

*Proof.* Multiplying all coordinates by $\lambda \in K^\times$ adds $\sum_v n_v\ln|\lambda|_v$, which is zero by Theorem 3.3 of Chapter 4. By the remark after that theorem, the weighted sum is unchanged in an extension field. For a representative with one coordinate equal to 1, every term $\ln \max_i|x_i|_v$ is nonnegative. ∎

**Lemma 1.3.** If $r,s$ are coprime integers, then $h([r:s])=\ln \max(|r|,|s|)$.

*Proof.* At each finite place $p$ both $p$-adic absolute values are at most $1$ and at least one of $r,s$ is prime to $p$, so the maximum is $1$; only the real place contributes $\ln \max(|r|,|s|)$. ∎

**Example 1.4.** By Lemma 1.3, $h([1:9])=\ln 9$. Place by place: write $[1:9]$ as $[1/9:1]$; the real place contributes $\ln 1=0$, at $3$ we have $|1/9|_3=9$, and the other finite places contribute nothing, so the total is again $\ln 9$.

**Remark 1.5.** For $x$ in a number field $E$, $h(x)=\frac{1}{[E:\mathbb{Q}]}\sum_\tau \ln \max(1,|\tau x|)+\sum_{v\nmid \infty}n_v\max\{0,-\nu_v(x)\}$, where $\tau$ runs over all complex embeddings of $E$: a complex place corresponds to a pair of conjugate embeddings, matching the factor 2 in $n_v$; the finite terms come from $\ln \max(1,|x|_v)=\max\{0,-\nu_v(x)\}$.

**Definition 1.6 ($L^2$ height).** For $x$ in a number field $E$,

$$h_2(x)=\frac{1}{2[E:\mathbb{Q}]}\sum_{\tau}\ln(1+|\tau x|^2)+\sum_{v}n_v\max\{0,-\nu_v(x)\},$$

where $\tau$ runs over all complex embeddings of $E$ and $v$ over the finite places.

**Proposition 1.7.** $0\le h_2(x)-h(x)\le(\ln 2)/2$. For coprime integers $r,s$ with $s\ne0$, $h_2(r/s)=\frac{1}{2}\ln(r^2+s^2)$.

*Proof.* The finite parts agree. For each embedding, $\max(1,|\tau x|)^2\le1+|\tau x|^2\le2\max(1,|\tau x|)^2$; taking logarithms, multiplying by $\frac{1}{2[E:\mathbb{Q}]}$, summing and comparing with Remark 1.5 gives the inequalities. For $E=\mathbb{Q}$, $h_2(r/s)=\frac{1}{2}\ln(1+r^2/s^2)+\ln|s|=\frac{1}{2}\ln(r^2+s^2)$, the finite part being $\ln|s|$ because $\gcd(r,s)=1$. ∎

**Example 1.8.** For $x=1/9$, $h_2(x)-h(x)=\frac{1}{2}\ln 82-\ln 9=\frac{1}{2}\ln(82/81)$. For finiteness statements this error can be absorbed into a constant; explicit bounds must state which height is used.

## The Northcott property

This section states that there are only finitely many points of bounded height and bounded degree, and proves it on $\mathbb{P}^1(\mathbb{Q})$.

**Theorem 2.1 (Northcott's theorem).** For a real number $B$ and a positive integer $D$, there are only finitely many $P\in \mathbb{P}^n(\overline{\mathbb{Q}})$ with $h(P)\le B$ and $[\mathbb{Q}(P):\mathbb{Q}]\le D$.

This is a classical result (Northcott 1949) and is not proved here.

**Proposition 2.2 (the case of $\mathbb{P}^1(\mathbb{Q})$).** For every real $B$ there are only finitely many $P\in \mathbb{P}^1(\mathbb{Q})$ with $h(P)\le B$.

*Proof.* Take a coprime integer representative $[r:s]$. By Lemma 1.3, $|r|,|s|\le e^B$, and there are only finitely many such pairs. ∎

**Theorem 2.3 (Kronecker's theorem).** For $x\in \overline{\mathbb{Q}}^\times$, $h(x)=0$ if and only if $x$ is a root of unity.

This is a classical result (Kronecker 1857). The proof below relies on Theorem 2.1.

*Proof.* By Definition 1.1, $h(x)=\sum_v n_v\ln \max(|x|_v,1)$, computed in a number field containing $x$. If $x^m=1$, then $|x|_v^m=1$ and $|x|_v=1$ at every place, so every term vanishes and $h(x)=0$. Conversely, suppose $h(x)=0$. For $n\ge1$, $\max(|x^n|_v,1)=\max(|x|_v,1)^n$, so $h(x^n)=nh(x)=0$; moreover $x^n\in \mathbb{Q}(x)$ has degree at most $D=[\mathbb{Q}(x):\mathbb{Q}]$. By Theorem 2.1 (with $B=0$) the set $\{x,x^2,x^3,\dots\}$ is finite, so $x^m=x^n$ for some $m<n$. Since $x\ne0$, $x^{n-m}=1$. ∎

**Example 2.4.** Exactly 8 points $P\in \mathbb{P}^1(\mathbb{Q})$ satisfy $h(P)\le \ln 2$. By Lemma 1.3, with a coprime integer representative $[r:s]$ the condition is $\max(|r|,|s|)\le2$. Identifying $(r,s)$ with $(-r,-s)$, the coprime pairs satisfying it give $[0:1]$, $[1:0]$, $[1:1]$, $[1:-1]$, $[1:2]$, $[1:-2]$, $[2:1]$, $[2:-1]$. The first four have height 0; among their affine coordinates $0,\infty,1,-1$, the numbers $1$ and $-1$ are roots of unity, in agreement with Theorem 2.3, while $0$ and $\infty$ lie outside the scope of Theorem 2.3.

## The radical and the abc conjecture

This section defines the radical of an integer and abc triples, and states the abc conjecture.

**Definition 3.1 (radical).** The radical $\mathrm{rad}(n)$ of a positive integer $n$ is the product of its distinct prime factors, with $\mathrm{rad}(1)=1$.

**Definition 3.2 (abc triple).** If positive integers $a,b,c$ satisfy $a+b=c$ and $\gcd(a,b)=1$, then $(a,b,c)$ is an abc triple. Its point is $P=[a:c]\in \mathbb{P}^1(\mathbb{Q})$, with affine coordinate $x=a/c$.

**Lemma 3.3.** The numbers $a,b,c$ of an abc triple are pairwise coprime, and $h([a:c])=\ln c$.

*Proof.* If a prime $p$ divided two of $a,b,c$, then by $a+b=c$ it would divide the third, contradicting $\gcd(a,b)=1$. Hence $[a:c]$ is a coprime representative, and Lemma 1.3 with $0<a<c$ gives $h([a:c])=\ln c$. ∎

**Conjecture 3.4 (abc conjecture).** For every $\epsilon>0$ there is a constant $K_\epsilon$ such that every abc triple satisfies

$$c\le K_\epsilon\,\mathrm{rad}(abc)^{1+\epsilon}.$$

This conjecture was proposed by Masser and Oesterlé in 1985.

**Example 3.5.** For $1+8=9$, $abc=72$ and $\mathrm{rad}(72)=6<9$. The largest term can exceed the radical; Conjecture 3.4 says that it exceeds the $(1+\epsilon)$th power of the radical by at most a constant factor. By Lemma 3.3, Conjecture 3.4 can be written $h(P)\le(1+\epsilon)\ln \mathrm{rad}(abc)+\ln K_\epsilon$.

## Divisors, counting functions and Vojta's conjecture

This section regards an abc triple as a point of the projective line, reads divisibility as contact with three marked points modulo primes, defines divisors and counting functions, and states Vojta's conjecture and its special case with three marked points.

**Definition 4.1 (contact multiplicity).** Mark three points $0=[0:1]$, $1=[1:1]$, $\infty=[1:0]$ on $\mathbb{P}^1$. Let $p$ be a prime and $P=[r:s]$ with coprime integers $r,s$. If the reduction of $[r:s]$ modulo $p$ equals the reduction of a marked point $Q$, then $P$ meets $Q$ at $p$. In that case take the local coordinate $t$ vanishing at $Q$ (namely $x$, $1-x$, $1/x$ for $Q=0,1,\infty$) and call $v_p(t)$ the contact multiplicity of $P$ with $Q$ at $p$.

**Lemma 4.2.** Let $(a,b,c)$ be an abc triple and $P=[a:c]$. At each prime $p$ the point $P$ meets at most one marked point, with conditions and contact multiplicities as in the table.

| Marked point | Local coordinate $t$ vanishing there | Condition | Contact multiplicity $v_p(t)$ |
|---|---|---|---|
| $0$ | $x=a/c$ | $p\mid a$ | $v_p(a)$ |
| $1$ | $1-x=b/c$ | $p\mid b$ | $v_p(b)$ |
| $\infty$ | $1/x=c/a$ | $p\mid c$ | $v_p(c)$ |

*Proof.* By Lemma 3.3, $[a:c]$ is a coprime representative. Modulo $p$ it equals $[0:1]$ if and only if $p\mid a$, equals $[1:1]$ if and only if $a\equiv c$, that is $p\mid b$, and equals $[1:0]$ if and only if $p\mid c$. By pairwise coprimality at most one condition holds. If $p\mid a$ then $p\nmid c$, so $v_p(a/c)=v_p(a)$; the other rows are the same, the denominators being prime to $p$. ∎

**Example 4.3.** Take $1+8=9$, $x=1/9$. At $2$, $1-x=8/9$ has valuation $3$, so $x$ is congruent to $1$ modulo $8$ but not modulo $16$. At $3$, $x$ is not a $3$-adic integer; in the coordinate $1/x=9$ at infinity the contact multiplicity is $2$. One rational point keeps all three divisibility conditions of the equation.

**Definition 4.4 (divisor and linear equivalence).** A divisor on $\mathbb{P}^1$ is a finite formal integer combination $\sum_Q m_Q[Q]$ of points, of degree $\sum_Q m_Q$. The divisor $\mathrm{div}(f)$ of a nonzero rational function $f$ is its zeros minus its poles (with multiplicity); such divisors are principal. Two divisors are linearly equivalent if their difference is principal. The divisor of the differential $dx$ is the canonical divisor, written $K$. The reduced divisor $D=[0]+[1]+[\infty]$ counts each marked point once.

**Definition 4.5 (counting function).** For the point $P$ of an abc triple, let $m_p$ be the contact multiplicity of $P$ at $p$, with $m_p=0$ if no marked point is met. The full and truncated counting functions are

$$N(D,P)=\sum_p m_p\ln p,\qquad N^{(1)}(D,P)=\sum_p\min(1,m_p)\ln p.$$

**Lemma 4.6.** For an abc triple, $N(D,P)=\ln(abc)$ and $N^{(1)}(D,P)=\ln \mathrm{rad}(abc)$.

*Proof.* By Lemma 4.2 and pairwise coprimality, $m_p=v_p(abc)$. Hence $\sum_p m_p\ln p=\ln(abc)$ (Corollary 2.4 of Chapter 4). Moreover $\min(1,m_p)=1$ exactly when $p\mid abc$, so the second sum is $\sum_{p\mid abc}\ln p=\ln \mathrm{rad}(abc)$. ∎

**Example 4.7.** For $1+8=9$ the two counts are $\ln 72$ and $\ln 6$. Since $abc\ge c$, the full count is never smaller than the height $\ln c$. The abc conjecture asks the truncated count to control the height after all repetitions are discarded.

**Proposition 4.8.** On $\mathbb{P}^1$, $K=-2[\infty]$ and

$$K+D=[0]+[1]-[\infty]=[\infty]+\mathrm{div}(x(x-1)).$$

Hence $K+D$ is linearly equivalent to $[\infty]$ and has degree $1$.

*Proof.* The differential $dx$ has no zeros or poles on the affine part. At infinity, with local coordinate $z=1/x$, $dx=-z^{-2}dz$ has a double pole. So $\mathrm{div}(dx)=-2[\infty]$, and adding $D$ gives the first equality. The rational function $x(x-1)$ has simple zeros at $0$ and $1$ and a double pole at $\infty$, so $\mathrm{div}(x(x-1))=[0]+[1]-2[\infty]$, which gives the second equality. ∎

**Theorem 4.9 (linear equivalence invariance of heights).** To each divisor $E$ on a projective variety one can attach a height function $h_E$, determined up to a bounded function; linearly equivalent divisors give height functions with bounded difference. On $\mathbb{P}^1$, $h_{[\infty]}=h+O(1)$.

This is a basic result of Weil's theory of heights and is not proved here. With Proposition 4.8 it gives $h_{K+D}=h+O(1)$.

**Remark 4.10.** With only two marked points, $K+D$ has degree zero, the corresponding height is bounded, and it no longer controls the growth of points. Three marked points are the fewest that make the degree of $K+D$ positive.

**Conjecture 4.11 (Vojta's conjecture).** Let $X$ be a smooth projective variety over a number field $k$, $D$ a normal crossings divisor, $K$ a canonical divisor, $A$ a big divisor, $S$ a finite set of places containing all infinite places, $r$ a positive integer and $\epsilon>0$. Then there is a proper Zariski closed set $Z$ such that for all $P\in X(\overline{k})\setminus Z$ with $[k(P):k]\le r$,

$$h_{K+D}(P)\le N_S^{(1)}(D,P)+d_k(P)+\epsilon h_A(P)+O(1),$$

where $N_S^{(1)}$ is the truncated counting function summed over the places outside $S$, and $d_k(P)$ is the logarithmic discriminant term defined by the discriminant of $k(P)$, which vanishes for points of $k$.

This conjecture is due to Vojta; it is stated here following [Conjecture 2.3 of Vojta's 1998 paper](https://swc-math.github.io/aws/1998/98Vojta.pdf#page=6).

**Conjecture 4.12 (the special case of the projective line with three marked points).** For every $0<\delta<1$ there is a constant $C_\delta$ such that for all abc triples

$$(1-\delta)\ln c\le \ln \mathrm{rad}(abc)+C_\delta.$$

**Remark 4.13.** In Conjecture 4.11 take $X=\mathbb{P}^1$, $k=\mathbb{Q}$, $S=\{\infty\}$, $D=[0]+[1]+[\infty]$, $A=[\infty]$, and only rational points. Then the discriminant term vanishes, $h_{K+D}=h+O(1)$, $N_S^{(1)}=\ln \mathrm{rad}(abc)$ (Lemma 4.6), and a proper closed exceptional set of the projective line is a finite set of points, which can be absorbed by enlarging the constant. This gives Conjecture 4.12.

**Proposition 4.14 (the Vojta special case implies abc).** Assume Conjecture 4.12. Then Conjecture 3.4 holds.

*Proof.* Given $\epsilon>0$, take $\delta=\epsilon/(1+\epsilon)$, so that $1-\delta=1/(1+\epsilon)$. Conjecture 4.12 gives $\ln c\le(1+\epsilon)\ln \mathrm{rad}(abc)+(1+\epsilon)C_\delta$. Put $K_\epsilon=e^{(1+\epsilon)C_\delta}$, which does not depend on the triple. ∎

## The Beal conjecture and Fermat–Catalan type equations

This section states classical results and conjectures on generalized Fermat equations and deduces from the abc conjecture that counterexamples to the Beal equation with exponents not all equal to 3 have bounded height.

**Definition 5.1 (generalized Fermat equation).** For integers $p,q,r\ge2$ consider the equation $x^p+y^q=z^r$. A solution in positive integers $(x,y,z)$ with $\gcd(x,y,z)=1$ is primitive. Put $\chi=1/p+1/q+1/r$.

**Theorem 5.2 (Fermat's Last Theorem).** For $n\ge3$, $x^n+y^n=z^n$ has no solution in positive integers.

This is Wiles's theorem of 1995 (relying in part on Taylor and Wiles); the case $n=3$ is due to Euler.

**Theorem 5.3 (Darmon–Granville theorem).** For fixed $(p,q,r)$ with $\chi<1$, the equation $x^p+y^q=z^r$ has only finitely many primitive solutions.

This is a classical result (Darmon and Granville 1995) and is not proved here.

**Conjecture 5.4 (Fermat–Catalan conjecture).** Over all $(p,q,r)$ with $\chi<1$, primitive solutions give only finitely many triples $(x^p,y^q,z^r)$. Known examples include $1+2^3=3^2$, $2^5+7^2=3^4$, $7^3+13^2=2^9$, $2^7+17^3=71^2$ and $3^5+11^4=122^2$.

**Conjecture 5.5 (Beal conjecture).** The Beal conjecture asserts: if positive integers $x,y,z$ and integers $i,j,k\ge3$ satisfy $x^i+y^j=z^k$, then $x,y,z$ have a common prime factor. A solution violating this is a counterexample.

**Remark 5.6.** $1+2^3=3^2$ has an exponent equal to $2$ and lies outside the scope of Conjecture 5.5. All examples listed in Conjecture 5.4 contain an exponent 2. For $i=j=k=3$ there are no positive solutions at all, by Theorem 5.2.

**Lemma 5.7.** Let $x^i+y^j=z^k$ be a counterexample. Put $M=z^k$ and $s=1/i+1/j+1/k$. Then $x^i,y^j,z^k$ are pairwise coprime, and

$$\mathrm{rad}(x^i y^j z^k)=\mathrm{rad}(xyz)\le xyz\le M^s.$$

*Proof.* If a prime divided two of the three terms, by the equation it would divide the third and hence $x,y,z$, contradicting the definition of a counterexample. The radical sees only distinct primes, so $\mathrm{rad}(x^i y^j z^k)=\mathrm{rad}(xyz)\le xyz$. From $x^i<M$, $y^j<M$, $z^k=M$ we get $xyz\le M^{1/i+1/j+1/k}=M^s$. ∎

**Proposition 5.8.** Assume that for some $\epsilon>0$ the inequality $c\le K_\epsilon \mathrm{rad}(abc)^{1+\epsilon}$ of Conjecture 3.4 holds. Then every counterexample satisfies $M^{1-(1+\epsilon)s}\le K_\epsilon$.

*Proof.* By Lemma 5.7, $(x^i,y^j,z^k)$ is an abc triple. Substituting gives $M\le K_\epsilon \mathrm{rad}(xyz)^{1+\epsilon}\le K_\epsilon M^{(1+\epsilon)s}$. ∎

When $1-(1+\epsilon)s>0$, Proposition 5.8 bounds $M$, and Proposition 2.2 leaves only finitely many candidates; otherwise it gives no information.

**Example 5.9.** Take $7^3+13^2=2^9$ from Conjecture 5.4, that is, $343+169=512$. The three terms are pairwise coprime, and as an abc triple $\mathrm{rad}(343\cdot169\cdot512)=7\cdot13\cdot2=182<512$. It contains the exponent 2 and is not a counterexample in the sense of Conjecture 5.5, but the proof of Lemma 5.7 uses only that the three terms are pairwise coprime and that $x^i,y^j<M$, so it applies here as well: $s=\frac{1}{3}+\frac{1}{2}+\frac{1}{9}=\frac{17}{18}$ and $xyz=182\le512^{17/18}=2^{8.5}\approx362$. The exponent $1-(1+\epsilon)s$ of Proposition 5.8 is positive for $\epsilon<1/17$.

## Exercises

> Check: Recompute the local contributions using $[5:45]$. Can we deduce from this pair that the point meets $0$ modulo $5$?

> Solution: The real place gives $\ln 45$, the place at $5$ gives $-\ln 5$, and all other finite places give zero. The total is $\ln 9$. Direct reduction modulo $5$ yields $[0:0]$, which is not a projective point. Cancel the common factor first. Then $[1:9]$ reduces to $[1:4]$, missing all three marks.

> Check: Can a larger constant allow $\epsilon=0$? Starting with $1+8=9$, put $c_j=3^{2^j}$ and consider $1+(c_j-1)=c_j$ for $j\ge1$.

> Solution: We have $v_2(c_1-1)=3$. Since $c_j\equiv1\pmod{8}$, each step $c_{j+1}-1=(c_j-1)(c_j+1)$ adds exactly one factor of $2$. Thus $v_2(c_j-1)=j+2$, and truncation removes a factor of at least $2^{j+1}$. Hence $\mathrm{rad}((c_j-1)c_j)\le3(c_j-1)/2^{j+1}$. The largest term divided by the radical is unbounded.

> Check: Excluding $(3,3,3)$, does $\epsilon=1/22$ give a single bound for all remaining exponents? Why does the same calculation miss three cubes?

> Solution: At least one exponent is at least four, so $s\le1/3+1/3+1/4=11/12$. Now $(1+1/22)s\le23/24$, giving $M\le K_{1/22}^{24}$. For three cubes $s=1$, leaving a negative exponent and no upper bound.

> Check: Compute the two counting functions for the abc triple $(5,27,32)$ and compare them with the height.

> Solution: $abc=4320$, so $N(D,P)=\ln 4320$. The distinct primes are $2,3,5$, so $N^{(1)}(D,P)=\ln 30$. The height is $\ln 32$, which exceeds the truncated count by $\ln(16/15)$.

> Check: Compute $h([6:4])$ and $h_2(2/3)$ and test the inequality of Proposition 1.7.

> Solution: $[6:4]=[3:2]$, so by Lemma 1.3, $h([6:4])=\ln 3$. By Proposition 1.7, $h_2(2/3)=\frac{1}{2}\ln(4+9)=\frac{1}{2}\ln 13$. The difference is $\frac{1}{2}\ln \frac{13}{9}\approx0.184$, between $0$ and $\frac{1}{2}\ln 2\approx0.347$.

> Check: For the abc triple $(5,27,32)$, list via Lemma 4.2 the marked point hit by $P=[5:32]$ at each prime and the contact multiplicity, and check Lemma 4.6.

> Solution: $5\mid a$, so at $5$ it hits $0$ with multiplicity $v_5(5)=1$; $3\mid b=27$, so at $3$ it hits $1$ with multiplicity $3$; $2\mid c=32$, so at $2$ it hits $\infty$ with multiplicity $5$. No other prime is hit. $N(D,P)=\ln 5+3\ln 3+5\ln 2=\ln 4320=\ln(abc)$ and $N^{(1)}(D,P)=\ln 5+\ln 3+\ln 2=\ln 30$.

> Check: Theorem 2.1 requires bounded degree. Without this condition, are there only finitely many algebraic numbers of height 0?

> Solution: No. For each $n$, $e^{2\pi i/n}$ is a root of unity, of height $0$ by Theorem 2.3; these are pairwise distinct, so there are infinitely many, and their degrees $[\mathbb{Q}(e^{2\pi i/n}):\mathbb{Q}]$ are unbounded. So a height bound without a degree bound does not give finiteness.

> Check: Lemma 4.2 requires $\gcd(a,b)=1$. What wrong conclusion does the table give for $2+6=8$?

> Solution: The table would say that $p=2$ divides $a$, so $P=[2:8]$ hits $0$ at $2$. But $[2:8]=[1:4]$, whose coprime representative reduces modulo $2$ to $[1:0]$, so it hits $\infty$; moreover $2$ divides all of $a,b,c$, and the argument that at most one marked point is hit breaks down. Definition 4.1 requires a coprime representative first.
