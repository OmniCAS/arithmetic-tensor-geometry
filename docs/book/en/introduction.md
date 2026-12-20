# Introduction: what is arithmetic tensor geometry

This chapter gives no formal definitions. It tells from which problems the subject grew, what its central idea is, and why that idea leads from matrix multiplication all the way to the primes. Formal definitions begin in [Chapter 1](#/read/tensors).

## The hard part is proving impossibility

Multiplying two $2\times2$ matrices by the definition takes 8 multiplications. In 1969 Strassen gave formulas that use only 7. Applied repeatedly to matrices cut into blocks, they bring the number of multiplications for $n\times n$ matrices from $n^3$ down to $n^{\log_27}$, about $n^{2.81}$. The least exponent $\omega$ for which $n^{\omega+o(1)}$ operations suffice is the matrix multiplication exponent. The costs of solving linear systems, computing determinants and inverting matrices are governed by the same $\omega$, which makes it one of the most basic constants of numerical computation.

Almost all later progress was on one side. The upper bound went from 2.81 to 2.38 and then below 2.372, each step being a more ingenious algorithm. The lower bound stayed at $\omega\ge2$, for no better reason than that the output has $n^2$ entries. The two sides differ in nature: to show that 7 multiplications suffice one writes down the 7 products; to show that 6 do not suffice one must exclude every possible choice of 6 products, and there are infinitely many ways to write them.

The standard way to handle such a situation in mathematics is to find an invariant: a number computed for each object that does not increase under the allowed operations. If this number is larger for the target than for the raw material, the target cannot be made, and no procedure has to be examined one by one. Think of this number as a price, and the statement reads: cheap material cannot be turned into something expensive. This book is about how to put such prices on tensors, and about how unexpectedly far these prices reach.

## Putting prices on tensors

A tensor can be viewed as a multidimensional array. A tensor of order three has three indices; give each index to one person, and let each person apply a linear map only to their own index. If a tensor $T$ can be obtained from a tensor $S$ by three such local linear maps, $T$ is a restriction of $S$. Matrix multiplication is itself a tensor of order three, and "matrix multiplication can be done with $r$ multiplications" means exactly "the matrix multiplication tensor is a restriction of the diagonal tensor with $r$ terms". The cost of shared randomness among several parties and the question whether one quantum state can be converted into another are restriction problems as well.

The invariant that is needed is therefore a function from tensors to real numbers that does not increase under local linear maps and adds when independent resources are combined. Strassen's theory of the asymptotic spectrum, built in the 1980s, shows that all prices obeying these rules together characterize restriction exactly after many repetitions. In other words, once enough prices are found, a question such as the value of $\omega$ has an answer in principle. The difficulty lies in finding them: in the thirty years and more that followed, only a few families of prices were written down explicitly, and none sufficed to move the lower bound above 2.

The new idea of Euclidean tensor geometry is to let geometry supply the prices. Put each participant at a point of Euclidean space; this is a placement. A bit shared by two people costs the distance between their points; a bit shared by several people costs the mean width of their points, which in the plane is half the perimeter of the convex hull. Moving the points changes the prices, and every configuration gives an inequality, so the few families of prices become one large continuous family. The next section carries this out in the smallest example.

## An example: three people share a bit

Alice, Bob and Carol each have a switch. Use the three switch positions as indices into a table with a 1 for each allowed outcome and zeros elsewhere; this is a tensor of order three. Requiring agreement lights up only 000 and 111. With $e_0=(1,0)$ and $e_1=(0,1)$ the table is

$$D=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1.$$

The symbol $\otimes$ combines separate choices, and addition collects the two possibilities. Each person applies a linear map to their own vectors; for instance Alice sends $e_0,e_1$ to any two vectors $a_0,a_1$. Once everyone acts, the result is a sum of two simple tensors, and every such sum can be built this way. The fewest values needed for the common label is called the rank.

Now Alice and Bob share $i$, Bob and Carol share $j$, and Carol and Alice share $k$, with the three bits varying independently. Each person sees two bits, and there are eight outcomes. Writing their labels reveals the indices of matrix multiplication:

$$T=\sum_{i,j,k=0}^{1} e_{ki}\otimes e_{ij}\otimes e_{jk}.$$

Fix $k,j$. Multiplying entries of the first two arrays and summing over $i$ gives entry $(k,j)$ of their matrix product. The question becomes: how many common labels suffice to produce this array by three local transformations?

Place the three people at the vertices of a unit equilateral triangle. The Euclidean price theorem gives prices obeying all the rules: a bit shared by two people costs their distance, a bit shared by several people in the plane costs half the perimeter of their convex hull, and using $r$ possible labels instead of a bit multiplies the price by $\log_2 r$. This is a mathematical lower bound; nobody has to send half a bit in a single message.

| Array | Rule | Price |
|---|---|---|
| One common bit | Half the perimeter | 3/2 |
| An independent bit per pair | Add the side lengths | 3 |
| One common r-valued label | Half-perimeter times information | $(3/2)\log_2 r$ |

If $T$ is a restriction of an $r$-valued common label, the price cannot increase, so $(3/2)\log_2 r \ge 3$, or $r\ge4$. This rules out one, two and three terms; existence of a four-term algorithm does not follow. Replacing bits by $n$-valued labels gives $r\ge n^2$. Moving the exponent from 2 to 9/4 (a preprint theorem of Chapter 11) needs tripods and network compression beyond the plane (see Chapters 10 and 11). The number theory later in the book uses planar prices and does not require the value of the matrix multiplication exponent.

## Why it reaches number theory

Up to here prices govern algorithms. They reach the integers because the integers have long had a law of the same shape.

Start with a number. Write $12=2^2\cdot3$. Its ordinary logarithmic size is $\ln 12$. At the primes 2 and 3 record $2\ln 2$ and $\ln 3$; they add up to $\ln 12$. This is the product formula for a positive integer: the degrees to which an integer is divisible at the individual primes add up to its ordinary size. Many famous statements of number theory are strengthenings of this equality. The abc conjecture says that if $a+b=c$ with coprime terms, the three numbers cannot all be divisible by very high powers at their primes; the Beal conjecture says that three coprime powers with exponents at least 3 cannot form an additive equation. Their shape is the same: the sum of the degrees of divisibility at the primes is limited by ordinary size.

Arithmetic tensor geometry extends this law from numbers to tensors. An integral tensor has a geometric price at the real place and a local price at every prime $p$; the latter is at most the former, and their difference is the local loss at that prime. Adelic comparison adds up the losses at all places and compares the total with the ordinary size of the tensor. We first look at this for matrices.

Take the diagonal matrix $A_m=\operatorname{diag}(1,2^m)$. Over the rationals both columns are independent. For $m\ge1$ the second column vanishes modulo two, dropping the rank from two to one. That rank cannot distinguish $2$ from $256$.

At the prime two, assign the second column weight $2^{-m}$; the first keeps weight one. At distance and scale one, the geometric price minus the local price, that is the local loss at the prime two, is

$$L_2(m)=\ln 2-\ln(1+2^{-m})=\ln\frac{2}{1+2^{-m}}.$$

```figure
fig-prime-depth
```

Move from $m=1$ to $m=3$: the loss rises from $\ln(4/3)$ to $\ln(16/9)$. It approaches $\ln 2$ since the first column always survives. At every other prime both diagonal entries are units, giving zero loss. Replace the second diagonal entry by 12 and two primes contribute:

$$L_2+L_3=\ln(8/5)+\ln(3/2)=\ln(12/5)\le \ln\sqrt{145}.$$

The right side uses the square root of the sum of squared entries. The scalar equality has become a matrix inequality: the sum of the local losses at the primes is controlled by a height. See the [three-step Smith argument](#/algorithm/adelic-smith-comparison) for general matrices.

For general tensors this inequality is the simultaneous adelic comparison theorem of Chapter 14: choose local prices at every prime, and the weighted sum of expected losses is at most the height of the tensor. The proof has to control two apparently opposite errors at once. Replacing 17 by 1 makes an ordinary error of 16, invisible modulo 16; replacing 1 by $1+2^{-10}$ makes a tiny ordinary change but puts ten factors of two in the denominator. The two-error bound of Chapter 15 shows that when the relative norm error and the ratio of denominator bits to congruence bits both tend to zero, cheap approximations cannot produce expensive shared labels. Chapters 16 and 17 then read one more layer of information at every prime, the spectral height, which distinguishes multiplicities such as cubes and fourth powers.

## The four main theorems

Applying the comparison theorems above to suitable tensors, the sources obtain four conclusions in number theory. The problem behind each has a long history.

- **The period orbit theorem.** Schanuel's conjecture, from the 1960s, asserts that between $n$ complex numbers linearly independent over the rationals and their exponentials there are as few algebraic relations as possible; it contains almost all known transcendence theorems about $e$ and $\pi$, and also open questions such as whether $e+\pi$ is irrational. The theorem of the sources is more general: if the period matrix of a compatibly presented system at a number field point satisfies a polynomial relation with algebraic coefficients, the relation persists on the whole complex orbit of the arithmetic monodromy group; in particular, the entries of the period matrix have transcendence degree over $\overline{\mathbb{Q}}$ at least the dimension of this group. It yields the complex Schanuel theorem, the algebraic independence of the odd zeta values $\pi,\zeta(3),\zeta(5),\dots$ and the $p$-adic Schanuel theorem. See Chapter 18 ([The period orbit theorem and Schanuel-type results](#/read/period-orbit-theorem)).
- **The effective truncated Vojta inequality.** Vojta's conjecture of 1987 matches Diophantine approximation with value distribution theory, and the abc conjecture is its simplest case, on the projective line. The theorem of the sources: for algebraic points outside the exceptional set and of bounded degree over the base field, the log canonical height is at most the sum of a discriminant term, a truncated count (each prime counted once), an arbitrarily small positive rational multiple of the height of a big line bundle and a constant, and the exceptional set and the constant are computable. Computability is what allows the solutions of many equations to be listed in practice. See Chapter 19 ([The effective truncated Vojta inequality and abc](#/read/vojta-abc)).
- **The extended Riemann hypothesis for Dedekind zeta functions.** The conjecture Riemann made in 1859 determines the size of the error in the distribution of primes; its extension to number fields is the hypothesis of a large body of conditional theorems, for example deterministic primality testing and Artin's primitive root conjecture. The theorem of the sources: for every number field, the zeros of the Dedekind zeta function in the open strip $0<\mathrm{Re}(s)<1$ lie on the critical line $\mathrm{Re}(s)=1/2$. See Chapter 20 ([The extended Riemann hypothesis for Dedekind zeta functions](#/read/dedekind-erh)).
- **The Beal theorem.** The Beal conjecture, proposed in 1993, generalizes Fermat's Last Theorem to three exponents that may differ. The theorem of the sources: if positive integers satisfy $x^i+y^j=z^k$ with exponents $i,j,k\ge3$, then $x,y,z$ have a common prime factor. The proof first obtains a size bound from the spectral height inequality and then reduces to a finite search and known power equations. See Chapter 21 ([The Beal theorem and powerful numbers](#/read/beal-theorem)).

The four theorems share one pattern: an inequality that adds up local losses at all places rules out a hypothesis that would cause a large enough local effect at enough primes. When reading each proof, look for this step first.

## How to read these conclusions

The four theorems above and $\omega=9/4$ all come from preprints released in November and December 2026 and have not been peer reviewed. One method giving answers to so many famous problems within three weeks has no precedent in the history of mathematics, which is a reason to check step by step, neither accepting nor rejecting the whole at once. The book is written to serve such checking: every conclusion of the foundational part has a complete proof and examples that can be computed by hand; at the main theorems the text lists what each step of the proof depends on, which parts are proved in this book and which can only be cited from the sources. The scope of formalization and third-party checks is recorded in the [verification record](#/read/verification-audit) in the appendix.

The order of the book is the order of this introduction. The [preliminaries](#/read/tensors) (Chapters 1–7) supply the classical definitions and theorems; [Euclidean tensor geometry](#/read/placements-prices) (Chapters 8–12) builds placements and prices and obtains the matrix multiplication exponent; [arithmetic tensor geometry](#/read/tensor-functionals) (Chapters 13–17) builds local losses, comparison theorems and the spectral height; Chapters 18–21 are the four main theorems, followed by the frontier literature presented paper by paper, with the experiments and appendices outside the main text.
