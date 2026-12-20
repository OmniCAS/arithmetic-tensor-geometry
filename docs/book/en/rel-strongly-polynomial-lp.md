# Strongly polynomial linear programming

This preprint asks whether linear programs can be solved in a number of steps depending only on the numbers of variables and constraints, a question raised by Megiddo and listed by Smale as his ninth problem. It claims a deterministic strongly polynomial algorithm: for linear programs with arbitrary real coefficients the number of arithmetic steps is polynomial in the numbers of variables and constraints, and on rational input every intermediate number has bit length polynomial in the input length. It is signed by OpenAI and dated 24 November 2026.

## Problem and background

**Definition 1.1 (strongly polynomial algorithm).** Given $A\in\mathbb{R}^{m\times n}$, $b\in\mathbb{R}^m$ and $c\in\mathbb{R}^n$, find $\max\{c^{\mathrm{T}}x:Ax\le b\}$. In a uniform sequential model of Blum–Shub–Smale type, the scalar operations are addition, subtraction, multiplication, division by a nonzero scalar, comparison and copying, with constants $0,1$, and control operations on indices and explicit bit strings are charged at bit cost. An algorithm is strongly polynomial if the total number of steps is polynomial in $m,n$ and, on rational input, every intermediate number has bit length polynomial in the full input length.

**Definition 1.2 (circuit and circuit imbalance).** A circuit of a matrix is a nonzero kernel vector whose support is minimal under inclusion. The circuit imbalance is the largest ratio of the absolute values of two nonzero coordinates of the same circuit.

**Earlier results.** The history section lists the following. Khachiyan's ellipsoid method and Karmarkar's projective method give algorithms polynomial in the bit length; Tardos showed that the operation count for a rational linear program can depend only on the encoding length of the constraint matrix, and Frank–Tardos rounding compresses the objective and right-hand side; Megiddo gave strongly polynomial algorithms in fixed dimension and for inequalities with at most two variables each, and Dadush, Koh, Natura, Olver and Végh treated matrices with at most two nonzeros per row or per column; Vavasis–Ye and later work give iteration bounds depending on condition measures such as circuit imbalance. A $2\times4$ example in the paper shows that in fixed dimension no diagonal scaling can make circuit imbalance small, and instances of Allamigeon et al. show that following the central path can require exponentially many segments.

## Main results

**Theorem 2.1 (strongly polynomial linear programming, preprint Theorem 1).** For arbitrary real $A,b,c$, a deterministic strongly polynomial algorithm returns one of the following certificates for $\max\{c^{\mathrm{T}}x:Ax\le b\}$:

1. finite optimum: a strictly complementary primal–dual pair $x,y$ with $s=b-Ax\ge0$, $y\ge0$, $A^{\mathrm{T}}y=c$, $s^{\mathrm{T}}y=0$, $s+y>0$;
2. unbounded objective: a feasible point $x$ and an improving ray $r$ with $Ar\le0$, $c^{\mathrm{T}}r>0$;
3. infeasibility: a vector $y\ge0$ with $A^{\mathrm{T}}y=0$, $b^{\mathrm{T}}y<0$, whose support has size at most $1+\mathrm{rank}A$.

The paper notes that the arithmetic result holds over every ordered field and that on rational input the certificates are exact rationals.

**Theorem 2.2 (monotone linear complementarity, preprint Theorem 5).** For linear complementarity problems with $M+M^{\mathrm{T}}$ positive semidefinite there is a deterministic strongly polynomial algorithm returning a solution $z\ge0$ ($Mz+q\ge0$, $z^{\mathrm{T}}(Mz+q)=0$) or an infeasibility certificate $u\ge0$ ($M^{\mathrm{T}}u\le0$, $q^{\mathrm{T}}u<0$). This gives a strongly polynomial algorithm for convex quadratic programming under linear constraints (preprint Corollary 6).

**Theorem 2.3 (contractions in max norm, preprint Theorem 8).** For a self-map of $[-1,1]^n$ with Lipschitz constant at most $1-2^{-b}$, a dyadic point within $2^{-k}$ of the fixed point can be found in bit time polynomial in $n,b,k$, counting all bits exchanged with the evaluation oracle.

