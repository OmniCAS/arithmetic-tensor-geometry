# The extended Riemann hypothesis for Dedekind zeta functions

This chapter states the extended Riemann hypothesis for Dedekind zeta functions (a preprint theorem) with its direct consequences, and writes out the skeleton of the proof in the source. Section 1 states the theorem, its consequences for Hecke and Artin $L$-functions and for primes in short intervals. Section 2 proves a multiplicity bound for a Vandermonde determinant. Section 3 explains what tensor comparison records beyond entrywise divisibility. Section 4 gives the complete outline of how a zero off the critical line leads to a contradiction. Section 5 lists verification links. Dedekind zeta functions, the explicit formula, zero counting and the definitions of Hecke and Artin $L$-functions are in [Zeta and L-functions](#/read/zeta-l); valuations are in [Valuations and adeles](#/read/valuations); geometric functionals, local functionals and local losses are in [Tensor functionals and local losses](#/read/tensor-functionals); the convex-hull semiperimeter of Euclidean prices is in [Placements and prices](#/read/placements-prices). Unless marked otherwise, $\log$ is the natural logarithm.

## Statement and scope of the theorem

This section states the extended Riemann hypothesis and gives two consequences. By [Chapter 6](#/read/zeta-l), the Dedekind zeta function $\zeta_K$ of a number field $K$ continues meromorphically to the whole plane, with a single simple pole at $s=1$. We call $0<\mathrm{Re}(s)<1$ the open strip and $\mathrm{Re}(s)=1/2$ the critical line.

**Theorem 1.1 (extended Riemann hypothesis; preprint theorem).** For every number field $K$, every zero of $\zeta_K$ in the open strip $0<\mathrm{Re}(s)<1$ lies on $\mathrm{Re}(s)=1/2$. Taking $K=\mathbb{Q}$ gives the classical Riemann hypothesis.

**Corollary 1.2 (preprint corollary).** In the open strip, all zeros of finite-order Hecke $L$-functions and all zeros and poles of Artin $L$-functions over any number field lie on the critical line.

*Sketch of proof.* Finite-order Hecke $L$-functions are holomorphic in the open strip. By class field theory, the Dedekind zeta function of the corresponding abelian extension is the product of these $L$-functions. Each factor is holomorphic in the strip, so a strip zero of any factor is a zero of the product and lies on the critical line by Theorem 1.1. This case includes the generalized Riemann hypothesis for primitive Dirichlet characters. For a finite-dimensional complex representation of a finite Galois group, Brauer induction (a known theorem) writes the Artin $L$-function as a product of integer powers of Hecke $L$-functions, negative exponents allowed. What follows is therefore that both **zeros and poles** of Artin $L$-functions in the strip lie on the critical line. ∎

**Remark 1.3.** Corollary 1.2 does not exclude poles on the critical line: in the product, a pole of one factor could cancel a zero of another. Follow-up preprints on the entirety of Artin $L$-functions are treated in the chapter "Hecke and Artin L-functions" of the frontier part.

**Corollary 1.4 (primes in short intervals; preprint corollary).** Let $L/F$ be a finite Galois extension, $C$ a conjugacy class of its Galois group, $D_L$ the absolute discriminant of $L$ and $n_L$ the degree of $L$ over $\mathbb{Q}$. There is an absolute constant $c>0$ such that whenever $x\ge 2$, $0<h\le x$ and

$$h\ge c\sqrt{x}\,(\log(2D_L)+n_L\log(x/h))$$

there is a prime ideal of $F$ with Frobenius in $C$ whose norm is a rational prime in $(x,x+h)$ coprime to $D_L$. It follows from Theorem 1.1 and the explicit formula.

**Example 1.5.** Take $L=F=\mathbb{Q}$. Then there is a constant $C_0$ such that for all sufficiently large $x$ the interval $(x,x+C_0\sqrt{x}\log x)$ contains a prime.

*Proof.* Here $D_L=1$ and $n_L=1$. Put $C_0=2c$ and $h=C_0\sqrt{x}\log x$. For large $x$ we have $1\le h\le x$, hence $\log(x/h)\le \log x$, and $\log 2\le \log x$, so $c\sqrt{x}(\log 2+\log(x/h))\le 2c\sqrt{x}\log x=h$. Corollary 1.4 applies. ∎

Source: [ERH preprint](#/papers/384-1), Theorem 1.1, Corollary 1.2 and Appendix A, Corollary A.1.

## Multiplicities and the Vandermonde determinant

This section proves that one integer determinant is divisible by high powers of many primes at once and deduces an upper bound for the sum of the multiplicities. It is the model computation the source uses to show local divisibility constraining global size.

**Proposition 2.1.** Let $n$ be a nonzero integer and $r\ge1$, and suppose $p^r\mid n$ for every prime $p\le M$. Then $r\sum_{p\le M}\log p\le \log|n|$.

*Proof.* Powers of distinct primes are pairwise coprime, so $\prod_{p\le M}p^r$ divides $n$. Since $n\ne0$, $\prod_{p\le M}p^r\le|n|$; take logarithms. ∎

**Remark 2.2.** Proposition 2.1 is the integer analogue of the Stepanov–Bombieri method (a known method). On a curve over a finite field that method seeks a nonzero rational function with zeros of order at least $r$ at $N$ rational points and poles of total degree at most $D$; equality of the degrees of zeros and poles gives $rN\le D$.

**Proposition 2.3 (Vandermonde multiplicity bound).** Let $y_0,\ldots,y_M$ be $M+1$ distinct integers in $[0,H]$, and let $\det(y_i^j)$ be the Vandermonde determinant whose columns are the values of $1,Y,\ldots,Y^M$ at these points. Then

$$\sum_{p\le M}\sum_{j=1}^{M}\lfloor j/p\rfloor\log p\le \log|\det(y_i^j)|\le \frac{M(M+1)}{2}\log H.$$

*Proof.* Fix a prime $p$. For $1\le j\le M$ write $j=kp+s$ with $0\le s<p$ and replace column $j$ by the values of $Y^s(Y^p-Y)^k$. This polynomial is monic of degree $j$, so it equals $Y^j$ plus an integral combination of lower powers; the change of columns is triangular with unit diagonal and leaves the determinant unchanged. By Fermat’s little theorem $p\mid y^p-y$ for every integer $y$, so every entry of the new column $j$ is divisible by $p^k=p^{\lfloor j/p\rfloor}$. Hence $p^{\sum_j\lfloor j/p\rfloor}$ divides the determinant. For $p>M$ the exponent is zero. Powers of distinct primes are coprime, and the Vandermonde determinant equals $\prod_{i<i'}(y_{i'}-y_i)\ne0$; taking logarithms gives the left inequality. For the right one, the product has $M(M+1)/2$ factors, each of absolute value at most $H$. ∎

**Example 2.4.** Take $M=3$ and $y_i=0,1,2,3$. Multiplying the positive pairwise differences gives $1!\,2!\,3!=12$.

| Prime | Columns after the change of basis | Guaranteed factor |
|---|---|---|
| $2$ | $1,Y,Y^2-Y,Y(Y^2-Y)$ | $2^2$ |
| $3$ | $1,Y,Y^2,Y^3-Y$ | $3$ |

Different primes may use different changes of columns, because the determinant stays the same integer. The left side is $2\log 2+\log 3=\log 12$, so the first inequality of Proposition 2.3 is an equality here.

**Remark 2.5.** For general $M$, after normalizing by the total degree $M(M+1)/2$, each fixed prime $p$ receives a weight tending to $(\log p)/p$. Raising the determinant to the $m$th power multiplies the total degree by $m$ as well, so the normalized bound is unchanged.

Source: [ERH preprint](#/papers/384-1), §2.1.

## What a tensor records beyond divisibility

This section uses a two-index example to show what tensor comparison reads beyond entrywise divisibility, states the comparison for integral tensors used in the ERH preprint, and then explains how an auxiliary prime preserves digits.

**Example 3.1.** Let $U$ be the integer matrix with rows $(1,1)$ and $(1,1+p)$, with its two indices placed a unit apart. Entrywise, every entry of $U$ is a unit modulo $p$. Subtracting the first row from the second and then the first column from the second gives the Smith normal form $\mathrm{diag}(1,p)$. By the definitions of [Chapter 13](#/read/tensor-functionals), the geometric value is $\log 2$ and the local value at scale $1$ is $\log(1+1/p)$. Their difference records that the two rows coincide modulo $p$. Try the [Smith comparison example](#/algorithm/adelic-smith-comparison).

**Proposition 3.2 (comparison for integral tensors; preprint proposition).** Let $U$ be a nonzero placed tensor with integer coefficients, $H$ a fixed geometric functional, $B_p(U)$ the supremum over local functionals at $p$ compatible with $H$ evaluated on $U$, and $\|U\|_2$ the Euclidean norm of the coefficients. With the normalization $\lambda=1$,

$$0\le \sum_p(H(U)-B_p(U))\le \log\|U\|_2.$$

Each prime allows its own invertible integral changes of basis, while the right side needs a single estimate for the same tensor. Source: ERH preprint, §2.5.

**Remark 3.3.** For a nonzero integer scalar $c$, the definitions of Chapter 13 give $H(c)=0$ and $B_p(c)=\log|c|_p$, so $\sum_p(H(c)-B_p(c))=\sum_p v_p(c)\log p=\log|c|$ and the second inequality of Proposition 3.2 is an equality. This is integer factorization in logarithmic form.

We distinguish two kinds of primes: the varying primes $p$ enter the count, and a fixed auxiliary prime $q$ encodes digits.

**Lemma 3.4.** Let $q$ be a prime, $u\ge0$ and $m=q^u$. Then $b^m\equiv b\pmod{q}$ for every integer $b$.

*Proof.* Induct on $u$. The case $u=0$ is trivial. If $b^{q^{u-1}}\equiv b$, Fermat’s little theorem gives $b^{q^u}=(b^{q^{u-1}})^q\equiv b^q\equiv b\pmod q$. ∎

**Definition 3.5 (digit splitting).** For integers $v,b$ and $m=q^u$ put

$$y=q^m v=w+(qb)^m,\qquad w=q^m(v-b^m).$$

The two sides agree identically. Source: ERH preprint, §1.2.

**Example 3.6.** Take $q=m=3$ and let $v=b$ run through $0,1,2$. Then $w=27(b-b^3)$ takes the values $0,0,-162$, all zero modulo $81$, while the exact values $y=27v$ are the three distinct numbers $0,27,54$. Read through residues modulo $27$, all three rows $(1,y,y^2)$ equal $(1,0,0)$ and have rank $1$; at the exact values they form a Vandermonde matrix at three distinct points and have rank $3$.

**Remark 3.7.** Example 3.6 shows how to introduce a power while preserving independence. One step remains: a counting prime $p$ need not divide $qb$. The ERH preprint expands powers into many terms, selects terms according to the directions of the tensor indices in the plane, tests multiplicity in every allowed direction, and controls how many digits remain distinguishable.

## A zero off the critical line leads to a contradiction

This section sketches the proof of Theorem 1.1. Assuming a zero off the critical line, it reaches a contradiction in three steps: first a prime excess valid for a whole range of dilations, then its amplification and encoding in tensors, and finally a comparison with a geometric lower bound.

### The prime excess

**Definition 4.1 (class weight).** Let $K/\mathbb{Q}$ be a Galois extension of degree $d$ with Galois group $G$. For a conjugacy class $C$ of $G$, let $F_C$ take the value $1/|C|$ on $C$ and zero on the other elements of $G$. Its average over $G$ is $1/d$.

**Definition 4.2 (smoothing on the log scale).** Take a smooth compactly supported function $W:\mathbb{R}\to\mathbb{R}$ and put $M_W(z)=∫_{\mathbb{R}} W(v)e^{zv}\,dv$. It is entire and decays rapidly along vertical lines.

**Proposition 4.3 (smoothed explicit formula).** Let $X$ be the central scale. Over the rationals,

$$\sum_{n\ge 1}\frac{\Lambda(n)}{n}W(\log(n/X))=M_W(0)-\sum_\rho M_W(\rho-1)X^{\rho-1}+O_W(X^{-1}).$$

The sum over zeros counts multiplicity and converges absolutely.

*Sketch of proof.* Write $F=-\zeta'/\zeta$. Inverting $F(1+z)M_W(z)X^z$ on $\mathrm{Re}(z)=1$ gives the left side. Shift the line to $\mathrm{Re}(z)=-3/2$; the rapid vertical decay of $M_W$ makes the horizontal sides vanish. The residue at $z=0$ gives $M_W(0)$; the residue of $F$ at a zero $\rho$ of multiplicity $r$ is $-r$ (see the explicit formula in Chapter 6), which gives the zero terms; the new vertical line contributes $O_W(X^{-1})$. ∎

**Theorem 4.4 (explicit formula by conjugacy class, preprint theorem).** Let $K/\mathbb{Q}$ be Galois of degree $d$ and $C$ a conjugacy class. On the left of Proposition 4.3 multiply the coefficients of unramified prime powers by $F_C(\mathrm{Frob}_p^k)$ and keep local corrections at ramified primes. Then the main term becomes $M_W(0)/d$, and the minus sign of the zero terms is replaced by the residue $r_C(\rho)$ at $\rho$ of the corresponding logarithmic derivative. The residue $r_C(\rho)$ includes multiplicity, so each distinct zero occurs once.

**Lemma 4.5 (a positive sign at a real zero).** Let $\rho$ be a real zero of $\zeta_K$ in the open strip. Then the residue $r_C(\rho)$ of the identity class is negative and $\sum_C|C|r_C(\rho)=0$. Hence some class $C$ has $r_C(\rho)>0$.

*Sketch of proof.* $\sum_C|C|F_C$ is identically $1$, so combining the classes returns, at unramified primes, the coefficients of the negative logarithmic derivative of the rational zeta function, which has no real zero in the open strip; hence the residues sum to zero. The identity class only counts terms with $\mathrm{Frob}_p^k$ trivial; its coefficients at unramified primes are those of $1/d$ times $-\zeta_K'/\zeta_K$, and the ramified primes change only finitely many local factors holomorphic in the strip. So its residue is $-1/d$ times the multiplicity of $\rho$ as a zero of $\zeta_K$. ∎

**Theorem 4.6 (phase control; preprint theorem).** The source convolves an interval indicator with a Gaussian of variance $c\log X$, which multiplies the modulus of the transform at $\rho-1$ by

$$X^{c((1-\beta)^2-\gamma^2)/2}.$$

Taking $c>0$ small and avoiding at most countably many values isolates the dominant term at a real zero or a conjugate pair. In the latter case, moving the center to $X/a$, one keeps full intervals where $\mathrm{cos}(\theta_X-\gamma\log a)\ge 1/2$, where the phase $\theta_X$ is independent of the dilation $a$. This yields a range of positive deviations.

*Sketch of proof.* Even if there is no rightmost zero, the $-\gamma^2$ term leaves only finitely many candidates for the largest exponent. The exponents are affine in $c$, two of them meet in at most one point, and away from these intersections the largest exponent is unique. ∎

**Theorem 4.7 (the cost of removing higher powers, preprint theorem).** Choose an off-line zero $\beta_{*}+i\gamma_{*}$ with $\beta_{*}>1/2+10\delta$; the source reserves a margin $X^{-1/2+7\delta}$ for the smoothed excess. After the Gaussian tails are truncated, the prime powers $p^k$ with $k\ge2$ cost $O(X^{-1/2}m^\xi\log^2 X)$ in total, less than the margin. Here $m,\xi$ are as in Definition 4.8.

*Sketch of proof.* Since the weight changes with $X$, the contour error needs a fresh estimate. The terms with $p^k$ in $[Y,eY]$ and $k\ge 2$ number at most $O(\sqrt{Y}\log Y)$, each of weight $O((\log Y)/Y)$. Sum geometrically from the lowest scale $Y=Xm^{-2\xi}$. Passing from smooth weights to interval indicators still takes a separate argument. ∎

**Definition 4.8 (regular data).** Let $K/\mathbb{Q}$ be Galois of degree $d$, $0<\delta<10^{-3}$ and $\xi=\delta/1000$. Fix a conjugacy class $C$ of $G$ and a prime $q$ that splits completely and has a principal prime above it, and take $m=q^u$ of order $X^{1/2-\delta}$. Regular data also include a union of intervals $E$ and a collection of dilations $a$; the set $E$ comes from trimming a thin boundary off a fundamental domain for multiplication by $q$, whose logarithmic length before trimming is $\log q$. For a dilation $a$ let $P(a)$ be the set of unramified primes $p$ with $ap/X\in E$.

**Lemma 4.9 (prime excess; preprint theorem).** If Theorem 1.1 fails, there are a Galois number field $K$ and a $\delta$ as in Definition 4.8 such that for arbitrarily large suitable primes $q$ there are regular data with the following property: for all sufficiently large $X$ and every prescribed $a$, the same $E$ satisfies

$$\sum_{p\in P(a)}F_C(\mathrm{Frob}_p)\frac{p-1}{p^2}\log p\ge\frac{\log q}{d}+m^{-1+\xi}.$$

**Remark 4.10.** The main term on the right uses the full logarithmic length $\log q$ of $E$ before trimming. The weight $(p-1)/p^2=1/p-1/p^2$ matches the local tensor estimate: in the rational case it comes from the coefficient valuation bound for a local Frobenius correction series. It matters that one $E$ works for all dilations: at a single dilation one could pick out the discrete sample points and collect primes with a set of length zero.

### Amplification and the single-term model

For simplicity of notation we now write the case $K=\mathbb{Q}$: $d=1$ and $F_C\equiv1$. Put $S(X,s;E)=\sum_{sp/X\in E}\frac{p-1}{p^2}\log p$; Lemma 4.9 gives $S(X,s;E)\ge \log q+m^{-1+\xi}$ for a whole range of dilations $s$.

**Lemma 4.11 (amplification).** In this setting put $A=\lfloor\sqrt{\log m}\rfloor$. Then, as $X\to \infty$,

$$m S(X,s;E)-(m+A)\log q\ge m^\xi-A\log q\to+\infty.$$

*Proof.* Multiplying $S(X,s;E)\ge \log q+m^{-1+\xi}$ by $m$ gives $mS(X,s;E)\ge m\log q+m^{\xi}$; subtract $(m+A)\log q$ to get the first inequality. Since $q$ is fixed, $A\log q\le \log q\sqrt{\log m}$, while $m^{\xi}$ is a positive power of $m$; the ratio of the former to the latter tends to zero as $m\to \infty$. ∎

**Remark 4.12.** A local tag certifies a saving of $(p-1)/p^2$ times $\log p$ per unit of exponent; counting all $m$ such savings requires passing the multiplicity test. $A$ is the number of additional digits allowed for the exact outputs, whose absolute values stay below $q^{m+A}$.

**Lemma 4.13 (single-term model).** Let $k>0$, $\ell\ge k$ and $R>0$. If $kR\le k\log(e\ell/k)$, then $k/\ell\le e^{1-R}$.

*Proof.* Dividing by $k$ gives $R\le 1+\log(\ell/k)$, that is, $\ell/k\ge e^{R-1}$. ∎

**Remark 4.14.** In the single-term model of §2.6 of the source, the term with $z^k$ in the translated polynomial $(Y+z)^{\ell}$ carries a binomial coefficient; covering a remaining cost of $R=m^\xi/2$ per power requires $kR\le k\log(e\ell/k)$. By Lemma 4.13 the fraction of the degree available to read an output is at most $e^{1-R}$, which tends to zero. The full argument handles many terms and directions by a supremum over weighted degree groups, called pressure. It first interpolates in characteristic zero to recover exact labels and only then reduces coefficients modulo $q$, so that $0$ and $q$ stay distinct as labels.

**Remark 4.15 (why one half).** A signal at frequency about $1/m$ already incurs a factor of order $m$ in the angular estimate, so treating $m$ digits costs about $m^2$. Choosing $m$ just below the square root of $X$ amplifies the excess while leaving $m^{2+50\xi}$ smaller than $X$ by a power: since $\xi=\delta/1000$, $(2+50\xi)(1/2-\delta)=1-2\delta+\delta/40-\delta^2/20<1$.

### Comparing the two bounds

**Definition 4.16 (excess per output).** Starting from an initial tensor $T$, append copies of auxiliary residues and $n$ copies of exact outputs to form $T^+$. Let $J$ be the residue-field geometric functional associated to $H$. Each residue copy is allowed the cost of sharing an independent $q$-valued label, namely the increase in convex-hull semiperimeter times $\log q$; write $B_{\mathrm{low}}$ for the sum of these allowances. Put

$$e(T)=\frac{J(T^+)-H(T)-B_{\mathrm{low}}}{n}.$$

**Theorem 4.17 (two bounds on the excess; preprint theorem).** The two rows of the table are Theorems 5.5 and 5.6 of the ERH preprint.

| ERH preprint | Hypotheses and quantifiers | Conclusion |
|---|---|---|
| Arithmetic upper bound | Given the persistent excess of Lemma 4.9, **every** admissible family passing the size, placement and multiplicity tests | $e(T)\le o(1)$ |
| Geometric lower bound | Using the covering and gap conditions alone, for sufficiently large fixed $q$, extra independent digits give **one** admissible family | $e(T)\ge c_0 A-o(A)$ for fixed $c_0>0$ |

*Sketch of proof of Theorem 1.1.* Suppose Theorem 1.1 fails. The functional equation gives a strip zero with real part greater than $1/2$. Theorems 4.4 to 4.7 turn the contribution of zeros into a positive deviation of prime-power counts and remove the higher prime powers, giving the prime excess of Lemma 4.9. In the arithmetic upper bound of the first row, after multiplication by the multiplicity $m$, the main term of the excess cancels the leading height cost of encoding $m$ digits (Lemma 4.11), and the surplus of at least $m^\xi$ dominates the cost of order $\sqrt{\log m}$ for extra digits; in both rows the geometric functional $H$ is taken from the adelic comparison input of the source, of which Proposition 3.2 is the form for integral tensors. Fix the same pair $H,J$ and apply the upper bound of the first row to the family of the second row. This gives $c_0A-o(A)\le o(1)$, contradicting $A\to \infty$. The essential difficulty is that one construction must pass the multiplicity tests in every direction and still retain growth after paying for the residues. Proposition 2.3 and Example 3.6 only illustrate their respective mechanisms. ∎

Source: [ERH preprint](#/papers/384-1), §§2–5, Definition 3.2, Lemma 3.3, Theorems 5.5 and 5.6 and the closing section.

## Verification links

This section lists material for checking the statements of this chapter.

**Remark 5.1.** The [Family 384 Lean statements](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/384.md#L7-L17) can be used to compare the quantifiers of Theorem 1.1 and Corollaries 1.2 and 1.4 item by item. External replays and the status in this book's repository are in the [verification records of the appendix](#/read/verification-audit). This book has not independently proved the statements marked as preprint theorems in Section 4.

## Exercises

> Check: Take $M=4$ and $y_i=0,1,2,3,4$. Which number does the left side of Proposition 2.3 guarantee to divide the determinant? What is the actual determinant? Is the first inequality an equality?

> Solution: For $p=2$, $\sum_{j=1}^4\lfloor j/2\rfloor=0+1+1+2=4$; for $p=3$ the sum of $\lfloor j/3\rfloor$ is $2$. The guaranteed factor is $2^4\cdot3^2=144$. The actual determinant is $1!\,2!\,3!\,4!=288=2^5\cdot3^2$, so the first inequality is strict.

> Check: As in Example 3.6, take $q=m=2$ and let $v=b$ run through $0,1$. Compute $w$ and $y$, and compare the ranks of the two rows $(1,y)$ read modulo $4$ and read exactly.

> Solution: $w=4(b-b^2)$ is $0$ both times, and $y=4v$ is $0,4$. Modulo $4$ both rows are $(1,0)$, of rank $1$; at the exact values the rows $(1,0)$ and $(1,4)$ are linearly independent, of rank $2$.

> Check: In Corollary 1.4 take $L=\mathbb{Q}(i)$, $F=\mathbb{Q}$ and $C$ the identity class. Which primes does the conclusion concern?

> Solution: $D_L=4$ and $n_L=2$. The Frobenius is trivial exactly when $p$ splits in $\mathbb{Q}(i)$, that is $p\equiv1\pmod 4$. The conclusion is that whenever $h\ge c\sqrt{x}(\log 8+2\log(x/h))$, the interval $(x,x+h)$ contains a prime with $p\equiv1\pmod 4$.

> Check: Verify the expansion in Remark 4.15 and show that the right side is less than 1 for $0<\delta<10^{-3}$.

> Solution: $(2+50\xi)(1/2-\delta)=1-2\delta+25\xi-50\xi\delta$. Substituting $\xi=\delta/1000$ gives $25\xi=\delta/40$ and $50\xi\delta=\delta^2/20$. The right side is $1-\frac{79}{40}\delta-\delta^2/20$, which is less than 1 for $\delta>0$.
