# The effective truncated Vojta inequality and abc

This chapter states the effective truncated Vojta inequality with a step-by-step proof, derives from it the $abc$ inequality and the computability of the least multiplier, and then states the truncated height bounds for moving binary forms and curves and the count of exceptional height ranges from the same group of preprints, together with effective forms of the Zilber–Pink problem for mixed Shimura varieties. Section 1 defines the discriminant term and the truncated count. Section 2 states the effective truncated Vojta inequality and strong Bombieri–Lang. Section 3 proves that the $abc$ inequality is a corollary. Section 4 covers moving binary forms, marked curves and exceptional height ranges. Section 5 gives the dimension constraint for Zilber–Pink. Weil heights, radicals and the statements of the abc and Vojta conjectures are in [Heights](#/read/heights); normalizations of valuations and residue fields are in [Valuations and adeles](#/read/valuations); the comparison theorem used in the proof is in [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). Unless marked otherwise, $\log$ is the natural logarithm.

## Truncated counting functions

This section defines the two terms on the right of the effective truncated Vojta inequality: the discriminant term and the truncated count. The point of truncation is that a point meeting the boundary at a prime counts that prime once, whatever the multiplicity.

**Definition 1.1 (discriminant term and truncated counting function).** Let $K$ be a number field, $S$ a finite set of places containing all archimedean ones, $X$ a proper variety over $K$ and $D$ a closed subset, with models of $X$ and $D$ fixed. For $x\in(X\setminus D)(\overline{\mathbb{Q}})$ put $F=K(x)$ and

- $d(F)=\log|\mathrm{Disc}(F)|/[F:\mathbb{Q}]$;
- $N_S^{(1)}(D,x)$, the sum of $\log|\kappa(w)|/[F:\mathbb{Q}]$ over the finite places $w$ outside the model exclusions at which $x$ reduces into $D$, where $\kappa(w)$ is the residue field. Each $w$ counts at most once, even when several branches meet.

**Example 1.2 (three-marked line).** Take $X=\mathbb{P}^1$ and $D=[0]+[1]+[\infty]$ with the standard model and no finite exclusions. For coprime positive integers $a+b=c$, the point $x=a/c$ has height $\log c$, and reduction to $0,1,\infty$ detects the primes dividing $a,b,c$ respectively. For $1+8=9$, the point $1/9$ reduces to $1$ modulo $2$ and to infinity modulo $3$. Although $8=2^3$ and $9=3^2$, the truncated count is just $\log 2+\log 3=\log 6$. In general $N_S^{(1)}(D,x)=\log \mathrm{rad}(abc)$ here, where the radical $\mathrm{rad}$ is the product of the distinct prime divisors.

**Lemma 1.3 (what truncation discards).** Let coprime positive integers $a+b=c$ satisfy $c>\mathrm{rad}(abc)^{1+\eta}$ with $\eta>0$. Then

$$\sum_{p\mid abc}(\mathrm{ord}_p(abc)-1)\log p=\log(abc)-\log \mathrm{rad}(abc)>\log a+\log b+\frac{\eta}{1+\eta}\log c$$

*Proof.* The equality is the difference of $\log(abc)=\sum_p\mathrm{ord}_p(abc)\log p$ and $\log \mathrm{rad}(abc)=\sum_{p\mid abc}\log p$. By hypothesis $\log \mathrm{rad}(abc)<\log c/(1+\eta)$, so $\log(abc)-\log \mathrm{rad}(abc)>\log a+\log b+\log c-\log c/(1+\eta)$, which is the stated inequality. ∎

**Remark 1.4.** Lemma 1.3 says that in a counterexample to $abc$, the divisibility left over after counting each prime once exceeds the combined logarithmic size of $a,b$ by a positive fraction of $\log c$. The proof in the Vojta preprint encodes this part in integer matrices (Section 2).

## The effective truncated Vojta inequality

This section states the effective truncated Vojta inequality (a preprint theorem) with a sketch of proof, and the strong Bombieri–Lang theorem of the same preprint.

**Theorem 2.1 (effective truncated Vojta inequality; preprint theorem).** Let $X$ be smooth, proper and integral over a number field $K$, let $D$ be a reduced divisor with geometric normal crossings (possibly empty), and let $A$ be a big line bundle. Fix a model, height presentations, $S$, an integer $r\ge1$ and a positive rational $\eta$. Then one can compute a proper closed subset $Z$ containing $D$ and a positive integer $C$ such that every point $x$ outside $Z$ with $F=K(x)$ and $[F:K]\le r$ satisfies

$$h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C.$$

The left side is the log canonical height; the discriminant term $d(F)$ accounts for ramification with coefficient one. If $\dim X>0$, any integer can be prescribed as $C$ at the cost of changing $Z$.

**Remark 2.2.** The algorithm of Theorem 2.1 searches for a proof that a proposed exceptional set and constant work; the source gives no bound on its running time.

*Proof, step by step.* The source writes $\varepsilon$ for the positive rational of the theorem; here it is $\eta$. The proof consists of a proof search and an inequality at a single point. The notation $o(H)$ means a quantity whose ratio to $H$ is infinitesimal.

**Step 1 (dimension zero).** If $\dim X=0$, then $X$ is the spectrum of a number field, $D$ is empty and there are finitely many points; their heights can be bounded from the defining polynomials, so one may take $Z$ empty and $C$ larger than the left side minus the right side at these finitely many points. Uses: the first paragraph of the proof of Theorem 11.5 and Theorem A of the source. This step is complete in this book. From now on $\dim X>0$.

**Step 2 (from proof search to one point).** Enumerate candidate pairs $(Z,C)$ together with proofs, in a fixed recursive theory, that they work; finitely many candidates combine into one by taking the union of the exceptional sets ($X$ is irreducible, so the union is still proper) and the largest constant. Claim: if the search never succeeds, there are a countably saturated model and a point $x$ in it with $F=K(x)$ and $[F:K]\le r$, generic over standard $K$ (avoiding every standard proper closed subset), that violates

$$h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C_0$$

for every standard integer $C_0$. Its height $H$ in a fixed embedding height exceeds every standard integer, and there is a standard $c>0$ with $h_A(x)\ge cH-O(1)$. Uses: Lemma 2.1 of the source (proof search, by completeness and compactness), the soundness discussion for the search theory in Section 2 of the source, and (11.4) of the source (from bigness of $A$ and Kodaira's lemma). The argument for this step is in Sections 2 and 11 of the source and is not repeated here. Conversely, if the search succeeds, soundness of the theory ensures that the output $(Z,C)$ satisfies the theorem.

**Step 3 (joint count on products of marked lines).** Claim (Theorem 2.3 of the source): let $r'\ge1$ and $d_1,\dots,d_{r'}\ge2$ be standard integers, let $M_i$ be a set of $d_i$ distinct marked points on the $i$th copy of $\mathbb{P}^1$ with coordinates in the small field $k$ of internal rationals of height $o(H)$, and let the points $y_i$ have coordinates in the field of internal rationals of height $O(H)$, with affine coordinates algebraically independent over $k$. Then

$$\sum_{i}(d_i-2)h(y_i)\le R+o(H)$$

where $R$ is the sum of $\log q$ over the primes $q$ at which some $y_i$ reduces into the reduction of $M_i$, each prime counted once. Uses: Sections 6–7 of the source deduce it from Steps 4 and 5. With one line and three marks it is the truncated inequality on the three-marked line; Lemma 1.3 is the arithmetic of counting each prime once. The argument for this step is in the source and is not repeated here.

**Step 4 (encoding the gain as integer data).** Claim: if the inequality of Step 3 fails at some tuple by at least $\delta H$ (with $\delta>0$ standard), one can construct an integer tuple $z_*$ and two integer matrices $S_1,S_2$ of the same rank with disjoint row supports satisfying condition (i) of Theorem 3.1 of the source, one part of which is

$$\sum_{v}\min_{a=1,2}\log‖S_a‖_v\le-\zeta TH$$

Here $v$ runs over the places of $\mathbb{Q}$ and $‖S‖_v$ is the largest absolute value of the entries at $v$; writing $g_a$ for the positive gcd of the entries of $S_a$, at a finite place $\min_a\log‖S_a‖_p=-\max_a\mathrm{ord}_p(g_a)\log p$, so the left side equals $\log(\min_a‖S_a‖_\infty/\mathrm{lcm}(g_1,g_2))$ and the condition reads $\mathrm{lcm}(g_1,g_2)\ge e^{\zeta TH}\min_a‖S_a‖_\infty$ (see the exercises). Moreover, at many auxiliary primes $\ell$ (simulation primes in the source), small matrices at auxiliary points built by congruences and $\ell$-adically close to $z_*$ reproduce $S_1-S_2$ to high precision; and for arbitrarily large primes $p\equiv1\pmod 4$ there is a polynomial matrix $G$ modulo $p$ with $GS_1\equiv I$ at $z_*$ that annihilates the small matrix at each auxiliary point, these being identities on jets in a truncated Witt ring. Uses: Sections 6–7 of the source (Lemma 6.2, Lemma 7.1 and Proposition 7.3 there). The argument for this step is in the source and is not repeated here.

**Step 5 (the test is impossible).** Claim (Theorem 3.1 of the source): with the parameters taken sufficiently large in the order prescribed by the source, the conditions of Step 4 cannot hold together. Uses: Section 4 of the source (transport at the simulation primes and Taylor correction) and Section 5; the latter combines the local approximations at the simulation primes by the adelic comparison theorem, shows that adjoining the target block increases the geometric tensor functional only slightly, and then derives a contradiction from the decoding test with $G$. The comparison used is Theorem A.1(1)–(3) of the [Hodge filtration preprint](#/papers/382-2), in the normalization of Theorem 9.1 of the [abc preprint](#/papers/383-1) (the source takes $K=\mathbb{Q}(\sqrt{-1})$ and natural logarithms); Theorem 3.1 of Chapter 18 is exactly part (3) of A.1. Theorem 1.3 of 385-3, cited as Theorem 3.1 of [Chapter 14](#/read/adelic-comparison-theorem), is a strengthening deduced from A.1: 385-3 takes the scale-one case of A.1(3) for tensors with algebraic integer entries, drops the infinite places, and uses compactness to pass the laws from totally imaginary fields to $\overline{\mathbb{Q}}$, so that one law serves all tensors and all scales at once; it is stated only for integral tensors and only at finite places, whereas this step uses the comparison with the term $\lambda\ln F_v$ ($\lambda$ as in Theorem 3.1 of Chapter 18) at all places of $\mathbb{Q}(\sqrt{-1})$, the infinite place included, so it uses A.1 itself rather than the theorem of Chapter 14. The argument for this step is in Sections 3–5 of the source and is not repeated here. By Steps 4 and 5, Step 3 holds.

**Step 6 (from heights to tangent vectors).** Claim: at the point $x$ there is a basis of small logarithmic tangent vectors (Theorem 10.2 of the source). Uses: Step 3 gives bounds for logarithmic Jacobians (Theorem 8.8 of the source), followed by the analysis of cotangent slopes and the support of residues (Section 9 of the source, using the foliation criterion of Campana and Păun) and transference for the dual lattice. The argument for this step is in Sections 8–10 of the source and is not repeated here.

**Step 7 (determinant bound).** Claim:

$$h_{K_X+D}(x)\le N^{(1)}(D,x)+d(F)+o(H)$$

Uses: Lemma 11.1 and the proof of Theorem 11.5 of the source. Substitute the tangent vectors of Step 6 into the determinant of the logarithmic cotangent bundle and use the product formula; at a place $w$ of ramification index $e_w$ the possible loss in order is at most $e_w$ at a contact and at most $e_w-1$ elsewhere; the discriminant term accounts for $e_w-1$ and the truncated count for the remaining unit (Lemma 11.3 and (11.2) of the source). The argument for this step is in Section 11 of the source and is not repeated here.

**Step 8 (contradiction).** By Step 2, for every standard integer $C_0$,

$$h_{K_X+D}(x)>d(F)+N_S^{(1)}(D,x)+\eta cH-O(1)+C_0$$

Comparing with Step 7 gives $\eta cH-O(1)<o(H)$. Divide by $H$: since $H$ exceeds every standard integer, $O(1)/H$ is infinitesimal, so $\eta c$ is infinitesimal; but $\eta c>0$ is standard, a contradiction. Hence the search succeeds in finite time, and the output $(Z,C)$ is valid by the soundness noted in Step 2. Taking $C_0$ to be any prescribed integer, the same argument shows that any $C$ can be prescribed when $\dim X>0$. This step is complete in this book. ∎

The dependencies of the proof of Theorem 2.1 are as follows.

| Step | Results used | Complete in this book |
|---|---|---|
| 1 dimension zero | finite point set | yes |
| 2 proof search | Lemma 2.1, Section 2 and (11.4) of the source | no, see Sections 2 and 11 of the source |
| 3 joint count | Theorem 2.3 of the source; Lemma 1.3 | no (Lemma 1.3 yes), see Sections 6–7 of the source |
| 4 encoding the gain | Lemmas 6.2 and 7.1 and Proposition 7.3 of the source | no, see Sections 6–7 of the source |
| 5 the test is impossible | Theorem 3.1 of the source; adelic comparison of Chapter 14 | no, see Sections 3–5 of the source |
| 6 tangent vectors | Theorem 8.8, Section 9 and Theorem 10.2 of the source | no, see Sections 8–10 of the source |
| 7 determinant bound | Lemmas 11.1 and 11.3 and Theorem 11.5 of the source | no, see Section 11 of the source |
| 8 contradiction | Steps 2 and 7 | yes |

**Remark 2.3.** The $abc$ preprint gives another, direct proof of the classical case: counterexamples at many widely separated heights supply the integer data above, whereas the Vojta preprint has only one counterexample and replaces the others by auxiliary points built by congruences. The two preprints cite each other: the explicit threshold of Theorem A of the $abc$ preprint comes from the numerical argument for a single triple in Appendix A, Theorem A.1 of the Vojta preprint.

**Definition 2.4 (geometric exceptional locus).** Let $(X,D)$ be a geometrically integral projective pair of log general type. Its geometric exceptional locus is the union of $D$ and all positive-dimensional geometric subvarieties that fail to be of log general type relative to the boundary. Write $U$ for its complement.

**Theorem 2.5 (strong Bombieri–Lang; preprint theorem).** The geometric exceptional locus is proper and closed. When $D$ is empty and the base field is finitely generated of characteristic zero, $U(K')$ is finite for every finitely generated extension $K'$. In the general boundary case, for a specified model over a finitely generated ring, the integral sections whose generic points lie in $U$ are finite in number.

**Remark 2.6.** Theorem 2.1 computes some exceptional set. Theorem 2.5 gives no algorithm to compute the geometric exceptional locus or to list all rational points outside it.

**Remark 2.7.** For rational points on the three-marked line the proof of Theorem 2.1 can stop at Step 3: with $K=\mathbb{Q}$ and degree bound one, a counterexample $x$ of unlimited height is transcendental over the small field (internal rationals algebraic over it have height $o(H)$), and the case of one line with three marks in Step 3 gives $h(x)\le N^{(1)}(D,x)+o(H)$ directly; Step 8 then concludes. So for rational points on the three-marked line the conclusion of Corollary 3.1 needs only Steps 2–5 and Step 8, not Steps 6 and 7 (Remark 2.4 of the source).

Source: [Vojta and strong Bombieri–Lang preprint](#/papers/383-2), Theorems A, B, C and the outline of the proof.

## abc as a corollary

This section deduces the $abc$ inequality from Theorem 2.1, states effective $abc$, and proves that the least multiplier is computable.

**Corollary 3.1 (abc inequality).** Assume Theorem 2.1. For every rational $\epsilon>0$ there is a constant $C'$ such that all coprime positive integers $a+b=c$ satisfy

$$\frac{\log c}{1+\epsilon}\le \log \mathrm{rad}(abc)+C',\qquad c\le e^{(1+\epsilon)C'}\mathrm{rad}(abc)^{1+\epsilon}.$$

*Proof.* In the setting of Example 1.2 take $K=\mathbb{Q}$, $r=1$, $A$ of degree one and $\eta=\epsilon/(1+\epsilon)$. The degree of $K_X+D$ is $-2+3=1$, so the left side is the height $\log c$ of the point $a/c$. Since $d(\mathbb{Q})=0$, Theorem 2.1 gives $\log c\le \log \mathrm{rad}(abc)+\eta\log c+C$ for points outside $Z$. As a proper closed subset of $\mathbb{P}^1$, $Z$ is finite; absorbing its points into the constant gives $C'$. Since $1-\eta=1/(1+\epsilon)$, the first inequality follows; multiply by $1+\epsilon$ and exponentiate for the second. The rationality of $\epsilon$ is needed only because $\eta$ in Theorem 2.1 must be a positive rational; for real $\epsilon>0$ take a rational $0<\epsilon'<\epsilon$, and since $\mathrm{rad}(abc)\ge1$ the same conclusion holds (with the constant belonging to $\epsilon'$). ∎

**Remark 3.2.** The three-mark corollary of the Vojta preprint also explains how the discriminant term compensates for a drop in the truncated count under field extension.

**Theorem 3.3 (effective abc; preprint theorem).** Put $\mathrm{tow}_0(t)=t$ and $\mathrm{tow}_{j+1}(t)=2^{\mathrm{tow}_j(t)}$. For real $\epsilon>0$ put $N=1+\lceil 1/\epsilon\rceil$. Then all coprime positive integers $a+b=c$ satisfy

$$c\le \max\{\mathrm{tow}_6(10^{15}N),\mathrm{rad}(abc)^{1+\epsilon}\}.$$

**Proposition 3.4 (the least multiplier is computable).** Assume Theorem 3.3 and let $\epsilon=u/v$ be a positive rational. Then the supremum of the ratio $c/\mathrm{rad}(abc)^{1+\epsilon}$ over all coprime positive integers $a+b=c$ is attained in an explicitly given finite range, and is therefore computable.

*Proof.* The triple $(1,1,2)$ gives the ratio $2/2^{1+\epsilon}=2^{-\epsilon}$, so the supremum is at least $2^{-\epsilon}$. Apply Theorem 3.3 with $\epsilon/2$: once $c$ exceeds the corresponding threshold, $\mathrm{rad}(abc)\ge c^{2/(2+\epsilon)}$, so the ratio is at most $c^{1-2(1+\epsilon)/(2+\epsilon)}=c^{-\epsilon/(2+\epsilon)}$. If moreover $c>2^{2+\epsilon}$, this is less than $2^{-\epsilon}$. Hence the supremum is attained among triples with $c$ at most the larger of the two thresholds. This is a finite set, and for each triple one can compare the rationals $c^v/\mathrm{rad}(abc)^{u+v}$ exactly. ∎

**Remark 3.5.** The six-level exponential tower puts the exhaustive search of Proposition 3.4 far beyond practical reach. The $\epsilon$ in the exponent $1+\epsilon$ cannot be taken to be zero; see the exercises.

Source: [abc preprint](#/papers/383-1), Theorem A and its section on the algorithm.

## Moving divisors and exceptional height ranges

This section extends the three marks to moving binary forms and to finitely many marks on curves. The truncated count becomes a joint radical: a prime counts once, however many factors it meets and with whatever orders. Theorem 4.6 at the end returns to classical triples over $\mathbb{Q}$ and counts the height ranges that can contain counterexamples to $abc$.

**Definition 4.1 (joint truncated count).** For a number field $K$ put $\delta_K=\log|\mathrm{Disc}\,K|/[K:\mathbb{Q}]$. Let $h$ be the absolute logarithmic projective height, using the maximum norm also at infinity; for a binary form $F$ over $K$ let $h(F)$ be the height of its coefficient vector. For $P\in\mathbb{P}^1(K)$ with $F(P)\ne0$, let $N_K(F,P)$ be the sum of $\log N𝔭/[K:\mathbb{Q}]$ over the finite primes $𝔭$ with $\bar{F}(\bar{P})=0$. The reductions are taken after scaling the coefficients of $F$ and the coordinates of $P$ **separately** to be integral with at least one unit in each tuple. Each prime counts once, irrespective of multiplicity or the number of factors meeting there.

**Example 4.2.** Take $F=XY(X+Y)$, $K=\mathbb{Q}$ and $P=(a:b)$ with $a,b$ coprime and positive. Then $\bar{F}(\bar{P})=0$ exactly when $p$ divides $a$, $b$ or $a+b$, so $N_{\mathbb{Q}}(F,P)=\log \mathrm{rad}(ab(a+b))$, the same as the truncated count of Example 1.2.

**Theorem 4.3 (moving binary forms; preprint theorem).** Fix integers $d\ge1$, $r\ge3$ and a real $\eta>0$. For every number field $K$ of degree at most $d$, every squarefree binary form $F$ of degree $r$ over $K$, and every $P\in\mathbb{P}^1(K)$ off its zero divisor,

$$(r-2-\eta)h(P)\le N_K(F,P)+C_{d,r,\eta}(1+h(F)+\delta_K).$$

**Corollary 4.4 (abc over every fixed number field).** Assume Theorem 4.3. Taking $F=XY(X+Y)$ and $r=3$ gives the $abc$ inequality over every fixed number field.

*Proof, step by step.* Let $a+b=c$ be coprime positive integers, $\epsilon>0$ and $\eta=\epsilon/(1+\epsilon)$.

**Step 1 (substitution).** Take $K=\mathbb{Q}$ (so $d=1$), $F=XY(X+Y)$, $r=3$ and $P=(a:b)$. $F$ has three distinct linear factors, so it is a squarefree cubic form, and $P$ is off its zeros. The coefficient vector of $F=X^2Y+XY^2$ is $(0,1,1,0)$, so $h(F)=0$; also $\delta_{\mathbb{Q}}=0$. Theorem 4.3 gives $(1-\eta)h(P)\le N_{\mathbb{Q}}(F,P)+C_{1,3,\eta}$. This step is complete in this book.

**Step 2 (the two sides).** By Example 4.2, $N_{\mathbb{Q}}(F,P)=\log \mathrm{rad}(abc)$. Since $a,b$ are coprime, $h(P)=\log \max(a,b)\ge \log(c/2)=\log c-\log 2$ (Lemma 1.3 of [Heights](#/read/heights)). This step is complete in this book.

**Step 3 (the $abc$ form).** By Steps 1 and 2 and $1/(1-\eta)=1+\epsilon$,

$$\log c\le(1+\epsilon)\log \mathrm{rad}(abc)+(1+\epsilon)C_{1,3,\eta}+\log 2$$

that is $c\le 2e^{(1+\epsilon)C_{1,3,\eta}}\mathrm{rad}(abc)^{1+\epsilon}$. This step is complete in this book.

**Step 4 (a general fixed number field).** For a number field $K$ of degree at most $d$ and $P=(a:b)$ with $a,b,a+b\in K$ all nonzero, the same substitution gives $(1-\eta)h(P)\le N_K(F,P)+C_{d,3,\eta}(1+\delta_K)$. After scaling $(a,b)$ as in Definition 4.1 to be integral with a unit among them, $N_K(F,P)$ counts the primes at which $a$, $b$ or $a+b$ reduces to zero, that is, the primes at which the three valuations are not all equal; and the heights of $(a:b)$ and $(a:b:a+b)$ differ by at most $\log 2$. For fixed $K$, $\delta_K$ is a constant, and this is the $abc$ inequality over $K$ written with heights. This step is complete in this book, given Theorem 4.3. ∎

**Theorem 4.5 (uniform heights on curves; preprint theorem).** Let $C\subset\mathbb{P}^m_K$ be a smooth geometrically integral curve of degree $N$ and genus $g$, cut out scheme-theoretically by nonzero forms $F_1,\dots,F_u$ over $K$ (the empty list allowed), and let $D$ be a finite Galois-stable set of geometric points of $C$. Put $ℋ=1+\sum_i h(F_i)+\sum_{Q\in D}h(Q)$, and let $N_{D,K}(P)$ count once, with weight $\log N𝔭/[K:\mathbb{Q}]$, each finite prime at which $P$ and some point of $D$ have the same reduction. Then for every $\eta>0$ and every $P\in C(K)\setminus D$,

$$\left(\frac{2g-2+#D}{N}-\eta\right)h(P)\le N_{D,K}(P)+O(ℋ+\delta_K).$$

The implied constant depends only on $\eta$ and upper bounds on $[K:\mathbb{Q}]$, $m$, $N$, $u$, $#D$ and the degrees of the defining forms. The numerator $2g-2+#D$ is the degree of the logarithmic canonical bundle.

**Theorem 4.6 (exceptional ranges; preprint theorem).** Write $ℐ_j=[2^{2^j},2^{2^{j+1}})$. For $0<\eta<1$ call $j$ exceptional at level $\eta$ if some coprime positive triple $a+b=c$ has $c\inℐ_j$ and $\log \mathrm{rad}(abc)\le(1-\eta)\log c$. There is an effectively computable absolute constant $C$ (one may take $C=10^{12}$) such that the number of exceptional $j$ at level $\eta$ is at most $\exp(\exp(\exp(C/\eta)))$.

**Remark 4.7.** With $\eta=\epsilon/(1+\epsilon)$ the exceptional intervals are exactly those containing a triple with $c\ge \mathrm{rad}(abc)^{1+\epsilon}$. Theorem 4.6 does not bound the indices of the exceptional intervals: even a single such interval could have an enormous index. The explicit threshold of Theorem 3.3 supplies this.

Source: [abc preprint](#/papers/383-1), Theorems B, C and D.

## The dimension constraint for Zilber–Pink

This section defines the defect and optimality of subvarieties of a mixed Shimura variety and states two effectivity theorems. The core of the proof is finite-precision period comparison.

**Definition 5.1 (special closure, defect and optimal subvarieties).** Let $S$ be a complex mixed Shimura variety. For an irreducible subvariety $Z$, write $S_Z$ for the smallest special subvariety containing $Z$, put $a(Z)=\dim S_Z$, and call $\delta(Z)=\dim S_Z-\dim Z$ the defect of $Z$. Let $Y\subseteq S$ be locally closed. An irreducible relatively closed $Z$ in $Y$ is optimal in $Y$ if every strictly larger irreducible relatively closed $W\subseteq Y$ has $\delta(W)>\delta(Z)$.

**Example 5.2.** In the triple product of modular curves $Y(1)^3$, a Hodge generic irreducible curve has defect $3-1=2$. Take a point on it representing three mutually isogenous elliptic curves without complex multiplication. Modular equations put it on a special curve; it is not itself special, since a special point has complex multiplication in every coordinate. Its defect is therefore $1-0=1<2$, and the point is optimal in the curve.

**Proposition 5.3 (dimension comparison, preprint proposition).** In the reduction of the Zilber–Pink preprint, low-complexity equations satisfied at finite precision give a candidate $W$ containing an optimal $Z$. Comparing tangent vectors on the period graph with the motion of Hodge flags gives

$$a(W)+\dim Z\le \dim W+a(Z),\qquad \delta(W)\le \delta(Z).$$

**Corollary 5.4.** In the setting of Proposition 5.3, $W=Z$.

*Proof.* Rearranging the first inequality gives $a(W)-\dim W\le a(Z)-\dim Z$, which is the second. If $W$ strictly contained $Z$, optimality would force $\delta(W)>\delta(Z)$, a contradiction. ∎

After Corollary 5.4, the degree and height bounds coming from the equations apply to $Z$ itself. The two theorems below have different inputs.

**Theorem 5.5 (bound on the sum of degrees, preprint theorem).** Fix a complex mixed Shimura variety $S$ and a locally closed embedding in projective space. There is a recursive function $F_S$ such that for every irreducible locally closed complex subvariety $Y\subseteq S$ of degree at most $d$, the **sum of degrees** of all optimal subvarieties of $Y$ is at most $F_S(d)$. Transcendental coefficients are allowed.

**Theorem 5.6 (listing all optima, preprint theorem).** Fix a connected mixed Shimura variety at congruence level whose canonical model has a locally closed projective embedding over $\overline{\mathbb{Q}}$, together with the required period data. For a locally closed subset given by a finite Boolean combination of polynomial equations over a number field (possibly reducible), one can list all its optimal subvarieties, their defects and their special closures. The algorithm does not recognize Shimura structures from arbitrary equations.

**Remark 5.7 (verification links).** The [Family 383 Lean statements](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md#L9-L31) can be used to compare the quantifiers of this chapter item by item; external replays are tracked in the [verification records of the appendix](#/read/verification-audit).

Source: [Zilber–Pink preprint](#/papers/383-3), Theorems 1.1 and 1.2.

## Exercises

> Check: For $1+(2^m-1)=2^m$, show that $\mathrm{rad}(abc)<2c$. Deduce that the exponent $1+\epsilon$ of Corollary 3.1 cannot be replaced by any exponent $\theta$ below 1.

> Solution: $\mathrm{rad}(abc)=2\,\mathrm{rad}(2^m-1)\le2(2^m-1)<2c$. If $c\le K\mathrm{rad}(abc)^{\theta}$ held for all triples, substituting gives $c\le K(2c)^{\theta}$, that is $c^{1-\theta}\le 2^{\theta}K$, while $c=2^m$ is unbounded, a contradiction.

> Check: Can a larger constant allow $\epsilon=0$? Starting with $1+8=9$, put $c_j=3^{2^j}$ and consider $1+(c_j-1)=c_j$ for $j\ge1$.

> Solution: We have $v_2(c_1-1)=3$. Since $c_j\equiv1\pmod{8}$, each step $c_{j+1}-1=(c_j-1)(c_j+1)$ adds exactly one factor of $2$. Thus $v_2(c_j-1)=j+2$, and truncation removes a factor of at least $2^{j+1}$. Hence $\mathrm{rad}((c_j-1)c_j)\le3(c_j-1)/2^{j+1}$. The largest term divided by the radical is unbounded.

> Check: For $1+8=9$ compute the left side $\sum_p(\mathrm{ord}_p(abc)-1)\log p$ of Lemma 1.3 and compare it with $\log a+\log b$.

> Solution: $abc=72=2^3\cdot3^2$, so the left side is $2\log 2+\log 3=\log 12$, while $\log a+\log b=\log 8$. The difference is $\log(3/2)$. The hypothesis $9>6^{1+\eta}$ of Lemma 1.3 is equivalent to $\eta<\log(3/2)/\log 6$, and then $\frac{\eta}{1+\eta}\log 9<\log(3/2)$, in agreement with the direct computation.

> Check: Take a point of $Y(1)^3$ whose three coordinates are elliptic curves with complex multiplication. What is its defect? Is it optimal in a Hodge generic curve?

> Solution: It is a special point, so $S_Z=Z$ and the defect is $0-0=0$. The curve has defect $2>0$, so if the point lies on the curve it is optimal in the curve.

> Check: Step 4 of the proof of Theorem 2.1 uses the quantity $\sum_v\min_{a=1,2}\log‖S_a‖_v$, with $v$ running over the places of $\mathbb{Q}$. Compute it directly for the $1\times1$ matrices $S_1=(2)$ and $S_2=(12)$, and verify that it equals $\log(\min_a‖S_a‖_\infty/\mathrm{lcm}(g_1,g_2))$, where $g_a$ is the positive gcd of the entries of $S_a$. What is the sum if $S_1=S_2=(2)$?

> Solution: At infinity the minimum is $\min(\log 2,\log 12)=\log 2$; at $2$ we have $|2|_2=1/2$ and $|12|_2=1/4$, giving $-2\log 2$; at $3$ we have $|2|_3=1$ and $|12|_3=1/3$, giving $-\log 3$; all other primes give $0$. The sum is $\log 2-2\log 2-\log 3=-\log 6$. On the other side $\min(2,12)=2$ and $\mathrm{lcm}(2,12)=12$, so $\log(2/12)=-\log 6$, the same. If $S_1=S_2=(2)$, the sum is $\sum_v\log|2|_v=0$ by the product formula. In general, if the two matrices have the same nonzero entry $c$ in the same position, then $g_1,g_2$ both divide $c$, so $\mathrm{lcm}(g_1,g_2)\le|c|\le \min_a‖S_a‖_\infty$ and the sum is nonnegative; so a negative sum excludes such a common entry. The disjoint row supports required in Step 4 rule this case out, and let the difference $S_1-S_2$ record both $S_1$ and $S_2$.

> Check: Run Steps 1 and 2 of the proof of Corollary 4.4 on $3+125=128$: find $h(P)$ for $P=(3:125)$ and $N_{\mathbb{Q}}(F,P)$, and verify $h(P)\ge \log c-\log 2$. For $\eta=1/10$, how large must the constant in the inequality of Step 1 be for this triple?

> Solution: $h(P)=\log 125\approx4.828$ and $\log c-\log 2=\log 64\approx4.159$, so the inequality holds. Since $abc=3\cdot5^3\cdot2^7$, $N_{\mathbb{Q}}(F,P)=\log 30\approx3.401$. Step 1 requires $0.9\log 125\le \log 30+C$, that is $C\ge0.9\cdot4.828-3.401\approx0.944$. A zero constant would need $1-\eta\le \log 30/\log 125\approx0.704$, that is $\eta\ge0.296$.

> Check: In Step 8 of the proof of Theorem 2.1, where does the argument break if the theorem had no term $\eta h_A(x)$ (that is, $\eta=0$)?

> Solution: Step 8 uses $\eta cH$ to absorb the error $o(H)$ of Step 7. With $\eta=0$, Step 2 only gives $h_{K_X+D}(x)>d(F)+N_S^{(1)}(D,x)+C_0$, and comparison with Step 7 leaves only $C_0<o(H)$, which is no contradiction for a point of unlimited height, so no standard constant results. This matches the second exercise: in $abc$ with $\epsilon=0$ no constant suffices.
