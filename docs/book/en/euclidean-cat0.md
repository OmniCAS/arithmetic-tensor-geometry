# Euclidean Tensor Geometry & CAT(0) Spaces

The direct progenitor of Arithmetic Tensor Geometry is Family 379 (November 24, 2026; seven preprints), anchored by *Euclidean geometry in the asymptotic spectrum of tensors* and *The matrix multiplication exponent is nine fourths*.

## From Strassen Spectral Points to Placed Tensors

On a finite set $S$ of sites, a Strassen **spectral point** $F_S$ assigns a nonnegative real number $F_S(T)$ to each tensor placed on $S$ such that:

- **Monotonicity under restriction**: independent linear maps at each site $s \in S$ cannot increase $F_S$.
- **Multiplicativity on tensor products**: $F_S(T_1 \otimes T_2) = F_S(T_1) \cdot F_S(T_2)$ with $F_S(1) = 1, F_S(0) = 0$.
- **Additivity on direct sums**: $F_S(T_1 \oplus T_2) = F_S(T_1) + F_S(T_2)$ using disjoint blocks at every site.

Placing tensor legs at sites $x = (x_1, \dots, x_r)$ in a real Hilbert space $K$ and taking scaled logarithms yields a **spectral price**:

$$H(T; x) = W(S) \cdot \log_2 F_S(T)$$

where $W(S) = \sqrt{2\pi} \cdot E[\max_{s \in S} ⟨g, s⟩]$ is the **normalized mean width** of the convex hull of $S$. In the Euclidean plane $\mathbb{R}^2$, $W(S)$ equals exactly half the perimeter of the convex hull.

## The Shared-Bit Pricing Law

Let $Δ_S(q) = \sum_{j=1}^{q} \otimes_{s \in S} e_j$ denote the diagonal tensor sharing a single $q$-valued label across all sites in $S$. Theorem 1.1 proves that over every field $k$ and real Hilbert space $K$, there exists a compatible spectral price system $H(T; x)$ satisfying:

1. **Binary wires**: sharing one bit ($q=2$) between $u$ and $v$ costs exactly the Euclidean distance $‖u - v‖$.
2. **Shared labels**: $H(Δ_S(q)) = W(S) \cdot \log_2 q$. On a planar triangle of perimeter $P$, one shared bit costs $P/2$, whereas three independent edge wires cost $P$.
3. **Convex-hull absorption**: inserting an extra copy of an already shared label inside the convex hull of $S$ adds zero price.

## Leaving Euclidean Flats: The CAT(0) Tripod and 9/4

A crucial detail often glossed over in popular summaries is that **pure Euclidean flats only yield the trivial lower bound $\omega \ge 2$ for square matrix multiplication**.

The matrix multiplication tensor $T_n = \sum_{i,j,k=1}^{n} e_{ij} \otimes e_{jk} \otimes e_{ki}$ consists of three independent edge wires on sites $A, B, C$, costing $(\text{perimeter}) \cdot \log_2 n$. A rank-$r$ decomposition supplies $T_n$ from one three-way shared label of size $r$ and unit rate $D$, giving:

$$(\text{perimeter}) \cdot \log_2 n \le D \cdot \log_2 r \implies \omega \ge \frac{\text{perimeter}}{D}$$

- **On any Euclidean flat**: $D = P/2$, locking the ratio at $P / (P/2) = 2$.
- **In a non-Euclidean $\mathrm{CAT}(0)$ space**: take three tips of a unit-arm **tripod**. Pairwise distances are all $2$, giving perimeter $6$, while the shared-label rate is $D = 8/3$:

$$\omega \ge \frac{6}{8/3} = \frac{9}{4} = 2.25$$

Assuming $\omega < 9/4$ excludes such tripods, synchronizing sphere-tensor prices and allowing iterated compression of trivalent networks that violates an independent-list distinctness lower bound. See [Placed Tensors & Mean Width Pricing](#/algorithm/mean-width-pricing) and `atglab/mean_width.py`.
