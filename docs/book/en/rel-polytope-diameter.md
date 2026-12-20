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

**Corollary 2.3 (complementary vertices, sums of two simplices and packing programs, preprint Corollaries 14.1 to 14.3).** Let $s(d)=d^{o(1)}$ be positive integer valued and $d$ sufficiently large.

1. Some simple rational $d$-polytope with $2d$ facets has a pair of complementary vertices (each facet contains exactly one of them) at $s(d)$-move distance $d^{\omega(1)}$.
2. There are rational $(d-1)$-simplices $U,V$ in $\mathbb{R}^{d-1}$ such that two facets of $U+V$ require $d^{\omega(1)}$ $s(d)$-steps; $U+V$ has at most $d^2$ vertices, and each proper face is affinely isomorphic to a product of two simplices.
3. For every $\epsilon>0$ there is an invertible rational symmetric doubly stochastic matrix $B$ with positive entries and $|B_{ij}-1/d|<\epsilon$ such that $\{x\ge0:Bx\le𝟏\}$ is simple with exactly $2d$ facets, while the unique minimizer $0$ and the unique maximizer $𝟏$ of $\sum_ix_i$ require $d^{\omega(1)}$ moves in faces of dimension at most $s(d)$.

## Outline of the proof

1. **Kinks force turns (Section 1.2).** A linear coordinate $x$ is treated as "time"; paths may go back and forth in $x$. Giving $J+1$ independent coordinates the lower bounds $z_i\ge|x-a|$ means that on a face of dimension at most $J$, a path reaching $x=a$ must make some $z_i=0$, so an affine segment cannot cross this level in its interior. A convex piecewise-affine lower bound forces one turn per kink.
2. **The finite-scale crossing bound (preprint Theorem 2.1) and its realization (Section 2).** Theorem 2.1: fix $K\ge2$ and $0<\eta<1$; for all sufficiently large $N=L^h$, every $R\ge1$ and any $N$ pairwise disjoint intervals in $(0,1)$, there is a polyhedron defined by $F$ blocking inequalities $c\cdot z\ge\ell(x)$ ($c\ge0$ nonzero, $\ell$ affine) with $p$ coordinates, $p+1\le N^\eta$ and $F+3\le RN^{1+\eta}$; if at every point of a path the smallest face containing it has dimension at most $\lfloor N^\gamma\rfloor+1$, every segmentation of a crossing of $[0,1]$ has at least $RN^K$ pieces, and every crossing of a prescribed interval has at least $RN^{K-1}$ interior breaks. Lemma 2.2 turns this into a bounded simple rational polytope: add time bounds and a cap on the coordinate sum, perturb the right-hand sides within a stability neighbourhood so that all simultaneously tight normals are independent (hence simple), and approximate by a rational system with the same face lattice; it also shows that two vertices whose $x$-values differ by a fraction $g$ of the range are at distance at least $RN^{K-1}\max\{0,Ng-8\}$. Products with polygons and simplices (faces of a product are products of faces, and projection does not increase the number of moves) then fix the facet count and dimension exactly, giving Theorems 2.1 and 2.2.
3. **Recursive episodes (Sections 4 to 6).** A copy of an expensive crossing is placed in each of many disjoint intervals of $x$; within an episode, the difference $w$ of a pair of auxiliary coordinates serves as inner time, and the path either traverses a whole inner crossing or crosses an overlap of two phases, where another copy of the test is placed. For counting, each interval contributes the subpath from the last exit of its near end before the first hit of its far end; these subpaths have disjoint parameter intervals, so backtracking paths are counted too. Proposition 6.1 gives the cost $D_j=4^{1-j}RN^jq^{j-1}$ at level $j$ ($q$ the number of triples per episode).
4. **The scheduler (preprint Theorem 3.2, Section 3).** To keep the facet count from growing with the number of copies, the copies share a bank of "clock" readings and contribute tight inequalities only in disjoint reading intervals; after the readings are eliminated, each combination contains at most one row from an inner copy. Coordinates missing for an inner copy are replaced by a prescribed group of slacks. The scheduler is a blocking system that supplies the needed slacks at the probe times of every episode, with a number of coordinates that grows only with the size of the label set.
5. **Numerical layers and the probabilistic construction (Sections 7 to 13).** The numerical input of the scheduler is the numerical layer theorem (preprint Theorem 7.1): coordinates are labelled with hash maps $\mathrm{h}_a$ into a finite field $\mathbb{F}_b$ (distinct sites collide in at most $r$ positions), each layer has finitely many states in the unit cube, and for any states $u,v$ on the two sides of a layer there is a state $y$ in the layer with the coordinatewise inequality $y_\ell\le\frac{1}{4}\max\{u_\ell,v_\ell\}$. Sections 7 to 10 construct the states in one finite probability space by arguments on directional coverage and small cuts, and Sections 11 to 13 compile them into the linear constraints of the scheduler.

The new tools are the recursive episodes, the shared-clock scheduler and the construction of numerical layers in steps 3 to 5. Upper bounds such as Larman's and Kalai–Kleitman's only describe the range and are not used in the proof.

## Relation to arithmetic tensor geometry

There is none. The word "tensor" occurs only in one equation label; the "price" in Section 11 is a scheduler coordinate used to choose which child module serves a probe, unrelated to tensor prices; tensor prices, asymptotic spectra of tensors, Strassen, adelic comparison and spectral heights do not occur. The companion paper is [Strongly polynomial linear programming](#/read/rel-strongly-polynomial-lp): its algorithm recovers certificates directly from the inequalities without walking along edges, so it does not conflict with the superpolynomial diameter shown here.

## Status and verification

The paper has not been peer reviewed, and everything above is a claim of the preprint. The main theorems carry no further hypothesis. The README states that Lean proves the refutation for bounded simple rational polytopes, the distance bound for moves across low-dimensional faces, and superpolynomial separation of vertices with a prescribed objective gap (corresponding to Theorem 2.1), and also the quantitative lower bound with dimension and facet excess prescribed independently (corresponding to Theorem 2.2). The README mentions no formalization of Corollary 2.3. The public material mentions no third-party check.

## Source

OpenAI, *Superpolynomial graph diameter of simple polytopes*, 24 November 2026, [https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf).
