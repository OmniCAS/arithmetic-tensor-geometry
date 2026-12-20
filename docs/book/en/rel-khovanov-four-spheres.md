# Exotic four-spheres detected by Khovanov homology

This preprint constructs a family of smooth homotopy four-spheres and separates them from the standard $S^4$ by the skein lasagna module of Khovanov homology, and on that basis claims to disprove the smooth four-dimensional Poincaré conjecture. It further claims that every handle decomposition of these spheres needs both one-handles and three-handles, and that removing a ball gives an exotic four-ball that does not embed smoothly in $S^4$. Published by OpenAI on 4 December 2026.

## Problem and background

**Definition 1.1 (smooth homotopy four-sphere).** A closed smooth four-manifold homotopy equivalent to $S^4$. By Freedman's theorem it is homeomorphic to $S^4$. The smooth four-dimensional Poincaré conjecture asserts that every such manifold is diffeomorphic to $S^4$.

**Definition 1.2 (skein lasagna module).** The paper uses the gl₂ version of Morrison, Walker and Wedrich. Choose finitely many disjoint four-balls in the interior of a four-manifold and place a normally framed oriented surface in their complement. The surface meets each ball boundary in a framed link, and the ball is labelled by a class in the bigraded Khovanov homology of that link; such data form a filling. The module is the linear span of fillings modulo isotopy relative to the boundary collar, multilinearity in the labels, and substitution: a labelled ball may be replaced by any filling of that ball whose evaluation equals the label. The filling with empty surface and no input balls is the vacuum.

On the standard $S^4$ every filling misses a point and so lies in a four-ball; evaluating there leaves a scalar multiple of the empty surface, so the module is spanned by the vacuum. The paper recalls the following earlier results. The earlier Khovanov approach centred on Rasmussen's invariant $s$ (with $|s(K)|\le 2g_4(K)$): Freedman, Gompf, Morrison and Walker proposed looking for a knot with $s(K)\ne 0$ that is smoothly slice in a punctured homotopy sphere; for punctured Gluck twists $s$ vanishes on all such knots (Manolescu, Marengon, Sarkar, Willis); the five candidate knots of Manolescu and Piccirillo were shown by Nakamura not to be smoothly slice. Manolescu asked whether the module can detect exotic smooth structures on closed four-manifolds, and the paper states that Theorem 2.1(1) answers this affirmatively; Kirby's Problem 4.18 asks whether a closed simply connected smooth four-manifold has a handle decomposition without one-handles, and whether one- and three-handles can be omitted together.

## Main results

The construction uses two knots $K_0,K_1$. Each enters the manifold through the exterior of two parallel strands of a long knot, crossed with a circle; such a piece is called a knot bar. For any two knots the resulting closed manifold $X(K_0,K_1)$ is a homotopy sphere. Take satellite knots $K(p)$ whose companion is the $(2,p)$ torus knot, choose a sequence of prime pairs by Proposition 3.3 of the paper, and put $X_i=X(K(p_{i1}),K(p_{i2}))$, $i\ge 1$.

**Theorem 2.1 (main theorem, preprint Theorem 1.1).** Let $X_i$ be any member of this sequence.

1. There is a normally framed oriented torus in $X_i$ such that the surfaces made of $j$ pairs of parallel copies (one of each orientation in every pair) are linearly independent for $j\ge 0$ in the rational gl₂ skein lasagna module of $X_i$.
2. For every oriented smooth homotopy four-sphere $S$, the connected sum $X_i # S$ is homeomorphic but not diffeomorphic to $S^4$, and every handle decomposition of it contains both a one-handle and a three-handle. In particular these conclusions hold for $X_i$ itself.
3. Deleting the interior of a coordinate ball from any sphere in (2) gives an exotic compact four-ball that admits no smooth embedding in the standard $S^4$.

**Theorem 2.2 (torus detection, preprint Theorem 1.2).** In $X_i$ take the core torus of the cap on polygon 0 with the product framing from its normal disk; on reversing orientation, reverse one normal by a constant reflection. In the closed one-colour evaluation $V(X_i)$ with integral lifts over a field of characteristic zero, the images in $H^{0,0}V(X_i)$ of the surfaces in Theorem 2.1(1), including the empty filling, are linearly independent.

