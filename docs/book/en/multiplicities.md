# Multiplicities of prime factors and powerful numbers

This chapter treats three related questions. First, given an integer or a family of integers, can one guarantee a prime factor of multiplicity exactly 1, or at least one of bounded multiplicity? Second, how densely can $k$-full numbers occur in arithmetic progressions, in short intervals and in neighbouring positions? Third, can abc-type inequalities be written in explicit form without unspecified constants? All three reduce to one step: read the multiplicity of a prime factor as the depth to which a point of the projective line approaches a rational target, and then use a height inequality to bound the total of these depths. The chapter uses the heights and two-layer local quantities of Sections 1 and 2 of [Chapter 16](#/read/spectral-height-def), the translation from divisibility to approximation in Section 4 of [Chapter 5](#/read/heights), the spectral height inequality of [Chapter 17](#/read/absolute-height-inequality) and the Erdős–Mollin–Walsh theorem of [Chapter 21](#/read/beal-theorem), and from Section 1 of [Equations in perfect powers](#/read/power-equations) the full numbers, the $k$-defect, the dihedral height comparison and the single-band spectral inequality in Lean. Logarithms are natural throughout.

## Preliminaries

$k$-full numbers, powerful numbers (that is, 2-full numbers) and the $k$-defect $Δ_k$ are as in Definition 1.1 of [Equations in perfect powers](#/read/power-equations). Three pairwise coprime nonzero integers with $A=B+C$ form a primitive sum.

**Definition 1.1 (radical and simple part).** For a nonzero integer $m$ put $\mathrm{rad}(m)=\prod_{p\mid m}p$ and

$$P(m)=\prod_{v_p(m)=1}p,\qquad P_{>t}(m)=\prod_{p>t,\ v_p(m)=1}p .$$

$P(m)$ is the simple part of $m$, and its prime factors are the simple primes of $m$. An empty product is 1.

**Lemma 1.2 (elementary properties of the simple part).** Let $u,v,m$ be nonzero integers. (i) $\left|m\right|$ is powerful if and only if $P(m)=1$, and $Δ_2(m)=\frac{1}{2}\log P(m)$. (ii) $P(uv)\le P(u)P(v)$. (iii) $\mathrm{rad}(m)^2/\left|m\right|\le P(m)$.

*Proof.* (i) follows from the definitions: only primes of multiplicity 1 contribute to $Δ_2(m)$, each with $\frac{1}{2}\log p$. (ii) If $v_p(uv)=1$, then $p$ divides exactly one of $u,v$, and only once, so $p$ occurs in $P(u)P(v)$. (iii) If $\left|m\right|=\prod p^{e_p}$, then $\mathrm{rad}(m)^2/\left|m\right|=\prod p^{2-e_p}$, and the exponent is positive only when $e_p=1$. ∎

**Lemma 1.3 (decomposition and counting of full numbers).** (i) Every powerful number is uniquely $r^2s^3$ with $s$ squarefree. (ii) Every $k$-full number $n$ can be written $n=v^k\prod_{r=1}^{k-1}c_r^{k+r}$ with $v,c_r\ge1$. (iii) A $k$-full number $n$ satisfies $\mathrm{rad}(n)\le n^{1/k}$. (iv) (Erdős–Szekeres) The number of $k$-full numbers up to $X$ is $c_kX^{1/k}+O(X^{1/(k+1)})$ with $c_k>0$.

*Proof.* (i) Put three copies of each prime of odd multiplicity into $s^3$; the remaining multiplicities are even. (ii) For multiplicity $kh+r$ with $0<r<k$ put the prime into $c_r$ and its $(h-1)$-th power into $v$; when the multiplicity is divisible by $k$, put everything into $v^k$. (iii) $\mathrm{rad}(n)^k\le \prod p^{v_p(n)}$. (iv) is classical; this chapter only uses its order of magnitude, in Sections 2 and 14. ∎

Two upstream theorems are used in several places.

**Theorem 1.4 (effective abc, preprint theorem).** Let $\epsilon>0$, $N=1+\lceil 1/\epsilon\rceil$, $\mathrm{tow}_0(t)=t$, $\mathrm{tow}_{j+1}(t)=2^{\mathrm{tow}_j(t)}$. For coprime positive integers $a+b=c$, $c\le \max\{\mathrm{tow}_6(10^{15}N),\mathrm{rad}(abc)^{1+\epsilon}\}$.

The source is [Theorem A of 383-1](#/papers/383-1). Below, "rational abc" means the classical conjecture: for each $\epsilon>0$ there is $K_\epsilon$ with $c\le K_\epsilon\mathrm{rad}(abc)^{1+\epsilon}$. It is a consequence of Theorem 1.4, but wherever the original lists it as a hypothesis, this chapter states the result conditionally, as the original does.

**Theorem 1.5 (joint radical inequality, preprint theorem).** For each integer $m\ge1$ and rational $0<\rho<1$ there are a nonzero polynomial $Ψ\in\mathbb{Q}[T_1,\ldots,T_m]$ and a constant $C_\rho$ such that for integers with $0<a_i<c_i$, $\gcd(a_i,c_i)=1$ and $Ψ(a_1/c_1,\ldots,a_m/c_m)\ne0$,

$$(1-\rho)\log(c_1\cdots c_m)\le \log\mathrm{rad}\left(\prod_{i=1}^{m}a_i(c_i-a_i)c_i\right)+C_\rho .$$

A prime dividing several fractions is counted once on the right; $Ψ$ is fixed before the fractions are chosen. This is the rational form of the Lean theorem `jointRadicalBound` of [383-2](#/papers/383-2), written as restated in the manuscript of Section 4; the case $m=1$ is rational abc. It is also the truncated Vojta inequality on $(\mathbb{P}^1)^m$ with boundary $0,1,\infty$ in each factor. The audit status of that Lean proof is in [Verification records](#/read/verification-audit).

**Remark 1.6 (three kinds of premise).** The theorems of this chapter fall into three classes by premise. The first uses only inequalities already checked in Lean: the cyclic comparison of OpenAI's Beal Lean library (Theorem 1.7 and Lemma 5.3 of [Equations in perfect powers](#/read/power-equations)) and Theorem 1.5 of this chapter. The second assumes OpenAI preprint theorems that are not formalized: Theorems 2.1, 3.3 and 10.2 of [385-4](#/papers/385-4), Theorem 3.5 of [385-2](#/papers/385-2) with the local lemmas of its Section 15, and the dihedral comparison of [385-1](#/papers/385-1) (Theorem 1.6 of [Equations in perfect powers](#/read/power-equations)). The third makes further assumptions, such as rational abc, truncated Vojta inequalities in arbitrary dimension, uniformity in genus, or intermediate statements of third-party Lean projects. Remark 1.8 of [Equations in perfect powers](#/read/power-equations) records that the Family 385 Lean notes do not cover the second class.

## Maximal number of $k$-full terms in a primitive progression

**Problem.** In an arithmetic progression of $N$ positive integers whose first term and difference are coprime, how many terms can be $k$-full, and which progressions attain the maximum?

**Definition 2.1.** Fix $k\ge2$. For positive integers $a,q,N$ with $\gcd(a,q)=1$ let $A_k(a,q,N)$ be the number of $0\le j<N$ for which $a+qj$ is $k$-full, $Q_k(N)=A_k(1,1,N)$, with count 0 for length 0. Let $e_k(N)=1$ if $k=2$ and at least two of $N+1,N+2,N+3$ are squarefull, and $e_k(N)=0$ otherwise; let $C_2=8$ and $C_k=2^k$ for $k\ge3$. Further let $s=1/k$, $\delta=s^2/400$, $t=s-\delta$, $M=\max(q,a/N)$, and let $R_k(q)$ be the number of $k$-th roots of unity modulo $q$.

**Theorem 2.2 (exact maximum, preprint theorem).** Assume Theorem 1.5 in the cases $m=1$ and $m=6$. For each $k\ge2$ there is $L(k)$ such that for all $N\ge L(k)$

$$\max_{a,q\ge1,\ \gcd(a,q)=1}A_k(a,q,N)=Q_k(N)+e_k(N).$$

$(1,1)$ attains the maximum when $e_k(N)=0$, and $(4,1)$ when $e_k(N)=1$. A primitive progression with difference $q>1$ has strictly fewer than $Q_k(N)$ terms that are $k$-full. A primitive progression attains the maximum if and only if $q=1$, $a\le C_k$ and $A_k(N+1,1,a-1)=Q_k(a-1)+e_k(N)$. For $k=2$ both values of $e_2(N)$ occur for arbitrarily large $N$.

**Theorem 2.3 (uniform estimates, preprint theorem).** Under the same premise, uniformly in primitive $(a,q)$ and $N$, $A_k(a,q,N)\ll_k R_k(q)N^sM^{s-1}+N^t$; and for all $q,N$, $A_k(1,q,N)\ge R_k(q)\lfloor (qN)^s/q\rfloor$.

**Theorem 2.4 (inverse theorem, preprint theorem).** Under the same premise, for each $c>0$ there is $B=B(k,c)$ such that $N>B$ and $A_k(a,q,N)\ge cN^s$ imply $q\le B$ and $a\le BN$. Conversely, for each $B\ge1$ there are $c(k,B)>0$ and $L(k,B)$ such that $N>L$, $q\le B$, $a\le BN$ imply $A_k(a,q,N)\ge cN^s$.

**Theorem 2.5 (reduction to finitely many progressions, preprint theorem).** Under the same premise there is an integer $P(k)$ such that if $N>P$ and $a>P$ or $q>P$, some coprime integers $1\le b\le r\le P$ satisfy $A_k(a,q,N)<A_k(b,r,N)$.

**Lemma 2.6 (fixed gaps between three squarefull numbers, assuming the case $m=1$ of Theorem 1.5).** Fix positive integers $a,b$. For sufficiently large $x$, the integers $x,x+a,x+a+b$ are not all squarefull.

*Proof.* Put $z=x+a$, $d=2a+2b$, $H=x^{2a}(z+b)^{2b}$, $D=a^{2a}b^{2b}$, $n=H-D$. The polynomial $(Z-a)^{2a}(Z+b)^{2b}$ has constant term $D$ and zero linear coefficient, so $z^2\mid n$. Put $w=abn/z^2$; every prime factor of $n$ divides $z$ or $w$. If the three numbers are squarefull, Lemma 1.3(iii) gives $\mathrm{rad}(n)\mathrm{rad}(H)\le w\,\mathrm{rad}(z)\mathrm{rad}(x)\mathrm{rad}(z+b)\ll_{a,b}nz^{-1/2}$. Applying abc with $\epsilon=1/(4d)$ to $n+D=H$ gives $z^{1/2}\ll_{a,b}n^{\epsilon}\le(2z)^{1/4}$, a contradiction for large $x$. ∎

**Theorem 2.7 (number of exceptional lengths, preprint theorem).** Under the same premise let $E_k(X)$ be the number of $1\le N\le X$ for which some primitive $(a,q)\ne(1,1)$ has $A_k(a,q,N)\ge Q_k(N)$, and let $d=C_k-1$. There is $L(k)$ such that every integer $X\ge0$ satisfies $Q_k(X+1)-1\le E_k(X)\le L+d\,Q_k(X+d)$. Hence $\frac{1}{4}X^{1/k}\le E_k(X)\le D_kX^{1/k}$ for sufficiently large $X$, and the set of lengths at which the first interval is the unique maximizer has density 1.

*Sketch of proof.*

1. **Geometric estimate on short blocks.** Assume $qN\le a$ and $N\le a^\theta$ with $\theta=1/(1+s)+s/100$. Split the admissible indices into at most $1+N^t$ groups by $\lfloor j/\lceil N^{1-t}\rceil\rfloor$. In a group take the least index $m$, put $b=a+qm$, take any six indices $j_i$ and let $z_i=(a+qj_i)/b$. Since $\gcd(a+qj_i,b)$ divides $j_i-m$, the joint radical of the six fractions divides $q\,\mathrm{rad}(b)\prod_i\mathrm{rad}(a+qj_i)(j_i-m)/g_i$. Inserting $\mathrm{rad}(n)\le n^s$ and $j_i-m<N^{1-t}$ into Theorem 1.5 with $m=6$ gives, off the exceptional set, $[5-7s-6\epsilon-(5-6t)\theta]\log a\le C+7s\log2$ with a positive bracket. An exceptional polynomial cannot vanish on the sixfold Cartesian power of a set with more elements than its degree, so each group has bounded size and there are $\ll_kN^t$ admissible terms in all.
2. **Complementary block.** Write $n=v^km$ by Lemma 1.3(ii). The congruence $mv^k\equiv a\pmod q$ has at most $R_k(q)$ residue classes, and for each $m$ the values of $v$ lie in an interval of length at most $qNa^{s-1}m^{-s}$; summing over $m$ with $\sum m^{-u}<\infty$ ($u>1/(k+1)$) gives $\ll_kR_k(q)Na^{s-1}+q^\delta a^{s/(1+s)+\delta}$. The two blocks together give Theorems 2.3, 2.4 and 2.5.
3. **A fixed difference loses to the first interval.** For fixed $q>1$, construct a finite set $T$ of $k$-full numbers whose weight $\sum_{u\in T}u^{-s}$ exceeds $R_k(q)q^{s-1}$ and which separates the admissible factors. Hence $A_k(b,q,N)+J<Q_k(N)$ for each fixed $J$ and large $N$. For $k=2$ and $8\mid q$ take $T=\{1,8,27,125\}$. This step is elementary and uses no height estimate.
4. **A shift affects only three numbers at the right end.** For each $h\ge0$, counting the first $N+h$ positive integers in two ways gives $Q_k(N+h)=Q_k(N)+A_k(N+1,1,h)=Q_k(h)+A_k(1+h,1,N)$, so $A_k(1+h,1,N)-Q_k(N)=A_k(N+1,1,h)-Q_k(h)$. By Theorem 1.5 with $m=1$, a fixed window at the right end contains at most one $k$-full number when $k\ge3$; for $k=2$ it contains at most two, by Lemma 2.6. A shift $h\ge1$ loses at least $1$, and $h\ge C_k$ loses $C_k$; comparing gives Theorem 2.2.
5. **Both cases occur infinitely often.** For $N=36t+1$ the numbers $N+1,N+2$ are divisible exactly once by $2$ and by $3$ respectively, so $e_2(N)=0$. Taking a solution of $x^2-8z^2=1$ and $N=x^2-2$ makes $N+1=8z^2$ and $N+2=x^2$ squarefull, so $e_2(N)=1$; the recursion $(x,z)\mapsto(3x+8z,x+3z)$ from $(3,1)$ gives infinitely many.

**Remark 2.8.** The original obtains $L(2)\ge968$ from $Q_2(287)=26$, $A_2(4,1,287)=A_2(1,24,287)=27$, $Q_2(967)=A_2(1,24,967)=51$, and $L(3)\ge2187$ from $A_3(12,1,2186)=Q_3(2186)=27$. The original gives no explicit upper bound for $L(k)$.

**Conditions and checks.** The original lists Theorem 1.5 in the rational cases of dimension 1 and 6 as the only mathematical premise. It states that the whole derivation is formalized in Lean 4 (ten statements such as `ExactMaximum` and `APUpper` combined into `MaximumStatement`), and that it connected locally the `UnboundedVojta` export from the MIT audit page, which the Lean 4.36.0 kernel accepted at zero trust with only the three standard axioms. The Lean proof of Theorem 1.5 itself is OpenAI's; the original says it is unaware of peer review of this external proof.

**Source.** Federico Fidanza, Hexagon 2612.02989v1, 16 December 2026, [https://hexagonmath.org/2612.02989v1](https://hexagonmath.org/2612.02989v1).

## Three-term primitive progressions of highly full numbers

**Problem.** Let $k\ge4$. Is there a three-term primitive progression $n-d,n,n+d$ all of whose terms are $k$-full?

**Definition 3.1.** A positive integer $n$ is odd-$k$-full if every odd prime $p\mid n$ satisfies $p^k\mid n$; no condition is placed on $v_2(n)$. A triple $(n-d,n,n+d)$ is a primitive three-term progression of $k$-full positive integers if $0<d<n$, $\gcd(n,d)=1$ and all three terms are $k$-full. $A(k)$ denotes the maximal length of a nonconstant primitive progression of $k$-full positive integers, and $A^\infty(k)$ the maximal length attained infinitely often.

**Theorem 3.2 (preprint theorem).** For every integer $k\ge4$ there is no primitive three-term progression of $k$-full positive integers. Hence $A(k)=A^\infty(k)=2$, whether or not 1 is counted as $k$-full.

**Theorem 3.3 (coprime odd-5-full sums, preprint theorem).** If positive integers $a,b$ are coprime and $a$, $b$, $a+b$ are all odd-5-full, then $a=b=1$.

**Theorem 3.4 (coprime odd-6-full sums, preprint theorem).** The conclusion of Theorem 3.3 holds with "odd-5-full" replaced by "odd-6-full".

**Corollary 3.5.** For every $k\ge5$ there is no primitive three-term progression of $k$-full positive integers.

**Lemma 3.6 (endpoints).** Let $k\ge2$, let $(n-d,n,n+d)$ be a primitive three-term progression of $k$-full positive integers, and put $U=n-d$, $V=n+d$. Then (i) $U,V$ are odd and $\gcd(U,V)=\gcd(n,U)=\gcd(n,V)=1$; (ii) if $n$ is odd then $2\mid d$, and if $n$ is even and $k\ge4$ then $16\mid n$; (iii) if $a=b=1$ is the only coprime positive solution with $a,b,a+b$ all odd-$j$-full, $j\ge2$, then for every $k\ge j$ there is no primitive three-term progression of $k$-full positive integers.

*Proof.* (i) A prime dividing both $n$ and $U$ divides $d$, contradicting $\gcd(n,d)=1$; likewise for $V$. If $2\mid U$, then $2\mid V=2n-U$, and both are $k$-full, so $4\mid U+V=2n$ and $2\mid n$, contradicting $\gcd(n,U)=1$. Hence $\gcd(U,2n)=1$ and so $\gcd(U,V)=\gcd(U,2n-U)=1$. (ii) For odd $n$, $d=n-U$ is a difference of two odd numbers. For even $n$, 4-fullness gives $2^4\mid n$. (iii) Weakening $k$-full to $j$-full and ignoring the prime 2, $U+V=2n$ is a coprime sum with all three terms odd-$j$-full, so $V=1$, contradicting $1\le U<n<V$. ∎

Corollary 3.5 follows at once from Theorem 3.3 and Lemma 3.6(iii).

*Sketch of proof.*

1. **Analytic engine.** The whole proof uses only the cyclic comparison of OpenAI's Beal Lean library, namely the comparisons on the quartic (square-type) fibre and the sextic fibre obtained from Theorem 1.7 of [Equations in perfect powers](#/read/power-equations) via `global_of_spectral`; the sextic form is Lemma 5.3 of [Equations in perfect powers](#/read/power-equations).
2. **Odd-6-full sums.** On the sextic fibre take $\tau_2=5/6$ at a single point pair and all other $\tau_p=0$; this gives $a+b<2^{57}$. The remaining cases are excluded in the Lean kernel by 190 block comparisons using the expansion $x=u_6^6u_7^7\cdots u_{11}^{11}$ (2,909 terms) and eight residue masks, giving Theorem 3.4.
3. **Odd-5-full sums.** The square-type fibre alone gives only $2^{74}$. When $v_2(U+V)\in\{2,3\}$ the original improves the $2$-adic local estimate (an "integral dyadic Wronskian": the cross term has nonnegative $2$-adic valuation), obtaining $U+V<2^{62}$, and then sieves 19,350 expansion products in the kernel, giving Theorem 3.3.
4. **4-full progressions.** First confine a counterexample to a finite box: $n<2^{73}$ for even $n$; for odd $n$, $n<2^{85}$ and $n^{20}B^9<2^{1690}$ for every 5-full $B$ dividing $n$. Then exclude even centres (centre bound $2^{56}$) and progressions with both ends squares (bound $2^{65}$) separately, and close $n<2^{64}$ in the kernel.
5. **Lowering the upper bound.** For primes with $p\mid n$ and $p\mid v_p(n)$, the first-order coefficient of $p^m$ has valuation at least $m$ instead of $m-1$, which raises the local gain; together with multi-threshold local pricing for the six centre families $n=r^5z^4$, $r\in\{1,3,7,11,13,17\}$, this lowers the bound for odd centres from $2^{85}$ to $2^{75}$.
6. **Finite closure.** The remaining 309,203 certified odd centres in $[2^{64},2^{75})$ and 1,433,037 odd endpoints below $2^{76}$ are excluded in the Lean kernel by packed carry-detection tables over three moduli, without `native_decide`.

**Conditions and checks.** The original states that Theorems 3.2–3.4 and Corollary 3.5 are unconditional and that the whole proof is done in Lean 4.34.1: 2,351 modules, of which 783 are ported or adapted from OpenAI's library (commit `d8a83e95`), no `sorry`, replayed by `lean4checker` with only the three standard axioms. It uses neither abc nor the unformalized spectral height theorems of the Family 385 papers, so it belongs to the first class of Remark 1.6. The original notes that even centres are already covered on paper by Corollary 7.3 of [385-1](#/papers/385-1) (no primitive sum with all three terms 4-full), but that corollary is not formalized in Lean; for odd centres $v_2(2n)=1$ and that corollary does not apply. The original explicitly does not claim the case $r=4$ of Erdős problem 939.

**Source.** Chris Heddon, Hexagon 2612.03495v1, 17 December 2026, [https://hexagonmath.org/2612.03495v1](https://hexagonmath.org/2612.03495v1).

## The span of three powerful numbers

**Problem.** Let $x<y<z$ be powerful numbers. How large must the span $z-x$ be? Erdős conjectured that there is $c>0$ with $u_{j+2}-u_j>u_j^c$, where $u_j$ is the $j$-th powerful number (a note to Erdős problem 364).

For positive integers $x<y<z$ let $b=z-x$, $h=\min(y-x,z-y)$, $g=\gcd(x,y,z)$, $T(m)=\prod_{v_p(m)=3}p$. Fix a $Ψ$ of Theorem 1.5 for $m=2$, $\rho=1/100$, let $D_0$ bound its total degree, and put $\delta=1/(40D_0)$.

**Theorem 4.1 (arbitrary gaps, preprint theorem).** Assume Theorem 1.5 in the case $m=2$. With $\delta$ as above, powerful numbers $x<y<z$ with $x$ sufficiently large satisfy $b>x^{1/5+\delta}$ and $b^3h^2\gg xg^2$; and for each $\epsilon>0$ and $x$ sufficiently large, $(bh)^2T(x)T(y)T(z)>x^{1-\epsilon}$.

**Corollary 4.2.** Under the same premise, let $\lambda=\liminf_{j\to\infty}\log(u_{j+2}-u_j)/\log u_j$. Then $1/5<\lambda\le1/4$. The upper bound is unconditional.

**Theorem 4.3 (one small gap, preprint theorem).** Under the same premise, let $x<y<z$ be powerful with $x$ sufficiently large and $h\le x^\delta$. Then either $b>x^{2/5+\delta}$, or $h$ is even, $y=x+h$ and $2(2b-h)^3=27zh^2$. In the latter case there is a rational $t>1$ with

$$(x,y,z)=\frac{h}{2}\left((t-1)(2t+1)^2,\ (t+1)(2t-1)^2,\ 4t^3\right).$$

**Corollary 4.4 (exact lower limit at gap two, preprint theorem).** Under the premise of Theorem 4.3, $2(2b-h)^3\ge27zh^2$; for $h=1$, $b>x^{2/5+\delta}$; for $h=2$ the lower limit of $b^3/x$ equals $27/4$, also for three consecutive powerful numbers.

**Theorem 4.5 ($r$-full numbers, preprint theorem).** Fix $r\ge2$ and put $L=r^2+1$, $A=(r-1)^2$, $T_r(m)=\prod_{r<v_p(m)<2r}p^{2r-v_p(m)}$. Under the same premise there is $\delta_r>0$ such that triples of $r$-full numbers with $x$ sufficiently large satisfy $b>x^{A/L+\delta_r}$, $b^{L-r}h^r\gg_rx^Ag^r$, and for each $\epsilon>0$, $(bh)^rT_r(x)T_r(y)T_r(z)>x^{2r-3-\epsilon}$.

For $r=2,3,4$ the first inequality gives exponents strictly greater than $1/5,2/5,9/17$. The third shows that when no prime occurs exactly $r+1,\ldots,2r-1$ times, the limiting span exponent is $1-3/(2r)$; the original shows by an example from a Dirichlet box argument that this is optimal.

*Sketch of proof.*

1. **Unconditional upper bound and equality family.** Triples of the shape $q^2,\ 32v^2,\ 243w^2$ (approximating $2^{-5/2}$ and $3^{-5/2}$ simultaneously) have span $O(q^{1/2})$, giving $\lambda\le1/4$. For Corollary 4.4 let $a_j+v_j\sqrt3=(1+\sqrt3)(2+\sqrt3)^j$ and $t=a_j^2+1=3v_j^2-1$; then $x=4t^3-3t-1=(a_j(2t+1))^2$, $y=4t^3-3t+1=27(v_j(2v_j^2-1))^2$ and $z=4t^3$ are powerful, the first triple is $(25,27,32)$, and $b^3/x\to27/4$.
2. **Forcing points onto a curve.** Pivot at the outer end of the closest pair and take two fractions (such as $x/z,x/y$) whose differences from 1 have numerators $b/g_1,h/g_2$. Applying Theorem 1.5 to these two fractions and using $\mathrm{rad}(v)^r\le vD_r(v)$ gives $(2r-3-2r\rho)H\le r(B+E)+P_0+O_\rho(1)$, with $H=\log z$, $B=\log b$, $E=\log h$. So triples violating the conclusion lie on finitely many plane curves defined by the exceptional polynomial, of degree at most $2D_0$.
3. **Heights on the curve.** Applying abc on curves (deduced from ordinary abc) through a Belyi map shows that the curve has genus 0 and that the local height ratio over the diagonal point $[1:1:1]$ is $R\le2$.
4. **Wronskians and multiplicities.** Comparing the contact orders at $[1:1:1]$ of the local roots of the three coordinates with the pole orders of two Wronskian sections yields an inequality contradicting the assumption, proving Theorem 4.5.
5. **Small gaps.** When $h\le x^\delta$, the closest pair determines a rational function with two poles, and the third coordinate leads to a polynomial with vanishing coefficients on two long ranges. The original's lemma classifies such polynomials with all root multiplicities at least 2; the borderline case at $2/5$ exists over $\mathbb{C}$ and is excluded by rationality, leaving the cubic relation of Theorem 4.3.

**Conditions and checks.** Theorem 1.5 in the case $m=2$ is the only arithmetic premise of the main argument, written as an explicit input. The original states that Lean 4 checks the rational specialization, the degree bound in the appendix, the construction of arbitrarily large equality triples at $h=2$, the parity consequence of the cubic relation, and some algebraic steps of the borderline case of the polynomial lemma; the curve argument and the main theorems are not formalized. The original gives no numerical starting point, only $\delta=1/(40D_0)$, and $D_0$ in the appendix is very large. Whether three consecutive integers can all be powerful is a separate finite question that the original does not treat.

**Source.** justin, Hexagon 2612.02694v2, 16 December 2026, [https://hexagonmath.org/2612.02694v2](https://hexagonmath.org/2612.02694v2).

## Explicit gaps between cube-full and powerful numbers

**Problem.** Let $A_0$ be cube-full, $B_0$ powerful, and $K=\left|A_0-B_0\right|>0$. Bound $X=\max(A_0,B_0)$ explicitly in terms of $K$.

**Theorem 5.1 (preprint theorem).** Assume Theorem 10.2 (the independent-order inequality) of [385-4](#/papers/385-4) and its Lemma 10.3 in the specializations below. Let $g=\gcd(A_0,B_0)$ and

$$\rho_{\mathrm{A}}=3-\sqrt{40-72\sqrt{3/11}},\qquad \rho_{\mathrm{B}}=5-\sqrt{140/11}.$$

For both $(b,\beta)=(88,46/\rho_{\mathrm{A}})$ and $(84,46/\rho_{\mathrm{B}})$, $X<2^b\max\{K,g\,\mathrm{rad}(K)^\beta\}\le2^bK^\beta$. If $g=1$, more strongly $X<2^b\max\{K,\prod_{p^\ell‖K}p^{\beta((12-\ell)_++(36-\ell)_+)/46}\}$, where $p^\ell‖K$ means $v_p(K)=\ell$ and $t_+=\max(t,0)$.

The two exponents are about $31.7010$ and $32.1124$. For example, if $g=1$ and $K$ is 15-full, then $X<2^{84}K$.

**Corollary 5.2 (Erdős problem 366, preprint theorem).** Assume the premise of Theorem 5.1 and the finite searches of Jain or Cameron up to $10^{31}$. Then for $K=1$ the only pairs $(A_0,B_0)$ are $(8,9)$ and $(12167,12168)$. Hence no powerful number has a cube-full successor, and no two consecutive positive integers are both cube-full.

**Corollary 5.3 (perfect powers, preprint theorem).** Under the premise of Theorem 5.1, positive integers $x,y$ with $x^3\ne y^2$ satisfy $\left|x^3-y^2\right|>2^{-88\rho_{\mathrm{A}}/46}x^{3\rho_{\mathrm{A}}/46}$, about $0.146\,x^{0.094634}$. If one also adopts a third-party R5 bound, a table of small gaps and the Bennett–Ghadermarzi tables, then for two distinct perfect powers with base and exponent at least 2 and difference $K\ge2$, the larger is less than $K^{71/2}$.

*Sketch of proof.*

1. **Reduction to coprimality.** For coprime $A,B$ and $C=A-B$ define weights $W_p$ from $m=v_p(A)$, $n=v_p(B)$, $\ell=v_p(C)$: $16(3-m)_+$ if $m>0$, $24(2-n)_+$ if $n>0$, $(12-\ell)_++(36-\ell)_+$ if $\ell>0$. First prove that $M=\max(A,B)\ge2^b\left|C\right|$ implies $M<2^b\prod_pp^{\beta W_p/46}$. On dividing by $g$, the primes that lose fullness all divide $K$ and all weights are at most 46, which gives Theorem 5.1.
2. **The degree-48 cover.** Over $F=\mathbb{Q}(\sqrt3)$ take the 48 roots of $ℱ(U)=C(T-1)(T-9)^3+64AT^3$, $T=U^{12}$. The rational function corresponding to $y=A/C$ has branch values only $0,1,\infty$, because $(T-1)(T-9)^3+64T^3=(T^2+18T-27)^2$. The marked point is $P_U=[\zeta-\zeta^{-1}U:U-1]$, and the targets are the 12 $F$-rational lines with $\omega^{12}=1$, all of height $\frac{1}{2}\log2$.
3. **Spectral comparison at one embedding.** Only one embedding of $F$ is tested, with order profile 1 on $[1,11)$ raised to 2 on a set $J$: two intervals for profile A, one for profile B. Summing over the fibre, the average height is controlled by Mahler measure.
4. **Local estimates.** At $2,3$ two consecutive vanishing slots control the readings before and after, keeping the joint gain at positive weight. At $p\ge5$ the gain corresponding to the multiplicity is read off.
5. **Optimality of profiles.** The original proves that within the given family of local estimates the optimal ratio of a one-interval profile is $\rho_{\mathrm{B}}$ and of a two-interval profile is $\rho_{\mathrm{A}}$. Corollary 5.2 follows from $X<2^{84}<10^{31}$ and the finite searches.

**Conditions and checks.** Theorem 5.1 assumes Theorem 10.2 and Lemma 10.3 of [385-4](#/papers/385-4), which the original writes as hypotheses. Corollary 5.2 additionally relies on two third-party searches that the original did not rerun; the second part of Corollary 5.3 relies on the R5 bound and tables of 2612.02415. The original checks numerical bounds with exact rational arithmetic and uses Lean for the local propagation bounds and the concavity reduction, but states that these Lean checks do not construct the local frame or prove the full local comparison. DeLise obtained the same conditional classification concurrently.

**Source.** justin, Hexagon 2612.02830v1, 16 December 2026, [https://hexagonmath.org/2612.02830v1](https://hexagonmath.org/2612.02830v1).

## Simple primes of products of consecutive integers

**Problem.** Let $F_k(n)=(n+1)(n+2)\cdots(n+k)$. Erdős problem 137 asks whether $F_k(n)$ always has a prime factor of multiplicity 1 when $k\ge3$.

**Theorem 6.1 (conditional theorem, preprint theorem).** Assume Theorems 1.1, 3.5, 15.3 and Lemmas 2.7, 15.12 of [385-2](#/papers/385-2) with the original's normalization, and the following two arithmetic results from the Erdős–Selfridge method: (i) if $k\ge3$ and $F_k(n)$ is powerful then $n+k\ge k^3$; (ii) if $360\le k\le1049$ and $n\ge k^2$, some prime $p\ge k$ has odd multiplicity in $F_k(n)$. Then for every $n\ge0$ and $k\ge3$ there is a prime $p$ with $v_p(F_k(n))=1$.

*Sketch of proof.* Write $a=n+1$, $M=n+k$, $H=\log M$. The lengths are treated in ranges.

1. **$3\le k\le10$.** When the centre is even the three terms are pairwise coprime and the problem becomes three neighbouring powerful numbers, handled by Theorem 1.1 of [385-2](#/papers/385-2). For an odd centre write it as $N=Pb^3h^2$ with $P=P(N)$, and use the weighted consequence of Theorem 15.3 of 385-2 at $D=1$, $A_0\log W_*(N)<C_2+Y\log P(N)+\frac{7}{2\sqrt3}\log P(N^2-1)$ with $A_0=2-19/(6\sqrt3)$, $Y=2-2/\sqrt3$; bound $b$ first, then $h$, and enumerate in ideal lattices of imaginary quadratic rings.
2. **$11\le k\le28$.** At $k=11$ the spectral inequality of 385-2 gives total gain only $0.9972987<1$, not enough to bound the largest term. The original keeps the contribution of primes of odd multiplicity and instead bounds the product of the squarefree kernels of two terms at distance at most 8 by $6.5\times10^7$ (when $a>5\times10^8$), then enumerates these kernel pairs by continued fractions.
3. **$29\le k\le359$.** Spectral inequalities on three quadratic forms give height bounds, and the interval is shown to contain at least three prime-cube factors, whose positions are then checked.
4. **$k\ge360$.** Choosing quadratic points of $z+z^{-1}=X/d$ so that many shifts are integral (the reciprocal quadratic construction) gives $M<k^3$, contradicting (i); for $360\le k\le1049$, (ii) gives a cube factor of some $p\ge k$, and its multiples are sieved.

**Conditions and checks.** The original states that the 385-2 results it uses are external hypotheses whose proofs the author did not verify independently. The Lean part proves inputs (i), (ii) and the deductions for all lengths, but the deduction assumes 13 premises, including the spectral estimates and the completeness of finite searches (listed in Appendix B of the original); the second kernel Nanoda and Comparator checked this deduction. The original states there was no human mathematical review and that no abc hypothesis is used.

**Source.** Danny Plymesser, Hexagon 2612.02795v1, 16 December 2026, [https://hexagonmath.org/2612.02795v1](https://hexagonmath.org/2612.02795v1).

## Simple primes of power sums, binary recurrences and consecutive products

**Problem.** For $a^n\pm b^n$, Lucas sequences, products of consecutive integers and binomial coefficients, decide when a simple prime must exist and estimate the size of the simple part $P$.

In this section $a>b\ge1$ are coprime integers.

**Hypothesis 7.1 (two comparisons).** For each primitive triple $u+v=w$ (one term may have absolute value 1): (i) the rational comparison holds on the stable data of the sextic map of the manuscript cited in Section 8 of [Equations in perfect powers](#/read/power-equations), at the parameter whose square is $w/u$; (ii) the Gaussian comparison holds on the stable data of the Gaussian map of the same manuscript at the point $u/w$. Both are instances of Theorems 2.1, 10.2 and Lemma 10.3 of [385-4](#/papers/385-4).

Under Hypothesis 7.1 the three-truncated-radical inequality of Theorem 8.7 of [Equations in perfect powers](#/read/power-equations) holds. The original also records one inequality that uses only the Gaussian comparison: if $\left|v\right|\ge e^H/2$, then $0.17H\le106.75+12Δ_2(u)+16.02Δ_3(v)+12Δ_{12}(w)$.

**Theorem 7.2 (sums and differences of powers, preprint theorem).** Let $T$ be $a^n-b^n$ or $a^n+b^n$.
1. Assume the Gaussian comparison and $n\ge12$. Then $2.34\log T-2\log(a^n+b^n)<109.88+5.34\log P(T)$. In particular $\log P(a^n+b^n)>0.092\log(a^n+b^n)-18.35$.
2. Unconditionally, if $n\ge11$, each of $a^n-b^n$ and $a^n+b^n$ has a prime factor of multiplicity 1.
3. Assume the Gaussian comparison, $a\le12$ and $n\ge2$. Then $T$ is powerful in exactly the 11 cases listed in the original, for example $3^2-1=2^3$, $11^2+2^2=5^3$, $8^3-7^3=13^2$, $11^3-2^3=3^37^2$; no exponent exceeds 3.

**Theorem 7.3 ($2^n\pm1$, preprint theorem).** Assume the Gaussian comparison (for part 1 the rational comparison may be assumed instead). (1) For $n\ge1$, $2^n-1$ is powerful only for $n=1$, and $2^n+1$ only for $n=3$. (2) For every $n\ge1$ and both signs, $\log P(2^n\pm1)>\frac{17}{267}n\log2-20.58$.

**Theorem 7.4 (Fibonacci and Lucas numbers, preprint theorem).** Assume the Gaussian comparison. For $n\ge1$, $F_n$ is powerful only for $n\in\{1,2,6,12\}$; for $n\ge0$, $L_n$ is powerful only for $n\in\{1,3\}$.

**Theorem 7.5 (index bounds for Lucas sequences, preprint theorem).** Assume Hypothesis 7.1. Let $P,Q$ be nonzero coprime integers, $D=P^2-4Q\ne0$, $U_n,V_n$ the Lucas sequences, $n\ge1$, and $n\ge11$ if $\left|Q\right|\ge2$. Put $E_n=\max\{V_n^2,\left|D\right|U_n^2,4\left|Q\right|^n\}$. If $U_n\ne0$ and $\left|U_n\right|$ is powerful, then $\log E_n<2324+136\log\mathrm{rad}(2D)$; if $\left|V_n\right|$ is powerful, then $\log E_n<2371+77\log\mathrm{rad}(2D)$.

**Theorem 7.6 (neighbouring full numbers, preprint theorem).** Assume the Gaussian comparison. If of the consecutive positive integers $c,c+1$ one is 2-full and the other 3-full, then $c+1<e^{624}$. More generally, if distinct positive integers $c_2,c_3$ are 2-full and 3-full respectively, then $\max(c_2,c_3)<e^{624}\left|c_2-c_3\right|^{1100/17}$.

**Theorem 7.7 (short blocks, preprint theorem).** Assume the Gaussian comparison. For $3\le k\le12$, every product of $k$ consecutive positive integers has a simple prime. For $k=3$ the case $2\le x\le3.6\times10^{17}$ of $(x-1)x(x+1)$ has been verified unconditionally; for $4\le k\le12$ the statement holds unconditionally when the last integer is at most $4\times10^{20}$.

**Theorem 7.8 (binomial coefficients, preprint theorem).** Assume Theorem 2.1 and Lemma 2.4 of [385-4](#/papers/385-4) on the one-mark stable data given in the original. (1) For $N\ge k\ge3$, $\log\left(\frac{B}{P(B)}\right)<\frac{16}{3}\sqrt{k-1}\log(8N)$, where $B=\frac{N!}{k!(N-k)!}$. (2) For $N\ge2k$ and $k\ge13$ there is a prime $p>k$ with $v_p(B)=v_p((N-k+1)\cdots N)=1$. (3) If in addition the Gaussian comparison holds, every product of $k\ge3$ consecutive positive integers has a simple prime. If instead of the Gaussian comparison one assumes Theorem 2 and Lemma 3 of An's manuscript with their numerical bounds, then for $3\le k\le N/2$ such a prime exists except for $(N,k)=(50,3)$, $\frac{50!}{3!\,47!}=140^2$ is the only powerful binomial coefficient in this range, and every product of at least three consecutive positive integers has a simple prime. For $3\le k\le12$ and $N\le10^{15}$ the statement on binomial coefficients holds unconditionally.

**Remark 7.9.** The original has further main results: reductions of the Goormaghtigh equation under two hypotheses, the number of non-Wieferich primes, simple primes of $a^{2n}-b^{2n}$ for even exponents, densities of simple primitive divisors of Lucas sequences in rank classes (one of them assuming only rational abc), and an exclusion with uniform starting point 5 under an explicit truncated radical hypothesis. They are not stated one by one here.

*Sketch of proof (Theorem 7.2, part 2).*

1. **Construction.** Let $A,J,C$ be pairwise coprime, one the sum of the other two, with $A,C$ 11-full, $J$ powerful and $H=\log\max(A,J,C)$. Take signed integers $X,Y$ with $\left|X\right|=A$, $\left|Y\right|=J$, $Y-X=C$, then $x^2=X$, $y^2=Y$, $u^2=y+x$, $v^2=y-x$, $r=u/v$. The set $\{\pm r,\pm r^{-1}\}$ is stable under Galois action and inversion and avoids $0,\pm1$.
2. **Archimedean bound.** The parallelogram identity and concavity of $t^{2/3}$ give $\left|u\right|^{2/3}+\left|v\right|^{2/3}\le2e^{H/6}$.
3. **Local scores.** At $p\mid A$, $r^2-1=2x/(y-x)$ gives depths $(m,m-1)$ with $m=v_p(A)/2\ge11/2$; averaging over the short and long flags gives a local score at least $0.22447v_p(A)$ minus small corrections at $2,3$. At $p\mid C$ and at other primes there are only bounded losses.
4. **Height contradiction.** The cyclic comparison of OpenAI's Lean library (Theorem 1.7 of [Equations in perfect powers](#/read/power-equations) combined via `global_of_spectral` and `localBridge`) gives $0.22447\log A\le \max\{H/6,10\}+3.595$. If $C\le A$ and $A\ge2^{93}$, the left side exceeds the right, a contradiction. For $A=a^n$, $C=b^n$, $J=a^n\pm b^n$ with $n\ge11$, $A,C$ are 11-full, so $J$ is not powerful when $a^n\ge2^{93}$.
5. **Finite certificates.** For $11\le n<32$ and $a^n<2^{93}$, each of the 65,313 coprime triples gets, for both signs, a simple prime with a Lucas primality certificate; for $n\ge32$ an earlier census up to $2^{128}$ is used. Everything is checked in Lean.

*Sketch of proof (other theorems).* Since $(a^n+b^n)^2-(a^n-b^n)^2=4(ab)^n$, if one of $a^n\pm b^n$ is powerful its square is 4-full and can be placed where the three-truncated-radical inequality requires $Δ_3$ to vanish, so the height is bounded. Lucas sequences are handled the same way via $V_n^2-DU_n^2=4Q^n$. The height bound yields an exponent bound (for example $n\le449$ for $2^n\pm1$ under the Gaussian comparison), and for each smaller exponent an explicit simple prime is exhibited; this step is an unconditional finite computation. Theorem 7.8 adapts An's method of assigning prime powers to positions, controlling the powerful part of binomial coefficients under the one-mark comparison.

**Conditions and checks.** Part 2 of Theorem 7.2 uses only the cyclic comparison proved in OpenAI's Lean library and finite certificates; version 2 of the original comes with a Lean archive (Zenodo 10.5281/zenodo.25386476), and it belongs to the first class of Remark 1.6. The other theorems assume part of Hypothesis 7.1 or the one-mark comparison of 385-4 and belong to the second class; Hypothesis 7.1 comes from 2612.02710, and the original states that the Lean proof of Beal does not cover these comparisons. The full form of Theorem 7.8 also relies on An's third-party manuscript. The original declares that part of the content was checked by a human.

**Source.** Santiago Pineda Montoya, Hexagon 2612.03045v2, 16 December 2026, [https://hexagonmath.org/2612.03045v2](https://hexagonmath.org/2612.03045v2).

## Large primes of bounded multiplicity in products of progressions

**Problem.** Let $d\ge1$, $k\ge4$, $\gcd(n,d)=1$, $T_i=n+id$, $I_k=\{0,\ldots,k-1\}$, $D(S)=\prod_{i\in S}T_i$, $D_k=D(I_k)$, and let $P^+(N)$ be the largest prime factor of $\left|N\right|$. A prime larger than $k$ divides at most one term, and its multiplicity in the product is a local obstruction to $D_k$ being a perfect power. Can one find a prime factor larger than $k$ of bounded multiplicity?

**Hypothesis 8.1 ($ℋ_L$).** $L\in\{4,5\}$. The dihedral comparison of Theorem 1.6 of [Equations in perfect powers](#/read/power-equations) holds on the profile $a_L=2\cdot𝟏_{[1,2)}+𝟏_{[2,L)}$ with constants $f_5=-0.256040$, $f_4=-0.320000$, including the local tests listed in 385-1. $L=5$ is the original profile of 385-1; $L=4$ shortens the single-layer interval and needs another instance of Theorems 2.1 and 3.3 of 385-4.

**Theorem 8.2 (preprint theorem).** Let $n>0$, $P^+(D_k)>k$, and assume $ℋ_L$. Then there is a prime $p>k$ with $1\le v_p(D_k)\le m_L-1$, where $m_5=24$ and $m_4=21$. In particular, if $D_k=bY^\ell$ with $P^+(b)\le k$ and $\ell\ge2$, then $\ell<m_L$.

**Theorem 8.3 (signs and deleted terms, preprint theorem).** Let $k$ be sufficiently large, $S\subseteq I_k$ with $\left|S\right|\ge0.995k$, and $n$ of either sign. If $P^+(D(S))>k$, then under $ℋ_L$ there is a prime $p>k$ with $1\le v_p(D(S))<m_L$.

**Theorem 8.4 (under rational abc, conditional theorem).** Assume rational abc, and fix an integer $m\ge6$ and $\rho\le1$ with $\rho>3(m-1)/(m(m-3))$. For sufficiently large $k$, the conclusion of Theorem 8.3 holds with $m_L$ replaced by $m$ and $\left|S\right|\ge \rho k$.

**Corollary 8.5 (conditional theorem).** Assume rational abc and fix $\rho\ge9/20$. For sufficiently large $k$, every nonzero product $D(S)$ with $\left|S\right|\ge \rho k$ is either $k$-smooth or has a prime factor larger than $k$ of multiplicity exactly 1. When $M=\max\left|T_i\right|\le k^{3-\delta}$ (fixed $\delta>0$) this holds unconditionally.

*Sketch of proof.* In a primitive sum such as $T_{j-1}+T_{j+1}=2T_j$ all three terms may have simple primes, so the conclusion of Beal's theorem cannot be quoted directly. The original prices these primes one by one with the dihedral comparison: giving positive weight to the short flag among the six flags lowers the cost of small primes even when a prime occurs only once, which yields an estimate for a single primitive sum (Lemma 3.1 of the original). The existence of a large prime gives a lower bound for the largest term. Summing over the centres by parity, the prime estimates of Rosser–Schoenfeld handle intermediate lengths; for longer progressions smooth terms are removed and the estimate is applied again to the cofactor after removing one large prime power. The signed case uses Roth's theorem on bounded blocks. The argument under rational abc starts from the same combinatorial choice, performs a separate radical computation and uses a second-moment estimate for small primes.

**Conditions and checks.** Theorems 8.2 and 8.3 assume $ℋ_L$; the original points out that the Lean formalization does not prove these two instances and that it does not invoke the conclusion of Beal's theorem on three perfect powers. Theorem 8.4 and Corollary 8.5 assume only rational abc. The original declares that part of the content was checked by a human and makes no formalization claim.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02708v1, 16 December 2026, [https://hexagonmath.org/2612.02708v1](https://hexagonmath.org/2612.02708v1).

## Small multiplicities in homogeneous cyclotomic values

**Problem.** Let $a,y$ be coprime integers with $0<\left|y\right|<a$, $N_n=a^n-y^n$, $F_n(a,y)=N_n/(a-y)$. Can one find in $F_n$ a prime factor of multiplicity 1 or 2, and require it to be primitive, that is, with the order of $a/y$ modulo $\ell$ exactly $n$?

**Hypothesis 9.1 ($𝒟$).** The dihedral single-point comparison of [385-1](#/papers/385-1) (applied pointwise via Theorem 3.3 of [385-4](#/papers/385-4)) holds on the profile $2\cdot𝟏_{[1,2)}+𝟏_{[2,5)}$ with $Φ_D<-0.256040$, together with the mean-height identity and local gain rules of 385-1.

**Theorem 9.2 (preprint theorem).** Assume $𝒟$ and $n\ge12$. There is a prime $\ell$ with $\ell\nmid a-y$ and $v_\ell(F_n(a,y))=v_\ell(N_n)\in\{1,2\}$. If $n=2^im$ with $m$ odd and $\varphi(m)/m>10/11$, one may also require the order of $a/y$ at $\ell$ to be $n$.

**Theorem 9.3 (product bound at prime indices, preprint theorem).** Assume $𝒟$ and let $p\ge13$ be prime. Let $R_p$ be the product of the primes $\ell\nmid ay$ of order $p$ with $1\le v_\ell(N_p)\le2$, and $L_p$ the product of those of order $p$ with $v_\ell(N_p)\ge4$. Then $0.235\log R_p>D_p\log a+0.0364\log L_p-0.520$, where $D_p=p(0.146745+0.04202-1/6)-0.235-\eta_p$, $\eta_{13}=0.034$, and $\eta_p=0.031$ for $p\ge17$.

**Theorem 9.4 (short progressions, conditional theorem).** Assume rational abc. Fix $c>0$ and let $L(x)=\log\log\log x$. Let $ℐ$ be an arithmetic progression in $(x/2,x]$ of length $H\ge cL(x)$ whose difference is coprime to its first term, and let $P_n(a,y)$ be the product of the primes of order $n$ with $v_\ell(N_n)=1$. Then for each $\epsilon>0$, all but $o(H)$ of the $n\inℐ$ satisfy $\left|\log P_n(a,y)/(\varphi(n)\log a)-1\right|\le \epsilon$ simultaneously for all admissible $(a,y)$.

*Sketch of proof.* Theorem 9.2 first keeps the primes of multiplicity 1 or 2 in $N_n$ and then extracts the cyclotomic factor. At a prime index $p$ the only possible orders are $1$ and $p$; for $p\ge17$ it suffices to place $a^p$ and $N_p$ in one dihedral comparison (Proposition 3.2 of the original, with a finite check). For $p=13$ a second comparison bounds $\left|y\right|/a$, leaving two finite ranges. Odd composite lengths extract the quotient indexed by one prime factor; even length $2k$ uses $a^k+y^k$. Finally the product of proper cyclotomic factors is bounded and the order is raised to $n$, which gives the condition on $\varphi(m)/m$. Theorem 9.4 uses no dihedral input: by rational abc the non-squarefree part of $N_n$ satisfies $\log(N_n/\mathrm{rad}(N_n))\le(\epsilon n+2)\log a+O_\epsilon(1)$, and the product of simple primes of order $n$ differs from $Φ_n(a,y)$ by at most twice this part.

**Conditions and checks.** Theorems 9.2 and 9.3 assume $𝒟$; the original states that they do not assume Beal's theorem or the single-base repunit theorem of 385-1, and that the Lean proof of Beal does not cover the analytic estimates used here. For $y=1$ the statement on multiplicity 1 or 2 is contained in Theorem 8.1 of 385-1. Theorem 9.4 assumes only rational abc. The original also has index-by-index results under a varying-field radical inequality, not stated here.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02704v1, 16 December 2026, [https://hexagonmath.org/2612.02704v1](https://hexagonmath.org/2612.02704v1).

## Simple primes of repunits

**Problem.** For an integer $a\ge2$ let $N_n(a)=1+a+\cdots+a^{n-1}$. The examples $N_3(18)=7^3$, $N_4(7)=20^2$, $N_5(3)=11^2$ show that $N_n(a)$ can be powerful for $n\le5$. From which length on does $N_n(a)$ have a simple prime for every base?

**Definition 10.1.** For $k\ge2$ let $W_k(a)$ be the product of the odd primes $p$ with $\mathrm{ord}_p(a)=k$ and $v_p(a^k-1)=1$. Let $\alpha_8=1.006$ and $\alpha_n=1.25+0.192(n-9)$ for $n\ge9$.

**Theorem 10.2 (preprint theorem).** For all integers $a\ge2$ and $n\ge7$ there is an odd prime $p$ with $v_p(N_n(a))=1$ and $p\nmid a-1$. For $n\ge9$ both signs satisfy $P(a^n\pm1)>a+1$.

**Theorem 10.3 (signed powers, preprint theorem).** Let $x>y\ge1$ be coprime and $n\ge8$. Then $P(x^n\pm y^n)>e^{-4.8}x^{\alpha_n}$; for $y=1$ the factor $e^{-4.8}$ can be replaced by $e^{-2.8}$.

**Theorem 10.4 (length 7, preprint theorem).** For every integer $a\ge2$ there is a prime $p$ with $\mathrm{ord}_p(a)=7$ and $v_p(N_7(a))=1$. Hence $W_7(a)\ge29$. Every $a\ge2$ satisfies $W_7(a)>(a/(4\cdot10^{10}))^{1/8}$; for $2\le a<4\cdot10^{10}$, $W_7(a)>1$ follows from a finite sieve.

**Corollary 10.5.** Every integer $a\ge2$ satisfies $W_7(a)>a^{4/61}$.

*Proof.* Write $W=W_7(a)$ and $X=4\cdot10^{10}$. By Theorem 10.4, $W\ge29$ and $W^8>a/X$. Since $29^{29}>X^4$,

$$W^{61}=W^{29}(W^8)^4>29^{29}\left(\frac{a}{X}\right)^4>a^4 .$$

Taking 61st roots gives the claim. ∎

**Theorem 10.6 (length 6, preprint theorem).** If $a\ge2$ and $a$ or $a-1$ is powerful, then $N_6(a)$ and $N_7(a)$ both have simple primes.

*Sketch of proof.*

1. **From signed bounds to repunits.** $a^n-1=(a-1)N_n(a)$. The simple primes of $a^n-1$ dividing $a-1$ have product at most $a-1$; since $P(a^n-1)>a+1$ (Theorem 10.3 for $n\ge9$), at least one simple prime lies outside this set, and dividing by $a-1$ does not change its multiplicity. It is odd, since $2\mid a^n-1$ implies $2\mid a-1$. This uses Lemma 1.2(ii).
2. **Height argument for signed powers.** Apply the single-point spectral inequality of [385-4](#/papers/385-4) (Theorem 3.3) to six marked points with profile $𝟏_{[1,5)}+𝟏_{[7/4,7/2)}$, $R=38/35$, relative measure of the second layer $r=5/19$. For $p\ge5$, $p\nmid x$ and $v_p(C)=1$ the local quantity is $d=-1/2$; each double slot contributes $-1/2$, which together is exactly the term of $p$ in $-r\log P(C)$. The main terms $(n/6)\log x$ cancel on both sides, leaving a coefficient of $\log P(C)$ greater than 1.
3. **Length 8.** Factor $x^8-y^8$ first, then use two quartic substitutions.
4. **Length 7.** Using the independent-order inequality (Theorem 10.2) and the coefficient transformation (Lemma 10.3) of [385-4](#/papers/385-4), let four points use the same direction at the four embeddings of the real cyclotomic field and impose the local conditions jointly, giving $W_7(a)>(a/X)^{1/8}$.
5. **Finite range.** For $a<X$, first remove 7, then for each $p\le X^{6/5}$ remove the full prime powers dividing squarely. If no simple prime is left, the remaining primes all exceed $X^{6/5}$, so there are at most four counted with multiplicity, and a powerful remainder must be a square or a cube; both are tested.

**Conditions and checks.** The original says "we prove" and does not list the upstream results as hypotheses, but the proof takes as input Theorems 3.3, 10.2 and Lemma 10.3 of [385-4](#/papers/385-4) and Lemmas 4.1, 4.2 of [385-1](#/papers/385-1), all unformalized preprint theorems, so the theorems of this section belong to the second class of Remark 1.6. The original declares that no part was checked by a human, and there is no formalization.

**Source.** Junru Li, Hexagon 2612.03509v1, 17 December 2026, [https://hexagonmath.org/2612.03509v1](https://hexagonmath.org/2612.03509v1).

## Spectral height bounds for Kummer shifts

**Problem.** For integers built from high prime powers, such as $A=2^n$, $n!$, $a^n$, bound the cases where $A\pm1$ is powerful, and estimate the largest prime factor of $n!\pm1$.

Let $Δ_{12}^{>3}(A)=\sum_{p\mid A,\ p>3}(1-v_p(A)/12)_+\log p$, $\mathrm{rad}_{>3}(A)=\prod_{p\mid A,\ p>3}p$, and let $P^+$ denote the largest prime factor.

**Theorem 11.1 (master inequality for Kummer shifts, preprint theorem).** Assume Theorem 3.5 and Lemmas 15.8–15.12 of [385-2](#/papers/385-2). Let $A\ge2$, $\varepsilon\in\{1,-1\}$, $B=A-\varepsilon\ge1$, $z^{12}=\varepsilon A$. Compare over $F=\mathbb{Q}(\sqrt3)$ using the coordinates and 12 targets of Section 15 of 385-2. If the multiplicities in $B$ satisfy the original's stability condition, then the total gain from the prime factors of $B$ of multiplicity at least 2 (at least 2 for $p=3$, at least 4 for $p=2$), minus $R$ times the sum of local defects, is at most $R(\frac{1}{6}\log A+O(1))$; the defect is $(1-v_p(A)/12)_+$ at $p>3$, $p\mid A$, and 0 at other $p>3$. The original gives all constants: on the optimal interval $b_*=1+\sqrt{5/8}$, if $B$ is powerful and has neither of the primes $2,3$, then $A_*\log B\le C_0+R_*Δ_{12}^{>3}(A)+o(1)$, where $R_*=8b_*/3-1/b_*\approx4.2164$, $A_*/R_*=5/6-\sqrt{5/8}$, $C_0\approx13.5553$.

**Corollary 11.2 (Brocard's problem, preprint theorem).** Under the same premise: (1) for $n\ge1.5\times10^8$ neither $n!-1$ nor $n!+1$ is powerful; (2) the positive integer solutions of $n!+1=m^2$ are only $(4,5)$, $(5,11)$, $(7,71)$.

**Corollary 11.3 ($2^n\pm1$, preprint theorem).** Under the same premise, $2^n-1$ is powerful if and only if $n=1$, and $2^n+1$ if and only if $n=3$.

**Corollary 11.4 (factorial form of Erdős problem 977, preprint theorem).** Under the same premise, for both signs $\liminf_{n\to\infty}P^+(n!\pm1)/(n\log n)\ge(5-\sqrt{10})/9\approx0.2042$, and $\log P(n!\pm1)$ has the same lower-limit bound. For $n\ge48$, $P(2^n\pm1)\gg2^{(5-\sqrt{10})n/9}$.

**Corollary 11.5 (preprint theorem).** Under the same premise: (1) for each nonzero integer $k$, $n!+k$ is powerful for only finitely many $n$. (2) If $A$ is $m$-full with $m\ge8$ and $A-\varepsilon$ is powerful, then $A$ is less than $10^{2429},10^{178},10^{103},10^{76},10^{63}$ for $m=8,9,10,11,12$; hence there are only finitely many $(a,n)$ with $a\ge2$, $n\ge8$ and $a^n\pm1$ powerful. (3) If $A-1$ or $A+1$ is powerful, then $A<\max(10^{20},e^{156.35}\mathrm{rad}_{>3}(A)^{23.3843})$.

*Sketch of proof.*

1. **Kummer coordinate instead of a Chebyshev cover.** 385-2 compares on $z^6-z^{-6}=2i(N/D)$, which introduces a square root, so every simple prime of $N^2-D^2$ brings a defect $1/2$. Here $z^{12}=\varepsilon A$ and $z^{12}-1=\varepsilon B$ need no auxiliary square root, primes $p>3$ with $p\nmid A$ are completely unramified, and there is no defect even when $v_p(B)=1$. The split height is $\frac{1}{12}\log A+\frac{1}{2}\log(1+A^{-1/6})$.
2. **Active places.** For $p>3$ and $m=v_p(B)\ge2$, Hensel's lemma puts $z$ $p$-adically close to a unique 12th root of unity, at depth $m$ with first-order coefficient depth $m-1$, and Lemma 15.10 of 385-2 gives the gain $mJ_m\log p$.
3. **Inactive places.** Comparing the first-order term of $z^{12}$ in the canonical lift of $\varepsilon A$ gives the defect $(1-v_p(A)/12)_+$ at $p\mid A$ (with extra shifts $1/2$ and $1$ at $p=3,2$).
4. **Factorials.** For $n\ge39$, $2,3\nmid n!\pm1$. From $v_p(n!)\ge \lfloor n/p\rfloor$, summing by ranges gives $Δ_{12}^{>3}(n!)\le \frac{11}{12}\vartheta(n)-\frac{1}{12}\sum_{j=2}^{12}\vartheta(n/j)$ with $\vartheta$ the Chebyshev function. By the Rosser–Schoenfeld estimates the right side is at most $0.76164852n$ for $n\ge1.5\times10^8$, while $\log B\ge n(\log n-1)$, so the master inequality fails. Squares are powerful, and the remaining $8\le n<1.5\times10^8$ are checked by a C program that verifies $n!+1$ is a quadratic nonresidue modulo at least one of 36 consecutive primes.

**Conditions and checks.** The original states that all conclusions assume Theorem 3.5 and Lemmas 15.8–15.12 of [385-2](#/papers/385-2) and that the author does not claim to have verified that theorem independently. Numerical constants and finite exclusions are rechecked by accompanying programs. The original comes with a Lean prototype that formalizes the algebraic identities, the defect simplifications and the derivations from the master inequality to the corollaries; the bridge from `OAI.NumberTheory.Beal.Spectral` in Lean ($F=\mathbb{Q}$) to Theorem 3.5 of 385-2 ($F=\mathbb{Q}(\sqrt3)$) is not completed. Corollary 11.2(2) has the same conclusion as Hexagon 2612.02559 (see Section 13 of [Alternative proofs and conditional routes](#/read/alternative-routes)), under different premises. The original declares that all content was checked by a human.

**Source.** Minh Khoa Pham, Hexagon 2612.03202v1, 17 December 2026, [https://hexagonmath.org/2612.03202v1](https://hexagonmath.org/2612.03202v1).

## A cubic abc bound without constants

**Problem.** Prove a power bound without a multiplicative constant for all abc triples. Baker's explicit conjecture would give $c<\mathrm{rad}(abc)^{7/4}$; the largest known quality $\log c/\log\mathrm{rad}(abc)$ is about $1.6299$, attained by $2+3^{10}\cdot109=23^5$.

**Theorem 12.1 (preprint theorem).** Every coprime triple of positive integers $a+b=c$ satisfies $c<\mathrm{rad}(abc)^3$.

**Proposition 12.2 (small range, unconditional).** There is no triple with $c<2^{64}$ and $c\ge \mathrm{rad}(abc)^3$.

**Proposition 12.3 (large range, preprint theorem).** There is no triple with $c\ge2^{1200}$ and $c\ge \mathrm{rad}(abc)^3$.

*Sketch of proof.* Write $R=\mathrm{rad}(abc)$, $H=\log c$, and assume $a\le b$.

1. **Small range.** A counterexample has $R\le2642245$. Order the three terms by radical as $r\le t\le v$; pairwise coprimality gives $rt^2\le R$. Enumerate coprime squarefree $r,t$ and all positive powers of their prime factors, take the third term as sum or difference, and compute its radical by trial division. In total 501,840,487 pairs are checked with no counterexample. This step uses no spectral input.
2. **Large range.** Let $U^{12}=a/c$ or $-a/b$ and use Theorems 2.1, 3.3 and 10.2 of [385-4](#/papers/385-4) on the degree-12 cyclic cover over $\mathbb{Q}(\sqrt3)$. In the high band four rational functions of $U$ are measured instead, for example $Y=U(13+11U^{12})/(11+13U^{12})$; they come from diagonal Padé approximants of $T^{-1/12}$ and raise the contact orders with the 12 target lines to $3,5,7,9$. The original proves a new three-layer local estimate controlling the measured terms, and uses Frobenius congruences at split and inert primes to recover part of the spectral cost on shared input columns. The asymptotic slope is about $2.94385<3$, which absorbs all fixed terms for $c\ge2^{1200}$.
3. **Intermediate range.** For $2^{64}\le c<2^{1200}$, three spectral comparisons (one mixing a dihedral and a cyclic cover) give integer constraints on prime multiplicities, which are enumerated exactly with continued fractions and two-dimensional lattice reduction; the five searches leave no unresolved case.

**Conditions and checks.** The original takes as input Theorems 2.1, 3.3, 10.2 and Lemmas 2.2, 2.4, 10.3 of 385-4, local computations of [385-1](#/papers/385-1) and the 12 targets of Section 15 of [385-2](#/papers/385-2), used as stated; it belongs to the second class of Remark 1.6. Numerical inequalities and finite searches are certified by programs in exact arithmetic; the local lemma, the use of Frobenius congruences and the reduction of the intermediate range to finite searches are proved only in the text, without machine checking, and there is no formalization. The original explicitly claims no exponent below 3. The abstract starts the large range at $2^{1200}$, while a corollary of the original and its metadata comment say the same argument already works from $2^{1064}$; the two do not conflict, and the main proof uses $2^{1200}$. The original declares that no part was checked by a human.

**Source.** Quanxi Ju, Hexagon 2612.03879v1, 18 December 2026, [https://hexagonmath.org/2612.03879v1](https://hexagonmath.org/2612.03879v1).

## Explicit tower bounds for rational abc

**Problem.** Theorem 1.4 gives a six-level tower bound for $c$ when $\mathrm{rad}(abc)\le c^{1-\delta}$. Can the tower height be lowered under specified external inputs?

Let $T_0(u)=u$, $T_{h+1}(u)=2^{T_h(u)}$, $R=\mathrm{rad}(abc)$, $H=\log c$.

**Theorem 13.1 (common deletion of excess multiplicities, preprint theorem).** For coprime positive integers $a+b=c$ write $(x_0,x_1,x_2)=(a,b,c)$. Let $\theta=\pi^2/3-49/16$. For each integer $r\ge2$ there are an integer $D_r$ depending only on $r$ with $\left|D_r-\theta r\right|<5$, a set $E\subseteq\{2,\ldots,r\}$ with $\left|E\right|=r-D_r$, positive integers $w_i$ and pairwise coprime positive integers $u_{i,e}$ such that $x_i=w_i\prod_{e\in E}u_{i,e}^{\,e}$ and $\sum_{i}\sum_{e\in E}(e-1)\log u_{i,e}\ge \frac{r-1}{r+1}(\log(abc)-\log R)$. Here $0.22736813<\theta<0.22736814$.

**Theorem 13.2 (conditional threshold, preprint theorem).** Assume the two intermediate statements "binary elimination" and "general arithmetic vanishing" of the Alpöge–Anonymous–Claude Lean project on rational abc, extended as in the original to arbitrary finite coordinate sets. Then for each integer $j\ge10$ every triple satisfies $c<\max\{T_3(U_*(j)),R^{j/(j-1)}\}$, where $U_*(j)=\frac{6\cdot1.267824}{\log2}j+3\log_2j+\log_2(3.14\cdot10^{12}j+4.60\cdot10^{14})$. In particular $R\le c^{41/42}$ implies $c<T_3(525.495)$.

**Theorem 13.3 (periodic packet transport, preprint theorem).** Assume the generated span theorem and the price theorem of OpenAI's abc project as external theorems. If $0<\delta<1$ and $\log R\le(1-\delta)H$, then $c<T_3(𝒰)$, with $𝒰$ given by an explicit formula of the original, and $\log_2𝒰=\frac{20r_{\min}}{\delta\log2}+3\log_2(1/\delta)+O(1)$, $r_{\min}\approx1.2678$. In particular, for $\delta=1/42$, $c<T_4(1561)$.

**Theorem 13.4 (identity for two truncations).** Over any field let $F_j=G_j+C_j+I_j$, $1\le j\le n$. For integers $d,e\ge0$ let $Q$ be the sum of the coefficients of $u^iv^j$ ($i\le d$, $j\le e$) in $\bigotimes_{\ell}(G_\ell+uC_\ell+vI_\ell)$. For disjoint $S,T$ let $P_{S,T}$ be the ordered tensor taking $C$ on $S$, $I$ on $T$ and $F$ elsewhere. Let $b_d(0)=1$, $b_d(h)=0$ for $1\le h\le d$, and $b_d(h)=(-1)^{h+d}\frac{(h-1)!}{d!\,(h-1-d)!}$ for $h>d$. Then $\bigotimes_jF_j-Q=-\sum b_d(\left|S\right|)b_e(\left|T\right|)P_{S,T}$, the sum over disjoint pairs with $\left|S\right|+\left|T\right|>0$.

*Sketch of proof.* Both papers follow the route of [383-1](#/papers/383-1): construct on Witt vectors auxiliary forms with high directional and power orders in all three coordinate charts, "transport" many simultaneous local conditions into one integer tensor, and compare with the price theorem. Theorem 13.1 is elementary: each valuation is priced only on its part exceeding 1, and a shifted lattice shared by all primes together with a bounded-variation estimate deletes about $\theta r$ of the $r$ exponent coordinates while keeping a common lower bound. 2612.03176 combines this deletion with a local count of sixteen simultaneous reflections, separating the exponent ceiling from the number of factors a particular triple needs, which gives Theorem 13.2. 2612.03188 uses transport with two periodic colours instead; channels share a stretch of path before separating, and the rank loss on the shared path need not pay for the label table; Theorem 13.4 lets the common and individual errors be truncated separately.

**Conditions and checks.** Theorems 13.1 and 13.4 are unconditional elementary results. Theorem 13.2 assumes two intermediate statements of the Alpöge–Anonymous–Claude project (see [The other route](#/read/claude-line)); the original states that MIT's checks of the original statements do not cover the modifications made here. Theorem 13.3 assumes two external theorems of the [383-1](#/papers/383-1) project; the original states that it did not compile the external proofs independently and did not formalize its own argument. For comparison, Theorem 1.4 with $\epsilon=1/41$ gives the threshold $\mathrm{tow}_6(42\cdot10^{15})$. Both papers declare that part of the content was checked by a human.

**Source.** Santiago Pineda Montoya, Hexagon 2612.03176v1 and 2612.03188v1, 17 December 2026, [https://hexagonmath.org/2612.03176v1](https://hexagonmath.org/2612.03176v1), [https://hexagonmath.org/2612.03188v1](https://hexagonmath.org/2612.03188v1).

## Full terms in sparse progressions and sieves

**Problem.** How many terms of a primitive arithmetic progression are $m$-full outside a fixed finite set $S$ of primes? Denote this number by $Q_m(S)$ and put $s=\left|S\right|$.

**Theorem 14.1 (conditional theorem).** Assume rational abc. For $m\ge4$ let $\beta_m=\max_{2\le s'\le m}\frac{s'-1}{s'm+s'(s'-1)/2}$ and $\theta_m=\max\{\frac{1}{m},\frac{2m\beta_m}{m-3+2m\beta_m}\}$. Then uniformly for primitive signed progressions $Q_m(S)\ll_{m,S,\epsilon}k^{\theta_m+\epsilon}$; in particular $Q_4(S)\ll k^{12/23+\epsilon}$.

**Theorem 14.2 (uniform remainder, conditional theorem).** Assume Theorem 1.5 in every dimension, or the truncated Vojta inequality on $(\mathbb{P}^1)^r$ specified in the original. Fix $m\ge2$. Then $Q_m(S)$ equals the main term given in the original plus $O_{m,\epsilon}(e^{\epsilon s}k^{1/(m+1)+\epsilon})$, and the exponent $1/(m+1)$ cannot be reduced in this one-term formula. If $s\le A\log k$, the maximum of $Q_m(S)$ over primitive progressions of length $k$ is $C_{m,S}k^{1/m}+O(k^{1/(m+1)+\epsilon})$ (with the main term multiplied by $2^{1-1/m}$ when signs are allowed), and every maximizer has difference 1 for sufficiently large $k$.

**Theorem 14.3 (unconditional).** For sufficiently large $X$, uniformly for $m\ge3$ and $y$ with $16\mid y^m$ and $y^m\le8X$, there are $\gg X/(\log X)^3$ primes $X<q\le2X$ such that $x^4-q^4=Py^m$ with $x=q+y^m/4$, $P$ squarefree, $2\le \Omega(P)\le10$, and the least prime factor of $P$ at least $X^{1/15}$.

**Conditions and checks.** Theorem 14.1 assumes only rational abc; Theorem 14.2 assumes Theorem 1.5 in all dimensions or the truncated Vojta inequality, and the original states that neither the specializations nor the deductions have been formally checked. Theorem 14.3 is a two-dimensional sieve result and unconditional. Theorem 14.2 overlaps the results of Section 2: Section 2 determines the exact maximum, while here an asymptotic formula with remainder and a form allowing exceptional primes are given; the two papers each declare independence. The original also has results on 7-full values of $x^2+y^3$ and descents on cyclotomic curves, not stated here.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02751v1, 16 December 2026, [https://hexagonmath.org/2612.02751v1](https://hexagonmath.org/2612.02751v1).

## Diophantine tuples with varying exponents

**Problem.** Let $M(n)$ be the largest possible size of a set $A$ of positive integers such that $ab+n$ is a positive perfect power for any two distinct elements $a,b$ of $A$, the exponent being allowed to depend on $a,b$.

In the two-set version one takes two finite sets of positive integers such that $ab+n$ is a positive perfect power for every cross pair $a,b$ (the sets may overlap, and coinciding entries count); $M_{\mathrm{bi}}(n)$ is the supremum of the size of the smaller set, and $M_*(n)=\max(M(n),M_{\mathrm{bi}}(n))$. Let $E(n)=\max_{p\mid n}v_p(n)$ (0 for $n=\pm1$), $s_K(n)=#\{p:v_p(n)>K/2\}$, $D(n)=\max_{p\mid n}\omega(v_p(n))$.

**Theorem 15.1 (conditional theorem).** Assume the truncated Vojta inequality on $(\mathbb{P}^1)^5$ with boundary $0,1,\infty$ in each factor, in the form $\frac{39}{40}H\le R+C$ ($H$ the sum of the heights of the five points, $R$ the logarithm of the joint radical), and a uniform bound for the number of rational points on curves of genus 2. Then $M(n)\ll(1+\pi(2E(n)))^2$, and $M_{\mathrm{bi}}(n)$ has the same bound; moreover, for each integer $K\ge4$, $M_*(n)\ll\pi(K)^2+200^{s_K(n)}$, in particular $M(n)\ll\pi(K)^2+200^{s_K(n)}$.

**Theorem 15.2 (conditional theorem).** Assume truncated Vojta inequalities on products of any fixed dimension, and uniformity in genera 5 and 10 (or genus 2 alone). Then for each $\epsilon>0$, $M(n)+M_{\mathrm{bi}}(n)\ll_\epsilon(1+D(n))^{1+\epsilon}$, and hence $\max_{1\le \left|n\right|\le X}M(n)=(\log\log X)^{1+o(1)}$.

**Conditions and checks.** The upper bounds rely on the stated truncated Vojta and uniformity hypotheses; the lower constructions are unconditional. The five-dimensional truncated inequality of Theorem 15.1 is Theorem 1.5 with $m=5$, $\rho=1/40$. The original makes no formalization claim.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02762v1, 16 December 2026, [https://hexagonmath.org/2612.02762v1](https://hexagonmath.org/2612.02762v1).

## Prime orders near sums of factorials

**Problem.** Erdős problem 1108 asks whether the sums of distinct factorials with positive indices contain only finitely many powerful numbers.

**Theorem 16.1 (conditional theorem).** Assume the truncated Vojta inequality for the four lines $UVW(U+V+W)=0$ in the plane and in the corresponding curve case. Let $1\le m<n$ with $n\to\infty$, $X=Am!$, $Y=Bn!$, $F=X+Y+C$ with nonzero integers $A,B,C$, $\log\left|AB\right|=o(n)$, and no nonempty zero subsum of the three terms. Put $H=\log(n!)$. Then $\log P_{>n}(F)\ge H-2\log\left|C\right|-o(H)$. In particular, for fixed $\epsilon>0$ and sufficiently large $n$, $\left|F\right|$ is not powerful when $0<\left|C\right|\le(n!)^{1/2-\epsilon}$.

**Theorem 16.2 (conditional theorem).** Fix $k\ge1$ and assume truncated Vojta inequalities through dimension $k$. For $F=\sum_{j=0}^{h}\varepsilon_jn_j!$ with $1\le n_0<\cdots<n_h=n$, $0\le h\le k$, $\varepsilon_j=\pm1$, only finitely many such lists make $\left|F\right|$ powerful; along any sequence with $n\to\infty$ and $n_0=o(n)$, $\liminf\log P_{>n}(F)/\log(n!)>0$.

**Conditions and checks.** Both theorems assume the specified cases of the truncated Vojta inequality, which the original keeps as hypotheses independently of any assessment of OpenAI's external proof. The original also has unconditional results: an upper bound for the number of digit strings in a window of factorial digits landing in a polynomial image, a weighted recurrence for primes of a given order in sparse factorial expansions, and an exhaustive search through $86!$ finding exactly 19 distinct perfect powers among sums of distinct positive-index factorials (all known). The original states that the unrestricted problem 1108 remains open.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02765v1, 16 December 2026, [https://hexagonmath.org/2612.02765v1](https://hexagonmath.org/2612.02765v1).

## Primitive sums and progressions that are 4-full away from 2 and 3

**Problem.** Corollary 7.3 of [385-1](#/papers/385-1) excludes primitive sums of three 4-full terms. In the sum $u+w=2v$ coming from a progression $u,v,w$, the coefficient 2 may give the prime $2$ multiplicity one, and removing a common factor may remove a power of $2$, so that corollary does not apply directly to progressions. Once the multiplicities of the primes $2,3$ are left free, which primitive sums and primitive progressions remain?

**Definitions needed.** Let $S$ be a set of primes. A positive integer $x$ is $k$-full outside $S$ if $v_p(x)=0$ or $v_p(x)\ge k$ for every prime $p∉S$; $x=1$ is allowed. Write $S_0=\{2,3\}$. Let $A_S(k)$ be the supremum of the lengths of primitive progressions (first term and difference coprime positive integers) of positive integers $k$-full outside $S$, and $A_S^\infty(k)$ the supremum of the lengths attained infinitely often. For a positive integer $N$ let $F(N)=\prod p^{4-v_p(N)}$ over the primes with $p\ge5$ and $1\le v_p(N)\le3$; it is the least positive multiplier making $N$ 4-full outside $S_0$. Put $G=0.10729$, $\Delta=G-1/12$ and $\eta=1/(8\Delta)<5.218$.

**Hypothesis 17.1 (comparison and local estimates on the degree-twelve cover).** Hypothesis 2.1 of the source: the height comparison on the degree-twelve cover of Sections 3–7 of [385-1](#/papers/385-1) (whose global input is the specialization in Section 4.1 of 385-1 of the absolute spectral height inequality and its extension to unrestricted weights at nonrational marks in Theorems 2.1 and 3.3 of [385-4](#/papers/385-4)), together with the local estimates specified in the source.

**Theorem 17.2 (conditional preprint theorem).** Assume Hypothesis 17.1. The primitive positive sums $a+b=c$ with $a\le b$ and $abc$ 4-full outside $S_0$ are exactly $(a,b,c)=(1,1,2),(1,2,3),(1,3,4),(1,8,9)$. The subcase $v_3(abc)∉\{1,2\}$ has a separate shorter proof and gives only $(1,1,2)$.

**Theorem 17.3 (conditional preprint theorem).** Assume Hypothesis 17.1. The increasing primitive three-term progressions of integers 4-full outside $S_0$ are exactly $(1,2,3)$, $(2,3,4)$ and $(2,9,16)$. For every $k\ge4$: $A_S(k)=2$ for $S=\varnothing,\{2\},\{3\}$ and $A_S(k)=4$ for $S=S_0$; all four sets have $A_S^\infty(k)=2$. The conclusion for $S\subseteq\{2\}$ uses only the shorter proof of Theorem 17.2.

**Theorem 17.4 (explicit height bound, conditional preprint theorem).** Assume Hypothesis 17.1. Every primitive positive sum $a+b=c$ satisfies $c<2^{b_0}F(abc)^\eta$, with $b_0$ taken from the table below. Every increasing primitive three-term progression $u,v,w$ satisfies $w<2^{77.11}F(uvw)^\eta$.

| $b_0$ | $v_3(abc)=0$ or $\ge3$ | $v_3(abc)=2$ | $v_3(abc)=1$ |
|---|---|---|---|
| $v_2(abc)=1$ | $52$ | $68$ | $77$ |
| $v_2(abc)\ge2$ | $41$ | $58$ | $66$ |

**Remark 17.5.** Under the same height hypothesis the source also gives a short proof at multiplicity 19 that avoids the finite searches; under rational $abc$ it removes Sikora's quadratic spread restriction for factors at least three; and it shows that, for elliptic curves over $\mathbb{Q}$ with full rational two-torsion, the condition that the denominator be 8-full outside $2,3$ selects exactly four $j$-invariants.

*Sketch of proof.*

1. Choose one term of the primitive sum as the measured term $A$, write $A=B+C$ with signs on the other two, and take the twelve marks determined by $t^4=-B/C$ on the degree-twelve cover $X$ of Definition 2.2 of [Chapter 21](#/read/beal-theorem).
2. The leading height coefficient $1/12$ of the cover lies below the local rate $G$ of a prime occurring exactly four times. The source quantifies this discrepancy for smaller multiplicities and keeps the contribution of $2$ and $3$ bounded whatever their multiplicities, which gives Theorem 17.4; the factor $F(abc)^\eta$ comes from primes of multiplicity below four.
3. A finite search below the height bound follows. Separating cases by the term divisible by 2 and the term divisible by 3 makes the search accessible to exact integer arithmetic; Propositions 5.1 and 5.3 of the source check these finite ranges independently of the height comparison, giving Theorem 17.2.
4. For a primitive progression $u,v,w$, the sum $u+w=2v$ becomes primitive after removing at most one common factor $2$, and its terms are still 4-full outside $S_0$; Theorem 17.2 then gives Theorem 17.3.

**Conditions and checks.** All three theorems and the global exclusions of Section 6 of the source assume Hypothesis 17.1, and so do the search ranges in the classification proofs. The source states that Beal's assertion itself and Corollary 7.3 of 385-1 serve only as background, and that the Beal Lean proof described in the Family 385 Lean documentation does not certify this spectral input. The accompanying computational material (Zenodo) checks the height cutoffs and all finite searches, with a full retest of 566,004,318,658 candidate pairs; none of these programs establishes the spectral input. This book has not obtained the TeX source; the section was written against the PDF text of v1, and the computations were not rerun.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02697v1, 2026-12-16, [https://hexagonmath.org/2612.02697v1](https://hexagonmath.org/2612.02697v1).

## Summary

The sections share one sequence of steps: write the cases to be excluded as a primitive sum or a family of fractions and read the multiplicity of a prime factor as a depth of approximation to a rational target; push the total of these depths below the height with the joint radical inequality, a spectral height comparison or rational abc, which bounds the height; and enumerate the finite range. Simple primes matter because a prime of multiplicity 1 contributes only a negative first-order term in the two-layer local quantities, and in the comparison it appears exactly in the form $-r\log P$.

| Theorem | Upstream theorems relied on | Condition type |
|---|---|---|
| Lemmas 1.2, 1.3 | none | unconditional |
| Theorems 2.2–2.7 | Theorem 1.5 ($m=1,6$), checked in Lean | assumes preprint theorems |
| Theorems 3.2–3.4, Corollary 3.5 | cyclic comparison of the Beal Lean library | unconditional (Lean-checked) |
| Theorems 4.1–4.5 | Theorem 1.5 ($m=2$) | assumes preprint theorems |
| Theorem 5.1 | 385-4 Theorem 10.2, Lemma 10.3 | assumes preprint theorems |
| Corollaries 5.2, 5.3 | Theorem 5.1 with third-party searches and tables | further hypotheses |
| Theorem 6.1 | 385-2 Theorems 1.1, 3.5, 15.3 etc., 13 Lean premises | assumes preprint theorems |
| Theorem 7.2, part 2 | cyclic comparison of the Beal Lean library | unconditional (Lean-checked) |
| Theorem 7.2 parts 1, 3, Theorems 7.3–7.7 | Hypothesis 7.1 (instances of 385-4 Theorems 2.1, 10.2) | assumes preprint theorems |
| Theorem 7.8 | 385-4 one-mark comparison, Gaussian comparison or An's manuscript | further hypotheses |
| Theorems 8.2, 8.3 | Hypothesis 8.1 (385-1 dihedral comparison) | assumes preprint theorems |
| Theorem 8.4, Corollary 8.5 | rational abc | further hypotheses |
| Theorems 9.2, 9.3 | Hypothesis 9.1 (385-1, 385-4 Theorem 3.3) | assumes preprint theorems |
| Theorem 9.4 | rational abc | further hypotheses |
| Theorems 10.2–10.6, Corollary 10.5 | 385-4 Theorems 3.3, 10.2; 385-1 Lemmas 4.1, 4.2 | assumes preprint theorems |
| Theorem 11.1 to Corollary 11.5 | 385-2 Theorem 3.5, Lemmas 15.8–15.12 | assumes preprint theorems |
| Proposition 12.2 | none | unconditional |
| Theorem 12.1, Proposition 12.3 | 385-4 Theorems 2.1, 3.3, 10.2; local computations of 385-1, 385-2 | assumes preprint theorems |
| Theorems 13.1, 13.4 | none | unconditional |
| Theorem 13.2 | two intermediate statements of the Alpöge–Anonymous–Claude project | further hypotheses |
| Theorem 13.3 | span and price theorems of the 383-1 project | assumes preprint theorems |
| Theorem 14.1 | rational abc | further hypotheses |
| Theorem 14.2 | Theorem 1.5 in all dimensions or truncated Vojta | further hypotheses |
| Theorem 14.3 | none | unconditional |
| Theorems 15.1, 15.2 | truncated Vojta and uniformity in genus | further hypotheses |
| Theorems 16.1, 16.2 | specified cases of truncated Vojta | further hypotheses |
| Theorems 17.2–17.4 | Hypothesis 17.1 (385-1 degree-twelve comparison, 385-4 Theorems 2.1, 3.3) | further hypotheses (preprint theorems assumed) |
