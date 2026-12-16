# From the logarithmic derivative of ζ to a prime excess

How does RH control the prime counting error? If a zero were off the line, could it force a positive excess across many windows at once?

## Why the logarithmic derivative counts prime powers

Write $s=\sigma+it$. For $\sigma>1$, a prime $p$ contributes $\sum_{k\ge 1}p^{-ks}/k$ to the logarithm of the Euler product for $\zeta(s)$. Differentiation cancels the denominator $k$. Locally uniform absolute convergence gives

$$F(s)=-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge 1}(\log p)p^{-ks}=\sum_{n\ge 1}\Lambda(n)n^{-s}.$$

The von Mangoldt function has $\Lambda(p^k)=\log p$ and vanishes elsewhere. Write $\psi(x)=\sum_{n\le x}\Lambda(n)$, $\theta(x)=\sum_{p\le x}\log p$, and let $\pi(x)$ count the primes up to $x$. All logarithms are natural.

**What does the change of weights cost?** At $x=10$, the terms $4,8,9$ give $\psi(10)-\theta(10)=2\log 2+\log 3$. In general, Chebyshev's estimate $\theta(y)\ll y$ gives

$$\psi(x)-\theta(x)=\theta(\sqrt{x})+\sum_{3\le k\le \log x/\log 2}\theta(x^{1/k})=\theta(\sqrt{x})+O(x^{1/3}\log x).$$

By the prime number theorem, the first term is asymptotic to $\sqrt{x}$. Higher prime powers fit within a square-root error with logarithmic losses. The squares need separate attention when the sign of a deviation on this scale matters.

## Perron inversion and the cost of truncation

Take $c>1$. Expanding $F$ on a vertical line gives each term a kernel $K_T(y)$ with $y=x/n$.

$$K_T(y)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}\frac{y^s}{s}\,ds,\qquad \sum_{n\ge 1}\Lambda(n)K_T(x/n)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}F(s)\frac{x^s}{s}\,ds.$$

