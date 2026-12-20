# Spectral flatness and the tripod

This chapter defines spectral flats, states the existence theorem for spectral flats with the structure of its proof, and then leaves Euclidean flats to study the shared-label rate at the three tips of a tripod: it proves upper and lower bounds for this rate states the tripod principle, and computes the critical shared-label rate $8/3$. The chapter depends on spectral spaces (Definition 2.4), the bounds for the price of a shared bit (Proposition 3.3), the shared-label rate (Definition 4.1), Proposition 4.2 and Corollary 4.3 from [Placements and prices](#/read/placements-prices), on Theorems 2.1 and 3.3 and the curvature Theorem 4.1 from [The Euclidean price theorem](#/read/euclidean-price-theorem), and on tripods (Definition 2.3, Example 2.6), metric trees (Definition 2.5) and the fact that metric trees are CAT(0) (Theorem 3.6) from [Metric and convex geometry](#/read/metric-geometry). Logarithms are binary throughout.

## Spectral flats

**Definition 1.1 (spectral flat).** A spectral flat of dimension $d$ is a copy of $\mathbb{R}^d$ with a spectral space structure (Definition 2.4 of [Placements and prices](#/read/placements-prices)) in which every binary wire costs its Euclidean length. Equivalently, $\mathbb{R}^d$ embeds isometrically in some spectral space.

**Remark 1.2.** By Theorem 2.1 of [The Euclidean price theorem](#/read/euclidean-price-theorem), the price of a shared bit on a spectral flat is forced to be the mean width: $\delta(V)=W(V)$. All shared-label prices on a spectral flat are therefore determined by Euclidean geometry, and by Theorem 3.3 of that chapter every three sites give the ratio 2.

**Theorem 1.3 (existence of spectral flats, preprint theorem).** Over every field there is a spectral flat of every positive finite dimension $d$.

Source: Theorem 1.2 of [379-1](#/papers/379-1).

**Remark 1.4.** Theorem 1.3 is the input to Theorem 1.1 of [The Euclidean price theorem](#/read/euclidean-price-theorem): on flats of unbounded dimension, Theorem 2.1 of that chapter determines the prices of shared labels, and concentration on high-dimensional frames gives one system on the prescribed Hilbert space (Remark 4.2 of that chapter).

## Structure of the existence proof

Theorem 1.3 is proved by contradiction. Assume there is a largest flat dimension. Field transfer reduces the question to a finite field whose largest flat dimension is some $k\ge1$. A configuration approaching the corners of a $(k+1)$-dimensional Euclidean cube could be filled in, rescaled and passed to a limit to give a larger flat, so the bound on dimension excludes those corners uniformly. The rest of the proof uses this geometric obstruction twice: once to compress networks exactly, and once to approximate tagged permutation gates locally. The table lists the steps with the sections of the paper and their dependencies.

| Step | Content | Depends on |
|---|---|---|
| Cube exclusion (Section 7 of the paper) | A largest flat dimension excludes the corners of a larger cube | The contradiction hypothesis and field transfer |
| Bounded-degree port graphs (Section 11) | For every placement in a spectral space, mean squared distance along edges controls the mean squared distance between all pairs of vertices | Cube exclusion |
| Local tests guide wire routing (Section 9) | An exact routing identity | Cube exclusion |
| Compression of exact networks (Sections 12–14) | Using tagged permutation gates, replace a network by a sum of networks with fewer bits crossing between groups, an exact reduction in size per copy | Bounded-degree port graphs |
| Approximation of tagged permutation gates (Section 10) | Implement the gates with borrowed wires and controlled error | The local routing identity |
| Simulation of many copies (Section 15) | Simulate many copies at smaller size per copy | Exact compression and the gate approximation |
| Contradiction (Section 16) | Distribute the trace of the compressed simulation on the original grid, contradicting a strict price bound | Simulation of many copies |

**Remark 2.1.** The approximation has an algebraic meaning. Let $I$ be the Kronecker product of the wires borrowed in the $k$ coordinate directions. A network intended to compute $f$ while returning those wires produces a tensor $X$ in the same spaces as $f\otimes I$, and its error is the ordinary difference $X-f\otimes I$. The simulation only needs the error to have price below $H(I)$ by a specified margin in each prescribed flat placement of the borrowed wires. Last step: let $Z$ be the exact tensor of a universal weighted computation on a grid and $Z'$ the tensor obtained by substituting the smaller simulations; the error estimate gives $H(Z-Z')<H(I)$. Programming the exact contraction on the grid to return $Z'+I$ makes the error exactly $I$, contradicting the strict price bound.

## The shared-label rate on a tripod

**Definition 3.1 (tripod configuration).** Suppose a spectral space contains a tripod with arms of lengths $\alpha,\beta,\gamma$ (Definition 2.3 of [Metric and convex geometry](#/read/metric-geometry)), that is, a center $o$ and three tips $A,B,C$, with the segments between $A,B,C$ and $o$ in the space. The wire lengths at the three tips are $\alpha+\beta$, $\beta+\gamma$, $\gamma+\alpha$, and the perimeter is $2(\alpha+\beta+\gamma)$. When all arms have length 1 it is called the unit-arm tripod.

**Remark 3.2.** A tripod is a metric tree and hence a CAT(0) space (Theorem 3.6 of [Metric and convex geometry](#/read/metric-geometry)); by Theorem 4.1 of [The Euclidean price theorem](#/read/euclidean-price-theorem) every spectral space embeds in a CAT(0) space, so tripods are compatible with the curvature condition on spectral spaces. The unit-arm tripod together with its center does not embed isometrically in any Euclidean space (Example 2.6 of [Metric and convex geometry](#/read/metric-geometry)), so it is not part of a spectral flat, and the ratio 2 of Remark 1.2 does not apply to it.

**Proposition 3.3 (range of the shared-label rate on a tripod).** In the configuration of Definition 3.1, the shared-label rate $D$ of the three tips satisfies

$$\max(\alpha+\beta,\beta+\gamma,\gamma+\alpha)\le D\le\alpha+\beta+\gamma.$$

For the unit-arm tripod, $2\le D\le3$.

*Proof.* The shared-label rate is $\delta(\{A,B,C\})$. By Proposition 3.3 of [Placements and prices](#/read/placements-prices) it is at least the diameter, the largest pairwise distance; taking the tree with the center $o$ as auxiliary point and the three arms as edges, it is at most the sum of the three arm lengths. ∎

**Proposition 3.4 (the lower bound from a tripod).** In the configuration of Definition 3.1,

$$\omega\ge\frac{2(\alpha+\beta+\gamma)}{D}.$$

For the unit-arm tripod, $\omega\ge6/D$. At the upper end $D=\alpha+\beta+\gamma$ of Proposition 3.3 the ratio is 2.

*Proof.* By Proposition 4.2 of [Placements and prices](#/read/placements-prices), $\omega\ge(a+b+c)/D$, where $a+b+c$ is the perimeter $2(\alpha+\beta+\gamma)$. ∎

**Example 3.5 (shared-label rate 8/3).** On the unit-arm tripod, if the shared-label rate of the three tips is $D=8/3$, Proposition 3.4 gives

$$\frac{6}{8/3}=\frac{9}{4}=2.25.$$

By contrast, the planar equilateral triangle of side 2 has the same pairwise distances as the tips of the unit-arm tripod, but by Proposition 3.2 of [The Euclidean price theorem](#/read/euclidean-price-theorem) its shared-label rate is the half-perimeter 3, and the ratio is 2.

## The critical shared-label rate

**Proposition 4.1 (tripod principle, preprint proposition).** Over an algebraically closed field, place three sites at pairwise distances $a_i+a_j$ for $i\ne j$, where $a_1,a_2,a_3\ge0$. Their shared-label rate $D(a)$ satisfies

$$D(a)\ge D^*(a):=a_1+a_2+a_3-(a_1^{-1}+a_2^{-1}+a_3^{-1})^{-1},$$

where the reciprocal term is zero when some $a_i=0$. Moreover, fix three infinite rays in a spectral space forming a metric tripod with origin $O$, and suppose their prices are homogeneous under radial dilation; in $D(a)$, place site $i$ on ray $i$ at distance $a_i$ from $O$. If $D(a)-D^*(a)$ vanishes at one positive triple, it vanishes at every positive triple. The same conclusion holds if the defect tends to zero as one arm tends to infinity with the other two held at fixed positive lengths.

Source: Proposition 8.1 of [379-6](#/papers/379-6). The first assertion applies to any placement with the specified distances; the second compares placements on a single tripod.

**Example 4.2 (computing the critical value 8/3).** For the unit-arm tripod, $a_1=a_2=a_3=1$ and

$$D^*(1,1,1)=3-(1+1+1)^{-1}=3-\frac{1}{3}=\frac{8}{3}.$$

So over an algebraically closed field Proposition 4.1 gives $D\ge8/3$, which is exactly the shared-label rate that makes the ratio $9/4$ in Example 3.5. More generally, for arms of common length $\lambda>0$, $D^*=3\lambda-\lambda/3=8\lambda/3$. With one long arm, $a=(1,1,L)$ gives $D^*=L+2-(2+L^{-1})^{-1}$, and $D^*-L\to3/2$ as $L\to\infty$.

*Proof.* The three reciprocals sum to $3/\lambda$, whose reciprocal is $\lambda/3$; substituting into the definition gives the first two formulas. For $a=(1,1,L)$ the reciprocals sum to $2+L^{-1}$, whose reciprocal tends to $1/2$ as $L\to\infty$, so $D^*-L=2-(2+L^{-1})^{-1}\to3/2$. ∎

```figure
fig-tripod-rate
```

**Proposition 4.3 (critical shared-label rate).** (a) If $\omega\le9/4$, then every price on the unit-arm tripod satisfies $D\ge8/3$. (b) If $\omega<9/4$, there is no price on the unit-arm tripod with shared-label rate $D=8/3$.

*Proof.* (a) By Corollary 4.3 of [Placements and prices](#/read/placements-prices), $D\ge6/\omega\ge6/(9/4)=8/3$. (b) A price with $D=8/3$ would give $\omega\ge6/(8/3)=9/4$ by Proposition 3.4, contradicting the hypothesis. ∎

**Remark 4.4.** The upper bound $\omega\le9/4$ is a preprint result stated in Theorems 2.1 and 2.2 of Chapter 11. Proposition 4.3 (a) derives $D\ge8/3$ from this upper bound, while Proposition 4.1 gives the same lower bound $D\ge D^*(1,1,1)=8/3$ unconditionally over an algebraically closed field. A unit-arm tripod attaining $D=8/3$ is the critical configuration: its shared-label rate equals $D^*$. Proposition 4.3 (b) is the starting point of the lower-bound proof in Chapter 11: under the strict-saving hypothesis $\omega<9/4$ such a tripod cannot occur, and the second assertion of Proposition 4.1 carries an equality obtained with one long arm to three equal arms. The paper also notes that once the lower bound is proved, the three wire lengths can be identified at every price maximizing the value of $M_n$ (Corollary 11.1 of [379-6](#/papers/379-6)).

**Corollary 4.5 (general arm length).** If $\omega\le9/4$, every price on the tripod with all arms of length $\lambda>0$ satisfies $D\ge8\lambda/3$.

*Proof.* The perimeter is $6\lambda$. By Corollary 4.3 of [Placements and prices](#/read/placements-prices), $D\ge6\lambda/\omega\ge6\lambda/(9/4)=8\lambda/3$. ∎

**Remark 4.6.** This repository only recomputes the arithmetic ($6/(8/3)=9/4$, Example 4.2, Corollary 4.5 and planar half-perimeters); it does not reproduce the proof of Proposition 4.1. See the mechanism page [Placed Tensors & Mean Width Pricing](#/algorithm/mean-width-pricing) and `atglab/mean_width.py`.

## Exercises

> Check: For a tripod with arms $1,1,t$ ($t>0$), what is the range of the shared-label rate of the three tips? At the upper end of the range, what ratio does Proposition 3.4 give?

> Solution: The pairwise distances are $2$, $1+t$, $1+t$, so $\max(2,1+t)\le D\le2+t$. The perimeter is $2(2+t)$, and at the upper end $D=2+t$ the ratio is 2. A ratio above 2 requires the shared-label rate to lie below the bound given by the tree through the center.

> Check: If some price on the unit-arm tripod has shared-label rate $D=5/2$, what does Proposition 3.4 give? Is this compatible with $\omega\le9/4$?

> Solution: $\omega\ge6/(5/2)=12/5=2.4$. This exceeds $9/4$ and contradicts the upper bound, so under $\omega\le9/4$ no such price exists; this is Proposition 4.3 (a).

> Check: The planar equilateral triangle of side 2 and the tips of the unit-arm tripod have the same pairwise distances. Write down the range of the shared-label rate given by Proposition 3.3 for each configuration.

> Solution: Equilateral triangle: the diameter is 2, a path tree along two sides has length 4, and the tree through the circumcenter has length $3\cdot2/\sqrt{3}=2\sqrt{3}$, so $2\le D\le2\sqrt{3}$; by Proposition 3.2 of [The Euclidean price theorem](#/read/euclidean-price-theorem) the planar value is in fact $D=3$. Tripod: $2\le D\le3$; the center is only at distance 1 from the three tips, so the upper bound is smaller.

> Check: Why does part (b) of Proposition 4.3 need the strict inequality $\omega<9/4$?

> Solution: If $\omega=9/4$, the lower bound $\omega\ge9/4$ given by the rate $8/3$ is equal to it, and there is no contradiction. Only under a strict saving is $D=8/3$ excluded.

> Check: Take a tripod with arms $1,2,3$. Find the wire lengths on the three endpoints, the range of the shared-label rate from Proposition 3.3, $D^*(1,2,3)$, and the ratios given by Proposition 3.4 when $D$ equals $D^*$ and when it is at the top of the range. Compare with the planar triangle that has the same pairwise distances.

> Solution: The wire lengths are $1+2=3$, $2+3=5$, $3+1=4$, with perimeter 12, so $5\le D\le6$. The sum of reciprocals is $1+\frac{1}{2}+\frac{1}{3}=\frac{11}{6}$, so $D^*=6-\frac{6}{11}=\frac{60}{11}\approx5.455$, inside the range; over an algebraically closed field Proposition 4.1 gives $D\ge\frac{60}{11}$. At $D=D^*$ the ratio is $12\cdot\frac{11}{60}=\frac{11}{5}=2.2$, and at the top $D=6$ it is 2. The planar triangle with sides 3, 4, 5 has the same pairwise distances; by Proposition 3.2 of [the Euclidean price theorem](#/read/euclidean-price-theorem) its shared-label rate is the half-perimeter 6 and the ratio is 2.

> Check: Take a tripod with arms $0,1,1$ (the first endpoint is the centre). Find the range of Proposition 3.3 and $D^*(0,1,1)$, and interpret the result.

> Solution: The wire lengths are $0+1=1$, $1+1=2$, $1+0=1$, so the range is $2\le D\le2$ and $D=2$. One arm is zero, so the reciprocal term is taken as zero and $D^*=0+1+1=2$, equal to $D$. The ratio is $4/2=2$. The three points lie on a segment with the centre in the middle, so the configuration embeds isometrically in a line, in agreement with the ratio 2 of Theorem 3.3 of [the Euclidean price theorem](#/read/euclidean-price-theorem).

> Check: For a tripod with arms $1,1,t$ ($t>0$), take $D=D^*(1,1,t)$. Show that the ratio of Proposition 3.4 equals $\frac{2t^2+5t+2}{(t+1)^2}$, that it is at most $9/4$, with equality only at $t=1$. Compute the values for $t=2$ and $t=\frac{1}{2}$.

> Solution: The sum of reciprocals is $2+\frac{1}{t}=\frac{2t+1}{t}$, so $D^*=2+t-\frac{t}{2t+1}$. Hence $(2t+1)D^*=(2+t)(2t+1)-t=2t^2+4t+2=2(t+1)^2$, and the ratio is $\frac{2(2+t)}{D^*}=\frac{(2+t)(2t+1)}{(t+1)^2}=\frac{2t^2+5t+2}{(t+1)^2}$. Moreover $\frac{9}{4}-\frac{2t^2+5t+2}{(t+1)^2}=\frac{9(t+1)^2-4(2t^2+5t+2)}{4(t+1)^2}=\frac{(t-1)^2}{4(t+1)^2}\ge0$, with equality exactly when $t=1$. For $t=2$, $D^*=\frac{18}{5}$ and the ratio is $\frac{20}{9}\approx2.222$; for $t=\frac{1}{2}$, $D^*=\frac{9}{4}$ and the ratio is again $\frac{20}{9}$. This is arithmetic about $D^*$ only: if the shared-label rate were exactly $D^*$, equal arms would give the largest ratio.

> Check: Proposition 4.3 (a) uses the upper bound $\omega\le9/4$. If one only uses $\omega\le3$ from the schoolbook algorithm ($n^3$ products give $R(M_n)\le n^3$), what does the same argument give on the unit-arm tripod?

> Solution: By Corollary 4.3 of [placements and prices](#/read/placements-prices), $D\ge6/\omega\ge6/3=2$. This is exactly the lower bound of Proposition 3.3 (the diameter 2), so there is no new information. The bound $D\ge8/3$ comes from the upper bound $9/4$ on $\omega$; without that hypothesis the conclusion does not follow.
