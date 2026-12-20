# A smoothly knotted two-sphere with infinite cyclic knot group

This preprint constructs a smooth two-sphere in the standard smooth $S^4$ whose knot group is infinite cyclic and which is topologically isotopic to the equator, yet bounds no smoothly embedded three-ball; on that basis it claims to disprove the smooth unknotting conjecture for two-knots. Published by OpenAI on 4 December 2026.

## Problem and background

**Definition 1.1 (smooth 2-knot).** A smoothly embedded two-sphere $K$ in the standard smooth $S^4$. Write $E=S^4\setminus\operatorname{int}\nu K$ for its exterior; the knot group is $\pi_1 E$.

**Definition 1.2 (ordinary surgery).** Replace the neighbourhood $S^2\times D^2$ of $K$ by $D^3\times S^1$, matching the normal circle with the $S^1$ factor. The equator has exterior $S^1\times D^3$, and ordinary surgery on it gives $S^1\times S^3$.

**Definition 1.3 (exotic smoothing).** A smooth manifold homeomorphic but not diffeomorphic to a given manifold.

In $S^3$, by Papakyriakopoulos's proof of Dehn's lemma, an infinite cyclic knot group characterizes the unknot. In $S^4$, by Freedman's theorem, $\pi_1 E\cong\mathbb{Z}$ characterizes the equator up to topological ambient isotopy. The smooth unknotting conjecture (Kirby's Problem 1.55(A)) asks whether $K$ must then be smoothly isotopic to the equator, equivalently whether it bounds a smooth three-ball. The paper recalls: Bais and coauthors proved that the diffeomorphism type of the manifold obtained by ordinary surgery detects the unknot; Hosokawa and Kawauchi proved that a surface-knot with infinite cyclic group becomes unknotted after adding enough trivial handles; Conway and Powell, and Conway, extended the topological characterization to closed orientable surfaces of all genera; Gompf constructed planes in $\mathbb{R}^4$ that are topologically standard but smoothly knotted.

## Main results

**Theorem 2.1 (knotted sphere, preprint Theorem 1.1).** There is a smooth 2-knot $K\subset S^4$ with infinite cyclic knot group that bounds no smoothly embedded three-ball and is topologically ambiently isotopic to the equator. Ordinary surgery on $K$ gives a smooth manifold $Y$ homeomorphic to $S^1\times S^3$, and for every smooth homotopy four-sphere $\Sigma$, $Y$ is not diffeomorphic to $(S^1\times S^3)# \Sigma$.

**Theorem 2.2 (covering spaces, preprint Theorem 1.2).** Let $X=S^4\setminus K$ be the open complement and $Y_n,E_n,X_n$ the connected covers corresponding to $n\mathbb{Z}$. For the knot of Theorem 2.1, each $Y_n$ is an exotic $S^1\times S^3$, each $E_n$ an exotic $S^1\times D^3$ (also with unmarked boundary), and $X_n$ an exotic $S^1\times\mathbb{R}^3$; the universal covers $\widetilde{Y}$ and $\widetilde{X}$ are an exotic $S^3\times\mathbb{R}$ and an exotic $\mathbb{R}^4$.

**Theorem 2.3 (evaluation on the marked tori, preprint Theorem 1.3).** Let $T\subset E$ be the framed torus of Section 2 of the paper; it has $n$ disjoint lifts $T_1,\dots,T_n$ in $Y_n$. Write $ℒ^{0,0}(Y_n)$ for the part of the lifted gl₂ skein lasagna module in homological and quantum degree zero, and $P_{m}$ for the filling with $m_j$ oppositely oriented parallel pairs in the collar of the $j$th torus. For every $n\ge 1$ there are a field extension $F/\mathbb{C}$, elements $u_1,\dots,u_n\in F$ algebraically independent over $\mathbb{C}$, and a $\mathbb{C}$-linear map $Φ_n$ from $ℒ^{0,0}(Y_n)$ to $F$ such that for every tuple of nonnegative integers $m=(m_1,\dots,m_n)$ one has $Φ_n(P_{m})=\prod_j(u_j+u_j^{-1})^{2m_j}$.

