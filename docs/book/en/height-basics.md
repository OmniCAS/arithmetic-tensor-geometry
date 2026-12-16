# Heights for abc and Beal, starting with one fraction

Two questions arise from $1+8=9$. How tightly can we bound the largest term if all we know is that the primes in the product are $2$ and $3$? What if we also know their multiplicities, three and two? This distinction matters when we move from $abc$ to equations in high powers.

This lecture assumes familiarity with valuations and the [product formula](#/read/local-basics). The first three sections translate rational $abc$ into a geometric inequality. The last two explain what further estimates enter the Beal argument. Logarithms are natural. The December 2026 results are reported as preprint claims. Sources were checked on 16 December 2026.

## Place an addition problem on a line with three marks

Let $a+b=c$ with $a,b,c$ positive integers and $\gcd(a,b)=1$. Take the point $P=[a:c]$ with affine coordinate $x=a/c$. Mark $0,1,\infty$ on the projective line $\mathbb{P}^1$. At each prime $p$, reduce the coprime homogeneous coordinates modulo $p$ and look for a marked point. Pairwise coprimality allows at most one hit.

| Mark | Local coordinate $t$ vanishing there | Condition | Contact order $v_p(t)$ |
|---|---|---|---|
| $0$ | $x=a/c$ | $p\mid a$ | $v_p(a)$ |
| $1$ | $1-x=b/c$ | $p\mid b$ | $v_p(b)$ |
| $\infty$ | $1/x=c/a$ | $p\mid c$ | $v_p(c)$ |

Take $x=1/9$. At $2$, the valuation of $1-x=8/9$ is $3$. Thus $x$ agrees with $1$ modulo $8$ and differs modulo $16$. At $3$, $x$ is nonintegral. Switching to the coordinate $1/x=9$ at infinity gives order $2$. One rational point encodes all three divisibility conditions.

[Another coordinate choice in the abc paper](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L165-L205) uses $[a:b]$ and the polynomial $XY(X+Y)$. The change $[X:Y]\mapsto[X:X+Y]$ gives our table. Its determinant is one, so it remains invertible modulo every prime.

## How height remembers the denominator

For $P=[r:s]\in\mathbb{P}^1(\mathbb{Q})$, take the logarithmic projective height

$$h(P)=\sum_v \ln \max(|r|_v,|s|_v).$$

Scaling both entries by a nonzero rational $\lambda$ adds $\sum_v\ln |\lambda|_v=0$. With coprime integer representatives the maximum norm is $1$ at every finite place, leaving $\ln \max(|r|,|s|)$. Thus $h([a:c])=\ln c$. A bound on the height of a rational point bounds its coprime coordinates, leaving only finitely many possibilities.

Write the same point as $[1/9:1]$. The real contribution is zero, but $|1/9|_3=9$ still gives height $\ln 9$. The high contact order at $2$ contributes zero here. Height measures the size of the coordinates. Contact order measures the closeness to a chosen target.

> Check: Recompute the local contributions using $[5:45]$. Can we deduce from this pair that the point meets $0$ modulo $5$?

> Solution: The real place gives $\ln 45$, the place at $5$ gives $-\ln 5$, and all other finite places give zero. The total is $\ln 9$. Direct reduction modulo $5$ yields $[0:0]$, which is not a projective point. Cancel the common factor first. Then $[1:9]$ reduces to $[1:4]$, missing all three marks.

Using the Euclidean norm at infinity instead gives the $h_2$ in the spectral height chapter. Comparing norms yields $0\le h_2-h\le(\ln 2)/2$. For $[1:9]$ the difference is $\frac{1}{2}\ln(82/81)$. A finiteness argument absorbs this error. An explicit bound needs the chosen metric. [Definitions 7.9–7.10 in Vojta’s lectures](https://math.berkeley.edu/~vojta/cime/cime.pdf#page=22) extend the relation between proximity and height to projective hyperplanes.

## From truncated counting to abc

Form the reduced divisor $D=[0]+[1]+[\infty]$, listing each boundary point once. Let $m_p$ be the contact order from the table, zero when no mark is hit. We can count the same data at the finite places in two ways.

$$N(D,P)=\sum_p m_p\ln p=\ln(abc).$$

$$N^{(1)}(D,P)=\sum_p\min(1,m_p)\ln p=\ln \mathrm{rad}(abc).$$

The radical $\mathrm{rad}(n)$ is the product of the distinct prime divisors of $n$. For $1+8=9$, the two counts are $\ln 72$ and $\ln 6$. The full count automatically dominates $\ln c$. The difficulty is to control the height after discarding every repeated factor.

**Why three marks?** Near infinity use $z=1/x$. The differential $dx=-z^{-2}dz$ has a double pole there and no other zeros or poles. Take $K=-2[\infty]$ as a canonical divisor. Adding $D$ gives

$$K+D=[0]+[1]-[\infty]=[\infty]+\mathrm{div}(x(x-1)).$$

The last term is the divisor of zeros and poles of a rational function. Take one fact from height theory as given for now. Linearly equivalent divisors have heights differing by an error bounded uniformly over the points in question. Thus $h_{K+D}=h+O(1)$. With just two marks the total degree would be zero, losing this control on growth.

[Vojta’s Conjecture 2.3 and equation (2.5)](https://swc-math.github.io/aws/1998/98Vojta.pdf#page=6) predict in this special case that for every $0<\delta<1$ a constant $C_\delta$ exists with

$$(1-\delta)\ln c\le \ln \mathrm{rad}(abc)+C_\delta.$$

The point is rational over $\mathbb{Q}$, so the discriminant term vanishes. A proper closed exceptional set on the projective line contains finitely many points, which a larger constant can absorb. Taking $\delta=\epsilon/(1+\epsilon)$ gives $c\le K_\epsilon\mathrm{rad}(abc)^{1+\epsilon}$ with $K_\epsilon$ independent of the triple. [The sequence in the exercise](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L154-L164) explains why we need $\epsilon$. For higher dimensions and effective constants, continue to [the Vojta and abc argument](#/read/zeta-and-heights) and the [paper guide](#/papers/383-2).

> Check: Can a larger constant allow $\epsilon=0$? Starting with $1+8=9$, put $c_j=3^{2^j}$ and consider $1+(c_j-1)=c_j$ for $j\ge1$.

> Solution: We have $v_2(c_1-1)=3$. Since $c_j\equiv1\pmod{8}$, each step $c_{j+1}-1=(c_j-1)(c_j+1)$ adds exactly one factor of $2$. Thus $v_2(c_j-1)=j+2$, and truncation removes a factor of at least $2^{j+1}$. Hence $\mathrm{rad}((c_j-1)c_j)\le3(c_j-1)/2^{j+1}$. The largest term divided by the radical is unbounded.

## What remains between abc and Beal?

[Beal’s conjecture](#/papers/385-1) asks that every positive integer solution of $x^i+y^j=z^k$ with $i,j,k\ge3$ have a common prime divisor of the bases. Our example $1+2^3=3^2$ lies outside that range because of the exponent two. In a counterexample the terms would be pairwise coprime. Set $M=z^k$ and $s=1/i+1/j+1/k$. Then

$$\mathrm{rad}(x^i y^j z^k)=\mathrm{rad}(xyz)\le xyz\le M^s.$$

Assuming $abc$, substitution gives $M^{1-(1+\epsilon)s}\le K_\epsilon$. This bounds $M$ only when the exponent on the left is positive.

> Check: Excluding $(3,3,3)$, does $\epsilon=1/22$ give a single bound for all remaining exponents? Why does the same calculation miss three cubes?

> Solution: At least one exponent is at least four, so $s\le1/3+1/3+1/4=11/12$. Now $(1+1/22)s\le23/24$, giving $M\le K_{1/22}^{24}$. For three cubes $s=1$, leaving a negative exponent and no upper bound.

This only makes the set of candidate values finite. [Theorem A of the abc preprint](#/papers/383-1) offers a general multiplier given by a tower of six exponentials. Bringing the search into reach takes finer local information and explicit small constants.

## How measurements at several scales retain multiplicity

Return to $1/9$. Write each contact as $t=p^m u$ with $u$ a local unit. Reduction modulo $p$ gives the same result for every $m\ge1$. To see the next layer, start with a first-order expansion in a quotient ring where $\xi^2=0$.

$$p^m-(p-\xi)^m=mp^{m-1}\xi.$$

[Section 1 of the absolute spectral height preprint](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L275-L339) compares two lifts of a number in Fontaine’s ring. Two facts suffice on a first reading. The evaluation map $\theta$ has kernel generated by $\xi$, so one may divide the difference of two lifts with the same evaluation by $\xi$ and evaluate again. At an unramified place the correction from the unit is divisible by $p^m$, so the first-order coefficient above determines the truncated second layer. In logarithmic units the ordinary depth is $c_v=m\ln p$ and the second layer is $d_v=\min(m,m-1+v_p(m))\ln p$.

| Contact | Ordinary depth $c_v$ | Second layer $d_v$ |
|---|---|---|
| $t=8/9$, $p=2$ | $3\ln 2$ | $2\ln 2$ |
| $t=9$, $p=3$ | $2\ln 3$ | $\ln 3$ |

Both rows have $p\nmid m$ and lose one layer. When $p\mid m$, the coefficient $m$ restores that layer. Revisit the first row. For frequency $f$ and fixed weight $w$, the isolated two-layer gain is $\min(fw,d_v,2c_v-fw)$. Staying at its peak requires $2\ln 2\le fw\le4\ln 2$. Taking $w=2\ln 2$ works for $1\le f<2$, but no single $w$ can cover both ends of $1\le f<3$. This explains the loss of depth when optimizing over a wider frequency interval.

**The table is a local calculation.** The rational number $1/9$ cannot be substituted directly into a spectral height theorem requiring a nonrational algebraic point. The Beal paper first chooses points on covers, then compares local gains with mean height. Follow the explicit bounds in [spectral heights and covers](#/read/spectral-height). For the construction of the lifts, see [Benois’s lectures, §5.3](https://www.math.u-bordeaux.fr/~dbenoua/Documents/p-adic-Hodge-final.pdf#page=41) and the [unramified calculation](#/algorithm/spectral-height-beal).
