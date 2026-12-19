# Four number-theory families and concurrent work

Hide the titles of the twelve papers and ask a common question. If a mathematical object were unusually special, what traces would it leave at many primes? Arithmetic tensor geometry compares such local effects with global size. Choosing two quantities worth comparing is a central step in each application.

## How to read the twelve papers in three groups

The [release log](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md) lists the first three groups on 12 December 2026 and four more papers on 14 December. Dates on the PDFs or edition folders may be earlier. This reading order follows preprint arguments checked through 16 December.

| Entry | Mathematical step | Continue |
|---|---|---|
| [First two in 382](#/papers/382-1) | Stabilize planar prices against norm and congruence errors, then compare tensors across places of a number field. | [Two-error bound](#/read/two-error-bound), [simultaneous adelic comparison](#/read/adelic-comparison-theorem) |
| [Other six in 382](#/papers?family=382) | Period relations propagate along orbits, feeding complex Schanuel, odd zeta values and Mumford–Tate. Logarithms of algebraic numbers and the general p-adic graph have separate arguments. | [Period orbit theorem](#/read/period-orbit-theorem) |
| [Three in 383](#/papers?family=383) | Effective Vojta on a three-marked line yields explicit abc. Zilber–Pink on mixed Shimura varieties uses finite-precision period comparison. | [Effective truncated Vojta and abc](#/read/vojta-abc) |
| [One in 384](#/papers/384-1) | Amplify multiplicities from a hypothetical prime surplus and bound the same information gain twice. The rational field gives RH. Critical-line Artin poles are allowed. | [ERH for Dedekind zeta functions](#/read/dedekind-erh) |
| [Four in 385](#/papers?family=385) | Measurements across scales yield a product formula on frequency intervals and lead to spectral heights and perfect powers. | [Spectral height](#/read/spectral-height-def), [absolute spectral height inequality](#/read/absolute-height-inequality), [Beal and powerful numbers](#/read/beal-theorem) |

```figure
fig-four-families
```

## Three distinctions in the dependencies

**Separate branches can share tools.** Both the matrix exponent $9/4$ and the arithmetic arguments draw on [Euclidean prices in 379](#/papers/379-1). The later simultaneous theorem was also unnecessary for the earlier release. Begin with [fixed-scale comparison](#/papers/382-2).

**A citation can refer to an intermediate theorem.** Theorem 6.6 of [EMW](#/papers/385-2) enters the proof of [Beal](#/papers/385-1) through Theorem 3.3 of the absolute spectral height paper. One can skip the final search ruling out three consecutive powerful numbers while following the interval product formula into Beal.

**Different strengths of a result matter.** In the [abc paper](#/papers/383-1), Theorem D bounds the number of height intervals containing exceptions. Even a single such interval could be extremely far away. Theorem A uses the quantitative Vojta appendix to bound its location.

## Why effective abc still leaves work for Beal

Consider $x^i+y^j=z^k=M$ in coprime positive integers with exponents at least two and reciprocal sum below one. In increasing order the exponents dominate one of $(2,3,7)$, $(2,4,5)$ or $(3,3,4)$ coordinatewise. Their reciprocal sum is at most $41/42$. Bounding each base by the corresponding root of M gives

$$\operatorname{rad}(xyz)\le xyz\le M^{1/i+1/j+1/k}\le M^{41/42}.$$

Apply [abc Theorem A](#/papers/383-1) to the three powers with $\epsilon=1/42$. Powers leave the set of prime factors unchanged. The radical term satisfies

$$\operatorname{rad}(xyz)^{43/42}\le M^{1763/1764}<M.$$

Only $M\le \mathrm{tow}_6(43\cdot10^{15})$ remains. Start inside the parentheses and raise two to the current value six times. **The bound is finite but far beyond enumeration.** [Page 2 of Beal](https://raw.githubusercontent.com/openai/math/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf#page=2) gives this calculation and explains that the proof is independent of this estimate.

```figure
fig-fermat-signatures
```

When all exponents are at least three, only $(3,3,3)$ lies on the boundary. The new approach retains which primes occur exactly three times. In a primitive 3-full sum with two terms 4-full away from the prime three it gives $M<2^{57}$. Two cubes require a separate factorization. See [Section 2 of Chapter 21](#/read/beal-theorem).

## Comparing concurrent results

Alpöge and a collaborator announced 41 formal statements on 7 December. The [readable edition of 16 December](https://github.com/AndrewVSutherland/alpoge-anon-claude) allows comparison by topic. For zeta zeros, compare the fields being quantified over, then the treatment of poles and the definition of analytic continuation. Similar titles can hide differences. See [external checks](#/read/verification-audit) for versions and coverage.

[Follow-up research](#/read/follow-ups) explores how the geometry improves graph tensor rank bounds and constrains finite-precision retrieval.
