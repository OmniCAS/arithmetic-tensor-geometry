# From search SVP to SIS and LWE

This preprint studies reductions from worst-case lattice problems to average-case problems. It claims that Ajtai's reduction to SIS and Regev's reduction to LWE extend to Gaussian widths below the smoothing parameter, so that search SVP in rank $n$ (with a polynomial approximation factor) reduces classically to SIS and quantumly to search and decision LWE, with the parameters of Regev's theorem. This answers a question of Lyubashevsky and Micciancio on whether cryptography can be based on the worst-case hardness of search SVP (for SIS-based primitives, and quantumly for encryption). The publisher is Anthropic; the first page of the paper names Anthropic as author and is dated November 2026 (the day is not given in the source); the repository README says the results were found by an internal research Claude model at Anthropic.

## Problem and background

On this page $\log=\log_2$ and $C$ denotes an absolute constant.

**Definition 1.1 (SIS, short integer solution).** Let $n,m\ge1$ and $q\ge2$ be integers and $\beta\ge1$. An instance of $\mathrm{SIS}_{n,m,q,\beta}$ is a matrix $A\in\mathbb{Z}_q^{n\times m}$, and a solution is a nonzero $z\in\mathbb{Z}^m$ with $Az=0$ (mod $q$) and $‖z‖\le\beta$. Random instances are uniform on $\mathbb{Z}_q^{n\times m}$.

**Definition 1.2 (worst-case problems).** For a lattice $L$ of rank $n$ (given by a nonsingular basis in $\mathbb{Q}^{n\times n}$) and an approximation factor $\gamma\ge1$: $\mathrm{SVP}_\gamma$ asks for a nonzero $v\in L$ with $‖v‖\le\gamma\lambda_1(L)$; $\mathrm{SIVP}_\gamma$ for $n$ linearly independent vectors of norm at most $\gamma\lambda_n(L)$; $\mathrm{CVP}_\gamma$, for a target $t$, for $v$ with $‖v-t‖\le\gamma\min_{x\in L}‖x-t‖$; the decision version $\mathrm{GapSVP}_\gamma$ must answer yes if $\lambda_1(L)\le d$ and no if $\lambda_1(L)>\gamma d$.

**Definition 1.3 (filtration by minima, smoothing parameter).** Linearly independent $v_1,\ldots,v_n\in L$ approximate the filtration by minima of $L$ within $\gamma$ if every $x\in L$ is a real linear combination of those $v_i$ of norm at most $\gamma‖x‖$; such vectors solve both $\mathrm{SVP}_\gamma$ and $\mathrm{SIVP}_\gamma$. The smoothing parameter $\eta_\varepsilon(Λ)$ is the least $s$ for which the sum of $e^{-\pi s^2‖w‖^2}$ over the nonzero vectors $w$ of the dual lattice is at most $\varepsilon$; for a lattice of rank one $\eta_\varepsilon(\mathbb{Z}x)=\eta_\varepsilon(\mathbb{Z})‖x‖$.

**Definition 1.4 (LWE, learning with errors).** An instance of $\mathrm{LWE}_{k,m,q,\alpha}$ consists of $m$ independent samples $(a_i,b_i)$ with $a_i$ uniform on $\mathbb{Z}_q^k$ and $b_i=⟨a_i,s⟩/q+e_i \bmod 1$, where the error is continuous Gaussian with noise rate $\alpha$. A $\delta$-solver finds the secret with probability at least $\delta$; a $\delta$-distinguisher tells instances from uniform samples with advantage at least $\delta$. Both are circuits that may take a quantum advice state.

The paper describes the earlier situation as follows. The iterations of Ajtai and Regev stop when the width reaches the smoothing parameter; they guarantee $n$ linearly independent vectors bounded in terms of the smoothing parameter, but not necessarily a nonzero vector within a polynomial factor of the shortest one. For $L=\mathbb{Z}x+T\mathbb{Z}^{n-1}$ with $x$ short and $T$ large, they only guarantee $T$ up to a polynomial factor. Reductions from search SVP were known only for special lattices, such as those with $\lambda_2\ge\mathrm{poly}(n)\lambda_1$. Regev's theorem reduces GapSVP and SIVP within $\widetilde{O}(n/\alpha)$ quantumly to LWE with $\alpha q>2\sqrt{n}$, but not search SVP.

## Main results

