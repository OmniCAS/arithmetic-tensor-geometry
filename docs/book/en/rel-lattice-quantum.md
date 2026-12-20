# Quasi-polynomial quantum algorithms for integral and module lattices

This preprint studies quantum algorithms for lattice problems. It claims that for every integral lattice a quantum algorithm samples discrete Gaussians on the dual lattice at widths down to $O(\sqrt{m})$ in time quasi-polynomial in the rank; from this it computes an orthonormal basis of any rotation of $\mathbb{Z}^m$, approximates SVP, SIVP and CVP within a factor linear in the dimension on module lattices of polylogarithmic rank over power-of-two cyclotomic rings, and solves a class of random search Module-LWE instances. The paper calls the algorithms galactic: the bounds are only asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA. The publisher is Anthropic; the first page of the paper names Anthropic as author and is dated November 2026 (the day is not given in the source); the repository README says the results were found by an internal research Claude model at Anthropic.

## Problem and background

On this page $\log=\log_2$, $\ln$ is the natural logarithm, and $C$ denotes a positive absolute constant that may change from one occurrence to the next.

**Definition 1.1 (lattice, integral lattice).** In the paper a lattice is a finitely generated subgroup that spans a positive definite quadratic space over $\mathbb{Q}$, that is, a Euclidean lattice with rational inner products, given by the Gram matrix of a basis. It is integral if all inner products are integers; then $Λ ⊆ Λ^♯$, where $Λ^♯$ is the dual lattice. The norm is $b(y,y)^{1/2}$.

**Definition 1.2 (discrete Gaussian).** For a positive definite symmetric operator $Σ$ and a centre $c$, the discrete Gaussian on $Λ^♯$ is proportional to $\exp(-\pi b(y-c,Σ^{-1}(y-c)))$; when $Σ=s^2$, $s$ is called the width.

**Definition 1.3 (module lattice).** Let $R=\mathbb{Z}[x]/(x^n+1)$ with $n$ a power of two. A module lattice of ring degree $n$ and rank $k$ is a Euclidean lattice of rank $kn$ with rational inner products that is an $R$-module on which $x$ acts as an isometry. The paper restricts the term to these rings.

**Definition 1.4 (search Module-LWE).** Given $A\in(R/qR)^{m\times d}$ and $As+e \bmod q$, where $s\in R^d$ and $e\in R^m$ have small integer coefficients, compute $(s,e)$. Here $d$ is the rank and $m$ the number of samples.

Computing an orthonormal basis of a rotation of $\mathbb{Z}^m$ is the search lattice isomorphism problem for $\mathbb{Z}^m$ (ZLIP), polynomial-time equivalent to finding one shortest vector. The earlier bounds that the paper lists are all exponential: classical $2^{m/2+o(m)}$, $2^{m/4+o(m)}$ and $2^{0.2043m+o(m)}$, heuristically $2^{0.146m+o(m)}$, and quantum with quantum random access to memory $2^{0.1235m+o(m)}$.

## Main results

Running times are expressed through

$$T(m,\beta)=m^{4\log m+4\log \log 4m}\beta^{C_T}$$

where $\beta\ge2$ bounds the bit length of the input and $C_T$ is a fixed absolute constant. Steps are bit operations, quantum gates and measurements.

**Theorem 2.1 (rotations of $\mathbb{Z}^m$, preprint Theorem 1.1).** There is a Las Vegas quantum algorithm that, given the Gram matrix $G\in\mathbb{Z}^{m\times m}$ (of at most $\beta$ bits) of a basis of a lattice isometric to $\mathbb{Z}^m$, computes $U\in\mathrm{GL}_m(\mathbb{Z})$ with $U^{\mathrm{T}}GU$ the identity. Its expected number of steps and its number of qubits are at most $T(m,\beta)$.

