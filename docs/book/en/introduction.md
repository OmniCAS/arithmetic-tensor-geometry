# Introduction: what is arithmetic tensor geometry

This chapter introduces the ideas of the book through examples, without formal definitions. The first section explains the purpose of putting prices on tensors; the second computes two prices in the example of three people sharing a bit; the third explains how to look at one integer matrix at different primes; the fourth states the four main theorems in a sentence or two each; the fifth describes the route through the book. Formal definitions begin in [Chapter 1](#/read/tensors).

## The idea of tensor geometry

A tensor can be viewed as a multidimensional array. A tensor of order three has three indices; give each index to one person, and let each person apply a linear map only to their own index. If a tensor $T$ can be obtained from a tensor $S$ by three such local linear maps, $T$ is a restriction of $S$. The complexity of matrix multiplication and the cost of shared randomness among several parties can both be written as algebraic questions of the form "can one tensor be obtained from another by restriction?"

Deciding restriction directly is usually hard. The approach of tensor geometry is to put prices on tensors: find a function from tensors to real numbers that does not increase under local linear maps and adds when independent resources are combined. Then if $T$ is a restriction of $S$, the price of $T$ is at most the price of $S$; conversely, a comparison of prices can rule out a restriction. Strassen's theory of the asymptotic spectrum shows that all prices obeying these rules together characterize restriction exactly after many repetitions.

Euclidean tensor geometry places the indices of a tensor at points of Euclidean space and prices the tensor by geometric quantities of these points: a bit shared by two people costs the distance between their points, and a bit shared by several people costs the mean width of their points. An algebraic question thereby becomes a comparison of geometric quantities. Arithmetic tensor geometry goes one step further: an integral tensor has one price at the real place and a local price at every prime $p$; comparing the prices at all places links divisibility with ordinary size.

## An example: three people share a bit

Alice, Bob and Carol each have a switch. Use the three switch positions as indices into a table with a 1 for each allowed outcome and zeros elsewhere; this is a tensor of order three. Requiring agreement lights up only 000 and 111. With $e_0=(1,0)$ and $e_1=(0,1)$ the table is

$$D=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1.$$

The symbol $\otimes$ combines separate choices, and addition collects the two possibilities. Each person applies a linear map to their own vectors; for instance Alice sends $e_0,e_1$ to any two vectors $a_0,a_1$. Once everyone acts, the result is a sum of two simple tensors, and every such sum can be built this way. The fewest values needed for the common label is called the rank.

Now Alice and Bob share $i$, Bob and Carol share $j$, and Carol and Alice share $k$, with the three bits varying independently. Each person sees two bits, and there are eight outcomes. Writing their labels reveals the indices of matrix multiplication:

$$T=\sum_{i,j,k=0}^{1} e_{ki}\otimes e_{ij}\otimes e_{jk}.$$

Fix $k,j$. Multiplying entries of the first two arrays and summing over $i$ gives entry $(k,j)$ of their matrix product. The question becomes: how many common labels suffice to produce this array by three local transformations?

Place the three people at the vertices of a unit equilateral triangle. The Euclidean price theorem gives prices obeying all the rules: a bit shared by two people costs their distance, a bit shared by several people in the plane costs half the perimeter of their convex hull, and using $r$ possible labels instead of a bit multiplies the price by $\log_2 r$. This is a mathematical lower bound; nobody has to send half a bit in a single message.

| Array | Rule | Price |
|---|---|---|
| One common bit | Half the perimeter | 3/2 |
| An independent bit per pair | Add the side lengths | 3 |
| One common r-valued label | Half-perimeter times information | $(3/2)\log_2 r$ |

If $T$ is a restriction of an $r$-valued common label, the price cannot increase, so $(3/2)\log_2 r \ge 3$, or $r\ge4$. This rules out one, two and three terms; existence of a four-term algorithm does not follow. Replacing bits by $n$-valued labels gives $r\ge n^2$. Moving the exponent from 2 to 9/4 (a preprint theorem of Chapter 11) needs tripods and network compression beyond the plane (see Chapters 10 and 11). The number theory later in the book uses planar prices and does not require the value of the matrix multiplication exponent.

## From Euclidean to arithmetic

Start with a number. Write $12=2^2\cdot3$. Its ordinary logarithmic size is $\ln 12$. At the primes 2 and 3 record $2\ln 2$ and $\ln 3$; they add up to $\ln 12$. This is the product formula for a positive integer. Adelic comparison puts ordinary size alongside the divisibility seen at every prime.

Take the diagonal matrix $A_m=\operatorname{diag}(1,2^m)$. Over the rationals both columns are independent. For $m\ge1$ the second column vanishes modulo two, dropping the rank from two to one. That rank cannot distinguish $2$ from $256$.

At the prime two, assign the second column weight $2^{-m}$; the first keeps weight one. At distance and scale one, the geometric price minus the local price, that is the local loss at the prime two, is

$$L_2(m)=\ln 2-\ln(1+2^{-m})=\ln\frac{2}{1+2^{-m}}.$$

```figure
fig-prime-depth
```

Move from $m=1$ to $m=3$: the loss rises from $\ln(4/3)$ to $\ln(16/9)$. It approaches $\ln 2$ since the first column always survives. At every other prime both diagonal entries are units, giving zero loss. Replace the second diagonal entry by 12 and two primes contribute:

$$L_2+L_3=\ln(8/5)+\ln(3/2)=\ln(12/5)\le \ln\sqrt{145}.$$

The right side uses the square root of the sum of squared entries. The scalar equality has become a matrix inequality: the sum of the local losses at the primes is controlled by a height. See the [three-step Smith argument](#/algorithm/adelic-smith-comparison) for general matrices.

For general tensors this inequality is the simultaneous adelic comparison theorem of Chapter 14: choose local prices at every prime, and the weighted sum of expected losses is at most the height of the tensor. The proof has to control two apparently opposite errors at once. Replacing 17 by 1 makes an ordinary error of 16, invisible modulo 16; replacing 1 by $1+2^{-10}$ makes a tiny ordinary change but puts ten factors of two in the denominator. The two-error bound of Chapter 15 shows that when the relative norm error and the ratio of denominator bits to congruence bits both tend to zero, cheap approximations cannot produce expensive shared labels. Chapters 16 and 17 then read one more layer of information at every prime, the spectral height, which distinguishes multiplicities such as cubes and fourth powers.

## The four main theorems

The fourth part of the book states and explains four theorems of number theory. All four are theorems of preprints released in 2026 that have not been peer reviewed; the book states them as in the sources and explains at which steps the proofs use the comparison theorems of the earlier parts.

- **The period orbit theorem.** If the period matrix of a compatibly presented system at a number field point satisfies a polynomial relation with algebraic coefficients, the relation persists on the whole complex orbit of the arithmetic monodromy group; in particular, the entries of the period matrix have transcendence degree over $\overline{\mathbb{Q}}$ at least the dimension of this group. From it and the same comparison tools follow the complex Schanuel theorem, the algebraic independence of the odd zeta values $\pi,\zeta(3),\zeta(5),\dots$ and the $p$-adic Schanuel theorem. See Chapter 18 ([The period orbit theorem and Schanuel-type results](#/read/period-orbit-theorem)).
- **The effective truncated Vojta inequality.** For algebraic points outside the exceptional set and of bounded degree over the base field, the log canonical height is at most the sum of a discriminant term, a truncated count (each prime counted once), an arbitrarily small positive rational multiple of the height of a big line bundle and a constant, and the exceptional set and the constant are computable. The projective line with three marks gives the abc inequality. See Chapter 19 ([The effective truncated Vojta inequality and abc](#/read/vojta-abc)).
- **The extended Riemann hypothesis for Dedekind zeta functions.** For every number field, the zeros of the Dedekind zeta function in the open strip $0<\mathrm{Re}(s)<1$ lie on the critical line $\mathrm{Re}(s)=1/2$. See Chapter 20 ([The extended Riemann hypothesis for Dedekind zeta functions](#/read/dedekind-erh)).
- **The Beal theorem.** If positive integers satisfy $x^i+y^j=z^k$ with exponents $i,j,k\ge3$, then $x,y,z$ have a common prime factor. The proof first obtains a size bound from the spectral height inequality and then reduces to a finite search and known power equations. See Chapter 21 ([The Beal theorem and powerful numbers](#/read/beal-theorem)).

The four theorems share one pattern: an inequality that adds up local losses at all places rules out a hypothesis that would cause a large enough local effect at enough primes. When reading each proof, look for this step first.

## The route through the book

The [preliminaries](#/read/tensors) (Chapters 1–7) collect classical definitions and theorems: tensors, the asymptotic spectrum, metric and convex geometry, valuations and adeles, heights, zeta and L-functions, and periods. [Euclidean tensor geometry](#/read/placements-prices) (Chapters 8–12) defines placements and prices, proves the Euclidean price theorem, and derives the matrix multiplication exponent from spectral flatness and tripods. [Arithmetic tensor geometry](#/read/tensor-functionals) (Chapters 13–17) defines tensor functionals and local losses, states the simultaneous adelic comparison theorem and the two-error bound, and introduces two-layer local quantities, the spectral height and the absolute spectral height inequality. The four main theorems (Chapters 18–21) are independent of each other. The frontier part that follows presents later work taking the main theorems as input, one work at a time; the lab part outside the main text contains algorithm demonstrations, and the appendix contains dependencies, [verification records](#/read/verification-audit) and the bibliography.