**Theorem 2.1 (approximate search SVP and CVP to SIS, preprint Theorem A).** There is an absolute constant $C$ with the following property. Let $n\ge2$, $m\ge1$ and $q\ge2$ be integers, $\beta\ge1$ with $\beta^2\in\mathbb{Z}$, $\delta\in(0,1]$ rational, $q\ge C\beta\sqrt{n\log n}$, and $\varepsilon=(\delta/(nm))^C$. There are two classical probabilistic algorithms with access to an oracle for $\mathrm{SIS}_{n,m,q,\beta}$ with success probability at least $\delta$, for each of which the following holds with probability at least $1-2^{-n}$:

(a) given a nonsingular $B\in\mathbb{Q}^{n\times n}$, the first finds linearly independent $v_1,\ldots,v_n$ in $L=B\mathbb{Z}^n$ such that for every nonzero sublattice $L'$

$$L'⊆\operatorname{span}\{v_i:‖v_i‖\le C\beta\sqrt{n}\eta_\varepsilon(L')\},$$

and these vectors approximate the filtration by minima of $L$ within $C\beta\sqrt{n\log(nm/\delta)}$;

(b) given a nonsingular $B_0\in\mathbb{Q}^{(n-1)\times(n-1)}$ and $t\in\mathbb{Q}^{n-1}$, the second finds $v\in L_0=B_0\mathbb{Z}^{n-1}$ with $‖v-t‖\le C\beta\sqrt{n\log(nm\beta/\delta)}\min_{x\in L_0}‖x-t‖$.

For every oracle, the time of (a) is polynomial in the bit length of the input, $m$ and $1/\delta$, and that of (b) also in $\beta$.

**Theorem 2.2 (quantum reduction from approximate search SVP to LWE, preprint Theorem C).** There are an absolute constant $C$ and a quantum algorithm as follows. Let $n,k\ge2$, $m\ge1$ and $q\ge2$ be integers with $n\le k$, let $\alpha\in(0,1)$ and $\delta\in(0,1]$ be rational with $\alpha q\ge2\sqrt{n}$, and $\varepsilon=(\delta/(nm\ln(2/\alpha)))^C$. Given a $\delta$-solver or $\delta$-distinguisher for $\mathrm{LWE}_{k,m,q,\alpha}$ as a circuit, copies of its advice, and a basis of a lattice $L\subset\mathbb{Q}^n$ of rank $n$, the algorithm finds with probability at least $1-2^{-n}$ linearly independent $v_1,\ldots,v_n\in L$ such that for every nonzero sublattice $L'$

$$L'⊆\operatorname{span}\{v_i:‖v_i‖\le(Cn/\alpha)\eta_\varepsilon(L')\}.$$

The running time and the number of copies are polynomial in $m/\delta$, $\log q$, the size of the circuit and the bit lengths of the input. This gives search SVP and SIVP within $\widetilde{O}(n/\alpha)$.

**Theorem 2.3 (a dimension-preserving reduction, preprint Theorem B(b)).** There is an absolute constant $C$ such that for $n\ge C$ and $\gamma\ge1$ a classical probabilistic algorithm with a solver for $\mathrm{SIVP}_\gamma$ in rank $n$ finds in polynomial time, with probability at least $1-2^{-n}$, vectors that approximate the filtration by minima within $Cn^{3/2}\sqrt{\log n}\gamma^2$. Parts (a) and (c) of the same theorem reduce SIVP and SVP to Hermite-SVP on a distribution $W_n$ of random integer lattices.

