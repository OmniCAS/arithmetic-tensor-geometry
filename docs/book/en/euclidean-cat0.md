# Euclidean Tensor Geometry & CAT(0) Spaces

The direct progenitor of Arithmetic Tensor Geometry is Family 379 (November 24, 2026; seven preprints), anchored by *Euclidean geometry in the asymptotic spectrum of tensors* and *The matrix multiplication exponent is nine fourths*.

> **Notation**: this chapter follows those two papers: logarithms are binary ($\log_2$), $\mathbb{E}$ is expectation and $‖\cdot‖$ the Euclidean norm. The December paper *Simultaneous adelic comparison* switches to natural logarithms; see the note at the start of the next chapter.

## From Strassen Spectral Points to Placed Tensors

On a finite set $S$ of two or more sites, a Strassen **spectral point** $F_S$ assigns a nonnegative real number $F_S(T)$ to each tensor placed on $S$, subject to three rules:

- **Monotonicity under restriction**: independent linear maps at each site $s \in S$ cannot increase $F_S$.
- **Multiplicativity on tensor products**: $F_S(T_1 \otimes T_2) = F_S(T_1) \cdot F_S(T_2)$ with $F_S(1) = 1, F_S(0) = 0$.
- **Additivity on direct sums**: $F_S(T_1 \oplus T_2) = F_S(T_1) + F_S(T_2)$ using disjoint blocks at every site.

Logarithms turn products into sums: a positive multiple of $\log_2 F_S(T)$ is called a **price**, with $\log_2 0 = -\infty$. Place the legs of a tensor at sites $x = (x_1, \dots, x_r)$ of a real Hilbert space $K$; the multiple chosen in the paper is the mean width of the sites:

$$H(T; x) = W(S) \cdot \log_2 F_S(T)$$

Here $W(S)$ is the **normalized mean width** of the convex hull of $S$: the length of a one-dimensional projection averaged over directions, times the constant that gives a segment its length. Equivalently, for a standard Gaussian vector $g$ in the span of $S$,

$$W(S) = \sqrt{2\pi} \cdot \mathbb{E}[\max_{s \in S} ⟨g, s⟩]$$

A single site has width 0 and two sites have width equal to their distance; in the plane $\mathbb{R}^2$, $W(S)$ is half the perimeter of the convex hull (a segment counts twice).

## The Shared-Bit Pricing Law

Let $Δ_S(q) = \sum_{j=1}^{q} \otimes_{s \in S} e_j$ denote the diagonal tensor sharing one $q$-valued label across the sites of $S$; for two sites and $q = 2$ it is a binary **wire**. Theorem 1.1 (Euclidean prices) states that over every field $k$ and every real Hilbert space $K$ there is a compatible assignment of prices $H(T; x)$ such that:

1. **Wires and shared labels**: a binary wire between $u$ and $v$ costs $‖u - v‖$; more generally $H(Δ_S(q)) = W(S) \cdot \log_2 q$ for every nonempty finite $S \subset K$ and every integer $q \ge 1$.
2. **Spectral points, compatibly**: for each finite $S$ of positive diameter there is a spectral point $F_S$ with $H(T; x) = W(S) \log_2 F_S(T)$ for tensors placed in $S$; enlarging $S$ (adjoining one-dimensional factors at unused sites) leaves $H(T; x)$ unchanged.
3. **Distances only, homogeneous of degree one**: for nonzero $T$ the price depends on the placement only through the labeled distances $‖x_i - x_j‖$, and $H(T; tx) = t H(T; x)$ for $t \ge 0$.

The shared-label formula is forced: every compatible spectral system realizing the wire distances on a whole Euclidean flat gives $Δ_S(q)$ the same value. Existence rests on the **existence of spectral flats** (Theorem 1.2): over every field there is a spectral flat of every positive finite dimension, that is, a copy of $\mathbb{R}^d$ with compatible spectral prices whose binary wires cost their Euclidean lengths. Two consequences are used constantly:

