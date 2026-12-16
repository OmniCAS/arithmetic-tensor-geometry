# Prime multiplicities, zeta zeros and height bounds

The ERH argument amplifies prime multiplicities. $abc$ counts each prime once. Both compare local divisibility to global size.

> Statements and key steps checked on 2026-12-16 against four OpenAI preprints dated December 11 and [released on December 12](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md#december-12-2026). The new results below are the authors’ claims. We have not independently verified the proofs. Unless marked otherwise, $\log$ denotes the natural logarithm.

## The scope of ERH and a consequence for short intervals

For a number field $K$, the norm $N(I)$ of a nonzero integral ideal is the size of the quotient of the ring of integers by $I$. The Dedekind zeta function is given in a right half-plane by

$$\zeta_K(s)=\sum_{I\ne 0} N(I)^{-s},\qquad \mathrm{Re}(s)>1.$$

[ERH Theorem 1.1 and Corollary 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L85-L122) concern the meromorphic continuation. The paper claims that for every number field, every zero in the open strip $0<\mathrm{Re}(s)<1$ lies on $\mathrm{Re}(s)=1/2$. Taking $K=\mathbb{Q}$ gives the classical RH.

- Finite-order Hecke $L$-functions are holomorphic in the open strip. Class field theory factors the Dedekind zeta function of the corresponding abelian extension into such functions. A strip zero of a factor survives in the product. This includes GRH for primitive Dirichlet characters.
- For a finite-dimensional complex representation of a finite Galois group, [Brauer induction](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11452-L11474) permits negative exponents in the factorization. The resulting assertion places both **zeros and poles** of Artin $L$-functions in the strip on the critical line. Poles on that line remain possible.

**December 16 follow-up. Can a pole survive on the line?** A pole of one factor could cancel a zero of another in the product. [Baiying Liu’s separate preprint v1, Theorem 1.1 and Table 1](https://hexagonmath.org/pdf/2612.02665v1#page=3) claims that for every finite Galois extension $E/F$ of number fields and every nontrivial irreducible complex representation $\rho$ of $\mathrm{Gal}(E/F)$, the Artin function $L(s,\rho,E/F)$ extends to an entire function. The aim is to isolate each factor and show that its order is nonnegative. Both arguments derive an interval bound on Frobenius correlations from Family 385’s [volume comparison for filtered jets, Theorem 8.4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L12103-L12122). They then extract orders using Gaussian tests or a Laplace transform, neither assuming ERH. [The author](https://hexagonmath.org/2612.02665v1) reports Lean formalization in progress. We have not independently verified this claim. The ERH audit does not cover it.

**Primes in short intervals.** [Appendix A, Corollary A.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11479-L11521) gives a quantitative application. Fix a finite Galois extension $L/F$ and a conjugacy class $C$. Write $D_L$ for the absolute discriminant and $n_L$ for the degree of $L$ over the rationals. For an absolute constant $c>0$, take $x\ge 2$ and $0<h\le x$ with

$$h\ge c\sqrt{x}\,(\log(2D_L)+n_L\log(x/h))$$

The conclusion gives a prime ideal of $F$ with Frobenius in $C$ whose norm is a rational prime in $(x,x+h)$ coprime to $D_L$. For $L=F=\mathbb{Q}$, a sufficiently large constant times $\sqrt{x}\log x$ suffices for the interval length when $x$ is large.

## Multiplicity in a four-row determinant

On a curve over a finite field the Stepanov–Bombieri method seeks a nonzero rational function with zeros of order at least $r$ at $N$ rational points and poles of total degree at most $D$. Equality of the degrees of zeros and poles gives $rN\le D$. For a nonzero integer $n$ divisible by $p^r$ for every prime $p\le M$, the counterpart is $r\sum_{p\le M}\log p\le \log|n|$.

[ERH §2.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L546-L585) collects the primes in one Vandermonde determinant. Evaluate the columns $1,Y,\ldots,Y^M$ at distinct integers $y_i\in[0,H]$ for $0\le i\le M$. Fix $p$. For $j=kp+s$ with $0\le s<p$, replace the degree-$j$ column by $Y^s(Y^p-Y)^k$. These polynomials are monic of the same degrees, so the change of basis is triangular with unit diagonal. Fermat’s little theorem makes each entry of the new column divisible by $p^k$. Hence

$$\sum_{p\le M}\sum_{j=1}^{M}\lfloor j/p\rfloor\log p\le \log|\det(y_i^j)|\le \frac{M(M+1)}{2}\log H.$$

**By hand.** Take $y_i=0,1,2,3$. Multiplying the positive pairwise differences gives $1!\,2!\,3!=12$.

| Prime | Columns after the change of basis | Guaranteed factor |
|---|---|---|
| $2$ | $1,Y,Y^2-Y,Y(Y^2-Y)$ | $2^2$ |
| $3$ | $1,Y,Y^2,Y^3-Y$ | $3$ |

Different changes of basis are possible because the determinant stays the same integer. Here the left side is exactly $\log 12$. As $M$ grows, dividing by the total degree gives each fixed $p$ a weight tending to $(\log p)/p$. Raising the determinant to the $m$th power multiplies the total degree by $m$ as well, leaving the normalized bound unchanged.

## What a tensor records

Consider the matrix $U$ with rows $(1,1)$ and $(1,1+p)$. Every entry is a unit modulo $p$. Subtract the first row from the second and then the first column from the second to get $\mathrm{diag}(1,p)$. With the two indices a unit apart, the geometric value is $\log 2$ while the local value is $\log(1+1/p)$. The gap records the coincidence of the two rows modulo $p$. Try the [Smith comparison example](#/algorithm/adelic-smith-comparison).

For a nonzero placed tensor $U$ with integer coefficients, [ERH §2.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L959-L1049) uses the normalization $\lambda=1$ to give

$$0\le \sum_p(H(U)-B_p(U))\le \log\|U\|_2.$$

Here $H$ is a fixed geometric functional, $B_p$ the supremum over compatible local functionals on $U$, and the right side uses the Euclidean norm of the coefficients. Each prime allows its own invertible integral changes of basis. A single global estimate for the same tensor controls all of them. For a scalar this recovers integer factorization in logarithmic form.

### How an auxiliary prime preserves a digit

The varying primes $p$ enter the count. A fixed auxiliary prime $q$ encodes digits. For $m=q^u$ we have $b^m\equiv b\pmod{q}$. [The split in ERH §1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L420-L518) encodes a high digit $v$ as

$$y=q^m v=w+(qb)^m,\qquad w=q^m(v-b^m).$$

Set $q=m=3$ and take $v=b$ in turn equal to $0,1,2$. The values of $w$ are $0,0,-162$, all zero modulo $81$. The exact outputs $y$ still take three values, $0,27,54$. The Vandermonde rows $(1,y,y^2)$ have rank $1$ when evaluated on the least residues modulo $27$ and rank $3$ at the exact values.

This introduces a power while preserving independence. One difficulty remains. The prime $p$ need not divide $qb$. The paper expands powers and selects terms according to the directions of the tensor indices in the plane. It tests multiplicity in every required direction while controlling how many digits remain distinguishable.

## From a zero off the line to a contradiction

**Step 1. Find a persistent excess of primes.** Start with $K=\mathbb{Q}$. If RH fails, the functional equation gives a strip zero to the right of $1/2$. [Section 2.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L652-L727) uses the explicit formula to turn the contribution of zeros into fluctuations of prime-power counts. Gaussian smoothing on a logarithmic scale isolates positive intervals. For large $X$ and a suitable $0<\delta<10^{-3}$, put $\xi=\delta/1000$ and take a power $m=q^u$ of order $X^{1/2-\delta}$. The paper constructs a union $E$ of intervals of total logarithmic length at most $\log q$. The same $E$ works for an entire range of dilations $s$, giving

$$S(X,s;E)=\sum_{sp/X\in E}\frac{p-1}{p^2}\log p\ge \log q+m^{-1+\xi}.$$

At just one dilation a set of length zero could collect every sampled point. Persistence matters. [Lemma 3.3 for number fields](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1704) passes to a Galois extension of degree $d$ and takes a completely split $q$ with a principal prime above it. It counts unramified primes with Frobenius in a chosen conjugacy class $C$, adding a weight $1/|C|$. The main term becomes $(\log q)/d$.

**Step 2. Amplify the excess.** In the rational case above, the weight $(p-1)/p^2$ comes from the coefficient valuation bound for a local Frobenius correction series. A local tag certifies a saving of this weight times $\log p$ per unit of exponent. Counting $m$ such savings requires passing the multiplicity test. Allow $A=\lfloor\sqrt{\log m}\rfloor$ additional digits for the exact outputs, keeping their absolute values below $q^{m+A}$. Then

$$m S(X,s;E)-(m+A)\log q\ge m^\xi-A\log q\to+\infty.$$

[The single-term model of §2.6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1090-L1226) explains the effect. In the translated polynomial $(Y+z)^{\ell}$ the term with $z^k$ carries a binomial coefficient. To cover a remaining cost of $R=m^\xi/2$ per power when $k>0$ would require $kR\le k\log(e\ell/k)$, hence $k/\ell\le e^{1-R}$. The fraction of the degree available to read an output tends to zero. In the full argument a supremum over weighted degree groups, called pressure, handles many terms and directions. Interpolation in characteristic zero recovers exact labels before coefficient reduction modulo $q$, keeping $0$ and $q$ distinct as labels.

**Why one half?** [The end of §5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3036-L3049) explains a second constraint. A signal at frequency about $1/m$ already incurs a factor of order $m$ in the angular estimate. Doing this for $m$ digits costs about $m^2$. Choosing $m$ just below the square-root scale amplifies the excess while leaving $m^{2+50\xi}$ smaller than $X$ by a power, since $(2+50\xi)(1/2-\delta)<1$. See also the [AI-written reading guide commissioned by Michael Rubinstein at Waterloo](https://math.uwaterloo.ca/~mrubinst/openai_erh/) (version 1.1, December 14, work in progress).

**Step 3. Compare incompatible bounds on one increment.** Append copies of auxiliary residues and $n$ exact outputs to an initial tensor $T$ to form $T^+$. Let $J$ be the residue-field geometric functional associated to $H$. [Section 5.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739) allows each residue copy the cost of sharing an independent $q$-valued label, the increase in convex-hull semiperimeter times $\log q$. Write $B_{\mathrm{low}}$ for the sum of these allowances. The excess per output is

$$e(T)=\frac{J(T^+)-H(T)-B_{\mathrm{low}}}{n}.$$

| [ERH Theorems 5.5 and 5.6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3049) | Hypotheses and quantifiers | Conclusion |
|---|---|---|
| Arithmetic upper bound | Given the persistent excess, **every** admissible family passing the size, placement and multiplicity tests | $e(T)\le o(1)$ |
| Geometric lower bound | Using the covering and gap conditions alone, for sufficiently large fixed $q$, extra independent digits give **one** admissible family | $e(T)\ge c_0 A-o(A)$ for fixed $c_0>0$ |

Fix the same pair $H,J$ and apply the upper bound to the family in the second row. This contradicts $A\to\infty$. The essential work is to pass the multiplicity tests in every direction while retaining growth after paying for the residues. [The closing argument](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11450) combines these parts. The four-row determinant and digit split above illustrate only their respective mechanisms.

## From Vojta’s inequality to abc

If a point meets a boundary with multiplicity ten at one prime, can we count that prime once and still control the height? [Vojta Theorem A](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L297) makes the following claim. Let $X$ be smooth, proper and integral over a number field $K$, let $D$ be a reduced divisor with geometric normal crossings, possibly empty, and let $A$ be a big line bundle. Fix a model, height presentations, a finite set $S$ of places including the archimedean ones, an integer $r\ge1$ and a positive rational $\eta$. One can compute a proper closed set $Z$ containing $D$ and a positive integer $C$. For points outside $Z$ with $F=K(x)$ and $[F:K]\le r$,

$$h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C.$$

- The left side is the log canonical height. The term $d(F)=\log|\mathrm{Disc}(F)|/[F:\mathbb{Q}]$ accounts for ramification with coefficient one.
- $N_S^{(1)}$ ranges over finite places $w$ outside the model exclusions where the point reduces into the boundary. Each contributes $\log|\kappa(w)|/[F:\mathbb{Q}]$ once, even when several branches meet.
- In positive dimension one can prescribe any integer as $C$ if $Z$ may change. The procedure searches for a proof that a proposed pair works and gives no running time bound.

**Three marks by hand.** Take $X=\mathbb{P}^1$, $D=[0]+[1]+[\infty]$ with the standard model and no finite exclusions. The degree of $K_X+D$ is $-2+3=1$. For coprime positive integers $a+b=c$, the point $x=a/c$ has height $\log c$. Reduction to $0,1,\infty$ detects the primes dividing $a,b,c$ respectively. For $1+8=9$, the point $1/9$ reduces to $1$ modulo $2$ and to infinity modulo $3$. Although $8=2^3$ and $9=3^2$, the truncated count is just $\log 2+\log 3=\log 6$.

Over the rationals $d(\mathbb{Q})=0$. Absorb the finitely many exceptional points on the line into the constant. Taking $\eta=\epsilon/(1+\epsilon)$ and rearranging gives

$$\frac{\log c}{1+\epsilon}\le \log \mathrm{rad}(abc)+C',\qquad c\le e^{(1+\epsilon)C'}\mathrm{rad}(abc)^{1+\epsilon}.$$

The radical multiplies distinct prime divisors only. [The three-mark corollary and proof](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L298-L354) also explain how the discriminant term compensates for a drop in the truncated count under field extension.

### How many exceptional intervals, and where is the last one?

The direct argument in [abc Theorem D](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L252-L274) bounds how many intervals $[2^{2^j},2^{2^{j+1}})$ contain a triple with $c\ge \mathrm{rad}(abc)^{1+\epsilon}$. Even a single such interval could have an enormous index.

The papers cite one another at different stages. The direct proof encodes three divisibility conditions in three integer matrices. One can choose a different matrix at each place, so applying the product formula separately cannot control the sum of the local minima. [Common Witt expansions](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L409-L482) require one polynomial matrix to act on all three matrices so the low weighted-degree coefficients agree at many labels and give the identity at the target. This lets adelic comparison relate the local conditions. The Vojta paper takes independently established arithmetic lemmas and substitutes [auxiliary points built by congruences](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L544-L620) for multiple violations. Its [Appendix A, Theorem A.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L7887-L7916) returns to one triple and supplies the explicit bound of [abc Theorem A](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L116-L154). For real $\epsilon>0$ put $N=1+\lceil 1/\epsilon\rceil$, $\mathrm{tow}_0(t)=t$ and $\mathrm{tow}_{j+1}(t)=2^{\mathrm{tow}_j(t)}$. The claim is

$$c\le \max\{\mathrm{tow}_6(10^{15}N),\mathrm{rad}(abc)^{1+\epsilon}\}.$$

**Why does computing the least multiplier need another step?** The ratio $c/\mathrm{rad}(abc)^{1+\epsilon}$ beyond that threshold is at most $1$, but $(1,1,2)$ only gives a lower bound of $2^{-\epsilon}$ on its maximum. Above the threshold for $\epsilon/2$ and with $c>2^{2+\epsilon}$, the ratio is at most $c^{-\epsilon/(2+\epsilon)}<2^{-\epsilon}$. A finite search now suffices. For $\epsilon=u/v$ one can compare the rationals $c^v/\mathrm{rad}(abc)^{u+v}$ exactly. [The algorithm](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L5036-L5074) establishes computability. A six-level exponential tower still puts exhaustive search far beyond practical reach.

### A different exceptional locus for strong Bombieri–Lang

[Vojta Theorems B and C](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L370-L460) give a geometric exceptional locus for a geometrically integral projective pair $(X,D)$ of log general type. It consists of $D$ and all positive-dimensional geometric subvarieties that fail to be of log general type relative to the boundary. The paper claims this union is proper and closed. Write $U$ for its complement. When $D$ is empty and the base field is finitely generated of characteristic zero, $U(K')$ is finite for each finitely generated extension $K'$. With a boundary the finiteness statement concerns integral sections of a specified model over a finitely generated ring whose generic points lie in $U$. Theorem A computes some exceptional set. These finiteness arguments give no algorithm to compute this geometric locus or list all rational points outside it.

## A dimension constraint for Zilber–Pink

This branch uses [finite-precision period comparison](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/build/main.tex#L432-L508). In a complex mixed Shimura variety $S$, write $S_Z$ for the smallest special subvariety containing an irreducible $Z$. Its defect is $\delta(Z)=\dim S_Z-\dim Z$. An irreducible relatively closed $Z$ in a locally closed $Y$ is optimal when every strictly larger irreducible relatively closed subvariety in $Y$ has greater defect.

For example, a Hodge generic irreducible curve in the triple product of modular curves $Y(1)^3$ has defect $3-1=2$. A point on it representing three mutually isogenous elliptic curves without complex multiplication lies on a special curve by modular equations. The point itself is not special and has defect $1$. It is therefore optimal.

How do periods help? In the reduction, low-complexity equations tested at finite precision give a candidate $W$ that might enlarge an optimum $Z$. Comparing tangent vectors on the period graph with the motion of Hodge flags gives, for $a(W)=\dim S_W$,

$$a(W)+\dim Z\le \dim W+a(Z),\qquad \delta(W)\le \delta(Z).$$

A strict enlargement would violate optimality. Once $W=Z$, the degree and height bounds from the equations apply to $Z$ itself. [Theorems 1.1 and 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/build/main.tex#L185-L268) have distinct input requirements.

- Fix a complex mixed Shimura variety and a locally closed embedding in projective space. For an irreducible locally closed complex subvariety of degree at most $d$, a recursive function $F_S(d)$ bounds the **sum of degrees** of all optima. Transcendental coefficients are allowed here.
- Fix a connected variety at congruence level, an embedding of the canonical model over the algebraic numbers and the required period data. For locally closed input given by a finite Boolean combination of polynomial equations over a number field, even reducible input, one can list all optima, defects and special closures. The algorithm does not recognize Shimura structures from arbitrary equations.

## Verification links

Source lines are pinned to the version checked on 2026-12-16. Compare the quantifiers with the Lean scopes for [Family 384](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/384.md#L7-L17) and [Family 383](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md#L9-L31). The [audit ledger](#/read/verification-audit) separates external replay from verification in this repository.
