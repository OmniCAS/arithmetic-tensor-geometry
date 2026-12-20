# Public-key encryption from classical hardness of GapSVP

This preprint asks how small an approximation factor of GapSVP can serve, through classical hardness, as the basis of public-key encryption. The preprint claims two classical reductions from GapSVP in rank $n$ to decision LWE in dimension $kn$ with exponential modulus, with approximation factor $\tilde{O}(kn\alpha^{-1/k})$, where the earlier classical reduction gave $\tilde{O}(n/\alpha)$; as a consequence the security of Regev's encryption scheme rests on GapSVP within $n^{1+1/k+o(1)}$, and even within $n(\log n)^{3/2+\delta}$. It was released by Anthropic, credited to Claude, and its first page is dated November 2026. The [second](#/read/rel-lattice-svp-sis-lwe) and [third](#/read/rel-lattice-dual-attack) papers of the same release treat quantum reductions.

## Problem and background

**Definition 1.1 (normalized determinant).** The normalized determinant of a lattice $U\ne0$ is $\mathrm{nd}(U)=\det(U)^{1/\mathrm{rk}\, U}$. The minimum normalized determinant $\mathrm{nd}_{\min}(L)$ of a lattice $L$ is the minimum of $\mathrm{nd}(U)$ over all nonzero sublattices $U$ of $L$, of all ranks; a sublattice attaining it is a densest sublattice. By Minkowski's first theorem, $\lambda_1(L)/\sqrt{n}\le\mathrm{nd}_{\min}(L)\le\lambda_1(L)$ in rank $n$.

**Definition 1.2 (GapSVP and decision LWE).** GapSVP$_\gamma$ is the promise problem: given a basis of a full-rank lattice $L\subset\mathbb{Q}^n$ and a rational $d>0$ such that $\lambda_1(L)\le d$ or $\lambda_1(L)>\gamma d$, decide which holds; a probabilistic algorithm must answer correctly with probability at least $\frac{2}{3}$ on every input. Here LWE$_{n',m,q,\alpha}$ is the average-case decision problem with rounded Gaussian errors: distinguish $m$ samples $(a,⟨a,s⟩+e)\in\mathbb{Z}_q^{n'}\times\mathbb{Z}_q$ from $m$ uniform pairs, where $e$ is a continuous Gaussian of width $\alpha q$ rounded to the nearest integer. A stateless oracle answers each query depending on that query only, independently of earlier answers.

Earlier results recorded in the paper: public-key encryption can be based on the quantum hardness of GapSVP within $\tilde{O}(n^{1.5})$ (Regev) and on its classical hardness within $\tilde{O}(n^2)$ (Peikert); both reduce GapSVP within $\tilde{O}(n/\alpha)$ to search LWE in dimension $n$, under $\alpha q>2\sqrt{n}$ and $q\ge2^{n/2}$ respectively, and both extend to the decision version. Finding reductions with smaller factors is part of Open Problem 4.1 stated by Bennett.

## Main results

**Theorem 2.1 (the second reduction, preprint Theorem 1.2).** For every $c\ge1$ there are a number $C$ and a probabilistic algorithm with the following property. Let $n\ge3$, $q\ge2$ and $k,m,p\ge1$ be integers and $0<\alpha<1$ with $\alpha^2$ rational, such that $k,m,p,1/\alpha\le n^c$ and $\alpha q\ge2^{n/2}$, and put $T_0=\ln n+\sqrt{k}\ln\ln n$. Given these numbers, a basis of a lattice $L\subset\mathbb{Q}^n$ of rank $n$, a rational $d>0$ and a stateless oracle with advantage at least $1/p$ on LWE$_{kn,m,q,\alpha}$, the algorithm decides, with probability at least $\frac{2}{3}$, which of the following two cases holds:

$$\lambda_1(L)\le d,\qquad \lambda_1(L)>C\sqrt{k}\,nT_0(T_0/\alpha)^{1/k}d.$$

Its running time is $(n(\ln n)^k)^C$ times a polynomial in the bit length of the input.

