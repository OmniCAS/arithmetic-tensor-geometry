# From one shared bit to all primes

Give each person one index of a multidimensional array. What new arrays can they produce if each person acts only on their own index? How do the limits change if we allow rounding or only keep remainders? These are starting questions for arithmetic tensor geometry.

## One bit in common or three independent bits

Alice, Bob and Carol each have a switch. Use the three switch positions as indices into a table with a 1 for each allowed outcome and zeros elsewhere. This is a three-way tensor. Requiring agreement lights up only 000 and 111. With $e_0=(1,0)$ and $e_1=(0,1)$ the table is

$$D=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1.$$

The symbol $\otimes$ combines separate choices. Addition collects the two possibilities. Alice can apply a linear map sending $e_0,e_1$ to any two vectors $a_0,a_1$. Once everyone acts, the result is a sum of two simple tensors. Every such sum can be built this way. The fewest values needed for the common label is the **rank**.

Now Alice and Bob share $i$, Bob and Carol share $j$, and Carol and Alice share $k$. The bits vary independently. Each person sees two bits, and there are eight outcomes. Writing their labels reveals the indices of matrix multiplication.

$$T=\sum_{i,j,k=0}^{1} e_{ki}\otimes e_{ij}\otimes e_{jk}.$$

Fix $k,j$. Multiplying entries of the first two arrays and summing over $i$ gives entry $(k,j)$ of their matrix product. How many common labels suffice to produce this array by three local transformations?

## Why putting a price on an array gives a lower bound

Place the three people at the vertices of a unit equilateral triangle. Suppose local linear transformations cannot raise a price and independent resources have additive prices. Then any construction must start with at least the target price. Proving that such a price **exists** with all the required rules is the hard step.

The [Euclidean pricing theorem](#/papers/379-1) gives a choice. One bit between two people costs their distance. In the plane, a bit shared among several people costs half the perimeter of their convex hull. Using r possible labels multiplies this by $\log_2 r$. This is a mathematical lower bound. Nobody has to send half a bit in a single message.

| Array | Rule | Price |
|---|---|---|
| One common bit | Half the perimeter | 3/2 |
| An independent bit per pair | Add the side lengths | 3 |
| One common r-valued label | Half-perimeter times information | $(3/2)\log_2 r$ |

Thus $(3/2)\log_2 r \ge 3$, or $r\ge4$. This rules out one, two and three terms. Existence of a four-term algorithm does not follow. Replacing bits by n-valued labels gives $r\ge n^2$. The move from exponent two to [9/4](#/papers/379-6) needs [tripods and network compression](#/read/euclidean-cat0) beyond the plane. The arithmetic applications use planar prices. **They do not require the exact matrix exponent.**

## What different primes see in one matrix

Write $12=2^2\cdot3$. Its ordinary logarithmic size is $\ln 12$. At the primes 2 and 3 record $2\ln 2$ and $\ln 3$. They add up to $\ln 12$. This is the product formula for a positive integer. **Adelic comparison** puts ordinary size alongside divisibility at every prime.

Take $A_m=\operatorname{diag}(1,2^m)$. Both columns are independent over the rationals. For $m\ge1$ the second column vanishes modulo two, dropping the rank from two to one. That rank cannot distinguish 2 from 256. What can?

At the prime two, assign the second column weight $2^{-m}$. The first keeps weight one. At distance and scale one, the geometric price minus the local price is

$$L_2(m)=\ln 2-\ln(1+2^{-m})=\ln\frac{2}{1+2^{-m}}.$$

```figure
fig-prime-depth
```

Move from $m=1$ to $m=3$. Loss rises from $\ln(4/3)$ to $\ln(16/9)$. It approaches $\ln 2$ since the first column always survives. At every other prime both diagonal entries are units, giving zero loss. Replace the second diagonal entry by 12 and two primes contribute.

$$L_2+L_3=\ln(8/5)+\ln(3/2)=\ln(12/5)\le \ln\sqrt{145}.$$

The right side uses the square root of the sum of squared entries. The scalar equality has become a matrix inequality. See the [three-step Smith argument](#/algorithm/adelic-smith-comparison) for general matrices.

## Why allow two apparently opposite errors at once

Replacing 17 by 1 makes an ordinary error of 16, invisible modulo 16. Replacing 1 by $1+2^{-10}$ makes a tiny ordinary change but puts ten factors of two in the denominator. Summing conjugates to get a rational number can bring both effects into play.

The [two-error theorem](#/papers/382-1) controls the relative norm error and the ratio of denominator bits to congruence bits. When both vanish, cheap approximations still cannot produce expensive shared labels per copy in the limit. [Adelic comparison](#/papers/382-2) replaces the explicit column weights with local measurements. For higher tensors it bounds a sum of expected losses. [Simultaneous comparison](#/papers/385-3) then makes one choice work at all positive scales.

## What each prime can detect separates the applications

A common upper bound can rule out different hypotheses once each forces a large enough local effect. Look for that step in each argument.

- **Periods and exponentials**. If several integrals satisfy a polynomial relation, must it persist under changes of integration cycles? The [period chapter](#/read/periods) explains how a group orbit forces a lower bound on transcendence degree.
- **abc and zeros**. In $1+8=9$ the primes 2 and 3 occur five times altogether but the radical is only $2\cdot3=6$. Why discard multiplicity for abc and amplify it for primes? The [heights and zeros chapter](#/read/zeta-and-heights) develops both arguments.
- **Beal and powerful numbers**. Counting each prime once loses information separating cubes from fourth powers. The [spectral height chapter](#/read/spectral-height) computes what a second layer retains and where finite searches enter.

These arguments come from preprints available on 16 December 2026. Use the [paper guides](#/papers) for originals, [follow-up research](#/read/follow-ups) for extensions, and the [audit records](#/read/verification-audit) for statements that were actually replayed.
