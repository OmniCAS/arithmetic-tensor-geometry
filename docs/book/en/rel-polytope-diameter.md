# Superpolynomial graph diameter of simple polytopes

This preprint asks whether the diameter of the vertex–edge graph of a convex polytope is bounded by a polynomial in the number of facets, the polynomial Hirsch conjecture. It claims, for every sufficiently large facet count $n$, a bounded simple rational polytope with exactly $n$ facets whose dimension is below every positive power of $n$ and whose graph diameter exceeds every fixed power of $n$, so that the polynomial Hirsch conjecture fails. It is signed by OpenAI and dated 24 November 2026.

## Problem and background

**Definition 1.1 (simple polytope and graph diameter).** A $d$-dimensional polytope is simple if every vertex lies on exactly $d$ facets. The distance between two vertices of the vertex–edge graph is the number of edges of a shortest path, and the diameter is the largest distance over all pairs of vertices.

**Definition 1.2 ($s$-move distance).** Allow one move to go directly from a vertex to any other vertex of a common face of dimension at most $s$, and write $\mathrm{dist}_s(v,w)$ for the least number of moves. $\mathrm{dist}_1$ is the usual graph distance. For a positive function, $n^{o(1)}$ and $n^{\omega(1)}$ mean that the ratio of its logarithm to $\log n$ tends to zero and to infinity, respectively.

**Definition 1.3 (Hirsch conjecture).** Hirsch proposed in 1957 that a $d$-dimensional polyhedron with $n$ facets has diameter at most $n-d$. The polynomial Hirsch conjecture asserts that some single polynomial bound holds in all dimensions.

**Earlier results.** The introduction lists the following. Santos constructed a bounded polytope of dimension 43 with 86 facets and two vertices at distance at least 44, disproving the original Hirsch bound, and Matschke, Santos and Weibel brought the dimension down to 20; Klee and Walkup reduced the linear conjecture to $n=2d$ and gave an unbounded counterexample; Larman's upper bound $n2^{O(d)}$ shows that superpolynomial diameter forces $d/\log n$ to tend to infinity; Kalai–Kleitman and its refinements give quasipolynomial upper bounds, and Liu, Ge and Ye give a quasipolynomial upper bound in the facet excess alone.

## Main results

**Theorem 2.1 (superpolynomial diameter, preprint Theorem 1.1).** For each positive integer-valued $s(n)=n^{o(1)}$ there is a family of bounded simple rational polytopes $P_n$, one for every sufficiently large $n$, with exactly $n$ facets, dimension $n^{o(1)}$ and $s(n)$-move diameter $n^{\omega(1)}$. Moreover, each $P_n$ carries a linear functional $x$ with range $\Delta x>0$ such that for every fixed $0<\alpha<1$, all vertex pairs $v,w$ with $|x(v)-x(w)|\ge n^{-\alpha}\Delta x$ satisfy $\mathrm{dist}_{s(n)}(v,w)=n^{\omega(1)}$ (meaning that the minimum of these distances is $n^{\omega(1)}$).

Taking $s(n)=1$ disproves the polynomial Hirsch conjecture.

**Theorem 2.2 (prescribed dimension and facet excess, preprint Theorem 1.2).** For any $a,b>0$ there are $c,\delta>0$ such that for all integers $d,E$ with $m=\min\{d,E\}$ sufficiently large, some simple rational $d$-polytope with exactly $d+E$ facets has two vertices requiring at least

$$cE\min\{E^a,d^b\}$$

moves across faces of dimension at most $\lfloor m^\delta\rfloor$.

**Corollary 2.3 (complementary vertices and packing programs, preprint Section 14).** For every $s(d)=d^{o(1)}$ and sufficiently large $d$, some simple rational $d$-polytope with $2d$ facets has a pair of complementary vertices (each facet contains exactly one of them) at $s(d)$-move distance $d^{\omega(1)}$; this yields a Minkowski sum of two simplices with superpolynomial facet-adjacency diameter. The paper also gives packing polytopes $\{x\ge0:Bx\le𝟏\}$, with $B$ a rational symmetric doubly stochastic matrix with positive entries, in which the unique minimizer $0$ and the unique maximizer $𝟏$ of the objective $\sum_ix_i$ are $d^{\omega(1)}$ moves apart.