**Theorem 2.2 (the first reduction, preprint Theorem 1.3).** Under the hypotheses of Theorem 2.1, but with $T_0=\ln n+\sqrt{k\ln n}$, the algorithm, given the same input and oracle, decides with probability at least $\frac{2}{3}$ which of the following holds:

$$\mathrm{nd}_{\min}(L)\le d,\qquad \mathrm{nd}_{\min}(L)>C\sqrt{kn}\,T_0(T_0/\alpha)^{1/k}d.$$

Its running time is $n^{Ck}$ times a polynomial in the bit length of the input.

The paper notes that in the "yes" case ($\lambda_1(L)\le d$, or $\mathrm{nd}_{\min}(L)\le d$) the output is correct with probability at least $\frac{2}{3}$ for every stateless oracle, with no hypothesis on its advantage, and that for $k=1$ the approximation factors are those of Peikert and others up to logarithmic factors.

**Corollary 2.3 (encryption, preprint Corollary 1.4).** Let $c\ge1$. For $n\ge4$ let $q=2^n$, let $k=k(n)\ge1$ be an integer, $m=(kn+1)n+2n$ and $\alpha=1/(8\lceil\log_2 n\rceil\sqrt{m})$, and consider Regev's encryption scheme in dimension $kn$. If a probabilistic polynomial-time adversary breaks its IND-CPA security with advantage at least $n^{-c}$ for infinitely many $n$, then there are a number $C$ and a probabilistic polynomial-time algorithm that solves, for all but finitely many of these $n$: (a) if $k$ does not depend on $n$, GapSVP in rank $n$ within $Cn^{1+1/k}(\ln n)^{1+2/k}$; (b) if $k$ is the largest integer with $\lceil\log_2 n\rceil^k\le n^{c_0}$, for an integer $c_0\ge1$, GapSVP within $Cn(\ln n)^{3/2+1/c_0}$. $C$ depends only on $c$ and on $k$ or $c_0$.

The paper states that for large $n$ the probability of a decryption error is at most $2e^{-\pi\lceil\log_2 n\rceil^2}$. Combined with the modulus-for-dimension reductions of Brakerski et al., it also obtains (Corollary 8.3): for $c,\delta>0$ there is a dimension $n'=Θ(n^2\log n/\log\log n)$ such that decision LWE with noise rate $n^{-c}\le\beta<1$ and modulus $2\sqrt{n}\,n'/\beta\le q'\le2^n$ (polynomial moduli included) is at least as hard as GapSVP within $n(\log n)^{3/2+\delta}$, by a classical probabilistic polynomial-time reduction.

## Outline of the proof

The paper's overview omits constants, logarithmic factors and powers of $\sqrt{k}$; put $d=1$, $\Lambda=L$ and $K=\Lambda^*$.

