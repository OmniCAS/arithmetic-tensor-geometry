# VP and VNP are different

This preprint asks whether Valiant's algebraic complexity classes VP and VNP coincide. It claims that over every field VNP is not contained in border VP: an explicit VNP family requires border circuits with $\exp(\Omega((\log n)^{5/4}))$ gates, and the same lower bound follows for the permanent (outside characteristic two) and for the directed Hamiltonian cycle polynomial. It is signed by OpenAI and dated 23 November 2026. The README of its directory states that the family 379 preprints released on 24 November, *Euclidean tensor geometry and its applications to complexity and combinatorics*, subsume its results.

## Problem and background

**Definition 1.1 (Valiant's classes VP and VNP).** Over a field, VP consists of polynomial families of polynomially bounded degree and number of variables computable by arithmetic circuits of polynomial size. Circuits are nonuniform, may use arbitrary field constants, have binary addition, subtraction and multiplication gates, compute formal polynomials, and are not restricted in their intermediate degrees. VNP additionally allows a sum over all 0/1 settings of polynomially many auxiliary variables.

**Definition 1.2 (border circuit).** A polynomial has a border circuit of size at most $s$ if its coefficient vector lies in the Zariski closure, over the algebraic closure, of the set of outputs of circuits of size at most $s$. The lower bound of the paper only requires approximation in the degree-$n$ component.

**Earlier results.** The paper mentions quadratic lower bounds for determinantal complexity (Mignon–Ressayre, Cai–Chen–Li, Landsberg–Manivel–Ressayre) and cubic border bounds in recent preprints; for unrestricted circuits, the method of Baur–Strassen gives bounds of order $n\log d$. Superpolynomial bounds were known in restricted models such as monotone, multilinear and constant-depth computation. The paper stresses that it gives no explicit equations or representation-theoretic obstructions in the sense of geometric complexity theory.

## Main results

Take the family

$$f_n(Z)=\sum_x c_xZ_{1,x_1}\cdots Z_{n,x_n},$$

where $x$ runs over binary strings of length $n$ and $c_x$ is the number of accepting paths of a fixed universal machine that runs the program given by a self-delimiting prefix of $x$ on input $x$, with at most $n^{1000}$ steps per path. A standard Cook–Levin tableau argument puts this family in VNP.

**Theorem 2.1 (separation, preprint Theorem 1.1).** Over every field, border circuits for $f_n$ require $\exp(\Omega((\log n)^{5/4}))$ gates. This holds even when approximation is required only in degree $n$.

**Corollary 2.2 (complete polynomials, preprint Corollary 1.2).** Measured in matrix order, the same lower bound holds for the directed Hamiltonian cycle polynomial, for the permanent outside characteristic two, and for determinantal complexity and border determinantal complexity. In particular, for all sufficiently large $m$ and $m\le N\le \exp(c(\log m)^{5/4})$ with $c>0$ sufficiently small, the $m\times m$ permanent padded to degree $N$ in characteristic zero is not in the determinant orbit closure.

## Outline of the proof

The paper takes logarithms to base 2 throughout.

1. **Pricing wires.** A bit tensor network carries arbitrary local tables at its nodes; joining ports sums over a shared bit. Nodes are placed in a metric space, a cable of width $b$ is charged its width times its length, and local operations at a single point are free.
2. **Strict shortening.** Put a bundle of width $m$ on each of the $D$ coordinate diameters of the unit ball in dimension $D\ge2$, and call the resulting tensor $C_{D,m}$. A strict shortening is an expression of $C_{D,m}$ as a sum of $A$ networks in the ball, each of cost at most $w$, with

$$w+2D\log_2 A<2Dm.$$

The introduction explains that one may send a selector ("which summand") from the centre to the terminals and sum; $2D\log_2 A$ corresponds to sending $\log_2 A$ bits to each of the $2D$ terminals at unit distance. The proof splits according to whether such a shortening exists.

3. **The branch where wire cannot be saved (Section 2.1).** Take a bounded-degree expander on $d≍\sqrt{\log n}$ vertices with $m=\lfloor c\log n\rfloor$ bits on each edge; its partition function is a projection of $f_n$. If $f_n$ has border size $s$, the coefficient tensor of the partition function lies in the closure of sums whose terms each have rank at most $2^{O(d)}\mathrm{poly}(n+s)$ across some balanced cut. Each edge is placed on a diameter; each term streams the bits of the two sides to two hubs joined by the narrow bridge given by the rank bound, and one hub is moved a short distance along the sum of the unit vectors of the terminals it serves. Expansion makes the norm of this sum at least $\sqrt{\gamma d}$, so a constant times $m$ is saved, which is a strict shortening and contradicts the hypothesis.
4. **The branch where wire can be saved: the stretch theorem (Theorem 3.1).** If a strict shortening exists in the characteristic under consideration, the border size exceeds $2^{n^\sigma}$. The proof reduces to two lemmas. The replay lemma treats the coefficients of $f_n$ as programmable processors that, within the cable budget, can replay the whole contraction with the hypothetical small circuit substituted for every processor, and so diagonalize. The boundary evaluation lemma uses residues on a curve through the boundary point and Cartier operators in positive characteristic to read the boundary value as an eigenvector equation whose matrix entries can be obtained by counting.
5. **Iterating the saving.** The paper builds windowed hosts in which each epoch merges several networks and shortens them by a fixed fraction; the final constant-factor squeeze adapts the grid method of Anthropic's work on counting 3-SAT.

The new tools are the pricing of step 2, the hub move of step 3 and the replay construction of steps 4 and 5. Expanders, projection completeness and the balanced-cut decomposition are quoted from classical work.

## Relation to arithmetic tensor geometry

This preprint is the earlier draft of family 379, which Chapters 8 to 12 of this book present. Its abstract states that the proof uses the rigidity of tensor networks priced in Euclidean space. Asymptotic spectra, spectral points, mean width, adelic comparison and spectral heights do not occur in it.

**What is the same.** Both place the indices of a tensor at points of Euclidean space, charge a $q$-dimensional wire its length times $\log_2 q$, and let local linear maps at a single site cost nothing. The argument of step 3 above (terminals at the two ends of orthogonal axes, a hub moved along the sum of the terminal vectors of a cut, the estimate $\sqrt{1+x}\le1+x/2$ for the saved length) reappears almost unchanged in Section 3 of 379-2.

**What is different.** In this draft the cost is the total length of a concrete network layout; it is not defined as a function of the tensor. The price of [Chapter 8](#/read/placements-prices) is the logarithm $c\log_2 F$ of a spectral point, monotone under restriction and additive under Kronecker products, and a spectral space requires the price of a binary wire to equal the distance. [Chapter 9](#/read/euclidean-price-theorem) proves that such prices exist on real Hilbert spaces and that sharing one bit among several sites costs the Gaussian mean width $W(S)$; the draft has only two-ended cables and charges selectors by their lengths to the terminals. 379-2 uses the Euclidean price theorem to bound sums (the price is at most the largest price of the terms plus $\delta(S)\log L$) and to get Zariski-closed sublevel sets, so the hypothesis that no strict shortening exists is not needed and the argument on grids holds outright. The other branch reappears in 379-3: there the split is whether the characteristic "admits ports" (a nonlinear Poincaré inequality), and in characteristics admitting ports the proof again uses compression of tensor networks, a program simulating its own count, and Cartier operators. The quantitative results of family 379 are in [Chapter 12](#/read/exponents-circuits): the grid state sum needs $n^{\Omega((\log n)^{1/12})}$ gates and the Hamiltonian cycle polynomial needs $\exp(c(\log N)^2/(\log\log N)^2)$ gates. The paper on the same question released by Anthropic on the same day is described in [VP ≠ VNP over every field: the metric pricing route](#/read/rel-vp-vnp-claude) and [Appendix E](#/read/claude-line).

## Status and verification

The paper has not been peer reviewed, and everything above is a claim of the preprint. The main theorem has no further hypothesis; the two branches together cover all cases. The README links a Lean proof file `ClassSeparation.lean` for the "exact VP–VNP separation" in the repository; it does not say whether it formalizes the argument of this draft or of family 379, nor whether it covers border complexity. The public material mentions no third-party check.

## Source

OpenAI, *VP and VNP are different*, 23 November 2026, [https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf).