**Corollary 2.4 (a quantum search-to-decision reduction for approximate SVP, preprint Corollary 18.2).** Let $n\ge2$ and $m\ge \max\{n,50\}$ be integers and $\gamma'$ rational with $1\le\gamma'\le1.1^m$ and $(7\gamma'm^{3/2})^{n/m}\le0.2\sqrt{m}$. A quantum algorithm, given a solver for $\mathrm{GapSVP}_{\gamma'}$ in rank $m+1$ as a circuit and a basis of a lattice of rank $n$, finds with probability at least $1-2^{-n}$ vectors that approximate the filtration by minima within $O(n\sqrt{m\log m}\gamma')$, in time polynomial in $m$, the size of the circuit and the bit lengths of the input. If $\gamma'\le n^c$, one can take $m=O_c(n)$, and the factor is $O_c(n^{3/2}\sqrt{\log n}\gamma')$.

The paper notes that the running times are polynomials, mostly of large degree, and give no meaningful bounds for concrete parameters.

## Outline of the proof

1. **Queries and success probability.** The reduction draws a Gaussian sample $g$ and queries the oracle on the value at $g$ of a function invariant under translations by a lattice $Λ$. Let $Φ(g)$ be the conditional probability, given $g$, that the oracle succeeds, and $G=2\pi\mathbb{E}[Φ(g)(gg^{\mathrm{T}}-\mathbb{E}gg^{\mathrm{T}})]$, which the reduction can estimate.
2. **Two facts valid for every oracle (the new tool).** Orthogonality (Lemma 5.5): if $w$ lies in the span of a sublattice whose smoothing parameter is below $1/\sqrt{2}$, then $Gw$ is close to zero. Derivative (Lemma 5.7): the derivative of the success probability with respect to the width is a linear function of $G$, for instance $\mathrm{tr}G=\sigma\frac{d}{d\sigma}\mathbb{E}Φ$, the likelihood ratio method.
3. **A nearly orthogonal direction.** If the success probability at a small width is much lower than at a large width, then $\mathrm{tr}G$ has a lower bound at some intermediate width, and some column of $G$ is nearly orthogonal to the largest smooth sublattice $N$. The largest smooth sublattices form a filtration that the paper calls an analogue of the canonical filtration of Stuhler and Grayson.
4. **Dilation and LLL.** The lattice is dilated by a factor 2 along that column, so $\det(M/N)$ grows by a constant factor greater than 1 each time; after each dilation LLL is run and an overly long last vector is removed, which keeps $\det(M/N)$ bounded above. Hence only $O(n^2)$ dilations occur (Theorem 4.5). If the success probability does not drop much, the answers of the oracle give, as in the known reductions, short vectors whose span contains $N$.
5. **The quantum part.** Part 3 replaces the oracle by an LWE distinguisher and $G$ by a second-moment difference $Γ$, whose last column determines the error vector of a target and so gives a decoder for the dual lattice. The decoder is tested on errors that the reduction samples itself; its success probability $S$ gives the upper bound $1/S$ for the Gaussian mass of the dual lattice, which replaces the promise of a large first minimum of the dual lattice in Regev's quantum step (cited; Theorem 19.6). If the test fails, it yields a nearly orthogonal vector, and step 4 is repeated.

## Relation to arithmetic tensor geometry

The word “tensor” occurs only twice, once in the index of notation and once for a tensor power of quantum advice states; “Arakelov” occurs only in the title of one reference. I searched for tensor, asymptotic spectrum, price, adelic and height: the paper does not involve tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, adelic comparison or spectral heights. This book has no chapter on lattice cryptography. Remark 10.3 of the paper uses the [quasi-polynomial quantum algorithms](#/read/rel-lattice-quantum) from the same repository; the companion paper named in the abstract is described in [The converse of the dual attack](#/read/rel-lattice-dual-attack).

## Status and verification

The paper has not been peer reviewed. Limitations listed by the paper: there is no classical reduction from approximate search SVP to LWE or to decision problems, no dimension-preserving reduction from SVP to SIVP with a factor linear in $\gamma$, and no result for Module-LWE; the LWE of the definition has continuous Gaussian errors and does not cover discrete Gaussian errors.

The repository README states that the Lean 4 formalization of the four papers was written by AI models; for this paper it has 24 main statements and 35 further statements. Algorithms are programs of a quantum word RAM defined in about 1,000 lines, and time is its number of steps, so some bounds differ from the printed ones by logarithmic factors; cited published results are formalized with their proofs, and no conjecture is assumed. Comparator checks that `Solution/` proves exactly the statements of `Challenge/` from the three standard axioms, and replays the proofs in Lean's kernel and in the independent kernel nanoda. The differences are listed in `docs/departures.md`, and the statements were compared with the text by AI readers. `lattices/` is not submitted to Palomar for now: it has no `formalization.yaml`, CI checks it only in a manual run, and its tools are pinned to Lean v4.34.1 and Mathlib d13f23b7. The README also says that the results are asymptotic and not practical for the parameter sets of ML-KEM and ML-DSA. The public material I read mentions no third-party check outside the repository.

## Source

Anthropic (Claude), *Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP*, November 2026, [https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices).