1. **The case $k=1$.** This is close to the reductions of Peikert and of the work cited as CDLP13, which run the Goldreich–Goldwasser protocol. Choose a point $x$ and a Gaussian vector $X$ with mean $x$, and give the oracle pairs $(y_0 \bmod qK,\ ⟨X+v,y_0⟩+\text{noise} \bmod q)$, with $y_0$ discrete Gaussian on $K$ and $v\in\Lambda/q\Lambda$ uniform. If $\mathrm{nd}_{\min}(\Lambda)\le1$, the acceptance probability is invariant along a subspace; if $\mathrm{nd}_{\min}(\Lambda)>\gamma$, the pairs are LWE samples and the acceptance probability changes with the norm of $x$.
2. **Decreasing widths within one sample (the new tool).** With a Gaussian matrix $X$ of width $r$, draw a discrete Gaussian $y_1\in K$ centred at $X^Ty_0$, and mix the blocks by a random block upper triangular matrix; the distribution depends only on $X$ modulo $\Lambda\otimes K$. Since $\mathrm{nd}(\Gamma_0\otimes K)=\mathrm{nd}(\Gamma_0)\mathrm{nd}(K)$ for a densest sublattice $\Gamma_0$, the width $r\approx1/\gamma$ suffices, and $y_1$ is narrower than $y_0$ by a factor of about $\sqrt{n}/\gamma$. After $k$ steps a sample has $kn+1$ entries and $\alpha\approx(\sqrt{n}/\gamma)^k$, that is, $\gamma\approx\sqrt{n}\alpha^{-1/k}$.
3. **Hybrid distributions.** These samples are not LWE samples, so the reduction estimates acceptance probabilities on $k+2$ hybrid distributions and finds an adjacent pair that the oracle distinguishes.
4. **Two invariance properties.** The covariance is a random Wishart matrix, and the matrix of regression coefficients is a Gaussian matrix independent of the Schur complement (Lemma 2.8); one acceptance probability depends on $x^Tx$ only, the other is an average of convolutions of $(\Lambda\otimes K)$-periodic functions with Gaussians and is invariant along a subspace when $\mathrm{nd}_{\min}(\Lambda)\le1$. The reduction adds noise until every direction is sensitive, removes directions in which the noise is nearly uniform (passing to a sublattice), and then compares the two functions (Section 5).
5. **Two ways of comparing.** The first reduction compares second derivatives at many points near 0, and the differences shrink by $n^{O(1)}$ per level, giving time $n^{O(k)}$; the second compares at single points of large operator norm and large stable rank, losing only $(\log n)^{O(1)}$ per level. Both cite the reverse Minkowski theorem of Regev and Stephens-Davidowitz for lattices of rank at most $n^2$ (Remark 1.5).

The paper explains that the modulus is exponential because the discrete Gaussian samples are drawn with an LLL-reduced basis, that public keys in Corollary 2.3 have about $k^2n^4$ bits, and that stateful oracles and search problems such as SIVP are not treated.

## Relation to arithmetic tensor geometry

Searching the paper for tensor, asymptotic spectrum, price, adelic and height: "tensor" occurs only as the tensor product $L\otimes L'$ of lattices, used for the multiplicativity of the normalized determinant (step 2) and in Remark 7.17; the other words do not occur. Remark 7.17 cites a question of Bost: whether $\mathrm{nd}_{\min}$ is multiplicative on tensor products of lattices, and its analogue over number fields (Bost–Chen 2013, semistability of tensor products in Arakelov geometry); the paper notes that $\ln\mathrm{nd}_{\min}(L)$ is the minimal slope of $L$. If the answer is yes, the promise $\lambda_1(L)\le d$ in the second reduction (Theorem 7.15) can be replaced by $\mathrm{nd}_{\min}(L)\le d$. Such slope questions for tensor products are among the background listed in the book's [genealogy](#/read/genealogy) chapter, but the main theorems of the paper do not depend on it, and the paper does not cite tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, adelic comparison or spectral heights. The book has no chapter on lattice cryptography.

## Status and verification

The paper has not been peer reviewed. The theorems carry no conjectural hypothesis; only Remark 7.17 is conditional on the open question above. The repository's README states that the Lean 4 formalization of the four papers was written by AI models: this paper has 8 main statements and 16 further statements, stated under their printed numbers and checked by Comparator, which replays the proofs in Lean's kernel and in the independent kernel nanoda, from the three standard axioms; the published theorems that the proofs cite are formalized with their proofs. Algorithms are programs of a quantum word RAM and time counts machine steps, so some bounds differ from the printed ones by logarithmic factors; Remark 7.17 is conditional on the open question, as in the paper; docs/departures.md lists the differences between the Lean statements and the text. Whether the statements match the paper was judged by AI readers. The tools are pinned to Lean v4.34.1 and Mathlib d13f23b7; the folder is not submitted to Palomar for now, has no formalization.yaml, and the repository's CI checks it only in a manual run. The public material I read mentions no third-party check outside the repository.

## Source

Claude (Anthropic), *Public-key encryption from GapSVP within Õ(n), classically: an adaptive reduction to decision LWE in dimension kn with exponential modulus*, November 2026, [https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices).
