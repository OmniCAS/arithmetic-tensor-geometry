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

**Corollary 2.4 (circuit lower bound, preprint Corollary 1.4).** There are a language $L\in\mathrm{E}^{\mathrm{NP}}$ and a constant $c>0$ such that the number of noninput gates of circuits with arbitrary two-input gates satisfies $C_L(n)>cn\sqrt{\log n}$ for infinitely many $n$. Corollary C.1 in Appendix C derives a weaker qualitative statement from Williams's theorem (if ETH fails then $\mathrm{E}^{\mathrm{NP}}$ has no linear-size circuits); Corollary C.2 says that Boolean maps whose output bits each depend on a constant number of input bits can be inverted, and their preimages counted exactly, in time $2^{O(\rho(n))}$.

**Theorem 2.5 (counting common zeros of sparse polynomial systems, preprint Theorem 2.2).** Fix integers $k\ge2$ and $c\ge1$. Let $P_1,\dots,P_{m'}$ be polynomials over $\mathbb{F}_2$ in $n\ge20$ Boolean variables with $m'\le cn$, each given as at most $(\log n)^c$ monomials of degree at most $k$. Then the number of common zeros in $\{0,1\}^n$ can be computed deterministically in $2^{O_{k,c}(n(\log\log n)^2/\sqrt{\log n})}$ bit operations and $n^{O_{k,c}(1)}$ space.

**Theorem 2.6 (Boolean tensor contraction, preprint Theorem D.1).** A Boolean tensor network is a bipartite multigraph in which each edge carries one bit and each vertex carries a table sending Boolean assignments of its ports to ring elements; its contraction is the sum over all edge assignments of the product of the local tables. Fix positive constants $C,A,b$. If the network has at most $Cs$ edges, maximum degree at most $\lceil s^{9/10}\rceil$ and a number of vertices bounded by a fixed polynomial in $s$, its entries lie in $(\mathbb{Z}/2^{P_0}\mathbb{Z})[V]/(V^\ell)$ with $1\le P_0,\ell\le Cs$, and each entry can be computed in time $(s+L)^b2^{As^{9/10}}$ and space $(s+L)^b$ ($L$ being the description length), then the contraction can be computed deterministically in $(s+L)^{O(1)}2^{O(s/\sqrt{\log s})}$ bit operations and polynomial space.

## Outline of the proof

The paper gives two routes. The body (Sections 2 to 6) uses rational interpolation and obtains the weaker exponent $O_k(\rho(n))$ with $\rho(n)=n(\log\log n)^2/\sqrt{\log n}$ (Proposition 6.4); Appendix D uses Theorem 2.6 to obtain both time bounds of Theorem 2.1.

1. **A counting polynomial (Section 2.2).** First take a 3-CNF in which every variable occurs in at most three clauses. Each clause $e$ has a satisfaction polynomial $Φ_e$, equal to 1 or 0 on Boolean inputs; $#F$ is the sum of $\prod_eΦ_e$ over $\{0,1\}^n$, and the product has total degree at most $3n$.
2. **Parametrized replacements (Section 2.3).** The variable $X_v$ in clause $e$ is replaced by a linear form with polynomial coefficients in $T$ of degree at most $R$, equal to $X_v$ at $T=0$. The resulting $H(T)$ satisfies $H(0)=#F$ and $\deg H\le3nR$.
3. **Designs and shared measurements (Definition 2.1, Section 3).** At each evaluation point $t=1,\dots,Q$, an $(r,\tau,D)$-design splits the variables into $r$ small groups, assigns each clause a group, and lets the groups interact only through a few integer linear measurements with values in $[-D,D]$. Once all measurement values are fixed, the sum splits over the groups (Lemma 3.2), and each group is enumerated separately.
4. **Recovering $H(0)$ from Taylor coefficients (Section 3.4).** At each $t$ the first $q+1$ Taylor coefficients of $H(t+z)$, $q=\lfloor3nR/Q\rfloor$, are obtained from differences of fixed Boolean substitutions (Lemma 3.3) and then interpolated. Proposition 3.4 writes the total cost as the product of three terms, the number of Taylor coefficients, of measurement values and of assignments of one group, that is $2^{O(n[(R/Q)\log(2Q/R)+\tau\log(2D+1)+1/r])}$.
5. **Constructing low-degree replacements (Section 4).** On auxiliary coordinates $([r]\times[r])^Q$ let $\Pi_s$ swap the $s$-th pair, $V_0=\prod_s\Pi_s$, $W_0=\frac{1}{2}\sum_s(I-\Pi_s)$, and take the correction matrix $M_0=V_0f(W_0)$ with $\deg f\le R-1$. The eigenvalues of $W_0$ follow the binomial distribution $\mathrm{Bin}(Q,(r-1)/(2r))$; $f(j)=(-1)^j$ is interpolated on $R$ integers near the mean, and the few eigendirections outside that interval become measurement rows. The grouping of variables and clauses is then chosen deterministically by conditional expectations (Lemma 4.5). The parameters of Lemma 4.8 are $r=\lfloor\sqrt\lambda/\nu^2\rfloor$, $Q=\lfloor\lambda/(128\nu)\rfloor$, $R=(\beta+3)\lceil\sqrt\lambda\rceil$ with $\lambda=\lceil\log_2 n\rceil$, $\nu=\lceil\log_2\lambda\rceil$, and the three costs sum to $O(\nu^2/\sqrt\lambda)$.
6. **General k-CNF (Sections 2.8, 5, 6 and Appendix A).** Count-preserving sparsification (quoted from Impagliazzo–Paturi–Zane, Calabro–Impagliazzo–Paturi and the disjoint version of Dell et al., with a proof in Appendix A), conversion of long clauses to a 3-CNF, and Tovey's implication cycles for copying variables already give $2^{o(n)}$. To reach $O_k(\rho(n))$, each leaf is turned into $O(n)$ sparse $\mathbb{F}_2$ equations on the original variables: a Tanner code on an expander first excludes assignments violating few clauses (Lemma 6.1), and then Theorem 2.5 itself is used to choose greedily the short parity tests that minimize the remaining number of common zeros (Lemma 6.2), all deterministically. The proof of Theorem 2.5 (Section 5) lifts each $\mathbb{F}_2$ equation to an integer polynomial modulo $2^\ell$ (Lemma 5.1) and controls the degree of the product by a total order (Lemma 5.2).
7. **Time bounds by tensor contraction (Appendix D).** For fixed density, clauses and variables are joined into a Boolean tensor network and Theorem 2.6 is applied over $\mathbb{Z}/2^{n+1}\mathbb{Z}$; for arbitrary density, the parity tests of Section 6 are used and monomials are encoded with $O_k(n\log\log n)$ wires (Lemma D.2). The proof of Theorem 2.6 recurses on wires: each call deforms the wire identifications so that at an interpolation node only ports in the same group interact; interactions between groups are expanded in "modes", a mode of weight $j$ has coefficient divisible by $2^j$, and Hermite multiplicities tapered by the 2-adic valuation of the node (Lemma D.5) bound the precision. With $M$ wires and $u$ retained valuation levels there are $2^{O(M/\sqrt u)}$ mode monomials, each factoring into contractions with at most $M/8$ wires, and the exponents over the levels sum geometrically to $O(s/\sqrt{\log s})$.

Apart from sparsification, Tanner codes and Tovey's reduction, the replacement construction of Section 4 and the recursive contraction of Appendix D are the new tools of the paper; all algorithms use exact integer arithmetic, and Appendix B checks bit complexity and space.

## Relation to arithmetic tensor geometry

Appendix D of the paper uses "Boolean tensor networks": each edge carries one bit, vertices carry local tables, the size of a network is its number of edges, and the coefficient ring is a truncated 2-adic ring. This is a combinatorial contraction for counting; the network is not placed in any metric space, and no tensor prices are involved. Tensor prices, asymptotic spectra of tensors, Strassen's spectral theory, adelic comparison and spectral heights do not occur in the paper, so it is unrelated to the subject of this book. The same conclusion released by Anthropic in the same period is described in [The Exponential Time Hypothesis is false: counting k-CNF on a Turing machine](#/read/rel-eth-claude).

## Status and verification

The paper has not been peer reviewed, and everything above is a claim of the preprint. Apart from fixed $k$ and $n\ge20$ the main theorem carries no further hypothesis. The discussion before Corollary 2.2 cites a Unique Games theorem from another OpenAI preprint, only to compare hardness of approximation; it is not a premise of the main proof. The README of the manuscript directory gives only the title, date and citation and mentions no Lean formalization. The public material mentions no third-party check.

## Source

OpenAI, *The Exponential Time Hypothesis is False*, 25 October 2026, [https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf).
