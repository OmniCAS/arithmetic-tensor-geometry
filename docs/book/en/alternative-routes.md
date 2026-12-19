# Alternative proofs and conditional routes

Three of the book's four main theorems are the extended Riemann hypothesis (ERH) for Dedekind zeta functions (Theorem 1.1 of [Chapter 20](#/read/dedekind-erh)), the effective $abc$ inequality derived from the effective truncated Vojta inequality (Corollary 3.1 of [Chapter 19](#/read/vojta-abc)), and Beal's theorem (Theorem 1.2 of [Chapter 21](#/read/beal-theorem)). This chapter asks which alternative proofs, reformulations and conditional derivations of these three theorems exist besides the original proofs, and whether the premises of each route are stronger or weaker than those of the original proof. Section 1 gives the definitions used throughout and two elementary lemmas. Sections 2 to 6 concern the ERH side: two alternative proofs of the ERH, Landau–Siegel zeros of quadratic Hecke characters, two proposed proofs for the Riemann zeta function, and what tensor functionals can distinguish in a sieve. Sections 7 to 10 concern routes that derive Beal's theorem from a numerical $abc$ inequality or from other height estimates, Section 11 a reformulation equivalent to effective $abc$, and Sections 12 and 13 the Brocard–Ramanujan problem and perfect powers near factorials. Section 14 collects everything in a table. The chapter relies on the explicit formula and the prime excess of [Chapter 20](#/read/dedekind-erh) (Lemma 4.9, Theorem 4.17), on the definitions of [Hecke and Artin L-functions](#/read/l-functions), and on the spectral points of [Chapter 2](#/read/asymptotic-spectrum), the prices of [Chapter 8](#/read/placements-prices) and the simultaneous adelic comparison of [Chapter 14](#/read/adelic-comparison-theorem). Logarithms are natural unless stated otherwise.

> **Notation and sources.** Every section of this chapter treats preprints posted on Hexagon in December 2026; none has been peer reviewed. The statements were checked against the TeX sources on 19 December 2026. The proofs have not been independently verified and the computations in the sources have not been rerun.

## Preliminaries

This section fixes notation. The radical $\mathrm{rad}(n)$ is the product of the distinct prime factors of $n$; see Definition 3.1 of [Chapter 5](#/read/heights).

**Definition 1.1 (prime counts and the tower function).** For a positive integer $n$, $\omega(n)$ is the number of distinct prime factors of $n$, $P_1(n)$ is the product of the primes occurring in $n$ exactly once (the empty product is 1), $\Omega(n)$ is the number of prime factors counted with multiplicity, and $\lambda(n)=(-1)^{\Omega(n)}$ is the Liouville function. If $P_1(n)=1$, that is, every prime factor occurs at least twice, $n$ is called powerful. The tower function is $T_0(t)=t$, $T_{j+1}(t)=2^{T_j(t)}$.

**Definition 1.2 (Baker's explicit $abc$ inequality).** Let $a,b,c$ be pairwise coprime positive integers with $a+b=c$, $R=\mathrm{rad}(abc)>2$ and $k=\omega(R)$. Baker's explicit inequality is the assertion

$$c<\frac{6}{5}R\frac{(\log R)^k}{k!}.$$

"Baker's inequality holds" means that it holds for all such triples.

**Definition 1.3 (numerical $abc$ inequality).** For real $K>0$ and $\kappa\ge1$, let $\mathrm{NR}(K,\kappa)$ denote the assertion that every pair of coprime positive integers with $a+b=c$ satisfies $c\le K\,\mathrm{rad}(abc)^{\kappa}$.

**Remark 1.4.** Definitions 1.2 and 1.3 are assertions about all $abc$ triples with specific constants, and neither has been proved. The effective $abc$ of Corollary 3.1 of [Chapter 19](#/read/vojta-abc) only asserts that a computable constant exists, without a numerical value, so it does not yield any of these specific constants. Conversely, for fixed $\kappa>1$, $\mathrm{NR}(K,\kappa)$ does not imply the $abc$ inequality, which requires exponents arbitrarily close to 1.

**Theorem 1.5 (Mihăilescu).** The only two consecutive perfect powers (positive integer powers with exponent at least 2) are 8 and 9.

**Lemma 1.6 (normalizing a Beal counterexample).** Let positive integers $x,y,z$ satisfy $x^i+y^j=z^k$ with $i,j,k\ge3$, and suppose the three bases have no common prime factor. Then the three bases are pairwise coprime and all at least 2. Replacing each exponent by 4 or by one of its odd prime factors, and the base by the corresponding power, gives an equation with the same properties.

*Proof.* If a prime $p$ divides two bases, the equation shows that it divides a power of the third term and hence the third base, contrary to assumption. If $z=1$, the left side is at least 2, which is impossible. If exactly one of $x,y$ equals 1, the other two terms are consecutive perfect powers, so by Theorem 1.5 they are 8 and 9, and 9 is not a power with exponent at least 3. If $x=y=1$ the sum is 2, which is not a power with exponent at least 3. If an exponent has an odd prime factor $r$, write $x^i=(x^{i/r})^r$; otherwise the exponent is a power of 2 that is at least 4 and so divisible by 4. Taking powers of the bases does not change their sets of prime factors, so pairwise coprimality is preserved. ∎

**Lemma 1.7 (radical and largest term).** In the equation normalized by Lemma 1.6, write the three terms as $a+b=c$, order the normalized exponents as $i\le j\le k$, put $S=1/i+1/j+1/k$ and $M=c$. Then $\mathrm{rad}(abc)\le M^{S}$ and $M\ge2^{k}$. Hence if $\mathrm{NR}(K,\kappa)$ holds and $\kappa S<1$, then $M^{1-\kappa S}\le K$.

*Proof.* Each term is a base raised to its normalized exponent and is at most $M$, so each base is at most $M$ to the reciprocal of its exponent. The radical is at most the product of the three bases, hence $\mathrm{rad}(abc)\le M^S$. Each base is at least 2, so the term with exponent $k$ is at least $2^k$. Substituting $\mathrm{rad}(abc)\le M^S$ into $M\le K\,\mathrm{rad}(abc)^{\kappa}$ gives the last inequality. ∎

The numerical routes of Sections 7 to 10 all start from Lemma 1.7: once $1-\kappa S$ has a positive lower bound, both $M$ and $k$ have explicit upper bounds, leaving finitely many signatures and finitely many bases, which are handled by published classifications of signatures and by exhaustive search.

**Definition 1.8 (Landau–Siegel zero).** Let $L/K$ be a quadratic extension of number fields, $\chi_{L/K}$ the associated quadratic Hecke character and $\Delta_L$ the discriminant of $L$. If $L(s,\chi_{L/K})$ has a real zero $\beta<1$ with $1-\beta$ much smaller than $1/\log|\Delta_L|$, $\beta$ is called a Landau–Siegel zero. For Hecke characters see Definitions 1.1 and 1.2 of [Hecke and Artin L-functions](#/read/l-functions).

**Remark 1.9.** If the ERH for finite-order Hecke characters holds (Section 2 of [Hecke and Artin L-functions](#/read/l-functions)), then $L(s,\chi_{L/K})$ has no real zero in $1/2<s<1$, hence no Landau–Siegel zero. The conclusion of Section 4 is weaker, but uses only classical facts.

## The covolume comparison and the ERH for Dedekind zeta functions

**Problem.** Give another proof of the ERH for Dedekind zeta functions without using the two comparison bounds of [384-1](#/papers/384-1) (Theorems 5.5 and 5.6) or its conclusion.

**Theorem 2.1 (ERH for Dedekind zeta functions) (preprint theorem).** Assume Theorem A.1 of [382-2](#/papers/382-2), Sections 3 and 4 of [382-1](#/papers/382-1) and the results of [379-1](#/papers/379-1). Then for every number field $B$, if $0<\mathrm{Re}\,\rho<1$ and $\zeta_B(\rho)=0$, then $\mathrm{Re}\,\rho=1/2$.

**Corollary 2.2 (finite-order Hecke characters and Dirichlet characters) (preprint corollary).** Under the premises of Theorem 2.1, for every finite-order Hecke character $\chi$ of a number field $B$, the zeros of $L(s,\chi)$ in the open strip lie on the critical line. Taking $B=\mathbb{Q}$, the zeros in the open strip of all Dirichlet $L$-functions, primitive or not, lie on the critical line.

*Sketch of proof.*

1. Corollary 2.2 follows from Theorem 2.1: take a finite abelian extension $F/B$ through whose Galois group $\chi$ factors; $\zeta_F$ is the product of the $L(s,\psi)$, and each factor is holomorphic in the open strip. An imprimitive Dirichlet character differs from the primitive character inducing it by finitely many Euler factors, which do not vanish in the open strip.
2. Let $K$ be the normal closure of $B$, $G=\mathrm{Gal}(K/\mathbb{Q})$ and $H=\mathrm{Gal}(K/B)$. The number of degree-one primes of $B$ above an unramified prime $p$ equals the trace of the induced representation at $\mathrm{Frob}_p$, which is a sum weighted by conjugacy classes (Definition 2.11 of [Chapter 6](#/read/zeta-l)). It therefore suffices to estimate one conjugacy class at a time.
3. Fix $\theta\in G$. Imposing congruence conditions at the places above an auxiliary prime $q$ gives a sublattice $\Lambda_s$ of rank $R=q^{3m}$ in $L_0=\mathcal{O}^R$. The source's theorem on the normalized covolume states that the normalized logarithmic index $\frac{1}{dR}\log[L_0:\Lambda_s]$ equals $mS_s(\theta)+O(X^{-1/2})$, where $S_s(\theta)$ is the prime sum weighted by conjugacy class in the sense of [384-1](#/papers/384-1) and $d=[K:\mathbb{Q}]$. This step counts residue classes.
4. Upper bound: the source's simultaneous selection theorem selects one homogeneous component at all prescribed finite places, and its local orders define an ideal. Applying [Theorem A.1 of 382-2](#/papers/382-2) (adelic comparison) and the estimate at infinity gives $\min_i S_{s_i}(\theta)\le b/d+O(\log X/M)$, where $b=\log q$ and $M$ is the larger of two multiplicities.
5. Turn this upper bound into a two-sided estimate for the smoothed discrepancy outside an exceptional set of small measure, then use Mellin continuation to exclude zeros off the critical line.

**Conditions and verification.** The source takes as premises Theorem A.1 of [382-2](#/papers/382-2), Sections 3 and 4 of [382-1](#/papers/382-1) (including the Gaussian cut formula of its Appendix A) and [379-1](#/papers/379-1), and adapts the local polynomial calculations, the three families of prime intervals and the permutation of tensor factors of [384-1](#/papers/384-1); it states that it uses neither Theorems 5.5 and 5.6 of 384-1 nor its conclusion. Theorem 2.1 should therefore be read as conditional on the comparison theorems of these preprints. The source says the covolume idea comes from another Lean proof of RH and Dirichlet GRH, and that its own Lean formalization is in progress; the human-understanding declaration on Hexagon is "some". This book has not independently checked the proof.

**Source.** Baiying Liu, Hexagon 2612.01899v3, 2026-12-14, [https://hexagonmath.org/2612.01899v3](https://hexagonmath.org/2612.01899v3).

## The Super Zeta coordinate and the prime cylinder

**Problem.** Write the Riemann zeta function as the difference between a spectral sum defined by a cosine equation and a reference grid, build an entire model for every number field, and deduce the ERH for Dedekind zeta functions.

**Definitions needed.** Let $D(v)=\mathrm{cos}^2\sqrt{v}-v$. The zeros of $D$ come from the multiplier-one fixed pairs of the reciprocal exponential map $(P,Q)\mapsto(e^{LQ},e^{-LP})$, whose parameters satisfy $u=\pm\mathrm{cos}\, u$. The spectral sum defined by the squares of these roots is written $\mathrm{SZ}(s;1)$ and called Super Zeta in the source; the entire correction with the double cosine grid as reference is written $J(s;1)$.

**Theorem 3.1 (ERH for all number fields) (preprint theorem).** Assume the price comparison and digit construction of the OpenAI mathematics library used by the paper (the arithmetic upper bound and geometric lower bound of [384-1](#/papers/384-1)). Then for every number field $K$ there is an entire function $f_K$ with $f_K(w)=(w-1)\zeta_K(w)$ for $\mathrm{Re}\,w>1$, such that $f_K(w)=0$ and $\mathrm{Re}\,w>0$ imply $\mathrm{Re}\,w=1/2$.

**Theorem 3.2 (Super Zeta identity) (preprint theorem).** Put $A(s)=2\pi^{-2s}(2^{2s}-1)$. Then

$$\mathrm{SZ}(s;1)-J(s;1)=A(s)\zeta(2s).$$

so the critical line in the spectral coordinate is $\mathrm{Re}\,s=1/4$.

*Sketch of proof.*

1. The multiplier-one condition gives $\mathrm{cos}^2u-u^2=0$, and the square roots give the zeros of $D$. The difference of two reference grids gives Theorem 3.2; the source also gives a convergent product for the real Dottie root and quantitative recovery of roots from spectral moments.
2. For a number field $K$ put $H_K(s)=A(s)^{d_K}f_K(2s)$. The source determines $H_K$ from convergent ideal counts and spectral samples and proves that one field-independent sequence of finite polynomials reconstructs it locally uniformly.
3. Suppose there is a zero off the critical line. Relative meromorphic orders and an analytic selector give a prime excess in some Frobenius direction, corresponding to the excess of Lemma 4.9 of [Chapter 20](#/read/dedekind-erh).
4. Control theorem: starting from a matrix obstruction, the source calls the price comparison and the digit construction of the OpenAI Lean library (the formalized parts of the arithmetic upper bound and geometric lower bound of [384-1](#/papers/384-1)) and proves that, for a fixed prime $q$, no direction has an excess on unboundedly many powers.
5. On the same power and the same scale the excess contradicts the control. The argument first treats $\mathbb{Q}$, then lifts along relative layers to a degree-eight base field and a degree-24 field, and finally descends to all number fields.

**Conditions and verification.** The source states that a public repository contains a Lean 4.35.0 proof whose final theorem `FieldTarget.FiniteGrid.supplied_erh` has the statement of Theorem 3.1 as its type, and that an empty-environment replay uses only the three axioms propext, Classical.choice and Quot.sound. The source states explicitly that the price comparison, interpolation estimates, analytic continuation, compression and digit constructions depend on its pinned version of the OpenAI mathematical library, so Theorem 3.1 is conditional on those preprint constructions. The written manuscript gives only a structural overview of the price and digit constructions; the details are in the repository sources. Hexagon records no formalization entry, and the human-understanding declaration is "all". This book has not replayed the formalization.

**Source.** Nicholas Scott, Hexagon 2612.02047v1, 2026-12-14, [https://hexagonmath.org/2612.02047v1](https://hexagonmath.org/2612.02047v1).

## Landau–Siegel zeros for relative quadratic extensions

**Problem.** For a quadratic extension $L/K$ of number fields, exclude Landau–Siegel zeros of $L(s,\chi_{L/K})$ without any proof of the ERH, using only classical facts about zeros of Dedekind zeta functions, with constants uniform in the base field $K$.

**Theorem 4.1 (mass of inert primes) (preprint theorem).** Let $L/K$ be a quadratic extension of number fields, $n=[K:\mathbb{Q}]$, $\chi=\chi_{L/K}$. Let integers $C\ge2$ and $X$ satisfy $X\ge|\Delta_L|^{1/2}$ and $X\ge(16nC)^{2n}$. Then

$$\sum_{N𝔭\le X,\ \chi(𝔭)=-1}\frac{\log N𝔭}{N𝔭}\le\left(\frac{1}{2}+O\left(\frac{1}{C}\right)\right)\log X+\frac{1}{4}\log|\Delta_L|+O(n\log(nC)),$$

where $𝔭$ runs over the prime ideals of $K$, $N𝔭$ is its norm to $\mathbb{Q}$, and the implied constants are absolute.

**Theorem 4.2 (exclusion of Landau–Siegel zeros) (preprint theorem).** There is an absolute integer constant $C_0\ge16$ such that for every quadratic extension $L/K$ ($n=[K:\mathbb{Q}]$) and every integer $C\ge C_0$ with $C\log|\Delta_L|\ge C_0n\log(nC)$, the function $L(s,\chi_{L/K})$ has no real zero in $[1-1/(10C\log|\Delta_L|),1)$.

**Corollary 4.3 (uniform zero-free region) (preprint corollary).** There are absolute constants $c>0$ and $A_0\ge1$ such that for every quadratic extension $L/K$: (1) $L(s,\chi_{L/K})$ has no real zero in $[1-c/(n\log|\Delta_L|),1)$; (2) if $\log|\Delta_L|\ge A_0n\log(2n)$, it has no real zero in $[1-c/\log|\Delta_L|,1)$.

**Corollary 4.4 (quadratic towers) (preprint corollary).** For every tower of quadratic extensions $\mathbb{Q}=K_0\subset K_1\subset\cdots\subset K_m$ with $m\ge1$, $\zeta_{K_m}$ has no real zero in $[1-2c/([K_m:\mathbb{Q}]\log|\Delta_{K_m}|),1)$, where $c$ is the constant of Corollary 4.3.

*Sketch of proof.*

1. Take linearly independent elements of $\mathcal{O}_L$ attaining the successive minima $\lambda_1\le\cdots\le\lambda_{2n}$; by Minkowski's second theorem $\lambda_1\cdots\lambda_{2n}\le|\Delta_L|^{1/2}$. Take evaluation points in a box whose side lengths are inversely proportional to the $\lambda_k$.
2. A Schwarz–Zippel type lemma for such boxes shows that the jet evaluation map is injective, which produces the determinant of a nonzero integral matrix.
3. For an inert prime ideal $𝔭$ put $\psi_𝔭(z,z')=z^{N𝔭}-z'$. At the points $(\alpha,\sigma(\alpha))$ all derivatives of $\psi_𝔭^hQ$ lie in $(𝔭\mathcal{O}_L)^h$. This gives a non-archimedean divisibility lower bound for the determinant.
4. Comparing a Hadamard type archimedean upper bound with the divisibility lower bound, the degree $2n$ cancels exactly against the scaling of the box, so the leading constant $1/2$ is kept and the cost is only $\frac{1}{4}\log|\Delta_L|$. This gives Theorem 4.1.
5. Combine with the smoothed explicit formula for $\zeta_K$. Since $\zeta_L=\zeta_K\cdot L(s,\chi_{L/K})$ has at most one real zero near 1 (Stark's classical lemma), a real zero of $\zeta_K$ cannot compete, which gives Theorem 4.2.

**Conditions and verification.** The source is unconditional: it uses no proof of the ERH, only classical facts about zeros of Dedekind zeta functions. The method adapts the auxiliary-polynomial and determinant argument of October 2026 on Landau–Siegel zeros of Dirichlet $L$-functions. By Remark 1.9, the ERH for finite-order Hecke characters implies a stronger conclusion than Theorem 4.2; Theorem 4.2 has weaker premises and a weaker conclusion. The source has no Lean formalization; the author declares having checked every argument by hand.

**Source.** Ramdin Mawia, Hexagon 2612.02310v1, 2026-12-15, [https://hexagonmath.org/2612.02310v1](https://hexagonmath.org/2612.02310v1).

## The eñe product in the big Witt ring and the Riemann zeta function

**Problem.** Keep the structure of Section 4 of [Chapter 20](#/read/dedekind-erh) (prime excess, upper and lower bounds on the same family of tensors), simplify both bounds with the multiplication of the big Witt ring, and reprove the needed tensor results within the paper, giving a self-contained proof of the Riemann hypothesis. The second manuscript interprets the prime weights as degrees of modifications on an arithmetic surface and states the conclusion as Weil positivity.

**Definitions needed.** The big Witt ring is $W(R)=1+ZR[[Z]]$; its multiplication is called the eñe product, and ghost coordinates turn it into componentwise multiplication. For $f\in C_c^\infty(\mathbb{R})$ put $F(w)=∫f(x)e^{wx}dx$, $\tilde{f}(t)=∫f(x)e^{-itx}dx$ and $\psi=\Gamma'/\Gamma$. The Weil form is

$$W(f)=2\mathrm{Re}(F(1/2)\,\mathrm{conj}(F(-1/2)))+∫(\mathrm{Re}\,\psi(1/4+it/2)-\log\pi)\frac{|\tilde{f}(t)|^2dt}{2\pi}-2\mathrm{Re}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt{n}}∫f(x+\log n)\,\mathrm{conj}(f(x))dx.$$

**Theorem 5.1 (Riemann hypothesis) (preprint theorem).** Every zero $\rho$ of $\zeta$ with $0<\mathrm{Re}\,\rho<1$ satisfies $\mathrm{Re}\,\rho=1/2$.

**Theorem 5.2 (finite-prime comparison) (preprint theorem).** There is a geometric evaluation $ℋ$ on rational arrays in the Euclidean plane with the following property. For every finite set of primes $\mathcal{P}$, every nonzero integer array $T$ at arbitrary positions and every $\lambda>0$, there are local evaluations $ℒ_p$ ($p\in\mathcal{P}$) with parameter $\lambda$ such that every nonzero rational array $Y$ satisfies $ℒ_p(Y)\le ℋ(Y)+\lambda\log‖Y‖_p$, and $\sum_{p\in\mathcal{P}}(ℋ(T)-ℒ_p(T))\le\lambda\log‖T‖_E$. $ℋ$ is fixed before $T$, $\mathcal{P}$ and $\lambda$ are chosen.

**Theorem 5.3 (Weil positivity) (preprint theorem).** For every nonzero $f\in C_c^\infty(\mathbb{R})$, $W(f)>0$. Hence the zeros of $\zeta$ in the open strip all have real part $1/2$.

**Proposition 5.4 (Laplacian determinants of cycles).** Let $n>1$ and let $\Delta_n$ be the Laplacian of the cycle graph on $n$ vertices. Write $\det'$ for the determinant with the constant eigenvector removed, and $\det(\Delta_n|_{\mathrm{prim}})$ for the determinant restricted to characters of exact order $n$. Then $\frac{1}{2}\log\det'\Delta_n=\log n$ and $\frac{1}{2}\log\det(\Delta_n|_{\mathrm{prim}})=\Lambda(n)$.

*Proof.* The eigenvalue of $\Delta_n$ on the character $j\mapsto\zeta^j$ ($\zeta^n=1$) is $|1-\zeta|^2$. Taking the product over $\zeta\ne1$, $\prod_{\zeta\ne1}(1-\zeta)=n$ (the value of $(X^n-1)/(X-1)$ at $X=1$), so $\det'\Delta_n=n^2$. The product over primitive $n$-th roots of unity is $Φ_n(1)^2$, where $Φ_n$ is the cyclotomic polynomial. From $\prod_{d\mid n,d>1}Φ_d(1)=n$ and Möbius inversion, $\log Φ_n(1)=\Lambda(n)$. ∎

Proposition 5.4 is the numerical part of a theorem of the second manuscript (cycles and Laplacian determinants); the source also identifies the critical group of $\Delta_n$ with the primitive part of the modification of the ideal of the identity under the $n$-th power map, which this book has not checked.

*Sketch of proof (Theorem 5.1).*

1. If RH fails, take $0<\delta<10^{-3}$, $\xi=\delta/1000$, an auxiliary prime $q$ and $m=q^{\lfloor(1/2-\delta)\log X/\log q\rfloor}$. A lemma of the source (corresponding to Lemma 3.3 of [384-1](#/papers/384-1), that is, Lemma 4.9 of [Chapter 20](#/read/dedekind-erh)) gives a prime excess on common bands of intervals.
2. Upper bound: Theorem 5.2, together with a local functional fixed at $q$ and its reduction, gives the upper bound $\limsup e(T)\le0$ for the increment $e(T)$. At each test prime $p$ the two correction ghost coordinates of the Artin–Hasse idempotent give the weight $(\log p)/p$, which the source proves is the optimal slope in the rational correction model; in the rational case of [384-1](#/papers/384-1) the weight is $(p-1)(\log p)/p^2$.
3. Lower bound: at the digit prime $q$, the coefficients of one idempotent retain carries and allow interpolation in a single variable. The same family of tensors satisfies $e(T)\ge\frac{\Delta\log q}{100}A-O_q(1)$, where $A=\lfloor\sqrt{\log m}\rfloor$ and $\Delta=\frac{1}{2}(3/\sqrt{10}-2/\sqrt{5})>0$. The precision needed is $O(m(\log m)^4)$ digits, compared with $\lfloor m^{1+2\xi}\rfloor$ digits in [384-1](#/papers/384-1).
4. The two bounds contradict each other as $X\to \infty$.

*Sketch of proof (Theorem 5.3).* For $n>1$ the $n$-th power map modifies the ideal of the identity with multiplier $(U^n-1)/(U-1)$, and the primitive part meets the identity in degree $\Lambda(n)$; the same modification gives the cycle graph of Proposition 5.4. Subdividing the cycles gives a self-dual heat kernel, whose transform yields a positive test detecting a single zero with its multiplicity. A zero off the critical line would force a common excess in a family of sums of $(\log p)/p$, which is excluded by the same tensor comparison as in Theorem 5.1. Finally the Weil form is written as a sum of squares, giving $W(f)>0$.

**Conditions and verification.** Both manuscripts claim to be self-contained: their appendices reprove the existence of a modular Euclidean plane (corresponding to [379-1](#/papers/379-1)), the height bound and the local evaluations for rational arrays, so Theorem 5.2 is not conditional on the OpenAI preprints; the overall argument still follows the structure of [384-1](#/papers/384-1). Theorem 5.2 is weaker than Theorem 3.1 of [Chapter 14](#/read/adelic-comparison-theorem): the set of primes is finite, the local evaluations may depend on $T$, and one draw is not required to serve all tensors. The second manuscript states that it assumes no results of the two earlier papers of its series. Neither manuscript has a Lean formalization; the authorship mode on Hexagon is "no human author claimed", and the human-understanding declarations are "some" and "none" respectively. This book has not checked either proof.

**Source.** Antoine-Auguste Le Blanc, Hexagon 2612.02867v1, 2026-12-16, [https://hexagonmath.org/2612.02867v1](https://hexagonmath.org/2612.02867v1); Antoine-Auguste Le Blanc, Hexagon 2612.03712v1, 2026-12-18, [https://hexagonmath.org/2612.03712v1](https://hexagonmath.org/2612.03712v1).

## Three-point counting tensors for quadratic polynomial values and sieve parity

**Problem.** The proof of the ERH uses tensor functionals to read more information than termwise divisibility (Section 3 of [Chapter 20](#/read/dedekind-erh)). The work of this section tests this in the sieve for $n^2+1$: which sets that sieve tables cannot separate are separated by counting tensors of three-point joint divisibility, and where the parity of $\Omega(n^2+1)$ remains invisible.

**Definitions needed.** Let $F(n)=n^2+1$. For a finite set of integers $E$ and a sieve level $D$, the function $S_E(d)=#\{n\in E:d\mid F(n)\}$ ($1\le d\le D$) is the truncated divisibility table. Take three disjoint blocks of $m$ probing primes $p_{ji}$, and let $L_j(n)=i$ if $p_{ji}\mid F(n)$ (at most one per block) and $0$ otherwise. The counting tensor is $T_E=\sum_{n\in E}e_{L_1(n)}\otimes e_{L_2(n)}\otimes e_{L_3(n)}\in(\mathbb{C}^{m+1})^{\otimes3}$. The model pair is

$$T_A=\sum_{i=1}^{m}(e_{iii}+e_{i00}+e_{0i0}+e_{00i}),\qquad T_B=m\,e_{000}+\sum_{i=1}^{m}(e_{ii0}+e_{i0i}+e_{0ii}),$$

where $e_{abc}=e_a\otimes e_b\otimes e_c$. The three sites are placed at the vertices of a unit equilateral triangle, and prices are measured in bits as in Definition 2.1 of [Chapter 8](#/read/placements-prices).

**Proposition 6.1 (equal pairwise marginals).** For every $m\ge1$, the three pairwise marginal distributions of $T_A$ and $T_B$ coincide; over a field of any characteristic, all three matrix flattenings of both have rank $m+1$.

*Proof (marginals).* Deleting any coordinate, the four terms of group $i$ of $T_A$ and the four terms of group $i$ of $T_B$ (assigning one term of $m\,e_{000}$ to each group) both become $(0,0),(i,0),(0,i),(i,i)$, each once. ∎

**Theorem 6.2 (spectral separation) (preprint theorem).** Assume [Theorem 1.1 of 382-1](#/papers/382-1) and the results of [379-1](#/papers/379-1), and let $H$ be a compatible planar spectral functional on the unit equilateral triangle, measured in bits. Then

$$\frac{3}{2}\log_2m\le H(T_A)\le\frac{3}{2}\log_2(m+3),\qquad H(T_B)\le U_m=\frac{3}{2}\log_2\left((m+1)^{2/3}+2m^{2/3}\right).$$

For $m\ge28$ the gap $g_m=\frac{3}{2}\log_2m-U_m$ is positive, and $g_m=\frac{1}{2}\log_2m-\frac{3}{2}\log_23-O(m^{-1/3})$.

The lower bound can be checked directly: $T_A$ has $D_S(m)=\sum_ie_{iii}$ as a restriction, and by Theorem 1.1 of [Chapter 9](#/read/euclidean-price-theorem), $H(D_S(m))=W(S)\log_2m$, where the half-perimeter of the unit equilateral triangle is $W(S)=3/2$.

**Theorem 6.3 (a finite construction at $D=2\times10^9$) (preprint theorem).** Take $D=2\,000\,000\,000$ and $m=64$. There are 192 distinct probing primes $p_{ji}\in[257,14197]$ and two disjoint sets $A,B$ of 256 even integers each in $(D,2D]$ such that: $S_A(d)=S_B(d)$ for $1\le d\le D$; every $F(n)$ is squarefree; exactly 64 elements $n$ of $B$ make $F(n)$ prime and none of $A$ do; $\lambda(F(n))$ is $+1$ on all of $A$ and $-1$ on all of $B$; the counting tensors are the model pair for $m=64$, with $H(T_A)\ge9$ and $H(T_B)<8.384926$.

**Theorem 6.4 (arbitrarily large sieve levels) (preprint theorem).** Fix $m\ge28$. For every sufficiently large $D$ and any $3m$ distinct primes congruent to 1 modulo 4 in $(D^{1/3},2D^{1/3}]$, every hitting pattern of the model pair is realized by infinitely many even $n$ such that the prime factors of $F(n)$ not exceeding $D$ are exactly the hitting set, and $F(n)=r\cdot(\prod p)\cdot y^2$ with $r>D$ prime and $y$ odd. This gives sets $A,B$ with equal divisibility tables, equal pairwise marginals, spectral values differing by $g_m$ bits, and opposite Liouville signs. Quantitatively, for $0<\eta<1$ there is $c=c(\eta,m)>0$ such that with $D=\lfloor c\log\log X\rfloor$ one can take $A,B\subset(\sqrt{X},X]$ with $|A|=|B|\gg(\log X)^{2-\eta}$.

**Theorem 6.5 (simultaneous separation at all places of $\mathbb{Q}(i)$) (preprint theorem).** In addition to the premises of Theorem 6.2, assume [Theorem A.1 of 382-2](#/papers/382-2). For every $\tau>0$ and every place $v$ of $\mathbb{Q}(i)$, let $P_{v,\tau}$ be any local functional (in bits) in the support of the distribution given at $v$ by that theorem. Then $P_{v,\tau}(T_A)-P_{v,\tau}(T_B)\ge g_m$ at finite places and $P_{\infty,\tau}(T_A)-P_{\infty,\tau}(T_B)\ge g_m-\frac{\tau}{2}\log_2(m+3)$ at the infinite place.

**Theorem 6.6 (parity blindness) (preprint theorem).** Let $M\ge1$ be odd, $a^2\equiv-1\pmod{M}$, $D\ge2$ and $\varepsilon\in\{+1,-1\}$. There are infinitely many even $n\equiv a\pmod{M}$ such that the prime factors of $F(n)$ not exceeding $D$ are exactly the prime factors of $M$, $\lambda(F(n))=\varepsilon$, and $p^h\mid F(n)$ for $p\mid M$, $p^h\le D$. In particular there are sets $E^+,E^-$ with equal divisibility tables, equal three-point counting tensors and opposite Liouville signs.

*Sketch of proof.* Theorem 6.2 estimates the two tensors separately with restriction monotonicity, the direct-sum formula and multiplicativity under tensor products (Definition 2.1 of [Chapter 2](#/read/asymptotic-spectrum)). Theorems 6.4 and 6.6 choose sets of primes by $\mathbb{F}_2$-linear algebra on Legendre symbols, then take odd powers of the fundamental solution of the negative Pell equation $x^2-\Delta y^2=-1$ to get $n=x_k$ with $n^2+1=\Delta y_k^2$, so that $\lambda(F(n))$ is determined by the number of prime factors of $\Delta$; the quantitative version uses explicit bounds for prime ideals in ray classes of $\mathbb{Q}(i)$ and Hua's regulator bound. Theorem 6.3 is a finite computation with Lucas–Pratt primality certificates. Theorem 6.5 transfers the argument of Theorem 6.2 to the local functionals of [382-2](#/papers/382-2).

**Conditions and verification.** Theorems 6.2 and 6.5 take as premises [Theorem 1.1 of 382-1](#/papers/382-1), [Theorem A.1 of 382-2](#/papers/382-2) and [379-1](#/papers/379-1); the source does not reprove these manuscripts. Theorems 6.4 and 6.6 are proved unconditionally in the source; the complete enumeration for Theorem 6.3 is in the accompanying verification material. This section gives no asymptotics or infinitude for primes of the form $n^2+1$: Theorem 6.6 shows that even with three-point counting tensors added, these data alone cannot separate the parity of $\Omega(F(n))$. The source has no Lean formalization; the human-understanding declaration is "some".

**Source.** Longteng Wang, Hexagon 2612.02382v1, 2026-12-15, [https://hexagonmath.org/2612.02382v1](https://hexagonmath.org/2612.02382v1).

## Baker's explicit abc and the Beal equation

**Problem.** Assuming Baker's explicit inequality (Definition 1.2), derive Beal's theorem without the spectral height inequalities of this book.

**Theorem 7.1 (Beal from Baker's inequality) (preprint theorem).** Suppose Baker's inequality holds for all triples with $c>2$. Then $a^x+b^y=c^z$ ($x,y,z\ge3$) has no primitive solution in positive integers.

**Theorem 7.2 (Beal counterexamples violate Baker's inequality) (preprint theorem).** Let positive integers $A,B,C$ and integers $x,y,z\ge3$ satisfy $A^x+B^y=C^z$ and $\gcd(A,B,C)=1$. Put $R=\mathrm{rad}(ABC)$ and $k=\omega(R)$. Then $C^z\ge\frac{6}{5}R(\log R)^k/k!$.

**Corollary 7.3 (preprint corollary).** If Baker's inequality holds for all coprime positive integer sums with radical greater than 2, then Beal's theorem holds.

*Proof (Corollary 7.3 from Theorem 7.2).* In a primitive equation the three bases are pairwise coprime. If $R\le2$, at most one base exceeds 1, and $C^z=A^x+B^y\ge2$ forces this base to be $C$; then $A=B=1$ and $C^z=2$, contradicting $z\ge3$. So $R>2$, and Baker's inequality contradicts Theorem 7.2. ∎

*Sketch of proof (Theorem 7.1).*

1. Normalize by Lemma 1.6. Under Baker's inequality, a classical reduction leaves the cubic–quartic and cubic–quintic families of signatures; explicit height certificates exclude $(3,4,p)$ ($p\ge17$) and $(3,5,p)$ ($p\ge13$).
2. Four signatures remain: $(3,4,11)$ uses a classification of $u^2+v^3=w^{11}$ that does not depend on GRH, with $u$ a square; $(3,4,13)$ uses the square specialization of the same descent, with a local-image argument bypassing the GRH-dependent class-number step; $(3,5,7)$ uses an existing signed classification; $(3,5,11)$ is treated separately.
3. For $(3,5,11)$, Baker's bound gives $\max(|X|^5,|Y|^3,Z^{11})<10^{85}$. Frey curves and level lowering reduce the problem to congruence conditions on the two reference surfaces $t=-X^5/Y^3=-1/8,9/8$, followed by a Chinese-remainder search over $|X|<10^{17}$, $2\le Z\le55\,000\,000$. The two families have 14,437 and 24 eligible values of $Z$ and 16,087,117 and 5 signed lifts, with zero survivors in both; a Python and a C++ implementation agree.

*Sketch of proof (Theorem 7.2).* The source's reduction proposition shows that under Baker's bound the original exponents can only be $\{3,5,7\}$, $\{3,4,11\}$ or $\{3,5,11\}$; it uses that Baker's bound together with $H\ge2^{120}$ gives $H^3<R^5$, while $H\le2^{120}$ is excluded by a census. For $(3,5,11)$, bounds on the prime support and multiplicities force a divisor in the search ranges whose modulus exceeds the range of the opposite base, allowing exact reconstruction; $(3,4,11)$ uses modularity, signed searches and a 5-isogeny descent; $(3,5,7)$ classifies the degree-seven fields and excludes them with Fano quotients and fifth-power characters.

**Conditions and verification.** Theorem 7.1 and Corollary 7.3 take Baker's inequality as an additional hypothesis; it has not been proved and does not follow from Corollary 3.1 of [Chapter 19](#/read/vojta-abc) (Remark 1.4). Neither uses GRH or the 2026 tensor preprints, but both cite classifications of generalized Fermat equations posted in 2026 on Zenodo and arXiv (signatures $(2,3,11)$, $(3,5,7)$ and others), which have not been peer reviewed either. The source of Theorem 7.1 states that the full chain is not kernel-formalized. The source of Theorem 7.2 comes with a Lean file whose two principal declarations are checked with `--trust=0`; they take a structure listing the mathematical and computational inputs as an explicit argument, so Lean checks the deduction from these inputs to the conclusion and does not cover the inputs themselves. The human-understanding declaration is "all" for the source of Theorem 7.2 and "some" for that of Theorem 7.1.

**Source.** Akram Younso, Hexagon 2612.00605v2, 2026-12-07, [https://hexagonmath.org/2612.00605v2](https://hexagonmath.org/2612.00605v2); Piotr T. Różański, Hexagon 2612.00637v3, 2026-12-12, [https://hexagonmath.org/2612.00637v3](https://hexagonmath.org/2612.00637v3).

## Numerical abc bounds and the Beal equation

**Problem.** Replace Baker's inequality by a single numerical inequality $\mathrm{NR}(K,\kappa)$ (Definition 1.3) and derive Beal's theorem; conversely, prove unconditionally that a Beal counterexample must violate certain numerical bounds.

**Theorem 8.1 ($\mathrm{NR}(1024,5/4)$ implies Beal) (preprint theorem).** If every pair of coprime positive integers with $U+V=X$ satisfies $X\le1024\,\mathrm{rad}(UVX)^{5/4}$, then Beal's theorem holds. It suffices to assume the inequality for triples in which all three terms are nontrivial powers with exponent at least 3.

*Sketch of proof.* As in Lemma 1.7, write the normalized exponents as $a\le b\le c$ and $S=1/a+1/b+1/c$. If $a=b=3$ and $c\ge11$, then $2^c\le X$ and $X^{1-5S/4}\le2^{10}$ give $c/6-5/4\le10$, so $c\le67$; these two-cube signatures are excluded by a published signed classification. Otherwise $1/a+1/b\le7/12$, and in the same way $13c/48-5/4\le10$, so $c\le41$; the signatures $(3,4,4)$, $(4,4,c)$, $(3,5,5)$, $(3,4,5)$, $(3,4,7)$ are excluded by classical classifications. Every remaining row has $d=4abc-5(ab+ac+bc)>0$, and $X^{1-5S/4}\le2^{10}$ gives $X\le2^{\lceil40abc/d\rceil}$. Within this height, enumerate $y,z\ge2$ and test whether $y^b+z^c$ or $|y^b-z^c|$ is an $a$-th power; the 85 nonempty rows contain 12,552,511 base pairs, and neither of two implementations finds a primitive hit.

**Theorem 8.2 (lower envelope) (preprint theorem).** Let $a+b=c$ be pairwise coprime positive integers, each term a power of a base at least 2 with exponent at least 3, and $R=\mathrm{rad}(abc)$. Then

$$c>\max\{53000R^{9/7},\ 8750R^{4/3},\ 3300R^{27/20},\ DR^{105/71}\},\qquad D=\left(\frac{12^{36}}{7^{21}5^{15}}\right)^{1/71}.$$

Hence $\mathrm{NR}(53000,9/7)$ implies Beal's theorem.

**Corollary 8.3 ($\mathrm{NR}(65714,3/2)$ implies Beal) (preprint corollary).** If every pair of coprime positive integers with $a+b=c$ satisfies $c\le65714\,\mathrm{rad}(abc)^{3/2}$, then Beal's theorem holds.

**Theorem 8.4 (the lower bound $3300R^{9/7}$) (preprint theorem).** Every primitive positive solution $a_1+a_2=a_3$ ($a_i=x_i^{n_i}$, $n_i\ge3$) satisfies $a_3>3300\,\mathrm{rad}(a_1a_2a_3)^{9/7}$. Hence it suffices to assume $c\le3300\,\mathrm{rad}(abc)^{9/7}$ for primitive sums whose three terms are powers with exponent at least 3 to derive Beal's theorem.

**Corollary 8.5 (a lower bound from a census) (preprint corollary).** Let $G(R)=\max\{52261R^{9/7},3589R^{4/3}\}$. Every primitive equation of Theorem 7.2 satisfies $C^z>G(R)$. Hence if every coprime positive sum $P+Q=W$ satisfies $W\le G(\mathrm{rad}(PQW))$, Beal's theorem holds.

*Sketch of proof (Theorems 8.2 and 8.4, Corollaries 8.3 and 8.5).* All four proceed through Lemma 1.7. First classical classifications remove rows with small exponents: Fermat's Last Theorem handles diagonal signatures, a signed classification of sums of two cubes handles $(3,3,k)$ ($k\le10^9$), and further published results handle $(3,4,4)$, $(3,4,5)$, $(3,4,7)$, $(3,5,5)$, $(4,4,5)$ and others. After these exclusions $S\le71/105=1/3+1/5+1/7$, so under the contrary hypothesis $M$ is bounded, and so is the largest exponent. For each remaining signature a height cap is computed from the two input exponents $u,v$, using $(a/M)^{1/u}(b/M)^{1/v}\le(v/(u+v))^{1/u}(u/(u+v))^{1/v}$, and the base pairs below the cap are enumerated. The $27/20$ branch of Theorem 8.2 has 110 nonempty rows with 28,650,306,911,496 pairs before sieving; Theorem 8.4 reduces to 2548 signatures and 1,464,290,732 base pairs; there are no primitive hits. The $105/71$ term follows from the $27/20$ term and comparisons of exponents, with no new search.

**Remark 8.6 (comparison with the book's proof of Beal).** The book's proof (Sections 2 and 3 of [Chapter 21](#/read/beal-theorem)) uses the two-layer local quantities and the spectral height inequality ([385-4](#/papers/385-4), [385-1](#/papers/385-1)) to push a counterexample below $2^{57}$, followed by a finite search; Beal's theorem itself has been formalized by the OpenAI Lean library along another route (Remark 1.8 of [Equations in perfect powers](#/read/power-equations)). It makes no assumption about all $abc$ triples. The routes of Sections 7 and 8 do not use the 2026 tensor preprints, but their premise is a numerical inequality for all triples, which has not been proved. The two kinds of premise cannot be ranked directly: the book's proof depends on preprint theorems that are claimed proved but not peer reviewed, the conditional routes on explicit unproved hypotheses. Within the conditional routes, for the same exponent a larger constant is a weaker hypothesis; for example $\mathrm{NR}(53000,9/7)$ is weaker than $\mathrm{NR}(3300,9/7)$.

| Route | Hypothesis on all triples | Finite computation | 2026 preprints relied on |
|---|---|---|---|
| Book's proof (Theorem 5.1) | none | search of power pairs below $2^{57}$ | 385-1, 385-2, 385-3, 385-4 |
| Theorem 7.1 | Baker's explicit inequality | two congruence problems for $(3,5,11)$ | classifications of generalized Fermat equations |
| Corollary 7.3 | Baker's explicit inequality | census up to height $2^{120}$ | classifications of generalized Fermat equations |
| Theorem 8.1 | $\mathrm{NR}(1024,5/4)$ | 85 rows, 12,552,511 pairs | none |
| Corollary 8.3 | $\mathrm{NR}(65714,3/2)$ | signed interval checks | classifications of generalized Fermat equations |
| Theorem 8.2 | $\mathrm{NR}(53000,9/7)$ | several batches of exact enumeration | none |
| Theorem 8.4 | $\mathrm{NR}(3300,9/7)$ | 1,464,290,732 pairs | none |
| Theorem 9.1 | none | none (the bound is too large to search) | 383-1 |
| Theorem 10.1 | none; explicit IUT-based estimates assumed instead | exact integer searches | the preprints containing the explicit estimates |

**Conditions and verification.** Theorems 8.2 and 8.4 and Corollary 8.5 are themselves unconditional statements about Beal counterexamples, relying on classical classifications and finite searches; Corollary 8.3 also cites the 2026 preprint classifications of generalized Fermat equations. When they are used to derive Beal's theorem, the numerical inequality is an additional hypothesis. None of these manuscripts has a Lean formalization (for the Lean coverage of the manuscript containing Corollary 8.5 see Section 7); the source of Theorem 8.2 states that its checks are not independent human refereeing, and its human-understanding declaration is "none"; for Theorems 8.1 and 8.4 it is "some".

**Source.** Akram Younso, Hexagon 2612.00605v2, 2026-12-07, [https://hexagonmath.org/2612.00605v2](https://hexagonmath.org/2612.00605v2); Akram Younso, Hexagon 2612.00808v6, 2026-12-13, [https://hexagonmath.org/2612.00808v6](https://hexagonmath.org/2612.00808v6); Yiran Yao, Hexagon 2612.00786v1, 2026-12-08, [https://hexagonmath.org/2612.00786v1](https://hexagonmath.org/2612.00786v1); Piotr T. Różański, Hexagon 2612.00637v3, 2026-12-12, [https://hexagonmath.org/2612.00637v3](https://hexagonmath.org/2612.00637v3).

## Size bounds for counterexamples from effective abc

**Problem.** Without numerical hypotheses, using only the effective $abc$ of Corollary 3.1 of [Chapter 19](#/read/vojta-abc) and its Lean proof, how far can the size of a Beal counterexample be pushed down; and can the remaining problem be reduced to an upper bound for a Faltings height?

**Theorem 9.1 (tower bound for Beal counterexamples) (preprint theorem).** Assume the effective $abc$ argument of [383-1](#/papers/383-1). Then every Beal counterexample ($A^x+B^y=C^z$, $\gcd(A,B)=1$, $x,y,z\ge3$) satisfies $c=C^z<U=T_4(995)$. In particular $2\le A,B,C<U^{1/3}$ and $3\le x,y,z<T_3(995)$. A separate Lean proof starting from the original equation gives $c<T_4(9275)$.

*Sketch of proof.* Write $W=\log\mathrm{rad}(abc)$ and $H=\log c$. By Lemmas 1.6 and 1.7 and classical classifications, the normalized exponents satisfy $S\le71/105$, so $W<71H/105$. The effective $abc$ argument of [383-1](#/papers/383-1) is formalized in the OpenAI Lean library; the source modifies its counting step, proving that below some energy cutoff the number of inputs exceeds three times the number of violations (a joint count), and combines this with the saving in the radical to obtain the tower bound.

**Theorem 9.2 (height lower bound for four-point cyclic Jacobians) (preprint theorem).** Suppose the normalized signature of a primitive solution is non-diagonal, $H=\log a_3$ and $N=n_1n_2n_3$. For the primitive factor $A$ that actually occurs in the Jacobian of the four-point cyclic cover $y^N=x^{N\beta_0}(x-1)^{N\beta_1}(x-t)^{N\beta_t}$ built from the solution ($t$ and the $\beta_i$ are determined by the solution and the signature; see the source),

$$\frac{h_F(A)}{\dim A}\ge\frac{H}{48}-4\log(4N),$$

where $h_F$ is the Faltings height. The bound is uniform in the reduced exponents and assumes neither that the three terms are powers nor that $A$ has complex multiplication.

**Corollary 9.3 (height reduction) (preprint corollary).** Fix effective real numbers $A_0,B_0\ge0$. If $h_F(A)/\dim A\le A_0\log(4N)+B_0$ for the $A$ above, then $H\le(D_0+\sqrt{E_0})^2$, where $D_0=144(A_0+4)$ and $E_0=48(A_0+4)\log(4/(\log2)^3)+48B_0$; the original exponents are at most $(D_0+\sqrt{E_0})^2/\log2$.

**Conditions and verification.** Theorem 9.1 is conditional on [383-1](#/papers/383-1), whose effective $abc$ challenge has external audits. The source's two Lean source trees are checked under Lean 4.34.1, and the six endpoints use only the three foundational axioms; but in one tree the joint count appears as an explicit argument in the theorem type, and the signed reductions, the interval calculation in the joint count and several geometric steps need separate human verification; the source calls Theorem 9.1 a mixed paper and formal result. $T_4(995)$ is far beyond any exhaustive search, so Theorem 9.1 cannot finish Beal's theorem on its own; the book's proof can finish because the spectral height inequality of [385-4](#/papers/385-4) gives a bound of size $2^{57}$. Theorem 9.2 and Corollary 9.3 are unconditional preprint results; the Faltings height upper bound needed in Corollary 9.3 is not proved in the source, which states explicitly that the Beal problem remains unconditionally open there. Both manuscripts declare human understanding "some".

**Source.** Yiran Yao, Hexagon 2612.01748v1, 2026-12-13, [https://hexagonmath.org/2612.01748v1](https://hexagonmath.org/2612.01748v1); Yiran Yao, Hexagon 2612.00786v1, 2026-12-08, [https://hexagonmath.org/2612.00786v1](https://hexagonmath.org/2612.00786v1).

## Explicit estimates from inter-universal Teichmüller theory and Beal

**Problem.** Taking as input a set of explicit height and local inequalities based on inter-universal Teichmüller theory (IUT), exclude Beal counterexamples by the modular method and finite searches.

**Theorem 10.1 (Beal's theorem with the explicit estimates as input) (conditional preprint theorem).** Assume the inputs listed in Section 2 of the source, including the following IUT-based estimates: a primitive counterexample can only lie in the four families of signatures $(3,4,n)$, $(3,5,n)$, $(3,7,n)$, $(4,5,n)$ ($n\ge7$), and for $n\ge11$ one has $n\le87,264,184,73$ respectively; the height and valuation bounds for each family; and the local inequalities for the indicated Frey curves and auxiliary levels. Then every positive integer solution of $a^x+b^y=c^z$ with $\min\{x,y,z\}\ge3$ has $\gcd(a,b,c)>1$.

*Sketch of proof.*

1. After normalizing by Lemma 1.6, the four small signatures $(3,4,5)$, $(3,4,7)$, $(3,5,7)$, $(4,5,7)$ are excluded by the classification inputs listed in the source.
2. In each family, local Frobenius trace comparisons constrain the residue classes of the base with the largest exponent, and bounds on the odd part of the $p$-th power base shrink the range.
3. For three families, Hecke operators are computed over the maximal real subfields of the fifth and seventh cyclotomic fields (on complete spaces of quaternionic forms, oldforms included), and the remaining representations are excluded because the common eigenkernel is zero; for the quartic–quintic family a rational 5-isogeny on a comparison elliptic curve is first excluded to establish modularity; for the cubic–seventh family two quaternion algebras cover the possible local types.
4. Once one base is fixed, rational combinations of the height inequalities bound a second base, and the remaining searches use exact integer arithmetic.

**Conditions and verification.** Theorem 10.1 is a conditional theorem whose premises are the inputs of Section 2 of the source, mainly estimates from two arXiv preprints on IUT and explicit Diophantine results over the rationals. The source states that these estimates depend on the log-volume comparison of Corollary 3.12 of IUT III, describes that comparison as disputed, and declares that it takes no position on its validity and concerns itself only with the Diophantine consequences of the estimates. The status of that dispute is a fact outside the source; this book makes no judgment on it and lists only the premises that the source gives. These inputs are unrelated to [383-1](#/papers/383-1) and [385-4](#/papers/385-4) of this book. The source has no Lean formalization, its computations are reproduced by accompanying Python programs, the authorship mode on Hexagon is "no human author claimed", and the human-understanding declaration is "some".

**Source.** Joseph Shunia, Hexagon 2612.02218v2, 2026-12-15, [https://hexagonmath.org/2612.02218v2](https://hexagonmath.org/2612.02218v2).

## Discrepancies of integral images and an equivalent form of rational abc

**Problem.** An integral matrix acting on a rational subspace gives two lattices: the image of the integral points of the subspace, and the integral points of the image. Can the local lengths of their difference at each prime be measured by geometric operations, and how do these measurements relate to effective $abc$?

**Definitions needed.** Let $S\subseteq\mathbb{Q}^m$ be a rational subspace, $t:\mathbb{Z}^m\to\mathbb{Z}^n$ an integral linear map, and $S_{\mathbb{Z}}=S\cap\mathbb{Z}^m$. The quotient $𝒟(t,S)=(tS\cap\mathbb{Z}^n)/tS_{\mathbb{Z}}$ is a finite group. For example, if $t$ is multiplication by 12 and $S=\mathbb{Q}$, the quotient is $\mathbb{Z}/12$, of length 2 at 2 and length 1 at 3. For $x\in\mathbb{Q}\setminus\{0,1\}$ take the triple $y=(x,1-x,(x-1)/x)$; the log norm of a tangent vector $w$ is $‖w‖_{\infty,\log}=\max_l|d\log y_l(w)|$, and $𝒯_{\mathrm{adm}}(x)$ is the placewise admissible tangent lattice defined in the source.

**Theorem 11.1 (common integral realization) (preprint theorem).** Assume [Theorem 1.3 of 385-3](#/papers/385-3). Then there is a generated arithmetic system over $\mathbb{Z}$ such that: (1) for every spanning filtered integral matrix $V$, the sum of its local variations weighted by $\log p$ is at most $\frac{1}{2}\log\det(VV^t)$; (2) there is one additive nonnegative height $h$ on generated spaces (satisfying an integral inequality of the paper); for every such height and every rational matrix $t$, on the padded graph of $t|_S$ the gain of the $k$-th iterate of a fixed five-dimensional rational rotation at $p$ equals $\log p$ times the length modulo $p^k$ of the image of the integral map $t|_S$.

**Proposition 11.2 (a constant-one identity for rational $abc$) (preprint proposition).** Let $x=a/c$ with $a,c$ coprime, $c>0$, and $b=c-a$. Then $𝒯_{\mathrm{adm}}(x)$ is generated by $z\partial_x$ with $z=|ab|/(c\,\mathrm{rad}(|abc|))$, and

$$\min_{0\ne w\in𝒯_{\mathrm{adm}}(x)}‖w‖_{\infty,\log}=\frac{\max(|a|,|b|,|c|)}{\mathrm{rad}(|abc|)}.$$

Consequently, effective short arithmetic motion for the triple $y$ on the projective line is equivalent to the effective rational $abc$ inequality.

Given the generator, the identity can be checked directly: for $w=z\partial_x$ the three logarithmic derivatives are $z/x=zc/a$, $-z/(1-x)=-zc/b$ and $z/(x(x-1))=-zc^2/(ab)$; substituting $z$, their absolute values are $|b|/R$, $|a|/R$ and $c/R$, where $R=\mathrm{rad}(|abc|)$.

**Theorem 11.3 (motion on curve strata) (preprint theorem).** Let $(Y,D)/\mathbb{Q}$ be a smooth projective curve with a rationally defined reduced boundary divisor. Then the effective rational $abc$ inequality alone implies, effectively: the source's uniform noncontraction estimate on $(Y,D)$, the simultaneous primitive basis conclusion for $E_x$, and the one-rational-direction motion across all tame labelled covers over $(Y,D)$.

*Sketch of proof.* Theorem 11.1 constructs these data simultaneously from a rational functional on tensors with prescribed positions in the plane, a compatible family of local evaluations and balanced lists of words; it uses [Theorem 1.3 of 385-3](#/papers/385-3) (simultaneous adelic comparison). Proposition 11.2 writes the placewise admissible line over $F=\mathbb{Q}$ as $I=(c/\mathrm{rad}(|abc|))\mathbb{Z}$ and applies the norm identity. Theorem 11.3 uses Belyi's theorem to choose a rational map $f:Y\to\mathbb{P}^1$ ramified only over $0,1,\infty$, compares $h_{K_Y+D}$ with $h(f(x))$ by the Riemann–Hurwitz formula, and applies effective rational $abc$ to $f(x)$.

**Conditions and verification.** Theorem 11.1 is conditional on [385-3](#/papers/385-3); parts (3) and (4) of the source (not stated here) also need separately listed polynomial-rank, vanishing and arithmetic descent inputs. Proposition 11.2 is an elementary identity. Theorem 11.3 takes effective rational $abc$ as an additional hypothesis, which can be supplied by [383-1](#/papers/383-1) (Corollary 3.1 of [Chapter 19](#/read/vojta-abc)); a separate one-dimensional fixed-field corollary of the source cites a number-field $abc$ theorem from an external Lean project. This section has nothing to do with the ERH; it is placed here because it gives a reformulation equivalent to effective $abc$. The source does not give a Lean formalization of its own; the human-understanding declaration is "some".

**Source.** Jeremy Rodgers, Hexagon 2612.03641v1, 2026-12-18, [https://hexagonmath.org/2612.03641v1](https://hexagonmath.org/2612.03641v1).

## Squares and powers near factorials

**Problem.** Find all positive integer solutions of $n!+1=m^2$ (the Brocard–Ramanujan problem) and estimate the distance from $n!$ to the nearest perfect power. Hexagon 2612.02559 (Theorems 1.1–1.2; see [Section 13 of this chapter](#/read/alternative-routes)) already gives one solution, using the cyclic height inequality of the Lean proof of Beal. The two manuscripts of this section obtain conclusions of different strength, one by assuming spectral height inequalities, the other by using the quadratic spectral height inequality of the paper on powerful numbers.

**Proposition 12.1 (size bound for a single term) (conditional preprint proposition).** Assume Corollary 3.5 of [385-4](#/papers/385-4), or the cyclic inequality of the Beal Lean library described in Section 6 of the source together with its hypotheses. Then for a positive integer $N$ and an integer $m$ with $m^2\ne N$,

$$N<2^{240}\,\mathrm{rad}(N)^7P_1(N)^4\,|m^2-N|^{15}.$$

**Theorem 12.2 (the Brocard equation, first version) (conditional preprint theorem).** Under the same hypothesis as Proposition 12.1, the positive integer solutions of $n!+1=m^2$ are exactly $(n,m)=(4,5),(5,11),(7,71)$; moreover, for every $n\ge2^{20}$ and every integer $m$, $|n!-m^2|>2^{n/40}$.

*Proof (from Proposition 12.1).* First, $\mathrm{rad}(n!)\le4^n$ and $P_1(n!)\le n2^n$: the primes in $(j,2j]$ divide $\frac{(2j)!}{(j!)^2}\le2^{2j}$, the odd case is similar, and induction finishes. Let $n\ge2^{20}$. By Bertrand's postulate $n!$ is not a square, so $m^2\ne n!$. Also $n!>(n/3)^n$. Proposition 12.1 gives

$$|m^2-n!|^{15}>\frac{n!}{2^{240+18n}n^4}>\frac{(4/3)^n}{2^{240}n^4}>2^{3n/8}.$$

The second inequality uses $n/3\ge2^{18}\cdot4/3$; the third uses $(4/3)^5>4$ and $n/40>240+4\log_2n$ (true at $n=2^{20}$, and the left side grows faster afterwards). Taking fifteenth roots gives $|m^2-n!|>2^{n/40}$; in particular $m^2-n!=1$ has no solution with $n\ge2^{20}$. For $n<2^{20}$ the source takes 20 moduli $q_i$ slightly above $2^{20}$ and successively keeps the $n$ for which $n!+1$ is a square modulo $q_i$; the number of candidates drops from 524,244 to 3, namely $n=4,5,7$. ∎

**Theorem 12.3 (optimal gaps assuming $abc$) (conditional preprint theorem).** Assume that for every $\delta>0$ there is $K_\delta\ge1$ such that coprime positive integers $a+b=c$ satisfy $c\le K_\delta\,\mathrm{rad}(abc)^{1+\delta}$. Write $D_k(n)=\min_{m\ge1}|n!-m^k|$. Then for every $\varepsilon>0$ there is $n_0(\varepsilon)$ such that for all $n\ge n_0(\varepsilon)$ and all integers $k\ge2$, $(n!)^{1-1/k-\varepsilon}<D_k(n)<(n!)^{1-1/k+\varepsilon}$. In particular $|n!-m^2|>(n!)^{1/2-\varepsilon}$, the exponent $1/2$ is optimal, and for large $n$ the nearest perfect powers on either side of $n!$ are squares.

**Theorem 12.4 (the Brocard equation and factorial powers, second version) (preprint theorem).** Assume Theorem 3.5 and Lemma 15.9 of [385-2](#/papers/385-2), and use the published explicit bounds for the Chebyshev function. Let $n\ge1$, $m\ge2$, $k\ge2$. Then $n!+1=m^k$ if and only if $(n,m,k)\in\{(4,5,2),(5,11,2),(7,71,2)\}$, and $n!-1=m^k$ has no solution.

**Theorem 12.5 (simple prime factors and gaps to powers) (preprint theorem).** Under the premises of Theorem 12.4, put $Q=1-\sqrt{5/8}$ and $T(n)=\sum_{p\le n}\max(0,1-v_p(n!)/12)\log p$. (1) If $n!+1$ or $n!-1$ is powerful, then $n<9.3\times10^7$; if every prime factor of $n!\pm1$ has multiplicity at least 3, then $n<10^5$. (2) For every $n\ge10^8$ and every powerful $M\ge1$, $|M-n!|\ge(n!)^{Q-1/6}\exp(-T(n)-20)>(n!)^{1/10000}$.

*Sketch of proof (Theorems 12.4 and 12.5).* Over the real quadratic field $\mathbb{Q}(\sqrt3)$ take a root $z$ of $T^{12}+\sigma\,n!$ ($\sigma=\pm1$); this polynomial is Eisenstein above a prime in $(n/2,n]$, so it generates a Galois extension of known degree, and the split height of the projective point $[L(z)]$ is $\log(n!)/12$ plus a small term. Applying the quadratic spectral height inequality of [385-2](#/papers/385-2) (Theorem 3.5 and Lemma 15.9) with the frequency interval $b^*=1+\sqrt{5/8}$, the gain per unit weight is $Q>1/6$. With $W(N)=\log N-\log P_1(N)$ this gives $QW(n!+\sigma)\le \log(n!)/6+T(n)+4$. If $n!\pm1$ is powerful then $W=\log(n!\pm1)$, and explicit bounds for $\theta(x)$ give $T(n)<0.7416n$ ($n\ge6.1\times10^7$), a contradiction for $n\ge9.3\times10^7$. The range $n\le10^8$ is excluded by a modular sieve with 48 primes above $10^8$.

**Remark 12.6 (premises of the three solutions).** All three compare the total weight of repeated prime factors of $n!\pm1$ with $\log(n!)$ through an inequality of spectral height type and then run a finite sieve. Hexagon 2612.02559 (Theorems 1.1–1.2; see [Section 13 of this chapter](#/read/alternative-routes)) uses the cyclic height inequality checked in the Beal Lean library and obtains $|n!-m^k|>n$ ($n\ge8$). Proposition 12.1 and Theorem 12.2 state Corollary 3.5 of [385-4](#/papers/385-4), or the same cyclic inequality, as a hypothesis; the conclusion $|n!-m^2|>2^{n/40}$ concerns only squares, and the finite sieve goes only to $2^{20}$. Theorems 12.4 and 12.5 use the quadratic spectral height inequality of [385-2](#/papers/385-2), cover all exponents $k$ and $n!-1$, and also give the gap $(n!)^{1/10000}$ to powerful numbers, with finite checks up to $10^8$. Theorem 12.3 uses only qualitative $abc$ and obtains the optimal exponent, but with no computable $n_0$.

**Conditions and verification.** Proposition 12.1 and Theorems 12.2 and 12.3 are conditional theorems, assuming respectively Corollary 3.5 of [385-4](#/papers/385-4) (or the cyclic inequality of the Beal Lean library) and qualitative $abc$ (in the form of Theorem A of [383-1](#/papers/383-1)); the source states that its deductions have not been checked in Lean and that the proofs of the external inputs have not been independently verified, while both finite sieves were run. Theorems 12.4 and 12.5 take as premises Theorem 3.5 and Lemma 15.9 of [385-2](#/papers/385-2) and published explicit bounds for the Chebyshev function; the source states that Lean 4 checks the reduction from these inputs and the modular checks to the main results (with two checkers, comparator and nanoda), so these inputs appear as premises in the formalization. Both manuscripts declare human understanding "some".

**Source.** Mark Stander, Hexagon 2612.02337v2, 2026-12-15, [https://hexagonmath.org/2612.02337v2](https://hexagonmath.org/2612.02337v2); Dave Goel, Hexagon 2612.02373v1, 2026-12-15, [https://hexagonmath.org/2612.02373v1](https://hexagonmath.org/2612.02373v1).

## The Brocard–Ramanujan equation and the separation of factorials from perfect powers

**Problem.** Without inter-universal Teichmüller theory, determine all positive integer solutions of $n!+1=m^2$ and show that there is no perfect power within distance $n$ of $n!$. This is the first solution cited by the two manuscripts of Section 12.

**Definitions needed.** A perfect power is $m^k$ with integers $m,k\ge2$. The cyclic height inequality is a specialization of an intermediate theorem of OpenAI's Lean proof of Beal: for nonzero algebraic integers $\alpha,\beta$ with $t=\alpha/\beta\ne\pm1$ and every conjugate of $t$ in $\{t,t^{-1}\}$, the sum over primes of the admissible local gains times $\log p$ is at most the archimedean size $A_*$ of $\alpha,\beta$ plus an explicit constant. Admissibility is given by jet conditions on $t$ under the $p$-adic embeddings and does not require a prime to occur at least twice.

**Theorem 13.1 (the Brocard–Ramanujan equation; preprint theorem).** The only positive integer solutions of $n!+1=m^2$ are $(n,m)=(4,5),(5,11),(7,71)$.

**Theorem 13.2 (separation of factorials from perfect powers; preprint theorem).** For all integers $n\ge8$ and $m,k\ge2$, $|n!-m^k|>n$. For $1\le n\le7$ the perfect powers in the closed interval $[n!-n,n!+n]$ are: none for $n=1$ and $n=6$; $2^2$ for $n=2$; $2^2,2^3,3^2$ for $n=3$; $5^2,3^3$ for $n=4$; $11^2,5^3$ for $n=5$; $71^2$ for $n=7$.

**Corollary 13.3.** Assume Theorem 13.2. For $n\ge1$, $n!+1$ is a perfect power exactly when $n=4,5,7$, and $n!-1$ is never a perfect power. More generally, for each integer $b$, every solution of $n!+b=m^k$ with $n\ge1$ and $m,k\ge2$ satisfies $n<\max\{8,|b|\}$.

*Proof.* For $n\le7$, look up the entries of the list in Theorem 13.2 at distance 1 from $n!$: only $25=4!+1$, $121=5!+1$ and $5041=7!+1$. For $n\ge8$, Theorem 13.2 gives $|n!-m^k|>n\ge8>1$. For the last statement, if $n\ge \max\{8,|b|\}$ then $|n!-m^k|=|b|\le n$, contradicting Theorem 13.2. ∎

**Theorem 13.4 (triangular factorials and superfactorials; preprint theorem).** The only positive integer solutions of $n!=u(u+1)/2$ are $(n,u)=(1,1),(3,3),(5,15)$, so the only triangular factorials are $1,6,120$. With $S_n=\prod_{i=1}^{n}i!$, the only solution of $S_n+1=y^k$ with $n\ge1$ and $y,k\ge2$ is $(n,y,k)=(4,17,2)$.

**Theorem 13.5 (square shifts; preprint theorem).** If positive integers satisfy $n!+a^2=y^2$ and $n\ge10^5$, then $n!<a^{38}$. For $1\le a\le10^4$ there are exactly 310 such triples $(n,a,y)$, all with $n\le16$.

*Sketch of proof.*

1. Let $n\ge4$ and $n!+1=m^2$. Then $m$ is odd; put $u=(m-1)/2$, so that $u(u+1)=n!/4$. The multiplicity of each prime in the product is known, but not whether the prime divides $u$ or $u+1$.
2. Apply the cyclic height inequality once to each of the ordered pairs $(u,u+1)$ and $(u+1,u)$ and average the two complete inequalities. This avoids choosing the order separately at each prime, and the resulting bound depends only on the multiplicities of the primes in the product (Proposition 4.2 of the source, with coefficient $0.069$).
3. The explicit Chebyshev bounds of Rosser and Schoenfeld estimate the weighted sum of multiplicities in the factorial and contradict step 2 for $n\ge8000$. For $n<8000$ an integer square root test gives exactly $n=4,5,7$. Triangular factorials use the same pair with the product replaced by $2n!$; for $n<8000$, $8n!+1$ is a square only at $n=1,3,5$.
4. Theorem 13.2 first reduces to prime exponents $k$. By Bertrand's postulate $n!$ itself is not a perfect power; the displacement $d$ divides $n!$, so $n!/d$ and $m^k/d$ are consecutive integers, to which the same estimate applies. The remaining finite ranges are $8\le n<8000$ for squares, $8\le n<400$ for cubes, and $8\le n<3000$ for prime exponents $5\le k<2n$; the source excludes them by integer root and modular tests.

**Conditions and verification.** Theorems 13.1, 13.2, 13.4 and 13.5 assume the cyclic height inequality of OpenAI's Beal Lean library (the specialization of `global_of_spectral` at line 36 of `Main.lean`); that inequality is checked in Lean, while the source's arguments about factorials are not formalized. The source's finite-check programs, their outputs and the list of 310 triples are not part of the Hexagon deposit. This book has not obtained the TeX source; the section was written against the PDF text of v1. An earlier integer square root recomputation for $1\le n<8000$ found exactly the three solutions of Theorem 13.1; excluding larger $n$ still relies on the source's height argument. The source's AI-use statement says the author personally checked every proof.

**Source.** Kika Zen-U Hotta, Hexagon 2612.02559v1, 2026-12-15 (indexed on 16 December), [https://hexagonmath.org/2612.02559v1](https://hexagonmath.org/2612.02559v1).

## Summary

On the ERH side, the two alternative proofs (Sections 2 and 3) still take the comparison theorems of the OpenAI preprints, or their Lean constructions, as premises and change only the organization; the two proposed proofs for the Riemann zeta function (Section 5) claim to reprove the needed tensor results within the text; the result on Landau–Siegel zeros (Section 4) uses only classical facts and its conclusion is weaker than a consequence of the ERH. On the Beal side, Sections 7 and 8 replace the spectral height inequality by an unproved numerical $abc$ inequality, Section 9 uses only effective $abc$ but the bound is too large, and Section 10 uses explicit estimates resting on a different, disputed foundation instead.

| Theorem | Upstream results used | Type of condition |
|---|---|---|
| Lemmas 1.6, 1.7 | Theorem 1.5 (classical) | unconditional |
| Theorem 2.1, Corollary 2.2 | 382-2 Theorem A.1, 382-1, 379-1, local constructions of 384-1 | conditional on preprint theorems |
| Theorem 3.1 | price comparison and digit construction in the OpenAI Lean library (384-1) | conditional on preprint theorems; Lean claimed by the source |
| Theorem 3.2 | classical analysis | unconditional (preprint) |
| Theorems 4.1, 4.2, Corollaries 4.3, 4.4 | classical (Minkowski's second theorem, explicit formula, Stark's lemma) | unconditional (preprint) |
| Theorems 5.1, 5.3 | Theorem 5.2 proved in the source, structure of the argument of 384-1 | unconditional (preprint; claimed self-contained) |
| Proposition 5.4 | none | unconditional (elementary computation) |
| Theorems 6.2, 6.5 | 382-1 Theorem 1.1, 382-2 Theorem A.1, 379-1 | conditional on preprint theorems |
| Theorems 6.3, 6.4, 6.6 | negative Pell equations, Legendre symbols, finite computation | unconditional (preprint) |
| Theorem 7.1 | Definition 1.2, preprint classifications of generalized Fermat equations | additional hypothesis |
| Theorem 7.2 | classical and preprint classifications, census up to height $2^{120}$ | unconditional (preprint) |
| Corollary 7.3 | Theorem 7.2, Definition 1.2 | additional hypothesis |
| Theorem 8.1, Corollary 8.3 | Definition 1.3, Lemma 1.7, finite search | additional hypothesis |
| Theorems 8.2, 8.4, Corollary 8.5 | Lemma 1.7, classical classifications, finite search | unconditional (preprint); additional hypothesis when deriving Beal |
| Theorem 9.1 | effective abc of 383-1 and its Lean proof, Lemma 1.7 | conditional on preprint theorems |
| Theorem 9.2, Corollary 9.3 | classical estimates for Faltings heights and linear forms in logarithms | theorem unconditional; corollary assumes a height upper bound |
| Theorem 10.1 | inputs of Section 2 of the source (including IUT-based explicit estimates) | additional hypothesis |
| Theorem 11.1 | 385-3 Theorem 1.3 | conditional on preprint theorems |
| Proposition 11.2 | none | unconditional (elementary identity) |
| Theorem 11.3 | effective rational abc (can be supplied by 383-1) | additional hypothesis |
| Proposition 12.1, Theorem 12.2 | 385-4 Corollary 3.5 or the cyclic inequality of the Beal Lean library | additional hypothesis (preprint theorems assumed) |
| Theorem 12.3 | qualitative abc | additional hypothesis |
| Theorems 12.4, 12.5 | 385-2 Theorem 3.5 and Lemma 15.9, explicit Chebyshev bounds | conditional on preprint theorems |
| Theorems 13.1, 13.2, 13.4, 13.5, Corollary 13.3 | cyclic height inequality of the Beal Lean library, explicit Chebyshev bounds | conditional on preprint theorems (the inequality is checked in Lean) |