- **Planar triangle**: on a triangle of perimeter $P$, one bit shared by the three vertices costs the **half-perimeter** $P/2$, whereas three independent edge wires cost the **full perimeter** $P$.
- **Incremental bound and hull absorption**: if a tensor already carries the label on $S$, appending a copy at $z$ raises its price by at most $(W(S \cup \{z\}) - W(S)) \log_2 q$; in particular a copy can be inserted anywhere on the segment joining two existing copies at no extra price.

Formalization scope (per `lean/docs/379.md` in `openai/math`): Lean covers prices and the mean-width formula in Euclidean space of any finite dimension; the extension to infinite-dimensional real Hilbert spaces is not formalized.

```figure
fig-hull-absorption
```

## Leaving Euclidean Flats: The CAT(0) Tripod and 9/4

A crucial detail often glossed over in popular summaries is that **pure Euclidean flats only yield the trivial lower bound $\omega \ge 2$ for square matrix multiplication.**

In the matrix multiplication tensor $T_n = \sum_{i,j,k=1}^{n} e_{ij} \otimes e_{jk} \otimes e_{ki}$ each of the indices $i, j, k$ is shared by two sites, so it is a tensor product of three independent wires among sites $A, B, C$ and costs the sum of the three wire lengths times $\log_2 n$. A rank decomposition with $r$ terms supplies the same tensor from a single three-way shared label with $r$ values (the choice of term), followed by a linear map at each site. If that three-way label costs $D$ per bit, monotonicity gives:

$$(\text{perimeter}) \cdot \log_2 n \le D \cdot \log_2 r \implies \omega \ge \frac{\text{perimeter}}{D}$$

- **On any Euclidean flat**: $D = P/2$, so the ratio is always $P / (P/2) = 2$.
- **On a unit-arm tripod**: three arms of unit length meet at a point, geodesics between tips pass through that point, so the tips are pairwise at distance $2$ and the perimeter is $6$. A tripod is a metric tree: nonpositively curved ($\mathrm{CAT}(0)$) but not a Euclidean flat. The paper's statement here is conditional: **if** the shared-label rate at the three tips is $D = 8/3$, the ratio is

$$\frac{6}{8/3} = \frac{9}{4} = 2.25$$

**Where $8/3$ comes from.** Pass to the limit along tensor powers $T_n^{\otimes j} \simeq T_{n^j}$ in the inequality above: $\log_2 r / \log_2 n$ tends to $\omega$, so every price satisfies $D \ge \text{perimeter} / \omega$. The upper bound $\omega \le 9/4$ was already known (the paper cites OpenAI over $\mathbb{C}$ and Amanov–van den Berg–Zuiddam over every field), so on the unit-arm tripod $D \ge 6 / (9/4) = 8/3$: the value $8/3$ is the least shared-label rate compatible with the upper bound, and a tripod attaining it is the critical configuration. Conversely, under a strict saving $\omega < 9/4$ a tripod with $D = 8/3$ would give $\omega \ge 9/4$, a contradiction, so such a tripod **cannot occur**. The lower-bound proof exploits exactly this exclusion: a rectangular multiplication decoder first determines the limiting rate when one arm is long, the rigidity of polynomial multiplication carries the equality to three equal arms, and once the tripod is excluded the prices of sphere tensors synchronize, trivalent tensor networks can be compressed repeatedly, and the result contradicts a volume lower bound for testing distinctness in many independent lists.

