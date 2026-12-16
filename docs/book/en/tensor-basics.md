# From bilinear algorithms to the asymptotic spectrum

Why does matrix multiplication give a three-way tensor? Why would a lower bound require functions respecting both addition and multiplication? Here is the argument connecting the two questions. Work over the complex numbers and take logarithms to base 2.

## Encoding an algorithm by an integer

Write a bilinear map $B:U\times V\to W$ as $B(x,y)=\sum_{s=1}^r f_s(x)g_s(y)w_s$. Count products of two linear forms. Listing the linear operations before and after the products gives precisely a rank decomposition in $U^*\otimes V^*\otimes W$. Its shortest length is the bilinear rank. An arithmetic circuit also pays for additions, so the two costs need not agree at a fixed size.

**Recall the direction of restriction.** Write $S≼ T$ if separate linear maps on the factors turn $T$ into $S$. Set $D_r=\sum_{i=1}^r e_i\otimes e_i\otimes e_i$. Our decomposition says $B≼ D_r$. Send the three copies of $e_s$ to $f_s,g_s,w_s$. Conversely, the columns of the three maps recover the algorithm.

$$Q(T)=\max\{q:D_q≼ T\},\qquad R(T)=\min\{r:T≼ D_r\}.$$

The right side measures preparation cost. The left side counts the independent products one can extract. Flatten a tensor into a matrix by separating one factor from the rest. Restriction can only decrease matrix rank, so each flattening rank lies between $Q$ and $R$.

## Why take tensor powers?

Pairing the multiplication terms of two algorithms gives $R(S\otimes T)\le R(S)R(T)$. Group corresponding factors to see that $D_r\otimes D_s$ is isomorphic to $D_{rs}$. Tensor powers let us study costs per copy. For a nonzero tensor, subadditivity gives

$$\log_2 \widetilde R(T)=\lim_{k\to\infty}\frac{\log_2 R(T^{\otimes k})}{k}=\inf_{k\ge 1}\frac{\log_2 R(T^{\otimes k})}{k}.$$

For a quick proof, fix a block size $m$ and write $k=am+b$. Pay for $a$ blocks of size $m$. The cost of the remaining at most $m-1$ copies vanishes after division by $k$. The limsup is thus bounded by the unit cost of every fixed block.

Let $M_n$ denote matrix multiplication. Writing row, column and summation indices as pairs gives $M_n\otimes M_m\simeq M_{nm}$. Strassen’s seven products imply $R(M_2)\le 7$ and recursion gives $\omega\le \log_2 7$. Better algorithms may process many copies at once. The standard rank characterization of the exponent is $\omega=\log_2\widetilde R(M_2)$. Take this as given on a first pass. Going from rank to arithmetic cost requires block recursion, and the converse uses bilinearization of circuits.

> Check: Would a proof of $R(M_2)=7$ imply $\omega\ge \log_2 7$?

> Solution: No. The one-copy cost is only the first term in the limit. A single strict improvement $R(M_{2^k})<7^k$ would give a better exponent by recursion with that block size.

## What a spectral point buys us

For tensors of fixed order, choose a nonnegative real function $F$, monotone under restriction, additive under direct sum, multiplicative under tensor product and normalized by $F(D_1)=1$. Direct sums split the space at every party, giving $F(D_r)=r$. Apply the two restrictions from the first section to $T^{\otimes k}$ and take roots.

$$Q(T^{\otimes k})^{1/k}\le F(T)\le R(T^{\otimes k})^{1/k}.$$

The supremum on the left is the asymptotic subrank and the infimum on the right is the asymptotic rank. This much follows from the axioms. **Strassen’s duality theorem** adds that for the usual tensor semiring with restriction, these limits are the minimum and maximum of $F(T)$ over all spectral points. The difficult part is showing that spectral points suffice to separate asymptotically infeasible conversions. We can use that separation theorem as a black box here.

Construct one $F$ by flattening a three-way tensor along the first factor. Direct sums yield block diagonal matrices, tensor products give Kronecker products, and restrictions act by matrix multiplication on both sides. Thus flattening rank satisfies the axioms. For $M_n$, fixing the first input coordinate $(i,j)$ gives slices $\sum_k e_{jk}\otimes e_{ki}$ with disjoint supports. Hence $F(M_n)=n^2$, giving a lower bound of 2. The other flattenings do just as well.

> Check: Why not take the geometric mean of the three flattening ranks as a new spectral point? Try two tensors with ranks $(2,2,1)$ and $(1,2,2)$.

> Solution: Let the first pair of parties share a bit in one tensor and the last pair share it in the other, fixing the remaining party. The direct sum has ranks $(3,4,3)$, whose mean is $36^{1/3}$. The sum of the individual means is $2\cdot 4^{1/3}$. Additivity fails.

## Why placement is harder than choosing a flattening

Place the three parties at distinct points. Suppose pairwise labels cost $a,b,c$ per bit and a common label costs $w>0$. With $H=w \log_2 F$, tensor products add prices while block sums satisfy

$$H(S\oplus T)=w \log_2(2^{H(S)/w}+2^{H(T)/w}).$$

Matrix multiplication consists of three independent pairwise labels. Hence $(a+b+c)\log_2 n\le w \log_2 R(M_n)$. Taking powers gives $\omega\ge(a+b+c)/w$. Can one choose compatible prices across all placements that make this ratio exceed 2?

The [Euclidean prices preprint](#/papers/379-1) claims one can realize all lengths in the plane at once, and $w$ must equal half the hull perimeter. The ratio stays at 2. The leaf distances of a tripod also occur in a planar equilateral triangle. The difference appears when we require compatibility with its center and all further sites. A tree with unit arms has a center at distance 1 from all leaves. An equilateral triangle of side 2 has circumradius $2/\sqrt{3}$. Identical three-point distances give different extension problems.

**Two ways forward.** For stronger lower bounds, see [nonpositive curvature and tripods](#/read/euclidean-cat0) and watch the conditional role of the critical price. For arithmetic, take just the planar case into [the product formula and local losses](#/read/local-basics). Both routes can defer the general construction of the spectrum.

For background see the tensor chapter of [Wigderson and Zuiddam’s survey](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_Final_2025.pdf#page=31) and the construction of spectral points by [Christandl, Vrana and Zuiddam](https://arxiv.org/abs/1709.07851). Recent geometric claims refer to the preprints linked here.
