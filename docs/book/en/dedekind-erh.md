# The extended Riemann hypothesis for Dedekind zeta functions

This chapter states the extended Riemann hypothesis for Dedekind zeta functions (a preprint theorem) with its direct consequences, and writes out the skeleton of the proof in the source. Section 1 states the theorem, its consequences for Hecke and Artin $L$-functions and for primes in short intervals. Section 2 proves a multiplicity bound for a Vandermonde determinant. Section 3 explains what tensor comparison records beyond entrywise divisibility. Section 4 writes out, step by step, how a zero off the critical line leads to a contradiction, and marks for each step whether it is fully derived in this book. Section 5 lists verification links. Dedekind zeta functions, the explicit formula, zero counting and the definitions of Hecke and Artin $L$-functions are in [Zeta and L-functions](#/read/zeta-l); valuations are in [Valuations and adeles](#/read/valuations); geometric functionals, local functionals and local losses are in [Tensor functionals and local losses](#/read/tensor-functionals); the convex-hull semiperimeter of Euclidean prices is in [Placements and prices](#/read/placements-prices). Unless marked otherwise, $\log$ is the natural logarithm.

## Statement and scope of the theorem

This section states the extended Riemann hypothesis and gives two consequences. By [Chapter 6](#/read/zeta-l), the Dedekind zeta function $\zeta_K$ of a number field $K$ continues meromorphically to the whole plane, with a single simple pole at $s=1$. We call $0<\mathrm{Re}(s)<1$ the open strip and $\mathrm{Re}(s)=1/2$ the critical line.

**Theorem 1.1 (extended Riemann hypothesis; preprint theorem).** For every number field $K$, every zero of $\zeta_K$ in the open strip $0<\mathrm{Re}(s)<1$ lies on $\mathrm{Re}(s)=1/2$. Taking $K=\mathbb{Q}$ gives the classical Riemann hypothesis.

**Corollary 1.2 (preprint corollary).** In the open strip, all zeros of finite-order Hecke $L$-functions and all zeros and poles of Artin $L$-functions over any number field lie on the critical line.

*Proof, step by step.*

Step 1. Claim: for a finite Galois extension $E/F$ of number fields, every zero or pole of an Artin $L$-function in the open strip is a zero of $\zeta_E$; every zero of a finite-order Hecke $L$-function in the open strip is also a zero of some $\zeta_E$. Uses: Proposition 5.8 and Corollary 5.9 of [Chapter 6](#/read/zeta-l) (the same inequality as Proposition 3.4 of the source), together with Lemma 5.5 (c) and Theorem 5.3 of that chapter. Fully derived in this book: if $\zeta_E(s_0)\ne0$, Corollary 5.9 of Chapter 6 shows that every $L(s,\psi)$ is holomorphic and nonzero at $s_0$; the $L$-function of any finite-dimensional representation is a product of $L$-functions of irreducible ones (Lemma 5.5 (a) of Chapter 6), so it has neither a zero nor a pole at $s_0$. By Lemma 5.5 (c) of Chapter 6 a finite-order Hecke character corresponds to a one-dimensional representation of some finite Galois extension, which reduces it to the previous case.

Step 2. Claim: these zeros and poles all lie on $\mathrm{Re}(s)=1/2$. Uses: Theorem 1.1 applied to the field $E$ of Step 1. Fully derived in this book; this is the argument of Proposition 5.10 of Chapter 6. This case includes the generalized Riemann hypothesis for primitive Dirichlet characters.

The proof in the source (Section 20.8) takes another, equivalent route: class field theory factors the zeta function of an abelian extension into primitive Hecke $L$-functions, and Brauer induction (a known theorem) writes an Artin $L$-function as a product of integer powers of Hecke $L$-functions; negative exponents can produce poles, so the conclusion holds for **zeros and poles** together. ∎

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

This section gives a step-by-step proof of Theorem 1.1. Assuming a zero off the critical line, it reaches a contradiction in three steps: first a prime excess valid for a whole range of dilations, then its amplification and encoding in tensors, and finally a comparison with a geometric lower bound.

### The prime excess

**Remark 4.1 (weight of a conjugacy class).** Let $K/\mathbb{Q}$ be a Galois extension of degree $d$ with Galois group $G$. For a conjugacy class $C$ of $G$ this section uses the weight of a conjugacy class $F_C$ of Definition 2.11 of [Chapter 6](#/read/zeta-l): it takes the value $1/|C|$ on $C$ and zero on the other elements, and its average over $G$ is $1/d$.

**Remark 4.2 (smoothing on the logarithmic axis).** The smooth compactly supported function $W$ and its transform $M_W$ are as in Definition 3.8 of Chapter 6; $M_W$ is entire and decays rapidly along vertical lines.

**Remark 4.3 (smoothed explicit formula).** Proposition 3.9 of Chapter 6 gives the smoothed explicit formula over the rationals: the sum weighted by $\frac{\Lambda(n)}{n}W(\log(n/X))$ equals the main term $M_W(0)$ minus the sum of the zero terms $M_W(\rho-1)X^{\rho-1}$ (with multiplicity, absolutely convergent), up to an error $O_W(X^{-1})$. Theorem 4.4 below generalizes it by conjugacy class.

**Theorem 4.4 (explicit formula by conjugacy class, preprint theorem).** Let $K/\mathbb{Q}$ be Galois of degree $d$ and $C$ a conjugacy class. On the left of Proposition 3.9 of Chapter 6 multiply the coefficients of unramified prime powers by $F_C(\mathrm{Frob}_p^k)$ and keep local corrections at ramified primes. Then the main term becomes $M_W(0)/d$, and the minus sign of the zero terms is replaced by the residue $r_C(\rho)$ at $\rho$ of the corresponding logarithmic derivative. The residue $r_C(\rho)$ includes multiplicity, so each distinct zero occurs once.

**Lemma 4.5 (a positive sign at a real zero).** Let $\rho$ be a real zero of $\zeta_K$ in the open strip. Then the residue $r_C(\rho)$ of the identity class is negative and $\sum_C|C|r_C(\rho)=0$. Hence some class $C$ has $r_C(\rho)>0$.

*Proof.* Write $D_C$ for the class-weighted logarithmic-derivative series of Theorem 4.4, so that $r_C(\rho)$ is its residue at $\rho$. We use one fact from Section 3.2 of the source: the local corrections kept at ramified primes are holomorphic in $\mathrm{Re}(w)>0$ and do not affect residues in the strip.

The identity class, written $C_1=\{1\}$. Let $p$ be unramified and let $\mathrm{Frob}_p$ have order $f$. Then $\mathrm{Frob}_p^k$ is trivial exactly when $f\mid k$, so the coefficient of $p^{-kw}$ in $D_{C_1}$ is $\log p$ if $f\mid k$ and $0$ otherwise. By Proposition 2.9 of [Chapter 6](#/read/zeta-l) there are $d/f$ primes above $p$, each of norm $p^f$, so the coefficient of $p^{-kw}$ in $-\zeta_K'/\zeta_K$ is $(d/f)\cdot f\log p=d\log p$ if $f\mid k$ and $0$ otherwise. Hence $D_{C_1}$ differs from $-\frac{1}{d}\zeta_K'/\zeta_K$ only by ramified corrections holomorphic in the strip. By the computation of Lemma 3.4 of Chapter 6, the residue of $-\zeta_K'/\zeta_K$ at a zero $\rho$ of multiplicity $m_K(\rho)$ is $-m_K(\rho)$, so $r_{C_1}(\rho)=-m_K(\rho)/d<0$.

The sum. Since $\sum_C|C|F_C\equiv1$, the series $\sum_C|C|D_C$ differs from $-\zeta'/\zeta$ only by ramified corrections holomorphic in the strip. For $0<s<1$ the alternating series $(1-2^{1-s})\zeta(s)=1-2^{-s}+3^{-s}-4^{-s}+\cdots$ has terms of decreasing absolute value and positive sum, while $1-2^{1-s}<0$, so $\zeta(s)\ne0$. Thus $-\zeta'/\zeta$ is holomorphic at the real point $\rho\in(0,1)$ with residue zero, which gives $\sum_C|C|r_C(\rho)=0$. The identity term is negative and every $|C|>0$, so some class has $r_C(\rho)>0$. ∎

**Theorem 4.6 (phase control; preprint theorem).** The source convolves an interval indicator with a Gaussian of variance $c\log X$, which multiplies the modulus of the transform at $\rho-1$ by

$$X^{c((1-\beta)^2-\gamma^2)/2}.$$

Taking $c>0$ small and avoiding at most countably many values isolates the dominant term at a real zero or a conjugate pair. In the latter case, moving the center to $X/a$, one keeps full intervals where $\mathrm{cos}(\theta_X-\gamma\log a)\ge 1/2$, where the phase $\theta_X$ is independent of the dilation $a$. This yields a range of positive deviations.

*Proof, step by step.* Put $T=\log X$; for the dilation $a$ put $t=T-\log a$ and $w=t/T$; let $g_{cT}$ be the normal density with mean $0$ and variance $cT$. Assume $\zeta_K$ has a zero in the open strip off the critical line, use the functional equation to choose one, $\rho_*=\beta_*+i\gamma_*$, with $1/2<\beta_*<1$ (see Step 1 of the proof of Theorem 1.1 below), and choose $\delta$ with $10\delta<\beta_*-1/2$.

Step 1. Claim: for $W=1_{[0,b]}*g_{cT}$,

$$M_W(z)=\Big(∫_0^b e^{zv}\,dv\Big)e^{cTz^2/2}.$$

Uses: Definition 3.8 of [Chapter 6](#/read/zeta-l). Fully derived in this book: the transform of a convolution is the product of the transforms (Fubini), and completing the square gives $∫ e^{zv}g_{cT}(v)\,dv=e^{cTz^2/2}$.

Step 2. Claim: for a zero $\rho=\beta+i\gamma$,

$$|M_W(\rho-1)e^{(\rho-1)t}|=\Big|∫_0^b e^{(\rho-1)v}\,dv\Big|\,e^{Tf_\rho(w)},\qquad f_\rho(w)=(\beta-1)w+\frac{c}{2}((1-\beta)^2-\gamma^2).$$

Uses: Step 1. Fully derived in this book: $(\rho-1)^2=(1-\beta)^2-\gamma^2+2i(\beta-1)\gamma$, so $|e^{cT(\rho-1)^2/2}|=e^{cT((1-\beta)^2-\gamma^2)/2}$, and $|e^{(\rho-1)t}|=e^{(\beta-1)Tw}$. The interval factor equals $(e^{(\rho-1)b}-1)/(\rho-1)$, which is nonzero since $\mathrm{Re}(\rho-1)=\beta-1\ne0$. At $w=1$, $e^{Tf_\rho(1)}=X^{\beta-1}X^{c((1-\beta)^2-\gamma^2)/2}$, which is the factor in the statement.

Step 3. Claim: one can choose $c$ with $0<c<1/100$, $f_{\rho_*}(1)>-1/2+9\delta$ and $\frac{\xi^2(1/2-\delta)^2}{18c}>3$, such that at $w=1$ no two zeros other than conjugates have equal exponents. Uses: Step 2. Fully derived in this book: as $c\to0$, $f_{\rho_*}(1)\to \beta_*-1>-1/2+10\delta$, so the first three conditions hold for small $c$. For two zeros $\rho,\rho'$, the difference $f_\rho(1)-f_{\rho'}(1)$ is affine in $c$; it vanishes identically exactly when $\beta=\beta'$ and $\gamma^2=\gamma'^2$, that is $\rho'=\rho$ or $\rho'=\bar{\rho}$, and otherwise it has at most one zero. There are countably many zeros, so only countably many values of $c$ must be avoided.

Step 4. Claim: there are $\epsilon>0$ and a zero $\rho_0$ (with its possible conjugate) maximizing the exponent on $|w-1|\le \epsilon$, with $f_{\rho_0}(w)\ge-1/2+8\delta$; the other zeros contribute $O(e^{T(f_{\rho_0}(w)-\epsilon')})$ in total, and the remainder of the explicit formula is $O(e^{-0.9T})$. Uses: Step 3, the residue bound $|r_C(\rho)|\le m_K(\rho)/d$ of equation (3.6) of the source, and zero counting. The argument for this step is in Section 3.3 of the source and is not repeated here; the fact that only finitely many zeros compete comes from $f_\rho(w)\le-c\gamma^2/4$ for high zeros when $|w-1|<1/100$.

Step 5. Claim: some class $C$ makes the leading contribution positive, and when $\rho_0$ is not real the two leading terms sum to

$$A_0e^{Tf_{\rho_0}(w)}\mathrm{cos}(\theta_X-\gamma_0\log a),\qquad A_0>0,$$

with $\theta_X$ independent of $a$. Uses: Lemma 4.5 and Step 2. Fully derived in this book: if $\rho_0$ is real, take the class of Lemma 4.5 with $r_C(\rho_0)>0$. Otherwise take the identity class, for which the proof of Lemma 4.5 gives $r_C(\rho_0)=-m_K(\rho_0)/d\ne0$; residues at conjugate zeros are conjugate, and since $W$ is real, $M_W(\bar{\rho}-1)$ is the conjugate of $M_W(\rho-1)$, so the two terms sum to $2\mathrm{Re}(r_C(\rho_0)M_W(\rho_0-1)e^{(\rho_0-1)t})$. Since $e^{(\rho_0-1)t}=e^{(\beta_0-1)t}e^{i\gamma_0T}e^{-i\gamma_0\log a}$, take $\theta_X$ to be the argument of $r_C(\rho_0)M_W(\rho_0-1)e^{i\gamma_0T}$. In the window $|\log a|\le \min(\xi\log m,\epsilon T)$ keep only the complete components where $\mathrm{cos}\ge1/2$ (for a real zero, the complete intervals $[2j,2j+1]$); exponentiating gives a band of dilations on which the leading contribution is at least $\frac{A_0}{2}e^{Tf_{\rho_0}(w)}\gg X^{-1/2+8\delta}$. ∎

**Theorem 4.7 (the cost of removing higher powers, preprint theorem).** Choose an off-line zero $\beta_{*}+i\gamma_{*}$ with $\beta_{*}>1/2+10\delta$; the source reserves a margin $X^{-1/2+7\delta}$ for the smoothed excess. After the Gaussian tails are truncated, the prime powers $p^k$ with $k\ge2$ cost $O(X^{-1/2}m^\xi\log^2 X)$ in total, less than the margin. Here $m,\xi$ are as in Definition 4.8.

*Proof, step by step.* We keep the notation of the proof of Theorem 4.6.

Step 1. Claim: truncate $g_{cT}$ to $[-R,R]$ with $R=\frac{\xi}{3}\log m$, renormalize it to a probability density $g_R$, and put $W_0=1_{[0,b]}*g_R$. Then $\sum_{k\in \mathbb{Z}}W_0(v+kb)=1$ for every $v$, $∫W_0=b$, and for large $X$ the support of $W_0$ lies in $[-\frac{\xi}{2}\log m,\frac{\xi}{2}\log m]$. Uses: nothing. Fully derived in this book: outside a null set $\sum_k1_{[0,b]}(v+kb-u)=1$, and integrating against $g_R(u)\,du$ gives the first identity; $∫W_0=b∫g_R=b$; the support lies in $[-R,b+R]$, with $b$ fixed and $\log m\to \infty$. The main term is therefore $M_{W_0}(0)/d=b/d$.

Step 2. Claim: truncation and renormalization change the prime side by $O(e^{-T})$, uniformly on the band. Uses: the condition $\frac{\xi^2(1/2-\delta)^2}{18c}>3$ from Step 3 of the proof of Theorem 4.6. Partly derived: since $\log m=(1/2-\delta)T+O(1)$, we get $\frac{R^2}{2cT}=(\frac{\xi^2(1/2-\delta)^2}{18c}+o(1))T>3T$, so the Gaussian tail is below $e^{-3T}$; the accompanying coefficient estimate (the absolute coefficients with log norm in a unit interval $[y,y+1]$ sum to $O((1+y)^2)$) is in Section 3.3 of the source and is not repeated here.

Step 3. Claim: the prime powers with $k\ge2$ contribute $O(X^{-1/2}m^\xi\log^2X)$ in total. Uses: the support in Step 1, which gives $Xm^{-2\xi}\le p^k\le Xm^{2\xi}$ in the sum. Fully derived in this book: put $Y_j=Y_0e^j$ with $Y_0=Xm^{-2\xi}$. The interval $[Y_j,eY_j]$ contains $O(\sqrt{Y_j}\log Y_j)$ prime powers with $k\ge2$ (counted with their exponents), each of weight $O((\log Y_j)/Y_j)$, so this piece contributes $O(Y_j^{-1/2}\log^2X)$. Summing over $j\ge0$, the geometric series gives $O(Y_0^{-1/2}\log^2X)=O(X^{-1/2}m^\xi\log^2X)$.

Step 4. Claim: replacing $1/p$ by $d_p$ and dropping ramified primes costs $O(X^{-1}m^{2\xi}\log X)$. Uses: the range in Step 3. Fully derived in this book: $p\ge Y_0\to \infty$, and there are finitely many ramified primes, so none occur for large $X$; $1/p-d_p=1/p^2$, and $\sum_{p\ge Y_0}(\log p)/p^2\le \log(Xm^{2\xi})\sum_{n\ge Y_0}n^{-2}=O(X^{-1}m^{2\xi}\log X)$.

Step 5. Claim: both errors are $o(X^{-1/2+7\delta})$. Uses: Steps 3 and 4 and $m≍ X^{1/2-\delta}$. Fully derived in this book: $m^\xi≍ X^{(1/2-\delta)\xi}$ and $(1/2-\delta)\xi<\xi=\delta/1000<7\delta$. Together with the leading contribution $\gg X^{-1/2+8\delta}$ of Step 5 of the proof of Theorem 4.6, the smoothed sum exceeds $b/d$ by at least $X^{-1/2+7\delta}$ (equation (3.9) of Lemma 3.5 of the source). Passing from the smooth weight to a union of intervals is a further step, Step 5 of the proof of Theorem 1.1 below. ∎

**Definition 4.8 (regular data).** Let $K/\mathbb{Q}$ be Galois of degree $d$, $0<\delta<10^{-3}$ and $\xi=\delta/1000$. Fix a conjugacy class $C$ of $G$ and a prime $q$ that splits completely and has a principal prime above it, and take $m=q^u$ of order $X^{1/2-\delta}$. Regular data also include a union of intervals $E$ and a collection of dilations $a$; the set $E$ comes from trimming a thin boundary off a fundamental domain for multiplication by $q$, whose logarithmic length before trimming is $\log q$. For a dilation $a$ let $P(a)$ be the set of unramified primes $p$ with $ap/X\in E$.

**Lemma 4.9 (prime excess; preprint theorem).** If Theorem 1.1 fails, there are a Galois number field $K$ and a $\delta$ as in Definition 4.8 such that for arbitrarily large suitable primes $q$ there are regular data with the following property: for all sufficiently large $X$ and every prescribed $a$, the same $E$ satisfies

$$\sum_{p\in P(a)}F_C(\mathrm{Frob}_p)\frac{p-1}{p^2}\log p\ge \frac{\log q}{d}+m^{-1+\xi}.$$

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
| Geometric lower bound | Using the covering and gap conditions alone, for sufficiently large fixed $q$, extra independent digits give **one** admissible family | $e(T)\ge c_0 A-o(A)$, where $A=\lfloor\sqrt{\log m}\rfloor$, $c_0=\frac{\Delta\log q}{100}$ and $\Delta=\frac{1}{2}∫_2^3(1+t^2)^{-3/2}\,dt>0$ |

*Proof of Theorem 1.1, step by step.* This is the proof in the source; the arguments of Steps 6, 7 and 8 take up most of the source, and this book states only their conclusions.

Step 1 (reduction). Claim: if Theorem 1.1 fails for some number field $k$, there are a finite Galois extension $K$ of $\mathbb{Q}$ and a zero $\rho_*=\beta_*+i\gamma_*$ of $\zeta_K$ with $1/2<\beta_*<1$. Uses: Proposition 5.8 (Proposition 3.4 of the source) and Theorem 1.4 of [Chapter 6](#/read/zeta-l). Fully derived in this book: let $\rho$ be a zero of $\zeta_k$ in the open strip off the critical line and let $K$ be the Galois closure of $k$ over $\mathbb{Q}$. For the trivial representation of $K/k$, $L(s,1)=\zeta_k$ has order $n_1\ge1$ at $\rho$, and Proposition 5.8 of Chapter 6 gives $m_K(\rho)^2\ge n_1^2\ge1$, so $\zeta_K(\rho)=0$. If $\mathrm{Re}(\rho)<1/2$, then $\Lambda_K(1-\rho)=\Lambda_K(\rho)=0$, and $|d_K|^{s/2}$ and the Gamma factors are finite and nonzero in the open strip, so $\zeta_K(1-\rho)=0$ with real part $1-\mathrm{Re}(\rho)\in(1/2,1)$.

Step 2 (parameters). Claim: take $0<\delta<10^{-3}$ with $10\delta<\beta_*-1/2$ and put $\xi=\delta/1000$; there are arbitrarily large primes $q$ that split completely in $K$ and have a principal prime above them. Uses: Section 3.2 of the source (primes splitting completely in the Galois closure of the Hilbert class field of $K$, infinitely many by the Chebotarev density theorem). The argument for this step is in Section 3.2 of the source and is not repeated here.

Step 3 (explicit formula by class and sign). Claim: the explicit formula of Theorem 4.4, and Lemma 4.5: at a real zero some class has positive residue. Uses: equations (3.6) and (3.8) in Section 3.2 of the source. The derivation of Theorem 4.4 is in Section 3.2 of the source and is not repeated here; Lemma 4.5 is fully derived in this book (assuming equation (3.6)).

Step 4 (weighted excess). Claim: there are a class $C$, a band of dilations and a weight $W_0$ with $\sum_kW_0(v+kb)=1$ such that at every dilation in the band the smoothed weighted prime sum is at least $b/d+X^{-1/2+7\delta}$ (Lemma 3.5 of the source). Uses: Steps 1–3 and Theorems 4.6 and 4.7. Partly derived: the exponents, the phase and the error terms are fully derived in the proofs of Theorems 4.6 and 4.7; the estimate isolating the dominant zero is in Section 3.3 of the source.

Step 5 (a common fundamental domain). Claim: with $b=\log q$ and $m=q^u≍ X^{1/2-\delta}$ one obtains regular data as in Definition 4.8 satisfying the inequality of Lemma 4.9. Uses: Step 4 and equation (3.3) of the source (which converts the class weight $F_C$ into a count over places). The passage from the smooth weight to a union of intervals (random choice of the pieces of a fundamental domain, double trimming, Hoeffding's inequality) is in Section 3.4 of the source and is not repeated here. The margin comparison it needs is fully derived in this book: the excess of Lemma 4.9 is $D=m^{-1+\xi}≍ X^{-1/2+\delta+(1/2-\delta)\xi}$, so $D/X^{-1/2+7\delta}≍ X^{-6\delta+(1/2-\delta)\xi}\to0$, and the smoothed excess absorbs both $D$ and the error in the expectation.

Step 6 (fixing the functionals). Claim: fix a geometric functional $H$ and a residue-field geometric functional $J$ at $(\alpha)$ with $J(\bar{T})\le H(T)$ for integral tensors $T$ over $K$, and use them to define $e(T)$ as in Definition 4.16. Uses: Theorem 4.2 and Lemma 4.3 of the source; Proposition 3.2 is the form of Theorem 4.2 of the source for integral tensors over $\mathbb{Q}$ with $\lambda=1$. The argument for this step is in Sections 4.3–4.4 of the source and is not repeated here.

Step 7 (arithmetic upper bound). Claim: for the regular data of Step 5 and the $H,J$ of Step 6, every admissible family satisfies $e(T)\le o(1)$ (first row of Theorem 4.17, Theorem 5.5 of the source). Uses: the excess of Step 5. The counting mechanism is fully derived in this book: Lemma 4.11 shows that after multiplication by $m$ the main term of the excess cancels the height cost of $m$ digits and the surplus $m^\xi$ dominates the cost $A\log q$ of $A$ extra digits; Remark 4.15 shows $m^{2+50\xi}=o(X)$. The argument deriving $e(T)\le o(1)$ from tensor comparison is in Part III of the source (Sections 9–12) and is not repeated here.

Step 8 (geometric lower bound). Claim: there is a threshold $q_0$ depending only on the construction (fixed before the bands are chosen) such that for $q\ge q_0$ and the same pair $H,J$ some admissible family satisfies $e(T)\ge c_0A-o(A)$ with $A=\lfloor\sqrt{\log m}\rfloor$ and $c_0=\frac{\Delta\log q}{100}$ (second row of Theorem 4.17, Theorem 5.6 of the source). It does not use the prime excess. The argument is in Parts IV–VI of the source (Sections 13–20, assembled in Section 14 and completed in Section 20.8) and is not repeated here. The constant is fully derived in this book: $\frac{d}{dt}\frac{t}{\sqrt{1+t^2}}=(1+t^2)^{-3/2}$, so $\Delta=\frac{1}{2}(\frac{3}{\sqrt{10}}-\frac{2}{\sqrt{5}})\approx0.02713>0$.

Step 9 (contradiction). By Step 2 we may take $q\ge q_0$, and Step 5 then gives regular data satisfying Lemma 4.9. Fix the $H,J$ of Step 6 and apply the upper bound of Step 7 to the family of Step 8:

$$c_0A-o(A)\le e(T)\le o(1).$$

$\Delta>0$ and $q\ge2$ give $c_0>0$, and $m≍ X^{1/2-\delta}\to \infty$ gives $A\to \infty$, so this is impossible. Hence the assumption of Step 1 fails, and Theorem 1.1 as claimed in the source follows from the steps above. This step is fully derived in this book. Where the constants come from: $\delta,\xi$ are determined by the zero $\rho_*$ of Step 1, $m$ by $X$ and $q$, and $c_0$ by $\Delta$ and $q$. ∎

| Step | Results used | Fully derived in this book |
|---|---|---|
| 1 Reduction | Chapter 6, Proposition 5.8 (source Proposition 3.4); Chapter 6, Theorem 1.4 | Yes |
| 2 Parameters and the prime $q$ | Source Section 3.2 | No |
| 3 Explicit formula and sign | Theorem 4.4 (source equation (3.8)); Lemma 4.5 (source equations (3.6), (3.7)) | Lemma 4.5 yes; Theorem 4.4 no |
| 4 Weighted excess | Theorems 4.6, 4.7 (source Lemma 3.5) | Partly |
| 5 Common fundamental domain | Lemma 4.9 (source Lemma 3.3, equation (3.3)) | Margin comparison yes; random construction no |
| 6 Fixing the functionals | Proposition 3.2 (source Theorem 4.2); source Lemma 4.3 | No |
| 7 Arithmetic upper bound | First row of Theorem 4.17 (source Theorem 5.5); Lemma 4.11 | Lemma 4.11 yes; source Theorem 5.5 no |
| 8 Geometric lower bound | Second row of Theorem 4.17 (source Theorem 5.6) | Computation of $\Delta$ yes; construction no |
| 9 Contradiction | Steps 2 and 5–8 | Yes |

Proposition 2.3 and Example 3.6 illustrate, respectively, the multiplicity count of Step 7 and the preservation of digits in Step 8; they are not steps of the proof.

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

> Check: Compute $\Delta$ numerically from the formula in Step 8 of the proof of Theorem 1.1. As a numerical illustration take $q=3$ and $m=3^{100}$, and find $c_0$, $A$ and $c_0A$.

> Solution: $\Delta=\frac{1}{2}(\frac{3}{\sqrt{10}}-\frac{2}{\sqrt{5}})\approx\frac{1}{2}(0.948683-0.894427)\approx0.027128$. Then $c_0=\Delta\log 3/100\approx0.027128\times1.098612/100\approx2.980\times10^{-4}$. Also $\log m=100\log 3\approx109.861$ and $\sqrt{109.861}\approx10.48$, so $A=10$ and $c_0A\approx0.00298$. The lower bound grows linearly in $A$ while the upper bound is $o(1)$; the contradiction of Step 9 appears only as $A\to \infty$.

> Check: Let $K$ be a quadratic field with $G=\{1,\sigma\}$, and suppose that $\rho$ is a simple real zero of $\zeta_K$ in the open strip. Compute the residues of the two classes as in the proof of Lemma 4.5. If only completely split primes were counted, what would be the sign of the contribution of the zero?

> Solution: $d=2$ and $m_K(\rho)=1$. The identity class has $r_{C_1}(\rho)=-1/2$. Each class has one element, so $\sum_C|C|r_C(\rho)=0$ gives $r_{C_\sigma}(\rho)=1/2>0$ for $C_\sigma=\{\sigma\}$. So one takes $C=C_\sigma$, which counts the inert primes. Completely split primes correspond to the identity class, whose residue is negative; the zero then contributes a negative deviation and no prime excess.

> Check: Explain why Lemma 4.9 requires one set $E$ for a whole range of dilations. Suppose only one fixed $s$ were required and take the finite set $E=\{sp/X: p\ \text{prime},\ sp/X\in[m^{-\xi},m^\xi]\}$. Using Mertens' theorem $\sum_{p\le x}(\log p)/p=\log x+O(1)$ (a known result), compare $|E|_{\log}$ with $S(X,s;E)$.

> Solution: $E$ is finite, so its logarithmic measure is $0\le \log q$. On the other hand $S(X,s;E)$ runs over $p\in[Xm^{-\xi}/s,Xm^\xi/s]$. Since $d_p=1/p-1/p^2$ and $\sum_p(\log p)/p^2$ converges, Mertens' theorem gives $S(X,s;E)=2\xi\log m+O(1)\to \infty$, which exceeds $\log q+m^{-1+\xi}$ for large $X$. This has nothing to do with the zeros of $\zeta_K$, so an excess tested at a single dilation carries no information.

> Check: Imagine that $\zeta_K$ had zeros $\rho_1=0.7$, $\rho_2=0.8+i$ (with its conjugate) and $\rho_3=0.9+50i$. Compute the exponents $f_\rho(1)$ at $w=1$ as in Step 2 of the proof of Theorem 4.6, say which zero dominates for $c=1/200$, and what happens for $c=0$ (no Gaussian smoothing).

> Solution: $f_{\rho_1}(1)=-0.3+0.045c$, $f_{\rho_2}(1)=-0.2-0.48c$ and $f_{\rho_3}(1)=-0.1-1249.995c$. The first two agree at $c=4/21\approx0.19$; for $c=1/200$ the three values are about $-0.2998$, $-0.2024$ and $-6.35$, so $\rho_2$ and its conjugate dominate. For $c=0$ the exponent is just $\beta-1$ and $\rho_3$ is largest; if the real parts of the zeros had no maximum, there would be no dominant term to isolate. The factor $-c\gamma^2/2$ suppresses high zeros and leaves finitely many candidates.
