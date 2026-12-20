# The Exponential Time Hypothesis is false: subexponential counting for k-CNF

This preprint asks whether the satisfying assignments of a $k$-CNF formula can be counted exactly in subexponential time. It claims that for every fixed $k\ge2$ a deterministic algorithm counts them in polynomial space and in time of order $2^{n/(\log n)^{1/2+o(1)}}$, so that the Exponential Time Hypothesis fails. It is signed by OpenAI and dated 25 October 2026.

## Problem and background

On this page $\log$ is the natural logarithm, as in the paper.

**Definition 1.1 (k-CNF and #k-SAT).** A $k$-CNF on $n$ Boolean variables is a conjunction of $m$ clauses, each a disjunction of at most $k$ literals (variables or their negations). The paper allows repeated literals, so shorter clauses are included. #$k$-SAT asks for $#F$, the number of assignments $x\in\{0,1\}^n$ satisfying $F$. Testing $#F>0$ decides satisfiability.

**Definition 1.2 (Exponential Time Hypothesis).** ETH asserts that 3-SAT requires $2^{\Omega(n)}$ deterministic time in the worst case, and hence so does $k$-SAT for every fixed $k\ge3$. The Strong Exponential Time Hypothesis (SETH) asserts that for every $\varepsilon\in(0,1)$ there is a $k$ for which $k$-SAT has no deterministic algorithm of time $2^{(1-\varepsilon)n}(n+m)^{O(1)}$. The paper also discusses the gap version Gap-ETH, the nondeterministic version NSETH and the counting version #ETH.

**Earlier results.** The related-work section lists the following. Schöning's randomized local search decides $k$-SAT for fixed $k\ge3$ in time $(n+m)^{O(1)}(2-2/k)^n$; PPSZ and its later improvements give randomized bounds for 3-SAT, the latest being $O^*(1.307031578^n)$ in a preprint of Jiang and Cai; Liu's deterministic algorithm runs in $O(1.32793^n)$. For exact counting with fixed $k\ge3$ the best known bound was $\mathrm{poly}_k(n,m)2^{n-\Omega(n/k)}$; #2-SAT is solved in $O^*(1.2377^n)$ and #3-SAT in $O^*(1.637^n)$. All of these bounds are exponential.

## Main results

**Theorem 2.1 (subexponential counting, preprint Theorem 1.1).** For each fixed $k\ge2$ there is a deterministic algorithm that, given a $k$-CNF $F$ with $n\ge20$ declared variables and $m$ clauses, computes $#F$ using

$$(n+m)^{O_k(1)}2^{O_k(n\log\log n/\sqrt{\log n})},$$

bit operations and $(n+m)^{O_k(1)}$ bits of space. For each fixed $D>0$, on inputs with $m\le Dn$ the time is $(n+m)^{O_{k,D}(1)}2^{O_{k,D}(n/\sqrt{\log n})}$.

The paper concludes that ETH, SETH, Gap-ETH, NSETH and #ETH all fail, as do their bounded-error randomized versions.

**Corollary 2.2 (approximating Max-k-SAT, preprint Corollary 1.2).** For fixed $k\ge2$ and $\varepsilon>0$ there is a randomized algorithm that, with probability $1-2^{-\Omega(n)}$, finds an assignment satisfying at least $\mathrm{OPT}(F)-\varepsilon m$ clauses in time $(n+m)^{O_{k,\varepsilon}(1)}2^{O_{k,\varepsilon}(\rho(n))}$, where $\rho(n)=n(\log\log n)^2/\sqrt{\log n}$.

**Corollary 2.3 (counting on graphs, preprint Corollary 1.3).** On simple graphs with $v$ vertices and $e$ edges, the number of independent sets and, for each fixed $q\ge2$, the number of proper $q$-colourings can be computed deterministically in time $2^{o(v)}$ and polynomial space; the number of perfect matchings in time $2^{o(v+e)}$. The paper points out that time bounds of the form $2^{o(n)}$ do not transfer under general polynomial-time reductions, so the result does not give subexponential algorithms for general NP problems.

**Corollary 2.4 (circuit lower bound, preprint Corollary 1.4).** There are a language $L\in\mathrm{E}^{\mathrm{NP}}$ and a constant $c>0$ such that the number of noninput gates of circuits with arbitrary fan-in-two gates satisfies $C_L(n)>cn\sqrt{\log n}$ for infinitely many $n$.

## Outline of the proof

The technical overview first treats 3-CNFs in which every variable occurs in at most three clauses, and then the general case.

1. **A counting polynomial.** Each clause $e$ has a satisfaction polynomial, equal to 1 or 0 on Boolean inputs. $#F$ is the sum over $\{0,1\}^n$ of the product of these polynomials. With bounded occurrences the product has total degree at most $3n$.
2. **Parametrized replacements.** A parameter $T$ is introduced, and the variable $X_v$ in clause $e$ is replaced by a linear form whose coefficients are polynomials in $T$, equal to $X_v$ at $T=0$ and of degree at most $R$. The resulting $H(T)$ satisfies $H(0)=#F$ and $\deg H\le3nR$.
3. **Groups and shared measurements.** At each evaluation point $t=1,\dots,Q$ the paper builds a "design": the variables are split into $r$ groups, each clause is assigned a group, and the groups interact only through a few linear measurements with integer coefficients. Once all measurement values are fixed, the sum factors over the groups and each group is enumerated on its own. The cost is the number of measurement values times the number of assignments of one group.
4. **Recovering $H(0)$ from Taylor coefficients.** At each $t$ the first $q+1$ Taylor coefficients of $H(t+z)$ are computed, with $q=\lfloor3nR/Q\rfloor$, and a linear system then yields $H$. Inclusion–exclusion separates the shifted part from the summation variable when the Taylor coefficients are computed.
5. **Constructing low-degree replacements.** The key new construction supplies the replacements needed in steps 2 and 3: on auxiliary coordinates the correction matrix is a polynomial $V_0f(W_0)$ in swap permutations, $f$ is interpolated to equal $(-1)^j$ on the interval where a binomial distribution concentrates, and only the few directions outside that interval are measured; the method of conditional expectations then chooses the group schedules for variables and clauses deterministically. With parameters of order $r\sim \sqrt{\log n}/(\log\log n)^2$, $Q\sim \log n/\log\log n$ and $R\sim \sqrt{\log n}$, the product of the three costs is $2^{O(\rho(n))}$.
6. **General k-CNF.** A count-preserving sparsification lemma (quoted in the versions of Impagliazzo–Paturi–Zane and Dell et al.), conversion of long clauses to a 3-CNF, and Tovey's implication cycles for copying variables reduce to the case of steps 1 to 5, which gives $2^{o(n)}$. For the exponent of Theorem 2.1, each leaf is turned into a system of sparse $\mathbb{F}_2$ polynomial equations on the original variables (first parity checks from an expander code, then greedily chosen short tests, all deterministic), and an appendix proves both time bounds by Boolean tensor contraction.

## Relation to arithmetic tensor geometry

The appendix of the paper uses "Boolean tensor networks": each edge carries one bit, vertices carry local tables, and the size of a network is its number of edges. This is a combinatorial contraction for counting and involves no tensor prices. Tensor prices, asymptotic spectra of tensors, Strassen's spectral theory, adelic comparison and spectral heights do not occur in the paper, so it is unrelated to the subject of this book. The same conclusion released by Anthropic in the same period is described in [The Exponential Time Hypothesis is false: counting k-CNF on a Turing machine](#/read/rel-eth-claude).

## Status and verification

The paper has not been peer reviewed, and everything above is a claim of the preprint. Apart from fixed $k$ and $n\ge20$ the main theorem carries no further hypothesis. The discussion before Corollary 2.2 cites a Unique Games theorem from another OpenAI preprint, only to compare hardness of approximation; it is not a premise of the main proof. The README of the manuscript directory gives only the title, date and citation and mentions no Lean formalization. The public material mentions no third-party check.

## Source

OpenAI, *The Exponential Time Hypothesis is False*, 25 October 2026, [https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf).
