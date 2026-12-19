# The Beal theorem and powerful numbers

This chapter states the Beal theorem (a preprint theorem) and the size bound for primes of order three, explains how the bound comes from the absolute spectral height inequality through two covers, and reduces it to a finite search and known power equations; finally it states the gap bound for three-term progressions of powerful numbers and records the bounded computations rechecked for this book. Section 1 gives the precise statements and their scope. Section 2 treats the two covers and the 57-bit bound. Section 3 passes from the finite bound to power equations. Section 4 treats gaps between powerful numbers. Section 5 lists the rechecked steps. Weil heights, radicals and the statement of Beal's conjecture are in [Heights](#/read/heights); the two-layer local quantities $c_v,d_v$ and the spectral height are in [Two-layer local quantities and the spectral height](#/read/spectral-height-def); the general inequality used here is in [The absolute spectral height inequality](#/read/absolute-height-inequality); the simultaneous comparison it relies on is in [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). All logarithms are natural.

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

*Sketch of proof of the $2^{57}$ statement in Theorem 1.6.* Take points above $-B/C$ on $D$ or $X$ and choose what to measure as in the table of Definition 2.2. By Lemma 2.1 the depth of approximation at each prime equals the order of that prime in the corresponding term; for terms in which every prime other than $3$ has order at least four, the two-layer local quantities of Chapter 16 give enough local gain. Substituting these gains into the inequality of Chapter 17, the leading mean height on the right is $H/6$ or $H/12$, the sum of coefficients on the left exceeds it, and rearranging gives the two bounds on $H$ of Proposition 2.3. ∎

Source: [Beal preprint](#/papers/385-1), Section 3 and the numerical computation on page 34; for the inequality used, see the [absolute spectral height preprint](#/papers/385-4), Theorems 2.1 and 3.3.

## From the finite bound to power equations

This section completes the treatment of the Beal equation from Theorems 1.6 and 1.7 and states two further classifications from the same preprint.

**Proposition 3.1 (at most one exponent equals three).** Assume Theorem 1.6. A counterexample to Theorem 1.2 with at most one exponent equal to three appears in the following finite search. Let $S$ consist of all positive fourth and higher powers below $2^{57}$, including $1$, and let $T$ be $S$ together with all positive cubes in the same range. For each $u\le v$ in $S$, test whether $u+v$ or $v-u$ lies in $T$, and for each hit test $\gcd(u,v)=1$.

*Proof.* By Lemma 1.3 a counterexample gives a primitive sum of $3$-full numbers. The two terms with exponents at least four are $4$-full and satisfy the last sentence of Theorem 1.6, so all three terms have absolute value below $2^{57}$. Call these two terms $u\le v$; they lie in $S$ and are coprime. The third term is a power with exponent at least three and lies in $T$. If the third term is $z^k$, it equals $u+v$; otherwise $v=z^k$ and the third term equals $v-u$. ∎

Section 5 records the rerun of this search.

**Proposition 3.2 (at least two exponents equal three).** Allow signed cube bases and write $x^3+y^3=z^k$ with $k\ge4$. In the Eisenstein integers let $\zeta$ be a primitive cube root of unity and put $S=x+y$, $\beta=\zeta x+\zeta^2 y$. Then $S+\beta+\bar{\beta}=0$ and $S\beta\bar{\beta}=z^k$. If $3\mid S$, divide all terms by $\zeta-\zeta^2$. Lemma 2.2 of the source gives a primitive 4-full sum, and with Theorem 1.7 this yields

$$7^k\le\frac{x^2-xy+y^2}{3^j}<\exp(75.08),\qquad j=1\ \text{if}\ 3\mid S,\quad j=0\ \text{otherwise}.$$

Hence $k\le38$.

*Sketch of proof.* The right inequality comes from Lemma 2.2 of the preprint and Theorem 1.7 ($75.08=2\times37.54$). Put $Q=x^2-xy+y^2$. Lemma 2.2 of the preprint also shows that $Q/3^j$ is coprime to $6S$ and greater than $1$. Take any prime factor $\ell$ of $Q/3^j$. From $SQ=z^k$ and $\ell\nmid 3S$, the multiplicity of $\ell$ in $Q/3^j$ is $k$ times its multiplicity in $z$, hence at least $k$. Since $x,y$ are coprime, $\ell\nmid y$; the residue $r=-x/y$ satisfies $r^2+r+1\equiv0$ modulo $\ell$, so $r^3\equiv1$, and $\ell\ne3$ gives $r≢1$, so $r$ has order three. Hence $3\mid \ell-1$ and $\ell\ge7$, so $Q/3^j\ge7^k$. Since $75.08<39\ln 7$, $k\le38$. The remaining cases $4\le k\le38$ are finished using exponent reduction, earlier results for small exponents and congruences; the case $k=3$ uses classical descent.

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
