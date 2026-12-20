# The Beal theorem and powerful numbers

This chapter states the Beal theorem (a preprint theorem) and the size bound for primes of order three, writes out step by step how the bound comes from the absolute spectral height inequality through two covers and how the theorem reduces to a finite search and known power equations, marking for each step whether it is fully derived in this book; finally it states the gap bound for three-term progressions of powerful numbers and records the bounded computations rechecked for this book. Section 1 gives the precise statements and their scope. Section 2 treats the two covers and the 57-bit bound. Section 3 passes from the finite bound to power equations. Section 4 treats gaps between powerful numbers. Section 5 lists the rechecked steps. Weil heights, radicals and the statement of Beal's conjecture are in [Heights](#/read/heights); the two-layer local quantities $c_v,d_v$ and the spectral height are in [Two-layer local quantities and the spectral height](#/read/spectral-height-def); the general inequality used here is in [The absolute spectral height inequality](#/read/absolute-height-inequality); the simultaneous comparison it relies on is in [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). All logarithms are natural.

## Statement of the theorem

This section fixes the basic objects of the chapter, states the Beal theorem, the bound for primes of order three and the bound over the Eisenstein integers, and explains which cases the bound $2^{57}$ covers.

**Definition 1.1 (primitive sum and $r$-full number).** If $T_1,T_2,T_3$ are pairwise coprime nonzero integers with $T_1+T_2+T_3=0$, we call this a primitive sum and also write it as $A=B+C$. Let $r\ge2$. A nonzero integer is $r$-full if every prime divisor occurs in it at least $r$ times. A positive $2$-full number is called powerful; in particular $1$ is powerful.

