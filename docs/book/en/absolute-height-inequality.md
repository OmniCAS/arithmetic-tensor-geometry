# The absolute spectral height inequality

This chapter states the absolute spectral height inequality on the projective line: the total gain from approximating rational targets at several finite places by algebraic points is controlled by the absolute heights of the points and an explicit quadratic form at infinity, with no error term growing with the degrees of the points. Section 1 states the two-layer inequality at the coordinate lines; Section 2 uses the golden ratio to check that its negative terms cannot be dropped; Section 3 states the general form and two variants; Section 4 explains how the proof avoids degree errors and proves the key identity; Section 5 gives a corollary. The chapter uses all definitions of [Two-layer local quantities and spectral height](#/read/spectral-height-def) ($h_2$, $n_v$, $\nu_v$, $c_v$, $d_v$, the single-frequency gains $I_1,I_2$, the spectral height $b_T$), projective heights from [Heights](#/read/heights), and the idea of local measurements at many scales from [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). Natural logarithms are used throughout.

## Two layers at the coordinate lines

This section states the two-layer inequality with targets $0$ and $∞$. The two-layer local quantities $c_v,d_v$ and the spectral height $b_T$ are as in Definitions 2.2 and 4.4 of [Two-layer local quantities and spectral height](#/read/spectral-height-def).

**Theorem 1.1 (two layers at the coordinate lines, preprint theorem).** Let $x\in \overline{\mathbb{Q}}\setminus \mathbb{Q}$. Then

$$\sum_v n_v b_2(c_v,d_v)<2h_2(x)-0.8588.$$

If $x$ is totally real, that is, every conjugate is real, then

$$\sum_v n_v b_3(c_v,d_v)<2h_2(x)-1.3753.$$

Source: [385-4, Theorem 1.1](#/papers/385-4).

**Remark 1.2.** Passing to a larger number field leaves both sides of Theorem 1.1 unchanged. The theorem is stated only for nonrational points; rational numbers cannot be substituted directly.

## The golden ratio

This section checks the second inequality of Theorem 1.1 for the golden ratio and shows that its negative second layer cannot be dropped.

**Example 2.1.** Take $x=(1+\sqrt{5})/2$, a unit of norm $-1$ that is totally real. By Example 1.3 of [Two-layer local quantities and spectral height](#/read/spectral-height-def), $2h_2(x)=(\ln 5)/2$, so the right side of the second inequality of Theorem 1.1 is about $0.805-1.375=-0.571$. By Example 3.2 of that chapter, the only nonzero local data are at $5$: $n_v=1$, $c_v=0$, $d_v=-(\ln 5)/2$. By Remark 4.5 of that chapter, $b_3(0,d_v)=d_v$, so the left side is about $-0.805$, which is indeed less than $-0.571$.

**Remark 2.2.** Reading ordinary divisibility only, every $c_v$ is zero; if the second layer were also treated as zero, the left side would be zero while the right side is negative, and the inequality would fail. Hence the negative term from the ramified place in Theorem 1.1 cannot be dropped.

## The general form

Theorem 1.1 uses only coordinate targets, one point and one frequency interval. This section states the general form: targets vary with the place, and points and orders of testing vary with the frequency interval. Let $E/\mathbb{Q}$ be a finite Galois extension, $e=[E:\mathbb{Q}]$, and let $v$ run over the finite places.

**Definition 3.1 (projective height and flags).** Fix $L\in \mathrm{SL}_2(\mathbb{R})$. For a nonzero row $x\in E^2$ let $h(x)=h([x])$ be the projective height using $‖\tau(x)L‖_2$ at infinity and $\min_i\nu_v(x_i)$ at finite places (see [Heights](#/read/heights)); by the product formula it is independent of the representative. At each finite place $v$ choose a flag basis $\alpha_v,\beta_v$, the two rows of a matrix in $\mathrm{GL}_2(\mathbb{Z})$; the first row spans the target line and receives a real weight $w_v\ge0$, with only finitely many $w_v$ nonzero.

**Definition 3.2 (marks, orders and stability).** An order profile $a$ is a nonnegative integer-valued step function of compact support in $(0,\infty)$. Where $a(u)>0$ a mark $P(u)\in \mathbb{P}^1(E)$ is prescribed, also by steps. Give the line $[\alpha_v]$ mass $n_vw_v$, and distribute the mass $a(u)du/u^2$ equally among the Galois conjugates of $P(u)$. The data are **stable** if the accumulated mass on every line of $\mathbb{P}^1(E)$ is at most half the total mass (equality allowed); this condition is also called the balance condition.

**Definition 3.3 (local gains and archimedean quadratic forms, outline).** The paper defines a local gain $G_v$ at each finite place: at $v\mid p$ the evaluations at the frequencies $u,pu,p^2u,\dots$ are related by Frobenius; lifts of the marks are read layer by layer in Fontaine's ring, each layer taking the least valuation of a nonzero output on the kernel of the earlier readings; after integration against $du/u^2$, half the overlap on a single scalar input is deducted. $C_P(a)$ and $D_P(a)$ are explicit quadratic forms at infinity: with $s=1/u$, the kernel between distinct intervals is $1/|s-s'|$ and the kernel with intervals reflected in zero is $1/(s+s')$; equal points give the first kernel a minus sign, and pairs of points exchanged by every complex conjugation give the second a minus sign. The full definitions are in Section 2.1 of [385-4](#/papers/385-4).

**Theorem 3.4 (absolute spectral height inequality, preprint theorem).** For any finite Galois extension $E/\mathbb{Q}$, any $L\in \mathrm{SL}_2(\mathbb{R})$ and stable data of flags, weights, orders and marks,

$$\sum_v n_v(G_v-w_v h(\alpha_v))\le∫ a(u)h(P(u))\frac{du}{u^2}+\frac{C_P(a)+D_P(a)}{2}.$$

Source: [385-4, Theorem 2.1](#/papers/385-4).

**Remark 3.5.** All terms of the inequality and the stability condition are unchanged under pullback to a larger finite Galois field. In particular there is no cost depending on the number of conjugates. Stability is exactly the condition for the sum of the height terms to be bounded below as the metric varies.

**Theorem 3.6 (unrestricted weights for nonrational marks, preprint theorem).** In the data of Theorem 3.4, if every mark is nonrational, then for every choice of nonnegative, finitely supported weights $w_v$ and every $L\in \mathrm{SL}_2(\mathbb{R})$ the conclusion holds without the stability condition, provided $h(\alpha_v)$ is replaced by $\max(h(\alpha_v),-\frac{1}{2}∫ a(u)du/u)$. This lower cutoff is sharp.

Source: [385-4, Theorem 3.3](#/papers/385-4).

**Theorem 3.7 (independent orders at the embeddings, preprint theorem).** Let $E/\mathbb{Q}$ be finite Galois and totally imaginary. Allow each embedding $g$ its own order profile $a_g$ and line $\Lambda_g(u)$, use conjugation-compatible determinant-one Hermitian metrics, and assume stability for the corresponding masses. Then for every family of step profiles $b$ satisfying the paper's envelope condition ($b_g\ge a_g$, and invariant under the group generated by products of two complex conjugations, real values allowed), and every partition of the pieces into classes,

$$\sum_v n_v(G_v^E-w_v h(\alpha_v))\le \frac{1}{e}\sum_g∫ a_g h(\Lambda_g)\frac{du}{u^2}+\frac{1}{2e}A_{*,b}(a).$$

Here $G_v^E$ is the local gain for algebraic flags defined in Section 10 of the paper and $A_{*,b}$ is the archimedean quadratic form corrected by classes. Source: [385-4, Theorem 10.2](#/papers/385-4).

**Remark 3.8.** Theorem 1.1 is obtained from a special case of Theorem 3.4 by optimization: take one nonrational point with order two on the interval $[1,T)$, coordinate lines as targets at every place, and optimize the weight at each place. The integral of the single-frequency gain $I_2(uw)$ against $du/u^2$ gives $b_T$ of [Two-layer local quantities and spectral height](#/read/spectral-height-def); the constants $0.8588$ and $1.3753$ come from explicit computation of the archimedean quadratic forms and the scalar contact terms (Corollary 3.5 of the paper).

## Avoiding degree errors

This section explains where degree errors enter the proof and how they are removed, and proves the identity used to remove them.

**Remark 4.1 (source of degree errors).** Put unit rows for the $k$ conjugates of a point into a matrix. Estimating the operator norm by $\sqrt{k}$ can cost $\frac{1}{2}\ln k$ in the height. Keeping that term would make the inequality depend on the field needed to specify the point. The paper instead uses many rows, each with its own order: at a finite place the conditions are imposed one layer at a time, each new condition reads a linear form on the kernel of all earlier conditions, the least valuation of a nonzero reading measures the size of its image, and the weighted sum of these valuations is a local volume; the local volumes are then compared with archimedean volumes of the filtered rows.

**Lemma 4.2.** Let $n$ be even, $t,a$ real, and $q_i=nt+a(i-n/2)$ for $0\le i\le n$. Then

$$\sum_{i=0}^n q_i(2i-n)=a\frac{n(n+1)(n+2)}{6}.$$

*Proof.* By symmetry $\sum_{i=0}^n(2i-n)=0$, so the common term $nt$ contributes nothing and the left side equals $\frac{a}{2}\sum_{i=0}^n(2i-n)^2$. Moreover $\sum_{i=0}^n(2i-n)^2=4\sum i^2-4n\sum i+n^2(n+1)=n(n+1)(\frac{2(2n+1)}{3}-n)=\frac{n(n+1)(n+2)}{3}$. ∎

**Remark 4.3.** Complete the row $\lambda$ of a point to a pair $(\lambda,\mu)$ of determinant one. In the symmetric power of even degree $n$, give the monomial $\lambda^i\mu^{n-i}$ the order $q_i$; after orthogonalizing in decreasing order of $i$ in the quotient metric of the tensor power, the coefficient of $\ln‖\lambda‖$ in each residual log length is $2i-n$. By Lemma 4.2 the mean order $nt$ cancels in the sum, leaving the cubic factor $J=n(n+1)(n+2)/6$; at every finite place the local gain carries the same factor $J$. For fixed auxiliary data the total order integrated against $du/u^2$ is of order $n^2$, so the logarithmic loss per unit of order vanishes after division by $J$. The mean order can still cost a cubic amount in the quadratic form; the paper controls this with integer step functions built from carries in addition, $\lfloor(U+V)u\rfloor-\lfloor Uu\rfloor-\lfloor Vu\rfloor$. Lemma 4.2 alone does not achieve this step.

## A corollary

This section derives from Theorem 1.1 and the computations of [Two-layer local quantities and spectral height](#/read/spectral-height-def) the contribution of unramified contacts to the inequality, and indicates later uses.

**Corollary 5.1 (contribution of unramified contacts).** In Theorem 1.1, a simple zero or pole at an unramified place contributes $0$ to both sums; a double zero or pole at an odd prime $p$ contributes $n_v\ln p$ to either sum.

*Proof.* A simple zero or pole has $m=1$, so by Corollary 2.6 of that chapter $c_v=\ln p$ and $d_v=0$; then $d_+=0$ and $b_T(c_v,0)=0$. At an odd prime with $m=2$, $c_v=2\ln p$, $d_v=\ln p$ and $2c_v-d_v=3\ln p$. For $T=2$, $Td_v=2\ln p\le3\ln p$, and for $T=3$, $Td_v=3\ln p\le3\ln p$; in both cases the squared term vanishes and $b_T(c_v,d_v)=d_v=\ln p$. Multiplying by the weight $n_v$ gives the claim. ∎

**Remark 5.2.** Corollary 5.1 shows that prime factors occurring once play no role in the inequality: there is a gain only for contact multiplicity at least two, and the second layer is complete when the multiplicity is divisible by $p$. Questions on the multiplicities of prime factors of integers (the Beal equation, three-term progressions of powerful numbers) use the general form of Theorem 3.4 and turn height bounds into bounds on the size of integers through coverings; see Chapter 21.

## Exercises

> Check: Why does Theorem 1.1 require $x$ to be nonrational? Use $x=1/9$ to see what happens with direct substitution.

> Solution: The theorem is stated only for $x\in \overline{\mathbb{Q}}\setminus \mathbb{Q}$. $1/9$ is rational; at $3$ one has $t=9$ and $m=2$, and the local quantities $(c,d)=(2\ln 3,\ln 3)$ can be computed, but the theorem does not apply. To use such integer data one first chooses nonrational points on a covering and then compares the gains at each place with the average height.

> Check: In Example 2.1, does the inequality still hold if the second inequality is replaced by the first ($b_2$, constant $0.8588$)?

> Solution: Yes. $b_2(0,d_v)=d_v\approx-0.805$, while the right side is $(\ln 5)/2-0.8588\approx-0.054$; the left side is smaller.

> Check: In Corollary 5.1, what is the contribution for $p=2$ and $m=2$?

> Solution: $p=2$ divides $m=2$, so by Proposition 2.5 of Chapter 16, $d_v=c_v=2\ln 2$ and $2c_v-d_v=2\ln 2$. For $T=2$, $Td_v=4\ln 2>2\ln 2$, and the squared term is $(\sqrt{4\ln 2}-\sqrt{2\ln 2})^2=(2-\sqrt2)^2\ln 2$, so $b_2=2\ln 2-(2-\sqrt2)^2\ln 2=(4\sqrt2-4)\ln 2$, and the contribution is $n_v$ times this.

> Check: In Lemma 4.2, why does the mean order $nt$ not appear in the result?

> Solution: The coefficients $2i-n$ are symmetric about $i=n/2$, so $\sum_{i=0}^n(2i-n)=0$ and the constant part $nt$ multiplied by their sum vanishes. Only the part $a(i-n/2)$ that varies linearly with $i$ remains.