As $T\to\infty$, close the contour to the left for $y>1$, picking up $1$ at the origin. For $0<y<1$, close to the right to get $0$. At $y=1$, direct integration gives $\mathrm{arctan}(T/c)/\pi\to 1/2$. Thus [Perron inversion](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#tpf2) returns the midpoint $\psi_0(x)$ of the one-sided limits at a jump.

> Check: At $x=9$, how far is the symmetric limit of the integral from $\psi(9)$? What changes at $x=10$?

> Solution: Only $n=x$ can receive half weight. Since $9=3^2$, we get $\psi_0(9)=\psi(9)-(\log 3)/2$. At $10$ there is no discrepancy because $\Lambda(10)=0$.

**Moving the contour at finite height.** The simple pole of $\zeta$ at $1$ gives $F$ residue $+1$. Near a zero $\rho$ of multiplicity $r$, write $\zeta(s)=(s-\rho)^r g(s)$ with $g(\rho)\ne 0$. Thus $F$ has residue $-r$. The two residues of the integrand contribute $x$ and $-rx^\rho/\rho$.

We still need bounds on the truncation error, the horizontal sides and the new vertical line. In [Theorem 21 of Tao's notes](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#vnmef), set the parameter to $1/4$. Let $Z(T)$ consist of the nontrivial zeros $\rho=\beta+i\gamma$ with $\beta\ge 1/4$ and $|\gamma|\le T$, counted with multiplicity. For any $x,T\ge 2$,

$$\psi(x)=x-\sum_{\rho\in Z(T)}\frac{x^\rho}{\rho}+O(x^{1/4}\log^2 T+\frac{x}{T}\log^2 x).$$

The left side includes the endpoint in full. The difference at a jump fits in the error. At fixed $x$ the first error bound grows with $T$, so taking $T$ to infinity here does not yield a pointwise identity.

## Why a square-root error is equivalent to RH

A pair of simple conjugate zeros in the truncated sum contributes the following to $\psi(x)-x$.

$$-2x^\beta\,\mathrm{Re}\left(\frac{e^{i\gamma\log x}}{\rho}\right).$$

After division by $x^\beta$, the oscillation has period $2\pi/|\gamma|$ in $\log x$ and amplitude $2/|\rho|$. Even when $\beta>1/2$, the term changes sign and other zeros can cancel it. We can prove the equivalence without a pointwise lower bound.

**From zeros to error.** Assume RH and take $T=x$. Every numerator has modulus $\sqrt{x}$. Use the classical estimate $N(T)\ll T\log T$ for the number of nontrivial zeros with absolute height at most $T$, counted with multiplicity. In $2^j<|\gamma|\le 2^{j+1}$ there are $O(2^j(j+1))$ terms, each with $1/|\rho|$ at most $2^{-j}$. Including the finitely many low zeros, the sum of reciprocal moduli is $O(\log^2 x)$. The truncated formula gives

$$\psi(x)=x+O(\sqrt{x}\log^2 x).$$

**From error to zeros.** Partial summation of the Dirichlet series for $\sigma>1$ gives

$$F(s)-\frac{s}{s-1}=s∫_1^\infty(\psi(t)-t)t^{-s-1}\,dt.$$

The error bound makes the integral absolutely and uniformly convergent on compact subsets of $\sigma>1/2$, hence holomorphic there. Any zero in this region would create a pole on the left. The functional equation then excludes zeros in the left half of the strip by symmetry. This proves the [classical equivalence](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#equi), taking meromorphic continuation, the functional equation and the zero count as inputs.

**Returning to the prime count.** By the first section, the same error estimate holds for $\theta$. Multiplying each prime weight by $1/\log p$ and summing by parts yields

$$\pi(x)=\frac{\theta(x)}{\log x}+∫_2^x\frac{\theta(t)}{t\log^2 t}\,dt.$$

The main term $t$ gives $\mathrm{Li}(x)=∫_2^x dt/\log t$ up to a constant. The endpoint error is $O(\sqrt{x}\log x)$, while the integral error is only $O(\sqrt{x})$. In reverse, partial summation of $\pi$ with weight $\log t$ recovers the error bound for $\theta$. Thus $\pi(x)=\mathrm{Li}(x)+O(\sqrt{x}\log x)$ is also equivalent to RH. [DLMF §27.12](https://dlmf.nist.gov/27.12#E7) gives a version with an explicit constant.

> Check: Assuming RH, would $T=x^{1/3}$ suffice to get the square-root bound directly from this truncated formula?

> Solution: The zero sum still meets the target, but the truncation bound contains $x^{2/3}\log^2 x$. This is too large. Taking $T=\sqrt{x}$ already brings it down to the required scale.

## What one prime contributes in a number field

In a number field $K$, the norm of a nonzero integral ideal $I$ is $N(I)=|\mathcal{O}_K/I|$. The Euler product for the Dedekind function $\zeta_K(s)=\sum_{I\ne 0}N(I)^{-s}$ runs over prime ideals $P$. Thus

$$-\frac{\zeta_K'(s)}{\zeta_K(s)}=\sum_P\sum_{k\ge 1}(\log N(P))N(P)^{-ks},\qquad \sigma>1.$$

Let $K/\mathbb{Q}$ be Galois of degree $d$, with group $G$. A prime $P$ above an unramified $p$ determines a [Frobenius element](https://math.mit.edu/classes/18.785/2021fa/LectureNotes21.pdf#page=1) acting on the residue field by $z\mapsto z^p$. Changing $P$ only changes the conjugate representative. The order $f$ of this element is the residue degree. There are $d/f$ such primes $P$, each of norm $p^f$. Together they contribute

$$d\log p\sum_{k\ge 1}p^{-fks}.$$

**Example.** In $\mathbb{Q}(i)$, the prime $5$ splits and $3$ is inert because $-1$ is a square modulo $5$ and a nonsquare modulo $3$. Their first terms in the series are $2(\log 5)5^{-s}$ and $2(\log 3)9^{-s}$. A cutoff at ideal norm $8$ sees only the former.

**From orders to conjugacy classes.** Elements of equal order may lie in different conjugacy classes. Artin functions can distinguish them using characters $\chi$. At unramified $p$, the coefficient of $p^{-ks}$ in the negative logarithmic derivative is $\chi(\mathrm{Frob}_p^k)\log p$. Each irreducible representation occurs in the regular representation with multiplicity equal to its dimension. Thus [Artin formalism](https://jmilne.org/math/CourseNotes/CFT.pdf#page=271) gives

$$\zeta_K(s)=\prod_{\chi\in\mathrm{Irr}(G)}L(s,\chi)^{\chi(1)}.$$

ERH places the zeros in $0<\sigma<1$ of every Dedekind zeta function on $\sigma=1/2$. Passing to individual factors requires class field theory and Brauer induction. The former identifies the finite-order one-dimensional cases with Hecke factors holomorphic in the strip. The latter expresses general Artin functions as quotients of products of those factors. Hence ERH confines both zeros and poles in the strip to the critical line. Ruling out poles on the line requires a further argument. See the [proof of Corollary 1.2 in the manuscript](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11452-L11474).

> Check: In $\mathbb{Q}(i)$ take $C$ to be the identity class. Compute $F_C(\mathrm{Frob}_p)$ and $F_C(\mathrm{Frob}_p^2)$ for $p=3,5$. Can we use the coefficients of the logarithmic derivative directly to count only primes?

> Solution: At $3$ the Frobenius has order $2$, giving $0,1$. At $5$ it is the identity, giving $1,1$. Even though $3$ does not split, $3^2$ still appears in the weighted series. A sum over primes alone needs a separate bound on higher powers.

## From an off-line zero to a positive excess at finite scales

This section explains the argument by contradiction in the December 11, 2026 ERH preprint. We checked the cited passages and teaching references on 2026-12-16. The new claims connecting classical formulas to tensor comparison have not been independently proved here.

**Smoothing on the log scale.** Take a smooth compactly supported function $W$ and write $M_W(z)=∫_{\mathbb{R}} W(v)e^{zv}\,dv$. At scale $X$, invert $F(1+z)M_W(z)X^z$ on $\mathrm{Re}(z)=1$. Shifting to $-3/2$ and using the rapid vertical decay of $M_W$ gives, over the rationals,

$$\sum_{n\ge 1}\frac{\Lambda(n)}{n}W(\log(n/X))=M_W(0)-\sum_\rho M_W(\rho-1)X^{\rho-1}+O_W(X^{-1}).$$

The sum over zeros converges absolutely and counts multiplicity. The weight $1/n$ turns the main term into a fixed area in log coordinates and changes the power for a critical-line zero from $X^{1/2}$ to $X^{-1/2}$. For a conjugacy class $C$ in the number field setting, let $F_C$ be $1/|C|$ on $C$ and zero elsewhere. Its group average is $1/d$. In the [manuscript's explicit formula](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1790-L1872), unramified prime powers acquire a factor $F_C(\mathrm{Frob}_p^k)$, ramified primes retain local corrections, and the main term becomes $M_W(0)/d$. The residue $r_C(\rho)$ of the corresponding logarithmic derivative replaces the minus sign. It includes multiplicity, so each distinct zero occurs once.

**Where can a positive sign come from?** At a real zero, the identity class has a negative residue, while $\sum_C|C|r_C(\rho)=0$ because combining the classes recovers the rational zeta function, which has no real zero in the open strip. Another class must have positive residue. A nonreal zero also requires control of phase. The authors [convolve an interval indicator with a Gaussian of variance $c\log X$](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L1928). At $\rho-1$ this multiplies the modulus of the transform by

$$X^{c((1-\beta)^2-\gamma^2)/2}.$$

Even if there is no rightmost zero, the $-\gamma^2$ term leaves only finitely many candidates for the largest exponent. The exponents are affine in $c$. Taking $c>0$ small and avoiding at most countably many intersections isolates a real zero or a conjugate pair. In the latter case, moving the center to $X/a$, the authors [keep full intervals where $\mathrm{cos}(\theta_X-\gamma\log a)\ge 1/2$](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1929-L1998). The phase $\theta_X$ is independent of the dilation $a$. This yields a range of positive deviations.

**The cost of removing higher powers.** Choose an off-line zero $\beta_{*}+i\gamma_{*}$ with $\beta_{*}>1/2+10\delta$. The manuscript reserves a smoothed excess of $X^{-1/2+7\delta}$. Since the weight changes with $X$, the contour error needs a fresh estimate. After truncating the Gaussian tails, the terms with $p^k$ in $[Y,eY]$ and $k\ge 2$ number at most $O(\sqrt{Y}\log Y)$, each of weight $O((\log Y)/Y)$. Summing geometrically from the lowest scale $Y=Xm^{-2\xi}$ with the parameters below costs $O(X^{-1/2}m^\xi\log^2 X)$, smaller than the margin. Passing from smooth weights to intervals still takes a separate argument.

**What does tensor comparison require?** In [Definition 3.2 and Lemma 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1704), assuming ERH fails, the authors obtain a Galois number field and $0<\delta<10^{-3}$. Put $\xi=\delta/1000$. One can fix an arbitrarily large suitable prime $q$ that splits completely and has a principal prime above it. Take $m=q^u$ of order $X^{1/2-\delta}$. For all sufficiently large $X$, there is a union of intervals $E$ and a collection of dilations $a$. Let $P(a)$ consist of the unramified primes with $ap/X\in E$. For every prescribed $a$, the same $E$ must satisfy

$$\sum_{p\in P(a)}F_C(\mathrm{Frob}_p)\frac{p-1}{p^2}\log p\ge\frac{\log q}{d}+m^{-1+\xi}.$$

The set $E$ comes from trimming a thin boundary off a fundamental domain for multiplication by $q$. The main term uses the full logarithmic length $\log q$ before trimming. The weight $1/p-1/p^2$ matches the local tensor estimate. An isolated surplus of primes would not give these simultaneous inequalities.

After multiplication by the multiplicity $m$, the main term cancels the leading height cost of encoding $m$ digits. The surplus of at least $m^\xi$ dominates the cost of order $\sqrt{\log m}$ for extra digits. The [two comparison bounds in the preprint](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3049) then make conflicting predictions for the same pair of functionals. Under the prime excess, every admissible tensor family would have net gain per lane $e(T)\le o(1)$. The geometric construction claims a family whose gain is at least a positive constant times $\sqrt{\log m}$ up to lower-order terms. Continue to [From prime multiplicities to zeros](#/read/zeta-and-heights) for a four-by-four determinant illustrating the role of local divisibility.
