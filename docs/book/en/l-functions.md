# Hecke and Artin L-functions

[Chapter 20](#/read/dedekind-erh) presented the argument for the zero theorem for Dedekind zeta functions, and [Chapter 6](#/read/zeta-l) gave the explicit formula and Frobenius counting. This chapter asks three questions. First, how does the zero theorem extend to the L-functions of Hecke characters and Artin representations? Second, which inequality does each extension use: the adelic comparison of tensors, a spectral height inequality, or moment estimates from analytic number theory? Third, does the conclusion exclude poles on the critical line? Section 1 supplies the definitions and classical results. Sections 2 to 8 each treat one work, Section 9 treats counterexamples in the Selberg class, Section 10 two alternative routes to Artin holomorphy, and Section 11 collects the results in a table. Logarithms are natural unless stated otherwise.

## Preliminaries

Throughout this section $F$ is a number field, $\mathcal O_F$ its ring of integers, $N𝔭=|\mathcal O_F/𝔭|$ the norm of a prime ideal $𝔭$, and $C_F=𝔸_F^{\times}/F^{\times}$ the idèle class group. Write $s=\sigma+it$. The order $\mathrm{ord}_{s_0}$ is positive at a zero and negative at a pole.

**Definition 1.1 (Hecke character).** A Hecke character of $F$ is a continuous homomorphism $\omega:C_F\to\mathbb{C}^{\times}$. It is unitary if $|\omega|=1$ and of finite order if its image is finite. The norm character $N_F$ is normalized by $N_F(𝔭)=N𝔭$. For real $t$, $\omega N_F^{it}$ is again unitary.

**Definition 1.2 (Hecke L-function).** Let $\omega$ be a unitary Hecke character with conductor $𝔣$. For a prime ideal not dividing $𝔣$, $\omega(𝔭)$ is the value of the local component of $\omega$ at $𝔭$ on a uniformizer. For $\mathrm{Re}\,s>1$ put

$$L_F(s,\omega)=\prod_{𝔭\nmid𝔣}(1-\omega(𝔭)N𝔭^{-s})^{-1}.$$

For $\omega=1$ this is the Dedekind zeta function $\zeta_F$. By definition $L_F(s,\omega N_F^{it})=L_F(s-it,\omega)$.

**Definition 1.3 (completed L-function).** Multiplying an L-function by local factors at the infinite places, built from the $\Gamma$ function, and by a power of the conductor gives the completed L-function, written $\Lambda$. Write $\Gamma_{\mathbb{R}}(s)=\pi^{-s/2}\Gamma(s/2)$.

**Theorem 1.4 (Hecke).** Let $\omega$ be a unitary Hecke character. $\Lambda(s,\omega)$ continues meromorphically to the whole plane and satisfies $\Lambda(s,\omega)=W(\omega)\Lambda(1-s,\bar{\omega})$ with $|W(\omega)|=1$. If $\omega$ is not of the form $N_F^{it}$, then $L_F(s,\omega)$ is entire; if $\omega=N_F^{it}$, it equals $\zeta_F(s-it)$ and has a single simple pole at $1+it$. For characters of finite order the Γ factors have neither zeros nor poles in the open strip $0<\mathrm{Re}\,s<1$.

**Definition 1.5 (Artin L-function).** Let $E/F$ be a finite Galois extension with group $G$, and $\rho:G\to\mathrm{GL}(V)$ a finite-dimensional complex representation with character $\chi$. For a prime ideal $𝔭$ of $F$ choose a prime above it, let $I_{𝔭}$ be the inertia group and $\phi_{𝔭}$ a lift of arithmetic Frobenius. For $\mathrm{Re}\,s>1$ put

$$L(s,\rho)=\prod_{𝔭}\det(1-N𝔭^{-s}\rho(\phi_{𝔭})\mid V^{I_{𝔭}})^{-1}.$$

The completed function is $\Lambda(s,\rho)=Q(\rho)^{s/2}\Gamma_\infty(s,\rho)L(s,\rho)$, where $Q(\rho)$ is determined by the discriminant and the Artin conductor and $\Gamma_\infty$ is a product of Γ factors. For $F=\mathbb{Q}$, $\Gamma_\infty(s,\rho)=\Gamma_{\mathbb{R}}(s)^{r_+}\Gamma_{\mathbb{R}}(s+1)^{r_-}$, with $r_{\pm}$ the multiplicities of the eigenvalues $\pm1$ of complex conjugation.

**Lemma 1.6 (Artin formalism).** (a) $L(s,\rho_1\oplus\rho_2)=L(s,\rho_1)L(s,\rho_2)$. (b) For a subgroup $H=\mathrm{Gal}(E/K)$ and a representation $\sigma$ of $H$, $L(s,\mathrm{Ind}_H^G\sigma)=L_K(s,\sigma)$. (c) By Artin reciprocity, one-dimensional representations correspond to Hecke characters of finite order with the same L-functions. (d) $\zeta_E(s)=\prod_{\psi\in\mathrm{Irr}(G)}L(s,\psi)^{\psi(1)}$. If $G$ is abelian, $\zeta_E(s)=\prod_{\eta}L_F(s,\eta)$, where $\eta$ runs over the characters of $G$. These are classical.

**Theorem 1.7 (Brauer).** Every character $\chi$ can be written as $\sum_i n_i\mathrm{Ind}_{H_i}^G\lambda_i$ with $n_i\in\mathbb{Z}$ and $\lambda_i$ one-dimensional. Hence $L(s,\rho)=\prod_i L_{K_i}(s,\lambda_i)^{n_i}$ continues meromorphically to the whole plane and satisfies $\Lambda(s,\rho)=W(\rho)\Lambda(1-s,\rho^{∨})$ with $|W(\rho)|=1$.

**Conjecture 1.8 (Artin holomorphy conjecture).** For every nontrivial irreducible $\rho$, $L(s,\rho)$ is entire.

The $n_i$ may be negative, so Theorem 1.7 does not imply Conjecture 1.8. The following inequality shows how far the zeros of a Dedekind zeta function control Artin L-functions.

**Proposition 1.9 (inequality of Foote–Murty type).** Let $E/F$ be a finite Galois extension with group $G$, and let $s_0$ lie in the open strip $0<\mathrm{Re}\,s<1$. Write $n_\psi=\mathrm{ord}_{s_0}L(s,\psi)$ and $m=\mathrm{ord}_{s_0}\zeta_E$. Then

$$\sum_{\psi\in\mathrm{Irr}(G)}n_\psi^2\le m^2.$$

*Proof.* Put $Θ=\sum_\psi n_\psi\psi$. For a cyclic subgroup $U$, Frobenius reciprocity and Lemma 1.6 (b) give $Θ|_U=\sum_{\lambda}\mathrm{ord}_{s_0}L(s,\lambda)\lambda$, where $\lambda$ runs over the characters of $U$ and the L-functions on the right are Hecke L-functions of finite order for $E/E^U$. By Theorem 1.4 they are holomorphic in the open strip, so the coefficients are nonnegative; by Lemma 1.6 (d) they sum to $m$. Thus $Θ|_U$ is a genuine character of degree $m$, and $|Θ(g)|\le m$ for $g\in U$. Taking $U=⟨g⟩$ gives $|Θ(g)|\le m$ for every $g$. By orthogonality, $\sum_\psi n_\psi^2=|G|^{-1}\sum_g|Θ(g)|^2\le m^2$. ∎

**Corollary 1.10.** In the notation of Proposition 1.9, if $\zeta_E(s_0)\ne0$, then every $L(s,\psi)$ is holomorphic and nonzero at $s_0$. Hence, if all zeros of $\zeta_E$ in the open strip lie on the critical line, then all zeros and poles of every Artin L-function in the open strip lie on the critical line.

**Remark 1.11.** On the critical line $m$ can be positive, and Proposition 1.9 allows some $n_\psi$ to be negative. So the zero theorem for Dedekind zeta functions places the zeros and poles of Artin L-functions together on the line, but does not exclude poles there. This is exactly the Artin statement recorded in Corollary 1.2 of [Chapter 20](#/read/dedekind-erh). Section 5 of this chapter uses a different inequality to exclude the poles.

**Theorem 1.12 (ERH for Dedekind zeta functions; preprint theorem).** For every number field $K$, the zeros of $\zeta_K$ in the open strip lie on $\mathrm{Re}\,s=1/2$. Combined with Lemma 1.6 (d), Theorem 1.4 and Corollary 1.10: the zeros of Hecke L-functions of finite order in the open strip, and the zeros and poles of Artin L-functions in the open strip, lie on $\mathrm{Re}\,s=1/2$. The source is [Theorem 1.1 and Corollary 1.2 of 384-1](#/papers/384-1); the argument is in [Chapter 20](#/read/dedekind-erh).

**Lemma 1.13 (Landau).** Let $U\ge0$ be locally integrable on $[0,\infty)$, suppose the integral $B(z)=∫_0^\infty e^{-zT}U(T)\,dT$ converges for some real $z$, and let $\sigma>-\infty$ be the infimum of its abscissae of convergence. Then $B$ does not continue holomorphically to any neighbourhood of the real point $\sigma$.

*Proof.* Suppose $B$ is holomorphic on $|z-\sigma|<4\epsilon$. Differentiation under the integral is justified at $\sigma+\epsilon$, so $B^{(k)}(\sigma+\epsilon)=∫_0^\infty(-T)^ke^{-(\sigma+\epsilon)T}U(T)\,dT$. The Taylor series converges at $\sigma-\epsilon$, all terms are nonnegative, and monotone convergence gives

$$B(\sigma-\epsilon)=\sum_{k\ge0}\frac{(2\epsilon)^k}{k!}∫_0^\infty T^ke^{-(\sigma+\epsilon)T}U(T)\,dT=∫_0^\infty e^{-(\sigma-\epsilon)T}U(T)\,dT<\infty,$$

contrary to the definition of $\sigma$. ∎

**Theorem 1.14 (independent orders theorem; preprint theorem).** Let $E/\mathbb{Q}$ be a totally imaginary finite Galois extension with group $G$, and $e=[E:\mathbb{Q}]$. For a finite place $v\mid p$ write $n_v=[E_v:\mathbb{Q}_p]/e$, with valuation normalized by $\nu_v(p)=\log p$. Choose at each complex embedding a Hermitian metric of determinant one, compatible with complex conjugation, and for $x\in E^2$ put $h([x])=e^{-1}\sum_ι\log‖ι(x)‖-\sum_vn_v\min_j\nu_v(x_j)$, a height on $\mathbb{P}^1(E)$. The data are: at each finite place $v$ a flag line $\alpha_v\in\mathbb{P}^1(E)$ and a weight $w_v\ge0$, only finitely many positive; for each $g\in G$ a nonnegative integer step function $a_g$ with compact support in $(0,\infty)$, together with lines $\Lambda_g(u)\in\mathbb{P}^1(E)$ prescribed piecewise where $a_g>0$. Write $dR=du/u^2$. The mass of a line $L$ is

$$M(L)=\sum_{\alpha_v=L}n_vw_v+\frac{1}{e}\sum_g∫_{\Lambda_g=L}a_g\,dR.$$

If every line carries at most half of the total mass, then for every family of step functions $b$ satisfying the envelope condition and every admissible partition into classes,

$$\sum_vn_v(G_v-w_vh(\alpha_v))\le\frac{1}{e}\sum_g∫a_gh(\Lambda_g)\,dR+\frac{1}{2e}A_{*,b}(a).$$

Here $G_v$ is the local gain at $v$: the local volume over the Fontaine ring computed with the prescribed orders, minus half the scalar contact $C_v(a)$ and the different term $\delta_vR(a^2)/4$, divided by $e$, where $\delta_v$ is the valuation of the local different; $A_{*,b}$ is the archimedean quadratic form derived from the Γ factors. The full definitions are in [Section 10 of 385-4](#/papers/385-4); later papers cite this result as "Theorem 10.2". Theorem 8.4 of the same paper is the volume comparison for filtered local jets, used in Section 3.

**Definition 1.15 (Selberg class).** A Dirichlet series $F(s)=\sum_{n\ge1}a_F(n)n^{-s}$ belongs to the Selberg class $S$ if the following hold: the series converges absolutely for $\mathrm{Re}\,s>1$, $a_F(1)=1$, and $a_F(n)\ll_\eta n^\eta$ for every $\eta>0$; for some integer $m_F\ge0$, $(s-1)^{m_F}F(s)$ extends to an entire function of finite order; there are $Q_F>0$, $\lambda_j>0$, $\mathrm{Re}\,\mu_j\ge0$ and $|w_F|=1$ with

$$\Lambda_F(s)=Q_F^{s}F(s)\prod_{j=1}^{r}\Gamma(\lambda_js+\mu_j),\qquad\Lambda_F(s)=w_F\bar{\Lambda}_F(1-\bar{s});$$

and for some $c_0<1/2$, $\log F(s)=\sum_p\sum_{l\ge1}b_F(p^l)p^{-ls}$ with $b_F(p^l)\ll p^{lc_0}$ for $\mathrm{Re}\,s>1$. Here $\bar{\Lambda}_F(1-\bar{s})$ denotes the complex conjugate of $\Lambda_F(1-\bar{s})$. The degree is $d_F=2\sum_j\lambda_j$. $F$ is primitive if $F\ne1$ and every factorization $F=GH$ in $S$ has $G=1$ or $H=1$.

Dirichlet L-functions and Dedekind zeta functions belong to $S$. Definition 1.15 asks only for an Euler product, a functional equation and growth conditions. It does not ask that the function come from a Galois representation or an automorphic representation.

## Trace comparison and ERH for Hecke characters of finite order

**Problem.** For every number field $F$ and every Hecke character $\chi$ of finite order, prove that the zeros of $L_F(s,\chi)$ in the open strip lie on the critical line. In addition, within the trace formula framework of an unpublished manuscript, write the difference between the projected trace and the local trace as an explicit "exterior-zero term" and show that it vanishes.

**Definitions needed.** For $f\in C_c^\infty(\mathbb{R})$ put $m_f(z)=∫f(u)e^{zu}\,du$ and $R(f)=m_f(1/2)+m_f(-1/2)$. $m_{\chi,\rho}$ is the multiplicity of the zero $\rho$. A width $0<\alpha<1/2$ is admissible if there is $c_\alpha>0$ with $\big||\mathrm{Re}(\rho-1/2)|-\alpha\big|\ge c_\alpha(1+(\mathrm{Im}\,\rho)^2)^{-1}$ for every zero.

**Theorem 2.1 (ERH for Hecke characters of finite order; preprint theorem).** Let $F$ be a number field and $\chi$ a Hecke character of $F$ of finite order. If $L_F(\rho,\chi)=0$ and $0<\mathrm{Re}\,\rho<1$, then $\mathrm{Re}\,\rho=1/2$. Taking $\chi=1$ gives the case of $\zeta_F$. For $F=\mathbb{Q}$ the conclusion holds for every unitary Hecke character.

**Theorem 2.2 (exterior-zero term; preprint theorem).** Let $\chi$ be a primitive Dirichlet character, $\alpha$ admissible, and $f\in C_c^\infty(\mathbb{R})$ with $f(0)=0$. Write $G_{\alpha,\chi}(f)$ for the cutoff limit of the projected trace, $W_\chi(f)$ for the local sum, and $\delta_\chi$ for 1 if $\chi=1$ and 0 otherwise. Without any assumption on the location of the zeros,

$$G_{\alpha,\chi}(f)-W_\chi(f)+\delta_\chi R(f)=\sum_{|\mathrm{Re}(\rho-1/2)|>\alpha}m_{\chi,\rho}\,m_f(\rho-1/2).$$

For $\chi=1$ there is also a rational radial comparison: if $\mathrm{supp}\,f\subset[-B,B]$ and the finite set $S$ contains $\{\infty\}\cup\{p\le e^B\}$, then the limits of the projected traces in both operator orders agree and equal $W_S(f)-R(f)=-\sum_{|\mathrm{Re}(\rho-1/2)|<\alpha}m_\rho m_f(\rho-1/2)$. By Theorem 2.1, the exterior sum on the right vanishes.

*Sketch of proof.*

1. The trace computation. In the manuscript's framework take the weight of Sobolev degree four and keep the orthogonal projection onto the closed theta subspace. Compute the global trace in both operator orders and the local terms independently, including the ramified shells. Subtracting the full explicit formula gives the identity of Theorem 2.2. This step uses only analytic and operator calculations. The paper notes that the ordinary explicit formula would also give the prime estimate needed later; the trace calculation identifies this obstruction inside the projected trace.
2. From a zero to a prime excess. Given a zero off the critical line, use the functional equation to take $\mathrm{Re}\,\rho_*>1/2$. For the characters modulo $M$ put $M_\theta(\rho)=\sum_\chi\bar{\chi}(\theta)\,\mathrm{ord}_\rho L(s,\chi^*)$. First treat $M=1$, the Riemann zeta function. For $M>1$, ζ does not vanish at $\rho$, so $\sum_\theta M_\theta(\rho)=d\cdot\mathrm{ord}_\rho\zeta=0$ with $d=\varphi(M)$. If the zero is real, also $M_1(\rho)>0$, so some $M_\theta(\rho)<0$, and this class is chosen; for a nonreal conjugate pair take $\theta=1$. Compactly supported convolution powers isolate the dominant zero and give one fundamental domain $L^{∘}$ and about $\log m$ intervals of fixed logarithmic length whose union $Y$ satisfies the first inequality below. The notation is that of [Section 4 of Chapter 20](#/read/dedekind-erh): $q$ is the auxiliary prime, $b=\log q$, $m=q^{\lfloor(1/2-\delta)\log X/b\rfloor}$, $\xi=\delta/1000$, $D_p=(p-1)/p^2$.

$$m\inf_{s\in Y}S_s(\theta)\ge\frac{mb}{d}+\frac{m^\xi}{d},\qquad S_s(\theta)=\sum_{sp/X\in L^{∘},\ p\equiv\theta\pmod{M}}D_p\log p.$$

3. The opposite tensor bound. For each residue class, one pair of geometric functionals $H,J$ gives an upper bound $C_2/A$ (the arithmetic upper bound) and a lower bound $(b\Delta/100)A-C_1$ (the lower bound from independent digits) for the same increment $(J(T^+)-H(T)-B)/n$. This uses the [adelic comparison](#/read/adelic-comparison-theorem) ([Theorem A.1 of 382-2](#/papers/382-2), with planar estimates from [382-1](#/papers/382-1) and [379-1](#/papers/379-1)) and adapts the polynomial and digit constructions of Sections 3 and 5 of [384-1](#/papers/384-1). The outcome is a constant $C_{\mathrm{add}}$ with $\max_\theta\inf_{s\in Y}mS_s(\theta)\le mb/d+C_{\mathrm{add}}$. As $X\to\infty$, $m^\xi/d\to\infty$, contradicting step 2.
4. Extension. For a general Galois extension $K/\mathbb{Q}$, give each unramified prime in the conjugacy class $[\theta]$ weight $1/|[\theta]|$; the same argument excludes zeros of $\zeta_K$ off the line. At a real zero $\beta$ of $\zeta_K$ the coefficient of the identity class is $\mathrm{ord}_\beta\zeta_K/|G|>0$ and the coefficients of all classes sum to $\mathrm{ord}_\beta\zeta_{\mathbb{Q}}=0$, so some class has a negative coefficient. Descent to subfields and the abelian factorization of Lemma 1.6 (d) give the case of Hecke characters of finite order. For $F=\mathbb{Q}$ a unitary character is uniquely a Dirichlet character times $N^{i\tau}$, and a vertical translation finishes the proof.

**Conditions and verification.** Theorem 2.1 does not take the zero conclusions of [384-1](#/papers/384-1), or its Theorems 5.5 and 5.6, as premises. But the adelic comparison and planar estimates it uses come from the preprints [382-2](#/papers/382-2), [382-1](#/papers/382-1) and [379-1](#/papers/379-1), and the argument adapts [384-1](#/papers/384-1) and an earlier preprint by the same author on Dedekind zeta functions; none of these has been peer reviewed. Theorem 2.1 should therefore be read as conditional on the comparison theorems of these preprints. The paper states that it does not complete the manuscript's original global-to-local comparison, which remains open, and that general unitary characters over number fields are outside its scope. The paper claims no Lean formalization; the author declares that only some parts have been checked by a human.

**Source.** Baiying Liu, Hexagon 2612.03173v1, 2026-12-17, [https://hexagonmath.org/2612.03173v1](https://hexagonmath.org/2612.03173v1).

## Frobenius correlations on two intervals and the Laplace transform

**Problem.** Derive a one-sided bound for Frobenius correlations from the volume comparison of spectral height theory, then deduce ERH for Hecke L-functions of finite order from the Laplace transform of a nonnegative function.

**Definitions needed.** Let $L/\mathbb{Q}$ be a finite Galois extension with group $G$ and $m=|G|$. For an unramified prime $p$ let $C_p$ be its Frobenius conjugacy class and $s_p(c)=𝟏_{C_p}(c)/|C_p|$; put $s_p=0$ at ramified primes. Take $K$ at least as large as every ramified prime. Give each $\tau\in G$ a bounded nonnegative measurable function $f_\tau$ supported in $[0,T]$ and put

$$P(f)=\sum_{p>K,\ j\ge1}\log p\sum_{c,\tau\in G}s_p(c)∫f_\tau(u-j\log p)f_{c^j\tau}(u)e^{-u}\,du,\qquad M(f)=\frac{1}{m}I_1(f)I_0(f),$$

where $I_a(f)=\sum_\tau∫f_\tau(u)e^{-au}\,du$.

**Theorem 3.1 (interval inequality; preprint theorem).** Given finitely many group elements $\tau_i$, starts $t_i\ge0$, widths $b_i>0$ and heights $n_i\ge0$, suppose the half-open intervals with the same $\tau$ are pairwise disjoint. Put $f_\tau=\sum_{\tau_i=\tau}n_i𝟏_{[t_i,t_i+b_i)}$, $D_L=m^{-1}\log|\mathrm{disc}\,L|$, and let $\gamma$ be Euler's constant. Then

$$P(f)-M(f)\le\sum_in_i^2e^{-t_i}C_L(b_i),\qquad C_L(b)=\frac{1-e^{-b}}{2}\Big(D_L-\gamma-\log(2\pi)-\log(1-e^{-b})+\frac{b}{e^b-1}\Big).$$

**Theorem 3.2 (ERH for Hecke characters of finite order; preprint theorem).** For every number field $F$ and every Hecke character $\psi$ of finite order, the zeros of $L_F(s,\psi)$ in the open strip lie on $\mathrm{Re}\,s=1/2$; the conclusion persists after removing finitely many Euler factors.

*Sketch of proof.*

1. The interval inequality (the input beyond finite calculation). Take $E=L(\sqrt{-1},\zeta_\ell)$ with $\ell$ a large odd prime. For each interval and each lift of $\tau_i$ to $E$, build one scalar order and apply [Theorem 8.4 of 385-4](#/papers/385-4) (the volume comparison); the integer-part construction of Lemma 9.6 of the same paper makes the auxiliary terms tend to zero. Let in turn the cutoff $X\to\infty$, the height scale $N\to\infty$, the number of steps $J\to\infty$, and $\ell\to\infty$. Contacts between unequal powers give $P(f)$, contacts between equal powers give the relative different, so only the discriminant of $L$ remains. The archimedean term gives $C_L$.
2. Two intervals. Fix $0<\beta\le1/10$. Attach to the identity the interval $[0,\beta)$ with height 1, and to $c$ the interval $[x,x+\beta)$ with height $e^{x/2}$. Then $\sum_in_i^2e^{-t_i}=1+e^xe^{-x}=2$, independent of the separation $x$. Put $H(v)=e^{-|v|/2}(1-e^{-(\beta-|v|)_+})$, $B=\beta(1-e^{-\beta})$, $a_{p,j}(c)=\sum_{d^j=c}s_p(d)$, and

$$q_c(x)=\sum_{p>K,\ j\ge1}\frac{\log p}{p^{j/2}}a_{p,j}(c)H(x-j\log p)-\frac{B}{m}e^{x/2}.$$

Theorem 3.1 gives $q_c(x)\le0$ for $0\le x\le\beta$ and $q_c(x)\le2C_L(\beta)+3B/m$ for $x>\beta$. Call the right side $C'$.
3. The Laplace transform. Put $W(z)=∫H(v)e^{-zv}\,dv$, $s=z+1/2$, $D_F=-\zeta_F'/\zeta_F$, and let $D_{F,K}$ be its Euler terms above $p\le K$. A direct computation gives

$$W(z)=\prod_{\pm}\frac{1-e^{-(1/2\pm z)\beta}}{1/2\pm z},\qquad\sum_c∫_0^\infty q_c(x)e^{-zx}\,dx=W(z)(D_{\mathbb{Q}}-D_{\mathbb{Q},K})(s)-\frac{B}{z-1/2}.$$

For the identity term multiplied by $m$, $D_{\mathbb{Q}}$ on the right is replaced by $D_L$. $W(z)\ne0$ for $|\mathrm{Re}\,z|<1/2$, and $W(1/2)=B$.
4. Positivity. $R=\sum_c(C'-q_c)\ge0$. Its Laplace transform has residue $-W(1/2)+B=0$ at $z=1/2$. For $0<s<1$, $(1-2^{1-s})\zeta(s)>0$, so $D_{\mathbb{Q}}$ has no pole on $(1/2,1)$. Hence the transform is holomorphic near every real $z>0$. By Lemma 1.13 the Laplace integral of $R$ converges for $\mathrm{Re}\,z>0$. Since $|q_c|\le C'+R$, the integral of each $q_c$ converges too, and the identity term is holomorphic on $\mathrm{Re}\,z>0$. A zero of $\zeta_L$ with $1/2<\mathrm{Re}\,\rho<1$ would give the right side a pole at $z=\rho-1/2$ with residue $-W(\rho-1/2)\mathrm{ord}_\rho\zeta_L\ne0$, a contradiction. The functional equation gives the other half of the strip. For non-Galois $F$ take the Galois closure $L$; by the Aramata–Brauer theorem $\zeta_L/\zeta_F$ is entire.
5. A single Hecke character. Let $\psi$ correspond by class field theory to an abelian extension $E/F$, take Galois $L⊇ E$, $H=\mathrm{Gal}(L/F)$, and inflate $\psi$ to $\chi$ on $H$. For $p>K$, $\frac{m}{|H|}\sum_{h\in H}\chi(h)a_{p,j}(h)=\sum_{𝔭\mid p,\ f_{𝔭}\mid j}f_{𝔭}\psi(𝔭)^{j/f_{𝔭}}$, where $f_{𝔭}$ is the residue degree. Hence $\frac{m}{|H|}\sum_h\chi(h)ℒq_h(z)=W(z)(D_\psi-D_{\psi,K})(s)-𝟏_{\chi=1}B/(z-1/2)$, where $ℒq_h$ is the Laplace transform of $q_h$. Step 4 already shows that the left side is holomorphic on $\mathrm{Re}\,z>0$, and the same residue argument excludes zeros. Repeat for $\bar{\psi}$ and use the functional equation of Theorem 1.4.

Summing over the whole group first, and only then picking out a single character, avoids any assumption on the real zeros of the individual L-functions.

**Conditions and verification.** Theorem 3.1 is conditional on Theorem 8.4 and Lemmas 6.18, 9.6 and 9.10 of [385-4](#/papers/385-4), which are preprint results without peer review. The paper notes that the proof of Lemma 9.6 uses the explicit formula and the classical zero-free region for Dirichlet L-functions, without assuming that the zeros lie on the critical line. Steps 2 to 5 use only classical analytic number theory. The paper notes that the two-interval argument already appears in the same author's preprint on Artin holomorphy, Hexagon 2612.02665; see [Section 10 of this chapter](#/read/l-functions). The paper claims no Lean formalization.

**Source.** Baiying Liu, Hexagon 2612.02752v1, 2026-12-16, [https://hexagonmath.org/2612.02752v1](https://hexagonmath.org/2612.02752v1).

## Zero-free half-planes for unitary Hecke and Weil L-functions

**Problem.** Beyond characters of finite order, how large a zero-free half-plane can be proved for a general unitary Hecke character, for instance one of infinite order? These two works use moment estimates for cubic theta functions rather than tensor inequalities, with ERH of finite order only as an input.

**Definitions needed.** $W_F$ is the Weil group of $F$. Write $\nu_t=N_F^{t}$, normalized by $N_F(\mathrm{Frob}_{𝔭})=N𝔭$ with $\mathrm{Frob}_{𝔭}$ geometric Frobenius. For a finite-dimensional continuous unitary representation $V$ of $W_F$, $L_F(s,V)$ is defined by its Euler product; one-dimensional representations are unitary Hecke characters, and $L_F(s,\nu_{i\tau})=\zeta_F(s-i\tau)$.

**Theorem 4.1 (the 13/15 half-plane; preprint theorem).** Let $\omega$ be a continuous unitary Hecke character of a number field $K$. For $\mathrm{Re}\,s_0>13/15$, $\mathrm{ord}_{s_0}L_K(s,\omega)=-1$ if $s_0=1+it$ and $\omega=N^{it}$, and 0 otherwise.

**Theorem 4.2 (unitary Weil representations; preprint theorem).** Let $V$ be a finite-dimensional continuous unitary representation of $W_F$. For $\mathrm{Re}\,s_0>13/15$,

$$\mathrm{ord}_{s_0}L_F(s,V)=-\dim\mathrm{Hom}_{W_F}(\nu_{s_0-1},V).$$

**Corollary 4.3 (Artin representations; preprint theorem).** Let $E/F$ be finite Galois and $r=\bigoplus_j\rho_j\otimes\nu_{i\tau_j}$, with $\rho_j$ irreducible representations of $\mathrm{Gal}(E/F)$ and $\tau_j$ real. Then $\mathrm{ord}_{s_0}L_F(s,r)=-\dim\mathrm{Hom}_{W_F}(\nu_{s_0-1},r)$ for $\mathrm{Re}\,s_0>1/2$.

**Theorem 4.4 (the $b_{â}$ half-plane; preprint theorem).** Put $b_{â}=(2786-935\sqrt{3})/1352=0.86281989269\ldots$. There is an absolute constant $\epsilon_0>0$ such that for every number field $F$: (1) for every continuous unitary Hecke character $\omega$, $L_F(s,\omega)$ is holomorphic and nonzero in $\mathrm{Re}\,s>b_{â}-\epsilon_0$, apart from the simple pole at $1+it$ when $\omega=N_F^{it}$; (2) for every finite-dimensional continuous unitary representation $V$ of $W_F$, with $m_V(t)=\dim\mathrm{Hom}_{W_F}(N_F^{it},V)$, one has in $\mathrm{Re}\,s>b_{â}-\epsilon_0$ that $\mathrm{ord}_sL_F(s,V)=-m_V(t)$ at $s=1+it$ and $0$ when $\mathrm{Re}\,s\ne1$.

$b_{â}<19/22<13/15<7/8$. No numerical value of $\epsilon_0$ is given.

*Sketch of proof of Theorem 4.1.*

1. Pass to $F=K(\zeta_{12})$ and replace $\omega$ by $\omega_F=\omega∘ N_{F/K}$. A zero of $L_K$ in the open strip is a zero of $L_F(s,\omega_F)$. If $\omega_F$ is a character $\theta$ of finite order times $N^{it}$, then $L_F(s,\omega_F)=L_F(s-it,\theta)$, and the ERH for Hecke characters of finite order over $F$ (Theorem 1.12) already gives the conclusion, so only the remaining case needs treatment.
2. Let $\beta$ be the supremum of the real parts of zeros in the family of finite-order twists of $\omega_F$, and suppose $\beta>13/15$. Take $13/15<B<\min\{\beta,7/8\}$, build the auxiliary function $J_\psi$ with principal term $f_\psi$, put $C(s)=s-2/3$, and prove two estimates: $|J_\psi(Z)|\ll Z^{C(B)+\epsilon}$ (the direct estimate, which uses no zero-free region in the open strip), and $|J_\psi(Z)-f_\psi(Z)|\ll Z^{C(\beta)-m}$ with $m>0$ common to all $\psi$.
3. Mellin inversion gives, for $\mathrm{Re}\,s>\sigma_*=\max\{B,\beta-m\}$, $L_F^S(s,\psi)∫_0^\infty f_\psi(Z)Z^{-C(s)}\,dZ/Z=e^{(s-5/6)^2}H_\psi(s)\ne0$, with the integral on the left holomorphic. So $L_F(s,\psi)$ does not vanish there, and $\beta\le\sigma_*<\beta$, a contradiction.
4. ERH of finite order enters the second estimate of step 2: for a nonprincipal character $\chi_u$ of finite order it gives $|L_F^S(1/2+\eta+iv,\chi_u)|\ll(q_u(3+|v|))^\epsilon$ and bounds for prime sums, and it restricts the zeros that determine $\beta$ to finite-order twists. Only ERH of finite order over $K(\zeta_{12})$ is needed.
5. The value 13/15 comes from the three direct constraints $L_0=L_K=11/12-\ell/4$ and $L_J=19/24+3\ell/8$. Since $(3/5)L_0+(2/5)L_J=13/15$, one has $\max\{L_0,L_J\}\ge13/15$, with equality exactly at $\ell=1/5$.
6. Theorem 4.2 follows from a comparison of orders. For the irreducible representations $V_P$ of $W_{E/F}$ above one orbit, $\sum_P(\dim P)n_P=M$ and $\sum_Pn_P^2\le M^2$, where $M$ is the order of $L_E(s,\chi)$; this generalizes Proposition 1.9. By Theorem 4.1, $M=0$ for $\mathrm{Re}\,s_0>13/15$, except $M=-1$ when $\chi=N^{i\tau}$ and $s_0=1+i\tau$. Corollary 4.3 uses only $\chi=1$ and Theorem 1.12, independently of Theorem 4.1; it is Corollary 1.10.

*What Theorem 4.4 improves over Theorem 4.1.* First, the number: $b_{â}$ is smaller than 13/15. Second, the method: a cubic theta sum is paired with a sextic Kubota residue, and the same weighted sum is evaluated in two orders. The first order, by orbital summation, gives a Mellin integral involving $1/L^S(s,\psi)$, with an error controlled by a density estimate for zeros of sextic twists. The second applies the cubic theta transformation and then two functional equations of type $A_2$, giving a bound for the whole sum. The two exponents are $b_+(r)=17/4-3r/2-5\sqrt{(1-r/2)/3}$ and $b_-(r)=17r/6-7/6$, and both equal $b_{â}$ at $r_{â}=(770-165\sqrt{3})/676$. Third, a strict improvement: excluding simultaneous equality in the moment estimates replaces $b_{â}$ by $b_{â}-\epsilon_0$. Neither Theorem 4.1 nor Theorem 4.4 takes the earlier 7/8 bound as input, and the latter does not take 13/15 as input.

**Conditions and verification.** Both papers list ERH of finite order as an input, citing [Theorem 1.1 and Corollary 1.2 of 384-1](#/papers/384-1). Theorems 4.1, 4.2 and 4.4 are therefore conditional: if the Hecke L-functions of finite order satisfy ERH (Theorem 1.12), the conclusions hold. The second paper notes that ERH for Dedekind zeta functions alone suffices. Both also rely on the cubic theta transformation and moment estimates of an earlier preprint on the 7/8 half-plane, none of which has been peer reviewed. The first paper notes that the best exponent without ERH is about 0.8733, which can be substituted to obtain conclusions of the same form. The first paper states that a Lean formalization is in progress; the second does not mention one. In both, the author declares that only some parts have been checked by a human. Neither paper addresses poles on the critical line; they concern half-planes $\mathrm{Re}\,s>b$.

**Source.** Baiying Liu, Hexagon 2612.03527v1 (2026-12-17) and 2612.04021v1 (2026-12-18), [https://hexagonmath.org/2612.03527v1](https://hexagonmath.org/2612.03527v1), [https://hexagonmath.org/2612.04021v1](https://hexagonmath.org/2612.04021v1).

## A signed spectral height inequality and Artin holomorphy

**Problem.** For every nontrivial irreducible Artin representation over a number field, prove that the completed L-function is entire and that its zeros lie on the critical line. The key point is to exclude the poles on the line left open in Remark 1.11.

**Definitions needed.** Let $E/\mathbb{Q}$ be a totally imaginary finite Galois extension with group $G$ and $N=|G|$. Let $\rho$ be a nontrivial irreducible unitary representation of $G$ of dimension $r$, with character $\chi$ and Artin conductor $q_\rho$. For prime powers put $c_\rho(p^a)=\mathrm{tr}(\rho(\phi_v^a)\mid V^{I_v})$. For $T>0$ and real $\omega$ put

$$S_\rho(T,\omega)=\mathrm{Re}\sum_p\sum_{a\ge1}\frac{c_\rho(p^a)\log p}{p^{a(1/2+i\omega)}}(T-a\log p)_+,\qquad J(\omega)=∫_0^\infty\frac{1-\mathrm{cos}(\omega x)}{2\,\mathrm{sinh}(x/2)}\,dx.$$

**Proposition 5.1 (signed inequality; preprint theorem).** Assume Theorem 1.14. For a family of real step functions $f_g$ with $\sum_gf_g(u)=0$ for every $u$,

$$\sum_vn_v\Big(C_v(f)-\frac{\delta_v}{2}R(f^2)\Big)\le A_{*,b}(|f|).$$

**Theorem 5.2 (upper bound for the prime sum; preprint theorem).** Assume Theorem 1.14. For every $T>0$ and real $\omega$,

$$2S_\rho(T,\omega)\le T\Big(\log q_\rho-r\big(\gamma+\log(8\pi)-\frac{\pi}{2}\big)+2rJ(\omega)\Big)+\frac{\pi^2r}{2}.$$

**Proposition 5.3 (one-sided criterion for meromorphic functions; preprint theorem).** Let $L≢0$ be meromorphic on $\mathbb{C}$ with $-L'/L=\sum_{n\ge2}b_nn^{-s}$ absolutely convergent for $\mathrm{Re}\,s>1$. If for every real $\omega$ there is a constant $C_\omega$ with $S(T,\omega)=\mathrm{Re}\sum_nb_nn^{-1/2-i\omega}(T-\log n)_+\le C_\omega(1+T)$ for all $T\ge0$, then $L$ has neither zeros nor poles in $\mathrm{Re}\,s>1/2$ and no poles on $\mathrm{Re}\,s=1/2$.

*Proof.* Fix $\omega$ and put $U=C_\omega(1+T)-S(T,\omega)\ge0$, $D=-L'/L$, and let $D^{#}(s)$ be the complex conjugate of $D(\bar{s})$. Since the Laplace transform of $(T-\log n)_+$ is $n^{-z}/z^2$, for $\mathrm{Re}\,z>1/2$

$$∫_0^\infty e^{-zT}U(T)\,dT=C_\omega\Big(\frac{1}{z}+\frac{1}{z^2}\Big)-\frac{D(1/2+z+i\omega)+D^{#}(1/2+z-i\omega)}{2z^2}.$$

Let $P$ be the set of imaginary parts of poles of $D$ in $\mathrm{Re}\,s>1/2$, a countable set. Choose $\omega∉(P+P)/2$. Then the right side has no pole on the positive real axis, so by Lemma 1.13 the integral converges and is holomorphic on $\mathrm{Re}\,z>0$. The choice of $\omega$ prevents the poles of the two terms in the numerator from cancelling, so $D$ has no pole in $\mathrm{Re}\,s>1/2$, that is, $L$ has neither zeros nor poles there. Now for arbitrary $\omega$ the right side is holomorphic on the positive real axis and the left side is nonnegative, so $\mathrm{Re}\,D(1/2+x+i\omega)\le C_\omega(1+x)$ for real $x>0$. At $s_0=1/2+i\omega$ the principal part of $D$ is $-\mathrm{ord}_{s_0}(L)/(s-s_0)$. Multiplying by $x$ and letting $x\to0^+$ gives $-\mathrm{ord}_{s_0}(L)\le0$, so $s_0$ is not a pole. ∎

**Theorem 5.4 (Artin holomorphy and the critical line; preprint theorem).** Assume Theorem 1.14. Let $K$ be a number field and $\rho$ a nontrivial irreducible continuous complex representation of $\mathrm{Gal}(\bar{K}/K)$ with finite image. Then $L(s,\rho)$ and $\Lambda(s,\rho)$ are entire, and all zeros of $\Lambda(s,\rho)$ lie on $\mathrm{Re}\,s=1/2$.

**Corollary 5.5 (zeta quotients; preprint theorem).** Assume Theorem 1.14. For every finite extension $L/K$, $\zeta_L/\zeta_K$ is entire; for any two number fields $K,M$ in $\bar{\mathbb{Q}}$, $\zeta_{KM}\zeta_{K\cap M}/(\zeta_K\zeta_M)$ is entire.

*Sketch of proof.*

1. Proposition 5.1. In Theorem 1.14 take the two coordinate lines $(1,0)$ and $(0,1)$ as marked lines, both of height zero. Where $f_g(u)>0$ prescribe order $|f_g(u)|$ on the first line, and where $f_g(u)<0$ prescribe order $|f_g(u)|$ on the second. The zero-sum condition gives the two lines equal mass, so stability holds. The local volume splits as $V_v=C_v(f^+)+C_v(f^-)$, and the parallelogram identity gives $2V_v-C_v(|f|)=C_v(f)$. Real values follow by rational approximation.
2. Theorem 5.2. Apply Proposition 5.1 to the real and imaginary parts of the character times an oscillating factor on a logarithmic interval. A nontrivial irreducible character has mean zero on $G$, so the zero-sum condition holds. Schur orthogonality $\mathbb{E}_g\chi(g)\bar{\chi}(\tau^{-1}g)=\chi(\tau)/r$ converts contacts between different frequencies into the traces $c_\rho(p^a)$, and contacts at equal frequencies give the conductor $\log q_\rho$ through the ramification groups. The archimedean terms give the part involving $\gamma$, $\log(8\pi)$ and $J(\omega)$.
3. Theorem 5.4. Over $K=\mathbb{Q}$, Theorem 5.2 gives the hypothesis of Proposition 5.3, and Brauer's Theorem 1.7 gives meromorphy and the functional equation. Since $S_{\rho^∨}(T,\omega)=S_\rho(T,-\omega)$, the dual representation satisfies the same, and the functional equation excludes the left half-plane. The conductor and Γ factors are holomorphic and nonzero on $\mathrm{Re}\,s\ge1/2$, so the conclusion passes to $\Lambda$. For general $K$, take a totally imaginary Galois extension $E/\mathbb{Q}$ containing $K$ and $H=\mathrm{Gal}(E/K)$. By Frobenius reciprocity $\mathrm{Ind}_H^G\rho$ has no invariant vectors, so $L_K(s,\rho)=\prod_\sigma L(s,\sigma)^{m_\sigma}$ with $\sigma$ nontrivial irreducible and $m_\sigma\ge0$. The exponents are nonnegative, so the product is entire.
4. Corollary 5.5. A permutation representation modulo the line of constant functions has no invariant vectors.

**Remark 5.6 (converse).** An appendix of the paper proves: if $\Lambda(s,\rho)$ is entire with all zeros on the line, then $2S_\rho(T,\omega)\le T(\log q_\rho-r(\gamma+\log(8\pi))+rJ(\omega)+\frac{\pi}{2}(r_--r_+)_+)+\pi^2r/2$. This direction uses only Weil's explicit formula and no spectral height. Hence, for fixed $\rho$, a linear upper bound in $T$ for $S_\rho$ at each frequency is equivalent to the conclusion of Theorem 5.4.

**Conditions and verification.** The paper itself states Theorem 5.4 under the assumption of the independent orders theorem, that is, conditional on Theorem 1.14 (Theorem 10.2 of [385-4](#/papers/385-4)). It stresses that no separate hypothesis on the zeros of Artin L-functions is needed, and Theorem 1.12 is not used. The paper gives a Lean 4 formalization ([source](https://github.com/mengxing2514/artin-spectral-height-lean/tree/73991a58d95f89d368f41fd8b262de1523195421), commit 73991a5) proving the core deduction under explicit hypotheses: from the signed inequality through Frobenius correlations to $S_\rho\le C(1+T)$, and then through the Laplace argument to entireness and the location of zeros. The hypotheses include the specialization of Theorem 1.14 to the two coordinate lines, the local arithmetic data and classical Artin theory. The exact constants of Theorem 5.2, Corollary 5.5 and Remark 5.6 are outside the formalization. The author declares that no part has been checked by a human. Two other routes to the same conclusion are in Hexagon 2612.02665 (see [Section 10 of this chapter](#/read/l-functions)).

**Source.** Wenxuan Chen, Hexagon 2612.02619v2, 2026-12-16, [https://hexagonmath.org/2612.02619v2](https://hexagonmath.org/2612.02619v2).

## Spectral height inequalities in arbitrary rank

**Problem.** Theorem 1.14 treats only the projective line. Extend it to filtrations of a vector space of any finite rank, and find the necessary and sufficient condition for the inequality to hold for all metrics.

**Definitions needed.** Let $E/\mathbb{Q}$ be a totally imaginary finite Galois extension and $V=E^r$. A slot is a pair $s=(g,u)\in G\times(0,\infty)$. At each slot give a decreasing filtration $V⊇ V_{s,1}⊇ V_{s,2}⊇\cdots$, piecewise constant on finitely many intervals and eventually zero. The orders are $q_{s,i}=#\{j\ge1:\dim V_{s,j}\ge i\}$, their mean is $\mu_s$, and the centered orders are $a_{s,i}=q_{s,i}-\mu_s$. At each finite place give a complete flag $H_{v,0}<\cdots<H_{v,r}$ and nonincreasing real weights $w_{v,i}$ with sum zero, nonzero at only finitely many places. The mass of a subspace $Z$ is

$$M(Z)=\frac{1}{e}∫\sum_{j\ge1}\dim(Z\cap V_{s,j})\,dR(s)+\sum_vn_v\sum_iw_{v,i}\big(\dim(Z\cap H_{v,i})-\dim(Z\cap H_{v,i-1})\big).$$

Put $\Delta=M(V)/r$. The data are semistable if $M(Z)\le\Delta\dim Z$ for every subspace. The local gains $G_v$, the sum of subspace heights $Φ$ and the archimedean form $A_{*,b}(a)$ are defined in Section 2 of the paper; for $r=2$ they reduce to the corresponding quantities of Theorem 1.14.

**Theorem 6.1 (semistability criterion; preprint theorem).** For the data above the following are equivalent: (i) the filtrations and weighted flags are semistable; (ii) for every permitted choice of classes and envelope and every conjugation-compatible system of Hermitian metrics,

$$e\sum_vn_vG_v\le eΦ+A_{*,b}(a);$$

(iii) for one fixed permitted choice of classes and envelope, the inequality holds for every conjugation-compatible system of Hermitian metrics of determinant one.

**Theorem 6.2 (relation lattice of prime products; preprint theorem).** Fix $m\ge3$, put $A_i(X)=\prod_{iX<p\le(i+1)X}p$ for $1\le i\le m$ and $L(X)=\{c\in\mathbb{Z}^m:\sum_ic_iA_i(X)=0\}$, and let $\lambda_j(X)$ be the least $T$ for which $L(X)$ contains $j$ linearly independent vectors of maximum norm at most $T$. Then $\lim_{X\to\infty}\log\lambda_j(X)/X=1/(m-1)$ for $1\le j\le m-1$.

*Sketch of proof.*

1. (iii) implies (i). Suppose $Z$ violates semistability. At every embedding multiply lengths on $ι Z$ by $e^{-t}$ and keep the orthogonal complement unchanged. For a fixed subspace $U$, $H_t(U)=-t\dim(U\cap Z)+O_U(1)$. Substituting gives $Φ_t=t(\Delta\dim Z-M(Z))+O(1)\to-\infty$. A uniform rescaling restores determinant one without changing $Φ_t$, since the weights sum to zero and the layer heights are centered. All other terms are independent of the metrics, so (iii) fails. (ii) implies (iii) trivially.
2. (i) implies (ii). The main step controls the successive minima of lattices whose local conditions move through an interval of primes. Group directions by thresholds on their logarithmic lengths and, at each threshold, take the smallest fixed subspace containing the corresponding rows outside an index set of upper Banach density zero; this gives a single flag. Varying the window heights along the flag and applying the product formula gives a lower bound for the sum of the thresholds, and Minkowski's second theorem gives the reverse bound. Then prove the volume comparison for filtered local jets, replacing the blocks made of binary symmetric powers in [Theorem 8.4 of 385-4](#/papers/385-4) by arbitrary semistable blocks, construct the required packets, and transfer back to the original space. The product formula, local jet rules and calibration come from Sections 5 to 7 of [385-4](#/papers/385-4).
3. Theorem 6.2. Take one line and $m$ fixed hyperplanes in a space of dimension $m-1$. The line records the relation being tested, and a prime in the $i$th interval contributes when the line reduces into the $i$th hyperplane. Repeating the line on a short interval of high frequencies amplifies the contribution, and the height bound controls the size of the relation, giving the lower bound for $\lambda_1$. The determinant and Minkowski's second theorem give the upper bound.

**Conditions and verification.** Theorems 6.1 and 6.2 take the product formula, local jet rules and calibration theorems of Sections 5 to 7 of [385-4](#/papers/385-4) as external inputs; these are preprint results and lie outside the scope of OpenAI's accompanying Lean release. The paper states that its proofs are not formalized, and the author declares that no part has been checked by a human. The results of this section do not concern L-functions directly; the next section uses the rank $r$ case as the framework for its criteria.

**Source.** Wenxuan Chen, Hexagon 2612.02852v1, 2026-12-16, [https://hexagonmath.org/2612.02852v1](https://hexagonmath.org/2612.02852v1).

## Spectral height criteria equivalent to Artin holomorphy and GRH

**Problem.** For a fixed finite Galois extension $E/\mathbb{Q}$, write "the Riemann hypothesis together with holomorphy and GRH for every nontrivial irreducible Artin L-function" in the equivalent form of spectral height inequalities.

**Definition 7.1.** Let $E/\mathbb{Q}$ be a finite Galois extension with group $G$. $A_E$ denotes the conjunction of: $\zeta$ satisfies the Riemann hypothesis; for every nontrivial irreducible representation $\rho$ of $G$, $\Lambda(s,\rho)$ is entire and all its zeros have real part $1/2$.

The trivial representation is listed separately because tests by functions of mean zero on $G$ lose it. Moreover, $\zeta_E=\prod_\rho L(s,\rho)^{\dim\rho}$ adds the orders of the factors with positive coefficients; even knowing all zeros of $\zeta_E$, a positive total order does not exclude cancellation between factors. $A_E$ keeps the sign of the order of each factor.

**Theorem 7.2 (geometric criteria; preprint theorem).** Let $E$ be totally imaginary and fix $r\ge2$. The following are equivalent: (i) $A_E$; (ii) the spectral height inequality in rank $r$ holds for the strictly stable family of tests constructed in the paper, where standard metrics, zero finite weights and two fixed rational orthonormal bases suffice; (iii) the scalar volume comparison holds for all permitted packet rows, filtrations, metrics and frame weights; (iv) the scalar volume comparison holds for the family specified in the paper, in which each cell uses three packets with equal leaf shares and the row matrix is unimodular with entries 0 or 1 and at most three ones per row.

**Theorem 7.3 (quadratic leading term; preprint theorem).** Let $E$ be totally imaginary and fix $r\ge2$. For every system $D$ of rank $r$ there is a real number $L_\infty(D)$ such that the sum of local gains after repeating each layer of $D$ $N$ times satisfies $L_N(D)=N^2L_\infty(D)+O_D(N\log(2N))$. The following are equivalent: (i) $A_E$; (ii) for every semistable $D$ of rank $r$ and all permitted classes and envelopes, $L_\infty(D)\le A_{*,b}(a)$; (iii) for every semistable $D$ of rank $r$ there is $N_0(D)$ with $L_N(D)\le N^2A_{*,b}(a)$ for $N\ge N_0(D)$.

**Theorem 7.4 (arithmetic criteria from unramified primes; preprint theorem).** For any finite Galois extension $E/\mathbb{Q}$, each of the following is equivalent to $A_E$: (i) the single prime sum $Q_N$ prescribed in the paper is bounded above in $N$, and it suffices that $\limsup_{N\to\infty}Q_N/\log^2(2+N)\le0$; (ii) for the rational matrices $A_N$ of the paper, $\lambda_{\max}(A_N)<\lceil\sqrt{N}\rceil$ for infinitely many positive integers $N$; (iii) for every $N\ge1$ the symmetric matrix $W(B_EI-A_N)$ of the paper is positive definite, where the integer $B_E$ is given explicitly in terms of $e$ and $\lceil\log_2|\mathrm{disc}\,E|\rceil$.

**Remark 7.5.** The paper also proves: under $A_E$ the positive part of $\lambda_{\max}(A_N)$ has a finite limit; if all zeros and poles in the open strip lie on the critical line and a pole occurs there, it grows linearly with an explicit leading coefficient; if a zero or pole lies off the line, it grows exponentially at a rate equal to the supremal displacement of the zeros and poles to the right of the line. So this criterion separates "a pole on the line" from "a zero off the line". A single failure of criterion (iii) disproves $A_E$, but success up to any finite size proves nothing.

*Sketch of proof.* For (i) implies (ii) a stronger inequality is proved: for semistable filtrations admitting simultaneous integral coordinates on each local component, the whole height term can be deleted. The difference $Z_v\ge0$ between the local volume and the count of pairwise intersections of layers vanishes exactly when the local coordinate condition holds. For (ii) implies (i), increase the main orders while keeping the auxiliary orders fixed, recovering the comparison on two coordinate lines. The resulting quadratic form differs from a sum of explicit formulas by a grouping cost; after projection to a character this cost is bounded by a continuous spectral density, which cannot compensate a negative point mass. This gives the location of zeros and the sign at poles, including the contribution of the trivial character. For (iv) implies (i), the three packets give in each cell one prescribed sum and two other outputs, and a carry function controls the extra outputs. The bound that remains on a logarithmic interval of length $T$ is $O(\log(2+T))$, whereas a pole on the line contributes a positive term of order $\log^2(2+T)$. Theorem 7.3 converts the local conditions at a finite place into interpolation over a discrete valuation ring; the valuations of pairwise differences determine a tree, and the leading coefficient comes from an optimization over flags at its vertices.

**Conditions and verification.** Theorems 7.2 to 7.4 are equivalences, not proofs of $A_E$ itself. The paper states that neither direction assumes any of the three comparison theorems; it uses the local definitions and algebraic rules of [385-4](#/papers/385-4) and classical meromorphic continuation and functional equations, and the refinement with a fixed matrix also uses Lemma 9.6 of the same paper. The paper does not mention a formalization, and the author declares that no part has been checked by a human.

**Remark 7.6 (relation to Sections 3 and 5).** The following deduction is made by this book and is not in the paper. Assume Theorem 1.14. Theorem 5.4 gives the second clause of $A_E$, and ERH for Dedekind zeta functions (Theorem 1.12 or Theorem 3.2) gives the first. Hence $A_E$ holds for every totally imaginary Galois $E$, and by (i) implies (ii) of Theorem 7.2 the spectral height inequality also holds on that family of tests. The deduction still rests on preprint theorems.

**Source.** Wenxuan Chen, Hexagon 2612.03294v1, 2026-12-17, [https://hexagonmath.org/2612.03294v1](https://hexagonmath.org/2612.03294v1).

## The index of Weil's pairing and quadratic Dirichlet L-functions

**Problem.** For the Riemann zeta function and quadratic Dirichlet L-functions, write Weil's pairing as an intersection number on an arithmetic surface, determine its negative index, and then use the comparison of arithmetic tensors to prove that the pairing is positive definite, which gives the Riemann hypothesis for these functions.

**Definitions needed.** Let $\chi$ be a primitive quadratic Dirichlet character of conductor $D_\chi>1$ with $\chi(-1)=(-1)^\kappa$, $\kappa\in\{0,1\}$. Put

$$\xi(s,\chi)=\Big(\frac{D_\chi}{\pi}\Big)^{(s+\kappa)/2}\Gamma\Big(\frac{s+\kappa}{2}\Big)L(s,\chi),\qquad\xi(s)=\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s).$$

Write zeros as $\rho=1/2+i\gamma$, with $\gamma$ possibly complex and multiplicity $m_\rho$. For $f\in C_c^\infty(\mathbb{R})$ put $\tilde f(z)=∫f(x)e^{izx}\,dx$, and let $\tilde g^{c}(z)$ be the complex conjugate of $\tilde g(\bar{z})$. **Weil's pairing** is the Hermitian form $W_\xi(f,g)=\sum_\rho m_\rho\tilde f(\gamma)\tilde g^{c}(\gamma)$, each distinct zero counted once. If every $\gamma$ is real, then $W_\xi(f,f)\ge0$.

**Example 8.1 (the case of curves).** Let $C$ be a smooth projective geometrically connected curve of genus $g$ over $\mathbb{F}_q$. On $C\times C$ let $V,H_0$ be a vertical and a horizontal fibre, $\Gamma_i$ the graph of the $q^i$-power Frobenius, and $Z_i=q^{-i/2}(\Gamma_i-H_0-q^iV)$. These are orthogonal to the ample class $H_0+V$, so by the Hodge index theorem the negative of intersection is positive definite on them. Moreover $-Z_i\cdot Z_i=2g$, and for $k=|i-j|>0$, $-Z_i\cdot Z_j=q^{-k/2}(1+q^k-#C(\mathbb{F}_{q^k}))$. Cauchy–Schwarz for $Z_0,Z_k$ gives $|#C(\mathbb{F}_{q^k})-1-q^k|\le2gq^{k/2}$. The work of this section imitates this argument on the projective line over $\mathbb{Z}$.

**Theorem 8.2 (negative index; preprint theorem).** The negative index of $W_\xi$, the supremum of the dimensions of complex subspaces of $C_c^\infty(\mathbb{R})$ on which $W_\xi$ is negative definite, equals the number of distinct zeros of $\xi$ with $\mathrm{Re}\,\rho>1/2$. Both may be infinite. In particular, index zero is equivalent to the Riemann hypothesis.

**Theorem 8.3 (intersection formula; preprint theorem).** Fix a prime $p$. On $\mathbb{P}^1_{\mathbb{Z}}$, blow up repeatedly in the fibre over $p$ at $X=0$ and at $X=\infty$, obtaining two chains of exceptional curves exchanged by the involution $ι:X\mapsto X^{-1}$. To each test function $f$ attach a class $Z(f)$ in the completed space of exceptional classes. Without any assumption on the zeros, $W_\xi(f,g)=-Z(f)\cdotι^{*}\bar{Z}(g)$ for all $f,g$, where $\bar{Z}(g)$ is the complex conjugate of $Z(g)$. Translating $f$ by $\log n$ corresponds to normalized pullback by $X\mapsto X^n$, followed by multiplying the two components by $n$ and $n^{-1}$ respectively.

**Theorem 8.4 (finite surfaces; preprint theorem).** Put $\phi_j(x)=e^{-3x/2}𝟏_{[j,j+1)}(e^{-x})$ and $H_N=(W_\xi(\phi_i,\phi_j))_{1\le i,j<N}$. Without any assumption on the zeros: (i) $H_N=L_N+L_N^{T}$ with $L_N$ upper triangular; the primes enter only through $\chi(n)\Lambda(n)$ for $n<N$, and the contribution of $n$ is $-\chi(n)\Lambda(n)n^{-2}B_N(n)\Delta_N$, where $(B_N(n))_{ij}=𝟏_{ni\le j<n(i+1)}$ and $\Delta_N$ is diagonal with entries $((j+1)^3-j^3)/3$; (ii) the number of negative eigenvalues of $H_N$ is nondecreasing in $N$ with limit the number of distinct zeros in $\mathrm{Re}\,\rho>1/2$, and all $H_N$ are positive definite if and only if all zeros lie on the critical line; (iii) let $\lambda_{k,N}$ be the positive part of the $k$th largest eigenvalue of $-\Delta_N^{-1/2}H_N\Delta_N^{-1/2}$ and $\beta_k$ the supremum of the $b>0$ for which at least $k$ distinct zeros satisfy $\mathrm{Re}\,\rho\ge1/2+b$ (zero if there is no such $b$); then $\lim_{N\to\infty}\log(1+\lambda_{k,N})/\log N=\beta_k$.

**Theorem 8.5 (Riemann hypothesis in the quadratic case; preprint theorem).** Every zero of the Riemann zeta function or of a quadratic Dirichlet L-function in the open strip $0<\mathrm{Re}\,s<1$ has real part $1/2$. Equivalently, $W_\xi(f,f)>0$ for every nonzero $f$.

*Sketch of proof.*

1. Upper bound for the index. A pair of nonreal zeros $\gamma,\bar{\gamma}$ has equal multiplicities and contributes $(m_\rho/2)(|\tilde f(\gamma)+\tilde f(\bar{\gamma})|^2-|\tilde f(\gamma)-\tilde f(\bar{\gamma})|^2)$ to $W_\xi(f,f)$, a single negative square regardless of multiplicity. The lower bound requires test functions that keep the negative squares in the presence of all other zeros.
2. The intersection formula. Use the explicit formula on $\mathrm{Re}\,s=3/2$, where the Euler product converges absolutely. The component of $Z(f)$ over $X=0$ depends only on $f$; the component over $X=\infty$ depends on $\xi$ through the values of $\xi'/\xi$ on that line. On a single branch the Hodge index theorem gives $-D\cdot D>0$, but it does not control the sign of the mixed term $-D\cdotι^{*}D$. So the formula alone does not give positivity.
3. From a negative direction to a prime excess. For the quadratic field $K=\mathbb{Q}(\sqrt{d_\chi})$, $\zeta_K=\zeta\cdot L(s,\chi)$. At unramified primes $(1\pm\chi(p))/2$ are the indicators of split and inert primes, so the sum and difference of two Weil pairings give the needed prime sums. A negative direction yields an excess of split or inert primes, simultaneously for many dilations.
4. The tensor comparison. The comparison at finite places (of the same type as the [simultaneous adelic comparison](#/read/adelic-comparison-theorem), from [Theorem A.1 of 382-2](#/papers/382-2)) gives an upper bound $o(1)$ for the increment, and Lemma 2.2, Proposition 3.3, Corollary 3.4 and Theorem 4.3 of [379-1](#/papers/379-1) carry out the reflection over a finite field and give a lower bound of order $\sqrt{\log m}$; the two contradict each other. The structure of this step is that of Section 4 of [Chapter 20](#/read/dedekind-erh).

**Conditions and verification.** Theorems 8.2 to 8.4 do not depend on the location of zeros and use no tensor results. Theorem 8.5 is conditional on two OpenAI results: the comparison at finite places from [382-2](#/papers/382-2) (the paper also derives it from the product formula in OpenAI's Lean sources) and the four spectral-geometry results of [379-1](#/papers/379-1), all preprints. The paper states that it does not take Theorem 1.1 of [384-1](#/papers/384-1) or its intermediate estimates as premises; it also notes that, by $\zeta_K=\zeta\cdot L(s,\chi)$, Theorem 8.5 follows directly from ERH for Dedekind zeta functions (Theorem 1.12). The paper itself has no Lean formalization, and the author declares that only some parts have been checked by a human.

**Source.** Adrian Diaconu, Hexagon 2612.03769v1, 2026-12-18, [https://hexagonmath.org/2612.03769v1](https://hexagonmath.org/2612.03769v1).

## Counterexamples in the Selberg class

**Problem.** Do the Euler product, functional equation and growth conditions alone (Definition 1.15) force the zeros onto the critical line? The two works of this section construct functions in the Selberg class violating the Riemann hypothesis, without using arithmetic tensor geometry.

**Definitions needed.** For $F,G\in S$ put $⟨F,G⟩_x=\sum_{p\le x}a_F(p)\bar{a}_G(p)/p$. Selberg's Conjecture A: every $F\ne1$ has a positive integer $n_F$ with $⟨F,F⟩_x=n_F\log\log x+O(1)$. Conjecture B: for primitive $F,G$, $⟨F,F⟩_x=\log\log x+O(1)$, and $⟨F,G⟩_x=O(1)$ if $F\ne G$. For an integer $d$, consider Euler products of the form

$$F(s)=\prod_p\prod_{j=1}^{d}(1-\alpha_{p,j}p^{-s})^{-1},\qquad|\alpha_{p,j}|=1,\qquad\alpha_{p,j}\ne\alpha_{p,j'}\ (j\ne j').$$

**Theorem 9.1 (range of the matrix of prime sums; preprint theorem).** Let $d\ge5$ and $N\ge1$ be integers. A Hermitian matrix $M$ of order $N$ occurs as $(⟨F_j,F_l⟩_x)=M\log\log x+O(1)$ for pairwise distinct primitive $F_1,\ldots,F_N\in S$ of degree $d$ with Euler products as above if and only if $M$ lies in the closed convex hull of $\{ww^{*}:w\in\mathbb{C}^N,\ |w_j|\le d\}$. All $F_j$ may be taken entire with the same functional equation.

**Corollary 9.2.** Taking $w=(1,-1)/\sqrt{2}$ gives two distinct primitive functions with real coefficients and the same functional equation, with diagonal sums $\frac{1}{2}\log\log x+O(1)$ and mixed sum $-\frac{1}{2}\log\log x+O(1)$. This violates Conjecture A and both parts of Conjecture B. The coefficient 1/2 is not an integer, so these functions are not automorphic L-functions.

**Theorem 9.3 (zero density; preprint theorem).** Put $\tau=1/(100d(d-1))$. The functions in Theorem 9.1 may be chosen so that each satisfies, for $1/2\le b<1-1/d-\tau$, $\epsilon>0$ and all sufficiently large $T$, $N_F(b,T)-N_F(1,T)\gg T^{1-d\tau-\epsilon}\log T$, where $N_F(\sigma,T)$ counts zeros with $\mathrm{Re}\,s\ge\sigma$ and $T\le\mathrm{Im}\,s\le2T$. In particular each has infinitely many zeros in $b<\mathrm{Re}\,s<1$, so the Riemann hypothesis fails; the density hypothesis fails at $\sigma=1-2/d$, and the Lindelöf hypothesis fails as well.

**Theorem 9.4 (no zeros on the line; preprint theorem).** Let $d>3$ be real and $\max(1/d,1/(2(d-2)))<b<1/2$. For every sufficiently large real $Q$ there is a primitive entire $F\in S$ of degree $d$ with real completely multiplicative coefficients whose completion has no zeros in $b\le\mathrm{Re}\,s\le1-b$ and is positive on the critical line. For $1/2\le\sigma<1$ the zero-counting exponent is $\lim_{T\to\infty}\log(1+N_F(\sigma,T))/\log T=\min\{1,d(1-\sigma)\}$, also when only simple zeros are counted. This also disproves the degree conjecture.

**Theorem 9.5 (counterexamples satisfying the Riemann hypothesis; preprint theorem).** For every integer $d\ge11$ and every sufficiently large integer $L$ there are two self-dual irreducible admissible representations $\Pi_\pm$ of $\mathrm{GL}_d(𝔸_{\mathbb{Q}})$, everywhere tempered, locally generic and unramified at every finite prime, neither nearly equivalent to an automorphic representation. For every primitive Dirichlet character, the twists of their finite standard L-functions $F_\pm$ are primitive entire functions with all zeros on the critical line, and all three prime sums equal $\log\log x+O(1)$.

**Theorem 9.6 (a counterexample of degree 25; preprint theorem).** There is $F\in S$ of degree 25 with real Dirichlet coefficients and a conjugate pair of zeros $\rho,\bar{\rho}$ with $1/2<\mathrm{Re}\,\rho<1$ and $\mathrm{Im}\,\rho>0$. At every prime $p$ the Euler factor is $1/P_p(p^{-s})$, where $P_p$ is a polynomial of degree 25 with all its roots on the unit circle.

*Sketch of proof.*

1. Necessity in Theorem 9.1. The entries of $w_p=(a_{F_j}(p))_j$ have modulus at most $d$, and after division by $\sum_{p\le x}1/p$ the matrix of prime sums is a convex combination of the $w_pw_p^{*}$. For sufficiency, choose vectors $y_n$ prime by prime so that the accumulated error $E_n$ satisfies $‖E_n‖\ll\sqrt{n}$, and realize them by the theorem constructing primitive functions with prescribed prime coefficients. That theorem uses common signs $\epsilon_p=\pm1$ and small corrections $|c_p|\le p^{-\theta}(\log p)^{-3}$, with $\theta=1/(800d(d-1))$, to satisfy the functional equation while keeping the local conditions, and forces primitivity through a large mean value on the critical line.
2. Theorem 9.4. Interpolate a radial density at the primes in the variable $n^{1/d}$; the Schauder–Tychonoff fixed point theorem gives the prime coefficients and the corrections to the main term simultaneously. The main term excludes zeros from a central strip, and enlarging it at randomly chosen heights produces the needed simple zeros.
3. Theorem 9.6. There are two cases. If $\zeta$ has a zero in $1/2<\mathrm{Re}\,s<1$, then $\zeta(s)^{25}$ is an example, with local factors $(1-X)^{25}$. Otherwise take $N^9$ primes near $N^{16}$, put $a_N(p)=-1$ there, and correct the coefficients at large primes by the radial Fourier method so that the functional equation holds. A truncated Mellin integral gives, for $11/20\le\mathrm{Re}\,s\le23/40$ and $|\mathrm{Im}\,s|\le3$,

$$F_N(s)=\zeta(25s)(1-N^{9-16s})+O(N^{-5/2}).$$

The zeros of $1-N^{9-16s}$ are $s=9/16+2\pi ij/(16\log N)$, $j\in\mathbb{Z}$, and $\zeta(25s)$ does not vanish there. Rouché's theorem gives a simple real zero and a conjugate pair of simple nonreal zeros. The second case needs the short-interval prime estimate $\pi(x+x^{4/5})-\pi(x)\gg x^{4/5}/\log x$, which the paper proves by an integrated Perron formula under the assumption that ζ has no zeros in that strip.

**Why this does not contradict the theorems of this chapter.** The theorems of Sections 2 to 8 concern L-functions of Hecke characters, of representations of Weil groups and of Artin representations. Their proofs use the arithmetic origin of these functions: Frobenius conjugacy classes, differents and ramification groups of local fields, class field theory, and divisibility of integers and algebraic integers in the tensor comparison. Definition 1.15 asks for none of this structure. The functions of Corollary 9.2 and Theorem 9.5 provably do not come from automorphic representations, and in the second case of Theorem 9.6 the coefficients are prescribed by hand. So this section shows that the axioms of an Euler product and a functional equation do not determine the location of zeros; the zero theorems for Hecke and Artin L-functions must use further arithmetic structure. The two kinds of results concern different classes of objects.

**Conditions and verification.** In several steps the paper behind Theorems 9.1 to 9.5 uses the Riemann hypothesis for ζ, GRH for Dirichlet L-functions, and Artin holomorphy with ERH for Dedekind zeta functions, for instance in mean-square estimates for primes in short intervals, in excluding Landau–Siegel zeros, and in the common Artin factor of Theorem 9.5. The paper cites Lean proofs produced by another group of authors with Claude and checked externally. In the line of this book these inputs correspond to Theorems 1.12, 2.1 and 5.4, so Theorems 9.1 to 9.5 should be read as conditional on these results. The paper says that a public repository contains a Lean formalization, without detailing its scope; the authors declare that only some parts have been checked by a human. Theorem 9.6 is unconditional: the two cases together do not require deciding the Riemann hypothesis for ζ. The paper says the Lean 4.28.0 formalization passes the kernel check using only the axioms propext, Classical.choice and Quot.sound; the author declares that no part has been checked by a human, and there has been no independent review.

**Source.** Qiyuan Gu, Jonas Iskander, Hexagon 2612.02573v4, 2026-12-18; Adam Henriksson, Hexagon 2612.03876v1, 2026-12-18; [https://hexagonmath.org/2612.02573v4](https://hexagonmath.org/2612.02573v4), [https://hexagonmath.org/2612.03876v1](https://hexagonmath.org/2612.03876v1).

## Two alternative routes to Artin holomorphy

**Problem.** Without assuming the ERH for Dedekind zeta functions (Theorem 1.12), prove the Artin holomorphy conjecture (Conjecture 1.8), and give alternative proofs of the ERH for Dedekind zeta functions and finite-order Hecke L-functions.

**Definitions needed.** Frobenius correlation sums and the interval inequality are written as $P(f)$ and Theorem 3.1 of Section 3. By Brauer's Theorem 1.7 an Artin L-function is written $L(s,\rho)=\prod_iL_{K_i}(s,\lambda_i)^{n_i}$; since the $n_i$ can be negative, holomorphy means proving $\mathrm{ord}_{s_0}L(s,\rho)\ge0$ at every point.

**Theorem 10.1 (Artin holomorphy; preprint theorem).** Let $E/F$ be a finite Galois extension of number fields and $\rho$ a nontrivial irreducible complex representation of $\mathrm{Gal}(E/F)$. Then $L(s,\rho)$ extends to an entire function.

**Theorem 10.2 (two alternative proofs of the ERH; preprint theorem).** For every number field, the zeros in the open strip of the Dedekind zeta function and of every finite-order Hecke L-function lie on $\mathrm{Re}\,s=1/2$. The paper gives two proofs, neither of which assumes Theorem 1.12.

**Corollary 10.3.** Assume Theorems 10.1 and 10.2. Then every nontrivial irreducible Artin L-function is holomorphic in the open strip and its zeros there lie on $\mathrm{Re}\,s=1/2$.

*Proof.* By Theorem 10.2 the zeros of $\zeta_E$ in the open strip lie on the critical line, and Corollary 1.10 places the zeros and poles of $L(s,\rho)$ in the open strip on the critical line. By Theorem 10.1, $L(s,\rho)$ has no poles. ∎

**Remark 10.4.** The paper also gives a mean square criterion for holomorphy in terms of Dirichlet coefficients, and, for a totally real $A_5$-extension of $\mathbb{Q}$, determines at each of the first 92 conjugate pairs of nontrivial zeros of the product of the two three-dimensional Artin L-functions which factor vanishes. This book does not state the criterion in its exact form.

*Sketch of proof.*

1. The interval inequality. From Theorem 8.4 of [385-4](#/papers/385-4) (the volume comparison for filtered local expansions) the paper derives an interval inequality for Frobenius correlation sums, of the same type as Theorem 3.1 of Section 3.
2. The first route. Gaussian test functions place the nontrivial zeros of Dedekind zeta functions on the critical line, and a nonnegative character test rules out poles of the individual Artin factors on the line.
3. The second route. Positivity of a Laplace transform (Lemma 1.13) gives the critical line, and a residue calculation in two phases rules out poles on it.
4. Both routes isolate the factors of the Brauer decomposition one at a time and show that the order of $L(s,\rho)$ is nonnegative everywhere, so that $L(s,\rho)$ is entire.

**Conditions and verification.** Both routes assume Theorem 8.4 of [385-4](#/papers/385-4), a preprint result without peer review; neither assumes Theorem 1.12. This book has not obtained the TeX source of the paper. The section is based on the record of a reading of the v1 text and the author's note on 16 December 2026 (Theorem 10.1 corresponds to Theorem 1.1 and Table 1 of v1) and on the abstract of v2; the form of the test functions and the constants have not been compared line by line with the source. The author's note says that a Lean formalization is in progress. This book has not verified the proof independently, and the verification pointers of Chapter 20 do not cover it. The paper of Section 3 states that its two-interval argument already appears in this paper.

**Source.** Baiying Liu, Hexagon 2612.02665 (v1, v2), 2026-12-16, [https://hexagonmath.org/2612.02665v1](https://hexagonmath.org/2612.02665v1).

## Summary

The extensions in this chapter fall into three kinds. The first uses the tensor comparison (Sections 2 and 8) or the volume comparison of spectral height theory (Section 3); its conclusions stop at Hecke characters of finite order and do not address poles on the line. The second uses the signed form of the independent orders theorem (Section 5) or the volume comparison through an interval inequality (Section 10) and obtains both the location of zeros and the absence of poles on the line. The third uses moment estimates for cubic theta functions (Section 4); it treats general unitary characters but gives only half-planes. Sections 6 and 7 give an extension and equivalent forms of the spectral height inequality itself, and Section 9 shows that the axioms of the Selberg class do not suffice for these conclusions.

| Theorem | Upstream theorems used | Type of condition | Poles on the line |
|---|---|---|---|
| Proposition 1.9, Corollary 1.10 | Theorems 1.4, 1.7 (classical) | unconditional | not excluded |
| Theorem 1.12 | 384-1 Theorem 1.1 | preprint theorem | not excluded |
| Theorems 2.1, 2.2 | 382-2 Theorem A.1, 382-1, 379-1, methods of 384-1 | conditional on preprint theorems | none for finite order |
| Theorems 3.1, 3.2 | 385-4 Theorem 8.4, Lemma 9.6 | conditional on preprint theorems | none for finite order |
| Theorems 4.1, 4.2, 4.4 | Theorem 1.12, cubic theta moments | extra hypothesis (finite-order ERH) | half-planes only |
| Corollary 4.3 | Theorem 1.12, inequality of type 1.9 | conditional on preprint theorems | not excluded |
| Theorems 5.2, 5.4, Corollary 5.5 | Theorem 1.14 | extra hypothesis (independent orders) | excluded |
| Theorems 6.1, 6.2 | 385-4 Sections 5 to 7 | conditional on preprint theorems | not addressed |
| Theorems 7.2 to 7.4 | classical continuation and functional equations, local rules of 385-4 | equivalences, $A_E$ not asserted | criteria distinguish |
| Theorems 8.2 to 8.4 | classical analysis | unconditional (preprint) | not addressed |
| Theorem 8.5 | 382-2 Theorem A.1, 379-1 | conditional on preprint theorems | not addressed |
| Theorems 9.1 to 9.5 | results corresponding to Theorems 1.12, 2.1, 5.4 | conditional on preprint or external Lean results | not addressed |
| Theorem 9.6 | none | unconditional (preprint, Lean) | not addressed |
| Theorems 10.1, 10.2, Corollary 10.3 | 385-4 Theorem 8.4 (through the interval inequality) | conditional on preprint theorems | excluded |