The paper states explicitly that it does not know whether the surface classes in (1) stay independent after arbitrary connected sum, and that (3) does not settle the smooth Schoenflies problem. It also notes that the gauge-theoretic proof is independent of this one: take the sphere $E$ of the [monopole degree paper](#/read/rel-monopole-degrees) and the [Yamabe invariant paper](#/read/rel-yamabe-four-sphere); for every positive integer $u$, $X=(#^u X_i)# E$ and all its positive connected-sum powers satisfy the handle and embedding conclusions of Theorem 2.1, and for $u$ large these powers are pairwise nondiffeomorphic even after forgetting orientation.

## Outline of the proof

1. **From Theorem 2.2 to Theorem 2.1(1).** The signed integration theorem of the [gluing and skein width paper](#/read/rel-skein-width) ensures that the evaluation respects the relations of the skein lasagna module. On a homotopy four-sphere $H^1$ and $H^2$ vanish, so the space of trivializations of the integral dual cocycle is nonempty and path connected, so a rational linear relation in the module passes to the evaluation.
2. **Handles and embeddings (cited from the companion paper).** Let $P(S)$ be the complex of the coordinate puncture of a homotopy sphere $S$ at the empty link with trivial lift. The torus pairs show that $H^*P(X_i)$ is infinite-dimensional. The puncture of $X_i # S$ is the boundary connected sum of the two punctures, and the gluing theorem gives $P(X_i # S)\simeq P(X_i)\otimes P(S)$, so by Künneth its cohomology is either infinite-dimensional or zero. The puncture of $S^4$ gives only the vacuum line, and the companion theorem on homotopy spheres without one-handles says that a homotopy sphere with a decomposition without one-handles also gives only the vacuum line. Hence every decomposition has a one-handle, and the dual decomposition gives a three-handle. If the puncture embedded smoothly in $S^4$, capping the complement would give a homotopy sphere $S''$, contradicting (2) applied to $X_i # (S # S'')$.
3. **Squared trace (computation).** If a three-dimensional cut contains $S^1\times U$ with $U$ a surface with boundary, a closed curve $\gamma$ in $U$ gives a torus $S^1\times\gamma$. The class of two oppositely oriented copies is identified with the regular function on the $\mathrm{PGL}_2$ character variety of $\pi_1 U$

$$t(\gamma)=\operatorname{tr}(G)\operatorname{tr}(G^{-1})=\frac{\operatorname{tr}(G)^2}{\det G}$$

where $G$ represents the projective holonomy along $\gamma$. Every local system on a closed homotopy sphere is trivial, so the argument uses two cuts: one computes the fundamental group, the other keeps the four caps on the bars, with a bundle $O$ of four-holed spheres on the other side. The matching equations have two properties: a rational curve through a generic solution cannot vary the characters on the knot pieces or the matching traces, yet with the knot holonomies fixed the matching data still vary on a smooth surface on which each polygon trace has nonzero differential.
4. **Reduction to the empty link.** A link crossing a cutting torus forces a pole in a trace operator, which the rational rigidity of the previous step excludes; the remaining links miss the cutting tori, and conserved charges are used to project to the vacuum summand.
5. **Annular representation theorem (new tool, preprint Theorem 7.1).** In the solid torus, the winding-zero heart for the grading $\delta=h+q$ is identified with the symmetric tensor category of finite-dimensional graded representations of the arc group $\mathrm{PGL}_2[[u]]$.
6. **Filling estimate.** Cutting $O$ along its four-holed page and resolving crossings by twist curves shows that gluing the empty filling of $O$ introduces no relation among the powers of the squared trace.

## Relation to arithmetic tensor geometry

Searching the paper for tensor, asymptotic spectrum, price, Strassen, adelic and spectral height: tensor occurs about three hundred times, always for (derived) tensor products of chain complexes and modules, tensor categories in Khovanov theory and tensor products of representations; the other words do not occur. The paper does not use tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, the adelic comparison or spectral heights. The common prime of good reduction used in the paper serves only to choose the knot parameters. No chapter of this book treats the same problem. Within the family, the [knotted two-sphere paper](#/read/rel-knotted-two-sphere) borrows the weight-zero calculations and charge decomposition of this paper, and the [connected-sum monoid paper](#/read/rel-connected-sum-monoid) borrows its profile theorem.

## Status and verification

- This is a preprint without peer review; all conclusions are claims of the preprint.
- The proof relies on the signed integration theorem and the theorem on homotopy spheres without one-handles from the companion paper.
- Neither the README nor the paper mentions a Lean formalization; no third-party check is recorded in the public material.
- The paper runs to about twelve thousand lines. This page is based on the introduction and the overview in Section 1; the detailed arguments of Parts II to IV were not checked line by line.

## Source

OpenAI, [Exotic four-spheres detected by Khovanov homology](https://github.com/openai/math/blob/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026/paper.pdf), 4 December 2026.
