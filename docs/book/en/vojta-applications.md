# Applications of the truncated Vojta inequality

This chapter collects later work that takes the truncated Vojta inequality, effective abc and the joint radical bound on products of projective lines as premises. By type of conclusion it falls into four groups: uniform bounds and finiteness on abelian varieties and moduli spaces (Sections 2 to 5); unit equations, S-integral points and orbits of rational maps (Sections 6 to 9); counting integer points and number fields (Sections 10 to 14); and further applications (Sections 15 to 19). The common mechanism is this. The truncated count charges each prime only once, while heights add over several points or several coordinates; putting many solutions into one fibre product, the cost of the primes is paid once while the height grows linearly with the number of factors, and this controls the number or the height of the solutions. The chapter relies on [Chapter 19](#/read/vojta-abc) for the effective truncated Vojta inequality (Theorem 2.1), effective abc (Theorem 3.3) and strong Bombieri–Lang (Theorem 2.5), on Section 4 of [Chapter 5](#/read/heights) for the three-mark count, and on the ERH as described in [Hecke and Artin L-functions](#/read/l-functions). Logarithms are natural throughout.

## Preliminaries

This section fixes notation, lists the upstream theorems used repeatedly in later sections, and proves the truncated inequality on products of projective lines.

**Notation 1.1.** The discriminant term $d(F)=\log \left|\mathrm{Disc}(F)\right|/[F:\mathbb{Q}]$ and the truncated count $N_S^{(1)}(D,x)$ are as in Definition 1.1 of [Chapter 19](#/read/vojta-abc): each finite place at which the reduction lies on the boundary is counted once, even if it meets several branches. Below, "Theorem A" means Theorem 2.1 there, which is Theorem A of the [Vojta preprint](#/papers/383-2). Taking $K=\mathbb{Q}$ and degree bound $r=1$ gives $d(\mathbb{Q})=0$, and the resulting inequality $h_{K_X+D}(x)\le N_S^{(1)}(D,x)+\eta h_A(x)+O(1)$ (for rational points $x$ outside $Z$) is called the **rational-point form** of Theorem A. Taking moreover $D$ empty gives the empty-boundary rational-point form $h_{K_X}(x)\le \eta h_A(x)+O(1)$.

**Definition 1.2 (log general type relative to a boundary, and the slope threshold).** Let $X$ be a geometrically integral projective variety over a field $K$ of characteristic zero and $D⊊ X$ a closed subset. For an integral closed subvariety $Y\subset X_{\overline{K}}$ not contained in $D$, take a projective resolution $f:V\to Y$ such that $Δ_V=(f^{-1}D)_{\mathrm{red}}$ is a simple normal crossings divisor. If $K_V+Δ_V$ is big, $Y$ is said to be of log general type relative to $D$. The geometric exceptional locus $E(X,D)$ is as in Definition 2.4 of [Chapter 19](#/read/vojta-abc), and $U=X\setminus E(X,D)$. When $X_{\overline{K}}$ itself is of log general type relative to $D$, $\dim X>0$ and $H$ is ample, put

$$\tau=\inf_{Y,f}\sup\{t\ge 0: K_V+Δ_V-tf^*H\ \mathrm{is\ pseudoeffective}\},$$

the infimum running over all positive-dimensional $Y$ meeting $U$ and all their resolutions.

**Theorem 1.3 (height bound on the geometric open set, preprint theorem).** Let $(X,D)$ be a projective pair of log general type over a number field $K$, with $X$ geometrically integral of positive dimension, $D$ a proper closed subset and $H$ ample. Then $E(X,D)$ is a proper closed set and $0<\tau<\infty$; and for every finite set $S$ of places containing the archimedean ones, every integer $r\ge1$ and every $0<c<\tau$, all $x\in U(\overline{K})$ with $F=K(x)$ and $[F:K]\le r$ satisfy $c\,h_H(x)\le d(F)+N_S^{(1)}(D,x)+O_{r,c}(1)$. The source is [Theorem B of the Vojta preprint](#/papers/383-2). The paper states that its proof gives no computable constant and no algorithm for computing $E(X,D)$.

**Theorem 1.4 (three marked points over number fields, preprint corollary).** For every integer $b\ge1$ and rational $\eta>0$ one can compute a constant $C(b,\eta)$ such that for $x\in \overline{\mathbb{Q}}\setminus\{0,1\}$ of degree at most $b$ and every number field $E$ containing $x$,

$$h(x)\le (1+\eta)\left(N_E^{(1)}([0]+[1]+[\infty],x)+d(E)\right)+C(b,\eta).$$

Reduction is on the standard projective line, with no excluded primes. The source is [Corollary 1.1 of the Vojta preprint](#/papers/383-2). On passing from $\mathbb{Q}(x)$ to a larger field $E$ the truncated count can drop, but by no more than the increase of the discriminant term, so the right side can only grow.

**Theorem 1.5 (moving binary forms, preprint theorem).** Fix integers $d\ge1$, $r\ge3$ and a real $\eta>0$. For a number field $K$ of degree at most $d$, a squarefree binary form $F$ of degree $r$ over $K$, and $P\in \mathbb{P}^1(K)$ off its zeros, $(r-2-\eta)h(P)\le N_K(F,P)+C_{d,r,\eta}(1+h(F)+δ_K)$. Here $δ_K=\log \left|\mathrm{Disc}\,K\right|/[K:\mathbb{Q}]$, and $N_K(F,P)$ sums $\log N𝔭/[K:\mathbb{Q}]$ over the prime ideals at which the reductions meet after the coefficients of $F$ and the coordinates of $P$ are made primitive separately, each prime ideal counted once. The source is [Theorem B of the abc preprint](#/papers/383-1).

**Lemma 1.6 (truncated inequality on products of projective lines).** Assume Theorem A. Fix integers $k,r\ge1$ and a rational $0<\eta<1$. There are a proper closed subset $Z$ of $(\mathbb{P}^1_{\mathbb{Q}})^k$ and a constant $C$ such that every point $t=(t_1,\ldots,t_k)\in(\overline{\mathbb{Q}}\setminus\{0,1\})^k$ outside $Z$ with $F=\mathbb{Q}(t_1,\ldots,t_k)$ and $[F:\mathbb{Q}]\le r$ satisfies

$$(1-\eta)\sum_{j=1}^{k}h(t_j)\le d(F)+N^{(1)}(\Delta,t)+C.$$

Here $Δ$ is the reduced union of the divisors $t_j=0,1,\infty$. In particular, if $t_j=x_j/m_j\in(0,1)$ are fractions in lowest terms and $y_j=m_j-x_j$, then for rational points outside $Z$

$$(1-\eta)\sum_{j=1}^{k}\log m_j\le \log \mathrm{rad}\left(\prod_{j=1}^{k}x_jy_jm_j\right)+C.$$

*Proof.* $Δ$ is a simple normal crossings divisor on the standard product model. Each factor has canonical degree $-2$ and boundary degree $3$, so $\mathcal{O}(K_X+Δ)\simeq \mathcal{O}(1,\ldots,1)$, whose Segre height is $\sum_jh(t_j)$. Apply Theorem A over $K=\mathbb{Q}$, excluding only the infinite place, with $A=\mathcal{O}(1,\ldots,1)$ and tolerance $\eta$; moving $\eta \sum_jh(t_j)$ to the left and absorbing bounded height errors into $C$ gives the first inequality. For rational points, $h(t_j)=\log m_j$ and $d(\mathbb{Q})=0$; $t_j$ reduces mod $p$ to $0,1,\infty$ exactly when $p$ divides $x_j,y_j,m_j$ respectively, and the truncated count charges each such prime $\log p$ once, so $N^{(1)}(Δ,t)=\log \mathrm{rad}(\prod_jx_jy_jm_j)$. ∎

For $k=1$ the second inequality is rational abc. It is also the joint radical inequality of Theorem 1.5 in [Prime multiplicities and powerful numbers](#/read/multiplicities).

**Remark 1.7 (verification status upstream, and the classes of conditions in this chapter).** The [Lean scope note of Family 383](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md#L9-L31) lists formal statements of Theorem A, Theorem 1.3 and strong Bombieri–Lang, the [MIT audit page](https://math.mit.edu/~drew/vojta/) records the replays, and the reading conventions are in the [verification record](#/read/verification-audit). The same note says that the finiteness in strong Bombieri–Lang gives no bound depending only on the genus and the number field. So in the later sections every conclusion stated "uniformly over all number fields of degree at most $d$" gets its uniformity from the downstream paper's own construction: fix one moduli space or fibre product, then apply Theorem A or Theorem 1.3 once to it. None of the downstream papers has been refereed; apart from partial Lean files for the second paper of Section 4, none is formalized. The chapter uses three classes of conditions. **Premise is a preprint theorem**: the premise is an instance of Theorem A, Theorem 1.3, Theorem 1.4, Theorem 1.5, effective abc or the [ERH preprint](#/papers/384-1), even when the paper lists it as a "hypothesis", and including the case where the paper's statement omits it while its proof uses it. **Additional hypothesis**: the condition goes beyond these preprints, for example a result of another unrefereed paper or a hypothesis formulated by the paper itself. **Unconditional.**

**Remark 1.8 (nine papers by one author).** Nine of the papers in Sections 2 to 8 have the same author; their titles state that Hindry's generalized Szpiro conjecture, the higher-dimensional Merel and uniform Lang–Silverman conjectures, Shafarevich-type conjectures, Rohrlich's density question, the uniform dynamical S-unit conjecture, the Morton–Silverman conjecture and others "hold" or are "resolved". Checking them one by one: every argument has Theorem A or Theorem 1.3 of the Vojta preprint as premise; one paper in Section 5 also takes the ERH preprint as premise; the main theorems of the paper in Section 3 take another hypothesis as premise, which the paper in Section 2 supplies; the two papers in Sections 7 and 8 do not write this premise into their theorem statements, but their text says that all main theorems rest on Theorem A. All nine declare themselves hand-written first versions, with Lean formalization planned for a second version; only the second paper of Section 4 comes with partial Lean files. This site found no independent check of these downstream deductions. The sections below state the theorems as the papers do, written as conditional theorems.

## Generalized Szpiro inequality for abelian varieties

**Problem.** Can the Faltings height of a $g$-dimensional abelian variety over a number field $K$ be bounded linearly by the field discriminant and the conductor, with the slope $g/2$ of Hindry's conjecture?

**Definition 2.1 (heights and conductor).** Write $d_K=[K:\mathbb{Q}]$. $h_{\mathrm{F}}(A)$ is the stable Faltings height and $h_{\mathrm{F}}(A/K)$ the unstable Faltings height over $K$ defined with the Néron model, both in Deligne's normalization. $a_v$ is the conductor exponent at a finite place $v$, $N_v$ the size of the residue field, $f_K(A)=d_K^{-1}\sum_va_v\log N_v$ and $d(K)=d_K^{-1}\log \left|\mathrm{Disc}\,K\right|$.

**Theorem 2.2 (preprint theorem).** Assume Theorem 1.3 (for $g=1$, assume Theorem 1.4 instead). For integers $g,d\ge1$ and real $\epsilon>0$ there is a constant $C(g,d,\epsilon)$ depending only on $g,d,\epsilon$ such that for every number field $K$ with $[K:\mathbb{Q}]\le d$ and every $g$-dimensional abelian variety $A$ over $K$ (any polarization, any reduction type),

$$h_{\mathrm{F}}(A)\le h_{\mathrm{F}}(A/K)\le \left(\frac{g}{2}+\epsilon \right)\left(d(K)+f_K(A)\right)+C(g,d,\epsilon).$$

**Corollary 2.3 (preprint corollary).** Assume Theorem 1.3. After removing a finite set of primes depending only on $g$, split the primes of bad reduction into $B_{\mathrm{mult}}$ and $B_{\mathrm{pg}}$ according to whether the reduction after semistabilization is multiplicative or potentially good. Then there is $C_2(g)$ depending only on $g$ such that every $g$-dimensional abelian variety over $\mathbb{Q}$ satisfies $h_{\mathrm{F}}(A)\le \frac{g+1}{2}\sum_{p\in B_{\mathrm{mult}}\cup B_{\mathrm{pg}}}\log p+C_2(g)$. For fixed $K$ and semistable $A$, $h_{\mathrm{F}}(A)\le d_K^{-1}(g/2+\epsilon)\log N_{K/\mathbb{Q}}𝔣_{A/K}+κ_3(g,K,\epsilon)$, where $𝔣_{A/K}$ has the toric ranks as exponents; the paper says this gives two previously proposed linear and weak generalized Szpiro conjectures.

*Sketch of proof.*

1. Zarhin's trick replaces $A$ by an $8g$-dimensional principally polarized abelian variety $Z(A)$, multiplying the Faltings height by $8$. Take a toroidal compactification $(X^{∘},Δ)$ of the Siegel moduli space of fixed level $n_G=24(4G+1)$, $G=8g$.
2. By Brunebarbe's strong hyperbolicity theorem, $E(X^{∘},Δ)=Δ$, so the interior of the moduli space is the set $U$ of Theorem 1.3. By Brunebarbe's higher-dimensional Arakelov inequality, $K_V+D_V-\frac{2}{G}f^*ω$ is pseudoeffective on the resolution of every subvariety meeting the interior, where $ω$ is the Hodge bundle; with $H_a=aω+H_0$, $\tau$ can be made arbitrarily close to $2/(aG)$.
3. Apply Theorem 1.3 to the moduli point of $Z(A)$ with level structure. The Hodge-bundle height differs from the Faltings height by a bounded amount; the tamely ramified part of the discriminant of the level field cancels against the boundary count, and the truncated count falls only on places of multiplicative or potentially good reduction. This gives the bound for the stable height.
4. For $g\ge2$, $h_{\mathrm{F}}(A/K)-h_{\mathrm{F}}(A)=d_K^{-1}\sum_vc_v\log N_v$, where $c_v$ is Chai's base-change conductor. The paper proves independently that $c_v\le gδ/e$, and $c_v\le(1-1/e)a_v/2$ in the tame case; the latter is at most $\frac{g}{2}(a_v-1)$ and fits within the slope $g/2+\epsilon$. This step does not use Theorem 1.3.
5. For $g=1$ the paper uses Theorem 1.4 instead, on the points of minimal Weierstrass invariants in $\mathbb{P}^1\setminus\{0,1,\infty\}$, and the constant is computable.

**Conditions and verification.** The premise is Theorem 1.3 including its part $\tau>0$; the case $g=1$ of Theorem 2.2 takes Theorem 1.4 as premise instead. In both cases the premise is a preprint theorem. The paper marks the Arakelov inequality of step 2 as a 2020 preprint; it says this input can be dropped if only an unsharp linear slope is wanted, while the sharp slope $g/2$ depends on it. For $g\ge2$ the constant is not computable, because the proof of Theorem 1.3 gives no constant. The paper is a hand-written first version, with Lean formalization planned for a second version; there is no record of an independent check.

**Source.** Dave Goel, Hexagon 2612.01591v1, 13 December 2026, [https://hexagonmath.org/2612.01591v1](https://hexagonmath.org/2612.01591v1).

## Uniform torsion bounds and lower bounds for canonical heights

**Problem.** Does one linear Szpiro-type inequality over $\mathbb{Q}$ imply that the number of torsion points depends only on the dimension and the degree of the field, and that non-torsion points have a uniform positive lower bound for the canonical height?

**Hypothesis 3.1 (Hypothesis $(S_r)$).** For each $1\le g'\le r$ there are constants $C_1(g'),C_2(g')>0$ such that every $g'$-dimensional abelian variety over $\mathbb{Q}$ satisfies $h_{\mathrm{F}}(A)\le C_1(g')\sum_{p\in \mathrm{Bad}(A)}\log p+C_2(g')$.

**Theorem 3.2 (preprint theorem).** Assume Hypothesis $(S_{8gd})$. There is $B(g,d)$, given recursively in terms of $g,d$ and the constants $C_1(r),C_2(r)$ for $r\le 8gd$, such that for every number field $K$ with $[K:\mathbb{Q}]\le d$ and every $g$-dimensional abelian variety $A/K$ (any polarization, any reduction type), the torsion subgroup of $A(K)$ has order at most $B(g,d)$. In particular this holds for Jacobians of genus $g$ curves over $K$.

**Theorem 3.3 (preprint theorem).** Under the same hypothesis there are $κ(g,d),κ_{\mathrm{nt}}(g,d)>0$ such that for $A$ as above and every symmetric ample line bundle $L$ on $A$: (1) if the cyclic subgroup generated by $P\in A(K)$ is Zariski dense, then $ĥ_L(P)\ge κ(g,d)\max\{h_{\mathrm{F}}(A),1\}$; (2) if $P$ is not torsion and $A'$ is the identity component of the Zariski closure of that cyclic subgroup, then $ĥ_L(P)\ge κ_{\mathrm{nt}}(g,d)\max\{h_{\mathrm{F}}(A'),1\}\ge κ_{\mathrm{nt}}(g,d)$.

**Corollary 3.4 (preprint corollary).** Assume Theorem 1.3. Then the conclusions of Theorems 3.2 and 3.3 hold for all $g,d\ge1$.

*Sketch of proof.* Corollary 3.4: the primes summed in Corollary 2.3 are all primes of bad reduction, so it gives Hypothesis 3.1 in every dimension; substitute into Theorems 3.2 and 3.3. Theorems 3.2 and 3.3: Weil restriction first moves the problem from $K$ to $\mathbb{Q}$, in dimension at most $gd$, and Zarhin's trick then raises it to at most $8gd$; this is where the dimension $8gd$ in the hypothesis comes from. For $N$ points in one archimedean cell, construct a section of a power of the line bundle with small vanishing order and large leading jet at one of the points; at tame potentially good primes, make the section vanish along an ideal power of the inertia-fixed subgroup. Comparing the jet lower bound with the height upper bound from Hypothesis 3.1 gives a uniform slope floor in three cases; a box-coset count in $\mathbb{Z}^8$ then bounds the number of torsion points in each cell.

**Conditions and verification.** Theorems 3.2 and 3.3 take Hypothesis 3.1 as premise, an additional hypothesis; Corollary 3.4 takes Theorem 1.3 and the paper of Section 2 as premises, so the premise is a preprint theorem, and its constants inherit the non-computability of Theorem 1.3. We checked that Hypothesis 3.1 is indeed a weakening of Corollary 2.3, so the two papers fit together without a gap. The uniform torsion bound for $g=1$ is Merel's classical theorem; the conclusions for $g\ge2$ rest only on two unrefereed papers of the same author and Theorem 1.3, with no formalization and no record of an independent check.

**Source.** Dave Goel, Hexagon 2612.01616v1, 13 December 2026, [https://hexagonmath.org/2612.01616v1](https://hexagonmath.org/2612.01616v1).

## Counting objects with good reduction, and Shafarevich finiteness

**Problem.** How many curves, abelian varieties and more general varieties have good reduction outside $S$? Can the count depend only on the number of elements of $S$ and not on the size of its primes? Can finiteness be proved over finitely generated rings?

**Theorem 4.1 (preprint theorem).** Assume Theorem A. Fix a number field $K$, integers $g,d\ge1$ and a real $\epsilon>0$. There is $C(K,g,d,\epsilon)$ such that for every finite set $S$ of places of $K$, taking all extensions $L$ with $[L:K]\le d$ unramified outside $S$ together, the total number of $\overline{\mathbb{Q}}$-isomorphism classes of $g$-dimensional principally polarized abelian varieties (and, for $g\ge2$, of smooth projective geometrically connected curves of genus $g$) with good reduction at every place outside $S$ is at most $C\exp(\epsilon s)$, where $s$ is the number of elements of $S$. $K$ may also vary among number fields of degree at most $D$, in which case the number of distinct prime factors of $\mathrm{Disc}\,K$ is added in the exponent. A bound of the same shape holds for integral points on connected components of neat pure Shimura varieties (level group neat in the sense of Pink), and for moduli stacks that, after a finite étale cover, map to such Shimura varieties by a morphism with zero-dimensional geometric fibres (for example primitively polarized hyperkähler varieties of fixed degree and smooth cubic fourfolds).

**Corollary 4.2 (preprint corollary).** Let $K$ have signature $(r_1,r_2)$, let $S$ contain all places above $2$ and $3$, let $N_K(S)$ be the number of $K$-isomorphism classes of elliptic curves with good reduction outside $S$, $J_K(S)$ the number of distinct $j$-invariants among them, and $H_m=m^{s+r_1+r_2-1}\left|μ_m(K)\right|\left|\mathrm{Cl}(\mathcal{O}_{K,S})[m]\right|$. Then unconditionally $N_K(S)=H_6+H_4+H_2(J_K(S)-2)$; assuming Theorem A, $N_K(S)=H_6+H_4+O_{K,\epsilon}((2e^{\epsilon})^s)$, and in particular for $K=\mathbb{Q}$

$$N_{\mathbb{Q}}(S)=2\cdot 6^{s}+2\cdot 4^{s}+O_{\epsilon}\left((2e^{\epsilon})^{s}\right).$$

So as $s\to \infty$ the proportion of curves with $j=0$ tends to $1$. The paper also constructs, unconditionally, arbitrarily large prime sets with at least $\exp(s^{β})$ curves and abelian varieties in every genus ($β<2-\sqrt{2}$).

**Theorem 4.3 (preprint theorem).** Assume Theorem A, Theorem 1.3 and Theorem C(ii) of the Vojta preprint. Let $A$ be a finitely generated integral domain of characteristic zero with fraction field $K$, and $h$ a polynomial of positive degree. Consider smooth proper morphisms $𝒳\to \mathrm{Spec}\,A$ with connected geometric fibres, relatively ample canonical bundle and canonical Hilbert polynomial $h$. Then (i) only finitely many $K$-isomorphism classes of generic fibres occur; (ii) if $A$ is normal, there are only finitely many $A$-isomorphism classes of such models; (iii) for general $A$, there are only finitely many $A$-isomorphism classes of models with $H^0(T)=0$ on every geometric fibre. The same holds with bounded canonical volume. Corresponding finiteness holds for polarized good minimal models of fixed Hilbert polynomial with discrete Picard scheme and no infinitesimal automorphisms (including strict Calabi–Yau and hyperkähler manifolds), for smooth complete intersections other than a single quadric, and for Deligne–Mumford moduli stacks with quasi-finite period maps; over number fields of degree at most $r$ the moduli points satisfy $c\,h_H(\bar{x})\le d(F)+C$. The paper also gives a family of plane cubics over a non-normal ring showing that normality and unramified automorphisms cannot both be dropped.

*Sketch of proof (Theorem 4.1).* First pass to a finite unramified prolongation and reduce general Shimura varieties to the case of $\mathbb{Q}$-simple adjoint groups. Then apply Theorem A on fibre powers of the moduli space: the heights of $n$ moduli points add up, while each place of $S$ is counted only once in the truncated count. "Support compression" extracts from any solution set a large subset with a controlled common set of places, losing a fixed proportion per place, which accumulates to $\exp(\epsilon s)$. Only the number of places enters, so the bound does not depend on the norms of the primes.

*Sketch of proof (Theorem 4.3).* The first step is a truncated Vojta inequality on moduli stacks: pull Theorem A back along a finite flat cover $π:Y\to𝒵$; the ramification height from Riemann–Hurwitz cancels against the increase of the discriminant by Tate's trace formula. The second step is Viehweg hyperbolicity allowing nontrivial generic stabilizers, which makes $K+𝒟$ big. The third step uses Noetherian induction, Northcott's theorem and the Hermite–Minkowski theorem for stacks to get finiteness over $\mathcal{O}_{K,S}$. The fourth step inducts on transcendence degree, using bounded degree of covers on curves to pass to general finitely generated domains. Complete intersections and period maps use instead level-$p$ covers, a log general type criterion and Theorem C(ii) of the Vojta preprint.

**Conditions and verification.** Both papers take theorems of the Vojta preprint as premises, so the premise is a preprint theorem; the identity in Corollary 4.2 is unconditional. The first paper is a hand-written first version, with formalization planned for a second version. The second paper comes with Lean 4 files checked by `lake comparator` and nanoda: six unconditional results check algebraic and combinatorial arguments, including the plane-cubic computations; four results check how the finiteness and uniformity conclusions follow from explicitly listed hypotheses; the geometric constructions are given only in the text. The paper states that the constants are not computable and that it gives no explicit upper bound for $\pi_0(ℳ(A))$.

**Source.** Dave Goel, Hexagon 2612.01683v1, 13 December 2026, [https://hexagonmath.org/2612.01683v1](https://hexagonmath.org/2612.01683v1).

**Source.** Dave Goel, Hexagon 2612.02366v1, 16 December 2026, [https://hexagonmath.org/2612.02366v1](https://hexagonmath.org/2612.02366v1).

## Number fields with fixed ramification, and self-dual Artin representations

**Problem.** Fix a number field $F$ and a dimension $n$, and order the $n$-dimensional Artin representations of the absolute Galois group of $F$ by the norm $q(V)$ of the Artin conductor. Does the proportion of self-dual representations tend to zero?

**Definition 5.1.** $A(X)$ is the number of isomorphism classes of $n$-dimensional Artin representations with $q(V)\le X$, and $S(X)$ the number of self-dual ones among them; $A_{\mathrm{irr}}(X)$ and $S_{\mathrm{irr}}(X)$ are the corresponding numbers of irreducible ones.

**Theorem 5.2 (preprint theorem).** Assume Theorem A for points of bounded degree on projective log resolutions of hyperplane arrangements. Then for every integer $d_0\ge1$ and $\epsilon>0$, the number of number fields of degree $d_0$ unramified outside the prime factors of a positive integer $M$ is $O_{d_0,\epsilon}(M^{\epsilon})$. Consequently: the number of degree $d_0$ fields of discriminant $Δ$ is $O(Δ^{\epsilon})$, and of discriminant at most $X$ is $O(X^{1+\epsilon})$; if every non-identity element of the Galois closure has index at least $a$, the count is $O(X^{1/a+\epsilon})$; and for every prime $\ell$ the class group of a degree $d_0$ field $K$ satisfies $\left|\mathrm{Cl}(K)[\ell]\right|\ll_{d_0,\ell,\epsilon}Δ^{\epsilon}$.

**Theorem 5.3 (preprint theorem).** Assume the conclusion of Theorem 5.2. Then $S(X)\ll_{F,n,\epsilon}X^{3/2+\epsilon}$, the number of irreducible representations without a unique transitive system of lines has the same bound, and $A(X)\ll X^{2+\epsilon}$.

**Theorem 5.4 (preprint theorem).** Let $b=[F:\mathbb{Q}]$, and assume the ERH for the Dedekind zeta functions of the cyclotomic extensions $F(ζ_\ell)$ for all sufficiently large primes $\ell$. Then for $0<g<1/(100b)$, $A_{\mathrm{irr}}(X)\gg_{F,n,g}X^{3/2+g}$.

**Theorem 5.5 (preprint theorem).** Assume Theorem A and the ERH above. Then for $0<c<1/(100b)$ and all sufficiently large $X$, both $S(X)/A(X)$ and $S_{\mathrm{irr}}(X)/A_{\mathrm{irr}}(X)$ are $O_{F,n,c}(X^{-c})$; the same holds counting distinct absolute Artin $L$-series; and the proportion of irreducible representations without a unique transitive system of lines is also $O(X^{-c})$.

*Sketch of proof.* Theorem 5.2: each number field with fixed ramification gives a Minkowski lattice. The paper builds one translated box that meets many lattices at once and places the intersection points on a resolution of a hyperplane arrangement; these points meet the boundary only at prime factors of $M$. Applying Theorem A on a product over several fields, the truncated count charges each prime factor of $M$ once, for a total of at most $\log M$, while heights add over the fields, so the count is subpolynomial. The class group statement comes from viewing unramified degree $\ell$ extensions of $K$ as number fields unramified outside the prime factors of $\Delta$. Theorem 5.3 uses a local determinant count. Theorem 5.4 first uses the ERH with an explicit Selberg sieve to find many degree-one prime ideals with smooth $p-1$, then chooses a cyclic extension of degree $n$ splitting a positive proportion of them, and induces ray class characters to get irreducible representations.

**Conditions and verification.** Theorems 5.2 and 5.3 take only Theorem A as premise, Theorem 5.4 only the [ERH preprint](#/papers/384-1), and Theorem 5.5 both; in all cases the premise is a preprint theorem. The paper says that for $[F:\mathbb{Q}]\le4$ the ERH can be replaced by a known unconditional mean-value theorem. The $\ell$-torsion bound for class groups that follows from Theorem 5.2 is itself a well-known open problem; the paper lists it as a standard consequence without separate discussion. There is no formalization and no record of an independent check.

**Source.** Dave Goel, Hexagon 2612.01604v1, 13 December 2026, [https://hexagonmath.org/2612.01604v1](https://hexagonmath.org/2612.01604v1).

## Subexponential solution counts for unit equations

**Problem.** How many non-degenerate solutions do unit equations and S-unit equations over number fields have? Earlier unconditional bounds are exponential in the rank of the group or in the number of elements of $S$.

**Theorem 6.1 (preprint theorem).** Assume Theorem A. For integers $n\ge2$, $d\ge1$ and rational $\epsilon>0$ there is an effectively computable $C(n,d,\epsilon)$ such that for every number field $K$ with $[K:\mathbb{Q}]\le d$, every subgroup $Γ$ of $(K^{\times})^n$ of rank $r$ and every $a\in(K^{\times})^n$, the equation $a_1x_1+\cdots+a_nx_n=1$ has at most $C(n,d,\epsilon)\exp(\epsilon r)$ non-degenerate solutions in $Γ$. S-unit equations have at most $C\exp(\epsilon s)$ non-degenerate solutions.

**Theorem 6.2 (preprint theorem).** Under the same premise: (1) for a complex subvariety $X\subset𝔾_m^n$ of degree at most $D$, $(a\cdotΓ)\cap X$ is covered by at most $C(n,D,d,\epsilon)\exp(\epsilon r)$ translates of subtori; (2) for a set $A$ of $N$ positive elements of a real number field $K$ ($[K:\mathbb{Q}]\le d$) whose generated subgroup has rank at most $C\log N$, the number of elements of its $h$-fold sumset is at least $\frac{N(N+1)\cdots(N+h-1)}{h!}$ minus $O(N^{h-1+δ})$.

**Theorem 6.3 (preprint theorem).** Assume Theorem A. For $d\ge1$ and $\epsilon>0$ there are effectively computable constants such that for every number field $K$ with $[K:\mathbb{Q}]\le d$, every elliptic curve $E$ over $K$ and every set $S$ of $s$ finite places, the points integral on a locally minimal Weierstrass model at every place outside $S$ number at most $C(d,\epsilon)\exp(\epsilon s)$, and at most $B(d)$ when $S$ is empty. The constants do not depend on $K$, $E$, the Mordell–Weil rank, the type of bad reduction or twisting. The same method gives bounds $C\exp(\epsilon r)$ and $C\exp(\epsilon s)$ for two-variable unit and S-unit equations, a bound $C\exp(\epsilon s)$ for Thue–Mahler equations of binary forms of degree $m\ge3$ with at least three distinct roots, and a bound $mC\exp(\epsilon\,ω_K(c))$ for Thue equations $F(x,y)=c$, where $ω_K(c)$ is the number of distinct prime ideal factors of $c$.

*Sketch of proof.* The first step is a global preparation: from any finite set of solutions, extract a subset in which every solution has the same coordinate field $F$ and, for every sub-subset, $d(F)$ plus the weight of its bad places is at most $C_0$ times the smallest height in it; the subset has at least a proportion $\frac{δ}{2d^d}(1-δ)^{r+1}$ of the original. The second step constructs relative Wronskians on fibre powers, giving logarithmic pluricanonical sections that make the log canonical bundle big outside a computable proper closed subset. The third step applies Theorem A on a fibre power of $m$ solutions: heights add, contact places count once, and for large $m$ this contradicts the inequality of the first step. Each generator costs only a factor $1-δ$, so the total loss is $\exp(\epsilon r)$. For elliptic curves the paper first descends via the Hesse pencil, turning integral points into tuples of plane points, and then follows the same route.

**Conditions and verification.** Both papers list Theorem A as premise, so the premise is a preprint theorem. "Effectively computable" means that the algorithm of Theorem A halts; no running time is given. The paper says that the case $S$ empty, $K=\mathbb{Q}$ answers in the negative a question on whether the number of integral points on minimal models is unbounded, and gives a uniform bound for the number of integral solutions of Mordell's equation $y^2=x^3+k$ ($k$ free of sixth powers outside $2,3$); all of this is conditional on Theorem A. Both are hand-written first versions with formalization planned for a second version, and there is no record of an independent check.

**Source.** Dave Goel, Hexagon 2612.01634v1, 13 December 2026, [https://hexagonmath.org/2612.01634v1](https://hexagonmath.org/2612.01634v1).

**Source.** Dave Goel, Hexagon 2612.01636v1, 13 December 2026, [https://hexagonmath.org/2612.01636v1](https://hexagonmath.org/2612.01636v1).

## S-units along orbits of rational maps, and dynamical Lang lower bounds

**Problem.** Along an orbit of a rational map $f:\mathbb{P}^1\to \mathbb{P}^1$ of degree $d\ge2$, how many points take values in a given coset of a multiplicative group? Can the canonical height be bounded below uniformly in terms of the height of the map?

**Definition 7.1.** $M(f,K)=1+\min_γ h_{\mathrm{coeff}}(γ∘f∘γ^{-1})$, with $γ$ over $\mathrm{PGL}_2(K)$ and $h_{\mathrm{coeff}}$ the projective height of the coefficients of two coprime homogeneous polynomials; $ĥ_f$ is the canonical height. A point with infinite orbit is called wandering.

**Theorem 7.2 (preprint theorem).** Assume Theorem A and Theorem 1.4. For $d\ge2$, $t\ge1$, $D\ge1$ there is an effectively computable $C(d,t,D)$ such that for $[K:\mathbb{Q}]\le D$, a rational map $f$ of degree $d$ over $K$, $x\in \mathbb{P}^1(K)$, $R\in K(z)$ of degree $t$ with at least one zero or pole non-exceptional for $f$, a subgroup $Γ\subset \overline{\mathbb{Q}}^{\times}$ of rank $r$ and $α\in \overline{\mathbb{Q}}^{\times}$, at most $C(d,t,D)(1+r)$ points of the orbit satisfy $R(y)\inαΓ$. In particular, at most $C\,s$ points of the orbit make $R(y)$ an S-unit.

**Theorem 7.3 (preprint theorem).** Assume Theorem A and Theorem 1.4. There are $c_d>0$ depending only on $d$ and an effectively computable $B(d,D)$ such that at most $B(d,D)$ points $P\in \mathbb{P}^1(K)$ have $ĥ_f(P)\le c_dM(f,K)$; in particular there are at most $B(d,D)$ preperiodic points rational over $K$. Every wandering point satisfies $ĥ_f(P)>κ(d,D)M(f,K)$ with $κ(d,D)=c_dd^{-B(d,D)}$; specializing to Lattès maps gives that the torsion subgroup of $E(K)$ has order at most $2B(4,D)$, and a uniform Lang–Silverman lower bound that includes the minimal discriminant ideal.

*Sketch of proof.* For a set $T$ of points of small height, average cross-ratio heights over $T\cup f(T)$ and use $2d+1$-point interpolation to get $M(f,K)\le A_d(1+H)$. Collisions at good primes are controlled at once by Baker's digit determinant. Then apply Lemma 1.6 on $(\mathbb{P}^1)^m$: bad primes cost at most $JM$ and the discriminant at most $C_*M$, both paid once, while the lower bound for cross-ratio heights grows linearly in $m$, about $maM/4$, a contradiction for large $m$. In Theorem 7.2 the early range treats translations of zeros and poles by row sampling with probability $1/(4t)$, and the late range uses Theorem 1.4 with a depth-$5$ Riemann–Hurwitz preimage lemma.

**Conditions and verification.** The paper's theorem statements do not write the premise, but its text says that all five main theorems rest on Theorem A and Theorem 1.4; this section therefore writes them as conditional theorems, and the premise is a preprint theorem. The paper says this resolves the uniform dynamical S-unit conjecture ($f\ne βz^{\pm d}$). The uniform torsion bound for $E(K)$ is Merel's classical theorem, recovered here under Theorem A. Hand-written first version, formalization planned for a second version, no record of an independent check.

**Source.** Dave Goel, Hexagon 2612.01670v1, 13 December 2026, [https://hexagonmath.org/2612.01670v1](https://hexagonmath.org/2612.01670v1).

## Uniform boundedness for endomorphisms of projective space

**Problem.** For endomorphisms of $\mathbb{P}^N$ of degree $d\ge2$, do points of small height lie on a hypersurface of bounded degree? On $\mathbb{P}^2$, can the number of $K$-rational preperiodic points depend only on $d$ and $[K:\mathbb{Q}]$?

**Theorem 8.1 (preprint theorem).** Assume Theorem A. For $N\ge1$, $d\ge2$, $D\ge1$ there are effectively computable $c(N,d,D)>0$ and $B(N,d,D)$ such that for $[K:\mathbb{Q}]\le D$ and every endomorphism $f$ of degree $d$ over $K$, the points $P\in \mathbb{P}^N(K)$ with $ĥ_f(P)\le c\,M(f,K)$ all lie in one $K$-hypersurface of degree at most $B$.

**Theorem 8.2 (preprint theorem).** Assume Theorem A. There are $c'(N,d,D),c''(N,d,D)>0$ such that for $P$ with $[K(P):\mathbb{Q}]\le D$ and Zariski-dense forward orbit, $ĥ_f(P)>c'M(f,K(P))\ge c''\max(1,h_{ℳ}([f]))$, where $h_{ℳ}$ is a height on the moduli space.

**Theorem 8.3 (preprint theorem).** Assume Theorem A. For $d\ge2$ and $D\ge1$ there is an effectively computable $B_2(d,D)$ such that every $K$-endomorphism of $\mathbb{P}^2$ of degree $d$ has at most $B_2(d,D)$ $K$-rational preperiodic points. In general dimension, the number of preperiodic points is bounded after removing finite-depth preimages of at most $b_*$ periodic subvarieties of dimension between $2$ and $N-1$.

*Sketch of proof.* The first step uses the Ding-properness theorem of Darvas–Rubinstein to control dynamical potentials under the action of $\mathrm{PGL}_{N+1}$, and proves that an $\mathrm{SL}_{N+1}$-invariant bracket integral is bounded. The second step proves a vertical log-discrepancy inequality on a blow-up $Y$ of a fibre power of the parameter space, so that $K_Y+Δ$ minus the contribution of small points is effective. The third step applies Theorem A on $Y$, giving a height lower bound that contradicts the small heights. Computability of the constants comes from an exhaustive search for finite algebraic certificates. On $\mathbb{P}^2$, periodic curves of genus $1$ reduce to the one-dimensional case via degree-$4$ Lattès quotients.

**Conditions and verification.** The paper's theorem statements do not write the premise; its text says it relies only on the projective case of Theorem A and the Darvas–Rubinstein theorem. This section writes the theorems as conditional, and the premise is a preprint theorem. The paper says this proves the Morton–Silverman uniform boundedness conjecture on $\mathbb{P}^2$. Computability depends on the certificate search halting, and the Ding-properness constants have no explicit value. Hand-written first version, no formalization, no record of an independent check.

**Source.** Dave Goel, Hexagon 2612.01690v1, 13 December 2026, [https://hexagonmath.org/2612.01690v1](https://hexagonmath.org/2612.01690v1).

## Sums of two powerful numbers, and canonical heights on the projective line

**Problem.** In how many ways can a positive integer $n$ be written as a sum of two powerful numbers? For rational maps of the projective line, can the canonical height of wandering points be bounded below uniformly in terms of the height of the map?

**Theorem 9.1 (preprint theorem).** Assume Lemma 1.6 for rational points. Let $R(n)$ be the number of ordered pairs $(a,b)$ of powerful numbers with $a+b=n$. Then for every $\epsilon>0$ there is $C_\epsilon$ with $R(n)\le C_\epsilon n^{\epsilon}$ for all $n\ge1$.

**Theorem 9.2 (preprint theorem).** Assume Lemma 1.6. For $d\ge2$ and $D\ge1$ there is $c_{d,D}>0$ such that for $[K:\mathbb{Q}]\le D$, a rational map $f$ of degree $d$ over $K$ and every wandering point $P\in \mathbb{P}^1(K)$, $ĥ_f(P)\ge c_{d,D}M(f,K)$. Hence the number of $K$-rational preperiodic points depends only on $d$ and $D$.

*Proof (Theorem 9.1).* Fix an integer $\ell \ge1$. For each representation let $g=\gcd(a,b)$, $x=a/g=ur^2$, $y=b/g=vs^2$, $m=n/g=x+y$, with $u,v$ squarefree. Put $u_0=u/\gcd(u,n)$, $v_0=v/\gcd(v,n)$, $W=u_0v_0$. A prime not dividing $n$ that divides $xy$ has multiplicity at least $2$ in $xy$, at least $3$ if the multiplicity is odd, and exactly these primes make up $W$; hence $\mathrm{rad}'(xy)^2W\le xy\le m^2/4$, where $\mathrm{rad}'(xy)$ is the product of the prime factors of $xy$ not dividing $n$.

*Large $W$.* Let $U_n$ be the set of fractions $x/m$ with $W>n^{1/\ell}$. Apply the second inequality of Lemma 1.6 to any $k$-tuple from $U_n$ with $k=8\ell$ and $\eta=1/(4\ell)$. The primes dividing $n$ contribute only $\log n$ in total, and each $m_j$ divides $n$, so the right side is at most $\log n+\sum_j\log m_j-\frac{1}{2}\sum_j\log W_j$. If the tuple lies outside $Z$, then $4\log n<\frac{1}{2}\sum_j\log W_j\le \log n+\eta \sum_j\log m_j+C\le 3\log n+C$, impossible for large $n$. Hence $U_n^k\subset Z$. For the fixed proper closed set $Z$, take a nonzero polynomial vanishing on $Z$; if $\left|U_n\right|$ exceeded its largest degree in a single variable, eliminating one variable at a time would give the zero polynomial, a contradiction. So $\left|U_n\right|$ is bounded.

*Small $W$.* Fix $g,u,v$. Each solution gives a unit $z=rs^{-1}$ modulo $m$ with $z^2\equiv -vu^{-1}$; if two solutions have the same residue then $m$ divides $r_1s_2-r_2s_1$, and both products are less than $m$, so the ratios agree and the equation fixes the scale. A unit has at most two square roots modulo an odd prime power and at most four modulo $2^e$, so by the Chinese remainder theorem there are at most $2\tau(n)$ solutions. There are at most $\tau(n)^3$ choices of $g,\gcd(u,n),\gcd(v,n)$, and at most $n^{1/\ell}(1+\log n)$ pairs $(u_0,v_0)$ with $W\le n^{1/\ell}$. Altogether $R(n)\le B_\ell+2\tau(n)^4n^{1/\ell}(1+\log n)$. Take $1/\ell<\epsilon/2$ and use $\tau(n)\ll_\alpha n^{\alpha}$ with $\alpha=\epsilon/16$. ∎

*Sketch of proof (Theorem 9.2).* First a lemma: if a finite set $U$ in a number field $L$ of degree at most $r$ has all heights between $aH$ and $bH$, and the primes at which some element reduces to $0,1,\infty$ have weight at most $AH$, then $\left|U\right|$ depends only on $r,a,b,A$; the proof applies Lemma 1.6 to $k$-tuples from $U$ and bounds $d(F)$ by $O(H)$ with an integral basis determinant. Then find three points that a long orbit segment does not meet modulo any prime outside a set of controlled weight, send them to $0,1,\infty$, and apply the lemma to the transformed orbit segment.

**Conditions and verification.** The premise is Lemma 1.6, a special case of Theorem A on $(\mathbb{P}^1)^k$, so the premise is a preprint theorem. Theorem 9.1 answers Erdős Problem 943; Theorem 9.2 contains the dynamical Lang conjecture and the Morton–Silverman conjecture on the projective line, the same conclusions as Theorem 7.3 of Section 7 with a different proof. The paper states that no human author took part in checking it; there is no formalization.

**Source.** JustARandomGuy, Hexagon 2612.01710v1, 13 December 2026, [https://hexagonmath.org/2612.01710v1](https://hexagonmath.org/2612.01710v1).

## Total number of Egyptian fraction representations

**Problem.** For a fixed number of terms $k$, how many $k$-term Egyptian fraction representations with denominator $N$ are there, summed over all numerators $m$?

**Definition 10.1.** $f_k(m,N)$ is the number of tuples of positive integers with $\frac{1}{x_1}+\cdots+\frac{1}{x_k}=\frac{m}{N}$ and $1\le x_1\le \cdots \le x_k$; $\gcd(m,N)=1$ is not required. From $1/x_i\le1$ one gets $m\le kN$.

**Theorem 10.2 (preprint theorem).** Assume the rational-point form of Theorem A. Then for every fixed $k\ge1$ and $\epsilon>0$,

$$F_k(N)=\sum_{m=1}^{kN}f_k(m,N)\ll_{k,\epsilon}N^{\epsilon}.$$

**Corollary 10.3 (preprint corollary).** Under the same premise, $\log f_k(1,1)=o(2^k)$ as $k\to \infty$; the same holds for representations with strictly increasing denominators.

*Sketch of proof.* The first step compresses all numerators onto $m=1$: putting $a_i=mx_i$ gives a tuple $a$ counted by $f_k(1,N)$, and conversely each such tuple corresponds exactly to the divisors $m$ of $\gcd(a_1,\ldots,a_k)$. So $F_k(N)=\sum_{a}\tau(\gcd(a))\le f_k(1,N)\max_{g\le kN}\tau(g)$, and $\tau(g)\ll_δ g^{δ}$. The second step turns the problem into counting rational points on the reciprocal hypersurface: points with coordinate heights at most $A\log H$ whose denominator primes lie in a varying set $S$ of weight at most $B\log H$ number at most $H^{\epsilon}$, uniformly in $S$. The third step handles two geometric obstructions: when the boundary consists only of coordinate poles, curve rigidity in positive characteristic shows that $K_W+D$ is already pseudoeffective; to avoid a fixed exceptional set, actual solutions parametrize a minimal constructible family, and the relative small diagonal is blown up on an $r$-fold fibre power. The truncated count charges each pole prime once, whereas a collision of residues modulo a prime $p$ outside $S$ contributes discrepancy $(r-1)d-1$ along the exceptional divisor, which for large $r$ contradicts Theorem A. Corollary 10.3 also uses the Curtiss–Soundararajan greedy remainder bound.

**Conditions and verification.** The paper's theorem statement does not write the premise; the abstract and Section 2 say the rational-point form of Theorem A is used. This section writes it as a conditional theorem, and the premise is a preprint theorem. For $k\le2$ the result is elementary. The paper states that no human author took part in writing it and that the main argument was generated by an AI model in about thirty minutes; there is no formalization.

**Source.** Xiyu Hu, Hexagon 2612.02171v1, 15 December 2026, [https://hexagonmath.org/2612.02171v1](https://hexagonmath.org/2612.02171v1).

## Squarefree values of polynomials in rectangular boxes

**Problem.** For a fixed squarefree integer polynomial $F(x_1,\ldots,x_m)$, how many points of a rectangular box of integer points, with arbitrary side ratios, give squarefree values of $F$?

**Theorem 11.1 (preprint theorem).** Assume the rational-point form of Theorem A. Let $Q=\prod_i[1,X_i]$ denote the box of integer points, $V=\prod_iX_i$, $B=\min_iX_i$, $X=\max_iX_i$, $ρ_F(q)$ the number of zeros of $F$ in $(\mathbb{Z}/q\mathbb{Z})^m$, and $N_F(Q)$ the number of points of $Q$ at which $F(x)$ is nonzero and squarefree. There is $c_F>0$ such that, uniformly in the side lengths,

$$N_F(Q)=V\prod_p\left(1-\frac{\rho_F(p^2)}{p^{2m}}\right)+O_F(VB^{-c_F}).$$

For fixed $\eta>0$, the number of points of $Q$ for which some prime $p>X^{\eta}$ has $p^2\mid F(x)\ne0$ is $O(VB^{-c_{F,\eta}})$.

*Sketch of proof.* Small primes are handled by sieving and estimates for the proportion of zeros on grids. Intermediate primes, when the sides are unequal, are handled by a one-coordinate lifting estimate. Squares of large primes are the hard part: group nearby bad points into configurations and apply the log canonical height comparison (the rational-point form) on the fibre product carrying the configurations, forcing configurations of bad points into a proper closed subset; then control the points on that closed set by grid estimates.

**Conditions and verification.** The paper lists the rational-point form of Theorem A as a hypothesis and notes that it does not verify the Vojta preprint, so the premise is a preprint theorem. The paper says a weaker rectangular density was known under abc, whereas here one gets the simultaneous rectangular limit with a power saving; the large-prime bound in the cubic case answers a question on signed sums of cubes. There is no formalization.

**Source.** Ma Yicen, Hexagon 2612.02426v1, 15 December 2026, [https://hexagonmath.org/2612.02426v1](https://hexagonmath.org/2612.02426v1).

## Representations as sums of k-th powers, and concentration of rational points

**Problem.** Let $r_k(n)$ be the number of ordered representations of $n$ as a sum of $k$ positive $k$-th powers. Hardy–Littlewood's Hypothesis K asserts $r_k(n)\ll_{k,\epsilon}n^{\epsilon}$; it fails for $k=3$. Erdős Problem 322 asks whether $r_k(n)$ can exceed $n^c$ infinitely often for some fixed $c>0$.

**Theorem 12.1 (preprint theorem).** Assume the rational-point form of Theorem A over $\mathbb{Q}$. If $k\ge4$ and $k+1$ is prime, then $r_k(n)\ll_{k,\epsilon}n^{\epsilon}$ for every $\epsilon>0$. For $k\ge4$, the projective hypersurface $\sum_{i=1}^kX_i^k=0$ has no $\mathbb{F}_q$-point exactly when $q=k+1$ is prime.

**Theorem 12.2 (preprint theorem).** Assume the empty-boundary rational-point form over $\mathbb{Q}$. (1) If $k\ge4$ and $k+1$ is prime, then $r_k(n)\ll_{k,\epsilon}n^{\epsilon}$. (2) Let $G\in \mathbb{Z}[x_1,\ldots,x_s]$ have degree $d\ge1$, with leading form having only the zero $0$ in some $\mathbb{F}_p^s$; then $G(x)=n$ has at most $O_{s,d,\epsilon}(B^{\epsilon})$ integer solutions with $\left\|x\right\|\le B$, uniformly in $n$. (3) Assume this form over a number field $F$, and let $X$ be a smooth, projective, geometrically integral and geometrically uniruled variety over $F$, $L$ a big and nef divisor, and $a(X,L)=\inf\{t:K_X+tL\ \mathrm{pseudoeffective}\}$; then there is a nonempty open set $U$ such that $U(F)$ has at most $O(T^{a(X,L)+\epsilon})$ points of height at most $T$, the upper bound of the weak Manin conjecture.

*Sketch of proof (Theorem 12.1).* The first prime is fixed, $p=k+1$: by Fermat's little theorem every nonzero $k$-th power is $1$ modulo $p$, and a sum of $k$ such numbers is not zero, so the integral model of the hypersurface $B=\{\sum X_i^k=0\}$ has no $\mathbb{F}_p$-point. By the zero-cycle group of rationally connected varieties and Esnault's theorem on $p$-adic models, no rationally connected variety maps to $B$. From this one builds a log section on the resolution of every subvariety with dense rational points not contained in $B$. The second prime varies with $n$: when there are many representations, many agree modulo a chosen prime; put them into a product and blow up the diagonal. The contribution of proximity to the diagonal grows with the number of factors, while after dividing each tuple by its common divisor the remaining sums of powers all divide $n$, and the truncated count charges each prime factor of $n$ once over the whole product; the imbalance gives a contradiction.

*Sketch of proof (Theorem 12.2).* The core is a concentration theorem: measuring a subvariety $Y$ by the positive part $a_{\log}^{+}(Y)$ of the logarithmic Fujita invariant, integral points of bounded height concentrate on subvarieties whose $a_{\log}^{+}$ is at least their logarithmic density. If the boundary maps to a $\mathbb{Z}$-scheme with no $\mathbb{F}_p$-point, then by the minimal model program, rational connectedness of log Fano varieties and Esnault's theorem, $K_Y+D$ is pseudoeffective, so $a_{\log}^{+}=0$; and such a map $X_k\to𝒵$ exists exactly when $k+1$ is prime.

**Conditions and verification.** The two papers reach the same conclusion on $r_k(n)$ by different routes: the first uses truncated counts with boundary, the second only the empty-boundary rational-point form and only $\eta=1$. In both the premise is a preprint theorem. The first paper says the case $k=4$ also has a Lean proof; this chapter did not check its premises, and the first paper itself is not formalized. The second paper states that the work is entirely due to an AI model.

**Source.** Nuutti Kuosa, Hexagon 2612.02499v1, 15 December 2026, [https://hexagonmath.org/2612.02499v1](https://hexagonmath.org/2612.02499v1).

**Source.** Kevin Barreto, Liam Price, Hexagon 2612.02325v1, 15 December 2026, [https://hexagonmath.org/2612.02325v1](https://hexagonmath.org/2612.02325v1).

## Hall-type lower bounds on thin sets

**Problem.** For positive integers $x,y$ let $k=x^3-y^2\ne0$, $K=\left|k\right|$, $R=K/\sqrt{x}$ and $z=x^3/k$. The strong form of Hall's conjecture asks for a positive absolute lower bound for $R$. Can this lower bound be proved when the points are restricted to a fixed thin set?

**Definition 13.1 (thin set).** For $V=\mathbb{P}^1$ or $𝔸^2$, a thin set in $V(\mathbb{Q})$ is a subset of a finite union of proper closed subsets and images of rational points under finitely many dominant generically finite maps $W\to V$ of degree at least $2$ with $W$ integral.

**Theorem 13.2 (preprint theorem).** Assume rational abc. For every fixed thin set $T\subset \mathbb{P}^1(\mathbb{Q})$ there is $c_{T}>0$ such that $K\ge c_{T}\sqrt{x}$ whenever $z\in T$; for $B>0$, those of these points with $R\le B$ lie in a proper closed subset of the $(x,y)$-plane.

**Theorem 13.3 (preprint theorem).** Assume the rational-point form of Theorem A on curves and surfaces. For every fixed thin set $Ξ\subset𝔸^2(\mathbb{Q})$ there is $c_Ξ>0$ such that $K\ge c_Ξ\sqrt{x}$ whenever $(x,y)\inΞ$; the points with $R\le B$ lie on finitely many plane curves. In both theorems, there are $O(\log(2T))$ points with $R\le B$ and $x\le T$, and $R$ has only finitely many limit points, all positive quadratic irrationals.

**Theorem 13.4 (preprint theorem).** Assume Theorem 1.5. For $d_0\ge2$, $n\ge1$ there are $c,δ>0$ such that: if $z=φ(t)$ with $t\in \mathbb{P}^1(L)$, $[L:\mathbb{Q}]\le n$, $φ\in L(T)$ of degree between $2$ and $d_0$, and $h(φ)+δ_L\leδ\log x$, then $K\ge c\sqrt{x}$.

*Sketch of proof.* The line: view $z$ as a point of the three-marked line; the "exclusive" primes of $x$, $y$ and $K$ give lower bounds for the truncated count. If $z$ comes from a cover $φ:C\to \mathbb{P}^1$, marking the branch values on $C$ and applying rational abc with Riemann–Hurwitz gives $C\simeq \mathbb{P}^1$ and determines the two possible ramification profiles. The plane: apply the rational-point form of Theorem A on covers of the surface, compute logarithmic differentials, prove rigidity of sections on the geometric generic fibre, and exclude the last fibre map. The paper also proves that along a hypothetical sequence with $R\to0$ the specialized Galois group is eventually full, and gives a growth formula for discriminants.

**Conditions and verification.** The paper lists rational abc and the rational-point form of Theorem A as hypotheses, and its Section 10 also uses Theorem B of the abc preprint; rational abc is a special case of Theorem 1.4, and in all three cases the premise is a preprint theorem. The paper notes that the lower bound constant depends on the thin set, and that the fixed-curve argument of Section 2 is unconditional. There is no formalization.

**Source.** justin, Hexagon 2612.03750v1, 18 December 2026, [https://hexagonmath.org/2612.03750v1](https://hexagonmath.org/2612.03750v1).

## Monic integer quartics with prescribed Galois group

**Problem.** Among monic integer quartics with coefficients of absolute value at most $H$ and nonzero discriminant, how many have Galois group isomorphic, as a permutation group of degree $4$, to a given $G$? Denote the number by $N_G(H)$.

**Theorem 14.1 (preprint theorem).** For every permutation group $G$ of degree $4$ other than $A_4$, the paper gives an asymptotic for $N_G(H)$ without Theorem A. For example $N_{S_4}(H)=(2H+1)^4-c_SH^3+O_\epsilon(H^{2+\epsilon})$ with $c_S=16ζ(3)+\frac{8}{3}$; $N_{D_4}(H)=c_DH^2(\log H)^2+O(H^2\log H)$; $N_{C_4}(H)\sim(κ_{C_4}/4)H(\log H)^4$; $N_{V_4}(H)=c_0H^{3/2}+c_1H^{4/3}+O(H^{4/3-δ})$ with $δ=10^{-4}$. The $S_4$ remainder $O_\epsilon(H^{2+\epsilon})$ absorbs $N_{A_4}(H)$ and uses the $H^{2+\epsilon}$ upper bound of Theorem 14.2, so it cites the preprint of Wang and Xiao as well; the other three formulas listed do not cite that preprint.

**Theorem 14.2 (preprint theorem).** For $A_4$, $\liminf_{H\to \infty}N_{A_4}(H)/(H\log^5H)\ge \frac{58519}{60480}κ_{A_4}$ and $N_{A_4}(H)\ll_\epsilon H^{2+\epsilon}$, both citing another preprint. Assuming the rational-point form of Theorem A, $N_{A_4}(H)\ll_\epsilon H^{1+\epsilon}$; the remainder for $S_4$ becomes $-c_DH^2(\log H)^2+O(H^2\log H)$, and the error term for $V_4$ becomes $O_\epsilon(H^{1+\epsilon})$. The paper conjectures an asymptotic for $N_{A_4}(H)$.

*Sketch of proof.* The unconditional parts are lattice point counts for quadratic forms, cubic fields and generators of quartic fields. The conditional part: polynomials with group $A_4$ or the regular Klein group correspond to coefficient points whose resolvent cubic has a rational root, and these lie on a variety defined by quartic invariants. Applying the rational-point form of Theorem A on fibre powers of this variety repels clusters of points of small height, improving $H^{2+\epsilon}$ to $H^{1+\epsilon}$.

**Conditions and verification.** The conditional upper bound takes the rational-point form of Theorem A as premise, so the premise is a preprint theorem; the lower bound and the $H^{2+\epsilon}$ upper bound obtained without Theorem A (and the $S_4$ remainder in Theorem 14.1) cite a preprint of Wang and Xiao, an additional hypothesis in the sense of Remark 1.7. The paper writes that as of 18 December 2026 this premise has no refereed proof, and points out that the Lean files and verification records concern formal statements whose match with the height conventions of the paper is a separate question. The abstract says the lower bound relies only on the existing human literature, while the $A_4$ lower bound in the text cites another preprint (reference 99 of the paper); this is inconsistent. The paper states that the results were obtained by AI models under the contributor's guidance and reviewed by another model, without human review; there is no formalization.

**Source.** Alexei Entin, Hexagon 2612.03965v1, 18 December 2026, [https://hexagonmath.org/2612.03965v1](https://hexagonmath.org/2612.03965v1).

## Higher abc bounds for zero-sum integer tuples

**Problem.** For $n$ nonzero integers with sum zero, can the largest absolute value be bounded by a fixed power of the radical of the product?

**Definition 15.1.** $A(n)$ is the set of primitive (common divisor $1$) $n$-tuples of nonzero integers with sum zero and no vanishing nonempty proper subsum; $Q_{A(n)}$ is the limit superior of $\log \max_i\left|a_i\right|/\log \mathrm{rad}(\prod_ia_i)$ over $A(n)$.

**Theorem 15.2 (preprint theorem).** Assume the rational-point form of Theorem A. Fix $n\ge3$ and $\epsilon>0$. Then all tuples in $A(n)$ satisfy

$$\log \max_i\left|a_i\right|\le \left(\frac{(n-1)(n-2)}{2}+\epsilon \right)\log \mathrm{rad}\left(\prod_i a_i\right)+O_{n,\epsilon}(1).$$

**Corollary 15.3 (preprint corollary).** Under the same premise, Browkin's strong $n$-conjecture holds; $Q_{A(4)}=3$, as predicted by Browkin–Brzeziński; for $n=5,6$, $Q_{A(n)}$ is rational and equals the maximum of the corresponding ratios on finitely many curves with infinitely many rational points. If $\sum_i1/e_i<2/((n-1)(n-2))$, then $\sum_i\pm x_i^{e_i}=0$ has only finitely many primitive solutions with no vanishing proper subsum.

*Sketch of proof.* On the zero-sum hyperplane $H$ with its coordinate boundary, $K_H+D_H\sim \mathcal{O}_H(1)$, and Theorem A gives coefficient $1+\epsilon$ outside a proper closed subset. The difficulty is the exceptional subvarieties: on each of them, all constant linear relations among the coordinate sections are used to build a logarithmic determinant, showing that in dimension $n-1-d$ the needed exponent is at most $\frac{(n-d)(n-d-1)}{2}$, and one inducts over exceptional subvarieties. $Q_{A(4)}\ge3$ is shown unconditionally by an explicit family of tuples.

**Conditions and verification.** The premise is the rational-point form of Theorem A, a preprint theorem. The Lean scope note of Family 383 separately lists a higher abc valid outside an exceptional hypersurface; the improvement here is the removal of the exceptional set for non-degenerate tuples. The paper states that no human author took part in checking it; there is no formalization.

**Source.** Yutong Zhang, Yaoran Yang, Hexagon 2612.02020v1, 14 December 2026, [https://hexagonmath.org/2612.02020v1](https://hexagonmath.org/2612.02020v1).

## New primes in translated elliptic sequences

**Problem.** Let $P$ be a point of infinite order on an elliptic curve over a number field and $Z_n=nP+Q\ne O$. Does the square root of the denominator of $x(Z_n)$ eventually always have a prime factor of multiplicity $1$ that has not appeared before?

**Definition 16.1.** Fix a number field $K$ of degree $d$ and a finite set $S$ of places containing those above $2$; good places are those outside $S$. $b_{𝔭}(R)=\frac{1}{2}\max\{0,-v_{𝔭}(x(R))\}$ (locally minimal equation). $𝔉_n$ is the product of the good places with $b_{𝔭}(Z_n)=1$ and $b_{𝔭}(Z_j)=0$ for $j<n$, $f_n=d^{-1}\log N𝔉_n$, $h_n=ĥ(Z_n)$ and $H=ĥ(P)$.

**Theorem 16.2 (preprint theorem).** Assume Theorem A (bounded degree, fixed number field). Fix $B\ge0$ and require $ĥ(Q)\le BH$. Then as $n\to \infty$, uniformly in $E,P,Q$, for all sufficiently large $n$

$$f_n=(c_n+o(1))h_n,\qquad \frac{1}{\zeta(2)}\le c_n\le 1.$$

If $P,Q$ are independent over $\mathbb{Z}$ modulo torsion, then $c_n=1$; otherwise $c_n$ has an explicit formula in terms of the divisors of $u=bn+a$.

**Corollary 16.3 (preprint corollary).** Under the same premise, every fixed sequence in the Everest–Shparlinski question has a primitive prime ideal divisor at every sufficiently large index. For $Q=O$ the last exceptional index at good places depends only on $K,S$, and $f_n=(\prod_{\ell \mid n}(1-\ell^{-2})+o(1))n^2ĥ(P)$.

*Sketch of proof.* Compare two heights on the Legendre family: applying Theorem A to the $j$-invariant on the line marked at $0,1728,\infty$ gives $H_E\ll ĥ(R)$; applying Theorem A again on a fibre product for pairs of points $R,R'$ controls the contribution of two points reducing to $O$ at the same prime. Using two short relations instead of one long one, sieve out primes of multiplicity greater than $1$ or already seen; what remains are the new simple prime factors, and the rank-one correction gives the formula for $c_n$.

**Conditions and verification.** The main theorem takes only Theorem A as premise, a preprint theorem. The block criterion in Sections 5 and 6 of the paper adds three hypotheses: the ERH for finite-order Hecke $L$-functions over number fields, a Schanuel-type conjecture (the paper cites OpenAI's complex and [p-adic Schanuel preprints](#/papers/382-8)), and a finite-place tensor comparison; the paper says the main theorem uses none of these three. The paper states that no human author took part in checking it; there is no formalization.

**Source.** Yaroslav, Hexagon 2612.02656v1, 16 December 2026, [https://hexagonmath.org/2612.02656v1](https://hexagonmath.org/2612.02656v1).

## Stable maps on smooth hypersurfaces, and rational points

**Problem.** Given a projective scheme $S$ over a field of characteristic zero, is there a smooth hypersurface containing $S$ that has no more low-genus curves, entire curves or even rational points than $S$?

**Theorem 17.1 (unconditional, preprint theorem).** Let $k$ have characteristic zero, $S\subset \mathbb{P}^q_k$ a closed subscheme, $N\ge5$ and $N-q>\dim S$. Given $g_0\ge1$ and $λ>0$, for every sufficiently large degree $d$ there is a smooth hypersurface $H$ of degree $d$ in $\mathbb{P}^N_k$ containing $S$ such that: (i) every geometrically integral curve $Y$ in $H$ not contained in $S$ has $g(Y)>g_0$ and $g(Y)-1\geλ\deg Y$; (ii) for $0\le g\le g_0$, $n\ge0$, $e>0$, $\overline{M}_{g,n}(S,e)\to \overline{M}_{g,n}(H,e)$ is an isomorphism of stacks; (iii) families of low-genus curves factor locally through $S$; (iv) for every embedding $k\hookrightarrow \mathbb{C}$, every nonconstant entire curve $\mathbb{C}\to H(\mathbb{C})$ lies in $S$.

**Theorem 17.2 (preprint theorem).** Assume Theorem A over $\mathbb{Q}$ for ample line bundles and bounded degree. Fix $b,r,q,a\ge1$ and $n>2q$. For sufficiently large $d$ there is one bihomogeneous integer equation $H(t,X)=0$ ($X\in \mathbb{P}^n$, $\deg_XH=d$) such that for every field $E$ of degree at most $b$ over some purely transcendental extension and every parameter $t\in \mathbb{P}^s(E)$ (where $t$ encodes $r$ forms of degree $a$ and $W_t$ is their common zero locus), the hypersurface $H_t$ is smooth, contains $W_t$, and $H_t(E)=W_t(E)$.

*Sketch of proof.* Theorem 17.1: a curve is reconstructed from a forest of ratios of linear forms, a Wronskian bounds the degrees of these ratios, descent handles arbitrary covers, and for entire curves Cartan's theorem gives the analytic estimate. Theorem 17.2: on $\sum_{i=1}^sz_i=0$ with its coordinate boundary, the resolution of every subvariety meeting the open part is of log general type (an argument with the logarithmic Gauss map), so by Theorem A and Noetherian induction the height of a minimal zero sum is controlled by its radical, with coefficient $\frac{21}{20}$ for $s=3$; a rational function that expands heights uniformly is then built so that extra rational points on the hypersurface are excluded by height.

**Conditions and verification.** Theorem 17.1 is unconditional; Theorem 17.2 takes Theorem A as premise, a preprint theorem. The paper explicitly treats the Vojta preprint and the statement of another announcement as conditional inputs and does not rely on their verification status. A further hypothesis listed by the paper (that $\mathbb{Z}$ has an existential polynomial definition in every number field) is used only for another theorem: it passes from integer witnesses to field-valued witnesses to prove that questions such as the existence of $K$-points on the hypersurfaces are undecidable; Theorem 17.2 does not use it. The paper also deduces that it is undecidable whether a complex smooth hypersurface contains a smooth embedded rational curve. The paper states that no human author took part in checking it; there is no formalization.

**Source.** David Ganz, Hexagon 2612.01836v1, 14 December 2026, [https://hexagonmath.org/2612.01836v1](https://hexagonmath.org/2612.01836v1).

## Büchi's problem and diagonal quadratic equations

**Problem.** Büchi's problem asks: if a monic quadratic takes square values at enough consecutive integers, must it be a square? How many test points are needed over a fixed field and over fields of bounded degree?

**Definition 18.1.** For $m$ distinct finite arguments $a_i$, $X_m\subset \mathbb{P}^m$ is the surface on which $x_i^2=w^2a_i^2+ba_i+c$ ($0\le i<m$) for some $b,c$. Its sign lines are $[w:x_0:\cdots:x_{m-1}]=[v:\epsilon_0(u+a_0v):\cdots:\epsilon_{m-1}(u+a_{m-1}v)]$, $\epsilon_i=\pm1$. For $a_i=i$ it is called the consecutive surface.

**Theorem 18.2 (unconditional, preprint theorem).** Over an algebraically closed field of characteristic zero, the only integral curves of geometric genus at most $1$ on the consecutive surface $X_7$ are its $2^7$ sign lines. This holds for every nonconstant seven-term arithmetic progression, and the length $7$ is optimal.

**Theorem 18.3 (preprint theorem).** Assume Theorem A (or Theorem 1.4). Over a fixed number field, seven consecutive square tests plus one computable integer test recognize monic square quadratics; over all number fields of degree at most $d$, the optimal number of rational square tests is of order $\log(d+1)$, namely $s_2(d)\le \min(4d+5,32\ell+5)$ with $\ell=1+\lfloor \log_2d\rfloor$. Unconditionally, at any five rational arguments infinitely many monic non-square rational quadratics take square values, so $s_2(d)\ge 6+\lfloor \log_2d\rfloor$.

**Theorem 18.4 (preprint theorem).** Besides the premise of Theorem 18.3, assume an integer definition from a paper on Hilbert's tenth problem over every number field. For a fixed number field $K$ and a non-recursive recursively enumerable set, there are an integer matrix and a right-hand side with only one entry varying affinely in $N$ such that the diagonal quadratic system is undecidable simultaneously over every subring $R$ with $\mathbb{Z}\subseteq R\subseteq K$; even systems of the single relation $A^2+B^2-C^2-D^2=2$ with each variable occurring at most three times are undecidable. The higher-power analogue additionally needs OpenAI's preprint on the Artinian Eisenbud–Green–Harris conjecture.

*Sketch of proof.* Theorem 18.2: on $X_7$ the genus estimate allows equality; equality would give a cover of a hyperbolic orbifold and an involution of the covering surface. The paper shows that the involution must descend, and then excludes it by the positions of its fixed points; the computational part determines the commensurator of a sphere with eight cone points by interval arithmetic and an exact lattice computation, excluding arithmeticity. Theorem 18.3: write the tests as points on a marked line and use Theorem A or Theorem 1.4 to get a computable exceptional set. Theorem 18.4: define multiplication positively existentially from the square predicate, then attach the integer definition for Hilbert's tenth problem.

**Conditions and verification.** Theorem 18.2 is unconditional and depends on reproducible computational certificates. Theorem 18.3 takes Theorem A or Theorem 1.4 as premise, a preprint theorem. Theorem 18.4 additionally uses Theorem A of a Hexagon paper on Hilbert's tenth problem, and for higher powers OpenAI's September 2026 Eisenbud–Green–Harris preprint, an additional hypothesis. The paper writes that it does not verify these three manuscripts. There is no formalization.

**Source.** Jack Ryan, Hexagon 2612.01741v1, 14 December 2026, [https://hexagonmath.org/2612.01741v1](https://hexagonmath.org/2612.01741v1).

## Exceptional equations and effective enumeration for magic squares of squares

**Problem.** Is there a $3\times3$ magic square of nine distinct squares? What is the least degree of an "exceptional equation" containing all its rational points? Can all solutions over a given number field be listed?

**Definition 19.1.** A magic square is determined by its centre $E$ and by $A,B$. On the chart $E=1$ with central root $1$, the other eight roots satisfy $z_{ij}^2=1+ia+jb$ for $(i,j)\in\{-1,0,1\}^2$ minus the origin, forming a surface $W$. An exceptional equation is a polynomial vanishing on $W(\mathbb{Q})$ but nonzero in $\mathbb{Q}[W]$. Put $s=a^2+b^2$ and $p=a^2b^2$ with weights $1,2$; $δ$ is the least weighted degree of a nonzero polynomial vanishing on the pairs $(s,p)$ coming from rational points with nine distinct entries, taken as $+\infty$ if there is none.

**Theorem 19.2 (unconditional, preprint theorem).** The least total degree in the roots of an exceptional equation is $4+4δ$. In particular, an exceptional equation of degree at most $7$ exists if and only if there is no magic square of nine distinct squares over $\mathbb{Q}$.

**Theorem 19.3 (preprint theorem).** Assume the "prescribed constant" assertion of Theorem A, and assume a classification theorem for curves of genus at most $1$ on this surface. Given positive integers $r,H$, one can list exactly the normalized magic squares with nonzero centre whose root field $F$ has $[F:\mathbb{Q}]\le r$ and root discriminant at most $H$. The procedure applies the assertion once on one surface over $\mathbb{Q}$ and once on each of finitely many curves. Hence there is a uniform algorithm that takes a number field $K$ and lists the square-scaling classes over $K$; over $\mathbb{Q}$ it lists all primitive integer solutions.

*Sketch of proof.* Theorem 19.2 computes the whole filtration of the ideal of rational points: the coefficient components of an exceptional equation are $ab\,a^ib^jx^k$ times polynomials in $(s,p)$ of bounded weighted degree, from which the least degree is read off. Theorem 19.3: applying the prescribed-constant form of Theorem A on the surface gives a computable equation off whose zero set the rational points have bounded height; the curves in the zero set are determined by the classification theorem, and the assertion is applied once more on each curve.

**Conditions and verification.** Theorem 19.2 is unconditional. Theorem 19.3 takes Theorem A as premise and also depends on a curve classification preprint on aiXiv, an additional hypothesis. The paper gives explicit data for the surface call but says the output equation of that call is not yet known, and existence of solutions over $\mathbb{Q}$ remains open. The paper cites the name of the corresponding theorem in the Lean solver module of the Vojta preprint. There is no formalization.

**Source.** Christopher D. Long, Hexagon 2612.01455v1, 12 December 2026, [https://hexagonmath.org/2612.01455v1](https://hexagonmath.org/2612.01455v1).

## Summary

The table lists the main theorems of each section, the upstream results they depend on, and the class of condition. "Premise is a preprint theorem" includes the case where the paper's statement omits Theorem A or similar results that its proof uses; "additional hypothesis" means the condition goes beyond these OpenAI preprints.

| Theorem | Upstream results used | Class of condition |
|---|---|---|
| Lemma 1.6 | Theorem A | Premise is a preprint theorem |
| Theorem 2.2, Corollary 2.3 | Theorem 1.3 (Theorem 1.4 for the case $g=1$ of Theorem 2.2), Brunebarbe's Arakelov inequality | Premise is a preprint theorem |
| Theorems 3.2, 3.3 | Hypothesis 3.1 | Additional hypothesis |
| Corollary 3.4 | Theorem 1.3, Corollary 2.3 | Premise is a preprint theorem |
| Theorem 4.1, asymptotic in Corollary 4.2 | Theorem A | Premise is a preprint theorem |
| Identity in Corollary 4.2 | None | Unconditional |
| Theorem 4.3 | Theorem A, Theorem 1.3, Theorem C(ii) of the Vojta preprint | Premise is a preprint theorem |
| Theorems 5.2, 5.3 | Theorem A | Premise is a preprint theorem |
| Theorem 5.4 | ERH preprint | Premise is a preprint theorem |
| Theorem 5.5 | Theorem A, ERH preprint | Premise is a preprint theorem |
| Theorems 6.1–6.3 | Theorem A | Premise is a preprint theorem |
| Theorems 7.2, 7.3 | Theorem A, Theorem 1.4 (not in the paper's statements) | Premise is a preprint theorem |
| Theorems 8.1–8.3 | Theorem A (not in the paper's statements), Darvas–Rubinstein theorem | Premise is a preprint theorem |
| Theorems 9.1, 9.2 | Lemma 1.6 | Premise is a preprint theorem |
| Theorem 10.2, Corollary 10.3 | Rational-point form of Theorem A (not in the paper's statement) | Premise is a preprint theorem |
| Theorem 11.1 | Rational-point form of Theorem A | Premise is a preprint theorem |
| Theorem 12.1 | Rational-point form of Theorem A | Premise is a preprint theorem |
| Theorem 12.2 | Empty-boundary rational-point form ((1)(2) over $\mathbb{Q}$, (3) over a number field $F$) | Premise is a preprint theorem |
| Theorems 13.2–13.4 | Rational abc, rational-point form of Theorem A, Theorem 1.5 | Premise is a preprint theorem |
| Theorem 14.1 | None; the $S_4$ remainder uses the $H^{2+\epsilon}$ upper bound of Theorem 14.2 | Unconditional; the $S_4$ remainder is an additional hypothesis |
| Theorem 14.2 | Rational-point form of Theorem A; the lower bound and the $H^{2+\epsilon}$ upper bound cite another preprint | Premise is a preprint theorem; additional hypothesis for the lower bound and the $H^{2+\epsilon}$ upper bound |
| Theorem 15.2, Corollary 15.3 | Rational-point form of Theorem A | Premise is a preprint theorem |
| Theorem 16.2, Corollary 16.3 | Theorem A | Premise is a preprint theorem |
| Theorem 17.1 | None | Unconditional |
| Theorem 17.2 | Theorem A | Premise is a preprint theorem |
| Theorem 18.2 | Computational certificates | Unconditional |
| Theorem 18.3 | Theorem A or Theorem 1.4 | Premise is a preprint theorem |
| Theorem 18.4 | Theorem A, the Hilbert's tenth problem paper, the Eisenbud–Green–Harris preprint | Additional hypothesis |
| Theorem 19.2 | None | Unconditional |
| Theorem 19.3 | Theorem A, curve classification preprint | Additional hypothesis |

The sections share one structure. First place the objects to be counted or excluded on a variety whose log canonical bundle is big, excluding the exceptional subvarieties either by a geometric argument or by parametrizing them with actual solutions and blowing up. Then put many objects into one fibre product and use that the truncated count charges each prime once while heights add, obtaining a contradiction or a bound from Theorem A or Theorem 1.3. Wherever a conclusion is uniform over all number fields of bounded degree, the uniformity comes from fixing one moduli space or fibre product, and in each paper this step has only a written proof.
