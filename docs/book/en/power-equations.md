# Equations in perfect powers

This chapter shows how the two-layer local quantities, the absolute spectral height inequality and Beal's theorem are used on other Diophantine equations involving perfect powers. The arguments in all sections share three steps. First choose a cover, which turns a solution into an algebraic point of the projective line together with its fibre. Then use the two-layer local quantities to measure how closely the fibre points approach rational targets and compare with the height; this excludes high multiplicities of prime factors or confines the solution to a finite range. Finally treat the finite range by exhaustive search, congruence sieves or Runge certificates. The chapter depends on Sections 1 and 2 of [Chapter 16](#/read/spectral-height-def) for heights and two-layer quantities, and on the absolute spectral height inequality of [Chapter 17](#/read/absolute-height-inequality) and Beal's theorem in [Chapter 21](#/read/beal-theorem); the translation from divisibility to approximation is in Section 4 of [Chapter 5](#/read/heights). All logarithms in this chapter are natural.

## Preliminaries

This section collects the definitions and known results used in several sections. At a finite place $v\mid p$ write $\mathrm{v}=\nu_v/\log p$, the valuation with $\mathrm{v}(p)=1$; $\nu_v$ and the weights $n_v$ are as in Definition 1.1 of [Chapter 16](#/read/spectral-height-def). $\zeta$ denotes a primitive cube root of unity.

**Definition 1.1 (primitive sums and full numbers).** Three pairwise coprime nonzero integers with $T_1+T_2+T_3=0$ form a primitive sum, also written $A=B+C$, and we put $M=\max_i|T_i|$, $H=\log M$. A nonzero integer $N$ is $k$-full if every prime factor of $|N|$ occurs with multiplicity at least $k$; by convention $1$ is $k$-full for every $k$. In the Eisenstein integers $\mathbb{Z}[\zeta]$ fullness and coprimality refer to orders at prime ideals. For a nonzero integer $N$ and $k\ge1$ put

$$Δ_k(N)=\sum_{p\mid N}\max\left(1-\frac{v_p(N)}{k},0\right)\log p.$$

$N$ is $k$-full if and only if $Δ_k(N)=0$. $Δ_k$ measures how far $N$ is from being $k$-full; we call it the $k$-defect.

**Definition 1.2 (covers and Kummer coordinates).** A primitive sum $A=B+C$ corresponds to the rational point $x=-B/C$ of the projective line. A prime $p$ divides $B$, $C$ or $A$ exactly when $x$ is $p$-adically close to $0$, $\infty$ or $1$. Take a rational map $\psi$ of degree $m$; the fibre above $x$ consists of $m$ algebraic points counted with multiplicity. If $\psi$ sends a set of rational points to $0,1,\infty$, then closeness of $x$ to these values becomes closeness of the fibre points to those rational points, which are called **flags** or **targets**. A map of the form $U^m=x$ is a Kummer cover and $U$ a Kummer coordinate.

**Definition 1.3 (two covers with six flags).** Put $P_U=[1-U:\zeta-\zeta^2U]$.

1. The **sextic Kummer cover** $C_6$: $U^6=x$.
2. The **dihedral cover** $D$: $r^2=-B/C$, $U^3=(1+r)/(1-r)$, also of degree 6.

Both use the six rational lines $P_\omega$ with $\omega^6=1$ as flags. The three with $\omega^3=1$ are short, the three with $\omega^3=-1$ long. With squared norm $(2/\sqrt3)(|a|^2+|b|^2+\mathrm{Re}(a\bar{b}))$ at infinity and the maximum norm at finite places, the short and long flags have heights

$$S_0=\frac{1}{2}\log 2-\frac{1}{4}\log 3,\qquad S_1=\frac{1}{2}\log 2+\frac{1}{4}\log 3.$$

These follow by substituting the primitive rows $(0,1),(1,-1),(1,0)$ of the short flags and $(2,-1),(1,1),(1,-2)$ of the long flags. On $C_6$, when $x$ is close to $1$ the coordinate $U$ is close to a sixth root of unity, so a fibre point is close to a flag; on $D$ the short flags lie over $B=0$ and the long flags over $C=0$.

**Lemma 1.4 (nonrationality).** If $|U|\ne1$, then $P_U$ is not a rational point.

*Proof.* If $(\zeta-\zeta^2U)/(1-U)=q\in\mathbb{Q}$, then $U=(q-\zeta)/(q-\zeta^2)$. Since $\zeta^2=\bar{\zeta}$ and $q$ is real, numerator and denominator have the same modulus, so $|U|=1$. If the ratio is $\infty$, then $U=1$. Both cases contradict $|U|\ne1$. ∎

On $D$, when $BC<0$ the number $r$ is real and nonzero and $|U|^3=|1+r|/|1-r|\ne1$; on $C_6$, $|U|\ne1$ whenever $|x|\ne1$. Hence the marks on both covers are nonrational, and the version of the [absolute spectral height inequality](#/read/absolute-height-inequality) without the mass restriction applies.

**Definition 1.5 (isolated-layer gains).** Fix a finite place $v\mid p$ and a point $P$ of the fibre. Take a unimodular integral basis $(\alpha,\beta)$ with $[\alpha]$ the chosen flag, write $P=[\alpha+s\beta]$, and take $c\le\mathrm{v}(s)$ and $d\le \min(c,\mathrm{v}(\partial s))$, where $\partial$ is the first-order coefficient of Definition 2.2 in [Chapter 16](#/read/spectral-height-def). An order profile $a(z)$ is a step function with values $0,1,2$, and $R=∫ a(z)dz/z^2$. For a weight $w\ge0$ and flag height $S$ put

$$I_1(t)=\min\left(\frac{t}{2},c-\frac{t}{2}\right),\qquad I_2(t)=\min(t,d,2c-t),\qquad g_v=\frac{1}{R}\left(∫ I_{a(z)}(wz)\frac{dz}{z^2}-Sw\right).$$

Here $I_0=0$. $I_1$ is the pivot when only the first layer is read, $I_2$ when two layers are read. The Beal paper uses two profiles: $a_D$ equals 2 on $[1,2)$ and 1 on $[2,5)$, with $R=13/10$; $a_X$ equals 2 on $[1,4)$, with $R=3/2$.

**Theorem 1.6 (dihedral height comparison, preprint theorem).** Let $A=B+C$ be a primitive sum of integers with $|A|\le \min(|B|,|C|)$. At each finite place $v$ choose target rates $r_{v,B},r_{v,C}$ constant on the fibre, put $\gamma_v=r_{v,B}\mathrm{v}(B)+r_{v,C}\mathrm{v}(C)$ and $\lambda_v=\gamma_v-\mathrm{avg}(g_v+\delta_v)$, where avg is the mean over the six fibre points of $D$ and $\delta_v$ is a finite height correction that can be nonzero only at $2$ and $3$. Then

$$\sum_p\sum_{v\mid p}n_v\gamma_v\log p<\frac{H}{6}+R_D+\frac{1}{4}\log 3-0.256040+\sum_p\sum_{v\mid p}n_v\lambda_v\log p.$$

Here $\theta=|A|/M$, $R_D=\frac{1}{2}\log Z$, and $Z$ is the unique positive root of $Z^3=3\theta^{2/3}Z+4-2\theta$.

*Sketch of proof.* The first step is the mean-height formula: the mean height of the six fibre points of $D$ equals $H/6+\frac{1}{4}\log 3+R_D$ minus corrections at $2$ and $3$, where $H/6$ comes from the two root extractions in $r^2=-B/C$ and $U^3$. The second step applies to each fibre point the version of the [absolute spectral height inequality](#/read/absolute-height-inequality) without mass restriction, [Theorem 3.3 of 385-4](#/papers/385-4), which is available by Lemma 1.4, giving $\sum n_vg_v\log p\le h(P)+Φ$ with $Φ<-0.256040$ computed from the profile $a_D$. The third step averages over the fibre and substitutes the first step. The statement and proof are in [Sections 3 and 4 of 385-1](#/papers/385-1). On the second cover $X$ the same inequality holds with $H/12$ in place of $H/6$ and constant $-0.31891$.

**Theorem 1.7 (one-band spectral inequality, Lean theorem).** Let $E/\mathbb{Q}$ be a totally imaginary finite Galois extension and $X\in\mathcal{O}_E^2$ a nonzero row. At $v\mid\ell$, a jet is a map $D$ with $|D(u+z)-D(u)-D(z)|_\ell\le \max(|u|_\ell,|z|_\ell)$ and $|D(uz)-uD(z)-zD(u)|_\ell\le|u|_\ell|z|_\ell$. At each finite place take rows $\alpha_v,\beta_v$ forming a matrix in $\mathrm{SL}_2(\mathbb{Z})$ and put $t_v=\det(\alpha_v,X)/\det(X,\beta_v)$; take reals $w_v,c_v\ge0$ and $d_v\le c_v$, zero outside finitely many places, with $\nu_v(t_v)\ge c_v$ and $\nu_v(Dt_v)\ge d_v$ for all jets, and require some $\rho>1/2$ such that every nonzero $Z\in E^2$ has $\sum_vn_v\frac{w_v}{2}\epsilon_v(Z)\ge\rho$, where $\epsilon_v(Z)$ is $-1$ if $\det(\alpha_v,Z)=0$ and $1$ otherwise. Take an integral matrix $L$ over $\mathcal{O}_E$ with two columns, last two rows zero and a row $\tau(X)$ for each $\tau$; put $Q_\sigma=\mathrm{Id}+\sigma(L)^*\sigma(L)$, let $J$ be the mean of $\frac{1}{2}\log\det Q_\sigma$ over the complex embeddings, $\delta_v=-\log\max_i|X_i|_v$, $S_v$ the mean of $\frac{1}{4}\log\det Q_\sigma+\frac{1}{2}\log(\alpha_v Q_\sigma^{-1}\alpha_v^t)$, and $\psi_v=∫_1^2\min(uw_v,2c_v-uw_v,d_v)du/u^2$. Then

$$\sum_{v\nmid\infty}n_v(\psi_v+\delta_v-w_vS_v)\le\frac{1}{2}J+\log 2+2\theta,\qquad 2\theta=-\gamma-\log(2\pi)+2\log 2.$$

Here $\gamma$ is Euler's constant. This is the theorem `OAI.NumberTheory.Beal.Spectral.inequality` of OpenAI's Beal Lean library, in its form on the band $[1,2)$; the restatement above follows the draft cited in Section 2. The library uses it, together with a chain of cyclic height inequalities, for the formal proof of Beal's theorem.

**Remark 1.8 (three kinds of premise).** Theorem 1.7 is checked in Lean, but it is not Theorem 2.1 or 3.3 of [385-4](#/papers/385-4). The Lean documentation of Family 385 states that its proof of Beal's theorem takes another route and formalizes neither the absolute spectral height inequalities of the paper, nor Theorem 1.6, nor Theorems 1.2 and 1.3 of [385-1](#/papers/385-1). The drafts in this chapter therefore fall into three kinds: those using only inequalities checked in Lean (Sections 2, 3 and 5); those assuming unformalized theorems of the OpenAI preprints; and those adding further hypotheses. Beal's theorem itself (Theorem 1.1 of [385-1](#/papers/385-1)) is formalized in that Lean library.

**Lemma 1.9 (jets of integers).** For every nonzero integer $m$ and every jet $\partial$ at $p$, $\mathrm{v}(\partial m)\ge \max(0,v_p(m)-1)$.

*Proof.* The product estimate at $(0,0)$ and $(1,1)$ gives $\partial0=0$ and $|\partial1|_p\le1$. The sum estimate for $1+(-1)$ and repeated addition of $\pm1$ give $|\partial m|_p\le1$ for every integer $m$, which is the case $r=v_p(m)\le1$. If $r\ge2$, write $m=pu$; by induction $\mathrm{v}(\partial u)\ge r-2$. Both $p\partial u$ and $u\partial p$ have valuation at least $r-1$, and the error in the product estimate has valuation at least $r$, so $\mathrm{v}(\partial m)\ge r-1$. ∎

**Lemma 1.10 (Runge certificates).** Let $P\in\mathbb{Z}[X,Y,W]$ and suppose that along some real branch the integer solutions are given by convergent series in a parameter $w\in(0,U]$ with $P=\sum_{b\ge\ell}c_bw^b$, $c_\ell\ne0$. If for some $K$, with $L=|c_\ell|U^\ell$ and $F$ equal to $\sum_{\ell<b\le K}|c_b|U^b$ plus a bound at $w=U$ for the part $b>K$, one has $F<L$ and $L+F<1$, then the part of the branch with $w\in(0,U]$ contains no integer solution.

*Proof.* Put $\rho=w/U\in(0,1]$. Then $|P-c_\ell w^\ell|\le\rho^{\ell+1}F$, so $0<\rho^\ell(L-\rho F)\le|P|\le\rho^\ell(L+\rho F)<1$. At an integer solution $P$ would be a nonzero integer of absolute value less than 1, a contradiction. ∎

The classical Runge method gives conditions for such polynomials to exist: if the branches of a plane curve at infinity are not all conjugate over $\mathbb{Q}$, one can build an integral polynomial tending to zero on some branch, so the integral points are finite and effectively computable. Sections 4 and 5 apply this idea to systems with bounded exponents.

## Fermat's equation over cyclotomic fields

**Problem.** For an odd prime $p$, show that $x^p+y^p=z^p$ has only trivial solutions in the cyclotomic field $\mathbb{Q}(\zeta_p)$.

For a number field $K$ write $d_K=[K:\mathbb{Q}]$ and $D_K=d_K^{-1}\log|\mathrm{disc}(K)|$. $h$ is the absolute logarithmic projective height with the maximum norm at every place. A point with all three coordinates nonzero is called nontrivial.

**Theorem 2.1 (Fermat over cyclotomic fields, preprint theorem).** For every odd prime $p$, if $x,y,z\in\mathbb{Q}(\zeta_p)$ satisfy $x^p+y^p=z^p$, then $xyz=0$.

**Theorem 2.2 (height bound over totally real and CM fields, preprint theorem).** Let $K$ be a totally real or CM field, $m\ge2$, and $P=(x:y:z)$ a nontrivial $K$-point of $x^m+y^m=z^m$. Then

$$\left(\frac{m}{75}-4\right)h(P)<D_K+\frac{1}{2}\log d_K+15.$$

**Corollary 2.3 (preprint theorem).** Let $K/\mathbb{Q}$ be a finite abelian extension unramified at $3$. If $x^m+y^m=z^m$ has a nontrivial $K$-point, then $m<11550+750D_K+375\log d_K$. In particular, if $K=\mathbb{Q}(\zeta_N)$ with $3\nmid N$, then $m<11550+1125\log N$.

*Sketch of proof.*

1. Write $H=mh(P)$ and arrange the three terms as $A=B+C$; let $L_B$ be the total approximation depth of $B$ at the finite places. Using the CM involution to choose a ratio $s$ and looking at $s\bar{s}$, one can order the terms so that $L_B\ge H-2h(P)-\log 2$.
2. For a point $Q$ over a totally imaginary field $F$ avoiding the three rational directions $(1,0),(0,1),(1,-1)$, choose at each finite place a direction and a $c_v$ not exceeding the approximation depth, and put $C_*=\sum n_vc_v$; then $\frac{9}{25}C_*\le h(Q)+D_F+\frac{1}{2}\mathrm{rad}_F(T)+\frac{1}{2}\log n+7$. This step takes $w_v=2c_v/3$, picks a small integral representative by Minkowski's theorem, builds a matrix containing the rows $N(1,0),N(0,1),N(1,-1)$ and applies Theorem 1.7; the jets are bounded through the local different.
3. Apply the dihedral cover $D$ to $B$: $r^2=-B/C$, $U^3=(1+r)/(1-r)$, $Q=[1-U:\omega-\omega^2U]$. Then $h(Q)\le H/6+\frac{4}{3}\log 2$, locally $C_*\ge\frac{1}{2}L_B-\frac{3}{2}\log 3$, and the ramification loss is controlled by transitivity of the different.
4. After combination the coefficient of $H$ is $\frac{9}{50}-\frac{1}{6}=\frac{1}{75}$; rearranging gives Theorem 2.2.
5. For abelian fields unramified at $3$, a Frobenius congruence gives $h(P)\ge\frac{1}{4}\log\frac{3}{2}>\frac{1}{10}$ for nontrivial points; inserting this into Theorem 2.2 gives Corollary 2.3.
6. For $p\ge30000$, Corollary 2.3 would require $p<11550+1125\log p$, which fails. For $p<30000$ a finite computation applies: the Kummer–Hilbert theorem for regular primes, Kolyvagin's criterion for the first case and Sweeney's criterion for the second case. The computation covers 3244 odd primes, 1273 of them irregular, with largest auxiliary prime 4534109.

**Conditions and verification.** The only spectral input is the Lean Theorem 1.7; the authors state that its module is among those replayed independently at MIT. The proofs and computations of the paper are not formalized. The paper declares that it is primarily AI-generated and that no part has been checked by a human.

**Source.** Chung Pang Mok, Huimin Zheng, Hexagon 2612.02640v1, 16 December 2026, [https://hexagonmath.org/2612.02640v1](https://hexagonmath.org/2612.02640v1).

## Beal's equation in the Eisenstein integers

**Problem.** Solve $a+b=c$ in $\mathcal{O}=\mathbb{Z}[\omega]$ ($\omega^2+\omega+1=0$) where all three terms are perfect powers and $a,b$ are coprime. The unit $\epsilon=-\omega^2=e^{i\pi/3}$ gives the solution $\epsilon^{k+1}+\epsilon^{k-1}=\epsilon^k$, so the conclusion can only be that all three terms are units.

**Theorem 3.1 (conditional theorem, preprint theorem).** Assume [Theorem 1.3 of 385-1](#/papers/385-1), that primitive sums of 4-full Eisenstein integers satisfy $H<37.54$ and $M<2^{55}$. If $a,b,c\in\mathcal{O}$ are nonzero, $a,b$ are coprime, and each term is an $e$-th power for some $e\ge4$ (the $e$ may differ between terms), then $a,b,c$ are units.

**Theorem 3.2 (exponents at least 7, preprint theorem).** Let $x,y,z\in\mathcal{O}$ be nonzero and pairwise coprime, $p,q,r\ge7$, and $x^p+y^q=z^r$. Then $x,y,z$ are units and $(x^p,y^q,z^r)$ is one of the 12 ordered unit solutions of the form $(\epsilon^{k+1},\epsilon^{k-1},\epsilon^k)$ or $(\epsilon^{k-1},\epsilon^{k+1},\epsilon^k)$.

**Example 3.3.** The conclusion fails when exponent 3 is allowed: $(1+2\omega)^2=-3$, so $1^q+2^3=(1+2\omega)^4$ for every $q$. Since $2$ is prime in $\mathcal{O}$, $2^3$ is not 4-full, so this does not contradict Theorem 3.1.

*Sketch of proof (Theorem 3.2).* First, the author's Lean file proves two statements on top of OpenAI's Lean library: all three terms have norm at most $2^{147}$, and if $x$ is not a unit then $p<93$. Second, all three terms lie in a set $P$ with 8426971 elements (units and the $k$-th powers of non-units with $7\le k\le92$ and norm at most $2^{147}$). Third, a GPU search with four additive hashes tests 17753471024398 pairs; the survivors are checked exactly on the CPU, giving 1031 solutions, of which the coprime ones are exactly the unit solutions.

*Sketch of proof (Theorem 3.1).* By the assumed theorem all three norms are below $2^{110}$, so a non-unit term has exponent at most 69. The solutions are split into seven regions according to the exponents the terms admit. Four regions are searched directly over pairs. In the other three, two terms have exponent 4 or 5, and three factorization lemmas apply: for two fifth powers $x+y=\epsilon5^ac^K$; for two fourth powers on opposite sides $y\pm x=\epsilon_\pm2^{a_\pm}c_\pm^K$; on the same side a descent in $\mathbb{Z}[\zeta_{12}]$, which has class number one, gives $x^2+iy^2=\delta G^K$.

**Conditions and verification.** Theorem 3.2 rests on the two Lean-checked statements and on an unformalized GPU search, for which the paper lists controls, mutation tests and independent recomputation as evidence. Theorem 3.1 assumes Theorem 1.3 of [385-1](#/papers/385-1), which is not formalized. The author's Lean file also proves the bound $2^{270}$ on the norms for exponents at least 4, but no search to that bound was made, so Theorem 3.1 remains conditional. The paper declares that all parts were checked by a human.

**Source.** Clayton Iggulden-Schnell, Hexagon 2612.02744v1, 16 December 2026, [https://hexagonmath.org/2612.02744v1](https://hexagonmath.org/2612.02744v1).

## Jeśmanowicz's equation on right triangles

**Problem.** Let $a,b,c$ be a primitive Pythagorean triple and $n\ge1$. Does $(an)^x+(bn)^y=(cn)^z$ have only the positive solution $x=y=z=2$? Other solutions are called exceptions.

**Definition 4.1 (signature).** Put $t=\max(x,y)$, $s=\min(x,y)$, let $d,e$ be the primitive legs carrying $t,s$, and call $(s,z,t)$ the signature. The full sides $X=nd$, $Y=ne$, $W=nc$ satisfy

$$X^2+Y^2=W^2,\qquad X^t+Y^s=W^z,\qquad 1\le s\le t.$$

**Theorem 4.2 (effective finiteness, preprint theorem).** For each integer $Z\ge1$, the exceptions with $z\le Z$ form an effectively computable finite set.

**Theorem 4.3 (exponents at most 8, preprint theorem).** There are no exceptions with $z\le8$, with no restriction on the common factor $n$.

**Proposition 4.4 (preprint theorem).** If an exception has $s<z$, put $k=t/(2z-t)$; then $1<k<z-s+1$ and $k$ is not an integer. If $n=1$, moreover $k<z-s$.

**Corollary 4.5 (preprint theorem).** For fixed $1\le s<z<t$, the solutions of the system above in totally positive algebraic integers have absolute height bounded effectively, independently of the number field.

**Hypothesis 4.6 (D and D⁺).** D means: for the primitive sums obtained when $s<z$ after removing the common power of $n$, Theorem 1.6 and the local estimates of Sections 3 to 6 of [385-1](#/papers/385-1) hold, for either ordering of $B,C$. D⁺ means: the same comparison and local estimates also hold for the primitive sums with $s>z$, with the smaller leg power as the unmeasured term.

**Theorem 4.7 (conditional theorem, preprint theorem).**

1. If $n>1$, then D implies that $(2,2,2)$ is the only solution.
2. If $n=1$, D excludes exceptions with $s\le2$; Beal's theorem and D together give uniqueness for every $n$; the primitive case with all three exponents even needs only Beal's theorem.
3. D⁺ gives uniqueness for every $n$ without a separate appeal to Beal's theorem.

*Sketch of proof.*

1. Elementary reductions: $X+Y>W$ and size comparisons give $2\le z<t<2z$; $s=z$ is impossible (lifting the exponent); $s>z$ forces $n=1$.
2. When $s<z$, divide by $n^s$ and split $e$ into coprime factors $e_1e_2$; this gives $e_2^s=n^{z-s}$ and the primitive sum $e_1^s+d^tn^{t-z}=c^z$. The small term $A=e_1^s$ carries no factor of $n$.
3. Bounded exponents: on the positive branch with $s<z<t$ one has $X\sim W^{z/t}$ and $Y\sim W$, and the degree of the branch exceeds the number of conjugates detected by the leading term; this is the dimension condition of Runge's method and gives Theorem 4.2. For $W\le2^{16}$ a direct check is made, and for larger $W$ the certificates of Lemma 1.10. Two uniform exclusions remove 58 of the 114 signatures, and each of the remaining 56 needs one certificate; this gives Theorem 4.3.
4. Under D, applying Theorem 1.6 to the primitive sum of step 2 in the first ordering gives $z\le19$; enumeration removes $c\le10^6$ in the primitive case with $s\le2$ and $c\le20000$ for multiples, and the remaining signatures all fall under Theorem 4.3. The primitive case with $s\ge3$ is handled by Beal's theorem or by D⁺.

**Conditions and verification.** Theorems 4.2 and 4.3, Proposition 4.4 and Corollary 4.5 use no spectral input; Theorem 4.3 is computer-assisted. Theorem 4.7 lists D and D⁺ as additional hypotheses: the author notes that the Lean proof of Family 385 does not cover the spectral theorems involved. Beal's theorem is formalized in that Lean library. The paper declares that some parts were checked by a human.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02700v1, 16 December 2026, [https://hexagonmath.org/2612.02700v1](https://hexagonmath.org/2612.02700v1).

## Jeśmanowicz's conjecture from the cyclic height inequality

**Problem.** The same equation as in the previous section, now without Hypothesis D. The draft of this section keeps the elementary reductions of the previous section (Definition 4.1 and steps 1 and 2 of its sketch) and its Runge construction, and replaces Theorem 1.6 by the cyclic height inequality of the Lean library. The point is that in the new estimate the contribution of the common factor $n$ is paid at once, without ordering prime by prime.

**Theorem 5.1 (Jeśmanowicz's conjecture, preprint theorem).** Let $X,Y,W$ be positive integers with $X^2+Y^2=W^2$. Then for positive integers $x,y,z$, $X^x+Y^y=W^z$ holds if and only if $(x,y,z)=(2,2,2)$.

**Theorem 5.2 (the part without height estimates, preprint theorem).** Every exception with $z\le12$ satisfies $(s,z,t)=(11,12,13)$ and $W>2^{31}$.

For positive integers $A,B$ put $H_\infty(A,B)=\max(9,\log(A^{1/3}+B^{1/3}))$.

**Lemma 5.3 (sextic fibre form of the cyclic inequality, consequence of a Lean theorem).** Let $A+B=C$ with $A,B$ coprime positive integers, $M\ge3$, and

$$j\le\frac{2}{3}\left(1-\frac{1}{M}\right),\qquad j\le J(M)=\frac{\sqrt{q(1-M^{-2})}(\lambda_++\lambda_-)-2}{q-1},$$

where $\lambda_+=(3/4)^{1/8}$, $\lambda_-=12^{-1/8}$, $q=31/8$. Let $(\tau_p)$ be a finitely supported family of nonnegative reals such that for every prime $p$ and every jet: for $m=A,-B$ and $r=v_p(m)$ one has $\mathrm{v}(\partial m)\ge r-1$ and $\mathrm{v}(\partial m)\ge r-(\tau_p+r/6)$; for $h=v_p(C)$ one has $h=0$ or $h\ge M$, and $\mathrm{v}(\partial C)\ge h-1$. Then $j\log C-\sum_p\tau_p\log p\le H_\infty(A,B)+3.002$.

**Proposition 5.4 (preprint theorem).** Let $A+B=C$ with $A,B$ coprime positive integers and $v_p(C)\ge9$ for every prime $p\mid C$. If a positive integer $E$ satisfies $v_p(AB)\ge6$ whenever $p\mid AB$ and $p\nmid E$, then

$$\frac{11}{24}\log C-\frac{5}{6}\log E\le H_\infty(A,B)+3.002.$$

*Proof.* Take $M=9$ and $j=11/24$ in Lemma 5.3. On one hand $j<\frac{2}{3}\cdot\frac{8}{9}$; on the other $J(9)>0.459>j$. Take $\tau_p=\frac{5}{6}v_p(E)$. For $m=A,-B$, if $r=v_p(m)>0$ then $r\ge6$ or $p\mid E$, and in both cases $\tau_p+r/6\ge1$, so Lemma 1.9 gives the two jet conditions of Lemma 5.3; it also gives the condition for $C$. Summing over $p$ gives $\sum\tau_p\log p=\frac{5}{6}\log E$. ∎

*Sketch of proof (Theorem 5.1).*

1. $z\ge9$ and $s<z$: apply Proposition 5.4 to the primitive sum $e_1^s+d^tn^{t-z}=c^z$ with $E=e$. The primes of $e_1n$ all divide $e$, and a prime of $AB$ not dividing $e$ divides $d$ and occurs in $B$ with multiplicity at least $t\ge10$. This gives $(\frac{11z}{24}-\frac{5}{6})\log c<12.002$ or $(\frac{z}{8}-\frac{5}{6})\log c<3.002+c^{-1/3}$, hence $9\le z\le24$ and $5\le c<65536$, independently of $n$. All scales are then enumerated from $e_2^s=n^{z-s}$; 24089523 comparisons give no equality.
2. $z\ge9$ and $s>z$: then $n=1$; take $E=1$, giving $H<30$; a finite check of 8850 comparisons follows.
3. $z\le8$: a direct check for $W\le65536$; for larger $W$, each of the 114 signatures gets an integral polynomial verified by Lemma 1.10.
4. Theorem 5.2: for $9\le z\le12$ the finite range is pushed to $W\le2^{26}$ up to $2^{31}$, above which 259 ordinary certificates are used; the ten signatures with $(z,t)=(12,13)$ are treated by a congruence sieve and interval estimates, leaving the signature $(11,12,13)$.

**Relation to the previous section.** Both drafts use the same reduction to a primitive sum whose small term carries no common factor. The previous section estimates the local loss at each prime in two orderings and needs Hypothesis D; Proposition 5.4 pays $\frac{5}{6}\log e$ for all primes of $e$ at once, even when $s=1$, so the bounds on $z$ and $c$ do not depend on $n$. This section also extends the pure Runge computation from $z\le8$ to $z\le12$ except for one signature.

**Conditions and verification.** Lemma 5.3 is the sextic fibre case of `Cyclic.Fiber.bound` in the Lean library, whose global hypothesis is supplied from Theorem 1.7 by `global_of_spectral`; an appendix of the paper also derives the needed estimate directly from the local tests. The author states that the specialization to this equation and the computational proof are not formalized; the paper is primarily AI-generated and was not checked by a human.

**Source.** Caiwu Gu, Hexagon 2612.03352v1, 17 December 2026, [https://hexagonmath.org/2612.03352v1](https://hexagonmath.org/2612.03352v1).

## The shuffle equation on Pythagorean triples

**Problem.** Let $a,b,c$ be a primitive Pythagorean triple, $a^2+b^2=c^2$. With the hypotenuse on the left, when does $c^x+b^y=a^z$ have positive integer solutions?

**Theorem 6.1 (conditional theorem, preprint theorem).** Assume Beal's theorem and the dihedral estimate used in Lemma 6.3. Then for positive integers $x,y,z$, $c^x+b^y=a^z$ holds if and only if $c=b+1$ and $(x,y,z)=(1,1,2)$. For even $b$ this is Miyazaki's conjecture; for odd $b$ there are no solutions. Interchanging the legs gives the other shuffle, and the same argument shows that in the primitive case $a^x+b^y=c^z$ has only $(2,2,2)$. The triples with $c=b+1$ are exactly $(a,(a^2-1)/2,(a^2+1)/2)$ with odd $a\ge3$, for example $13+12=5^2$.

**Theorem 6.2 (low-exponent gaps, preprint theorem).** Let $S<L$ and $W$ be the sides of a primitive right triangle with $S^2+W^2=L^2$ or $S^2+L^2=W^2$, $m,n\ge3$, $e\in\{1,2\}$. If $L<2^{14}$ and $n\le10$, or $n\le6$, or $n=7$ and $m\le8$, then $|S^m-L^n|\ne W^e$.

**Lemma 6.3 (height bound for a primitive difference, conditional lemma).** Let $X,Y,D$ be pairwise coprime positive integers with $D=|X-Y|$, $M=\max(X,Y)$, $T=\min(X,Y)$, $125D\le M$, and with $2$ and $3$ dividing $XYD$. Put $r=0.2331$ if $2^{17}D\le M$ and $r=0.2405$ otherwise. Then for every family of gains $(g_p)$ admissible in the sense of the tables of the paper,

$$\sum_p g_p\log p<\frac{1}{6}\log M+r+0.1527\log\frac{T}{M}+\frac{1}{4}\log 3-0.371.$$

**Proposition 6.4 (conditional theorem, preprint theorem).** Under Lemma 6.3, $|S^m-L^n|=W^e$ forces $n\le10$; if $L\ge2^{14}$, then $n\le6$ or $(n,m)=(7,8)$.

*Sketch of proof.*

1. If $z=2$ then $x=1$, and the contradiction $b^2\mid c-1$ gives $y=1$; then $a^2=(c-b)(c+b)$ gives $c=b+1$.
2. If $z\ge3$ and $x,y\le2$, a congruence modulo $a^2$ gives a contradiction; if $x,y\ge3$, the two bases on the left are coprime and Beal's theorem excludes the case.
3. What remains has one exponent at most 2, and the two large powers satisfy $|S^m-L^n|=W^e$ with $n<m<2n$. Proposition 6.4 excludes $n\ge11$ and the related cases under Lemma 6.3; at $2$ it needs one new short test, and the other numerical values checked in Lean come from the cited estimate.
4. Theorem 6.2 treats the rest: for $L<2^{14}$ by a finite check, otherwise by a small-residue argument modulo $W$, and $(n,m)=(5,7)$ by a congruence modulo $W^2$.

**Conditions and verification.** Beal's theorem is formalized in OpenAI's Lean library. Lemma 6.3 is derived from the dihedral estimate of another Jeśmanowicz preprint (its Proposition 4.3 and Lemmas 5.2 and 5.3), which is in turn based on [385-4](#/papers/385-4). The author's Lean file keeps that estimate as the explicit hypothesis `SingleSlot` and checks the integrals, combination rules and the classification under it; the finite part is checked by `decide +kernel`. Theorem 6.2 depends on no preprint. The paper declares that it is primarily AI-generated and was not checked by a human.

**Source.** Ziheng Wang, Hexagon 2612.03401v1, 17 December 2026, [https://hexagonmath.org/2612.03401v1](https://hexagonmath.org/2612.03401v1); the dihedral estimate used is due to Y. Tian, R. Hu, P. Lian, [https://hexagonmath.org/2612.02877v1](https://hexagonmath.org/2612.02877v1).

## The signed Nagell–Ljunggren equation

**Problem.** Write $R_n(x)=1+x+\cdots+x^{n-1}$. Find all solutions of $R_n(x)=y^q$ in integers $|x|,|y|>1$, $n>2$, $q\ge2$, allowing a negative base $x$.

**Hypothesis 7.1 (spectral and local input).** [Theorem 3.3 of 385-4](#/papers/385-4) holds together with its isolated-layer bounds and separation rule; the first-order coefficient rules, the zero-weight bounds for the profile $a_X$ and the cube-root estimate near a sign in Sections 4 to 6 of [385-1](#/papers/385-1) hold.

**Theorem 7.2 (conditional theorem, preprint theorem).** Assume Hypothesis 7.1. Then the solutions of $R_n(x)=y^q$ are exactly

$$(x,y,n,q)=(3,\pm11,5,2),\ (7,\pm20,4,2),\ (18,7,3,3),\ (-19,7,3,3).$$

**Theorem 7.3 (conditional theorem, preprint theorem).** Assume Hypothesis 7.1 and put $u=|x|\ge10^4$.

1. If $n\ge7$ and $\gcd(n,6)=1$, then $R_n(x)$ is not 3-full.
2. If $R_5(x)$ is 5-full, then $\log u<92.206$; if it is 7-full, then $\log u<13.872$.

*Sketch of proof.*

1. Take the sextic Kummer cover $C_6$ at $U^6=x^n$, apply Theorem 3.3 of 385-4 to each of the six points $P_U$ and take the mean (avg), obtaining $\sum_p\log p\sum_{v\mid p}n_v\mathrm{avg}(g_v+\delta_v)\le\frac{n}{6}L+\frac{1}{2}\log(1+u^{-n/3})+\frac{1}{4}\log 3+Φ(a)$ with $L=\log u$. No joint stability of different marks is needed.
2. Two profiles are used: $a_X$ for part 1, and for part 2 a profile keeping a single-layer interval at each end, so that simple prime factors of $x-1$ also count at length five.
3. The Bennett–Levin reduction shows that outside the four known solutions $q$ is odd, the least prime factor of $n$ is at least 5 and $|x|\ge10^4$; hence $R_n(x)$ is 3-full, and Theorem 7.3 leaves only $n=5$.
4. $n=5$: for $q=3$ a norm argument in $\mathbb{Z}[\xi_5]$; for $q=5$ one gets $x-\xi=(a-\xi)\beta^5$ in $\mathbb{Z}[\xi_5]$, and a sieve modulo primes $\ell$ makes $x-a$ divisible by a number larger than $2^{141}$, contradicting the bound of Theorem 7.3; for $q\ge7$ a residue certificate for $y^q<2^{84}$.

**Conditions and verification.** All height bounds assume Hypothesis 7.1; the author states that the Lean proof of Family 385 does not cover these inputs, in particular unrestricted weights for nonrational marks and profiles mixing orders one and two. Local Lean checks cover only two finite results at length five: $R_5(x)\ne y^5$ for $1<|x|<2^{140}$, and $R_5(x)\ne y^q$ for $y^q<2^{84}$, $q\ge7$. The paper declares that it is primarily AI-generated and was not checked by a human.

**Source.** Ziheng Wang, Hexagon 2612.02888v1, 16 December 2026, [https://hexagonmath.org/2612.02888v1](https://hexagonmath.org/2612.02888v1).

## The generalized Fermat equation of signature (2,3,n)

**Problem.** For coprime nonzero integers $x,y$ put $N=x^2+y^3$ with $|N|>1$, $M=\max(x^2,|y|^3,|N|)$ and $H=\log M$. When $N$ is $n$-full or an $n$-th power, bound $H$ and classify the primitive solutions of $x^2+y^3=z^n$.

**Hypothesis 8.1 (two rational comparisons).** [Theorem 2.1 of 385-4](#/papers/385-4) holds for the following two kinds of stable data. (i) The sextic cover of $N/x^2$ with profile equal to 2 on $[1,7/4)$, needed for a single point above. (ii) The rational cover of degree 24 of $x^2/N$, $U\mapsto(27U^{12}-18U^6-1)^2/(64U^6)$, with poles of orders 6 and 18 and profile equal to 2 on $[1,4)$, required for each stable mark separately, with the specified joint tests at $2$ and $3$.

**Hypothesis 8.2 (isolated-layer comparisons).** Keep part (i) of Hypothesis 8.1; require (ii) only with isolated-layer gains (Definition 1.5) at every finite place. It follows from Hypothesis 8.1.

**Theorem 8.3 (main height bound, preprint theorem).** Assume Hypothesis 8.1 and let $N$ be $n$-full. Then for $n=13,14,15,16,17$ and $n\ge18$, $H$ is less than $1980,509,311,232,190,143$ respectively. In particular, a further solution of $x^2+y^3=z^{31}$ would have $2\le|z|\le100$.

**Theorem 8.4 (conditional theorem, preprint theorem).** Assume Hypothesis 8.2. For every integer $n\ge14$ the primitive nonzero integer solutions of $x^2+y^3=z^n$ are exactly $x=\pm3$, $y=-2$, $z^n=1$. Under the same hypothesis, if $x^2+y^3=w^5$ with $\gcd(x,y)=1$, $xyw\ne0$ and $|w|$ 4-full, then $w=1$.

**Proposition 8.5 (unconditional part, preprint theorem).** For coprime nonzero integers $x,y,z$ with $|z|\le10^9$, the equation $x^2+y^3=z^{31}$ has only $(x,y,z)=(\pm3,-2,1)$.

**Theorem 8.6 (bounded descent for fifth powers, preprint theorem).** Let $x^2+y^3=w^5$ with $xyw\ne0$, $\gcd(x,y)=1$, $\max(x^2,|y|^3,|w|^5)<2^{240}$, and $|w|$ 4-full, a square or a cube. Then $(|x|,y,w)=(3,-2,1)$.

**Theorem 8.7 (three truncated radicals, preprint theorem).** Let primitive nonzero integers satisfy $U+V=N$ and assume the sextic comparison and the Gaussian comparison specified in the paper. Then $H<2200+154Δ_2(U)+203Δ_3(V)+216Δ_{11}(N)$. In particular, if $U$ is 2-full, $V$ is 3-full and $N$ is 11-full, then $H<1350$, regardless of signs and prime support; if $N$ is 12-full, then $H<750$.

*Sketch of proof.*

1. On the sextic cover of $N/x^2$ take three short targets; for $n\ge13$ a coefficient $e_n>1/3$ is constructed, and comparison (i) gives $H>3e_nL-3.32469$ with $L=\log|N|$. So a large solution must show strong cancellation between $x^2$ and $y^3$.
2. On the cover of degree 24 of $x^2/N$, exactly six branches give useful contacts at each good prime of $y$. Averaging comparison (ii) gives an upper bound for $0.050045\log|y|^3$ with coefficient $1/24$ on $H$. Combining the two estimates gives Theorem 8.3; the isolated-layer version adds a modulus argument on the roots in the $U^6$ coordinate to cover the two local losses.
3. Finite part: at prime levels the modular reduction of Freitas–Naskręcki–Stoll and trace congruences, with bounded base and no enumeration of $x,y$; exponent 25 is treated through each of the 27 forms of degree twelve in Edwards's parametrization (Theorem 8.6).

**Remark 8.8.** Under a separate joint radical inequality, the paper also bounds the number of ways an integer can be written as a sum or difference of a $k$-full and an $l$-full number, and unconditionally constructs many such representations. These results do not enter Theorem 8.4.

**Conditions and verification.** Theorems 8.3 and 8.4 assume Hypotheses 8.1 and 8.2, which the author lists explicitly as hypotheses, not derived from Beal's theorem, and notes that the Lean proof of Beal does not cover these comparisons. Proposition 8.5 and Theorem 8.6 are independent of all OpenAI hypotheses. Theorem 8.7 also needs a Gaussian comparison at a selected embedding. The paper makes no formalization claim and declares that some parts were checked by a human.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02710v1, 16 December 2026, [https://hexagonmath.org/2612.02710v1](https://hexagonmath.org/2612.02710v1).

## Descent curves for signature (2,3,3n)

**Problem.** A primitive solution of $x^2+y^3=z^{3p}$ imposes several square conditions on one rational parameter, and keeping one of them gives a hyperelliptic curve. This section determines the rational points on these curves and studies covers satisfying several conditions at once.

**Definition 9.1.** For odd $n\ge3$ put $d=(n-1)/2$, $r_j=2\mathrm{cos}(2\pi j/n)$, and

$$f_{n,\pm}(X)=\prod_{j=1}^{d}\left(X+\frac{3}{2\pm r_j}\right),\qquad C_{n,\pm}^{(D)}:Y^2=Df_{n,\pm}(X).$$

The superscript is dropped when $D=1$. The genus is $\lfloor(n-3)/4\rfloor$. The set of exceptional abscissas is $\mathrm{Ex}=\{\infty,0,-3/4,-1,-3/2,-3\}$.

**Spectral hypothesis.** At nonrational marks, the single-interval two-layer comparison on $[1,T)$ (Corollary 3.5 of [385-4](#/papers/385-4) in the form specialized by another follow-up preprint) holds for $T=8/3$, with the first-order coefficient rules of the paper and the constant satisfying $K_+(8/3)/2<-0.421$.

**Theorem 9.2 (conditional theorem, preprint theorem).** Assume the spectral hypothesis. For either sign, $C_{n,\pm}^{(D)}(\mathbb{Q})$ consists of the rational points in the fibres above $\mathrm{Ex}$, in the following ranges: $D=1$ and $n=43,47$ or $n\ge51$; $D$ a signed squarefree number with $|D|$ dividing $6n$ and $n\ge53$. In particular, for primes $p\ge43$ with $p\equiv3\pmod 4$, $C_{p,+}(\mathbb{Q})=C_{p,-}(\mathbb{Q})=\{\infty\}$.

**Theorem 9.3 (simultaneous radical covers, preprint theorem).** Take finitely many distinct signed odd indices $(n_i,\sigma_i)$ with $n_i\ge3$, constants $D_i\in\mathbb{Q}^\times$ and integers $N_i\ge2$, let $Z$ be the normalized projective fibre product over $X$ of $T_i^{N_i}=D_if_{n_i,\sigma_i}(X)$, and $M=\prod_iN_i$. Unconditionally, $Z$ is geometrically integral and $\deg\pi_X=M$; if for each $i$ the Euler function of $n_i$ is at least $4N_i$, the geometric gonality of $Z$ equals $M$. Under the spectral hypothesis, if $n_i=p_i\ge53$ are primes, $N_i=2^{h_i}$, $x\in\mathbb{Q}$ lies outside $\mathrm{Ex}$, and the numerator and denominator of $D_i$ involve only primes of $6p_i$ and of the numerator and denominator of $x$, then the fibre above $x$ is the spectrum of a field of degree $2^{h_1+h_2+\cdots}$.

**Theorem 9.4 (even-degree minus curves, preprint theorem).** Unconditionally, $C_{p,-}(\mathbb{Q})$ consists of the two points at infinity ($p=13,37$), and $C_{29,-}$ has at most 5 abscissas of rational points.

*Sketch of proof (Theorem 9.2).* Put $u=2+3/X=a/b$; the square condition becomes the condition that a cyclotomic-type product times a constant is a square. An octic map under the spectral hypothesis gives $(0.0054n-0.568)L<3.60$ or $(0.010n-0.625)L<3.93$, where $L=\log\rho$ and $\rho$ is the larger modulus of the roots of $z^2-az+b^2$; $n\ge1069$ forces $\rho=1$, an exceptional point. For $n<285$ bounds on $\rho$ are given (for example $\rho<10419$ for $n=43$), and a slightly larger box is searched exhaustively by a GPU sieve. The twisted cases follow from an odd valuation outside the specified support.

*Sketch of proof (Theorem 9.4).* No height is used: a $2$-adic computation of logarithm directions, combined with upper bounds for Jacobian ranks and descent images, excludes a second abscissa.

**Conditions and verification.** Theorem 9.2 and the arithmetic part of Theorem 9.3 assume the spectral hypothesis; the author notes that the Lean project for Beal does not verify the specialization of the comparison used here. The geometric part and Theorem 9.4 are unconditional. The paper also contains results under the strong Fermat–Catalan classification or a number-field abc-type input. The four GPU sieve programs were rerun on another machine and cross-checked against a CPU implementation. The paper declares that some parts were checked by a human.

**Source.** Santiago Pineda Montoya, Hexagon 2612.04140v1, 19 December 2026, [https://hexagonmath.org/2612.04140v1](https://hexagonmath.org/2612.04140v1); the single-interval specialization cited is due to K. Zen-U Hotta, [https://hexagonmath.org/2612.02415v1](https://hexagonmath.org/2612.02415v1).

## Differences of even powers

**Problem.** Luca asked whether the equation $x^{2n}-q^{2n}=py^m$ ($p,q$ primes, $q\nmid x$, $n\ge2$, $m\ge3$) has only finitely many integer solutions. The example $5^4-3^4=17\cdot2^5$ shows that $n=2$ behaves differently.

**Hypothesis 10.1 (denoted $H_B$).** (i) The case of two cubes in [Theorem 1.1 of 385-1](#/papers/385-1); (ii) from Theorem 1.2 of the same paper, that primitive sums of three 3-full terms with at least two 4-full terms satisfy $M<2^{57}$; (iii) the height and local gain comparisons on the covers $D$ and $X$, namely Theorem 1.6 and its $X$ version, [Theorem 3.3 of 385-4](#/papers/385-4) and the local tests listed from Sections 4 to 7 of [385-1](#/papers/385-1), including dyadic orders 1 and 2 in the global inequality.

**Theorem 10.2 (conditional theorem, preprint theorem).**

1. Under $H_B$ there are no solutions with $n\ge3$; this exclusion is unconditional when $m$ is even and $n\ge4$, or when $m,n$ share an odd prime factor.
2. For $n=2$ there are no solutions if $\gcd(m,6)>1$; this is unconditional.
3. Under Schinzel's Hypothesis H, for $n=2$ and every fixed $m\ge3$ with $\gcd(m,6)=1$ there are infinitely many solutions; for each positive integer $b$ one may also require $2b\mid y$ and $v_2(y)=1+v_2(b)$.

**Theorem 10.3 (conditional theorem, preprint theorem).** Assume $H_B$, let $a,b$ be coprime positive integers and $r,t$ positive integers with $a^r\ne b^t$.

1. If $r,t\ge4$, then each of $a^r+b^t$ and $|a^r-b^t|$ has an odd prime factor of multiplicity 1 or 2.
2. If $r,t$ are positive multiples of 3, then the odd parts of both integers are not $m$-th powers for any $m\ge3$.

In either range, for every prime $P$ and integers $e,s\ge0$, $m\ge3$, $Z\ge1$, one has $|a^{2r}-b^{2t}|\ne2^sP^eZ^m$.

*Sketch of proof.* For $n\ge3$ factor $x^{2n}-q^{2n}$ as $(|x|^n+q^n)(||x|^n-q^n|)$; the odd parts of the two factors are coprime, so the single prime $p$ lies in one of them and the odd part of the other factor must be an $m$-th power times a power of $2$. Dyadic orders 1 or 2 need a local estimate, derived in the paper from the first-order and zero-weight tests. For $n\ge4$ the height estimate gives a finite range in which the odd parts are tested for 3-fullness; for $n=3$ the norm of a root is bounded in the Eisenstein integers instead, and its trace imposes a second power condition. For $n=2$ the half-sum and half-difference of the two odd bases are separated; even $m$ is excluded by classical descent and modular methods, and $3\mid m$ reduces to the known result for exponent 3.

**Conditions and verification.** Part (i) of $H_B$ is Beal's theorem, formalized in Lean; parts (ii) and (iii) are unformalized preprint results. The author notes that Beal's theorem alone would not give the height cutoffs needed here. The paper makes no formalization claim and declares that some parts were checked by a human.

**Source.** Santiago Pineda Montoya, Hexagon 2612.02707v1, 16 December 2026, [https://hexagonmath.org/2612.02707v1](https://hexagonmath.org/2612.02707v1).

## Exponential equations in rational Kummer coordinates

**Problem.** [385-2](#/papers/385-2) proves a first-order spectral height inequality for a cover of degree twelve over $F=\mathbb{Q}(\sqrt3)$ (its Theorem 3.5). This section applies it to the rational coordinate $z^{12}=\epsilon A/D$ and derives bounds for several families of exponential equations from the one inequality.

Let $A>D\ge1$ be coprime, $\epsilon\in\{1,-1\}$ and $B=A-\epsilon D\ge1$. Choose $z$ with $z^{12}=\epsilon A/D$, and put $K=\mathbb{Q}(\zeta_{12})$, $E=K(z)$, $k=[E:F]$, $M=(A/D)^{1/12}$, $h_*=\frac{1}{12}\log A+\frac{1}{2}\log(1+(A/D)^{-1/6})$. Write $m_p=v_p(B)$, $\kappa_p=v_p(A)$, $\lambda_p=v_p(D)$. Take $(b,Θ)$ to be $(\sqrt3,-0.962)$ or $(1+\sqrt{5/8},-0.9752)$, and put $B_{\mathrm{int}}=\log(8b^2/3)$, $R=8b/3-1/b$, $s_*=2/\sqrt3$, $l=\frac{1}{2}\log 2$, $J_m=2s_*\sqrt{1-m^{-2}}-2/b$. Let $\chi_3$ be 1 if $m_3\ge2$, $\chi_2$ be 1 if $m_2\ge4$, $\chi_k$ be 1 if $k=2$, and each 0 otherwise, and put

$$S_{\mathrm{act}}=\sum_{p>3,\ m_p\ge2}m_p\log p+\chi_3(m_3-1)\log 3+\chi_2(m_2-2)\log 2.$$

**Theorem 11.1 (rational Kummer spectral inequality, conditional theorem, preprint theorem).** Assume [Theorem 3.5 of 385-2](#/papers/385-2) together with its Lemmas 15.8 to 15.12. If $S_{\mathrm{act}}>2s_*(h_*+l)+R$, and $A/D\ge7300802$ when $k=2$, then

$$\sum_{p>3,\ m_p\ge2}m_pJ_{m_p}\log p+\chi_3(m_3-1)J_{2(m_3-1)}\log 3+\chi_2(m_2-2)J_\infty\log 2-R\sum_pΔ_p\log p\le R\left(\frac{1}{6}\log A+\log\left(1+\left(\frac{A}{D}\right)^{-1/6}\right)+\log\frac{k}{2}+B_{\mathrm{int}}+\log 12+4Θ\right)+\chi_k\frac{4s_*}{M+M^{-1}}S_{\mathrm{act}}.$$

The local defects are: for $p>3$, $\max(1-\kappa_p/12,0)$ if $p\mid A$, $\max(1-\lambda_p/12,0)$ if $p\mid D$, and 0 otherwise; for $p=3$, the constant 1 is replaced by $3/2$, and when $3\nmid AD$ the defect is 1 or 0 according as $m_3\le1$ or $m_3\ge2$; for $p=2$, the constant 1 is replaced by 2, and when $2\nmid AD$ the defect is 2 or 0 according as $m_2\le3$ or $m_2\ge4$. Moreover $k=2$ if and only if $\epsilon A/D$ is one of $r^{12},729r^{12},-64r^{12},-46656r^{12}$ with $r\in\mathbb{Q}_{>0}$.

**Corollary 11.2 (Lebesgue–Nagell equations, preprint theorem).** Under the assumption of Theorem 11.1: for every odd prime $p$ the integer solutions of $x^2-2=y^p$ are only $(\pm1,-1)$; for a fixed nonzero integer $D_0$, the solutions of $x^2+D_0=y^p$ with $\gcd(x,y)=1$ and $p\ge8$ satisfy $|y|^p\le \max(10^{20}D_0^2,\exp(6093+912\log\mathrm{rad}_{>3}(D_0)))$, where $\mathrm{rad}_{>3}$ is the product of the prime factors larger than 3.

**Corollary 11.3 (generalized Pillai equation, preprint theorem).** Under the same assumption, for fixed positive integers $a,b,c$ the equation $ax^n-by^m=c$ has only finitely many solutions in integers $x,y,m,n\ge2$ with $(m,n)\ne(2,2)$, and $\max(x,y,m,n)$ has an effective bound depending on $a,b,c$; the bound is explicit when $\max(m,n)\ge8$.

**Corollary 11.4 (Fermat–Catalan bounds with exponent 2, preprint theorem).** Put $\rho_m=\max(1-m/12,0)/m$. Under the same assumption, if $\rho_p+\rho_q<\frac{5}{6}-\sqrt{5/8}$, $A,D\ge1$ are coprime, $A$ is $p$-full, $D$ is $q$-full and $A+D=z^2$, then $z^2<10^{69}$ for $p,q\ge12$, $z^2<10^{309}$ for $p,q\ge10$, $z^2<10^{392}$ for $p\ge9$ and $q\ge11$, and $z^2<10^{2646}$ for $p\ge8$ and $q\ge12$.

**Corollary 11.5 (perfect powers among Leyland numbers, preprint theorem).** Under the same assumption, for integers $1<x<y$ and $r\ge2$, $x^y+y^x=z^r$ has a solution if and only if $(x,y)$ is $(2,4)$ or $(2,6)$, corresponding to $2^4+4^2=2^5$ and $2^6+6^2=10^2$.

**Corollary 11.6 (Cullen and Woodall numbers, preprint theorem).** Under the same assumption, neither $C_n=n2^n+1$ nor $W_n=n2^n-1$ is powerful for $n\ge316$ (individual evaluation improves this to $n>311$ for $C_n$ and $n>313$ for $W_n$); the only perfect powers are $C_2=3^2$, $C_3=5^2$ and $W_1=1$.

*Sketch of proof.* Theorem 11.1 follows the construction of Section 15 of [385-2](#/papers/385-2), with the matrix $P_0$ whose rows are $(1,\zeta)$ and $(1,\zeta^{-1})$ and $L(t)=(t,1)P_0$, $\zeta=e^{\pi i/6}$. The term $\frac{1}{12}\log(A/D)$ at infinity and the contribution $\frac{1}{12}\log D$ of the finite places $p\mid D$ cancel exactly, so the height depends on $D$ only through the bounded ratio $(A/D)^{-1/6}$; at $p\mid D$ the coordinate $1/z$ is used, so that primes of $D$ pay the same 12-defect as primes of $A$. At the active places ($p\mid B$ with large enough multiplicity) Hensel's lemma or the $p$-adic logarithm finds the nearest twelfth root of unity as the flag. For the corollaries each equation is written as $A-\epsilon D=B$ with $B$ powerful or nearly powerful and $A,D$ of small 12-defect; for Cullen–Woodall numbers, for instance, $A=n2^n$ and $D=1$. For $x^2-2=y^p$ the analytic bound handles $p\ge11$ and the unconditional classification of Katz–Pratt is cited for $3\le p\le13$; the sixth-power locus in the Leyland case uses published results of Euler and Bennett–Chen.

**Conditions and verification.** The whole paper assumes Theorem 3.5 of [385-2](#/papers/385-2), whose proof, as the author notes, relies on two companion preprints of the same day. The Lean file checks the algebraic identities of the constants, the elementary lemmas, and the conditional finiteness deductions from a formal interface; it does not verify the spectral inequality itself. The paper declares that all parts were checked by a human.

**Source.** Minh Khoa Pham, Hexagon 2612.02660v1, 16 December 2026, [https://hexagonmath.org/2612.02660v1](https://hexagonmath.org/2612.02660v1).

## Goormaghtigh's equation and powerful repunits

**Problem.** Goormaghtigh's conjecture states that

$$\frac{x^m-1}{x-1}=\frac{y^n-1}{y-1},\qquad x>y\ge2,\quad n>m\ge3$$

has only $(x,y,m,n)=(5,2,3,5)$ and $(90,2,3,13)$, corresponding to $31$ and $8191$. A related question asks when the repunit $N_n(x)=(x^n-1)/(x-1)$ ($|x|\ge2$) is powerful. This section presents two drafts; for the second only the bibliographic record and abstract are available.

**Theorem 12.1 (conditional theorem, preprint theorem).** Assume [Theorem 3.3 of 385-4](#/papers/385-4).

1. The equation has no solutions with $n>m\ge13$ and $x>y\ge2$.
2. For $y=2$ the equation has no solutions with $n>m\ge9$ and $x>2$.
3. There are no solutions with $m=12$ and $n\ge16$; for $(m,n)$ with $m=12$ and $n\ge13$, $m=11$ and $n\ge16$, $m=10$ and $n\ge22$, $m=9$ and $n\ge47$, $y$ has an explicit upper bound, and there are no solutions for $n\ge81,102,148,350$ respectively.

**Theorem 12.2 (conditional theorem, preprint theorem).** Assume [Theorem 3.3 of 385-4](#/papers/385-4). Then $x^2+x+1=(y^n-1)/(y-1)$ with $x>y\ge2$ has no solutions for even $n\ge16$. Together with the known results for odd $n$, the case $m=3$ reduces to the five hyperelliptic curves $(2x+1)^2=4(y^n-1)/(y-1)-3$ with $n\in\{6,8,10,12,14\}$.

**Theorem 12.3 (conditional theorem, preprint theorem).** Assume the algebraic-flag inequality with independent orders of [385-4](#/papers/385-4) (its Section 10) and the local estimates at $p=2,3$ of Lemmas 15.11 and 15.12 of [385-2](#/papers/385-2). Then for every $n\ge12$ and every $|x|\ge2$, $N_n(x)$ is not powerful; if $N_n(x)$ is powerful with $|x|\ge2$, then $|x|\le5.26\times10^{27}$ for $n=10$ and $|x|\le9.47\times10^6$ for $n=11$.

**Example 12.4.** For $n=3$ there are infinitely many powerful values: the Pell equation $x^2+x+1=7^3u^2$ gives a family starting from $x=18$ ($N_3(18)=7^3$) and $x=-19$. Also $N_4(7)=20^2$ and $N_5(3)=11^2$. So the lower bound on $n$ in Theorem 12.3 cannot be removed.

**Theorem 12.5 (claim of the second draft, conditional theorem, preprint theorem).** The following follows the abstract; the TeX source of the paper is not among the materials of this site. Write $R_j(t)=1+t+\cdots+t^{j-1}$ and consider $R_m(x)=R_n(y)$ with $2\le x<y$ and $m>n\ge3$. Assuming the absolute spectral height inequalities and the computational inputs of the paper, the length pair $(m,n)$ must be one of 713 pairs, each with $\gcd(m-1,n-1)=1$, so the common value must be composite; descent, auxiliary polynomials and congruence sieves reduce these to 17 pairs. Assuming further Baker's explicit abc conjecture (which excludes 9 pairs), and the Hasse–Weil analytic continuation conjecture together with one direction of the Birch–Swinnerton-Dyer rank conjecture (for the other 8 pairs, where $(15,4)$ also needs the absence of zeros of one completed L-function in a bounded rectangle), the common values are only $31$ and $8191$.

*Sketch of proof (Theorem 12.1).* Clearing denominators gives $(x-1)y^n-(y-1)x^m=x-y$. With $g=\gcd(x-1,y-1)$, $B=\frac{x-1}{g}y^n$, $A=\frac{y-1}{g}x^m$, $C=\frac{x-y}{g}$ one has $B-A=C$, and $\gcd(A,B)=\gcd(x^m,y^n)$ divides $C$. After removing the common factor the comparison is applied on the sextic Kummer cover $U^6=-A'/C'$; $A'/C'>2^n-1$ makes the marks nonrational (Lemma 1.4). Primes of $y$ occur in $B$ with multiplicity at least $n$ and primes of $x$ in $A$ with multiplicity at least $m$, which gives the gains; common primes have nonnegative net savings. Finally, $x^{m-1}<N_m(x)<(x+1)^{m-1}$ shows that each $(m,n,y)$ gives a single candidate $x$, so the finite check is deterministic.

*Sketch of proof (Theorem 12.3).* A twelve-gon cover over $\mathbb{Q}(\sqrt3)$ with order 2 at a single real embedding removes the term $\log(k/2)$ of Theorem 3.5 of [385-2](#/papers/385-2) and halves the ramified contacts at $2,3$. The finite search shrinks to 124232 pairs, and large primes are confirmed by Pocklington certificates.

**Conditions and verification.** Theorems 12.1 and 12.2 assume Theorem 3.3 of [385-4](#/papers/385-4); Theorem 12.3 assumes the theorem of its Section 10 and the local lemmas of [385-2](#/papers/385-2); at $2,3$ local bounds from another follow-up preprint are also cited. The author states that neither the abc conjecture nor the Beal paper is used. The Lean file checks algebraic identities, divisibility lemmas and conditional assemblies parameterized by the spectral cutoffs; it does not verify the spectral inequality. The paper declares that all parts were checked by a human. The second draft assumes, beyond the spectral input, abc-type and BSD-type conjectures and a condition on zeros of an L-function; its proof has not been read for this site.

**Source.** Minh Khoa Pham, Hexagon 2612.03209v1, 17 December 2026, [https://hexagonmath.org/2612.03209v1](https://hexagonmath.org/2612.03209v1); justin, Hexagon 2612.03306v2, 17 December 2026, [https://hexagonmath.org/2612.03306v2](https://hexagonmath.org/2612.03306v2).

## Rational preperiodic points of unicritical polynomials

**Problem.** For even $d\ge4$ and $c\in\mathbb{Q}$ put $f(z)=z^d+c$, and determine its set $\mathrm{PrePer}(f,\mathbb{Q})$ of rational preperiodic points.

**Lemma 13.1 (reduction to a Diophantine equation, preprint theorem).** Let $d\ge4$ be even, $c\in\mathbb{Q}$ different from $0,-1$, and suppose $\mathrm{PrePer}(f,\mathbb{Q})$ is not contained in any $\{\pm s\}$. Then there are positive integers $m,v,w,b$ with

$$m^d-v^d=wb^{d-1},\qquad m>v\ge1,\quad 1\le w\le2m-1,\quad b\ge2,$$

and $\gcd(m,v)=\gcd(wb,mv)=1$.

**Theorem 13.2 (even d at least 8, conditional theorem, preprint theorem).** Assume [Theorem 3.3 of 385-4](#/papers/385-4), let $d\ge8$ be even and $c\in\mathbb{Q}$. Then $\mathrm{PrePer}(f,\mathbb{Q})=\{0,1,-1\}$ if $c\in\{0,-1\}$; it is $\{p,-p\}$ if $c=p-p^d$ with $p\in\mathbb{Q}$ different from $0,1$; and it is empty otherwise. In particular there are at most 3 rational preperiodic points, no rational periodic points of period at least 3, and the only rational 2-cycle is $0$ and $-1$ for $c=-1$.

**Theorem 13.3 (conditional theorem, preprint theorem).** Assume [Theorem 3.5 of 385-2](#/papers/385-2) with its Lemmas 15.8 to 15.12, and use Poonen's theorem on $x^5+y^5=z^2$. Then the same classification holds for every even $d\ge10$.

**Theorem 13.4 (explicit bound for d equal to 6, conditional theorem, preprint theorem).** Assume [Theorem 3.3 of 385-4](#/papers/385-4), let $f(z)=z^6+c$ with $c$ different from $0,-1$. If $\mathrm{PrePer}(f,\mathbb{Q})$ contains two points of distinct absolute values, then the solution of Lemma 13.1 satisfies $\log m<1239.4476$, hence $m<10^{539}$, and $|\mathrm{PrePer}(z^6+c,\mathbb{Q})|<2\cdot10^{647}$ for all $c\in\mathbb{Q}$. The equation $m^6-v^6=wb^5$ has no solutions with $m\le500$. For $d=4$ the classification fails for infinitely many $c$; for example, for $c=-19561/10000$ the points $-13/10$ and $9/10$ form a 2-cycle.

**Theorem 13.5 (bound over number fields, conditional theorem, preprint theorem).** Assume [Theorem 3.3 of 385-4](#/papers/385-4), let $K$ be a number field of degree $D\ge2$, $d_K=D^{-1}\log|Δ_K|$, $d\ge8D$ even, and $C_{\mathrm{spec}}(d,D)=71d+381+\sum_{p\le \max(3,D)}(25\log p+13\log(12D))$. If $c\in K$ satisfies $h(c)>12.49d_K+C_{\mathrm{spec}}(d,D)$, then $|\mathrm{PrePer}(z^d+c,K)|\le d^D+1$.

*Sketch of proof.* Lemma 13.1 comes from non-archimedean escape estimates. Theorem 13.2 uses the sextic Kummer cover $C_6$ with $m^d$ as the measured target rather than $wb^{d-1}$, avoiding the height loss of the near-diagonal case; $d\ge22$ is excluded directly by monotonicity, and $8\le d\le20$ reduces to 2285 coprime pairs, checked in Python and with `decide` in the Lean kernel. Theorem 13.3 uses a pentagonal cover and the cover of degree twelve instead. Theorem 13.4 takes a linear combination of the two measuring roles on $C_6$ so that $\log(b^5)$ cancels. The counterexamples for $d=4$ come from the positive-rank elliptic curve $(m-v)(m^2+v^2)=b^3$.

**Remark 13.6.** The paper also proves unconditionally that profiles of orders 1 and 2 on $C_6$ cannot absorb the discriminant term of quadratic fields, so the appearance of $d_K$ in Theorem 13.5 is necessary for this mechanism.

**Conditions and verification.** Theorems 13.2, 13.4 and 13.5 assume Theorem 3.3 of [385-4](#/papers/385-4), and Theorem 13.3 assumes Theorem 3.5 of [385-2](#/papers/385-2); Lemma 13.1 and Remark 13.6 are unconditional. The author states that the Beal paper is not used. The Lean file checks the reduction lemmas, the norm identities of the covers, the finite certificates and the assembly with the analytic cutoffs as an explicit hypothesis. The paper declares that all parts were checked by a human.

**Source.** Minh Khoa Pham, Hexagon 2612.03208v1, 17 December 2026, [https://hexagonmath.org/2612.03208v1](https://hexagonmath.org/2612.03208v1).

## Summary

The table lists, section by section, the main theorems, the upstream results they rely on and the kind of condition. "Relies on a Lean theorem" means that the only spectral input is the Lean-checked Theorem 1.7 or an inequality derived from it; the draft's own derivations and computations are still not peer reviewed. "Assumes a preprint theorem" means that the assumed condition is an instance or specialization of a result in the OpenAI preprints or in other follow-up preprints, even when the draft lists it as a hypothesis; "Further hypothesis" means a condition beyond these preprints, such as Schinzel's hypothesis, abc-type and BSD-type conjectures, or a new comparison formulated by the draft itself.

| Theorem | Upstream result | Kind of condition |
|---|---|---|
| Theorems 2.1, 2.2, Corollary 2.3 | Theorem 1.7 | Relies on a Lean theorem |
| Theorem 3.1 | 385-1 Theorem 1.3 | Assumes a preprint theorem |
| Theorem 3.2 | Lean norm bound and exponent cutoff | Relies on a Lean theorem, plus an unformalized search |
| Theorems 4.2, 4.3, Proposition 4.4, Corollary 4.5 | None | Unconditional |
| Theorem 4.7 | Hypothesis D or D⁺, Beal's theorem | Assumes a preprint theorem |
| Theorem 5.1 | Lemma 5.3 (derived from Theorem 1.7) | Relies on a Lean theorem |
| Theorem 5.2 | None | Unconditional |
| Theorem 6.1, Proposition 6.4 | Beal's theorem, dihedral estimate of another preprint | Assumes a preprint theorem |
| Theorem 6.2 | None | Unconditional |
| Theorems 7.2, 7.3 | 385-4 Theorem 3.3 and 385-1 local estimates | Assumes a preprint theorem |
| Theorems 8.3, 8.4 | Two instances of 385-4 Theorem 2.1 | Assumes a preprint theorem |
| Proposition 8.5, Theorem 8.6 | None | Unconditional |
| Theorem 8.7 | Sextic and Gaussian comparisons | Further hypothesis |
| Theorem 9.2, arithmetic part of Theorem 9.3 | Specialization of 385-4 Corollary 3.5 | Assumes a preprint theorem |
| Geometric part of Theorem 9.3, Theorem 9.4 | None | Unconditional |
| Theorem 10.2 part 1, Theorem 10.3 | 385-1 Theorems 1.1, 1.2 and comparisons | Assumes a preprint theorem |
| Theorem 10.2 parts 2, 3 | None; Schinzel's Hypothesis H | Unconditional; further hypothesis |
| Theorem 11.1 to Corollary 11.6 | 385-2 Theorem 3.5 | Assumes a preprint theorem |
| Theorems 12.1, 12.2 | 385-4 Theorem 3.3 | Assumes a preprint theorem |
| Theorem 12.3 | 385-4 Section 10 and 385-2 local lemmas | Assumes a preprint theorem |
| Theorem 12.5 | Spectral input, abc-type and BSD-type conjectures | Further hypothesis |
| Theorems 13.2, 13.4, 13.5 | 385-4 Theorem 3.3 | Assumes a preprint theorem |
| Theorem 13.3 | 385-2 Theorem 3.5 | Assumes a preprint theorem |
| Lemma 13.1 | None | Unconditional |