**Theorem 2.4 (games on graphs, preprint Theorem 11).** For finite turn-based games of perfect information with discounted and priority mean-payoff objectives, a deterministic algorithm computes the exact value vector and optimal policies for both players. In two-player games with binary rational transition probabilities the number of steps is polynomial in the size of the game; in Markov decision processes, where only one player chooses, transition probabilities may be arbitrary reals. Deterministic games are therefore solved in strongly polynomial time.

## Outline of the proof

1. **Which side holds a witness.** Homogenizing the slack vectors gives a subspace $C$ whose orthogonal complement corresponds to Farkas certificates of infeasibility. For each coordinate, a nonnegative witness lies either in $C$ or in $C^{⊥}$ (Farkas' lemma). Once the side of every coordinate is known, coordinates can be set to zero one at a time and the witness recovered exactly by linear algebra.
2. **Changes of unit as queries.** Multiplying coordinate $i$ of $C$ by $2^{-p_i}$ and the corresponding coordinate of $C^{⊥}$ by $2^{p_i}$ preserves orthogonality. The paper calls $p_i$ the "price" of the coordinate. At a given price vector the algorithm can reliably read only the signs of the largest rescaled coordinates.
3. **Learning prices from extremal labels (preprint Theorem 2).** A deterministic search queries price vectors, receives labels, and in bit time polynomial in $N$ and $\log(R+1)$ outputs a vector meeting all demands of every consistent hypothesis. The analysis uses "experts" that bet according to the labels and update their wealth, with recursive child calls amplifying the feedback, building on the method of Soleymani–Farina and the balanced points of Chen–Li–Yannakakis.
4. **Calibration (preprint Theorem 3).** Each query is answered by a calibration procedure that returns a rational matrix approximating a row basis of the rescaled subspace; a label is then obtained for each coordinate by solving an ordinary linear program whose bit length depends only on the dimensions. The quantities needed are the logarithms of the absolute values of the nonzero minors of the basis matrix.
5. **Logarithmic compression on demand (preprint Theorem 4).** There may be exponentially many nonzero minors. The paper extends Frank–Tardos rounding to requests for one minor at a time: lattice reduction (LLL) supplies scales for a well-separated set of minor indices; a new minor that can be expressed with small integer digits gets a short substitute, and otherwise it is added to the set and the search restarts. A counting argument (sums of distinct products of minors are values of integer polynomials of bounded degree and coefficient size) shows that restarts happen only polynomially often.

The new tools are steps 3 to 5. Farkas' lemma, LLL lattice reduction and polynomial-time linear programming on rational data are quoted classical results.

## Relation to arithmetic tensor geometry

There is none. The "price" of the paper is the exponent $p_i$ of the coordinate scaling in step 2 and has nothing to do with the tensor prices of this book. The word "tensor" does not occur in the paper, and neither do asymptotic spectra of tensors, Strassen, adelic comparison or spectral heights; matrix multiplication appears only in the titles of fast linear-algebra solvers in the references. The companion paper is [Superpolynomial graph diameter of simple polytopes](#/read/rel-polytope-diameter), which shows that even a shortest edge path can have superpolynomial length.

## Status and verification

The paper has not been peer reviewed, and everything above is a claim of the preprint. The main theorem holds for arbitrary real data with no further hypothesis. The README states that, for rational data with at least one constraint and one variable, Lean proves strongly polynomial feasibility and optimization on fixed rational RAM programs, with instruction count polynomial in the dimensions and bit lengths of stored rationals polynomial in the input length; in the finite-optimum case the formalized optimization certificate gives primal and dual solutions of equal value. The README describes only linear programming on rational data and mentions no formalization of the real-coefficient case, of quadratic programming or of the game results. The public material mentions no third-party check.

## Source

OpenAI, *Strongly polynomial linear programming*, 24 November 2026, [https://github.com/openai/math/blob/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf).
