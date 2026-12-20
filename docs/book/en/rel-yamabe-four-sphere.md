# The exact Yamabe invariant of an exotic four-sphere

This preprint constructs a smooth homotopy four-sphere and claims that its Yamabe invariant is exactly $-8\sqrt{2}\pi$, with every conformal class having Yamabe constant strictly below this value. The standard $S^4$ has positive Yamabe invariant, so the sign separates the two smooth structures and disproves the smooth four-dimensional Poincaré conjecture. Published by OpenAI on 4 December 2026.

## Problem and background

**Definition 1.1 (Yamabe constant and invariant).** For a smooth closed manifold $X$ and a metric $g$, the Yamabe constant $Y(X,[g])$ of the conformal class is the infimum of total scalar curvature over unit-volume metrics in the class; the smooth Yamabe invariant $Y(X)$ is the supremum of these constants over all conformal classes. The formula is written out in Definition 1.1 of the [monopole degree page](#/read/rel-monopole-degrees). Write $R_g^-=\max\{0,-R_g\}$.

**Definition 1.2 (clean endpoint).** The Airy monopole equations for the gauge group $SU(2)^4$, the charge $q$ and $q_*=(-1,-1,-1,0)$ are as in Definition 1.3 of the monopole degree page. An endpoint is a metric together with the equations, where the Dirac equation may carry a smooth gauge-equivariant zeroth-order term linear in the spinor and independent of the connection; it is clean if at $q_*$ the moduli space is compact with trivial effective stabilizers and there are no solutions at $q\le q_*$, $q\ne q_*$.

The standard $S^4$ has Yamabe invariant $8\sqrt{6}\pi$, the largest possible value in dimension four. The paper recalls: for closed simply connected spin manifolds of dimension at least five, Stolz proved that the spin index obstruction of Lichnerowicz and Hitchin is complete; in dimension four Witten's monopole equations give further obstructions, for instance Taubes's nonvanishing theorem for symplectic four-manifolds with $b_2^+>1$. A homotopy four-sphere is spin with vanishing signature and Dirac index and $H^2(X;\mathbb{Z})=0$, so there is no nontrivial line bundle whose Chern class could give a curvature bound. The closest precedent is LeBrun's computation on compact complex surfaces: a surface of general type has Yamabe invariant $-4\pi\sqrt{2d}$, where $d$ is the square of the canonical class of its minimal model; blowing up leaves the value unchanged, but every conformal class then has a strictly smaller constant.

## Main results

**Theorem 2.1 (main theorem, preprint Theorem 1.1).** There is a smooth homotopy four-sphere $X$ with $Y(X)=-8\sqrt{2}\pi$, and for every smooth metric $g$ on $X$ one has $Y(X,[g])<-8\sqrt{2}\pi$.

By Freedman's theorem $X$ is homeomorphic to $S^4$. The infimum within each conformal class is attained by the Yamabe theorem, but the supremum over classes is not.

**Proposition 2.2 (strict curvature inequality, preprint Proposition 3.1).** Every smooth metric $g$ on $X$ satisfies

$$∫_X(R_g^-)^2dV_g>128\pi^2$$

**Theorem 2.3 (torus fillings, preprint Theorem 4.1).** Let $V$ be the compact oriented four-manifold constructed in the paper, with four boundary three-tori, each with a projection to a circle; fill along primitive classes $m_j$ by $T^2\times D^2$, and let $d_j$ be the degree of $m_j$ under the projection. The filling $X(m_0,m_1,m_2,m_3)$ has Euler characteristic 2 and first homology isomorphic to $\mathbb{Z}/d_0\oplus\mathbb{Z}/d_1\oplus\mathbb{Z}/d_2\oplus\mathbb{Z}/d_3$; it is a homotopy four-sphere if and only if every $|d_j|=1$.

**Theorem 2.4 (calibrated endpoint, preprint Theorem 10.3).** The homotopy sphere $X$ of Section 4 admits a metric and a modification of the four-factor equations for which the moduli space at $q_*$ is compact, every solution has trivial effective stabilizer, the oriented Fredholm degree at $q_*$ is $\pm 1$ modulo 3, and the moduli space is empty at every charge $q\le q_*$ with $q\ne q_*$.

## Outline of the proof

1. **Construction.** Start from the degree-five del Pezzo surface $\bar{M}_{0,5}$, blow up an intersection point of two boundary curves and contract their strict transforms; the other eight boundary curves give a divisor $D$ on the resulting orbifold $S$. The log canonical class $K_S+D$ is ample with square 4, so $S\setminus D$ carries a complete Kähler–Einstein metric with Ric equal to $-g$, scalar curvature $-4$ and volume $8\pi^2$. Truncating the ends gives a core with eight faces, joined in pairs by four bars, and the remaining four three-tori are filled by $T^2\times D^2$; Theorem 2.3 shows that the chosen meridians kill the fundamental group.
2. **Upper bound (cited from the companion paper).** By the nonzero degree of Theorem 2.4 and Theorem 4.1(1) of the [monopole degree paper](#/read/rel-monopole-degrees), any two clean endpoints have the same degree; a metric with no solution at any $q\le q_*$ would give a clean endpoint of degree zero, so every metric has a solution. The integrated Dirac identity, Chern–Weil theory and the companion paper's moment inequality $|\mu(\psi)|^2\ge|\psi|^4/24$ write the excess in Proposition 2.2 as a sum of nonnegative terms.
3. **Excluding equality (holonomy argument).** If all terms vanished, the triplet would be flat and the spinor parallel, and equality in the moment inequality would make the three components of the spinor linearly independent. But the four doublet bundles all have second Chern number $-1$, cannot split into line bundles, and have full $SU(2)$ holonomy; a character bound on their joint holonomy allows at most two independent parallel sections of their tensor product, a contradiction.
4. **Computing the degree (main part, Sections 5 to 10).** The Dirac operator is modified so that a canonical spinor is parallel on most of $X$. A first symmetry of order three cyclically permutes the three doublets; modulo 3 it suffices to count fixed gauge classes, where the gauge group reduces to $SU(2)\times S^1$ and the stabilizer of the canonical spinor is trivial. In a collapsing metric, the anti-self-dual energy and the distance to the canonical orbit on the calibrated region are bounded in terms of volume; one cuts where solutions are close to the local model, and Theorem 7.1 factors the signed degree into the pieces. A real Monge–Ampère construction then turns four caps into three polygons, two of which deform to an ordinary square with one regular solution each; the third turns through $3\pi$, and a second symmetry of order three gives a count modulo 3 on the quotient disk, which is nonzero.
5. **Lower bound (Section 11).** Metrics $g_j$ of uniformly bounded sectional curvature are built that agree with the Kähler–Einstein metric on larger and larger compact sets while the rest has volume tending to zero. Since $Y(X,[g])\ge -‖R_g^-‖_2$ and the integral tends to $16\cdot 8\pi^2=128\pi^2$, the supremum equals $-8\sqrt{2}\pi$.

## Relation to arithmetic tensor geometry

Searching the paper for tensor, asymptotic spectrum, price, Strassen, adelic and spectral height: tensor occurs a dozen or so times, for tensor products of representations and bundles; the other words do not occur. The paper does not use tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, the adelic comparison or spectral heights. No chapter of this book treats the same problem. The sphere of this paper is called $E$ in the [monopole degree paper](#/read/rel-monopole-degrees), which uses its nonzero count to obtain infinitely many smoothings; the [connected-sum monoid paper](#/read/rel-connected-sum-monoid) proves that the connected-sum powers of $E$ are pairwise distinct; the paper notes that the [exotic four-spheres paper](#/read/rel-khovanov-four-spheres) gives an independent construction by Khovanov homology.

## Status and verification

- This is a preprint without peer review; all conclusions are claims of the preprint.
- The upper bound depends on the comparison theorem of the monopole degree paper, which makes the degree independent of the endpoint, and on its moment inequality; the computation of Theorem 2.4 uses only the companion paper's moment estimate and orientation conventions, not its comparison theorem.
- Neither the README nor the paper mentions a Lean formalization; no third-party check is recorded in the public material.
- This page is based on the introduction and the theorem statements; the degree computation of Sections 5 to 10 was not checked line by line.

## Source

OpenAI, [The exact Yamabe invariant of an exotic four-sphere](https://github.com/openai/math/blob/main/preprints/The-exact-Yamabe-invariant-of-an-exotic-four-sphere-December-4-2026/paper.pdf), 4 December 2026.
