# Zeta functions and L-functions

This chapter defines the Riemann zeta function and Dedekind zeta functions, defines the von Mangoldt function and the Chebyshev functions from the logarithmic derivative, writes down Perron inversion and the truncated explicit formula, and proves that the Riemann hypothesis is equivalent to a square-root error in prime counting (Theorem 4.4). Finally it defines L-functions of Hecke characters and Artin representations, states the Artin holomorphy conjecture, and proves that the zeros of Dedekind zeta functions control the zeros and poles of Artin L-functions (Propositions 5.8 and 5.10). Everything not proved here is a known theorem with its source given. The chapter depends on places of number fields, ideal norms and the idele class group from [Chapter 4](#/read/valuations) (Definitions 3.1 and 3.6). All logarithms are natural and written $\log$; the complex variable is $s=\sigma+it$.

## The Riemann zeta function and Dedekind zeta functions

This section defines the two kinds of zeta functions and states their Euler products, analytic continuation and functional equations.

**Definition 1.1 (Riemann zeta function).** For $\sigma>1$ put $\zeta(s)=\sum_{n\ge1}n^{-s}$. By unique factorization and absolute convergence,

$$\zeta(s)=\prod_p(1-p^{-s})^{-1},\qquad \sigma>1.$$

The right side is the Euler product.

**Theorem 1.2 (Riemann).** $\zeta$ continues meromorphically to the whole plane; its only pole is a simple pole at $s=1$ with residue 1. With $\Gamma_{\mathbb{R}}(s)=\pi^{-s/2}\Gamma(s/2)$, the completed zeta function $\xi(s)=\Gamma_{\mathbb{R}}(s)\zeta(s)$ satisfies $\xi(s)=\xi(1-s)$. $\zeta$ has simple zeros at $s=-2,-4,\ldots$, the trivial zeros; all other zeros lie in the critical strip $0<\sigma<1$, are called nontrivial zeros, and are symmetric about $\sigma=1/2$ and about the real axis.

This is classical (Riemann 1859; the absence of zeros on the line $\sigma=1$ was proved by Hadamard and de la Vallée Poussin in 1896) and is not proved here.

**Definition 1.3 (ideal norm and Dedekind zeta function).** Let $K$ be a number field with ring of integers $\mathcal{O}_K$; the norm of a nonzero integral ideal $I$ is $N(I)=|\mathcal{O}_K/I|$. For $\sigma>1$ put $\zeta_K(s)=\sum_{I\ne 0}N(I)^{-s}$. By unique factorization of ideals, $\zeta_K(s)=\prod_P(1-N(P)^{-s})^{-1}$, with $P$ running over nonzero prime ideals. $\zeta_{\mathbb{Q}}=\zeta$.

**Theorem 1.4 (Hecke).** Let $K$ have $r_1$ real embeddings, $r_2$ pairs of complex embeddings and discriminant $d_K$. Put $\Gamma_{\mathbb{C}}(s)=2(2\pi)^{-s}\Gamma(s)$ and

$$\Lambda_K(s)=|d_K|^{s/2}\Gamma_{\mathbb{R}}(s)^{r_1}\Gamma_{\mathbb{C}}(s)^{r_2}\zeta_K(s).$$

Then $\zeta_K$ continues meromorphically to the whole plane with a single simple pole at $s=1$, and $\Lambda_K(s)=\Lambda_K(1-s)$.

This is classical (Hecke 1917) and is not proved here. The zeros of $\zeta_K$ in the open strip $0<\sigma<1$ are its nontrivial zeros.

**Example 1.5.** Keeping only the factors $p=2,3$ of the Euler product, at $s=2$ we get $(1-\frac{1}{4})^{-1}(1-\frac{1}{9})^{-1}=\frac{4}{3}\cdot \frac{9}{8}=\frac{3}{2}$. Expanding the two geometric series, this equals $\sum n^{-2}$ over the positive integers $n$ of the form $2^a3^b$. Those up to $10$ are $1,2,3,4,6,8,9$; the missing $5,7,10$ are exactly the numbers with a prime factor at least $5$. For comparison, $\sum_{n\le10}n^{-2}\approx1.5498$.

## The logarithmic derivative and the von Mangoldt function

This section proves that the Dirichlet coefficients of $-\zeta'/\zeta$ are the von Mangoldt function, estimates the difference between counting prime powers and counting primes, and computes the contribution of an unramified prime to the logarithmic derivative in a number field.

**Definition 2.1 (von Mangoldt function and Chebyshev functions).** For a prime $p$ and $k\ge1$ put $\Lambda(p^k)=\log p$, and $\Lambda=0$ at other positive integers. For real $x$ put $\psi(x)=\sum_{n\le x}\Lambda(n)$ and $\theta(x)=\sum_{p\le x}\log p$, and let $\pi(x)$ be the number of primes up to $x$.

**Proposition 2.2.** For $\sigma>1$,

$$F(s)=-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge 1}(\log p)p^{-ks}=\sum_{n\ge 1}\Lambda(n)n^{-s}.$$