**Theorem 2.2 (integral lattices, preprint Theorem 1.4 and Corollary 1.5).** Let $b$ be a positive definite integral form on a lattice $Λ$ of rank $m\ge1$, and $0<\varepsilon\le1/2$ rational. (a) A Las Vegas quantum algorithm computes, in expected $T(m,\beta)$ steps, $m$ linearly independent vectors of $Λ^♯$ of norm at most $12m$. (b)(c)(d) In these parts the input contains such a family. (b) Given $t$, a quantum algorithm returns in $T$ steps a lattice point at distance less than $1/2$ from $t$, or “none”; if such a point exists, it is returned with probability at least $1-\varepsilon$. (c) If $(\mathrm{Tr}Σ^{-1})^{1/2}+(4\ln(8/\varepsilon)‖Σ^{-1}‖)^{1/2}\le(2\pi)^{1/2}$, a quantum algorithm outputs in $T$ steps a sample within statistical distance $\varepsilon$ of $D_{Λ^♯,\sqrt{Σ},c}$. For $Σ=s^2$ the condition reads $s\ge(\sqrt{m}+(4\ln(8/\varepsilon))^{1/2})/\sqrt{2\pi}$. Corollary 1.5 first computes an advice string of polynomial length in expected $T(m,\beta)$ steps; afterwards each sample needs only the advice, and, conditionally on the advice and on all earlier runs, satisfies the same bound on the statistical distance. (d) A quantum algorithm returns in $T$ steps a list of pairwise orthogonal unimodular summands of $Λ$, which with probability at least $1-\varepsilon$ consists of all indecomposable unimodular summands. Theorem 2.1 follows from (a) and (d), since a vector of norm one spans an indecomposable unimodular summand.

These bounds refer to the integral form $b$ itself; the paper stresses that they are not relative to the successive minima or to the smoothing parameter.

**Theorem 2.3 (search Module-LWE with short secret, preprint Theorem 9.1).** Assume (Sampler), which follows from Theorem 2.2(c). There is a quantum algorithm with the following properties for every power of two $n$. Let $d,m\ge1$, $k=d+m$, $\sigma\ge0$, $B\ge1$, and let $q$ be a prime with

$$q^{dm/k}\ge2(10(\ln n+2))^k,\qquad 3\sigma\sqrt{kn}\le q^{m/k}.$$

Let $A$ be uniform on $(R/qR)^{m\times d}$ and let the coefficients of $(s,e)$ be independent integer-valued random variables $x$ with $\mathbb{E}x^2\le\sigma^2$ and $|x|\le B\sigma$. Given $q$, $A$ and $As+e$, the algorithm stops after at most

$$2^{C(k^2\log n+k^4)^2}\beta^C$$

steps in every run and returns “failure” with probability at most $1/2$; except with probability at most $13(3/2)^k\ln(2q)\exp(-n/(10B^4))$ over $A,s,e$, every output other than failure is $(s,e)$.

**Theorem 2.4 (approximate SIVP on module lattices, preprint Theorem B(b)).** Assume (Sampler). Let $Λ$ be a module lattice of ring degree $n$ and rank $k$, $r=kn$, $k_*=k+1$ and $m_*=\lceil(2n)^{Ck_*^2}2^{Ck_*^4}\rceil$. A quantum algorithm computes with zero error, within $2^{C\log^2 m_*}\beta^C$ steps, linearly independent $y_1,\ldots,y_r\in Λ$ with $‖y_j‖\le Φ_r\lambda_j(Λ)$, where $Φ_r=(\sqrt{r}+7)^2/(2\pi)$. Parts (a), (c) and (d) of the same theorem give list decoding, approximate CVP and discrete Gaussian sampling.

**Theorem 2.5 (short vectors in ideals, preprint Theorem 26.3(b)).** For fractional ideals of a number field $K$ of degree $n$ that is Galois over a totally real subfield, a quantum algorithm solves SVP and SIVP in the canonical embedding within the factor $Cn(|𝔆|+\ln 2n)^{1/2}\mathrm{rd}_K$, where $𝔆$ is the set of complex conjugations of $K$ and $\mathrm{rd}_K$ the root discriminant (a basis of the ring of integers and $𝔆$ are part of the input), with the step bound $|𝔆|^{\log n}T(n,\beta)$.

The paper also has results on orthogonal decompositions, isomorphisms of Barnes–Wall lattices, NTRU lattices and certificates for canonical filtrations (Theorems 31.1, 31.7 and D(b), Corollaries 24.8 and 24.9).

## Outline of the proof

