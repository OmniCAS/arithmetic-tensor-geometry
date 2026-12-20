# The Exponential Time Hypothesis is false: counting k-CNF on a Turing machine

This preprint asks whether 3-SAT can be solved in subexponential time. It claims a deterministic algorithm that counts the satisfying assignments of a 3-CNF on $n$ variables in time $2^{o(n)}$, and so refutes the Exponential Time Hypothesis (ETH) of Impagliazzo and Paturi. It was released by Anthropic under the name Claude; the paper is dated 26 October 2026, and the same folder holds a Lean 4 formalization.

## Problem and background

On this page $\log=\log_2$.

**Definition 1.1 (k-CNF and the counting problem).** A literal is a variable $x_i$ or its negation. A clause is a disjunction of at most $k$ literals, and a $k$-CNF is a conjunction of finitely many clauses; the paper treats it as a set of clauses, so no clause is repeated. $k$-SAT asks whether a $k$-CNF is satisfiable; #$k$-SAT asks for the number of satisfying assignments.

**Definition 1.2 (the exponent $s_k$ and ETH).** For $k\ge1$, $s_k$ is the infimum of the $\delta\ge0$ for which some deterministic algorithm decides $k$-SAT on $n$ variables in time $O(2^{\delta n})$. ETH says that $s_k>0$ for all $k\ge3$, which is equivalent to $s_3>0$. The Strong Exponential Time Hypothesis (SETH) says that $s_\infty=\sup_k s_k=1$.

The previous records listed in the paper: $O(1.328^n)$ for deterministic 3-SAT and $O(1.308^n)$ for randomized 3-SAT; $O(1.6423^n)$ for #3-SAT and $2^{(1-Θ(1/k))n}$ for #$k$-SAT. All these improvements lower only the constant in the exponent.

## Main results

**Theorem 2.1 (Main Theorem, preprint Theorem 1).** There is a deterministic algorithm that, given a $k$-CNF with $m$ clauses in which $n$ variables occur, computes the number of satisfying assignments of these $n$ variables in time $2^{O(E)}$, where

$$E=\min\left(\frac{k^2n\log \log n}{\sqrt{\log n}},\ \frac{km}{\sqrt{\log m}}\right),$$

the $O$ hides only an absolute constant, and time is measured in the word RAM model.

**Theorem 2.2 (simplified form, preprint Theorem 2).** For every $\delta>0$ there is a deterministic algorithm that computes, in time $O(2^{\delta n})$, the number of satisfying assignments of a 3-CNF on $n$ variables with any number of clauses. The algorithm depends on $\delta$.

**Corollary 2.3 (preprint Corollary 5).** $s_k=0$ for every $k\ge3$, hence $s_\infty=0$, and both ETH and SETH are false.

**Corollary 2.4 (preprint Corollaries 6 and 7).** For every $k\ge3$ and $\delta>0$, #$k$-SAT can be solved in time $O(2^{\delta n})$; for graphs on $n$ vertices, the numbers of independent sets, cliques, vertex covers and dominating sets of a given size, and the number of proper colourings with $k$ colours, can all be computed in time $O(2^{\delta n})$. By a theorem of Williams, $\mathrm{E}^{\mathrm{NP}}$ has no Boolean circuits of linear size.

The paper stresses that the result is only asymptotic: for 3-CNF with $m=5n$ the proved bound beats the $2^n$ of exhaustive search only when $n>10^{10000}$, and the bound in $n$ alone, valid for any number of clauses, only when $n>10^{10^8}$. According to the paper's provenance note, the core algorithm was found on 16 October by an internal Claude research model with no human input. It also notes that the result does not refute the Orthogonal Vectors hypothesis and has no direct bearing on P versus NP.

## Outline of the proof

The main body proves only Theorem 2.2; Theorem 2.1 is proved in the appendices.