**Theorem 1.2 (Beal's theorem; preprint theorem).** If positive integers $x,y,z$ satisfy $x^i+y^j=z^k$ with integer exponents $i,j,k\ge3$, then $x,y,z$ have a common prime factor.

**Lemma 1.3.** A counterexample to Theorem 1.2 gives a primitive sum $x^i+y^j-z^k=0$ of $3$-full numbers.

*Proof.* If a prime $p$ divides two bases, the equation shows that it divides the power of the third, hence the third base. In a counterexample the three bases have no common prime factor, so they are pairwise coprime, and so are the three terms. Each term is a power with exponent at least $3$, hence $3$-full. ∎

**Example 1.4.** A $3$-full number need not be a perfect power:

$$919^3-271^3=9\cdot438^3=2^3\,3^5\,73^3$$

The right side is $3$-full, but its prime orders $3$ and $5$ are coprime, so it is not a perfect power. The bounds below for primitive sums of $3$-full numbers therefore cover more than the Beal equation itself.

**Definition 1.5.** For a primitive sum $T_1+T_2+T_3=0$ put $M=\max_i |T_i|$ and $H=\ln M$. For a nonzero integer $T$, let $P(T)$ be the product of the primes $p\ge5$ occurring exactly three times in $T$, with empty product $1$.

**Theorem 1.6 (primes of order three; preprint theorem).** In every primitive sum of $3$-full numbers,

$$M<2^{65}P(T_iT_j)^{37500/5027}\quad(i\ne j),\qquad M<2^{42}P(T_1T_2T_3)^{17550000/4362877}.$$

If in at least two of the terms every prime divisor other than $3$ occurs at least four times, then $M<2^{57}$.

**Theorem 1.7 (Eisenstein integers; preprint theorem).** Put $\zeta=e^{2\pi i/3}$, and in the Eisenstein integers $\mathbb{Z}[\zeta]$ use orders at prime ideals for fullness and coprimality and the complex modulus in $M$. Then every primitive sum of $4$-full Eisenstein integers satisfies $H<37.54$ and $M<2^{55}$.

**Remark 1.8 (scope of the bound $2^{57}$).** If at most one exponent of a counterexample to the Beal equation equals three, at least two terms are powers with exponent at least four and hence $4$-full; they satisfy the last sentence of Theorem 1.6, and all three terms are below $2^{57}$ (Proposition 3.1 in Section 3). In the remaining case of two cubes, each cube can have many primes of order three and the bound $2^{57}$ does not apply; this case is factored over the Eisenstein integers and handled by Theorem 1.7 (Proposition 3.2 in Section 3). Substituting $P(T_iT_j)=1$ into the first inequality of Theorem 1.6 only gives $M<2^{65}$; the refinement to $2^{57}$ uses a more precise estimate at $2$.

Source: [Beal preprint](#/papers/385-1), Theorems 1.1–1.3.

## Two covers and the 57-bit bound

This section explains how divisibility becomes $p$-adic approximation on the projective line, describes the two covers, and checks the last two steps leading to $2^{57}$.

**Lemma 2.1.** Let $A=B+C$ be a primitive sum and $x=-B/C\in \mathbb{P}^1(\mathbb{Q})$. If a prime $p$ occurs exactly $m$ times in $A$, then $-\ln |x-1|_p=m\ln p$.

*Proof.* $x-1=-(B+C)/C=-A/C$. Since $A,C$ are coprime, $p\nmid C$, so $|x-1|_p=|A|_p=p^{-m}$. ∎

Similarly, primes dividing $B$, $C$ and $A$ make $x$ $p$-adically close to $0$, $∞$ and $1$, respectively. The two-layer local quantities of [Chapter 16](#/read/spectral-height-def) record the depth $c_v$ of this approximation and the second layer $d_v$ separately, and the absolute spectral height inequality of [Chapter 17](#/read/absolute-height-inequality) adds the gains at the various primes and compares them with the mean height of the points. The point $x$ itself is rational and cannot be substituted directly into an inequality requiring nonrational algebraic points, so points are first taken on covers.

**Definition 2.2 (two covers).** Call the selected terms $B,C$ with appropriate signs and write $A=B+C$. Two covers turn divisibility into proximity to the six vertices $U^6=1$, and a coordinate change makes these rational targets.

| Cover | Points above $-B/C$ | What is measured | Leading mean height |
|---|---|---|---|
| $D$, degree 6 | $r^2=-B/C$, $U^3=(1+r)/(1-r)$ | $B,C$ correspond to $U^3=1,-1$ respectively | $H/6$ |
| $X$, degree 12 | $t^4=-B/C$, $U^3=i(1+t)/(1-t)$, $i^2=-1$ | Measure $A$. At a prime $p>3$ dividing $A$, half the fibre reduces to the six vertices | $H/12$ |

**Proposition 2.3 (numerical check of the last two steps).** Put $a=|A|/M$. Combining the local lower bounds by $\sum_p v_p(T)\ln p=\ln |T|$ and comparing against the upper bound for the height, the source obtains the following bounds in two cases, both below $57\ln 2\approx 39.509$.

- When $a\le1/2$, both $B,C$ have modulus at least $M/2$. Assign coefficient $0.12199$ to the larger and $0.05112$ to the other. Their sum $0.17311$ barely exceeds $1/6$, and rearranging gives $H<(0.313-0.0948+0.05112\ln 2)/(0.17311-1/6)<39.364$.
- When $a\ge1/2$, measure only $A$ on $X$. Even at order three, $0.10009>1/12$, giving $H<(0.368+0.224+0.10009\ln 2)/(0.10009-1/12)<39.470$.

*Proof.* Only the arithmetic needs checking. In the first case the denominator is $0.17311-1/6\approx0.0064433$, the numerator about $0.25363$, and the quotient about $39.3637$. In the second case the denominator is about $0.0167567$, the numerator about $0.66138$, and the quotient about $39.4695$. Both are below $57\ln 2\approx39.5094$. ∎

**Remark 2.4.** The margin in the second case is under $0.04$. A single additional degree-dependent error would therefore spoil this specific bound; the identity of Chapter 17 that removes the degree error is needed here.

*Proof of the $2^{57}$ statement in Theorem 1.6, step by step.* Suppose two terms $T_i,T_j$ of the primitive sum have every prime divisor other than $3$ of order at least four, let $T$ be the remaining term and $a_T=|T|/M$. Write $L_U=\ln|U|$ and $\sigma(U)=3\ln P(U)$; by assumption $\sigma_*=\sigma(T_iT_j)=0$.

Step 1. Claim: taking any point of a fibre of $D$ or $X$ as the mark, the local gains $g_v$ satisfy $\sum_p\sum_{v\mid p}n_vg_v\ln p\le h(P)+Φ$ with $Φ_D<-0.256040$ and $Φ_X<-0.31891$. Uses: Lemma 3.1 of the source (all marks in the fibres are nonrational), so Theorem 3.6 of [Chapter 17](#/read/absolute-height-inequality) (Theorem 3.3 of [385-4](#/papers/385-4)) applies without the stability condition and with arbitrary weights; the two-layer local quantities are as in Definition 2.2 of [Chapter 16](#/read/spectral-height-def). This step (equation (4.3) of the source and the computation of $Φ$) is in Sections 4.1–4.2 of the source and is not repeated here.

Step 2. Claim: averaging over the fibre gives the master inequality (4.6) of the source: on the left the target rates times the orders of the terms, on the right the mean height $H/(3m)$ plus an archimedean term ($R_D$ on $D$, $R_X^*$ on $X$), $\frac{1}{4}\ln 3$, a constant $f$ and the losses at the places, with $m=2$ on $D$ (leading term $H/6$) and $m=4$ on $X$ (leading term $H/12$). Uses: Step 1 and Lemma 3.2 of the source (the mean height of the fibre). This step is in Section 4.1 of the source and is not repeated here.

Step 3. Claim: the two inequalities of Lemma 7.1 of the source. On $D$, when $A$ has the smallest modulus,
$g_0L_B+g_1L_C-0.02210\sigma(B)-0.00910\sigma(C)<H/6+R_D+C_D(q_2)$ with $g_0=0.12199$, $g_1=0.05112$, $C_D(q_2)=(\frac{1}{4}+\frac{7}{78})\ln 3+f_D-q_2\ln 2$ and $f_D=-0.256040$; on $X$, measuring $T$,
$\Delta_4H<z\Sigma-(z-d)\sigma(T)+R_X^*+C_X-G_4\ln a_T$, where $G_4=0.10729$, $G_3=0.10009$, $\Delta_4=G_4-\frac{1}{12}$, $d=G_4-G_3$, $z=\frac{1}{24}$ and $\Sigma=\sigma(T_1T_2T_3)$; one may take $C_X=0.224$ when neither of the other two terms has order three at $2$. In addition, Lemma 7.2 of the source gives $R_D<0.313$ for $a_T\le1/2$, and $R_X^*<0.368$ for every $a_T$. Uses: Lemma 5.3 of the source (no positive loss at $p>3$ for orders at least four) and Lemmas 6.1–6.5 (the estimates at $2$ and $3$). This step is in Sections 5–7 of the source and is not repeated here.

Step 4. Claim: if $a_T\le1/2$, then $(g_0+g_1-\frac{1}{6})H<0.313-0.0948+g_1\ln 2$. Uses: Step 3 and the bound $q_2\ge0.306$ from Lemma 6.1 of the source. Fully derived in this book: over $\mathbb{Z}$ the largest modulus is the sum of the other two, so the other two terms have moduli $M$ and $M-|T|\ge M/2\ge|T|$; thus $T$ has the smallest modulus and we take $A=\pm T$. Put the largest term in position $B$, so $L_B=H$, $L_C\ge H-\ln 2$ and $\sigma(B)=\sigma(C)=0$. From $q_2\ge0.306$, $C_D(q_2)\le0.339744\times1.098612-0.256040-0.306\times0.693147\approx-0.09490<-0.0948$. Substituting in the first inequality of Step 3 and rearranging gives the claim.

Step 5. Claim: if $a_T\ge1/2$, then $(G_3-\frac{1}{12})H<0.368+0.224+G_3\ln 2$. Uses: Step 3. Fully derived in this book: $z\Sigma-(z-d)\sigma(T)=z\sigma_*+d\sigma(T)$ and $\sigma(T)\le L_T=H+\ln a_T$; substituting in the second inequality of Step 3 and using $\Delta_4-d=G_3-\frac{1}{12}$ gives $(G_3-\frac{1}{12})H<z\sigma_*+R_X^*+C_X-G_3\ln a_T$. Here $\sigma_*=0$; $T_i,T_j$ do not have order three at $2$, so $C_X=0.224$ is allowed; and $-G_3\ln a_T\le G_3\ln 2$.

Step 6. Claim: $M<2^{57}$. Uses: Steps 4 and 5 and the numerical check of Proposition 2.3. Fully derived in this book: the two cases give $H<39.364$ and $H<39.470$, both below $57\ln 2$; exponentiate. ∎

Source: [Beal preprint](#/papers/385-1), Section 3 and the numerical computation on page 34; for the inequality used, see the [absolute spectral height preprint](#/papers/385-4), Theorems 2.1 and 3.3.

## From the finite bound to power equations

This section completes the treatment of the Beal equation from Theorems 1.6 and 1.7 and states two further classifications from the same preprint.

**Proposition 3.1 (at most one exponent equals three).** Assume Theorem 1.6. A counterexample to Theorem 1.2 with at most one exponent equal to three appears in the following finite search. Let $S$ consist of all positive fourth and higher powers below $2^{57}$, including $1$, and let $T$ be $S$ together with all positive cubes in the same range. For each $u\le v$ in $S$, test whether $u+v$ or $v-u$ lies in $T$, and for each hit test $\gcd(u,v)=1$.

*Proof.* By Lemma 1.3 a counterexample gives a primitive sum of $3$-full numbers. The two terms with exponents at least four are $4$-full and satisfy the last sentence of Theorem 1.6, so all three terms have absolute value below $2^{57}$. Call these two terms $u\le v$; they lie in $S$ and are coprime. The third term is a power with exponent at least three and lies in $T$. If the third term is $z^k$, it equals $u+v$; otherwise $v=z^k$ and the third term equals $v-u$. ∎

Section 5 records the rerun of this search.

**Proposition 3.2 (at least two exponents equal three).** Allow signed cube bases and write $x^3+y^3=z^k$ with $k\ge4$. In the Eisenstein integers let $\zeta$ be a primitive cube root of unity and put $S=x+y$, $\beta=\zeta x+\zeta^2 y$. Then $S+\beta+\bar{\beta}=0$ and $S\beta\bar{\beta}=z^k$. If $3\mid S$, divide all terms by $\zeta-\zeta^2$. Lemma 2.2 of the source gives a primitive 4-full sum, and with Theorem 1.7 this yields

$$7^k\le \frac{x^2-xy+y^2}{3^j}<\exp(75.08),\qquad j=1\ \text{if}\ 3\mid S,\quad j=0\ \text{otherwise}.$$

Hence $k\le38$.

*Proof, step by step.* This is the proof of Lemma 2.2 of the source. Here $x,y,z$ are pairwise coprime and nonzero with $z>0$. Put $Q=x^2-xy+y^2=\beta\bar{\beta}$ and $\rho=\zeta-\zeta^2$; then $\rho^2=-3$, $\mathbb{Z}[\zeta]/(\rho)$ is the field with three elements, and $\zeta\equiv1\pmod{\rho}$.

Step 1. Claim: $S>0$ and $\beta=\zeta S-\rho y$. Uses: nothing. Fully derived in this book: $Q=(x-y/2)^2+3y^2/4>0$ and $SQ=z^k>0$; and $\zeta S-\rho y=\zeta x+\zeta y-(\zeta-\zeta^2)y=\beta$.

Step 2. Claim: the three terms $S/\rho^j$, $\beta/\rho^j$, $\bar{\beta}/\rho^j$ form a primitive sum in $\mathbb{Z}[\zeta]$, the last two have order zero at $(\rho)$, all orders at prime ideals other than $(\rho)$ are multiples of $k$, $v_3(Q)=j$, and $Q/3^j$ is coprime to $6S$. Uses: Step 1. Fully derived in this book: a prime ideal dividing two of the terms divides all three, hence divides $\rho y=\zeta S-\beta$; since $\gcd(S,y)=1$, it is $(\rho)$. All three terms are congruent to $S$ modulo $\rho$. If $3\mid S$, then $3\nmid y$, and the two summands of $\beta=\zeta S-\rho y$ have orders at least two and exactly one at $\rho$, so $v_\rho(\beta)=v_\rho(\bar{\beta})=1$ and $v_3(Q)=1$; if $3\nmid S$, then $\beta\equiv S≢0$ and $v_3(Q)=0$. At any other prime ideal only one term has positive order, and it equals the order of $z^k$. Coprimality of $x,y$ makes $Q$ odd and $\gcd(S,xy)=1$, so $Q=S^2-3xy$ gives $\gcd(Q/3^j,6S)=1$.

Step 3. Claim: for $k\ge4$ all three terms are $4$-full and $Q/3^j<e^{75.08}$. Uses: Step 2 and Theorem 1.7. Fully derived in this book: orders away from $(\rho)$ are positive multiples of $k$, hence at least $4$. If $j=1$, then $v_3(Q)=1$ and $SQ=z^k$ give $v_3(S)=kv_3(z)-1$ and $v_\rho(S/\rho)=2kv_3(z)-3\ge2k-3\ge5$. By Theorem 1.7 the largest modulus $M$ of the three terms satisfies $\ln M<37.54$, and $Q/3^j=|\beta/\rho^j|^2\le M^2<e^{75.08}$.

Step 4. Claim: $Q/3^j\ge7^k$. Uses: Step 2. Fully derived in this book: for $z=1$ the equation $x^3+y^3=1$ has no nonzero integer solution (consecutive positive cubes differ by at least $7$), so $z^k\ge2^4=16$. If $Q/3^j=1$, then $Q\le3$, and $4Q-S^2=3(x-y)^2\ge0$ gives $S\le2\sqrt{Q}$ and $SQ\le2\cdot3^{3/2}<16$, a contradiction. So $Q/3^j$ has a prime factor $\ell$. Since $\ell\nmid 3S$ and $SQ=z^k$, the multiplicity of $\ell$ in $Q/3^j$ is $k$ times its multiplicity in $z$, hence at least $k$. Also $\ell\nmid y$, and $r=-x/y$ satisfies $r^2+r+1\equiv0$ modulo $\ell$ (because $Q=y^2(r^2+r+1)$), so $r^3\equiv1$; $r\equiv1$ would give $\ell\mid S$, so $r$ has order three, $3\mid \ell-1$ and $\ell\ge7$. Hence $Q/3^j\ge7^k$.

Step 5. Claim: $k\le38$. Uses: Steps 3 and 4. Fully derived in this book: $7^k<e^{75.08}$, while $39\ln 7\approx75.89>75.08$. ∎

The remaining cases $4\le k\le38$ and $k=3$ are handled in the proof of Theorem 1.2 below.

*Proof of Theorem 1.2, step by step.* This is the proof in Section 2.5 of the source.

Step 1. Claim: a counterexample gives a primitive sum $x^i+y^j-z^k=0$ of $3$-full numbers. Uses: Lemma 1.3. Fully derived in this book.

Step 2. Claim: if at most one exponent equals three, all three terms are below $2^{57}$. Uses: the last sentence of Theorem 1.6 (Theorem 1.2 of the source), proved in Section 2 and in Sections 3–7 of the source. The reduction in this step is fully derived in this book: the two terms with exponents at least four are $4$-full and satisfy the hypothesis of that sentence; the sentence itself is written out step by step only in Section 2, and Steps 1–3 there are not repeated in this book.

Step 3. Claim: the case of Step 2 does not occur. Uses: Proposition 3.1 (Lemma 2.1 of the source) and its search result. The reduction to the search (the proof of Proposition 3.1) is fully derived in this book; the search itself is a finite computation, rerun for this book as recorded in Section 5.

Step 4. Claim: if at least two exponents equal three, the equation can be written $x^3+y^3=z^k$ with $x,y,z$ pairwise coprime and nonzero, $z>0$ and $k\ge3$; and $k$ can be replaced by $d$, where $d$ is an odd prime divisor of $k$, or $d=4$ if $k$ has none. Uses: nothing. Fully derived in this book: if one of the two chosen cubes is on the right, negate the base of the other and move it to the right, interchanging the sides if necessary. If $k\ge3$ has no odd prime divisor, it is a power of $2$ at least $4$, so $4\mid k$. Writing $z^k=(z^{k/d})^d$ preserves coprimality.

Step 5. Claim: there is no solution for $d=3$, that is, three nonzero integer cubes cannot sum to zero. Uses: Lemma 2.3 of the source (a classical result, Euler's descent, with Gauss's congruence modulo $3$ used to handle the unit). The argument is in Section 2.3 of the source and is not repeated here.

Step 6. Claim: there is no solution for prime $d\ge7$. Uses: Lemma 2.4 of the source, which uses Step 2 of Proposition 3.2 (the primitive Eisenstein sum) and Theorem 1.7: extract a $d$th root of $\beta/\rho^j$, take the trace to obtain a divisor of $S$ of absolute value below $804$, and exclude the remaining cases by congruences. The argument is in Section 2.4 of the source and is not repeated here.

Step 7. Claim: there is no solution for $d=4,5$. Uses: Bruin's results on $x^3+y^3=z^4$ and $x^3+y^3=z^5$ (known results, Theorems 1 and 2 of Bruin as cited in the source), with signed cube bases allowed. Not repeated here.

Step 8. By Steps 2 and 3 there is no counterexample with at most one exponent equal to three; by Steps 4–7 there is none with at least two exponents equal to three. Hence $x,y,z$ have a common prime factor. Fully derived in this book. ∎

| Step | Results used | Fully derived in this book |
|---|---|---|
| 1 Primitive sum | Lemma 1.3 | Yes |
| 2 Size bound | Last sentence of Theorem 1.6 (source Theorem 1.2, Sections 3–7) | Reduction yes; the bound itself partly (Section 2, Steps 4–6) |
| 3 Finite search | Proposition 3.1 (source Lemma 2.1) | Reduction yes; computation rerun in Section 5 |
| 4 Two cubes and exponent reduction | None | Yes |
| 5 Exponent three | Lemma 2.3 of the source (classical descent) | No |
| 6 Prime exponent at least seven | Lemma 2.4 of the source; Proposition 3.2, Step 2; Theorem 1.7 | No |
| 7 Exponents four and five | Bruin, Theorems 1 and 2 | No |
| 8 Conclusion | Steps 2–7 | Yes |

**Theorem 3.3 (two classifications; preprint theorem).** (a) For positive integers $x,y>1$, $n>2$ and $q\ge2$, the only solutions of the Nagell–Ljunggren equation $(x^n-1)/(x-1)=y^q$ are $(x,y,n,q)=(3,11,5,2),(7,20,4,2),(18,7,3,3)$. (b) For nonzero rational $x,y$ and integer exponents $i,j\ge2$ other than $(2,2)$, the signed Catalan equation $\pm x^i\pm y^j=1$ has only the solution with summands $9,-8$ and exponents $2,3$ respectively, up to interchange.

Source: [Beal preprint](#/papers/385-1), Lemma 2.2, Section 2 and page 40.

## Gaps between powerful numbers

This section states the lower bound for the step of a three-term progression of powerful numbers (the Erdős–Mollin–Walsh problem) and explains how steps $1$ and $2$ are excluded. Powerful numbers are as in Definition 1.1.

**Theorem 4.1 (Erdős–Mollin–Walsh type gap bound; preprint theorem).** If integers $n>d>0$ are such that $n-d,n,n+d$ are all powerful, then

$$d\ge3,\qquad d>\frac{n^{1-3/\sqrt{10}}}{52}.$$

The second bound is independent of finite searches and strengthens with $n$; the first also requires treating smaller $n$.

**Lemma 4.2.** Every powerful number $n$ can be written uniquely as $n=r^2s^3$ with $s$ squarefree, and $s^6\le ns^3$.

*Proof.* Let $s$ be the product of the primes occurring an odd number of times in $n$. Their exponents are at least three; removing three copies of each leaves even exponents, and the other primes already have even exponents. So $n/s^3$ is a perfect square $r^2$. The parities of the exponents of $n$ determine $s$, so the representation is unique. From $s^3\mid n$ we get $s^3\le n$, that is, $s^6\le ns^3$. ∎

By Lemma 4.2, the bound on $ns^3$ in Theorem 15.4 of the source (a preprint theorem) limits the possible $s$ as well. The table lists the necessary conditions this theorem gives for steps $1$ and $2$, the search limits actually used and the number of pairs found.

| Step | Parity | Necessary condition from the source | Search limit | Distinct powerful pairs $n,n+d$ |
|---|---|---|---|---|
| $1$ | $4\mid n$ | $ns^3<2^{112.15}$ | $ns^3\le2^{114}$ | $46$ |
| $2$ | $n$ odd | $ns^3<2^{127.35}$ | $ns^3\le3\cdot2^{126}$ | $15$ |

**Remark 4.3.** Even for $s=1$, scanning squares one by one is too slow. The source writes $d(n+d)$ as the norm of $d+rs\sqrt{-ds}$. Given $n+d=u^2v^3$, the inequality $\min(u,v)\le(n+d)^{1/5}$ lets the search start with the smaller normalized norm in ideal lattices. Once the candidate pairs are listed, a single prime occurring exactly once in $n-d$ rules out each one. For example, $8,9$ is preceded by $7$, while $25,27$ at step two is preceded by $23$.

**Remark 4.4.** The source extends comparison to frequency intervals: the cost of adjustments at infinity bounds the total mean saving at finite places. The Beal preprint uses that paper's product formula for windows and does not need the enumeration of powerful pairs.

Source: [Erdős–Mollin–Walsh preprint](#/papers/385-2), Theorems 1.1, 1.2, 6.6 and 15.4.

## Rechecked steps

This section records two bounded checks made for this book against revision `d8a83e95` of the sources and their supplements, and the scope of formalization.

- **Beal.** We reran the [enumeration program](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/verification/direct/direct.cpp#L9-L42) of the source, which is the search of Proposition 3.1, with Clang 21 and C++17. The sets had 23,299 and 546,773 values. Across 271,433,350 pairs we obtained 167 sum hits and 258 difference hits, with zero coprime hits in either case. One identity can yield multiple hits. This check only covers the bounded case with at most one exponent equal to three.
- **Powerful numbers.** Independent Python calculations checked the [step-one table](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/verify/pairs.tsv), [prime certificates](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/verify/primes.json) and [step-two table with certificates](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/step2/pairs.json) row by row. All 61 pairs passed checks of their power decompositions, ranges, parity and simple prime factors in the preceding term. We used trial division for small primes and recursively checked multiplicative orders using factorizations of $p-1$ for larger ones. We did not rerun the [two full lattice searches](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/README.md), so this check cannot independently establish completeness.

**Remark 5.1 (formalization).** The [Family 385 Lean guide](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md) lists Beal's conjecture and the equal-exponent consequence, Fermat's Last Theorem. Its proof of Beal follows a different route, and the main theorems of the other three preprints are not covered by this formalization. Nor do we certify the spectral height inequalities on that basis. External checks are in the [verification records of the appendix](#/read/verification-audit). Follow-up preprints that assume the results of this chapter (gaps between powers, the strong Fermat–Catalan problem, the classification with unrestricted small-prime multiplicities, the Brocard–Ramanujan equation) are treated in the chapters "Equations in perfect powers", "Multiplicities of prime factors and powerful numbers" and "Alternative proofs and conditional routes" of the frontier part.

## Exercises

> Check: Verify that $2^3\,3^5\,73^3$ in Example 1.4 is $3$-full but not a perfect power. Why can it not be a term of the Beal equation?

> Solution: The orders $3,5,3$ of the three primes are all at least three, so it is $3$-full. If it equalled $w^k$ with $k\ge2$, then $k$ would divide every order, but $\gcd(3,5)=1$, a contradiction. Every term of the Beal equation is a perfect power with exponent at least three, so it cannot be a term, although it can occur in the primitive sums of $3$-full numbers treated by Theorem 1.6.

> Check: Write the powerful numbers $72$ and $500$ in the form $r^2s^3$ of Lemma 4.2.

> Solution: $72=2^3\cdot3^2$, where only $2$ occurs an odd number of times, so $s=2$, $r^2=72/8=9$ and $r=3$. $500=2^2\cdot5^3$, where only $5$ occurs an odd number of times, so $s=5$, $r^2=500/125=4$ and $r=2$.

> Check: Proposition 3.2 obtains $k\le38$ from $7^k<\exp(75.08)$. Why does the same inequality not give $k\le37$?

> Solution: $38\ln 7\approx73.94<75.08$, so $k=38$ is compatible with the inequality, while $39\ln 7\approx75.89>75.08$ excludes $k\ge39$. The remaining cases $4\le k\le38$ need other methods.

> Check: Why does Theorem 3.3(b) exclude $i=j=2$?

> Solution: $x^2-y^2=1$ has infinitely many rational solutions, for example $(5/4)^2-(3/4)^2=1$. This reflects a rational parametrization of a conic, so there is no finite classification when both exponents equal two.

> Check: Verify that $3^3+6^3=3^5$. Why is this not a counterexample to Theorem 1.2? Why can Step 1 of the proof of Theorem 1.2 not be used here?

> Solution: $27+216=243=3^5$. The three bases share the prime factor $3$, in accordance with Theorem 1.2, so this is no counterexample. The terms $27,216,243$ are not pairwise coprime and do not form a primitive sum, so neither Lemma 1.3 nor Theorem 1.6 applies. Cancelling the common factor $27$ gives $1+2^3=3^2$, whose exponent $2$ lies outside the range of the Beal equation.

> Check: In Step 5 of the proof of the $2^{57}$ statement, suppose one of the two terms other than $T$ has order exactly three at $2$. Then $C_X=0.224$ is no longer available, and for odd $T$ one must use the general constant of Lemma 7.1 of the source, $C_X=(\frac{1}{4}+\frac{5}{36})\ln 3+f_X+\frac{7}{24}\ln 2$ with $f_X=-0.31891$. Compute $C_X$ with coefficient $\frac{1}{6}$ and with coefficient $\frac{7}{24}$ on $\ln 2$, and find the bound on $H$ that Step 5 gives in the latter case.

> Solution: $(\frac{1}{4}+\frac{5}{36})\ln 3\approx0.388889\times1.098612\approx0.427238$; adding $f_X$ gives $0.108328$. With coefficient $\frac{1}{6}$ add $0.115525$ to get $0.223853<0.224$; with coefficient $\frac{7}{24}$ add $0.202168$ to get $0.310496<0.31050$. In the latter case $H<(0.368+0.3105+0.10009\ln 2)/(0.10009-\frac{1}{12})\approx0.747877/0.016757\approx44.63$, which exceeds $57\ln 2\approx39.51$. So to reach $2^{57}$ this argument needs the condition "order at least four outside $3$" at $2$: without it this step gives only $M<e^{44.63}$. This shows a limit of the argument, not that the statement fails in that case.

> Check: Take $x=3$ and $y=-1$. In the notation of the proof of Proposition 3.2 compute $S$, $Q$ and $j$, and for a prime factor $\ell$ of $Q/3^j$ verify the two conclusions of Step 4: $-x/y$ has order three modulo $\ell$, and $\ell\equiv1\pmod{3}$. Does this pair $x,y$ give a solution of $x^3+y^3=z^k$?

> Solution: $S=2$, $Q=9+3+1=13$, $3\nmid S$, so $j=0$ and $Q/3^j=13$ is coprime to $6S=12$. For $\ell=13$, $r=-x/y=3$ satisfies $r^2+r+1=13\equiv0$, and $3^3=27\equiv1\pmod{13}$ while $3≢1$, so the order is three; and $13=3\cdot4+1$. Since $x^3+y^3=26=2\cdot13$ is not a power with exponent at least three, this only illustrates the argument of Step 4 and is not a solution of the equation.

> Check: In Section 7 of the source the exponent in the first inequality of Theorem 1.6 is $3/\beta$ with $\beta=(G_3-\frac{1}{12})/z$, $z=\frac{1}{24}$ and $G_3=0.10009$; another coefficient is $\alpha=(2F-\frac{1}{3})/D_0$ with $F=0.17311$ and $D_0=0.03120$. Verify $3/\beta=37500/5027$ and $\alpha=1933/4680$, and compare $\alpha$ with $\beta$.

> Solution: $\beta=24G_3-2=0.40216=5027/12500$, so $3/\beta=37500/5027\approx7.4597$. Next $2F-\frac{1}{3}=\frac{3866}{300000}$, and dividing by $D_0=\frac{312}{10000}$ gives $\frac{3866}{9360}=\frac{1933}{4680}\approx0.41303$. So $\beta<\alpha$, and the source uses the smaller $\beta$ to state a bound valid for both measurements.
