# The simultaneous adelic comparison theorem

This chapter states, and partly proves, the simultaneous adelic comparison theorem: there are a geometric tensor functional and, at each prime, a probability law of local tensor functionals such that, for every placed tensor with algebraic integer entries and at every scale, the sum of the expected local losses is controlled by the archimedean size. Section 1 rewrites the matrix inequality of Section 5 of [Valuations and adeles](#/read/valuations) in terms of local losses, as a special case of the general theorem; Section 2 explains why tensors of higher order need a new argument; Section 3 states the general theorem with a sketch of proof; Section 4 derives a corollary and states two downstream applications. The chapter uses all definitions of [Tensor functionals and local loss](#/read/tensor-functionals) (soft sum, tensor functionals, geometric and local tensor functionals, change of scale, archimedean size $h_\infty$, local loss), the product formula, the Smith normal form, the local loss $L_p(\lambda)$ of an integer matrix (Definition 5.3) and the matrix inequality (Propositions 5.5 and 5.6) from [Valuations and adeles](#/read/valuations), and restrictions from [Tensors: rank, restriction, direct sum and Kronecker product](#/read/tensors). Natural logarithms are used throughout.

## The matrix case

This section recalls that the sum of the local losses of an integer matrix is controlled by its Frobenius norm. This is the content of Propositions 5.5 and 5.6 of [Valuations and adeles](#/read/valuations); here it is only restated and rewritten in terms of $|d_j|_p$. Let $T$ be an integer matrix of rank $q>0$ with nonzero Smith factors $d_1,\dots,d_q>0$, and let $L_p(\lambda)$ be the local loss of Definition 5.3 of that chapter; by Remark 4.3 of [Tensor functionals and local loss](#/read/tensor-functionals) it is also the local loss of $T$ as a placed tensor. Let $‖T‖_F$ be the square root of the sum of the squares of the entries.

**Lemma 1.1.** For every $\lambda>0$,

$$\sum_p L_p(\lambda)\le \frac{\lambda}{q}\sum_j\sum_p v_p(d_j)\ln p=\frac{\lambda}{q}\ln(d_1\cdots d_q).$$

This is Proposition 5.5 of [Valuations and adeles](#/read/valuations); its proof uses the inequality of arithmetic and geometric means and the product formula.

**Lemma 1.2.** $d_1\cdots d_q\le‖T‖_F^q$.

This is the first assertion of Proposition 5.6 of [Valuations and adeles](#/read/valuations); its proof uses Corollary 4.4 ($d_1\cdots d_q$ is the $q$-th determinantal divisor) and Theorem 4.6 (Hadamard's inequality) of that chapter.

**Proposition 1.3 (comparison inequality for matrices).** For every $\lambda>0$,

$$\sum_{p} \ln \frac{q}{\sum_{j=1}^{q} |d_j|_p^{\lambda}} \le \lambda \ln ‖T‖_F$$

*Proof.* The term at $p$ on the left is $L_p(\lambda)$, since $|d_j|_p^{\lambda}=p^{-\lambda v_p(d_j)}$. By Lemmas 1.1 and 1.2 (that is, Proposition 5.6 of [Valuations and adeles](#/read/valuations)), $\sum_p L_p(\lambda)\le(\lambda/q)\ln(d_1\cdots d_q)\le(\lambda/q)\cdot q\ln‖T‖_F$. ∎

**Remark 1.4.** For a nonzero integer scalar $c$ ($q=1$) the product formula reads $\sum_p (-\ln |c|_p) = \ln |c|$, and both sides of Proposition 1.3 equal $\lambda \ln|c|$: equality holds. Unimodular changes of basis do not preserve the Frobenius norm in general, which is why the right side uses the norm of the original matrix.

**Example 1.5.** Take $T=\mathrm{diag}(1,12)$ and $\lambda=1$. At $p=2$ the sum is $1+2^{-2}=5/4$ and the loss is $\ln(8/5)$; at $p=3$ the sum is $1+3^{-1}=4/3$ and the loss is $\ln(3/2)$; at all other primes the loss is zero. Hence

$$L_2+L_3=\ln(8/5)+\ln(3/2)=\ln(12/5)\le \ln \sqrt{145}.$$

The right side is $‖T‖_F=\sqrt{1+144}$. The equality of the scalar case becomes a strict inequality here. Concrete matrices can be tried in [Adelic comparison and the Smith rank-drop inequality](#/algorithm/adelic-smith-comparison).

## The obstruction for higher-order tensors

This section explains why the proof of the previous section does not suffice for tensors of order three. Flattening a tensor of order three along its first leg makes the previous proof applicable, but the flattening allows an arbitrary change of basis on the last two legs taken together.

**Proposition 2.1.** On the combined space of two legs there is an invertible linear map sending $e_1\otimes e_1$ to $e_1\otimes e_1+e_2\otimes e_2$, whereas no map $f\otimes g$ acting separately on the two legs does so.

*Proof.* $e_1\otimes e_1$ and $e_1\otimes e_1+e_2\otimes e_2$ are nonzero vectors of the combined space and can be extended to bases, so an invertible map sends one to the other. On the other hand, $(f\otimes g)(e_1\otimes e_1)=f(e_1)\otimes g(e_1)$ is a simple tensor or zero, while $e_1\otimes e_1+e_2\otimes e_2$ has rank 2 as a matrix and is not simple. ∎

**Remark 2.2.** By Proposition 2.1 the Smith form of a flattening loses the constraint that certain legs must be handled separately. Tensor functionals put legs that may be handled together at one point and legs that must be handled separately at different points. Tensors of higher order have no Smith normal form in general, so the local values no longer have an explicit formula as in Proposition 1.3, and another argument is needed.

## The comparison theorem for general tensors

This section states the general theorem. Geometric tensor functionals, local tensor functionals, the change of scale $P_\lambda(T;x)=\lambda P_1(T;x/\lambda)$ and the archimedean size $h_\infty$ are as in Definitions 3.1, 3.2, Proposition 3.3 and Definition 3.4 of [Tensor functionals and local loss](#/read/tensor-functionals). For a number field $K$ and a place $w\mid p$ the weight is $n_w=[K_w:\mathbb{Q}_p]/[K:\mathbb{Q}]$.

**Theorem 3.1 (simultaneous adelic comparison, preprint theorem).** There is a geometric tensor functional $H$ over $\overline{\mathbb{Q}}$ and, for each prime $p$, a Borel probability law on pairs $(v, P_1)$ consisting of a place $v \mid p$ of $\overline{\mathbb{Q}}$ and a local tensor functional $P_1$ at $v$ of scale 1. On every number field $K$ the induced place has distribution $(n_w)_{w\mid p}$. For each pair in the support, $P_\lambda(T; x) = \lambda P_1(T; x / \lambda)$ is a local tensor functional at $v$ of scale $\lambda$, continuous in $\lambda$ for pointwise convergence. For every nonzero placed tensor $T$ with algebraic integer entries and every $\lambda > 0$,

$$P_\lambda(T) \le H(T), \qquad \sum_{p} \mathbb{E}_{\lambda, p}[H(T) - P_\lambda(T)] \le \lambda \cdot h_{\infty}(T)$$

The first inequality holds on the entire support of the law at each prime, simultaneously for all $T$ and $\lambda$. Here $\mathbb{E}_{\lambda,p}$ is the expectation under the induced law of $(v,P_\lambda)$.

Source: [385-3, Theorem 1.3](#/papers/385-3).

**Remark 3.2 (order of quantifiers).** First $H$ and the laws at all primes are fixed; then the statement holds for all $T$ and all $\lambda$. If a separate measurement were chosen for each tensor, the difference between two tensors would have no common reference; a single sample evaluates all tensors in a construction, at different scales too, before expectations are taken. Conversely, control of the expectation does not bound the total loss of every sample by the same constant.

**Remark 3.3 (the matrix case is a special case).** Place the two indices of an integer matrix $T$ at two points at distance 1. By Proposition 4.2 of [Tensor functionals and local loss](#/read/tensor-functionals), $H(T) = \ln q$ and $P_\lambda(T) = \ln \sum_j |d_j|_p^{\lambda}$ at every $v\mid p$, independently of the sample. Hence $\mathbb{E}_{\lambda,p}[H(T)-P_\lambda(T)]=L_p(\lambda)$, and since $h_\infty(T)=\ln‖T‖_F$ for a matrix, the second inequality of Theorem 3.1 becomes Proposition 1.3. For a nonzero integral scalar $c$ the loss is $-\lambda \ln|c|_v$, and by the product formula the second inequality is an equality.

*Sketch of proof of Theorem 3.1.* There are three steps.

1. **Comparison over one number field.** For a totally imaginary number field $K$, Theorem A.1 of [382-2](#/papers/382-2) supplies a geometric tensor functional $H_K$ on $K$ and distributions of functions $P_v$ at the places, with $P_v(T)\le H_K(T)+\ln F_v(T)$ and $\sum_v n_v(\mathbb{E}P_v(T)-H_K(T))\ge0$, where $F_v$ is the largest absolute value of an entry at finite places and the Frobenius norm at infinite places. For integral $T$, $F_v(T)\le1$ at finite places, so $P_v(T)\le H_K(T)$; moving the finite terms of the second inequality to the other side and bounding the infinite terms by the first inequality gives $\sum_{v\nmid \infty}n_v(H_K(T)-\mathbb{E}P_v(T))\le h_\infty(T)$. Choosing $v\mid p$ with probability $n_v$ and then a functional from the law at $v$ gives the pair laws over $K$.
2. **Compactness and compatible limits.** Exhaust $\overline{\mathbb{Q}}$ by an increasing sequence of totally imaginary number fields $K_j$. At each fixed level the tensor functionals form a compact metrizable space: Proposition 2.5 of [Tensor functionals and local loss](#/read/tensor-functionals) confines each value to a compact interval, the axioms are closed conditions, and values at rational points separate points by the Lipschitz bound of Remark 2.6 of that chapter. A diagonal subsequence makes the geometric functionals converge, and Prokhorov's theorem gives weak limits of the laws. The domination $P\le H+\epsilon$ is a closed condition and holds on the limiting support; the expectation bound is passed to the limit for finitely many primes at a time, using nonnegativity.
3. **All scales on one probability space.** Define $P_\lambda$ by the formula of Proposition 3.3 of [Chapter 13](#/read/tensor-functionals). By homogeneity of $H$, $H(T;x)-P_\lambda(T;x)=\lambda(H(T;x/\lambda)-P_1(T;x/\lambda))$; applying the scale-one inequalities at the placement $x/\lambda$, and using that $h_\infty$ does not depend on the placement, gives both assertions. ∎

## A corollary and downstream applications

This section derives from Theorem 3.1 a comparison of costs of records, and then states two downstream applications with their dependencies.

**Definition 4.1 (cost of a record).** Let $T=\sum_x S(x)$ be a nonzero tensor with summands in a common format, where $x$ runs over assignments of finitely many variables with finite alphabets. To record a function $f$ of the assignment at a point $a$, append a basis vector $[f(x)]_a$ indexed by its value, giving $T'=\sum_x S(x)\otimes[f(x)]_a$. For a tensor functional $Π$ the cost of the record is $c_Π=Π(T')-Π(T)$. Summing over the new index recovers $T$, so $c_Π\ge0$.

**Corollary 4.2 (comparison of costs of records).** In the setting of Theorem 3.1, let $T$ and $T'$ have algebraic integer entries. Then for every $\lambda>0$,

$$\sum_p \mathbb{E}_{\lambda,p}|c_{P_\lambda}-c_H|\le \lambda(h_\infty(T)+h_\infty(T'))$$

*Proof.* For every sample in the support, $c_{P_\lambda}-c_H=(H(T)-P_\lambda(T))-(H(T')-P_\lambda(T'))$. By the first inequality of Theorem 3.1 both brackets are nonnegative, so $|c_{P_\lambda}-c_H|\le(H(T)-P_\lambda(T))+(H(T')-P_\lambda(T'))$. Take expectations, sum over $p$, and apply the second inequality of Theorem 3.1 to $T$ and to $T'$. ∎

**Remark 4.3.** The point of Corollary 4.2 is that the difference is formed at one sample before the absolute value and the expectation are taken. If the existing records already distinguish all assignments, then $h_\infty(T)=h_\infty(T')$, and adding the new record only moves entries to new coordinates.

**Example 4.4 (displacement of a flag, example from a preprint).** [382-2](#/papers/382-2) encodes a Hodge filtration, defined only on a complex vector space, into a stretch of binary digits of a finite dyadic lattice quotient, and builds a metric from differences of local tensor functionals. Let $e,f$ be two distinct elements of a basis adapted to a decreasing filtration, in levels $p$ and $q$. If $q\ge p$, the substitution $e \mapsto e + f$ preserves the filtration; if $q<p$, it crosses $p - q$ levels, and with that paper's normalization the squared displacement is $2(p - q)$.

**Theorem 4.5 (transport of Hodge filtrations, preprint theorem).** Under the assumptions of Sections H1a–H1c of [382-2](#/papers/382-2) (polarized integral variations of weight zero on punctured lines, and the height bound relative to the sizes of the two families of embeddings), given a bounded list of tests and two families of embeddings of a common field of definition, one can choose at each scale one embedding from each family so that every test in the list has the same limit of normalized squared displacement on both sides along a fixed nonprincipal ultrafilter. Source: Theorem H.1 of [382-2](#/papers/382-2).

*Sketch of proof.* The paper controls the growth of log volume at a receiving disc by a transport energy, the loss of log volume under given boundary conditions, and then constructs a low-energy representation of the Hodge filtration. Finally it draws embeddings, local functionals and phases at random on both sides; the height bounds make large deviations rare, and a union over the finite list finishes the argument. The paper uses a comparison at fixed scale; orders of vanishing and polynomial relations among periods are treated by downstream papers, see Chapter 18. ∎

**Remark 4.6 (the Fontaine side).** Theorem 6.6 of [385-2](#/papers/385-2) extends the comparison to frequency intervals: the sum of the average savings at finite places is controlled by an adjustment cost at infinity. [385-4](#/papers/385-4) reads a second layer of local information of a number in Fontaine's period ring and places it in the same kind of comparison. The two-layer local quantities are defined in Chapter 16, and the resulting absolute spectral height inequality is in Chapter 17.

## Exercises

> Check: Take $T=\mathrm{diag}(2,3)$ and $\lambda=1$. Find the Smith factors and the local loss at each prime, and compare with the right sides of Lemma 1.1 and Proposition 1.3.

> Solution: $\gcd(2,3)=1$ and the determinant is 6, so the Smith factors are $1,6$. At $p=2$ the sum is $1+2^{-1}$ and the loss is $\ln(4/3)$; at $p=3$ the sum is $1+3^{-1}$ and the loss is $\ln(3/2)$; the total is $\ln 2\approx0.693$. The right side of Lemma 1.1 is $\frac{1}{2}\ln 6\approx0.896$ and that of Proposition 1.3 is $\ln \sqrt{13}\approx1.282$, so both inequalities are strict.

> Check: For the scalar $c=12$, compute the left side of Proposition 1.3 prime by prime and verify that it equals $\lambda \ln 12$.

> Solution: $q=1$; the term at $p=2$ is $-\ln 2^{-2\lambda}=2\lambda \ln 2$, the term at $p=3$ is $\lambda \ln 3$, and the others vanish. The total $\lambda(2\ln 2+\ln 3)=\lambda \ln 12$ equals the right side; this is the product formula.

> Check: Why can Proposition 1.3, applied to a flattening of a tensor of order three, not replace Theorem 3.1?

> Solution: A flattening allows arbitrary unimodular changes of basis on the two combined legs. By Proposition 2.1 such a change can turn a simple tensor into one of rank 2, which maps acting separately on the two legs cannot do. The Smith factors of the flattening can therefore be more favourable than the tensor itself allows, and the result is not a statement about the placed tensor.

> Check: Which inequality of Theorem 3.1 removes the absolute value in the proof of Corollary 4.2? Would the proof work with the expectation bound alone?

> Solution: The first one, $P_\lambda \le H$, which holds pointwise on the support and makes both local losses nonnegative, so the absolute value of their difference is at most their sum. With the expectation bound alone, the loss of a single sample could be negative and the absolute value could not be bounded this way.

> Check: Take $T=\mathrm{diag}(4,6)$. Find the Smith factors, and compute the sum over primes of the local losses for $\lambda=1$ and for $\lambda=2$; compare with the right sides of Lemma 1.1, Lemma 1.2 and Proposition 1.3.

> Solution: $\gcd(4,6)=2$ and the determinant is $24$, so the Smith factors are $2,12$ and $q=2$. Lemma 1.2 gives $2\cdot12=24\le‖T‖_F^2=16+36=52$. For $\lambda=1$: at $p=2$ the sum is $2^{-1}+2^{-2}=3/4$ and the loss is $\ln(8/3)\approx0.981$; at $p=3$ the sum is $1+3^{-1}=4/3$ and the loss is $\ln(3/2)\approx0.405$; the total is $\ln 4\approx1.386$. The right side of Lemma 1.1 is $\frac{1}{2}\ln 24\approx1.589$ and that of Proposition 1.3 is $\ln \sqrt{52}\approx1.976$. For $\lambda=2$: at $p=2$ the sum is $2^{-2}+2^{-4}=5/16$ and the loss is $\ln(32/5)\approx1.856$; at $p=3$ the sum is $1+3^{-2}=10/9$ and the loss is $\ln(9/5)\approx0.588$; the total is $\ln(288/25)\approx2.444$. The two right sides are $\ln 24\approx3.178$ and $\ln 52\approx3.951$. At both scales the inequalities are strict.

> Check: For $T=\mathrm{diag}(1,12)$ with its indices at distance 1, $\lambda=2$ and $v\mid 2$, verify the identity $H(T;x)-P_\lambda(T;x)=\lambda(H(T;x/\lambda)-P_1(T;x/\lambda))$ from step 3 of the sketch of proof of Theorem 3.1.

> Solution: Left side: by Proposition 4.2 of [Tensor functionals and local losses](#/read/tensor-functionals), $H(T;x)=\ln 2$ and $P_2(T;x)=\ln(1+|12|_2^{2})=\ln(17/16)$, with difference $\ln(32/17)\approx0.633$. Right side: in the placement $x/2$ the two points are at distance $1/2$. The proof of Proposition 4.2 goes through with the temperature of the direct sum replaced by $1/2$: $H(T;x/2)=\operatorname{soft}_{1/2}(0,0)=\frac{1}{2}\ln 2$ and $P_1(T;x/2)=\operatorname{soft}_{1/2}(0,\ln|12|_2)=\frac{1}{2}\ln(1+2^{-4})$. Multiplying by $\lambda=2$ gives $\ln 2-\ln(17/16)=\ln(32/17)$; the two sides agree.

> Check: Theorem 3.1 is stated only for tensors whose entries are algebraic integers. For the scalar $c=1/2$, compute both sides of the two inequalities, say which one fails without integrality, and say where the proof of Corollary 4.2 breaks.

> Solution: The geometric functional has the trivial valuation, so $H(1/2)=0$; at $v\mid 2$, $P_\lambda(1/2)=\lambda \ln|1/2|_2=\lambda \ln 2>0$, so $P_\lambda \le H$ fails and the local loss is $-\lambda \ln 2<0$. At odd primes $|1/2|_p=1$ and the loss vanishes. The left side of the second inequality is $-\lambda \ln 2$ and the right side is $\lambda h_\infty(1/2)=\lambda \ln(1/2)=-\lambda \ln 2$, equal by the product formula. So it is the first inequality that fails. Corollary 4.2 uses the first inequality to make both local losses nonnegative, so that $|c_{P_\lambda}-c_H|$ is at most their sum; when a loss can be negative this step no longer holds.
