# The effective truncated Vojta inequality and abc

This chapter states the effective truncated Vojta inequality with a sketch of its proof, derives from it the $abc$ inequality and the computability of the least multiplier, and then states the truncated height bounds for moving binary forms and curves and the count of exceptional height ranges from the same group of preprints, together with effective forms of the Zilber–Pink problem for mixed Shimura varieties. Section 1 defines the discriminant term and the truncated count. Section 2 states the effective truncated Vojta inequality and strong Bombieri–Lang. Section 3 proves that the $abc$ inequality is a corollary. Section 4 covers moving binary forms, marked curves and exceptional height ranges. Section 5 gives the dimension constraint for Zilber–Pink. Weil heights, radicals and the statements of the abc and Vojta conjectures are in [Heights](#/read/heights); normalizations of valuations and residue fields are in [Valuations and adeles](#/read/valuations); the comparison theorem used in the proof is in [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). Unless marked otherwise, $\log$ is the natural logarithm.

## Truncated counting functions

This section defines the two terms on the right of the effective truncated Vojta inequality: the discriminant term and the truncated count. The point of truncation is that a point meeting the boundary at a prime counts that prime once, whatever the multiplicity.

**Definition 1.1 (discriminant term and truncated counting function).** Let $K$ be a number field, $S$ a finite set of places containing all archimedean ones, $X$ a proper variety over $K$ and $D$ a closed subset, with models of $X$ and $D$ fixed. For $x\in(X\setminus D)(\overline{\mathbb{Q}})$ put $F=K(x)$ and

- $d(F)=\log|\mathrm{Disc}(F)|/[F:\mathbb{Q}]$;
- $N_S^{(1)}(D,x)$, the sum of $\log|\kappa(w)|/[F:\mathbb{Q}]$ over the finite places $w$ outside the model exclusions at which $x$ reduces into $D$, where $\kappa(w)$ is the residue field. Each $w$ counts at most once, even when several branches meet.

**Example 1.2 (three-marked line).** Take $X=\mathbb{P}^1$ and $D=[0]+[1]+[\infty]$ with the standard model and no finite exclusions. For coprime positive integers $a+b=c$, the point $x=a/c$ has height $\log c$, and reduction to $0,1,\infty$ detects the primes dividing $a,b,c$ respectively. For $1+8=9$, the point $1/9$ reduces to $1$ modulo $2$ and to infinity modulo $3$. Although $8=2^3$ and $9=3^2$, the truncated count is just $\log 2+\log 3=\log 6$. In general $N_S^{(1)}(D,x)=\log\mathrm{rad}(abc)$ here, where the radical $\mathrm{rad}$ is the product of the distinct prime divisors.

**Lemma 1.3 (what truncation discards).** Let coprime positive integers $a+b=c$ satisfy $c>\mathrm{rad}(abc)^{1+\eta}$ with $\eta>0$. Then

$$\sum_{p\mid abc}(\mathrm{ord}_p(abc)-1)\log p=\log(abc)-\log\mathrm{rad}(abc)>\log a+\log b+\frac{\eta}{1+\eta}\log c$$

*Proof.* The equality is the difference of $\log(abc)=\sum_p\mathrm{ord}_p(abc)\log p$ and $\log\mathrm{rad}(abc)=\sum_{p\mid abc}\log p$. By hypothesis $\log\mathrm{rad}(abc)<\log c/(1+\eta)$, so $\log(abc)-\log\mathrm{rad}(abc)>\log a+\log b+\log c-\log c/(1+\eta)$, which is the stated inequality. ∎

**Remark 1.4.** Lemma 1.3 says that in a counterexample to $abc$, the divisibility left over after counting each prime once exceeds the combined logarithmic size of $a,b$ by a positive fraction of $\log c$. The proof in the Vojta preprint encodes this part in integer matrices (Section 2).

## The effective truncated Vojta inequality

This section states the effective truncated Vojta inequality (a preprint theorem) with a sketch of proof, and the strong Bombieri–Lang theorem of the same preprint.

**Theorem 2.1 (effective truncated Vojta inequality; preprint theorem).** Let $X$ be smooth, proper and integral over a number field $K$, let $D$ be a reduced divisor with geometric normal crossings (possibly empty), and let $A$ be a big line bundle. Fix a model, height presentations, $S$, an integer $r\ge1$ and a positive rational $\eta$. Then one can compute a proper closed subset $Z$ containing $D$ and a positive integer $C$ such that every point $x$ outside $Z$ with $F=K(x)$ and $[F:K]\le r$ satisfies

$$h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C.$$

The left side is the log canonical height; the discriminant term $d(F)$ accounts for ramification with coefficient one. If $\dim X>0$, any integer can be prescribed as $C$ at the cost of changing $Z$.

**Remark 2.2.** The algorithm of Theorem 2.1 searches for a proof that a proposed exceptional set and constant work; the source gives no bound on its running time.

*Sketch of proof.* The source argues in three steps.

1. **From proof search to one point.** Enumerate candidate pairs $(Z,C)$ together with proofs in a fixed recursive theory. If the search never succeeds, compactness gives a model with a single point that avoids every standard proper closed subset and violates the inequality for every standard constant; its height $H$ exceeds every standard integer. It then suffices to prove $h_{K_X+D}(x)\le N^{(1)}(D,x)+d(F)+o(H)$ at this one point.
2. **Encoding the gain.** The calculation of Lemma 1.3 extends to products of lines: at a prime meeting several factors with orders $v_i$, the gain comes from $\sum_i v_i-1$. The source encodes the point and its divisibilities by an integer tuple $z_*$ and two integer matrices $S_1,S_2$: the gcd of the entries of $S_2$ is much larger than the largest absolute entry of $S_1$. At many auxiliary primes $\ell$, small matrices attached to auxiliary points built by congruences and $\ell$-adically close to $z_*$ reproduce $S_1-S_2$ to high precision.
3. **The test is impossible.** For arbitrarily large primes $p\equiv1\pmod 4$ the source builds a polynomial matrix $G$ modulo $p$ that is a left inverse of $S_1$ at $z_*$ and annihilates the small matrix at each auxiliary point; these are identities on jets in a truncated Witt ring. A separate section of the source uses [adelic comparison](#/read/adelic-comparison-theorem) to show that the size and divisibility conditions cannot hold together with the auxiliary congruences. ∎

**Remark 2.3.** The $abc$ preprint gives another, direct proof of the classical case: counterexamples at many widely separated heights supply the integer data above, whereas the Vojta preprint has only one counterexample and replaces the others by auxiliary points built by congruences. The two preprints cite each other: the explicit threshold of Theorem A of the $abc$ preprint comes from the numerical argument for a single triple in Appendix A, Theorem A.1 of the Vojta preprint.

**Definition 2.4 (geometric exceptional locus).** Let $(X,D)$ be a geometrically integral projective pair of log general type. Its geometric exceptional locus is the union of $D$ and all positive-dimensional geometric subvarieties that fail to be of log general type relative to the boundary. Write $U$ for its complement.

**Theorem 2.5 (strong Bombieri–Lang; preprint theorem).** The geometric exceptional locus is proper and closed. When $D$ is empty and the base field is finitely generated of characteristic zero, $U(K')$ is finite for every finitely generated extension $K'$. In the general boundary case, for a specified model over a finitely generated ring, the integral sections whose generic points lie in $U$ are finite in number.

**Remark 2.6.** Theorem 2.1 computes some exceptional set. Theorem 2.5 gives no algorithm to compute the geometric exceptional locus or to list all rational points outside it.

Source: [Vojta and strong Bombieri–Lang preprint](#/papers/383-2), Theorems A, B, C and the outline of the proof.

## abc as a corollary

This section deduces the $abc$ inequality from Theorem 2.1, states effective $abc$, and proves that the least multiplier is computable.

**Corollary 3.1 (abc inequality).** Assume Theorem 2.1. For every rational $\epsilon>0$ there is a constant $C'$ such that all coprime positive integers $a+b=c$ satisfy

$$\frac{\log c}{1+\epsilon}\le \log \mathrm{rad}(abc)+C',\qquad c\le e^{(1+\epsilon)C'}\mathrm{rad}(abc)^{1+\epsilon}.$$

*Proof.* In the setting of Example 1.2 take $K=\mathbb{Q}$, $r=1$, $A$ of degree one and $\eta=\epsilon/(1+\epsilon)$. The degree of $K_X+D$ is $-2+3=1$, so the left side is the height $\log c$ of the point $a/c$. Since $d(\mathbb{Q})=0$, Theorem 2.1 gives $\log c\le \log\mathrm{rad}(abc)+\eta\log c+C$ for points outside $Z$. As a proper closed subset of $\mathbb{P}^1$, $Z$ is finite; absorbing its points into the constant gives $C'$. Since $1-\eta=1/(1+\epsilon)$, the first inequality follows; multiply by $1+\epsilon$ and exponentiate for the second. The rationality of $\epsilon$ is needed only because $\eta$ in Theorem 2.1 must be a positive rational; for real $\epsilon>0$ take a rational $0<\epsilon'<\epsilon$, and since $\mathrm{rad}(abc)\ge1$ the same conclusion holds (with the constant belonging to $\epsilon'$). ∎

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

**Example 4.2.** Take $F=XY(X+Y)$, $K=\mathbb{Q}$ and $P=(a:b)$ with $a,b$ coprime and positive. Then $\bar{F}(\bar{P})=0$ exactly when $p$ divides $a$, $b$ or $a+b$, so $N_{\mathbb{Q}}(F,P)=\log\mathrm{rad}(ab(a+b))$, the same as the truncated count of Example 1.2.

**Theorem 4.3 (moving binary forms; preprint theorem).** Fix integers $d\ge1$, $r\ge3$ and a real $\eta>0$. For every number field $K$ of degree at most $d$, every squarefree binary form $F$ of degree $r$ over $K$, and every $P\in\mathbb{P}^1(K)$ off its zero divisor,

$$(r-2-\eta)h(P)\le N_K(F,P)+C_{d,r,\eta}(1+h(F)+\delta_K).$$

**Corollary 4.4 (abc over every fixed number field).** Assume Theorem 4.3. Taking $F=XY(X+Y)$ and $r=3$ gives the $abc$ inequality over every fixed number field.

*Sketch of proof.* The heights of $(a:b)$ and $(a:b:a+b)$ differ by at most $\log 2$, and the primes counted are those at which the three valuations are not all equal. Over $\mathbb{Q}$ take $P=(a:b)$; by Example 4.2, $N_{\mathbb{Q}}(F,P)=\log\mathrm{rad}(abc)$, and $h(P)\ge \log c-\log 2$; taking $\eta=\epsilon/(1+\epsilon)$ gives the classical $abc$ inequality with some constant. ∎

**Theorem 4.5 (uniform heights on curves; preprint theorem).** Let $C\subset\mathbb{P}^m_K$ be a smooth geometrically integral curve of degree $N$ and genus $g$, cut out scheme-theoretically by nonzero forms $F_1,\dots,F_u$ over $K$ (the empty list allowed), and let $D$ be a finite Galois-stable set of geometric points of $C$. Put $ℋ=1+\sum_i h(F_i)+\sum_{Q\in D}h(Q)$, and let $N_{D,K}(P)$ count once, with weight $\log N𝔭/[K:\mathbb{Q}]$, each finite prime at which $P$ and some point of $D$ have the same reduction. Then for every $\eta>0$ and every $P\in C(K)\setminus D$,

$$\left(\frac{2g-2+#D}{N}-\eta\right)h(P)\le N_{D,K}(P)+O(ℋ+\delta_K).$$

The implied constant depends only on $\eta$ and upper bounds on $[K:\mathbb{Q}]$, $m$, $N$, $u$, $#D$ and the degrees of the defining forms. The numerator $2g-2+#D$ is the degree of the logarithmic canonical bundle.

**Theorem 4.6 (exceptional ranges; preprint theorem).** Write $ℐ_j=[2^{2^j},2^{2^{j+1}})$. For $0<\eta<1$ call $j$ exceptional at level $\eta$ if some coprime positive triple $a+b=c$ has $c\inℐ_j$ and $\log\mathrm{rad}(abc)\le(1-\eta)\log c$. There is an effectively computable absolute constant $C$ (one may take $C=10^{12}$) such that the number of exceptional $j$ at level $\eta$ is at most $\exp(\exp(\exp(C/\eta)))$.

**Remark 4.7.** With $\eta=\epsilon/(1+\epsilon)$ the exceptional intervals are exactly those containing a triple with $c\ge\mathrm{rad}(abc)^{1+\epsilon}$. Theorem 4.6 does not bound the indices of the exceptional intervals: even a single such interval could have an enormous index. The explicit threshold of Theorem 3.3 supplies this.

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