This repository only recomputes the arithmetic ($6 / (8/3) = 9/4$, $D \ge \text{perimeter} / \omega$ and planar half-perimeters); it does not reproduce the derivation of $D = 8/3$. See [Placed Tensors & Mean Width Pricing](#/algorithm/mean-width-pricing) and `atglab/mean_width.py`.

```figure
fig-rect-exponent
```

## Stretching one side of matrix multiplication

Suppose the inner dimension is $n^t$ and the outer two are both $n$. How close can the cost stay to output size? Order the growth exponents as $x\ge y\ge z>0$. The [379 scope document](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/379.md) gives the formula

$$\omega(x,y,z)=x+y+\frac{\max(0,(x+y)z-xy)^2}{4xyz}.$$

Take $x=y=1$ and $0<t=z\le1$. When does the square start adding to two? At $t=1/2$ it is still zero. At $t=3/4$ it adds $(1/2)^2/3=1/12$, giving $25/12$. At $t=1$ we recover $9/4$. [Move the short side](#/lab?preset=rect-softw) to see the curve rise smoothly out of its flat part. The exponent describes asymptotic growth. It gives no hardware timing.

**Where upper and lower bounds meet.** [Pass, first posted 20 October, Theorem 1.1](https://arxiv.org/abs/2610.28627) packs polynomial products into a fixed block identity. For every $\gamma>0$ the recursion uses $O(n^{9/4+\gamma})$ integer arithmetic operations with enormous hidden constants. [Amanov, van den Berg and Zuiddam, 21 October, Theorems 1.1–1.2](https://arxiv.org/abs/2610.30054) give arbitrary-field and rectangular upper bounds. Their barrier concerns the existing degeneration ingredients. [Doğan and colleagues, 6 November](https://arxiv.org/abs/2611.09716) use a fractional symmetrized tensor value for sums with a shared leg. The [24 November lower bound](#/papers/379-6) must address every allowed algorithm, hence the compression argument above.

## What else can these prices constrain?

**The same exponent under different assumptions.** For [Fourier transforms](#/papers/379-4), each gate forms $au+bv$. For a finite abelian group whose order is invertible in the field and whose required roots of unity exist there, the claimed lower bound is $\Omega(n\sqrt{\log n})$ and the upper bound is $O_\epsilon(n(\log n)^{1/2+\epsilon})$ for every $\epsilon>0$. Batching independent inputs scales the lower bound linearly even with shared gates. [Integer multiplication](#/papers/379-5) counts reads, writes and movement on fixed tapes. The near-square-root logarithmic upper bound is unconditional. Its lower bound requires variable-count Weak ETH. Neither case guarantees attainment at the endpoint.

**Paths, trees and grids.** Label each edge. At each vertex look up a table entry using incident labels. Multiply the entries and sum across all labelings to obtain the state sum. A path allows sequential updates. A tree lets us reuse subtree results. A grid cut crosses many edges at once. Width gives intuition, but excluding arbitrary cancellations and reuse still requires a circuit lower bound. The [hierarchy paper](#/papers/379-2) uses the three graphs to separate arithmetic formulas, branching programs, circuits and circuits with witness summation. The [cycle and permanent paper](#/papers/379-3) also gives degree-component border complexity at least $\exp(c(\log N)^2/(\log\log N)^2)$ for directed Hamiltonian cycle, for an absolute $c>0$ and N sufficiently large in each characteristic. The permanent requires excluding characteristic two.

**A set-family test.** The [sunflower paper](#/papers/379-7) seeks r sets with identical pairwise intersections. Why is exponential dependence on k necessary? Partition a universe into k blocks of $r-1$ elements and choose one element in each block. This yields $(r-1)^k$ sets. In a sunflower, the r choices in each block must be all equal or all distinct. There are too few elements for the latter. The former makes all r sets identical. The claimed upper bound $B_r^k$ puts growth between two exponentials while leaving the optimal base open.

## From exact expressions to approximate quantum states

Can approximation sharply reduce the number of terms? [Labib, 13 December, Theorem 1 and Corollary 2](https://hexagonmath.org/pdf/2612.01650v1#page=2) considers m copies of a T state. Write $\chi_\delta$ for the fewest stabilizer states in a linear combination within Euclidean error $\delta$ of the target. Converting a CCZ approximation into one for two crossing identity wires makes [planar stability](#/papers/382-1) applicable.

Under Hypothesis 3, at error $2^{-m}$ the paper gives $\liminf_m (\log_2\chi_{2^{-m}})/m\ge1/448$. For fixed error below $1/\sqrt{2}$ the corollary gives superpolynomial growth. An exponential lower bound at every fixed error below one additionally assumes transfer inequality (14). The precision regimes matter. Compare the [arc bound for retrieval](#/read/follow-ups).