*Proof.* For $\sigma>1$ the Euler product converges absolutely; taking logarithms gives $\log \zeta(s)=\sum_p\sum_{k\ge1}p^{-ks}/k$, a series converging absolutely and locally uniformly for $\sigma>1$, which may be differentiated term by term. Differentiating in $s$, the $(p,k)$ term gives $-(\log p)p^{-ks}$, the factor $k$ cancelling the denominator. Regrouping by $n=p^k$ gives the last equality. ∎

**Example 2.3.** $\psi(10)-\theta(10)=2\log 2+\log 3$, coming from the prime powers $4,8,9$.

**Theorem 2.4 (Chebyshev's estimate).** $\theta(y)\ll y$.

This is classical (Chebyshev 1852). We prove $\theta(y)\le y\log 4$.

*Proof.* First we prove $\theta(n)\le n\log 4$ for positive integers $n$. $\theta(1)=0$ and $\theta(2)=\log 2$. Let $n\ge3$ and assume the claim for smaller positive integers. If $n$ is even, it is not prime and $\theta(n)=\theta(n-1)\le(n-1)\log 4$. If $n=2m+1$ with $m\ge1$, put $C=\frac{(2m+1)!}{m!(m+1)!}$. Every prime $p$ with $m+2\le p\le2m+1$ divides $(2m+1)!$ but not $m!(m+1)!$, so the product of these primes divides $C$. $C$ occurs twice in $\sum_{k=0}^{2m+1}\frac{(2m+1)!}{k!(2m+1-k)!}=2^{2m+1}$ (at $k=m$ and $k=m+1$), so $C\le4^m$. Hence $\theta(2m+1)-\theta(m+1)\le m\log 4$; by the induction hypothesis $\theta(m+1)\le(m+1)\log 4$, and adding gives $\theta(2m+1)\le(2m+1)\log 4$. For real $y\ge1$, $\theta(y)=\theta(\lfloor y\rfloor)\le y\log 4$; for $y<2$, $\theta(y)=0$. ∎

**Proposition 2.5.** For $x\ge2$,

$$\psi(x)-\theta(x)=\theta(\sqrt{x})+\sum_{3\le k\le \log x/\log 2}\theta(x^{1/k})=\theta(\sqrt{x})+O(x^{1/3}\log x).$$

*Proof.* Grouping by the exponent $k$ gives $\psi(x)=\sum_{k\ge1}\theta(x^{1/k})$. For $k>\log x/\log 2$ we have $x^{1/k}<2$ and the term vanishes, which gives the first equality. By Theorem 2.4 each term with $k\ge3$ is $O(x^{1/3})$, and there are $O(\log x)$ terms, which gives the second. ∎

**Remark 2.6.** By the prime number theorem (Hadamard and de la Vallée Poussin 1896), $\psi(x)\sim x$, and $\theta(\sqrt{x})$ is asymptotic to $\sqrt{x}$. For a square-root error with logarithmic loss, prime powers can be absorbed into the error term; to decide the sign of a deviation at the same scale, prime squares must be treated separately.

**Proposition 2.7.** For $\sigma>1$,

$$-\frac{\zeta_K'(s)}{\zeta_K(s)}=\sum_P\sum_{k\ge 1}(\log N(P))N(P)^{-ks}.$$

*Proof.* Take logarithms of the Euler product of Definition 1.3 and differentiate term by term, as in the proof of Proposition 2.2. ∎

**Definition 2.8 (Frobenius element).** Let $K/\mathbb{Q}$ be a Galois extension of degree $d$ with group $G$. For an unramified prime $p$ and a prime ideal $P$ above it, the [Frobenius element](https://math.mit.edu/classes/18.785/2021fa/LectureNotes21.pdf#page=1) $\mathrm{Frob}_P\in G$ is the unique element fixing $P$ and acting on the residue field as $z\mapsto z^p$. Changing $P$ replaces it by a conjugate; its conjugacy class is written $\mathrm{Frob}_p$.

**Proposition 2.9.** In the setting of Definition 2.8, let $\mathrm{Frob}_P$ have order $f$. Then $f$ is the residue degree, there are exactly $d/f$ prime ideals above $p$, each of norm $p^f$, and the total contribution of $p$ to Proposition 2.7 is

$$d\log p\sum_{k\ge 1}p^{-fks}.$$

*Proof.* $\mathrm{Frob}_P$ generates the decomposition group of $P$, which is isomorphic to the Galois group of the residue field extension, a cyclic group of order $f$; so the order is the residue degree $f$. Since $p$ is unramified, $efg=d$ with $e=1$ gives $g=d/f$ prime ideals, each of norm $p^f$. Substituting in Proposition 2.7, each $P$ contributes $f\log p\sum_k p^{-fks}$; multiplying by $d/f$ gives the claim. ∎

**Example 2.10.** In $\mathbb{Q}(i)$, $-1$ is a square modulo $5$ but not modulo $3$. So $5$ splits and $3$ is inert. Their first terms in the series are $2(\log 5)5^{-s}$ and $2(\log 3)9^{-s}$. Truncating at ideal norm $8$ shows only the former.

**Definition 2.11 (weight of a conjugacy class).** For a conjugacy class $C$ of $G$, let $F_C$ take the value $1/|C|$ on $C$ and zero on the other elements of $G$. Its average over $G$ is $1/d$.

**Theorem 2.12 (Chebotarev density theorem).** In the setting of Definition 2.8, for every conjugacy class $C$ the primes with $\mathrm{Frob}_p=C$ have density $|C|/d$ among all primes.

This is classical (Chebotarev 1926) and is not proved here.

## Explicit formulas and zero counting

This section writes $\psi$ as a vertical line integral by Perron's formula, computes the residues of the integrand, states the truncated explicit formula and zero counting, and gives a smoothed explicit formula.

**Definition 3.1 (Perron kernel).** Take $c>1$ and $T>0$. For $y>0$ define $K_T(y)$ as on the left below; expanding $F$, its $n$th term contains $K_T(x/n)$, which gives the identity on the right.

$$K_T(y)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}\frac{y^s}{s}\,ds,\qquad \sum_{n\ge 1}\Lambda(n)K_T(x/n)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}F(s)\frac{x^s}{s}\,ds.$$

**Lemma 3.2.** As $T\to \infty$, $K_T(y)$ tends to $1$ for $y>1$, to $0$ for $0<y<1$, and to $1/2$ for $y=1$.

*Proof.* Let $y>1$ and $U>0$, and take the counterclockwise rectangular contour with vertices $c-iT$, $c+iT$, $-U+iT$, $-U-iT$. The only pole of $y^s/s$ inside is $s=0$, with residue $1$. On the left vertical side $|y^s|=y^{-U}$, $|s|\ge U$ and the length is $2T$, so that integral is at most $2Ty^{-U}/U$ in absolute value and tends to zero as $U\to \infty$. On the two horizontal sides $|s|\ge T$, and each integral is at most $\frac{1}{T}∫_{-\infty}^{c}y^\sigma\,d\sigma=\frac{y^c}{T\log y}$ in absolute value. Hence

$$|K_T(y)-1|\le \frac{y^c}{\pi T|\log y|}.$$

Let $0<y<1$ and take instead the rectangle with vertices $c\pm iT$, $U\pm iT$, which contains no pole. The integral over the right vertical side is at most $2Ty^{U}/U$, which tends to zero as $U\to \infty$; each horizontal side contributes at most $\frac{1}{T}∫_{c}^{\infty}y^\sigma\,d\sigma=\frac{y^c}{T|\log y|}$. So the same bound holds for $|K_T(y)|$. In both cases the bound tends to zero as $T\to \infty$. If $y=1$, put $s=c+it$; then $K_T(1)=\frac{1}{2\pi}∫_{-T}^{T}\frac{dt}{c+it}$. The imaginary part of the integrand is odd and the real part is $c/(c^2+t^2)$, so $K_T(1)=\mathrm{arctan}(T/c)/\pi \to 1/2$. ∎

**Corollary 3.3.** Let $\psi_0(x)$ be the average of the left and right limits of $\psi$ at $x$. As $T\to \infty$, the integral on the right of Definition 3.1 tends to $\psi_0(x)$.

*Proof.* Let $\delta(y)$ be $1$ for $y>1$, $0$ for $0<y<1$ and $1/2$ for $y=1$; then $\psi_0(x)=\sum_n\Lambda(n)\delta(x/n)$. On the segment $\mathrm{Re}\,s=c$ the series of $F(s)$ is dominated by the convergent series $\sum_n\Lambda(n)n^{-c}$ and can be integrated term by term, so the integral on the right of Definition 3.1 equals $\sum_n\Lambda(n)K_T(x/n)$. If $x$ is an integer, the term $n=x$ differs from its limit by $\Lambda(x)|K_T(1)-\frac{1}{2}|$, which tends to zero by Lemma 3.2. Let $\eta$ be the minimum of $|\log(x/n)|$ over $n\ne x$; apart from finitely many $n$ we have $|\log(x/n)|\ge \log 2$, so $\eta>0$. By the inequality in the proof of Lemma 3.2, the remaining differences sum to at most $\frac{x^c}{\pi T\eta}\sum_n\Lambda(n)n^{-c}$, which tends to zero as $T\to \infty$. See also [Perron inversion](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#tpf2). ∎

**Lemma 3.4 (residues).** The residue of $F$ at $s=1$ is $+1$. If $\rho$ is a zero of $\zeta$ of multiplicity $r$, the residue of $F$ at $\rho$ is $-r$. Hence the residues of $F(s)x^s/s$ at $1$ and $\rho$ are $x$ and $-rx^\rho/\rho$.

*Proof.* $\zeta$ has a simple pole at $1$; writing $\zeta(s)=(s-1)^{-1}g(s)$ with $g(1)\ne0$ gives $\zeta'/\zeta=-1/(s-1)+g'/g$, so $F$ has residue $+1$. Near $\rho$ write $\zeta(s)=(s-\rho)^r g(s)$ with $g(\rho)\ne 0$; then $\zeta'/\zeta=r/(s-\rho)+g'/g$, so $F$ has residue $-r$. Multiplying by $x^s/s$, holomorphic at both points, gives the last statement. ∎

**Theorem 3.5 (truncated explicit formula).** Let $Z(T)$ be the set of nontrivial zeros $\rho=\beta+i\gamma$ with $\beta \ge 1/4$ and $|\gamma|\le T$, counted with multiplicity. For all $x,T\ge 2$,

$$\psi(x)=x-\sum_{\rho \in Z(T)}\frac{x^\rho}{\rho}+O(x^{1/4}\log^2 T+\frac{x}{T}\log^2 x).$$

This is [Theorem 21 of Tao's notes](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#vnmef) with parameter $1/4$, a known result. Besides Lemma 3.4 its proof estimates the truncation error, the two horizontal sides and the new vertical side.

**Remark 3.6.** The left side of Theorem 3.5 counts endpoints with full weight; the half-weight discrepancy at jumps is inside the error. For fixed $x$ the first error term grows with $T$, so one cannot let $T\to \infty$ here to obtain a pointwise identity.

**Theorem 3.7 (zero counting).** Let $N(T)$ be the number of nontrivial zeros with height of absolute value at most $T$, counted with multiplicity. Then $N(T)\ll T\log T$.

This is classical and is not proved here; the sharper Riemann–von Mangoldt formula gives $N(T)/2=\frac{T}{2\pi}\log \frac{T}{2\pi}-\frac{T}{2\pi}+O(\log T)$, where $N(T)/2$ is the number of zeros with $0<\gamma \le T$.

**Definition 3.8 (smoothing on the logarithmic axis).** Take a smooth compactly supported function $W:\mathbb{R}\to \mathbb{R}$ and put $M_W(z)=∫_{\mathbb{R}} W(v)e^{zv}\,dv$. It is entire and decays rapidly along vertical lines.

**Proposition 3.9 (smoothed explicit formula).** Let $X$ be the central scale. Over the rationals,

$$\sum_{n\ge 1}\frac{\Lambda(n)}{n}W(\log(n/X))=M_W(0)-\sum_\rho M_W(\rho-1)X^{\rho-1}+O_W(X^{-1}).$$

The zero sum is counted with multiplicity and converges absolutely.

*Sketch of proof.* Inverting $F(1+z)M_W(z)X^z$ on $\mathrm{Re}(z)=1$ gives the left side. Move the line of integration to $\mathrm{Re}(z)=-3/2$; by the rapid decay of $M_W$ along vertical lines the horizontal sides contribute nothing in the limit. The residue at $z=0$ gives $M_W(0)$, Lemma 3.4 gives the zero terms at $z=\rho-1$, and the integral on the new vertical line is $O_W(X^{-1})$. ∎

**Remark 3.10.** The weight $1/n$ makes the main term a fixed logarithmic area, and changes the power coming from zeros on the critical line from $X^{1/2}$ to $X^{-1/2}$.

**Example 3.11.** Take $c=2$ and $T=2$. Then $K_T(1)=\mathrm{arctan}(1)/\pi=1/4$, still far from the limit $1/2$; for $T=200$, $K_T(1)=\mathrm{arctan}(100)/\pi \approx0.4968$. For $y=e$, $c=2$, $T=100$, the inequality in the proof of Lemma 3.2 gives $|K_T(e)-1|\le e^2/(100\pi)\approx0.0235$.

## The Riemann hypothesis and its error form

This section states the Riemann hypothesis and the extended Riemann hypothesis, proves that the Riemann hypothesis is equivalent to $\psi(x)=x+O(\sqrt{x}\log^2 x)$, translates this into a statement about $\pi(x)$, and finally proves Landau's lemma on Dirichlet integrals.

**Conjecture 4.1 (Riemann hypothesis, RH).** The nontrivial zeros of $\zeta$ all satisfy $\sigma=1/2$.

**Conjecture 4.2 (extended Riemann hypothesis, ERH).** For every number field $K$, the zeros of $\zeta_K$ in $0<\sigma<1$ all satisfy $\sigma=1/2$.

**Lemma 4.3.** A pair of conjugate simple zeros $\rho,\bar{\rho}$ contributes to $\psi(x)-x$ in the truncated sum of Theorem 3.5 the amount

$$-2x^\beta\,\mathrm{Re}\left(\frac{e^{i\gamma \log x}}{\rho}\right).$$

*Proof.* $x^{\bar{\rho}}/\bar{\rho}$ is the complex conjugate of $x^\rho/\rho$, so the two sum to $2\mathrm{Re}(x^\rho/\rho)$, and $x^\rho=x^\beta e^{i\gamma \log x}$. ∎

After removing $x^\beta$, this contribution has period $2\pi/|\gamma|$ in $\log x$ and amplitude $2/|\rho|$. Even for $\beta>1/2$ it changes sign and may cancel against other zeros. The proof of the equivalence below needs no pointwise lower bound.

**Theorem 4.4 (square-root error characterization of RH).** RH holds if and only if

$$\psi(x)=x+O(\sqrt{x}\log^2 x).$$

This is a [classical equivalence](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#equi). The analytic input of the proof below is the meromorphic continuation and functional equation of zeta and Theorem 3.7.

*Proof.* Assume RH. Take $T=x$ in Theorem 3.5; each numerator has modulus $\sqrt{x}$. By Theorem 3.7 there are $O(2^j(j+1))$ zeros with $2^j<|\gamma|\le 2^{j+1}$, each with $1/|\rho|$ at most $2^{-j}$. Together with the finitely many zeros of bounded height, summing over $j\le \log x/\log 2$ gives $\sum_{\rho \in Z(x)}1/|\rho|=O(\log^2 x)$. The truncation error is $O(x^{1/4}\log^2 x+\log^2 x)$, which gives the estimate.

Conversely, assume the estimate. Partial summation of the Dirichlet series gives, for $\sigma>1$,

$$F(s)-\frac{s}{s-1}=s∫_1^\infty(\psi(t)-t)t^{-s-1}\,dt.$$

By the assumed estimate the integral converges absolutely and uniformly on compact subsets of $\sigma>1/2$, hence is holomorphic there and continues the left side analytically. A zero of zeta with $\sigma>1/2$ would, by Lemma 3.4, give a pole of the left side there, a contradiction. The functional equation reflects zeros symmetrically about $\sigma=1/2$, so the left half of the strip has no zeros either. ∎

**Proposition 4.5.** For $x\ge2$,

$$\pi(x)=\frac{\theta(x)}{\log x}+∫_2^x\frac{\theta(t)}{t\log^2 t}\,dt.$$

*Proof.* For a prime $p\le x$, $\frac{1}{\log p}=\frac{1}{\log x}+∫_p^x\frac{dt}{t\log^2 t}$. Multiply by $\log p$ and sum over $p\le x$. The left side becomes $\pi(x)$, the first term on the right becomes $\theta(x)/\log x$, and after exchanging the finite sum with the integral the second term becomes $∫_2^x(\sum_{p\le t}\log p)\frac{dt}{t\log^2 t}$, which is the stated integral. ∎

**Corollary 4.6.** Put $\mathrm{Li}(x)=∫_2^x dt/\log t$. Then RH holds if and only if $\pi(x)=\mathrm{Li}(x)+O(\sqrt{x}\log x)$.

*Proof.* Assume RH. By Theorem 4.4 and Proposition 2.5, $\theta(x)=x+O(\sqrt{x}\log^2 x)$. Substituting in Proposition 4.5, the main term $t$ gives $\mathrm{Li}(x)$ plus a constant, the boundary error is $O(\sqrt{x}\log x)$, and the integral error is $O(∫_2^x t^{-1/2}\,dt)=O(\sqrt{x})$. Conversely, partial summation of $\pi$ with weight $\log t$ gives the error bound $O(\sqrt{x}\log^2 x)$ for $\theta$, then Proposition 2.5 gives the bound for $\psi$, and Theorem 4.4 gives RH. ∎

A version with explicit constants is in [DLMF §27.12](https://dlmf.nist.gov/27.12#E7).

**Lemma 4.7 (Landau's lemma).** Let $U\ge0$ be locally integrable on $[0,\infty)$, let the integral $B(z)=∫_0^\infty e^{-zT}U(T)\,dT$ converge for some real $z$, and let $\sigma>-\infty$ be the infimum of its abscissae of convergence. Then $B$ does not continue holomorphically to any neighbourhood of the real point $\sigma$.

*Proof.* Suppose $B$ is holomorphic on $|z-\sigma|<4\epsilon$. Differentiation under the integral sign at $\sigma+\epsilon$ is legitimate, and $B^{(k)}(\sigma+\epsilon)=∫_0^\infty(-T)^ke^{-(\sigma+\epsilon)T}U(T)\,dT$. The Taylor series converges at $\sigma-\epsilon$ with nonnegative terms, and the monotone convergence theorem gives

$$B(\sigma-\epsilon)=\sum_{k\ge0}\frac{(2\epsilon)^k}{k!}∫_0^\infty T^ke^{-(\sigma+\epsilon)T}U(T)\,dT=∫_0^\infty e^{-(\sigma-\epsilon)T}U(T)\,dT<\infty,$$

contradicting the definition of $\sigma$. ∎

**Example 4.8.** Numerical computation gives the first nontrivial zero of $\zeta$ as $\rho_1=\frac{1}{2}+i\gamma_1$ with $\gamma_1\approx14.134725$ (see the [LMFDB table of zeta zeros](https://www.lmfdb.org/zeros/zeta/)). Hence $|\rho_1|\approx14.1436$; in Lemma 4.3 this pair of zeros has amplitude $2/|\rho_1|\approx0.1414$ and period $2\pi/\gamma_1\approx0.4445$ in $\log x$. For example, at $x=10^6$ the contribution of this pair to $\psi(x)-x$ has absolute value at most $10^3\cdot0.1414\approx141$.

## L-functions of Hecke characters and Artin representations

This section fixes a number field $F$, defines Hecke and Artin L-functions, states the Artin formalism, Brauer's theorem and the Artin holomorphy conjecture, and proves that the zeros of Dedekind zeta functions control the zeros and poles of Artin L-functions. Write $N𝔭=|\mathcal O_F/𝔭|$ and let $C_F$ be the idele class group (Definition 3.6 of Chapter 4). The order $\mathrm{ord}_{s_0}$ is positive at zeros and negative at poles. In this section completed L-functions are written $\Lambda(s,\cdot)$; they are told apart from the von Mangoldt function $\Lambda(n)$ by their arguments.

**Definition 5.1 (Hecke character).** A Hecke character of $F$ is a continuous homomorphism $\omega:C_F\to \mathbb{C}^{\times}$. If $|\omega|=1$, $\omega$ is unitary; if its image is finite, $\omega$ has finite order. The norm character is written $N_F$, with $N_F(𝔭)=N𝔭$. For real $t$, $\omega N_F^{it}$ is again unitary.

**Definition 5.2 (Hecke L-function).** Let $\omega$ be a unitary Hecke character with conductor $𝔣$. For prime ideals not dividing $𝔣$, $\omega(𝔭)$ is the value of the local component of $\omega$ at $𝔭$ on a uniformizer. For $\mathrm{Re}\,s>1$ put

$$L_F(s,\omega)=\prod_{𝔭\nmid𝔣}(1-\omega(𝔭)N𝔭^{-s})^{-1}.$$

For $\omega=1$ this is the Dedekind zeta function $\zeta_F$. By definition, $L_F(s,\omega N_F^{it})=L_F(s-it,\omega)$. Multiplying an L-function by local factors made of $\Gamma$ functions at the infinite places and by a power of the conductor gives the completed L-function, written $\Lambda$.

**Theorem 5.3 (Hecke).** Let $\omega$ be a unitary Hecke character. $\Lambda(s,\omega)$ continues meromorphically to the whole plane and satisfies $\Lambda(s,\omega)=W(\omega)\Lambda(1-s,\bar{\omega})$ with $|W(\omega)|=1$. If $\omega$ is not of the form $N_F^{it}$, then $L_F(s,\omega)$ is entire; if $\omega=N_F^{it}$, it equals $\zeta_F(s-it)$ and has a single simple pole at $1+it$. The Gamma factors of a finite-order character have neither zeros nor poles in the open strip $0<\mathrm{Re}\,s<1$.

This is classical (Hecke 1918–1920) and is not proved here.

**Definition 5.4 (Artin L-function).** Let $E/F$ be a finite Galois extension with group $G$, and $\rho:G\to \mathrm{GL}(V)$ a finite-dimensional complex representation with character $\chi$. For a prime ideal $𝔭$ of $F$, choose a prime above it, let $I_{𝔭}$ be the inertia group and $\phi_{𝔭}$ a lift of the arithmetic Frobenius. For $\mathrm{Re}\,s>1$ put

$$L(s,\rho)=\prod_{𝔭}\det(1-N𝔭^{-s}\rho(\phi_{𝔭})\mid V^{I_{𝔭}})^{-1}.$$

The completed function is $\Lambda(s,\rho)=Q(\rho)^{s/2}\Gamma_\infty(s,\rho)L(s,\rho)$, where $Q(\rho)$ is determined by the discriminant and the Artin conductor and $\Gamma_\infty$ is a product of Gamma factors. For $F=\mathbb{Q}$, $\Gamma_\infty(s,\rho)=\Gamma_{\mathbb{R}}(s)^{r_+}\Gamma_{\mathbb{R}}(s+1)^{r_-}$, where $r_{\pm}$ are the multiplicities of the eigenvalues $\pm1$ of complex conjugation.

**Lemma 5.5 (Artin formalism).** (a) $L(s,\rho_1\oplus \rho_2)=L(s,\rho_1)L(s,\rho_2)$. (b) For a subgroup $H=\mathrm{Gal}(E/K)$ and a representation $\sigma$ of $H$, $L(s,\mathrm{Ind}_H^G\sigma)=L_K(s,\sigma)$. (c) Under Artin reciprocity, one-dimensional representations correspond to finite-order Hecke characters with the same L-functions. (d) $\zeta_E(s)=\prod_{\psi \in \mathrm{Irr}(G)}L(s,\psi)^{\psi(1)}$. If $G$ is abelian, then $\zeta_E(s)=\prod_{\eta}L_F(s,\eta)$ with $\eta$ running over the characters of $G$. (e) For $F=\mathbb{Q}$, the coefficient of $p^{-ks}$ in $-L'/L(s,\chi)$ at an unramified $p$ is $\chi(\mathrm{Frob}_p^k)\log p$.

These are classical; see [the Artin formalism](https://jmilne.org/math/CourseNotes/CFT.pdf#page=271). Part (d) comes from the fact that each irreducible representation occurs in the regular representation with multiplicity equal to its dimension. Elements of the same order need not be conjugate, and characters distinguish conjugacy classes.

**Theorem 5.6 (Brauer induction theorem).** Every character $\chi$ can be written $\sum_i n_i\mathrm{Ind}_{H_i}^G\lambda_i$ with $n_i\in \mathbb{Z}$ and one-dimensional characters $\lambda_i$. Hence $L(s,\rho)=\prod_i L_{K_i}(s,\lambda_i)^{n_i}$ continues meromorphically to the whole plane and satisfies $\Lambda(s,\rho)=W(\rho)\Lambda(1-s,\rho^{∨})$ with $|W(\rho)|=1$.

This is classical (Brauer 1947) and is not proved here.

**Conjecture 5.7 (Artin holomorphy conjecture).** For every nontrivial irreducible $\rho$, $L(s,\rho)$ is entire.

The $n_i$ may be negative, so Theorem 5.6 does not imply Conjecture 5.7. The following inequality shows how far information on the zeros of Dedekind zeta functions controls Artin L-functions.

**Proposition 5.8 (an inequality of Foote–Murty type).** Let $E/F$ be a finite Galois extension with group $G$ and $s_0$ a point of the open strip $0<\mathrm{Re}\,s<1$. Put $n_\psi=\mathrm{ord}_{s_0}L(s,\psi)$ and $m=\mathrm{ord}_{s_0}\zeta_E$. Then

$$\sum_{\psi \in \mathrm{Irr}(G)}n_\psi^2\le m^2.$$

*Proof.* Put $Θ=\sum_\psi n_\psi \psi$. For a cyclic subgroup $U$, Frobenius reciprocity and Lemma 5.5 (b) give $Θ|_U=\sum_{\lambda}\mathrm{ord}_{s_0}L(s,\lambda)\lambda$, with $\lambda$ running over the characters of $U$; the L-functions on the right are finite-order Hecke L-functions of $E/E^U$. By Theorem 5.3 they are holomorphic in the open strip, so the coefficients are nonnegative; by Lemma 5.5 (d) they sum to $m$. Hence $Θ|_U$ is a genuine character of degree $m$, and $|Θ(g)|\le m$ for $g\in U$. Taking $U=⟨g⟩$ gives $|Θ(g)|\le m$ for all $g$. By the orthogonality relations, $\sum_\psi n_\psi^2=|G|^{-1}\sum_g|Θ(g)|^2\le m^2$. ∎

The prototype of this inequality is in the work of Foote and Murty from 1989 on zeros and poles of Artin L-functions.

**Corollary 5.9.** In the notation of Proposition 5.8, if $\zeta_E(s_0)\ne0$, then every $L(s,\psi)$ is holomorphic and nonzero at $s_0$.

*Proof.* For $m=0$, Proposition 5.8 gives $n_\psi=0$ for every $\psi$. ∎

**Proposition 5.10.** If ERH holds, then the zeros in the open strip of finite-order Hecke L-functions, and the zeros and poles in the open strip of Artin L-functions, all lie on $\mathrm{Re}\,s=1/2$.

*Proof.* For Artin L-functions use Corollary 5.9 and Conjecture 4.2. By Lemma 5.5 (c) a finite-order Hecke L-function is a one-dimensional Artin L-function, and by Theorem 5.3 it is holomorphic in the open strip. ∎

**Remark 5.11.** On the critical line $m$ may be positive, and Proposition 5.8 allows some $n_\psi$ to be negative. So information on the zeros of Dedekind zeta functions places the zeros and poles of Artin L-functions on the line together, but cannot exclude poles on the line.

**Definition 5.12 (Selberg class).** A Dirichlet series $F(s)=\sum_{n\ge1}a_F(n)n^{-s}$ belongs to the Selberg class $S$ if the following hold: the series converges absolutely for $\mathrm{Re}\,s>1$, $a_F(1)=1$, and $a_F(n)\ll_\eta n^\eta$ for every $\eta>0$; there is an integer $m_F\ge0$ such that $(s-1)^{m_F}F(s)$ continues to an entire function of finite order; there are $Q_F>0$, $\lambda_j>0$, $\mathrm{Re}\,\mu_j\ge0$ and $|w_F|=1$ with

$$\Lambda_F(s)=Q_F^{s}F(s)\prod_{j=1}^{r}\Gamma(\lambda_js+\mu_j),\qquad \Lambda_F(s)=w_F\bar{\Lambda}_F(1-\bar{s});$$

and there is $c_0<1/2$ such that $\log F(s)=\sum_p\sum_{l\ge1}b_F(p^l)p^{-ls}$ for $\mathrm{Re}\,s>1$ with $b_F(p^l)\ll p^{lc_0}$. Here $\bar{\Lambda}_F(1-\bar{s})$ denotes the complex conjugate of $\Lambda_F(1-\bar{s})$. The degree is $d_F=2\sum_j\lambda_j$. If $F\ne1$ and every factorization $F=GH$ in $S$ has $G=1$ or $H=1$, then $F$ is primitive.

The Selberg class was introduced by Selberg in 1989. L-functions of primitive Dirichlet characters and Dedekind zeta functions belong to $S$. Definition 5.12 asks only for an Euler product, a functional equation and growth conditions; it does not ask that the function come from a Galois or automorphic representation.

**Example 5.13.** Take $F=\mathbb{Q}$, $E=\mathbb{Q}(i)$, $G=\{1,g\}$ and $\mathrm{Irr}(G)=\{1,\eta\}$. By Lemma 5.5 (d), $\zeta_E(s)=\zeta(s)L(s,\eta)$. The prime $3$ is inert with $\eta(3)=-1$, and its Euler factor is $(1-9^{-s})^{-1}=(1-3^{-s})^{-1}(1+3^{-s})^{-1}$; the prime $5$ splits with $\eta(5)=1$, and its Euler factor is $(1-5^{-s})^{-2}$. In Proposition 5.8, $Θ=n_1+n_\eta \eta$ with $Θ(1)=n_1+n_\eta=m$ and $Θ(g)=n_1-n_\eta$, and the orthogonality relations give $n_1^2+n_\eta^2=\frac{1}{2}(Θ(1)^2+Θ(g)^2)$. Both $\zeta$ and $L(s,\eta)$ are holomorphic in the open strip (Theorems 1.2 and 5.3), so $n_1,n_\eta \ge0$ and $|Θ(g)|\le m$. For instance, $n_1=2$ and $n_\eta=1$ give $m=3$ and a left side $5\le9$.

## Exercises

> Check: At $x=9$, how far is the symmetric limit of the integral in Corollary 3.3 from $\psi(9)$? What changes at $x=10$?

> Solution: Only $n=x$ can receive half weight. Since $9=3^2$, we get $\psi_0(9)=\psi(9)-(\log 3)/2$. At $10$ there is no discrepancy because $\Lambda(10)=0$.

> Check: Assuming RH, would $T=x^{1/3}$ suffice to get the square-root bound directly from the truncated formula of Theorem 3.5?

> Solution: The zero sum still meets the target, but the truncation bound contains $x^{2/3}\log^2 x$. This is too large. Taking $T=\sqrt{x}$ already brings it down to the required scale.

> Check: In $\mathbb{Q}(i)$ take $C$ to be the identity class. Compute $F_C(\mathrm{Frob}_p)$ and $F_C(\mathrm{Frob}_p^2)$ for $p=3,5$. Can we use the coefficients of the logarithmic derivative directly to count only primes?

> Solution: At $3$ the Frobenius has order $2$, giving $0,1$. At $5$ it is the identity, giving $1,1$. Even though $3$ does not split, $3^2$ still appears in the weighted series. A sum over primes alone needs a separate bound on higher powers.

> Check: In $\mathbb{Q}(i)$ the group $G$ has order two. Use Lemma 5.5 (d) to check the coefficients of $3^{-s}$ and $5^{-s}$ in $\zeta_{\mathbb{Q}(i)}$.

> Solution: $\zeta_{\mathbb{Q}(i)}=\zeta \cdot L(s,\eta)$ with $\eta$ the nontrivial character, $\eta(p)=1$ for $p\equiv1\pmod{4}$ and $\eta(p)=-1$ for $p\equiv3\pmod{4}$. The coefficient of $5^{-s}$ is $1+\eta(5)=2$, matching the two ideals of norm $5$; the coefficient of $3^{-s}$ is $1+\eta(3)=0$, and there is no ideal of norm $3$.

> Check: Use the first equality of Proposition 2.5 to compute $\psi(30)-\theta(30)$, and check it by listing the prime powers.

> Solution: $\theta(\sqrt{30})=\theta(5)=\log 30$, $\theta(30^{1/3})=\theta(3.10\ldots)=\log 6$, $\theta(30^{1/4})=\theta(2.34\ldots)=\log 2$, and $30^{1/5}<2$ for $k=5$. The sum is $\log 360$. Listing directly: $4,8,16$ each contribute $\log 2$, $9,27$ each contribute $\log 3$ and $25$ contributes $\log 5$, for a total of $\log(8\cdot9\cdot5)=\log 360$.

> Check: Take $m=5$ in the proof of Theorem 2.4. Write down $C$ and check the two facts used.

> Solution: $C=\frac{11!}{5!\,6!}=462=2\cdot3\cdot7\cdot11$. The primes with $7\le p\le11$ are $7,11$, and their product $77$ divides $462$. Also $462\le4^5=1024$. Hence $\theta(11)-\theta(6)\le \log 462$; in fact $\theta(11)-\theta(6)=\log 77$, and $\theta(11)=\log 2310\approx7.75\le11\log 4\approx15.25$.

> Check: Lemma 4.7 requires $U\ge0$. Without this condition, take $U(T)=(-1)^{\lfloor T\rfloor}$. Does the conclusion still hold?

> Solution: No. For $\mathrm{Re}\,z>0$, $B(z)=\frac{1-e^{-z}}{z}\sum_{k\ge0}(-1)^ke^{-kz}=\frac{1-e^{-z}}{z(1+e^{-z})}$. For real $z\le0$ the integral diverges, so the infimum of the abscissas of convergence is $0$. But the right side is holomorphic near $z=0$, with value tending to $1/2$, and its nearest singularities are $z=\pm i\pi$. The step in the proof where the Taylor coefficients are nonnegative depends on $U\ge0$.

> Check: Proposition 2.9 requires $p$ to be unramified. In $\mathbb{Q}(i)$ the prime $2=-i(1+i)^2$ ramifies. What goes wrong if the formula is applied anyway?

> Solution: There is a single prime ideal $(1+i)$ above $2$, of norm $2$, and by Proposition 2.7 its contribution is $\log 2\sum_k2^{-ks}$. Applying $d\log p\sum_kp^{-fks}$ with $d=2$, $f=1$ would give $2\log 2\sum_k2^{-ks}$, twice too much. The reason is that $e=2$, so $efg=d$ gives $g=1$ rather than $d/f=2$; moreover, the Frobenius element is not even defined at a ramified prime.