1. **Class states and a hidden subgroup (Part 1).** For an integral lattice $J$ of rank $r$, the class state is a superposition over the bases $B$ of $J^♯$, each recorded by its Gram matrix and its class modulo $2^\kappa J$ (Definition 3.4); by Minkowski's lemma these data determine $B$. Inside the 2-group $Γ$ of automorphisms $1+2X$ of $J^♯/2^\kappa J$, the state hides the subgroup $H$ induced by the isometries of $J$ acting trivially on $J^♯/2J$ (Theorem 3.5); the reflection in a vector of norm one is such an isometry. Generators of $H$ are computed along the central series of $Γ$: the subgroup state conversion of Imran and Ivanyos (cited) turns $r^2+1$ states for one level into a state for the next, Simon's algorithm handles the first level, and generators are lifted level by level (Theorem 4.11), using $2^{O(\log^2(rR))}$ copies. From them Theorem 5.2 computes the unimodular summands, in particular all vectors of norm one.
2. **From reflections to decoding.** For an integral lattice $Λ$, a target $t\in Λ^♯$ and $z\in t+Λ$ with $‖z‖<1$, adjoining a vector $e_0$ orthogonal to $Λ$ with $b(e_0,e_0)=1-b(z,z)$ gives an integral lattice $Λ\oplus\mathbb{Z}(t+e_0)$ in which $z+e_0$ has norm one; step 1 finds it. Targets in $Λ\otimes\mathbb{Q}$ are first approximated by points of $\frac{1}{q}Λ^♯$ with $q=O(m^{3/2})$. This gives a decoder up to distance $1/2$ (Proposition 6.3).
3. **An analogue of Regev's quantum step.** The quantum step of Regev's reduction (cited, Appendix B) is applied with this decoder in place of an LWE oracle; it replaces a full-rank family in $Λ^♯$ of norm $\ell>12m$ by one of norm at most $\ell/\sqrt{2}$. Repeating from the dual basis gives Theorem 2.2(a), and one more quantum step gives discrete Gaussian samples.
4. **Canonical filtrations (Parts 2 and 3, the new tool).** The paper uses the canonical filtration of Stuhler and Grayson, the lattice analogue of the Harder–Narasimhan filtration. Small solutions of Module-LWE correspond to points of a $q$-ary module lattice close to a target; by a ring analogue of Kannan's embedding, if the point is closer to the target than $\frac{1}{2}$ times the minimum normalized determinant, the saturated rank-one submodule containing the difference is the first term of the canonical filtration of the embedding lattice. Part 3 uses totally positive definite integral forms on Weyl modules as certificates and, with the sampler of Part 1, computes the whole canonical filtration (Theorem A).
5. **Ideals (Part 4).** Integral forms on an ideal are built as sums of Hermitian scaled trace forms whose coefficients are discrete Gaussian samples, recursively through the ideals 𝔪c(𝔪), with LLL in the base case.

The paper gives the size of the constants: for rank $m=1024$ one decoding in Part 1 prepares about $2^{840}$ copies of the class state, and in the module case the sampler is applied to lattices of rank greater than $n^{52k^2}$.

## Relation to arithmetic tensor geometry

The word “tensor” occurs about a hundred times, always for tensor products of lattices or modules: Kronecker products of Gram matrices, Weyl modules inside tensor products of exterior powers, integral forms on tensor squares. The paper uses Arakelov degrees, slopes and the canonical filtration, and Remark 25.19 cites lower bounds for heights of semistable points; “adelic” occurs only in the title of one reference. I searched for tensor, asymptotic spectrum, price, adelic and height: the paper does not involve tensor prices, the Euclidean geometry of the asymptotic spectrum of tensors, adelic comparison or spectral heights. This book has no chapter on lattice cryptography. Another paper from the same repository is described in [From search SVP to SIS and LWE](#/read/rel-lattice-svp-sis-lwe); its Remark 10.3 uses Theorems B and D of this paper.

## Status and verification

The paper has not been peer reviewed. The theorems of Part 2 assume (Sampler), which the paper derives from Corollary 1.5 (Lemma 9.6), so in the end no unproved hypothesis is used. Limitations listed by the paper: LWE, SIS and the isomorphism problem for general lattices are not treated, and Module-LWE is treated only in its search version and not for $\sigma/q\ge n^{-1/2}$.

The repository README states that the Lean 4 formalization of the four papers was written by AI models; for this paper it has 81 main statements and 104 further statements. Algorithms are programs of a quantum word RAM defined in about 1,000 lines, and time is its number of steps, so some bounds differ from the printed ones by logarithmic factors; cited published results are formalized with their proofs, and no conjecture is assumed. Comparator checks that `Solution/` proves exactly the statements of `Challenge/` from the three standard axioms, and replays the proofs in Lean's kernel and in the independent kernel nanoda. The differences are listed in `docs/departures.md`, and the statements were compared with the text by AI readers. `lattices/` is not submitted to Palomar for now: it has no `formalization.yaml`, CI checks it only in a manual run, and its tools are pinned to Lean v4.34.1 and Mathlib d13f23b7. The README also says that the results are asymptotic and not practical for the parameter sets of ML-KEM and ML-DSA. The public material I read mentions no third-party check outside the repository.

## Source

Anthropic (Claude), *Galactic quasi-polynomial quantum algorithms for integral and module lattices*, November 2026, [https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices).
