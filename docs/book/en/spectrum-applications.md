# Applications of the asymptotic spectrum: algorithms, quantum states and graphs

This chapter collects follow-up work that takes Euclidean prices, the matrix multiplication exponent and planar stability as input, and states what they give for graph algorithms, lower bounds for circuits and Turing machines, metric geometry, stabilizer decompositions of quantum states, the structure of spectral points, and zero-error coding. The upstream results are: Strassen duality (Theorem 3.1 of [Chapter 2](#/read/asymptotic-spectrum)), Euclidean prices (Theorem 1.1 of [Chapter 9](#/read/euclidean-price-theorem)) and two-error stability (Theorem 3.1 of [Chapter 15](#/read/two-error-bound)); the matrix multiplication exponent $\omega=9/4$ (Theorem 3.1 of [Chapter 11](#/read/omega-nine-fourths)), the rectangular exponent formula (Theorem 1.3 of [Chapter 12](#/read/exponents-circuits)) and the upper bounds (Theorems 2.1, 2.2 of Chapter 11); from [The geometry of prices](#/read/price-geometry), CAT(0) spaces, the mass lower bound and price tables (Definition 1.4, Lemma 1.14, Definition 2.1). Rank, subrank, asymptotic rank and spectral points are in [Chapter 1](#/read/tensors) and Chapter 2. In each section, “Conditions and checks” names the upstream results used and says whether the conclusion depends on 2026 preprints.

> **Notation**: logarithms are to base 2 unless stated otherwise. A “preprint theorem” is a 2026 result that has not been peer reviewed; every source in this chapter is itself a December 2026 preprint, so all its theorems carry this label. In the summary table, “unconditional” means not depending on other unrefereed upstream preprints.

## Preliminaries

This section gives the definitions and classical results used in this chapter that earlier chapters do not provide.

**Remark 1.1 (the two halves of “ω = 9/4”).** The statement $\omega=9/4$ has two parts. The upper bound $\omega\le9/4$ is in [Chapter 11](#/read/omega-nine-fourths), Theorems 2.1 and 2.2, with the rectangular formula in Theorem 1.3 of [Chapter 12](#/read/exponents-circuits); the lower bound $\omega\ge9/4$ is the theorem of [379-6](#/papers/379-6) (Theorem 3.1 of Chapter 11). The algorithms below use only the upper bound; comparisons such as “faster than matrix multiplication” or “refutes a conjecture stated in terms of $\omega$” also need the lower bound.

**Definition 1.2 (Kronecker product).** Let $K$ be a field, $A\in K^{p\times q}$ and $B\in K^{r\times s}$. The Kronecker product $A\otimes B\in K^{pr\times qs}$ is the block matrix $(a_{ij}B)$, and $A^{\otimes k}$ is the Kronecker product of $k$ copies of $A$. A square matrix with exactly one nonzero entry in each row and each column is **monomial**. Let $L$ be the $2\times2$ matrix with first row $(1,0)$ and second row $(1,1)$; the Sierpiński matrix is $Z_k=L^{\otimes k}$, and it differs from the disjointness matrix $R_k=([x\cap y=\varnothing])_{x,y\subseteq[k]}$ only by a permutation of rows.

**Definition 1.3 (binary linear circuit).** A binary linear circuit over a field $K$ is a sequence of gates, each computing $au+bv$ from two inputs or earlier gates $u,v$, with $a,b\in K$; each output takes the value of an input or a gate times a scalar, or outputs zero. The least number of gates computing a matrix $T$ is $C_K(T)$. Over $\mathbb{F}_2$ these are XOR circuits.

**Definition 1.4 (stabilizer state).** On the space $(\mathbb{C}^2)^{\otimes n}$ of $n$ qubits, the Pauli group consists of tensor products of $I,X,Y,Z$ times $\pm1,\pm i$; a unitary normalizing the Pauli group is a Clifford unitary; a state of the form $C|0⟩^{\otimes n}$ with $C$ a Clifford unitary is a **stabilizer state**. Write $|T⟩=(|0⟩+e^{i\pi/4}|1⟩)/\sqrt{2}$ and $|\mathrm{CCZ}⟩=\mathrm{CCZ}|{+}{+}{+}⟩$.

**Definition 1.5 (stabilizer rank).** The **exact stabilizer rank** $\chi(v)$ of a nonzero vector $v$ is the least $r$ such that $v$ lies in the linear span of $r$ stabilizer states, with $\chi(0)=0$. The **approximate stabilizer rank** of a unit vector $\psi$ at error $0\le\delta<1$ is $\chi_\delta(\psi)=\min\{\chi(v):‖v-\psi‖_2\le\delta\}$, where $v$ need not be a unit vector. This is the $\chi_\delta$ of Definition 5.1 in [Chapter 12](#/read/exponents-circuits).

**Lemma 1.6 (upper bound for the spectral value of stabilizer states).** Let $A,B,C$ be the vertices of an equilateral triangle of side 1, and let $\phi$ be a spectral point on these three sites under which every binary wire has value $2^{2/3}$. Let $v$ be a vector on $n_A+n_B+n_C$ qubits, with $n_A,n_B,n_C$ of them placed at $A,B,C$. Then

$$\phi(v)\le\chi(v)\,2^{(n_A+n_B+n_C)/3}.$$

*Proof.* By the Bravyi–Fattal–Gottesman normal form for tripartite stabilizer states (a classical result), local Clifford unitaries turn every stabilizer state $s$ (up to a nonzero scalar) into a tensor product of $p$ EPR pairs, $g$ GHZ states and local stabilizer states, with $2p+3g\le n_A+n_B+n_C$. Spectral points are invariant under invertible local maps and nonzero scalars, multiplicative on products, and equal to 1 on product states; a GHZ state is $1\oplus1$, with value 2. Hence $\phi(s)=2^{2p/3}2^{g}\le2^{(n_A+n_B+n_C)/3}$. An ordinary sum is a restriction of a direct sum, so spectral points are subadditive; summing over a shortest stabilizer decomposition of $v$ gives the claim. ∎

By Theorem 1.1 of [Chapter 9](#/read/euclidean-price-theorem), such a spectral point exists on the equilateral triangle: a wire has price 1 and the half-perimeter is $3/2$, so every wire satisfies $\log_2\phi=2/3$.

**Definition 1.7 (strong product, independence number and Shannon capacity).** Graphs in this chapter are finite and simple, and an edge means that two inputs can be confused. The strong product $G⊠H$ has vertex set $V(G)\times V(H)$, and two distinct vertices are adjacent when each coordinate is equal or adjacent. $\alpha(G)$ is the independence number, $G^n$ the strong power, and the Shannon capacity is $Θ(G)=\sup_n\alpha(G^n)^{1/n}=\lim_n\alpha(G^n)^{1/n}$. $G+H$ is the disjoint union. The lexicographic product $G∘H$ replaces each vertex of $G$ by a copy of $H$ and joins all pairs between the copies over adjacent vertices of $G$. The fractional clique cover number $\kappa(G)$ is the largest total of nonnegative vertex weights subject to weight at most 1 on each clique. $\vartheta(G)$ is the Lovász number.

**Definition 1.8 (asymptotic spectrum of graphs).** A spectral point of graphs is a nonnegative real function $f$ on graphs with $f(K_1)=1$, additive on disjoint unions, multiplicative on strong products, and satisfying $f(G)\le f(H)$ whenever there is a homomorphism of complements $\overline{G}\to\overline{H}$. The set of spectral points is $Δ_{\mathrm{G}}$. Every spectral point satisfies $\alpha(G)\le Θ(G)\le f(G)\le\kappa(G)\le|V(G)|$; $\vartheta$ and the fractional Haemers bounds are spectral points.

**Theorem 1.9 (Zuiddam duality for graphs).** For every graph $G$, $Θ(G)=\min_{f\in Δ_{\mathrm{G}}}f(G)$.

This is a classical result published by Zuiddam in 2019, the counterpart of Strassen duality ([Chapter 2](#/read/asymptotic-spectrum), Theorem 3.1) for the semiring of graphs. Sections 12 and 13 use only this result and no tensor prices.

## Induced four-cycle detection and per-edge triangle counting

**Problem.** Given a graph on $n$ vertices, find an induced 4-cycle (four vertices inducing a 4-cycle) or report that none exists; given a graph with $n$ vertices and $m$ edges, compute the number of triangles through each edge. For both problems the old bounds are exponents obtained by substituting $\omega$, and the results of this section bring the exponent strictly below the value given by $\omega=9/4$.

**Theorem 2.1 (induced 4-cycle detection, preprint theorem).** On a word RAM with $O(\log n)$-bit words and independent fair bits (the input may be an adjacency matrix, adjacency lists or an edge list), induced 4-cycle detection has a randomized algorithm running in time $O(n^{9/4-10^{-15}})$ on every run, and a randomized combinatorial algorithm running in time $\widetilde O(n^{5/2})$ on every run. When an induced 4-cycle exists, each algorithm returns one with probability at least $2/3$; neither ever returns an incorrect cycle.

*Sketch of proof.*
1. Construct a polynomial over a finite field with a distinct monomial for each induced 4-cycle, and write the count across a partition of the vertices.
2. Split the vertices into levels by degree and remove cliques at several scales; products between levels use the rank upper bound for rectangular matrix multiplication: for $a\ge b\ge c\ge0$ the exponent is at most $a+b$ (when $c(a+b)\le ab$) or $(ab+bc+ca)^2/(4abc)$ (otherwise). This is the formula of Theorem 1.3 in [Chapter 12](#/read/exponents-circuits): expand $((a+b)c-ab)^2=(ab+bc+ca)^2-4abc(a+b)$.
3. On the critical levels, whose level exponent is close to $1/4$, writing all active blocks costs exponent $2.25+2\beta$, above $9/4$; the paper deletes some entries of the factors and adds their contributions back separately.
4. Each evaluation of the polynomial takes $\widetilde O(n^{2.25-0.6\eta})$ time, $\eta=10^{-12}$; a binary search over $O(\log n)$ adaptive evaluations recovers one monomial, that is, one induced 4-cycle. Since $0.6\eta>10^{-15}$, the stated time follows.

**Theorem 2.2 (per-edge triangle counting, preprint theorem).** For a simple undirected graph with $n$ vertices and $m$ edges, the number of triangles containing each edge can be computed deterministically in $O(n+m^{18/13-10^{-12}})$ time.

**Corollary 2.3 (preprint theorem).** Assume $\omega=9/4$. The Strong Triangle conjecture of Abboud and Vassilevska Williams, which asserts that triangle detection on a word RAM needs $\min\{n^{\omega-o(1)},m^{2\omega/(\omega+1)-o(1)}\}$ expected time, is false.

*Proof.* For $\omega=9/4$, $2\omega/(\omega+1)=\frac{9/2}{13/4}=18/13$. Take $m=Θ(n^{13/8})$; both terms of the conjecture are $n^{9/4-o(1)}$. By Theorem 2.2, checking whether some edge has a positive count detects a triangle in $O(n^{9/4-(13/8)10^{-12}})$ time, contradicting the conjecture. ∎

*Sketch of proof of Theorem 2.2.*
1. The degree split of Alon, Yuster and Zwick uses the threshold $D=m^{5/13}$; there are then about $N=m^{8/13}$ high-degree vertices, and $A^2$ has $Θ(m^{16/13})$ entries, of which at most $m$ are needed.
2. Map the two endpoints of each query to $R$ buckets, count two-step walks between buckets by integer matrix products, and subtract the walks that land in the same pair of buckets without belonging to the query; the endpoint maps are chosen bit by bit to control the total number of unwanted walks.
3. Many independent sparse query products are needed. The paper gives a binary tensor decomposition that organizes monomials in a tree and keeps independent copies at the splits where only the inputs determine the child, so that many products are computed at once; it uses the first five completion operations of an OpenAI preprint of September 2026.
4. Dense integer products use B. Li's catalytic value method applied to polynomial multiplication, which gives the exponent $9/4$ over $\mathbb{Q}$: for every fixed $0<\eta<1/4$, the product of two $s\times s$ integer matrices can be computed in $\widetilde O(s^{9/4+\eta})$ deterministic time.

**Conditions and checks.** The running times of both algorithms use only upper bounds for matrix multiplication: Theorem 2.1 uses the rectangular bounds of Uznański and of Amanov–van den Berg–Zuiddam (both 2026 arXiv preprints), and Theorem 2.2 proves the $9/4$ upper bound over $\mathbb{Q}$ itself in Section 4 of the paper, borrowing a construction from the September OpenAI preprint. “Faster than matrix multiplication” (the exponent of Theorem 2.1 lies strictly below $\omega$), “$18/13$ is the exponent of the old method” and Corollary 2.3 all need the lower bound $\omega\ge9/4$ of [379-6](#/papers/379-6); the paper states that the comparison is with the arithmetic-circuit exponent and uses no word RAM lower bound. The Hexagon declarations of both papers say they are primarily AI-generated and checked by no human; there is no formalization.

**Source.** Tomohiro Koana, Soh Kumabe, Hexagon 2612.02802v1, 2026-12-16, [hexagonmath.org/2612.02802v1](https://hexagonmath.org/2612.02802v1).

**Source.** Tomohiro Koana, Soh Kumabe, Hexagon 2612.02880v1, 2026-12-16, [hexagonmath.org/2612.02880v1](https://hexagonmath.org/2612.02880v1).

## Linear circuits for Kronecker powers and threshold circuits for inner product

**Problem.** Superlinear circuit lower bounds for explicit linear maps and strong lower bounds against depth-two circuits with threshold or modular gates are long-standing questions of circuit complexity. The objects of this section are Kronecker powers $A^{\otimes k}$ and inner product functions.

**Theorem 3.1 (Kronecker powers, preprint theorem).** Let $K$ be a field, $q\ge2$, $N=q^k$ and $A\in K^{q\times q}$.

1. For every $\varepsilon>0$, $C_K(A^{\otimes k})\le C_{q,\varepsilon}N(1+\log N)^{1/2+\varepsilon}$, with a constant depending only on $q$ and $\varepsilon$.
2. If $A$ is invertible and not monomial, then $C_K(A^{\otimes k})\ge\kappa_qN\sqrt{\log N}$, with $\kappa_q>0$ depending only on $q$.

**Corollary 3.2 (preprint theorem).** Over $\mathbb{F}_2$, the XOR complexity of the Sierpiński matrix $Z_k$ equals $N\sqrt{\log N}$ up to a factor $(\log N)^{o(1)}$.

*Proof.* $Z_k=L^{\otimes k}$ with $L$ invertible and not monomial, and XOR complexity is $C_{\mathbb{F}_2}$. Apply both parts of Theorem 3.1 with $q=2$. ∎

**Theorem 3.3 (depth two, preprint theorem).** Let $K$ be a field and let $M\in K^{N\times N}$ be either the character table of a finite abelian group of order $N$ (with $N$ invertible in $K$ and character values in $K$) or a Kronecker product of $2\times2$ matrices with all entries nonzero and nonzero determinant. Then every decomposition $M=\sum_iU_iV_i^{\mathrm{T}}+Z$ satisfies

$$\sum_i\sqrt{\mathrm{nnz}(U_i)\,\mathrm{nnz}(V_i)}+\mathrm{nnz}(Z)\ge N^{(1+\sqrt{2})/2},$$

where $\mathrm{nnz}$ counts nonzero entries. In particular every depth-two linear circuit for $M$ has at least $N^{(1+\sqrt{2})/2}$ wires.

**Theorem 3.4 (Boolean inner product, preprint theorem).** Let $\gamma_4=(\sqrt{10}-3)/4$. Boolean inner product $⋁_{i\le k}(x_i\land y_i)$ needs $2^{\gamma_4k-O(\log k)}$ gates in $\mathrm{SUM}∘\mathrm{ETHR}$, exact $\mathrm{SUM}∘\mathrm{THR}$ and $\mathrm{SUM}∘\mathrm{ReLU}$ circuits, and, for every prime $p$, $2^{\gamma_4k/(p-1)-O(\log k)}$ gates in $\mathrm{MOD}_p∘\mathrm{THR}$ circuits, with arbitrary real weights. Hence for every fixed prime $p$, $\mathrm{AC}^0$ is not contained in $\mathrm{MOD}_p∘\mathrm{THR}[2^{o(n)}]$.

Here a $\mathrm{SUM}∘G$ circuit computes $c_0+\sum_jc_jg_j$ with real $c_j$ and gates $g_j$ of type $G$, and must agree with the function on every input; a threshold gate computes $[⟨a,x⟩+⟨b,y⟩\ge\theta]$ and an exact threshold gate computes $[⟨a,x⟩+⟨b,y⟩=\theta]$.

**Theorem 3.5 (composite moduli, preprint theorem).** Let $q\ge2$ be an integer, $m\ge2$ coprime to $q$, and $w\ge1$. Let $D=\max_i(p_i^{e_i}-1)$, where $p_i^{e_i}$ runs over the prime powers exactly dividing $m$, and let $\varepsilon=1/(2\cdot10^7(2w+1)^{8D}q)$. There is $k_1$, depending only on $q,m,w$, such that for $k\ge k_1$ the following holds: if a circuit consists of a $\mathrm{MOD}_m$ gate with integer multiplicities and accepting set $\{0\}$ or $\mathbb{Z}_m\setminus\{0\}$ applied to $s$ gates of the form $G(⟨u,x⟩+⟨v,y⟩)$ (with $u,v\in\{-w,\dots,w\}^k$ and $G:\mathbb{Z}\to\{0,1\}$ arbitrary), and it computes $\mathrm{IP}_q(x,y)=[⟨x,y⟩\equiv0\pmod{q}]$ or its negation, then $s+1\ge \exp(\varepsilon k/D)$.

*Sketch of proof.*
1. Give an $N\times N$ matrix $M$ two copies of its row label and two of its column label, $C_M=\sum_{x,y}M_{xy}e_x\otimes e_y\otimes e_x\otimes e_y$, placed at the corners of a rectangle. The planar spectral point ([379-4](#/papers/379-4) Theorem 2.1, derived from the two-dimensional case of [379-1](#/papers/379-1) Theorem 1.2 and Sections 2–5 of 379-1) gives its price.
2. The tensor of a rank-one term $U_iV_i^{\mathrm{T}}$ is a restriction of a product of a left and a right wire; since a wire costs its length times the logarithm of its dimension, on the unit square a middle gate with $o$ outputs and $ι$ inputs contributes at most $\sqrt{oι}$ to the spectral value, and spectral values are subadditive.
3. Character tables attain the maximal rectangle price (379-4 Theorem 2.2), with spectral value $N^{(1+\sqrt{2})/2}$ on the unit square; for Kronecker products, the paper degenerates two copies of a $2\times2$ factor to a weighted swap by an explicit one-parameter subgroup, and 379-4 Proposition 2.4 forces the same maximum. Steps 2 and 3 give Theorem 3.3.
4. Unbounded depth (part 2 of Theorem 3.1) follows the proof of 379-4 Theorem 1.2: a system with few states over few time steps is a low-rank matrix plus a sparse matrix (379-4 Lemma 3.3, purely algebraic), and planar prices bound the list values of its quotients (Lemma 3.2); the paper replaces Lemma 3.1, which holds only for group character tables, by a new list-test lemma, and reduces a general $A$ to the $2\times2$ case because products of $q^2-q$ monomial transforms of $A$ are dense in all matrices.
5. Theorem 3.4 follows from the depth-two bound for $R_k$ by the reduction of Alman and Li (through equality rank), with the matrices of threshold gates decomposed into disjoint rectangles with few rectangles per row.
6. Theorem 3.5 takes another route: a covering step turns a $\mathrm{MOD}_m$ circuit into polynomials over the prime factors $p_i$, a one-sided vanishing lemma shows that each cover vanishes almost everywhere, while together they must contain a level set of $\mathrm{IP}_q$ of constant density.

**Conditions and checks.** Part 2 of Theorem 3.1 and Theorems 3.3 and 3.4 depend on the planar case of 379-1 Theorem 1.2 (used as a theorem from this version on; earlier versions listed it as Hypothesis F) and on 379-4 Theorems 2.1, 2.2, Proposition 2.4 and Lemmas 3.2, 3.3; they do not depend on [379-6](#/papers/379-6). Part 1 of Theorem 3.1 uses 379-4 Theorem 5.1 and Lemma 6.1, which the paper says do not depend on 379-1. Theorem 3.5 and the polynomial bounds of Sections 5 and 8 of the paper use no 2026 preprint. The Lean 4 development of the paper (v4.35.0, 221 statements) covers Theorem 3.5 and most numbered results; results of other works enter only as named premises and no result of 379-1 is stated, so the formalization checks the step from the upstream statements to the paper's conclusions. Circuit lower bounds for shifting and multiplication additionally assume variable-count Weak ETH. The Hexagon declaration says the paper is mixed human and AI writing and all of it has been checked by a human.

**Source.** Tejasvi Singh Tomar, Hexagon 2612.00225v6, 2026-12-18, [hexagonmath.org/2612.00225v6](https://hexagonmath.org/2612.00225v6).

## Time lower bounds for 3-SAT on multitape Turing machines

**Problem.** Can binary-encoded 3-SAT be decided in linear time on a deterministic multitape Turing machine?

**Definitions needed.** For a formula with $m$ clauses let $w=\lceil\log(m+1)\rceil$; each literal consists of a sign bit and a $w$-bit variable name, and the input length is $M=3m(w+1)$. $\mathrm{cl}_m$ is the set of formulas in which all $m$ variables occur, each clause uses three distinct variables, and the clauses are distinct up to reordering. The numbers of tapes and heads and the tape alphabet are fixed; the finite control has $S=S(M)\ge1$ bits; length-dependent transition rules and advice on auxiliary tapes are allowed.

**Theorem 4.1 (deterministic time, preprint theorem).** There is an absolute constant $c>0$ such that every deterministic multitape machine deciding satisfiability on $\mathrm{cl}_m$ satisfies, for all sufficiently large $m$,

$$\min_{v=0,1}\max_{F\in\mathrm{cl}_m,\ \mathrm{SAT}(F)=v}T(F)=\Omega\left(M\left(1+\frac{\log M}{S}\right)^c\right).$$

**Theorem 4.2 (accepting paths, preprint theorem).** For the same $c$, every nondeterministic multitape machine recognizing unsatisfiability on $\mathrm{cl}_m$ has, over unsatisfiable inputs, maximum of $W(F)=\sum_{\pi}(1+|\pi|)$ (summed over all accepting paths) equal to $\Omega(M(1+\log M/S)^c)$ as well.

*Sketch of proof.*
1. Theorem 4.1 follows from Theorem 4.2: simulating the decider for at most $t_v$ steps gives a recognizer with a single accepting path.
2. A projection encodes the tagged permutation predicate of [379-1](#/papers/379-1) Definition 8.1 into formulas in $\mathrm{cl}_m$, satisfiable exactly when the predicate is false; a fixed multitape machine writes the encoding in $O(Nh)$ steps.
3. Use the spectral dichotomy of 379-1: a field “has ports” if some family of regular symmetric multigraphs of bounded degree and unbounded order satisfies a uniform Poincaré inequality in every complete CAT(0) spectral space over the field (379-1 Definition 11.1). If $\mathbb{F}_2$ has no ports, restrict the predicate to transposition, and use a spectral placement of an expander ([379-3](#/papers/379-3) Theorem 4.2) and the transposition argument of [379-5](#/papers/379-5) Section 8 to get a price lower bound.
4. If it has ports, compress networks containing tagged permutation predicates by 379-1 Theorems 12.1 and 13.1, and iterate the compression as in [379-6](#/papers/379-6) to contradict the batch lower bound of 379-3 Theorem 12.1. The word length in the intermediate networks is set by the number $S$ of control bits, which is where $\log M/S$ comes from.

**Conditions and checks.** Both cases of the dichotomy are covered, so the theorem has no extra hypothesis, but the whole argument rests on four unrefereed preprints: 379-1, 379-3, 379-5 and 379-6. The same projection also gives a circuit size lower bound $\Omega(M(\log M)^\sigma)$, a step that cites an arXiv preprint of Zhou. The Hexagon declaration says the paper is primarily AI-generated and checked by no human; there is no formalization.

**Source.** Yilin Liu, Hexagon 2612.03277v1, 2026-12-17, [hexagonmath.org/2612.03277v1](https://hexagonmath.org/2612.03277v1).

## Poincaré constants in Hadamard spaces

**Problem.** Classical expanders satisfy a uniform Poincaré inequality for points mapped into Hilbert space. Eskenazis, Mendel and Naor asked whether there are expander families for which this holds in every Hadamard space (“Hadamard expanders”).

**Definitions needed.** A Hadamard space is a complete CAT(0) space ([The geometry of prices](#/read/price-geometry), Definition 1.4). Let $G$ be a $d$-regular graph on $n$ vertices (multiple edges and loops allowed) and $A_G$ its adjacency matrix divided by $d$. The **Poincaré constant** $\gamma(G,X)$ in a metric space $X$ is the least $\gamma\ge0$ such that

$$\frac{1}{n^2}\sum_{i,j}d(x_i,x_j)^2\le\frac{\gamma}{n}\sum_{i,j}(A_G)_{ij}d(x_i,x_j)^2$$

for all families of points $(x_i)$ in $X$. For Hilbert space it equals $1/(1-\lambda_2)$, where $\lambda_2$ is the second largest eigenvalue of $A_G$.

**Theorem 5.1 (preprint theorem).** There are a separable Hadamard space $X$ and a universal constant $c>0$ such that every $d$-regular graph $G$ on $n\ge2$ vertices satisfies $\gamma(G,X)\ge c\log n/\log(2d)$. Hence Hadamard expanders do not exist.

**Theorem 5.2 (linear communication, preprint theorem).** Over the algebraic closure of $\mathbb{F}_2$, let $G$ be a connected $d$-regular graph and let each ordered pair of vertices have a message of $b$ field elements. There is a universal constant $c>0$ such that, for all sufficiently large $n$ and every $b\ge1$, edge capacities $w_e$ satisfying the relaxed constraints (Zariski closure allowed) obey $\sum_ew_e\ge c\,n^2b\sqrt{\log n}/\log(2d)$.

*Sketch of proof.*
1. Arrange the messages in an $n\times n$ array; two transpositions let each vertex apply a Fourier transform for free, so one Fourier transform of odd order acts on all coordinates of a row at once.
2. An invertible subsystem can be chosen from the relaxed linear equations; copying coordinates and shifting them at each step places the Fourier transform in the Zariski closure of “a low-rank matrix plus a matrix each of whose blocks reads few input blocks” (adapting [379-4](#/papers/379-4) Lemma 3.3).
3. Compare prices on a planar triangle using 379-4 Theorem 2.1 and equation (2.2) (based on the construction of [379-1](#/papers/379-1)): the Fourier tensor has normalized value at least 1.8, the low-rank term at most 0.01, and the block index of the remaining term is shared along a side of length about $1/\sqrt{\log n}$. The comparison gives Theorem 5.2.
4. Dualizing the relaxed problem gives a function that is additive on direct sums and nonincreasing under conversion; extending it to a rank over a ring and following Cornut's construction for nested families turns lost dimension into squared distance, realizing the required points in a Hadamard space, with $\gamma≳\sqrt{\log n}/\log(2d)$. A countable $\ell^2$ product gives a single space.
5. If some graph violated the logarithmic bound, its lazy random walk would give a graph starting the zigzag iteration of Mendel and Naor, producing arbitrarily large graphs of fixed degree with bounded Poincaré constants, a contradiction. This raises $\sqrt{\log n}$ to $\log n$.

**Conditions and checks.** The price input comes from the Euclidean prices of 379-1 (the planar case of Theorem 1.1 in [Chapter 9](#/read/euclidean-price-theorem)) through 379-4; $\omega=9/4$ is not used. The paper is a preliminary version and declares that some parts have been checked by a human; there is no formalization. The “ports” in the Turing machine lower bound of Section 4 refer to Poincaré inequalities in CAT(0) spectral spaces, while the space $X$ of this section is a general Hadamard space; neither statement implies the other directly.

**Source.** Haoyu Wang, Pei Wu, Hexagon 2612.02768v1, 2026-12-16, [hexagonmath.org/2612.02768v1](https://hexagonmath.org/2612.02768v1).

## Exponential lower bounds for stabilizer rank

**Problem.** How many stabilizer states are needed to express the $n$-th tensor power of a non-stabilizer state exactly, or to approximate it within error $\delta$? On the upper side, the exact stabilizer rank of $|T⟩^{\otimes n}$ is $O(2^{0.3963n})$; the previous approximate lower bound was $\Omega(n^2/\ln n)$.

**Theorem 6.1 (exact dichotomy, preprint theorem).** Let $\psi\in(\mathbb{C}^2)^{\otimes m}$. If $\psi$ is a multiple of a stabilizer state (zero included), then $\chi(\psi^{\otimes n})\le1$ for all $n\ge1$; otherwise there is $c_0=c_0(\psi)>0$ with $\chi(\psi^{\otimes n})\ge2^{c_0n}$ for all $n\ge1$.

*Sketch of proof.* View the amplitudes of $3b$ qubits as a table with three $b$-bit addresses, written on the three edges of a unit equilateral triangle, each vertex reading the two addresses meeting there. Stabilizer phases involve at most two bits at a time and can be removed locally at a vertex, and a dimension count bounds the price by $3b\ln2$ (the same mechanism as Lemma 1.6). Planar prices ([379-1](#/papers/379-1)) force some tables above this ceiling: the supremum of the price divided by $b\ln2$ is at least $3+(2\sqrt{3}-3)/4$. The paper proves that every non-stabilizer vector can supply such a table through stabilizer operations and density; repeating the table $n$ times multiplies the gap by $n$, which only exponentially many stabilizer terms can pay for.

**Theorem 6.2 (approximation, conditional theorem, preprint theorem).** Assume Theorem A.1 of [382-2](#/papers/382-2) and the continuity and ordinary-sum rules of its Section A9 over $K=\mathbb{Q}(e^{i\pi/4})$. Then there are constants $a,c,\gamma_0>0$ such that for $\psi_0\in\{|T⟩,|\mathrm{CCZ}⟩\}$, every $n\ge1$ and every $0<\delta<1$,

$$\chi_\delta(\psi_0^{\otimes n})\ge\gamma_0\min\{2^{cn},\delta^{-c/a}\}.$$

The constants are ineffective; the paper's choice satisfies $c/(2a)<0.0194$.

**Corollary 6.3 (conditional theorem, preprint theorem).** Under the same assumption: (i) $\chi_{2^{-an}}(\psi_0^{\otimes n})\ge\Omega(2^{cn})$; (ii) for fixed $\varepsilon\in(0,1)$, $\chi_{2^{-n^\varepsilon}}(\psi_0^{\otimes n})\ge2^{\Omega(n^\varepsilon)}$; (iii) for fixed $C>0$ and $n\ge2$, $\chi_{n^{-C}}(\psi_0^{\otimes n})\ge\Omega(n^{Cc/a})$.

*Sketch of proof.* Approximate the coefficients by numbers in $\mathbb{Q}(e^{i\pi/4})$. First sum the terms under the geometric functional, which ignores nonzero scalars, and only then pay $\lambda\ln‖v‖_2\le\lambda\ln(1+\delta)$ once for the whole sum, so the cost does not depend on how large the individual coefficients are or how much they cancel. The residual is a separate tensor whose norm contributes at most $\lambda\ln\delta$; at $\delta=2^{-an}$ this is a negative term linear in $n$, large enough to remove the residual from the comparison. An exactly preparable dyadic witness transfers the estimate to $|T⟩$ and $|\mathrm{CCZ}⟩$.

**Theorem 6.4 (approximation, conditional theorem, preprint theorem).** Assume the following planar correlation theorem: there is a nonempty family of compatible systems of spectral points $(\phi_J)_J$, indexed by finite noncollinear sets $J$ in the plane, such that the binary wire $E_{xy}$ between $x,y\in J$ satisfies $W(J)\log_2\phi_J(E_{xy})=‖x-y‖$, the systems are compatible on subsets, and for every tensor $D$ that is a product of pairwise EPR states and every tensor $U$ of the same format with normalized overlap $\gamma(U,D)=|⟨U,D⟩|/(‖U‖_F‖D‖_F)>0$, one has $\sup\phi_J(U)\ge\gamma(U,D)^2\phi_J(D)$. Then for every $n\ge1$ and every nonzero $n$-qubit vector $v$,

$$\frac{|⟨T^{\otimes n},v⟩|^2}{‖v‖_2^2}\le\chi(v)\,2^{-n/384}.$$

In particular, for every $0\le\delta<1$, $\chi_\delta(|T⟩^{\otimes n})\ge(1-\delta^2)2^{n/384}$.

*Derivation of the second statement from the first.* If $‖v-|T⟩^{\otimes n}‖_2\le\delta$, the sine of the angle between $v$ and the unit vector $|T⟩^{\otimes n}$ is at most $\delta$, so the left side is at least $1-\delta^2$, and $\chi(v)\ge(1-\delta^2)2^{n/384}$. ∎

*Sketch of proof.* Clifford averaging of Kalra and Sinha reduces to states close to $|T⟩^{\otimes8m}$; an eight-qubit Reed–Muller code turns $|T⟩^{\otimes8}$ into $|\mathrm{CCZ}⟩$ and builds multi-control swaps; reflecting the unit equilateral triangle centrally about one vertex gives a five-point configuration (the outer four points form a rectangle with sides 1 and $\sqrt{3}$, half-perimeter $1+\sqrt{3}$); contracting two copies gives the identity operator (a product of EPR states) plus swap terms of smaller spectral value. Random permutations and random Cliffords control the propagated errors; after subtracting the low-weight swap terms, the remaining operator is close to the identity in Frobenius norm, and Lemma 1.6 and the planar correlation theorem finish the proof.

**Conditions and checks.** Theorem 6.1 depends only on the planar prices of 379-1; its Lean 4 proof covers the full statement for general vectors, imports the planar spectral theorem of the `openai/math` Lean library, and its axiom checks list only the standard axioms. Theorem 6.2 and Corollary 6.3 assume 382-2 Theorem A.1 and Section A9 (the paper's “Hypothesis A”) and have only paper proofs; the paper notes that 382-2 Theorem A.1 has a Lean formalization in `openai/math` that the author did not rebuild independently. Theorem 6.4 assumes the planar correlation theorem of [382-1](#/papers/382-1) (deduced from 382-1 Theorems 1.1, 5.8 and 8.3); the authors declare that they checked all proofs; there is no formalization. The two papers use different hypotheses: the source of Theorem 6.2 regards exponential lower bounds at fixed positive error as open, while Theorem 6.4 gives an exponential lower bound at every fixed $\delta<1$ under the correlation theorem of 382-1. A third approximate lower bound (three statements at error $2^{-m}$ and at fixed error) is Theorem 5.2 in Section 5 of [Chapter 12](#/read/exponents-circuits) and is not repeated here.

**Source.** Jack Ryan, Hexagon 2612.01669v1, 2026-12-13, [hexagonmath.org/2612.01669v1](https://hexagonmath.org/2612.01669v1).

**Source.** Yinchen Liu, Huanyi Zhou, Hexagon 2612.01733v1, 2026-12-13, [hexagonmath.org/2612.01733v1](https://hexagonmath.org/2612.01733v1).

## Values of stabilizer states on the asymptotic spectrum

**Problem.** For a multipartite pure stabilizer state $T$, find the value $F(T)$ at every spectral point $F$, and test whether a common factor can be cancelled from an equivalence of tensor products.

**Definitions needed.** The register of party $j$ has a basis indexed by a finite abelian group $G_j$, $G=\prod_jG_j$, and $Ĝ$ is the character group. Pauli operators act by $X(a)|h⟩=|h+a⟩$ and $Z(\chi)|h⟩=\chi(h)|h⟩$. For a pure stabilizer state $T$, record the labels $(a,\chi)$ of the Pauli operators fixing $T$, with scalar phases erased; they form a subgroup $L_T$ of $G\oplus Ĝ$ of order $|G|$. The **label code** $C_T$ is the uniform superposition over $L_T$, party $j$ holding $(a_j,\chi_j)$. $\overline{T}$ is coefficientwise complex conjugation. $r_T(A)$ is the rank of $T$ across the cut $A\mid A^c$.

**Theorem 7.1 (pointwise identity, preprint theorem).** Let $T$ be a pure finite abelian stabilizer state on at least two parties. Every spectral point $F$ over $\mathbb{C}$ satisfies $F(T)=F(\overline{T})$ and $F(T)^2=F(C_T)$, and every cut $A$ satisfies $r_{C_T}(A)=r_T(A)^2$.

*Sketch of proof.* The paper builds a fixed local Clifford circuit turning $T^{\otimes2}\otimes\overline{T}$ into $T\otimes C_T$ (a substitution of three variables $a+c,b+c,a+b+c$ with determinant $-1$, which leaves the residual phase on the returned register), and a state-dependent circuit turning $T^{\otimes4}$ into $\overline{T}^{\otimes4}$; four is the smallest number of copies that works for all local groups. Applying a spectral point to the second identity and taking fourth roots gives $F(T)=F(\overline{T})$; applying it to the first gives $F(T)^2F(\overline{T})=F(T)F(C_T)$, and cancelling $F(T)$ gives the claim. Cut ranks work the same way.

**Theorem 7.2 (Gaussian cut formula, preprint theorem).** Assume the abelian subgroup code formula of [382-1](#/papers/382-1) Theorem A.1. Then for every ordinary compatible spectral system on the whole flat $\mathbb{R}^d$ and every placement $x$ (coincident sites allowed), every pure finite abelian stabilizer state satisfies

$$H(T;x)=\frac{1}{2}H(C_T;x)=\frac{\sqrt{2\pi}}{2}\,\mathbb{E}_g∫_{\mathbb{R}}\log_2r_T(A_{g,t})\,dt,$$

where $g$ is a standard Gaussian vector and $A_{g,t}=\{j:⟨g,x_j⟩>t\}$.

For two sites at distance $s$ and a matrix of rank $r$, the random projection separates the two sites on an interval of expected length $s\sqrt{2/\pi}$, and the right side equals $\frac{\sqrt{2\pi}}{2}\cdot s\sqrt{2/\pi}\cdot \log_2r=s\log_2r$, the wire price.

**Theorem 7.3 (odd cycles cannot cancel the catalyst, preprint theorem).** For every odd $n\ge5$, three copies of the $n$-qubit cycle graph state can be decomposed by party-local Clifford gates into three indecomposable factors, and also into two indecomposable factors. Each factor stays indecomposable under arbitrary party-local unitaries, even when arbitrary pure states are allowed as factors. This answers the qubit uniqueness question of Englbrecht, Kraft and Kraus in the negative.

**Conditions and checks.** Theorems 7.1 and 7.3, and the paper's results on exact restriction rates, do not depend on any price theory. Theorem 7.2 depends on [379-1](#/papers/379-1) Theorems 1.1, 1.2 and 5.3 and on 382-1 Theorem A.1; an appendix of the paper gives a second derivation path for the complex case. The Hexagon declaration says the paper is primarily AI-generated and checked by no human; the Python computations and partial Lean checks concern selected finite or algebraic subclaims only.

**Source.** ZiBo Diao, Hexagon 2612.01744v1, 2026-12-14, [hexagonmath.org/2612.01744v1](https://hexagonmath.org/2612.01744v1).

## Stabilizer restrictions and CAT(0) inequalities on the complete bipartite five-site network

**Problem.** On five sites $\{0,1,2,3,4\}$, how many copies of “a wire $01$ plus a triangle on $234$” can be obtained asymptotically by restriction from the six wires of the complete bipartite graph $K_{2,3}$?

**Definitions needed.** For a spectral point $F$, write $d_{ij}=\log_2F(E_{ij}(2))$, $\delta_{234}=\log_2F(\mathrm{GHZ}_{234}(2))$, $C=\sum_{i=0,1;\ j=2,3,4}d_{ij}$ and $P=d_{23}+d_{24}+d_{34}$. $K_{2,3}(q)$ places a $q$-valued wire on each of the six edges; $K_3(q)$ is the triangle on $\{2,3,4\}$, that is, the matrix multiplication tensor $M_q$. Let $X(Q)=E_{01}(Q)\otimes K_3(Q)$, $Y(q)=K_{2,3}(q)$, and

$$R^*_k=\sup\left\{\frac{\log Q}{\log q}:X(Q)≲Y(q)\right\}.$$

Here $≲$ is asymptotic restriction. By Strassen duality, $R^*_k=\inf_FC/(d_{01}+P)$. A subset of $\mathbb{Z}_d^2$ is 3-AP-free if it contains no nontrivial three-term arithmetic progression.

**Theorem 8.1 (stabilizer restriction, preprint theorem).** Let $d$ be odd, let the field $k$ contain a primitive $d$-th root of unity, and let $G\subset\mathbb{Z}_d^2$ be nonempty and 3-AP-free. Then $E_{01}(d)\otimes\mathrm{GHZ}_{234}(|G|)$ is a restriction of $K_{2,3}(d)$.

**Theorem 8.2 (spectral inequalities over every field, preprint theorem).** For every field $k$ and every spectral point on the five sites, $d_{01}+2\delta_{234}\le C$ and $d_{01}+\frac{2}{\omega_k}P\le C$.

**Theorem 8.3 (five-point CAT(0) elliptic frontier, preprint theorem).** For every $\alpha\in[0,1]$ let $\beta=\sqrt{1-\alpha^2/9}$. Any five points $A,B,p_1,p_2,p_3$ in any CAT(0) space satisfy

$$\sum_{j=1}^{3}\left(d(A,p_j)+d(B,p_j)\right)\ge\alpha\,d(A,B)+\beta\sum_{1\le j<l\le3}d(p_j,p_l).$$

For every $\alpha\in(0,1]$, equality holds on an explicit configuration in the three-sheet open book $B_3=\mathbb{R}\times T_3$ (an $\ell_2$ product, $T_3$ a tripod).

**Theorem 8.4 (rate lower bounds, preprint theorem).** Over every field: (a) $R^*_k\ge\omega_k/(2(\omega_k-1))>3/4$, and with the upper bound $\omega_k\le9/4$, $R^*_k\ge9/10$; (b) assuming [379-1](#/papers/379-1) Theorem 4.3 (complete geodesic spectral spaces embed in CAT(0) spectral spaces), $R^*_k\ge3/\sqrt{10}$. On the other hand $R^*_k\le1$, and standard-basis monomial schemes (cancellations allowed, subexponentially many terms) have rate at most $6/7$.

*Proof.* Second inequality of Theorem 8.2: $K_3(q)$ is the matrix multiplication tensor, a restriction of $\mathrm{GHZ}(q^{\omega_k+o(1)})$, so $P\le\omega_k\delta_{234}$; substitute into the first inequality. (a) Two copies of $K_3$ are obtained from two copies of $K_{2,3}$ by forwarding once through each of the sites $0$ and $1$, so $P\le C$. Hence

$$d_{01}+P=\left(d_{01}+\frac{2}{\omega_k}P\right)+\left(1-\frac{2}{\omega_k}\right)P\le\left(2-\frac{2}{\omega_k}\right)C,$$

that is, $C/(d_{01}+P)\ge\omega_k/(2(\omega_k-1))$. This function decreases in $\omega_k$ and equals $9/10$ at $\omega_k=9/4$. (b) By 379-1 Theorem 4.3, the wire metric of any spectral point is realized isometrically in some CAT(0) space; taking $\alpha=\beta=3/\sqrt{10}$ in Theorem 8.3 (then $\alpha^2+9\beta^2=9$) gives $C\ge\frac{3}{\sqrt{10}}(d_{01}+P)$. ∎

*Sketch of proof of Theorem 8.1.* The explicit restriction uses a $[[3,1,2]]_d$ stabilizer code and Weyl operator maps indexed by $G$; the first inequality of Theorem 8.2 then follows over every field by Behrend sets ($|G|=d^{2-o(1)}$) and descent from finite extensions.

**Conditions and checks.** Theorems 8.1, 8.2 and 8.3 do not depend on 2026 preprints; Theorem 8.4(a) uses only the upper bound on $\omega$ (the September OpenAI preprint, Pass, Amanov–van den Berg–Zuiddam, Doğan et al., all 2026 preprints) and not [379-6](#/papers/379-6); (b) depends on 379-1 Theorem 4.3. The paper also proves a quantitative bound for quantum operations: when a separable operation turns $K_{2,3}(D)$ into $E_{01}(Q)\otimes K_3(Q)$, the success probability and squared fidelity satisfy $p_{\mathrm{succ}}f^2\le D^6/Q^8$, so the deterministic LOCC rate is exactly $3/4$. Lean 4 (v4.36.0) checks the algebraic, combinatorial and metric layers and an $\mathbb{F}_7$ instance of Theorem 8.1; the revision note of version 2 says a new file fully formalizes Theorem 8.3, but the Hexagon provenance declaration still says Theorem 8.3 has not been machine-checked, so the two statements disagree.

**Source.** Whetstone Math, Hexagon 2612.02354v2, 2026-12-18, [hexagonmath.org/2612.02354v2](https://hexagonmath.org/2612.02354v2).

## Ratios of many-armed tripods and the conformal Fisher ladder

**Problem.** The ratio $6/(8/3)=9/4$ on the unit-arm tripod ([Chapter 10](#/read/spectral-flatness), Example 3.5): what does it become with $d$ arms?

**Theorem 9.1 (preprint theorem).** For an integer $d\ge2$ and $a\in\mathbb{R}_{>0}^d$, let $W(a)=\sum_{i<j}(a_i+a_j)$ and $D_*(a)=\sum_ia_i-(\sum_ia_i^{-1})^{-1}$. Then $W(a)=(d-1)\sum_ia_i$, $D_*(a)>0$, and

$$\frac{W(a)}{D_*(a)}\le\frac{d^2}{d+1},$$

with equality if and only if $a_1=\cdots=a_d$.

*Proof.* Each index lies in $d-1$ unordered pairs, giving the first identity. From
$(\sum_ia_i)(\sum_ia_i^{-1})-d^2=\sum_{i<j}(a_i-a_j)^2/(a_ia_j)\ge0$
we get $(\sum_ia_i^{-1})^{-1}\le d^{-2}\sum_ia_i$, with equality exactly when all $a_i$ are equal. Hence $D_*(a)\ge(1-d^{-2})\sum_ia_i>0$, and dividing gives $W/D_*\le(d-1)d^2/(d^2-1)=d^2/(d+1)$. ∎

**Remark 9.2 (relation to the mass lower bound).** For $d=3$, $D_*$ is the mass lower bound of the tripod metric ([The geometry of prices](#/read/price-geometry), Lemma 1.14), and the ratio $9/4$ is the value given by the tripod principle. For $d\ge4$, $D_*$ is no longer the mass lower bound. Following the computation of Lemma 1.14, on the $d$-armed star metric $d_{ij}=a_i+a_j$ the function $Q_d(p)=4\sum_ia_ip_i(1-p_i)$ is still concave, and the Lagrange condition gives $p_i=\frac{1}{2}(1-\mu/a_i)$ with $\mu=(d-2)/\sum_ia_i^{-1}$; when all these $p_i$ are positive, the maximum is $\sum_ia_i-(d-2)^2(\sum_ia_i^{-1})^{-1}$. With equal arms $p_i=1/d$, the maximum is $4(d-1)/d$, and the ratio is $W/C_d=d^2/4$. It agrees with $d^2/(d+1)$ only at $d=3$. This computation is an addition of this chapter and is not in the paper; the paper lists as open whether $D_*$ is the sharing rate of some tensor for $d\ge4$.

**Conditions and checks.** Theorem 9.1 is an elementary inequality and unconditional; its link to $\omega$ exists only at $d=3$, through the tripod principle of [379-6](#/papers/379-6). The rest of the paper (Fisher metrics of spherical Cauchy families, bathtub inequalities for spectral cutoffs on spheres) does not concern tensors and is not treated here. Verification scripts are archived on Zenodo; there is no formalization.

**Source.** Jay Thrussell, Hexagon 2612.01112v1, 2026-12-10, [hexagonmath.org/2612.01112v1](https://hexagonmath.org/2612.01112v1).

## The price of a hidden permutation

**Problem.** A word, a permutation and the permuted word are placed on several sites. What is the value of this tensor at spectral points?

**Definitions needed.** Let $q\ge2$ and $n\ge1$; the symmetric group acts on $[q]^n$ by $(\pi Y)_{\pi(i)}=Y_i$. On a finite set of sites $P$, each site holds some of $Y$, $\pi$, $\pi Y$; the sets of sites holding them are $A$, $C$, $B$, and $C$ is the **controller**; $T_n$ is the sum over all $(\pi,Y)$ of the corresponding products of basis vectors. For a spectral point $F$, a $D$-dimensional label copied on a set $X$ has value $D^{W(X)}$, and $W(X)$ is the width; for two sites it is written $d(i,j)$.

**Theorem 10.1 (one-point controller, preprint theorem).** Let $C=\{s\}$, where $s$ holds only the permutation. Then over every field and for every spectral point $F$ on $P$,

$$\left(W(A\cup s)+W(B\cup s)\right)\log d_n\le \log F(T_n)\le\left(W(A\cup s)+W(B\cup s)\right)n\log q,$$

where $d_n\ge q^n/(n+1)^{(q-1)(q+2)/2}$ is the largest number of standard Young tableaux of a shape with $n$ boxes and at most $q$ rows. In particular, with data at one site $K$, output at one site $V$ and fixed $q$, $\log F(T_n)=(d(s,K)+d(s,V))n\log q-O(\log n)$.

**Theorem 10.2 (tree prices, preprint theorem).** Over $\mathbb{C}$, let $F$ be the upper quantum functional of a non-crossing family of cuts and $\Gamma$ the tree realizing it. Then

$$\left|\log F(T_n)-W(C)\log n!-t_wn\log q\right|\le(q^2-1)\log(n+1),$$

where $W(C)$ is the length of the subtree spanned by $C$ and $t_w$ is the length spanned by the data sites and the output sites after gluing two copies of $\Gamma$ along the hull of the controller; for one data site $K$ and one output site $V$, $t_w=\min_{h}(d(K,h)+d(h,V))$, with $h$ ranging over the hull of the controller.

**Theorem 10.3 (planar principle, conditional theorem, preprint theorem).** Assume the statements (O1)–(O5) of the reflection section of [384-1](#/papers/384-1) for every geometric tensor functional $J$ over $\mathbb{F}_q$. Let the controller $S$ be a finite planar set of positive diameter with convex hull $H$, let $K,V$ be any two points of the plane, let $E$ be a $D$-dimensional wire from $K$ to $V$, and let $t(E)$ be the limiting price per lane after subtracting the controller price $W(S)\log n!$. Then

$$t(E)=\min_{h\in H}\left(‖K-h‖+‖h-V‖\right)\log D.$$

*Sketch of proof.* Theorem 10.1 comes from two explicit restrictions with integer coefficients: $T_n$ contains two shared labels, and $T_n$ is contained in two shared labels; the construction uses standard polytabloids. Theorem 10.3: copying the permutation to further points cannot increase the normalized price, so the price for $S$ is at least that for any larger controller; at the optimal point $h$ of $H$, take the tangent to the ellipse through $h$ with foci $K,V$ and enlarge the controller along it; $H$ lies on one side of the tangent, and by the reflection property of the ellipse the mirror image of $V$ in the tangent is at distance $‖K-h‖+‖h-V‖$ from $K$; then apply the reflection formula of 384-1 for a controller on and below a line.

**Conditions and checks.** Theorem 10.1 is unconditional and uses only the axioms of spectral points and integral constructions from the representations of the symmetric group. Theorem 10.2 uses the result of Vrana and Zuiddam that upper quantum functionals are spectral points (a 2026 arXiv preprint). Theorem 10.3 assumes the statements of the reflection section of 384-1; Lean 4 verifies only the deduction of Theorem 10.3 from those statements, in a file kept in the author's repository rather than in the submission; no human expert has reviewed the paper. The same three distances can be realized in a tripod and in the plane, and the two realizations give the hidden permutation different values.

**Source.** Giulio Chessa, Hexagon 2612.02196v3, 2026-12-15, [hexagonmath.org/2612.02196v3](https://hexagonmath.org/2612.02196v3).

## The big Witt ring and a three-party asymptotic subrank formula

**Problem.** The characteristic polynomial of matrices turns Kronecker products into the multiplication of the big Witt ring. How much of this correspondence survives for tensors whose legs carry independent linear maps?

**Definitions needed.** For a sequence of spectral points $(F_n)_{n\ge1}$ and a tensor $T$, let $P_T(z)=\exp(-\sum_{n\ge1}F_n(T)z^n/n)$, the real big Witt vector whose $n$-th ghost component is $F_n(T)$. Direct sums become ordinary products and tensor products become the multiplication of the big Witt ring. For a polynomial $P(t)=\prod_j(1-X^{a_j}Y^{b_j}Z^{c_j}t)^{r_j}$ (integers $a_j,b_j,c_j\ge0$, $r_j\ge1$), let $g_1(P)=\sum_jr_jX^{a_j}Y^{b_j}Z^{c_j}$; replacing $X,Y,Z$ by three $q$-valued wires $E_{12}(q),E_{23}(q),E_{31}(q)$, sums by direct sums and products by tensor products gives a tensor $T_q(P)$.

**Theorem 11.1 (rigidity of the wire functions, preprint theorem).** Suppose every binary wire series $P(E_{ab}(2))$ has integer coefficients, or that for every pair $a,b$ both $P(E_{ab}(2))$ and $P(E_{ab}(3))$ are rational functions. Then there is a single cut $C$ such that $P(T)(z)=(1-z)^{r_C(T)}$ for every tensor $T$. Conversely, each fixed cut satisfies both conditions.

**Theorem 11.2 (three-party subrank formula, preprint theorem).** Over every field,

$$\widetilde Q(T_q(P))=\min_{1\le x,y,z\le q,\ xyz=q^2}g_1(P)(x,y,z).$$

**Example 11.3.** Take $P=(1-Xt)(1-Yt)(1-Zt)$ and $q=8$, the direct sum of three 8-dimensional wires. Then $g_1=x+y+z$, whose minimum on $xyz=64$ is $3\cdot64^{1/3}=12$ by the arithmetic–geometric mean inequality, attained at $x=y=z=4$; so $\widetilde Q=12$, while all three flattening ranks are $1+8+8=17$.

*Sketch of proof.* Theorem 11.1: with integer coefficients, the congruence $g_{pn}\equiv g_n\pmod p$ gives $g_n=g_1$ on every binary wire; the rational case is similar. In both cases binary distances take only the values 0 and 1. There are at least two zero-distance classes, otherwise the wires of a spanning tree would give a shared bit, contradicting the values; there cannot be three classes, otherwise three independent wires would form the $2\times2$ matrix multiplication tensor of value 8, contradicting Strassen's seven multiplications. With two classes, moving legs to representatives (the leg-moving inequality) turns the tensor into a matrix whose value is its rank. Theorem 11.2: at a spectral point let $d_{ij}=\log_qF(E_{ij}(q))\in[0,1]$. Three $N$-dimensional wires restrict to a diagonal of dimension $N^{2-o(1)}$, so $d_{12}+d_{23}+d_{31}\ge2$, and $F(T_q(P))$ is at least the minimum on the right. Conversely, $d_1,d_2,d_3\in[0,1]$ with sum 2 are the side lengths of a triangle of perimeter 2, whose mean width is 1; by Euclidean prices ([379-1](#/papers/379-1) Theorems 1.1 and 5.3) there is a spectral point with these wire values. Finally Strassen duality (proved directly in the paper from 379-1 Lemma 2.2) shows that the asymptotic subrank equals the minimum over spectral points.

**Conditions and checks.** Theorem 11.1 uses only the axioms of spectral points, Strassen's seven multiplications and the leg-moving inequality for a single wire, and is unconditional. In Theorem 11.2 the lower-bound half is classical, while attaining the minimum depends on the Euclidean prices of 379-1. The adelic part of the paper (recovering singular parameters from local gaps and a projective height from consecutive ghosts) depends on [382-2](#/papers/382-2) Theorem A.1 and is not treated here. The Hexagon declaration says the paper is primarily AI-generated and partly checked by a human; there is no formalization.

**Source.** Antoine-Auguste Le Blanc, Hexagon 2612.01557v1, 2026-12-13, [hexagonmath.org/2612.01557v1](https://hexagonmath.org/2612.01557v1).

## Universal inequalities for zero-error codes, Shannon capacity and field bounds

**Problem.** For strong products of finitely many graphs, which affine inequalities among the logarithms of independence numbers, Shannon capacities and fractional Haemers bounds hold for all graphs?

**Definitions needed.** For graphs $X_1,\dots,X_s$ and $n\in\mathbb{N}^s$, $X(n)$ is the strong product using $X_i$ exactly $n_i$ times ($n$ is called a schedule). A $d$-representation of $G$ over a field $F$ is a block matrix with rows and columns indexed by $V(G)\times\{1,\dots,d\}$, diagonal blocks $I_d$, and zero blocks for distinguishable pairs of vertices; $H_f(G;F)=\inf\mathrm{rank}(M)/d$ and $H_{\inf}(G)=\inf_FH_f(G;F)$. Take a finite downward closed set $E\subseteq\mathbb{N}^s$ containing all unit vectors, a finite set of primes $P_0$ with fields $F_p$ of characteristic $p$, and $B_⋆=\vartheta$ or $H_f$ over some field of characteristic zero. The table is $f(n)=\log\alpha(X(n))$, $g(n)=\log Θ(X(n))$, $u(n)=\log H_{\inf}(X(n))$, $h_{ji}=\log B_j(X_i)$. A function $z$ satisfies the **fractional packing rule** if $z(n)\ge\sum_v\lambda_vz(v)$ for every $n\in E$ and every $\lambda\ge0$ with $\sum_v\lambda_vv\le n$.

**Theorem 12.1 (joint table, preprint theorem).** The closure of all tables divided by a common positive number is the rational polyhedral cone given by: (i) $f(0)=g(0)=u(0)=0$ and, for $n\in E$ and every index $j$, $0\le f(n)\le g(n)\le u(n)\le h_j\cdot n$ (omit $u$ in the version $B_⋆=\vartheta$); (ii) $f(v+w)\ge f(v)+f(w)$ whenever $v,w,v+w\in E$; (iii) $g$ and $u$ satisfy the fractional packing rule. Connected graphs of diameter 2 alone give the same closure.

**Theorem 12.2 (a graph on which every field fails, preprint theorem).** There is an absolute constant $C$ such that for every sufficiently large $N$, writing $x=\log N$, there is a connected graph $G$ of diameter 2 on $N$ vertices with $\log\alpha(G)=\log Θ(G)\le Cx^{3/4}(\log x)^{1/4}$ and $\log\min\{\vartheta(G),H_{\inf}(G)\}\ge x-Cx^{3/4}(\log x)^{1/4}$.

**Theorem 12.3 (intersection patterns in the spectrum, preprint theorem).** Let $\Sigma$ be a finite abstract simplicial complex on vertices $1,\dots,s$ and $A>1$. There are connected graphs $Y_1,\dots,Y_s$ of diameter 2 and $b>1$ such that the open sets $U_i=\{f\in Δ_{\mathrm{G}}:f(Y_i)<b\}$ satisfy: for nonempty $S$, $∩_{i\in S}U_i$ is nonempty if and only if $S\in\Sigma$; moreover $\vartheta(Y_i)$ and $H_{\inf}(Y_i)$ are both at least $Ab$.

*Sketch of proof.* Necessity: concatenating optimal codes gives superadditivity of $f$; long codes give the fractional packing rule for $g$; an infimum of multiplicative parameters is a concave function of the schedule, homogeneous of degree one, which gives the conditions on $u$. Sufficiency is a construction: assign a prime to each choice of a scarce position in each list, so that in that characteristic the rank of a whole list concentrates, on the logarithmic scale, at the chosen position; then add parts forcing lower bounds for each field, and give each choice many primes. The estimate for $\vartheta$ adapts Mergen's Hamming distance matrix method. Theorem 12.3 follows from Theorem 12.1 and Zuiddam duality for graphs (Theorem 1.9).

**Conditions and checks.** This section depends on no tensor prices and on no 2026 upstream preprint; on the spectral side it uses only the classical Zuiddam duality for graphs. Its link to the other sections of this chapter is the same duality structure: capacity is the minimum over spectral points. The Hexagon declaration says the paper is primarily AI-generated and checked by no human; there is no formalization.

**Source.** David Ganz, Hexagon 2612.03090v1, 2026-12-17, [hexagonmath.org/2612.03090v1](https://hexagonmath.org/2612.03090v1).

## Independent blow-ups and spectral points on lexicographic products

**Problem.** Does every spectral point $f$ of graphs satisfy $f(G∘H)=f(G)f(H)$? (A question of Roberson, recorded by Fritz as Problem 6.10.)

**Definitions needed.** The independent blow-up is $B_m(G)=G∘I_m$, where $I_m$ is the edgeless graph on $m$ vertices. Since every edge of $G⊠H$ is an edge of $G∘H$, always $f(G∘H)\le f(G)f(H)$. A spectral point $f$ is **minimal** if the only spectral point $g$ with $g\le f$ (pointwise) is $f$ itself.

**Theorem 13.1 (preprint theorem).** For nonempty finite graphs $F,G$,

$$\lim_{m\to\infty}\max_{f}\frac{mf(F)}{f(B_m(G))}=\sup_{f,\ H\ne\varnothing}\frac{f(F)f(H)}{f(G∘H)}=\frac{\kappa(F)}{Θ(G)}.$$

**Corollary 13.2 (preprint theorem).** For a nonempty graph $G$, the identity $f(G∘H)=f(G)f(H)$ holds for every spectral point $f$ and every graph $H$ if and only if $Θ(G)=\kappa(G)$. For $G=C_5$, the supremum in Theorem 13.1 with $F=G$ is $\sqrt{5}/2$.

*Proof.* The first sentence is Theorem 13.1 with $F=G$. For $C_5$, $\kappa(C_5)=5/2$ (weight $1/2$ on each vertex; the cliques are edges), and Lovász proved $Θ(C_5)=\sqrt{5}$, so the ratio is $\frac{5/2}{\sqrt{5}}=\frac{\sqrt{5}}{2}$. ∎

**Corollary 13.3 (preprint theorem).** The spectral points obtained by Fritz's fractional construction from linear-like semiring families are not dense in the asymptotic spectrum of graphs for pointwise convergence.

**Theorem 13.4 (preprint theorem).** For every spectral point $f$ there is a spectral point $g$ with $g(X⊠Y)\le f(X∘Y)$ for all graphs $X,Y$. Every minimal spectral point is multiplicative on lexicographic products.

**Theorem 13.5 (preprint theorem).** Let $E(X,Y)$ be the asymptotic number of extra noiseless bits per letter needed to preserve all zero-error distinctions of $X$ using one copy of $Y$ per input letter. For every nonempty graph $G$, $\lim_{m\to\infty}E(mG,B_m(G))=\log_2(\kappa(G)/Θ(G))$; the reverse simulation needs no extra bits at any block length.

*Sketch of proof.* In each coordinate of $B_m(G)^n$, choose one uniform tag for each vertex of $G$, all choices independent; the surviving words induce a copy of $G^n$. Follow the mass of a fractional packing through a map preserving distinctions: each target word receives at most one unit of mass. Summing $p$-th powers ($p>1$) of the conditional probabilities, each changed coordinate contributes $m^{1-p}$, and Hölder's inequality brings the estimate back to the first power; this bounds the expected weight of confusable pairs and gives a lower bound on $\alpha(G^n)$; too few target copies would force $\alpha(G^n)>Θ(G)^n$, a contradiction. Finally, spectral duality for graphs (proved in the form needed in an appendix of the paper) turns this obstruction to maps into a spectral point with a large ratio.

**Conditions and checks.** This section depends on no tensor prices and on no 2026 upstream preprint. The Hexagon declaration says all parts have been checked by a human, and the metadata says the proof was formalized in Lean, but the paper does not describe the scope of the formalization.

**Source.** Obinna Okechukwu, Hexagon 2612.03806v1, 2026-12-18, [hexagonmath.org/2612.03806v1](https://hexagonmath.org/2612.03806v1).

## Summary

The results of this chapter fall into four groups by upstream input: algorithms that use only upper bounds for matrix multiplication; circuit, Turing machine, metric and stabilizer lower bounds that use the planar prices of 379-1 and their follow-ups; conditional theorems that assume statements of 382-1, 382-2 or 384-1; and structural results that depend on no upstream preprint. The lower bound $\omega\ge9/4$ of 379-6 is used only by the comparative statements of Section 2 and the compression argument of Section 4.

| Result | Upstream results | Type of condition |
| --- | --- | --- |
| Theorem 2.1 | Rectangular matrix multiplication upper bounds; “faster than ω” uses 379-6 | Rests on preprint theorems |
| Theorem 2.2, Corollary 2.3 | Self-proved 9/4 upper bound and the September OpenAI construction; Corollary 2.3 uses 379-6 | Rests on preprint theorems |
| Theorem 3.1(2), Theorems 3.3, 3.4 | Planar case of 379-1 Theorem 1.2, 379-4 | Rests on preprint theorems |
| Theorem 3.1(1) | 379-4 Theorem 5.1, Lemma 6.1 | Rests on preprint theorems |
| Theorem 3.5 | None | Unconditional |
| Theorems 4.1, 4.2 | 379-1, 379-3, 379-5, 379-6 | Rests on preprint theorems |
| Theorems 5.1, 5.2 | 379-1 through 379-4 | Rests on preprint theorems |
| Theorem 6.1 | Planar prices of 379-1 | Rests on preprint theorems |
| Theorem 6.2, Corollary 6.3 | 382-2 Theorem A.1 and Section A9 | Extra hypothesis |
| Theorem 6.4 | Planar correlation theorem of 382-1 | Extra hypothesis |
| Theorems 7.1, 7.3 | None | Unconditional |
| Theorem 7.2 | 379-1, 382-1 Theorem A.1 | Rests on preprint theorems |
| Theorems 8.1, 8.2, 8.3 | None | Unconditional |
| Theorem 8.4(a) | Upper bound 9/4 on ω | Rests on preprint theorems |
| Theorem 8.4(b) | 379-1 Theorem 4.3 | Rests on preprint theorems |
| Theorem 9.1 | None | Unconditional |
| Theorem 10.1 | None | Unconditional |
| Theorem 10.2 | Upper quantum functionals of Vrana–Zuiddam | Rests on preprint theorems |
| Theorem 10.3 | 384-1 reflection section (O1)–(O5) | Extra hypothesis |
| Theorem 11.1 | None | Unconditional |
| Theorem 11.2 | 379-1 Theorems 1.1, 5.3 | Rests on preprint theorems |
| Theorems 12.1, 12.2, 12.3 | Zuiddam duality for graphs | Unconditional |
| Theorems 13.1–13.5 | Zuiddam duality for graphs | Unconditional |
