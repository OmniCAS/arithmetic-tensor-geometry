# Polynomial monopole degrees and infinitely many exotic four-spheres

This preprint claims to prove that $S^4$ has infinitely many pairwise nondiffeomorphic smoothings, all with Yamabe invariant at most $-8\sqrt{2}\pi$, which disproves the smooth four-dimensional Poincaré conjecture; for each positive odd $n$ the same holds for the spin of the lens space $L(n,1)$. The tool is a signed count of nonabelian monopoles, which the paper extends to a rational-valued invariant and proves to be polynomial in the multiplicities of homotopy spheres in a connected sum. Published by OpenAI on 4 December 2026.

## Problem and background

**Definition 1.1 (Yamabe invariant).** For a metric $g$ on a closed smooth four-manifold $M$ write $R_g$ for its scalar curvature and $dV_g$ for its volume form. The Yamabe constant of the conformal class is

$$Y(M,[g])=\inf_{u>0}\frac{∫_M(6|du|_g^2+R_gu^2)dV_g}{(∫_M u^4dV_g)^{1/2}}$$

and the smooth Yamabe invariant $Y(M)$ is its supremum over all conformal classes. By the Yamabe theorem, $Y(M)>0$ if and only if $M$ admits a metric of positive scalar curvature. Write $R_g^-=\max\{-R_g,0\}$.

**Definition 1.2 (spin of a three-manifold).** The spin of a closed oriented three-manifold $N$ is the boundary of $(N\setminus\operatorname{int}B^3)\times B^2$.

**Definition 1.3 (Airy monopole equations).** The gauge group is $G=SU(2)^4$, and the representation is the tensor product of the defining doublets of the first three factors with the adjoint representation of the fourth. For a connection $A$ and a spinor $\psi$ the equations are $D_A\psi=0$, $F_A^+=\mu(\psi)$, with $\mu$ a quadratic moment map. The four second Chern numbers form the charge $q$, and the Fredholm index vanishes at $q_*=(-1,-1,-1,0)$. A metric with equations (a zeroth-order term may be added to the Dirac equation) is a clean endpoint if at $q_*$ the moduli space is compact with trivial effective stabilizers and there are no solutions at any $q<q_*$ in the componentwise order.

The paper recalls: in dimensions at least five, the results of Schoen–Yau, Gromov–Lawson and Stolz answer the positive scalar curvature question completely for closed simply connected manifolds; in dimension four the spin index is determined by the signature and vanishes on every homotopy four-sphere. Rosenberg conjectured that a closed simply connected four-manifold without positive scalar curvature must have a spin index obstruction, or have $b_2^+\ge 1$ and a nonzero Seiberg–Witten invariant; Ishida and LeBrun already gave nonspin counterexamples. On a homotopy four-sphere every complex line bundle is trivial, and the ordinary Seiberg–Witten equations give no curvature bound.

## Main results

**Theorem 2.1 (main theorem, preprint Theorem 1.1).** There are infinitely many pairwise nondiffeomorphic smoothings $X$ of $S^4$ such that, for every metric $g$,

$$Y(X)\le -8\sqrt{2}\pi,\qquad ‖R_g^-‖_{L^2}\ge 8\sqrt{2}\pi$$

For each positive odd $n$ the same holds with $S^4$ replaced by the spin of $L(n,1)$, a rational homology four-sphere with cyclic fundamental group of order $n$.

**Theorem 2.2 (polynomial extension of the monopole degree, preprint Theorem 4.1).** On oriented diffeomorphism classes of oriented rational homology four-spheres whose first integral homology has odd order there is a rational-valued function $\nu$ such that:

1. For every clean endpoint on $X$, its degree equals $\nu(X)$.
2. For any fixed such manifold $M$ and oriented smooth homotopy spheres $Z_1,\dots,Z_k$, the map $(n_1,\dots,n_k)\mapsto\nu(M#(#^{n_1}Z_1)#\cdots#(#^{n_k}Z_k))$ agrees with a polynomial on the nonnegative lattice points; this includes $M=S^4$.
3. If $M$ is in the domain, admits positive scalar curvature and has finite cyclic fundamental group, there is an odd integer $\eta_M$ such that $\nu(Z#M)=\eta_M\nu(Z)$ for every $Z$ in the domain with a clean endpoint.

The paper calls such a $\nu$ a monopole degree and asserts existence only, not uniqueness; the bound on the degree of the polynomial in (2) may depend on the chosen tuple of manifolds.

**Corollary 2.3 (preprint Corollary 4.2).** If $\nu(X)\ne 0$, then every metric on $X$ has a solution of the equations at some $q\le q_*$, and every metric satisfies $‖R_g^-‖_{L^2}\ge 8\sqrt{2}\pi$ and $Y(X)\le -8\sqrt{2}\pi$.

**Theorem 2.4 (sharp moment inequality, preprint Theorem 3.1).** For $r\ge 1$ the minimum of $|\mu_r(\psi)|^2$ over unit spinors is $\frac{1}{8}\max\{4/r-1,0\}$. In particular $|\mu(\psi)|^2\ge|\psi|^4/24$.

## Outline of the proof

1. **Curvature estimate (computation).** At $q\le q_*$, Chern–Weil theory gives $‖F_A^+‖_2^2\ge 12\pi^2$; combined with the integrated twisted Lichnerowicz formula and the moment estimate of Theorem 2.4 this gives $‖R_g^-‖_2\ge 8\sqrt{2}\pi$.
2. **From the degree to solutions for every metric.** A metric with no solution at any $q\le q_*$ is itself an empty clean endpoint of degree zero. Hence $\nu\ne 0$ forces a solution for every metric, which is Corollary 2.3.
3. **Infinitely many smoothings.** The [Yamabe invariant paper](#/read/rel-yamabe-four-sphere) constructs a homotopy sphere $E$ with a clean endpoint of nonzero degree and proves $Y(E)=-8\sqrt{2}\pi$. By Theorem 2.2, $r\mapsto\nu(#^r E)$ is a polynomial, zero at $0$ (the round sphere has positive scalar curvature) and nonzero at $1$; if two connected-sum powers were oriented diffeomorphic, adding further copies of $E$ would make this nonconstant polynomial eventually periodic, a contradiction. The lens-space case uses (3).
4. **Connected-sum law (new tool).** Each summand gets two balls removed and cylindrical ends attached, and the limits at the boundary (instanton bubbles at points and breaking along cylinders) are organized in trees. Point-bubbling faces have stabilized fibres of odd dimension and contribute zero; breaking faces give currents $Φ$, $B$, $H$ with $dB=B^2$, $dΦ=BΦ-ΦB$ and further relations. After solving $dU=BU$, the classes $C=[U^{-1}ΦU]$ are constant along paths and multiply under connected sum.
5. **Why the degree is polynomial.** Evaluation needs local freeness of the incoming action. The paper keeps stabilizer information (called tags) on at most four summands and forgets the others. A finite difference of a sphere factor contributes only in nonnegative charges with positive sum, so a mixed difference of high enough order would push the total charge above $-3$ and vanishes, and the binomial expansion terminates. Finally these vanishing conditions are written as linear equations over $\mathbb{Q}$, and linear algebra gives a simultaneous rational solution.

## Relation to arithmetic tensor geometry

Searching the paper for tensor, asymptotic spectrum, price, Strassen, adelic and spectral height: tensor occurs a dozen times, for tensor products of representations and tensor bundles; the other words do not occur. The paper does not use tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, the adelic comparison or spectral heights. No chapter of this book treats the same problem. This paper is independent of the Khovanov route of the [exotic four-spheres paper](#/read/rel-khovanov-four-spheres); the proof of Theorem 2.2 does not depend on the Yamabe paper, whose count uses the moment estimate and orientation conventions of this paper; the [connected-sum monoid paper](#/read/rel-connected-sum-monoid) uses Theorem 2.2 to show that $E$ generates a free cyclic submonoid.

## Status and verification

- This is a preprint without peer review; all conclusions are claims of the preprint.
- Infinitude depends on the computation in the Yamabe paper that the degree on $E$ is nonzero. The existence of $\nu$ is obtained by solving finite systems of linear constraints; the paper does not claim uniqueness and does not make the auxiliary geometric choices canonical.
- Neither the README nor the paper mentions a Lean formalization; no third-party check is recorded in the public material.
- This page is based on the introduction and the statements of Sections 3 and 4; the compactification, orientation and stabilization constructions of Sections 5 to 12 were not checked line by line.

## Source

OpenAI, [Polynomial monopole degrees and infinitely many exotic four-spheres](https://github.com/openai/math/blob/main/preprints/Polynomial-monopole-degrees-and-infinitely-many-exotic-four-spheres-December-4-2026/paper.pdf), 4 December 2026.