## Outline of the proof

1. **Corners force bends.** Treat a linear coordinate $x$ as "time". Give $J+1$ independent coordinates the lower bounds $z_i\ge|x-a|$; on a face of dimension at most $J$, a path passing $x=a$ must make some $z_i=0$, and an affine segment cannot cross this level in its interior. A convex piecewise affine lower bound forces one bend at each of its corners.
2. **A finite-scale crossing bound (preprint Theorem 2.1).** The paper proves that there is a polyhedron defined by $F$ inequalities of the form $c\cdot z\ge\ell(x)$ with $c\ge0$, whose numbers of coordinates and inequalities are controlled by $N^\eta$ and $RN^{1+\eta}$, such that under the restriction to faces of dimension at most $\lfloor N^\gamma\rfloor+1$ every polygonal crossing of $[0,1]$ has at least $RN^K$ pieces. Section 2 turns this into bounded simple rational polytopes: capping, perturbing the right-hand sides to make the polytope simple, rational approximation, and products with polygons or simplices to fit the facet count and dimension exactly; this gives Theorems 2.1 and 2.2.
3. **Recursive episodes.** A copy of an expensive crossing is placed in each of many disjoint intervals of $x$. Within one episode, the difference $w$ of a pair of auxiliary coordinates serves as the inner time; a path either traverses a complete inner crossing or crosses an overlap of two phases, where another copy of the test is placed. With $N$ episodes and $q$ triples of intervals per episode, one level forces at least $NqD/4$ segments, where $D$ is the cost of the inner crossing.
4. **The scheduler (preprint Theorem 3.2).** To keep the facet count from growing with the copies, all copies share a bank of "clock" readings, and different copies contribute tight inequalities only in disjoint reading intervals. The scheduler is a system of blocking inequalities that supplies the required slack variables at the required times.
5. **Numerical layers and the probabilistic construction.** The numerical input of the scheduler is the numerical layer theorem (preprint Theorem 7.1): hash maps over a finite field give the labels, each layer has finitely many states in the unit cube, and neighbouring layers satisfy the coordinatewise inequality $y_\ell\le\frac{1}{4}\max\{u_\ell,v_\ell\}$. Sections 8 to 10 construct these states in one finite probability space by arguments on directional coverage and small cuts, and Sections 11 to 13 compile them into linear constraints.

The new tools are the recursion over episodes, the scheduler with shared clocks and the numerical layer construction of steps 3 to 5. The upper bounds of Larman, Kalai–Kleitman and others only describe the range and are not premises of the proof.

## Relation to arithmetic tensor geometry

There is none. The word "tensor" occurs only in one equation label; tensor prices, asymptotic spectra of tensors, Strassen, adelic comparison and spectral heights do not occur. The companion paper is [Strongly polynomial linear programming](#/read/rel-strongly-polynomial-lp): its algorithm recovers certificates directly from the inequalities without walking along edges, so it does not conflict with the superpolynomial diameter shown here.

## Status and verification

The paper has not been peer reviewed, and everything above is a claim of the preprint. The main theorems carry no further hypothesis. The README states that Lean proves the refutation for bounded simple rational polytopes, the distance bound for moves across low-dimensional faces, and superpolynomial separation of vertices with a prescribed objective gap (corresponding to Theorem 2.1), and also the quantitative lower bound with dimension and facet excess prescribed independently (corresponding to Theorem 2.2). The README mentions no formalization of Corollary 2.3. The public material mentions no third-party check.

## Source

OpenAI, *Superpolynomial graph diameter of simple polytopes*, 24 November 2026, [https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf).
