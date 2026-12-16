# From the product formula to local loss

Take the integer matrices $A=\mathrm{diag}(1,2)$ and $B=\mathrm{diag}(1,8)$. Their ranks agree over every finite field, yet the second column of the latter admits two extra divisions by 2. Can we keep that information while constraining all primes together?

## Two accounts of the same quantity

**Normalization reminder.** Take $|p|_p=p^{-1}$ over the rationals. Extend these absolute values to a number field $K$ with weights $n_v=[K_v:\mathbb Q_v]/[K:\mathbb Q]$, where $\mathbb Q_v$ denotes the corresponding completion of the base field. Use the usual modulus at complex places and count them twice in the weight. All logarithms below are natural.

The product formula for $a\in K^*$ is $\sum_v n_v\ln |a|_v=0$. For an algebraic integer every finite logarithm is nonpositive. Transfer them to the other side and read the identity as a constraint. High divisibility at many primes requires growth at some complex embeddings. Denominators introduce terms of the opposite sign. This is why one checks integrality in the hypotheses.

## Replace rank modulo p with a curve

Let the integer matrix have rank $q>0$ and positive nonzero Smith factors $d_1,\ldots,d_q$. Unimodular maps stay invertible modulo $p$, so rank modulo $p$ counts the factors prime to $p$. Replace the binary test with continuous weights. For $\lambda>0$ put

$$L_p(\lambda)=\ln q-\ln\sum_{j=1}^q p^{-\lambda v_p(d_j)}.$$

For $T_m=\mathrm{diag}(1,2^m)$ only $p=2$ contributes. We have $L_2(\lambda)=\ln 2-\ln(1+2^{-m\lambda})$. For $m>0$ the loss always approaches $\ln 2$ as $\lambda\to\infty$. Its right derivative at zero is $m\ln 2/2$. One end counts surviving dimensions and the other measures average depth. For $A,B$ already at $\lambda=1$ the losses differ, giving $\ln(4/3)$ and $\ln(16/9)$. Change the factors and scale in the [lab](#/lab?preset=adelic).

> Check: If every factor is divisible by $p$, does the curve still have a finite horizontal asymptote?

> Solution: No. Let $m=\min_j v_p(d_j)>0$ and factor $p^{-\lambda m}$ out of the sum. The residual sum tends to the number of minimizing terms, so the loss grows like $\lambda m\ln p$. The weighted rank before taking logarithms tends to zero.

## A three-step matrix proof

Apply the arithmetic-geometric mean inequality to the exponential terms, then interchange finite sums and use the product formula.

$$\sum_p L_p(\lambda)\le\frac{\lambda}{q}\sum_j\sum_p v_p(d_j)\ln p=\frac{\lambda}{q}\ln(d_1\cdots d_q).$$

Finally convert divisibility to a norm bound. The entries of $∧^q T$ are the order-$q$ minors. Unimodular operations preserve the ideal they generate. In Smith form the generator is $d_1\cdots d_q$. Pick a nonzero minor. Its absolute value is at least that integer and at most $‖T‖_F^q$ by Hadamard’s inequality. Hence

$$\sum_p L_p(\lambda)\le\lambda\ln ‖T‖_F.$$

This argument is self-contained for matrices. Compare it with [an estimate using singular values](#/algorithm/adelic-smith-comparison). The right side uses the original matrix, since unimodular operations can change its Frobenius norm.

> Check: A nonzero one-by-one matrix gives equality. Does the row matrix $(2,2)$ do so?

> Solution: Its only nonzero Smith factor is 2. The two sides are $\lambda\ln 2$ and $\lambda\ln(2\sqrt{2})$, with a gap of $\lambda\ln 2/2$. Rank one only counts the nonzero Smith factors.

## What breaks for higher-order tensors?

We can always flatten a three-way tensor along its first leg and apply the proof. This permits arbitrary changes of basis on the other two legs jointly. An invertible map on their combined space can send $e_1\otimes e_1$ to $e_1\otimes e_1+e_2\otimes e_2$. Separate maps must preserve simple tensors or send them to zero. The Smith form of a flattening has forgotten which operations had to be separate.

To retain this constraint, [planar prices](#/read/tensor-basics) place legs that can be manipulated jointly at a single site. Arithmetic adds another obstacle. A field trace may introduce terms small in real norm together with terms divisible by a high prime power. For scalars, $2^{-m}$ tends to zero in real absolute value while growing in 2-adic absolute value. The reverse happens for $2^m$. A bound for exact decompositions alone cannot discard either term. The [two-error preprint](#/papers/382-1) studies stability under specified denominator, congruence and relative norm conditions.

## Read the quantifiers before choosing a branch

[Theorem 1.3 of the simultaneous comparison preprint](#/papers/385-3) replaces $\ln q$ by a geometric functional $H$ and the logarithm of weighted rank by a local functional $P_\lambda$. Fix a probability law at each prime. A sampled place and scale-one functional determine all other scales. For nonzero integral placed tensors the preprint claims

$$\sum_p \mathbb E[H(T)-P_\lambda(T)]\le\lambda h_\infty(T).$$

Integral entries may be algebraic integers. The height averages log Frobenius norms over all complex embeddings. **Fix the measurements before varying tensors or scales.** If each test chooses its own measurements, differences have no common reference. Conversely a bound in expectation need not bound the total loss in every realization.

The [adelic comparison chapter](#/read/adelic-comparison) states the axioms and rescaling rule. For [periods](#/read/period-basics) begin with the earlier [fixed-scale comparison and filtration transport](#/papers/382-2). For [heights](#/read/height-basics) ask where the same measurements must work across scales. The later simultaneous theorem is not a prerequisite for every earlier paper.
