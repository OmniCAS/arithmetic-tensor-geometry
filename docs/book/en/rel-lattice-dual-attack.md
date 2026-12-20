# The converse of the dual attack

This preprint asks whether a circuit that tells Gaussian noise modulo a fixed lattice apart from the uniform distribution can be used to find a short vector of the dual lattice. The preprint claims that it can: a quantum algorithm finds a nonzero dual vector of norm $\tilde{O}(\sqrt{n})/\tau$. From this it derives a quantum reduction from approximate SIVP to LWE with approximation factor about $\alpha^{-1/2}$, where the factor previously known was of order $1/\alpha$. It was released by Anthropic, credited to Claude, and its first page is dated November 2026. It builds on the [companion paper](#/read/rel-lattice-svp-sis-lwe) of the same release, which also contains a [fourth paper](#/read/rel-lattice-pke).

## Problem and background

On this page $\log=\log_2$, $\ln$ is the natural logarithm, and $C$ denotes a constant, absolute unless a dependence is stated.

**Definition 1.1 (lattice problems).** A lattice $L=B\mathbb{Z}^n$ of rank $n$ is given by an invertible matrix $B\in\mathbb{Q}^{n\times n}$; $L^*$ is the dual lattice, and $\lambda_1(L)$ and $\lambda_n(L)$ are the first and the $n$-th successive minima. With approximation factor $\gamma\ge1$, SVP$_\gamma$ asks for a nonzero lattice vector of length at most $\gamma\lambda_1(L)$, and SIVP$_\gamma$ (the shortest independent vectors problem) asks for $n$ linearly independent lattice vectors, each of length at most $\gamma\lambda_n(L)$.

**Definition 1.2 (LWE, learning with errors).** An instance of LWE$_{k,m,q,\alpha}$ consists of $m$ independent samples $(a_i,b_i)\in\mathbb{Z}_q^k\times\mathbb{R}/\mathbb{Z}$ with $a_i$ uniform and $b_i=⟨a_i,s⟩/q+e_i \bmod 1$, where the error $e_i$ is a continuous Gaussian of width $\alpha$ (standard deviation $\alpha/\sqrt{2\pi}$). Here $k$ is the dimension, $q$ the modulus and $\alpha$ the noise rate. A $\delta$-solver outputs the secret $s$ with probability at least $\delta$ for a uniform secret; a $\delta$-distinguisher has acceptance probabilities on LWE samples and on uniform samples that differ by at least $\delta$.

The dual attack starts from the following fact. A nonzero $d\in L^*$ gives a distinguisher between Gaussian noise of width $\tau$ modulo $L$ and the uniform distribution, with advantage about $\frac{1}{2}e^{-\pi\tau^2‖d‖^2}$; conversely, unless $L^*$ has a nonzero vector of norm at most $\sqrt{n}/\tau$, this noise is within statistical distance $2^{-n}$ of uniform (Micciancio–Regev). Earlier results recorded in the paper: the reductions from SIVP or GapSVP to LWE have approximation factor $1/\alpha$ times a polynomial factor, in ranks up to $k$ (Regev; Peikert–Regev–Stephens-Davidowitz) or up to about $k\log q/\log(1/\alpha)$ (Brakerski et al., and the work cited as GINX16).

## Main results

Distinguishers are circuits without quantum advice. "Used coherently" means that the reduction calls the circuit without its measurements, and its inverse, inside larger quantum circuits.

**Theorem 2.1 (short dual vectors from a distinguisher, preprint Theorem A).** There are an absolute constant $C$ and a quantum algorithm with the following property. Let $L=B\mathbb{Z}^n$ with $B\in\mathbb{Q}^{n\times n}$ invertible, let $\tau^2>0$ and $0<\delta\le1$ be rational, and let $D$ be a distinguisher with $p$ bits of precision (its input is a point of the grid $(2^{-p}\mathbb{Z}/\mathbb{Z})^n$, in coordinates of the basis $B$) whose advantage at width $\tau$ is at least $\delta$. On input $(B,\tau^2,\delta,p,D)$ the algorithm returns, with probability at least $\frac{1}{2}$, a vector $d\in L^*\setminus\{0\}$ with

$$‖d‖\le \frac{C\sqrt{n}\log(2n/\delta)}{\tau}.$$

It makes at most $Cn^7\delta^{-1}\log^3(2n/\delta)$ coherent calls to $D$, and its running time is at most $\delta^{-1}$ times the size of $D$ times a polynomial in $n$, $p$ and the bit length of $(B,\tau^2,\delta)$; both bounds hold for every distinguisher with $p$ bits of precision.

The paper notes that the opposite direction only reaches $O(\sqrt{\log n})/\tau$, a gap of order $\sqrt{n}$, and that for arbitrary acceptance functions the factor $\sqrt{n}$ cannot be removed (Proposition 13.1).

**Theorem 2.2 (quantum reduction from approximate SIVP to LWE, preprint Theorem B).** For every $\xi\in[1,2)$ there are a constant $C$ and a quantum algorithm with the following property. Let $k,m\ge1$ and $n\ge2$ be integers, $q=2^{\ell_q}$, let $\alpha\in(0,1)$ and $\delta\in(0,1]$ be rational, $\ell_\delta=\ln(nm/\delta)$ and $Q=Cn^{5/2}\sqrt{\ell_\delta\ln n}$, and suppose

$$\alpha q\ge Q,\qquad n\le \xi\left(\frac{k\ell_q}{\log(Q/\alpha)}-C\sqrt{n}\right).$$

Given a $\delta$-solver or a $\delta$-distinguisher for LWE$_{k,m,q,\alpha}$ (a circuit without quantum advice, used coherently), the algorithm solves SIVP$_\gamma$ in rank $n$ with probability at least $1-2^{-n}$, for $\gamma=Cn^{5/4}\sqrt{\ell_\delta}\,\alpha^{-1/2}$. For fixed $\xi$ its running time is polynomial in $n$, $m$, $1/\delta$, $\ell_q$, the size of the circuit and the bit lengths of the input.

**Theorem 2.3 (from search LWE to approximate SIVP, preprint Theorem C).** There are an absolute constant $C$ and a classical polynomial-time algorithm with the following property. Let $N\ge C$, $1\le k\le\frac{3}{4}N$ and $q\ge2$ be integers with $q^{k/N}\ge C\sqrt{N}$ and $\log q\le 2^N$, let $\alpha>0$, $\gamma\ge1$, $\epsilon\in(0,1)$, and suppose

$$\frac{1}{\alpha}\ge C\gamma\sqrt{N\ln(N/\epsilon)}\ q^{k/N}.$$

Given an instance of LWE$_{k,N,q,\alpha}$ with an arbitrary secret (each $b_i$ kept to at least $\log(CN/\alpha)$ binary digits) and a solution of SIVP$_\gamma$ for the $q$-ary lattice $Λ^⊥(A)=\{z\in\mathbb{Z}^N: Az=0\}$, where the columns of $A$ are the $a_i$ and the solution is conditionally independent of the errors given $A$, the algorithm finds the secret except with probability $\epsilon+2^{-N/8}$.

**Theorem 2.4 (equivalence in ranks of order $k\ell_q/\ell_\alpha$, preprint Theorem 20.1).** For every $K\ge1$ and $\epsilon\in(0,1)$ there is a constant $C$ such that the following holds. Let $k\ge2$ and $1\le m\le k^K$ be integers, $q=2^{\ell_q}$, let $\alpha\in(0,1)$ and $\delta\in[k^{-K},1]$ be rational, $\ell_\alpha=\log(1/\alpha)\ge C\log k$ and $\ell_\alpha+C\log k\le\ell_q\le k^K$; put $N_*=2k\ell_q/\ell_\alpha$ and $\vartheta=\ell_\alpha^2/(4k\ell_q)$, and let $n$ be an integer with $N_*/K\le n\le KN_*$. Then (a) a $\delta$-solver or distinguisher for LWE$_{k,m,q,\alpha}$ yields a quantum algorithm that solves SIVP in rank $n$ within $2^{(1+\epsilon)\vartheta n}$ with probability at least $1-2^{-n}$; (b) a solver for SIVP in rank $n$ within $2^{(1-\epsilon)\vartheta n}$ yields a quantum $\frac{1}{2}$-solver for LWE$_{k,\lceil N_*\rceil,q,\alpha}$; (c) gives reductions between LWE with different parameters. The paper notes that $2^\vartheta$ is the root Hermite factor at which the basic dual attack is estimated to succeed.

From Theorem 2.1 the paper also derives that the IND-CPA security of Regev's LWE cryptosystem, with Regev's parameters, rests on the worst-case quantum hardness of search CVP within $\tilde{O}(n^{3/2})$ (Corollary 12.1).

## Outline of the proof

1. **Rank-one updates and shifts (Section 7).** Adding one-dimensional Gaussian noise along a vector $\zeta$ adds a multiple of $\zeta\zeta^T$ to the covariance; for a target $t=\lambda+u$, querying at $jt+z$ shifts the centre of the noise by $ju$. Theorem 7.3 writes the change of acceptance probability under the first operation as the inner product of $\zeta$ with the gradient, in the centre, of the mean of a certain function, each value of which is the expectation of a sign obtained from one query.
2. **Preprocessing (Section 8).** A Gaussian measure on a quotient of the torus is maintained (a sublattice $L'\subseteq L^*$ and a norm $‖\cdot‖_\Gamma$). If the gradient is small, noise is added along $\zeta$ ($\det\Gamma$ grows by a factor of about $3/2$); otherwise the gradient is recorded. After each update the basis is LLL-reduced and last vectors with large Gram–Schmidt length are removed. A potential-function argument bounds the number of updates by $O(n^2)$.
3. **Decoding (Sections 9 and 10).** Gradients are estimated by extrapolated central differences, with weights from a finite Blaschke product (Lemma 9.2); the error requirement forces $J$ of order $\log(2n/\delta)$, which is where the logarithmic factor of Theorem 2.1 comes from. Least squares gives an approximation of the error vector, and after $O(n)$ iterations it is rounded.
4. **The quantum step.** A decoder built from the decoding algorithm is fed to the companion paper's version of Regev's quantum step (in which the decoder's success probability bounds the Gaussian mass of the dual lattice, replacing the assumption on its first minimum), giving discrete Gaussian samples on $L'$; Banaszczyk's tail bound makes them short and the bound on $\det\Gamma$ makes them nonzero with constant probability. Only this step needs quantum computation (Theorem 5.1).
5. **Theorem 2.2.** LWE-like samples are built as in Regev's classical step with Kannan's embedding, and Theorem 2.1 gives "$n$ short independent vectors, or one short dual vector" (Theorem 16.3); Corollary 4.4 of the companion paper reduces approximate SIVP to perturbed Haar-random lattices, for which the needed bases are built from discrete Gaussian samples (Section 17); an induction on the rank widens the range by a constant factor per step (Section 18).
6. **Theorems 2.3 and 2.4.** Theorem 2.3 is Peikert's inversion algorithm, with the SIVP solution as trapdoor and Babai's rounding. Theorem 2.4 alternates Theorems 2.2 and 2.3: one composition multiplies $(\log\gamma)/N$ by $x^2/(2x-1)$, which differs from 1 by a term of second order in $x-1$ (Lemma 20.3).

The paper states that these running times are polynomials of large degree and say nothing meaningful for concrete parameters.

## Relation to arithmetic tensor geometry

Searching the paper for tensor, asymptotic spectrum, price, adelic and height: "tensor" occurs only in Lemma 2.4, where several copies of a quantum advice state are tensored together, and the other words do not occur. The paper does not cite tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, adelic comparison or spectral heights, and it has no relation to this book. The book has no chapter on lattice cryptography.

## Status and verification

The paper has not been peer reviewed. Its hypotheses are part of the theorems above; circuits with quantum advice and the analogue for Module-LWE are not treated. The repository's README states that the Lean 4 formalization of the four papers was written by AI models: this paper has 19 main statements and 35 further statements, stated under their printed numbers and checked by Comparator, which replays the proofs in Lean's kernel and in the independent kernel nanoda, from the three standard axioms; the published theorems that the proofs cite are formalized with their proofs. Algorithms are programs of a quantum word RAM and time counts machine steps, so some bounds differ from the printed ones by logarithmic factors; subroutines that the paper cites without giving are replaced by the repository's own; docs/departures.md lists the differences between the Lean statements and the text. Whether the statements match the paper was judged by AI readers. The tools are pinned to Lean v4.34.1 and Mathlib d13f23b7; the folder is not submitted to Palomar for now, has no formalization.yaml, and the repository's CI checks it only in a manual run. The README also says that the results are asymptotic and not practical for the parameters of ML-KEM and ML-DSA. The public material I read mentions no third-party check outside the repository.

## Source

Claude (Anthropic), *A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates*, November 2026, [https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices).