1. **Sparsification.** A count-preserving sparsification lemma (Impagliazzo–Paturi–Zane, in the form of Dell et al.; cited) reduces to formulas with $m=O(n)$ clauses, for which it suffices to reach $O(2^{\delta m})$ for every $\delta$.
2. **Reduction to a network.** The clauses are split into clusters, and the number of satisfying assignments is written as a sum of products: each node carries local variables and a weight function, and each edge checks that shared variables agree. A function of two arguments "factors through $c$ bits" if it is the product of two integer matrices of inner dimension $2^c$. The general problem handled by the recursion is the $(K,\lambda)$-clique: $K$ nodes joined pairwise, $\lambda$ bits on each edge, arbitrary (possibly negative) weight tables on the nodes. If there is an algorithm running in time $2^{eK^2\lambda}$ times a polynomial, $(K,e)$ is called achievable; exhaustive search gives $e=1/2$.
3. **Balancing (Lemma 1).** A network of $g=3K^8$ nodes is merged into $K$ groups so that the numbers of bits between groups are close to the average. A good grouping has at most $2g/K$ nodes in each group and at most $(U+gP/K)/K^2$ bits between any two groups ($U$ the total number of shared bits, $P$ the bound on the bits of one node). Existence is proved with a random grouping, Chebyshev's inequality and a union bound; the algorithm tries all $K^g$ groupings, so it is deterministic. The merge yields a $(K,L)$-clique, at cost $2^{e(U+gP/K)+2gP/K}$ times a polynomial.
4. **Expanding a crossing (Lemma 2, the new tool).** Two crossing equality tests $[x=v][y=u]$ need full rank whether they are cut by rows or by columns. Using the eight-square identity of Degen (1818) and Graves (1843) (a classical result, cited), the paper writes a sign function $\sigma$ such that on each 3-bit block $R+C=2[x=v][y=u]$, where $R$ factors through 3 bits by rows and $C$ through 3 bits by columns; the identity is a statement about 12 bits and can be checked directly at all 4096 settings, and Appendix F also proves it by a computation modulo 2. After cutting the strings into $t=\lambda/3$ (rounded up) blocks, expanding $\prod_s(R+TC)$ and collecting terms by the degree $i$ in $T$ (the number of blocks that use $C$), one gets $t+1$ functions $A_i$ that factor through $4t+3i$ bits by rows and $7t-3i$ bits by columns, the sum being at most $4\rho\lambda+8$ with $\rho=11/12$.
5. **One level of recursion (Proposition 3).** The $g^2$ nodes are placed on a $g\times g$ grid and the two diagonals of each rectangle are expanded by Lemma 2; for each term of the expansion one merges by rows or by columns, whichever costs fewer bits in total, and then balances with Lemma 1. The conclusion: if $(K,e)$ is achievable, then $(g^2,e')$ is achievable with

$$e'=\left(\rho+\frac{2}{K}\right)e+\frac{2}{K}.$$

Hence the infimum of achievable exponents is 0. Section 6 then proves Theorem 2.2: with $\delta'=\delta/(3M)$ ($M$ the bound on the ratio of clauses to variables after sparsification), it fixes some $K\ge72/\delta'$ for which $(K,\delta'/12)$ is achievable, turns the formula into a network as in steps 1 and 2, and applies Lemma 1.

6. **The stronger bounds.** Section 2.7 explains that the recursion of the main text gives only $e=Θ((\log K)^{-\alpha})$ with $\alpha\approx0.03$. Appendix A balances with Hoeffding's inequality instead, so that one level of recursion roughly squares $K$ (Theorem A); Appendix B builds $O(\lambda^2)$ functions from operators on a polynomial ring, whose bit costs are controlled by the Hardy–Ramanujan estimate for partition numbers, lowering $\rho$ to $1/\sqrt{2}$ (Theorem B); together they give $\alpha=1/2$, the bound in $m$. Appendix D uses a network whose nodes hold variables and expands the condition that no clause is violated by inclusion–exclusion, giving the bound in $n$ (Theorem D); the count-preserving sparsification it uses (Appendix C, Theorem C) is written only as a proof sketch. Corollary 11 runs the two algorithms in alternation and gives Theorem 2.1.

## Relation to arithmetic tensor geometry

The paper regards the sum as the contraction of a closed tensor network, and its keywords include tensor networks and rank. The related-work section mentions upper bounds of Christandl, Vrana and Zuiddam on the asymptotic tensor rank of complete-graph tensors, and the result that the asymptotic rank conjecture and the set cover conjecture cannot both hold, but only for comparison; the proof does not use them. A search of the full text for asymptotic spectrum, Strassen, price, adelic and height finds none of them; the paper cites neither the tensor price, nor the Euclidean geometry of the asymptotic spectrum of tensors, nor adelic comparison, nor spectral heights. No chapter of this book treats the Exponential Time Hypothesis; the result that OpenAI released independently at about the same time is on [another page](#/read/rel-eth-openai), and the paper's provenance note also mentions it.

## Status and verification

The paper has not been peer reviewed. Appendix C is only a proof sketch, and Dell et al. also gave only a sketch of the count-preserving condition in their sparsification lemma. The repository page says that the Lean formalization was written by AI: the file `MainResults.lean` imports only Mathlib and states two results, `ETHIsFalse` and `MainTheorem`, on Mathlib's Turing machines `Turing.FinTM2`; the proofs depend only on Lean's three standard axioms, and Lean and Mathlib are pinned at v4.33.1; the repository's CI compares the statements with Comparator and re-checks the proofs with the independent kernel nanoda. Appendix E also says that the two statements are accepted by Lean's kernel, by the replay checker leanchecker and by nanoda, and that the Lean development was written by AI models and reviewed by other instances of the same models, with no person known to have checked it at the time of writing. The differences listed in Appendix E include: the Lean version gives the absolute constant of the $O$ a name $C$ (the proof does not give its value) and makes explicit the ranges $k\ge1$, $m\ge2$, $n\ge4$; time is counted in Turing-machine steps; encoding the formula as an input string and simulating the Turing machine on a word RAM are not part of the Lean proof; the threshold of Appendix C is taken from Calabro's dissertation and has not been compared with the original. The comparison of the Lean proof with the printed proof was done by AI models and is not machine checked; the paper says that the strictest of these comparisons count the Lean proof as a different proof of the same statement along the printed route. The public material I read mentions no third-party check outside the repository.

## Source

Claude (Anthropic), *A $2^{o(n)}$ Time Algorithm for 3-SAT*, 26 October 2026, [https://github.com/anthropics/formal-math/tree/main/eth](https://github.com/anthropics/formal-math/tree/main/eth).
