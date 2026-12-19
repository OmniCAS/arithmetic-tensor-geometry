# Follow-up research and checks, from graphs to number theory

A lookup table can pass every coordinate rank test and still perform almost as poorly as returning zero. To see why, place four indices at the corners of a rectangle.

> Sources checked on 2026-12-16. This chapter distinguishes proposed bounds in external preprints, Lean checks reported by their authors and small calculations repeated here. Each application retains its upstream assumptions. The [introduction](#/read/introduction) covers the geometric notation.

## Why a pentagon can beat the maximum cut

Take one party per vertex and an independent label with $N$ possible values shared by the two endpoints of each edge. The product of these edge tensors is the graph tensor. Write its asymptotic rank as $N^{\tau(G)}$. Grouping the vertices into two sets multiplies matrix rank by $N$ for each crossing edge. The maximum cut therefore bounds $\tau(G)$ from below.

A cut of the pentagon $C_5$ can cross four edges but never all five. Thus a matrix rank test gives a lower bound of 4. Three preprints explain how geometry narrows the gap.

| Preprint version | Method and claim |
|---|---|
| [Huanyi Zhou, October 25, v3 November 11](https://arxiv.org/abs/2610.34273v3) | Optimize a weighted sum of edge lengths under a copositivity constraint. For odd cycles the bound is $\tau(C_m)\le m-1+1/(m+1)$, giving $25/6$ for a pentagon. |
| [Emile Anand, November 26](https://arxiv.org/abs/2611.36285) | A five-point CAT(0) inequality and Zhou's constraint improve the upper bound. With a lower bound from rectangular matrix multiplication exponents the paper claims $\tau(C_5)=49/12$, exactly halfway between the two previous bounds and $1/12$ above the maximum cut. |
| [Tejasvi Singh Tomar, December 13 v5, Theorems C and 8.34](https://hexagonmath.org/pdf/2612.00226v5#page=3) | Split vertices into three groups. Edge counts between groups determine the three dimensions on a logarithmic scale. Assuming H1, H3, H5, H6 and H13, this grouping bound is tight for all graphs on up to six vertices and 826 of the 853 unlabelled connected graphs on seven vertices. The other 27 require further work. |

[Section 8.1 of Tomar's paper](https://hexagonmath.org/2612.00226v5) takes H13 from a general rectangular result in the Lean library accompanying the [matrix multiplication paper](#/papers/379-6). Knowing the square exponent $9/4$ alone would be insufficient. Another comparison comes from [Zhou's December 7 revision on spectral geometry](https://arxiv.org/abs/2611.38525v3). It claims exponent $k^2/4$ for complete graphs. At $k=5$ this gives $25/4$, above the maximum cut of 6. The complete graph and the pentagon have the same number of vertices but different edge sets.

## Why the retrieval threshold is an arc

[Pengbin Feng, December 14, §14](https://arxiv.org/html/2612.21913v1#S14) considers two-field queries $(i,j)$ and addresses $(k,l)$ with $d=2^n$ choices per field. The ideal weight $Y$ is 1 if $i=k$ and $j=l$, and zero elsewhere. The pairing $(i,k)$ and $(j,l)$ would solve the task with a single product of two equality indicators. The difficulty lies in hardware limited to the following two pairings.

$$X_{ijkl}=\sum_{a=1}^m A^a_{ij}B^a_{kl}+\sum_{c=1}^v C^c_{il}D^c_{jk}$$

The two banks have $m,v$ channels. Factors can be arbitrary real numbers, but the final score $X$ must lie on the grid $2^{-b}\mathbb{Z}$. Each decoded entry of $U$ may differ from $X$ by any multiple of $2^q$, even the one nearest the correct answer. The register has $b\ge0$ fractional bits and $q\ge1$ integer bits. Since the target has $d^2$ ones, relative error is $\epsilon=‖Y-U‖_F/d$.

**Threshold.** Take $m\le d^{\rho+o(1)}$ and $v\le d^{\sigma+o(1)}$ with nonnegative exponents and bounded $b/q$. [Theorem 14.3](https://arxiv.org/html/2612.21913v1#S14.Thmtheorem3) claims

$$\rho^2+\sigma^2<4 \implies \inf\epsilon\to 1 \quad (n\to\infty)$$

On the arc $\rho^2+\sigma^2=4$, the [November crossing construction](#/papers/379-1) already gives exact integer solutions within these exponent budgets. Equal widths meet the boundary at exponent $\sqrt{2}$. The error measures weights at every address. This leaves open classification tasks that only need the top-scoring address.

**Where does the arc come from?** Place the corners at $(\pm c,\pm s)$ with $c,s>0$ and $c^2+s^2=1$. Each diagonal carries $n$ bits a distance of 2, for a total target price of $4n$. Move the two internal sites of the first bank horizontally away from the center by $x$ each. Their total wire price is

$$4n\sqrt{(c-x)^2+s^2}+2x\log_2 m$$

The derivative at zero is $-4nc+2\log_2 m$, so a small displacement saves cost if $\rho<2c$. Moving vertically in the second bank requires $\sigma<2s$. Both strict inequalities can hold precisely in the open quarter disk. Adding the banks costs at most a constant extra. Turning the resulting linear gap into limiting error 1 requires the two-error comparison of [Arithmetic tensor geometry](#/papers/382-1), Theorems 5.8 and 8.1, and the tensor power argument at fixed modulus in Feng's Lemma 14.3b.

**Give each bank $\lfloor d^{6/5}\rfloor$ channels.** The exponents sum to 2.4, outside the determinant regime $\rho+\sigma<2$, but their squares sum to just 2.88. Proposition 14.2 of the paper even allows $d$ channels per bank to match or exceed the target rank on every submatrix of every coordinate flattening of the raw scores simultaneously. Enough independent rows can still point in the wrong directions.

We recomputed [§14.5, Table 15](https://arxiv.org/html/2612.21913v1#S14.SS5). For $b=q$ and $n=512$, one copy gives an error lower bound near 0.0661. Four copies in the proof improve it to 0.2390. These bounds alone do not establish error close to 1 at this finite size.

## Two number theory examples to check by hand

Two guides by Tokuhiro Eto use the adelic comparison in the original manuscripts. The examples isolate where a strict gain comes from.

### What does one more digit buy in ERH?

[The December 13 ERH guide, Example 4.1](https://hexagonmath.org/pdf/2612.01637v1#page=7) takes $u,v,b$ independently in $0,1,2$ and sets $y=u+3v$. Encode distinct labels by distinct standard basis vectors. The matrix rank counts the distinct labels.

| Auxiliary label | Read $u$ | Read $(u,c)$ | Also read $y$ |
|---|---|---|---|
| $c=v$ | 3 | 9 | 9 |
| $c=(v-b)\bmod 3$ | 3 | 9 | 27 |

For fixed $(u,c)$ in the second row, every $v$ admits a suitable $b$. Only here does reading $y$ triple the rank. The [ERH manuscript](#/papers/384-1) needs a gain of this kind across many primes and scales to compare with an arithmetic upper bound. The table illustrates the gain in isolation.

### How a carry removes a low-degree term in abc

[The December abc guide, Example 4.1, pp. 8–9](https://hexagonmath.org/pdf/2612.01760v1#page=8) starts with an obstruction. A nonzero ordinary polynomial divisible by $X^3,Y^3,(X+Y)^3$ has degree at least 9. Instead take two-slot Witt vectors over $\mathbb{F}_3$ with weights 1 and 3, and form

$$F=X_0^3Y_0^3(X_0+Y_0)+(X_0-Y_0)(X_0^3Y_1-X_1Y_0^3)$$

Each monomial has total weight 7, with minimum weights of 3 in the $X$ and $Y$ directions separately. For $S=X+Y$, the key is to keep the carry when writing $X=S-Y$.

$$X_0=S_0-Y_0,\qquad X_1=S_1-Y_1+S_0^2Y_0-S_0Y_0^2$$

Dropping the last two terms leaves $-S_0Y_0^6$, of $S$-weight 1. The carry cancels it exactly, raising the minimum in the third direction to 3 as well. The ratio is $3/7>1/3$. We checked this expansion as a formal polynomial modulo 3. The [abc manuscript](#/papers/383-1) also needs nonvanishing for general targets and stability under higher congruences. This example addresses directional degrees alone.

**Scope of the checks.** In §§10 and 7 respectively, Eto reports kernel replay, lean4lean and Comparator runs on five and three targets at upstream commit `0a7d702`. The ERH guide also checks existence of the analytic continuation quantified in the challenge, ruling out a vacuous assertion. Both Comparator runs lacked the Linux sandbox. The ERH run used previously built solution modules. The author did not establish a step-by-step correspondence between paper and formal proof. Both guides disclose mainly AI-generated text with partial human review. See the separate [audit ledger](#/read/verification-audit).

## From curve periods to Gamma values

[Sean Litsey, December 14, Theorem 1.1 and Corollary 1.2](https://hexagonmath.org/2612.01831v1) proposes $\mu(\Gamma(x))\le 2q$ for any rational noninteger $x$ of reduced denominator $q$. The irrationality exponent $\mu$ is the supremum of $w$ such that $0<|\xi-a/b|<b^{-w}$ has infinitely many integer solutions with $b>0$. For example, the manuscript gives the upper bound $\mu(\Gamma(1/3))\le6$. Equality remains a separate question.

Take $\xi=\Gamma(1/3)$. The paper places $\xi^3$ in the [curve-period field](#/read/period-orbit-theorem) and invokes the upstream claim that irrational real elements of this field have irrationality exponent 2. For a good approximation $a/b$ to $\xi$, cubing both sides changes the absolute error by at most a bounded factor, while the denominator becomes $b^3$. The original exponent $w$ becomes $w/3$, explaining the bound of 6.

The general argument also invokes upstream [internal Lean results on Gamma values and periods](https://github.com/openai/math/blob/2c4c41bc28c6b9ea621a8ca587988cfff55c269c/lean/OAI/NumberTheory/Transcendence/Proofs/PeriodComparison.lean#L314-L324). These need separate scrutiny from the external Comparator targets. The Hexagon record discloses that no part had been checked and understood by a human. We did not independently verify the full proof.