By Theorem 2.3 a single pair has value $t_j=(u_j+u_j^{-1})^2$, transcendental over $\mathbb{C}$; if $T_j$ lay in a smooth ball, the local relation would make the pair a complex multiple of the empty filling, a contradiction. Corollary 3.4 of the paper adds that the finite cyclic deck group of $Y_n$, $E_n$, $X_n$ injects into the smooth mapping class group, that on the universal cover the deck generator has infinite order in the smooth mapping class group, and that all these deck transformations are topologically isotopic to the identity. The paper notes that Theorem 2.1 contradicts Corollary 1.3 of a paper of Kawauchi in genus zero, and explains in one section why a common handle used by Kawauchi to compare two destabilizations need not exist.

## Outline of the proof

1. **Constructing the knot (Section 2).** Start from a circle times the exterior of a three-component link; filling all three meridians would give $S^1\times S^3$. Change two slopes and glue in a circle times a knot exterior at the third component to obtain $Y$. The link is arranged so that a single framed loop surgery reverses all three changes, giving the standard smooth $S^4$; the resulting belt sphere is $K$.
2. **From the evaluation to the smooth conclusions (Section 3).** Every compact surface in the standard $S^3\times\mathbb{R}$ lies in a smooth ball, and a lift of the torus to the universal cover lying in a smooth ball would also lie in one in a large enough finite cyclic quotient, contradicting Theorem 2.3. A smooth spanning ball would isotope $K$ to a small round sphere, so surgery would give $S^1\times S^3$, again a contradiction.
3. **Local trace formula.** Each circle factor of the torus is the fibre of one circle product and a loop in the three-dimensional base of the other. Representations of $\pi_1 Y$ send both loops to the identity, so the paper chooses $\mathrm{SL}_2$ representations of the two base groups separately, and the two opposite tori give $\operatorname{tr}(M)\operatorname{tr}(M^{-1})=\operatorname{tr}(M)^2$; in the $n$-fold cover each $T_j$ is arranged to give the same squared trace $t_j$ from both sides, varying independently from torus to torus.
4. **Restricting the links on the cut to width zero (Sections 4 and 5).** A relative Heegaard surface splits $Y_n$ into two caps. With the sweep operators of the [gluing and skein width paper](#/read/rel-skein-width), after localizing at the chosen traces only width-zero links are needed; positive width would produce a nonconstant polynomial family of characters forced to descend to the base group, contradicting the rigidity of Proposition 4.1 of the paper. The key fact is that traces on a figure-eight knot group can vary on an algebraic curve while staying constant along every polynomial family through the chosen point.
5. **Evaluating the pairing (Sections 6 and 7).** The charge decomposition of the [exotic four-spheres paper](#/read/rel-khovanov-four-spheres) splits off the summand generated by the empty link. One slope change produces an exceptional Seifert fibre of multiplicity two, and Theorem 6.3 of the paper treats all multiplicities at least two: the bidegree-$(0,0)$ morphisms in the exceptional solid torus are obtained from those of the regular annular product by setting the squared trace equal to 4. Finally the string diagrams on the two caps are contracted using the base representations; both sides evaluate by the same traces, and their product gives the functional of Theorem 2.3.

## Relation to arithmetic tensor geometry

Searching the paper for tensor, asymptotic spectrum, price, Strassen, adelic and spectral height: tensor occurs some thirty times, for tensor products of modules and complexes; the other words do not occur. The paper does not use tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, the adelic comparison or spectral heights. No chapter of this book treats the same problem. From the [exotic four-spheres paper](#/read/rel-khovanov-four-spheres) this paper borrows only the weight-zero calculations, charges and offsets, and it states that its smooth conclusions do not depend on that paper's results on exotic four-spheres; gluing and sweeps come from the [gluing and skein width paper](#/read/rel-skein-width). The [connected-sum monoid paper](#/read/rel-connected-sum-monoid) mentions the related calculations of this paper.

## Status and verification

- This is a preprint without peer review; all conclusions are claims of the preprint.
- The proof relies on the integration theorem, the sweep theorem and the weight-zero calculations of the two companion papers. The functional of Theorem 2.3 needs only one cutting of each $Y_n$, with no invariance under changes of cutting or deck transformations.
- Neither the README nor the paper mentions a Lean formalization; no third-party check is recorded in the public material.
- This page is based on the introduction, Section 3 and the theorem statements; the calculations of Sections 4 to 7 were not checked line by line.

## Source

OpenAI, [A smoothly knotted two-sphere with infinite cyclic knot group](https://github.com/openai/math/blob/main/preprints/A-smoothly-knotted-two-sphere-with-infinite-cyclic-knot-group-December-4-2026/paper.pdf), 4 December 2026.
