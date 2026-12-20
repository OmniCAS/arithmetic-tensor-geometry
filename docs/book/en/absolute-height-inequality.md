# The absolute spectral height inequality

This chapter states the absolute spectral height inequality on the projective line: the total gain from approximating rational targets at several finite places by algebraic points is controlled by the absolute heights of the points and an explicit quadratic form at infinity, with no error term growing with the degrees of the points. Section 1 states the two-layer inequality at the coordinate lines; Section 2 uses the golden ratio to check that its negative terms cannot be dropped; Section 3 states the general form and two variants; Section 4 explains how the proof avoids degree errors and proves the key identity; Section 5 gives a corollary. The chapter uses all definitions of [Two-layer local quantities and spectral height](#/read/spectral-height-def) (Fontaine's ring $A_{\mathrm{inf}}$ and the lifts, $c_v$, $d_v$, the single-frequency gains $I_1,I_2$, the spectral height $b_T$), $n_v$ and $\nu_v$ (Definition 3.1) from [Valuations and adeles](#/read/valuations), the $L^2$ height $h_2$ (Definition 1.6) and projective heights from [Heights](#/read/heights), and the idea of local measurements at many scales from [The simultaneous adelic comparison theorem](#/read/adelic-comparison-theorem). Natural logarithms are used throughout.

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

**Definition 3.1 (projective height and flags).** Fix $L\in \mathrm{SL}_2(\mathbb{R})$, with the convention $\nu_v(0)=+\infty$. For a nonzero row $x\in E^2$ put

$$h(x)=h([x])=\frac{1}{e}\sum_{\tau}\ln‖\tau(x)L‖_2-\sum_v n_v\min_i\nu_v(x_i),$$

where $\tau$ runs over the complex embeddings of $E$. This is the projective height with a common Euclidean metric of determinant one at infinity (see [Heights](#/read/heights)); by the product formula it is independent of the representative. For $L$ the identity and $x=(1,x_1)$ one has $h(x)=h_2(x_1)$. At each finite place $v$ choose a flag basis $\alpha_v,\beta_v$, the two rows of a matrix in $\mathrm{GL}_2(\mathbb{Z})$; the first row spans the target line and receives a real weight $w_v\ge0$, with only finitely many $w_v$ nonzero.

**Definition 3.2 (marks, orders and stability).** An order profile $a$ is a nonnegative integer-valued step function of compact support in $(0,\infty)$. Where $a(u)>0$ a mark $P(u)\in \mathbb{P}^1(E)$ is prescribed, also by steps. Give the line $[\alpha_v]$ mass $n_vw_v$, and distribute the mass $a(u)du/u^2$ equally among the Galois conjugates of $P(u)$. The data are **stable** if the accumulated mass on every line of $\mathbb{P}^1(E)$ is at most half the total mass, that is, at most

$$\frac{1}{2}\Big(\sum_v n_vw_v+R(a)\Big),\qquad R(f)=∫ f(u)\frac{du}{u^2},\qquad B(f)=∫ f(u)\frac{du}{u}.$$

This condition is also called the balance condition. Equality is allowed, including on a rational line that occurs both as a flag and as a mark.

**Definition 3.3 (local gain and archimedean quadratic forms).** Fix $v\mid p$ and an embedding $E\to \mathbb{C}_p$ inducing $v$, and extend $\nu_v$ to $\nu$. Write $A=A_{\mathrm{inf}}$ and $\varphi$ for its Frobenius automorphism (raising each term of the root system of a multiplicative lift $⟨t⟩$ to the $p$-th power), with $\theta,\xi,⟨t⟩$ as in Definition 2.1 of [Two-layer local quantities and spectral height](#/read/spectral-height-def). Put $\theta_s=\theta \varphi^s$ and $\xi_s=\varphi^{-s}\xi$; the kernel of $\theta_s$ is generated by $\xi_s$. For $x\in(\ln p)\mathbb{Q}$ write $T_x$ for a multiplicative lift of valuation $x$ (an inverse when $x<0$).

Write each frequency uniquely as $z=p^su$ with $1\le u<p$. At the base frequency $u$, the integers $s$ with $a_s=a(p^su)>0$ are the slots. Take the lattice of columns $y\in\mathrm{Frac}(A)^2$ satisfying the first two conditions in

$$\alpha_v y\in T_{uw_v/2}A,\qquad \beta_v y\in T_{-uw_v/2}A,\qquad H_{s,b}=A[1/p]/(\xi_s^b).$$

At slot $s$ choose a row $\lambda_s\in E^2$ representing $P(p^su)$ and primitive at $v$ ($\min_i\nu(\lambda_{s,i})=0$), and compute $\lambda_s y$ in $H_{s,a_s}$ using the algebraic lift of the row. At each slot read the layers $j=0,\dots,a_s-1$ in increasing order, interleaving the slots arbitrarily: on the common kernel of all earlier readings take the map $y\mapsto \theta_s(\lambda_s y/\xi_s^j)$; the least valuation of a nonzero output is the pivot $m_{s,j}(u)$, and one then restricts to the kernel of this map. The pivots are first defined for shifts in $(\ln p)\mathbb{Q}$ and extended to real shifts by continuity (Lemma 2.2 of the paper). Put

$$D_v^0=∫_{[1,p)}\sum_s p^{-s}\sum_{0\le j<a_s}m_{s,j}(u)\frac{du}{u^2},\qquad C_p^0(a)=(\ln p)\sum_{k\ge1}∫_0^{\infty}a(z)a(z/p^k)\frac{dz}{z^2},\qquad G_v=D_v^0-\frac{1}{2}C_p^0(a).$$

$G_v$ is the local gain at $v$; subtracting $C_p^0(a)/2$ deducts half the contact between distinct slots on one scalar input.

At infinity, partition the marked frequencies into intervals $I$ on which the order $a_I$ and the mark $P_I$ are constant, and put

$$T_I=\frac{\sup I}{\inf I},\qquad \Gamma_0=\gamma+\ln(2\pi),\qquad ℋ(T)=\frac{T\ln T-(T-1)\ln(T-1)}{T-1},$$

where $\gamma$ is Euler's constant. Set $\epsilon_{IJ}=1$ if $P_I=P_J$ and $\epsilon_{IJ}=-1$ otherwise. Set $\eta(u,u')=-1$ if $P(u')=cP(u)$ for every complex conjugation $c$ induced by an embedding of $E$, and $\eta(u,u')=1$ otherwise. Put

$$C_P(a)=\frac{1}{2}\sum_I a_I^2R(I)(ℋ(T_I)-\Gamma_0)-\frac{1}{4}\sum_{I\ne J}\epsilon_{IJ}a_Ia_J∫_I∫_J\frac{du\,du'}{uu'|u-u'|},\qquad D_P(a)=\frac{1}{4}∫∫\eta(u,u')\frac{a(u)a(u')}{u+u'}\frac{du\,du'}{uu'}.$$

The second sum in the first formula runs over ordered pairs $I\ne J$, which is equivalent to the paper's sum over unordered pairs with coefficient $\frac{1}{2}$; the second formula integrates over the whole marked square. In the reciprocal variable $s=1/u$ the two kernels with their measures become $ds\,ds'/|s-s'|$ and $ds\,ds'/(s+s')$. Source: equations (2.1)–(2.4) in Section 2.1 of [385-4](#/papers/385-4).

**Theorem 3.4 (absolute spectral height inequality, preprint theorem).** For any finite Galois extension $E/\mathbb{Q}$, any $L\in \mathrm{SL}_2(\mathbb{R})$ and stable data of flags, weights, orders and marks,

$$\sum_v n_v(G_v-w_v h(\alpha_v))\le∫ a(u)h(P(u))\frac{du}{u^2}+\frac{C_P(a)+D_P(a)}{2}.$$

Source: [385-4, Theorem 2.1](#/papers/385-4).

**Remark 3.5.** All terms of the inequality and the stability condition are unchanged under pullback to a larger finite Galois field. In particular there is no cost depending on the number of conjugates. Stability is exactly the condition for the sum of the height terms to be bounded below as the metric varies.

**Theorem 3.6 (unrestricted weights for nonrational marks, preprint theorem).** In the data of Theorem 3.4, if every mark is nonrational, then for every choice of nonnegative, finitely supported weights $w_v$ and every $L\in \mathrm{SL}_2(\mathbb{R})$ the conclusion holds without the stability condition, provided $h(\alpha_v)$ is replaced by $\max(h(\alpha_v),-\frac{1}{2}∫ a(u)du/u)$. This lower cutoff is sharp.

Source: [385-4, Theorem 3.3](#/papers/385-4).

**Theorem 3.7 (independent orders at the embeddings, preprint theorem).** Let $E/\mathbb{Q}$ be finite Galois and totally imaginary. Allow each embedding $g$ its own order profile $a_g$ and line $\Lambda_g(u)$, use conjugation-compatible determinant-one Hermitian metrics, and assume stability for the corresponding masses. Then for every family of step profiles $b$ satisfying the paper's envelope condition ($b_g\ge a_g$, and invariant under the group generated by products of two complex conjugations, real values allowed), and every partition of the pieces into classes,

$$\sum_v n_v(G_v^E-w_v h(\alpha_v))\le \frac{1}{e}\sum_g∫ a_g h(\Lambda_g)\frac{du}{u^2}+\frac{1}{2e}A_{*,b}(a).$$

Here the flag lines $\alpha_v\in \mathbb{P}^1(E)$ may be algebraic, and the height $h$ is computed as in Definition 3.1 with these Hermitian metrics; the mass of a line $\Lambda$ is the sum of $n_vw_v$ over the places with $\alpha_v=\Lambda$ plus $\frac{1}{e}\sum_g$ of the integral of $a_g\,du/u^2$ where $\Lambda_g=\Lambda$. $G_v^E=\frac{1}{e}(V_v^E-\frac{1}{2}C_v(a)-\frac{\delta_v}{4}\sum_g R(a_g^2))$ is the local gain for algebraic flags of Definition 10.1 of the paper, where $V_v^E$ is a local volume in rank two, $C_v$ is the scalar contact term and $\delta_v$ is the valuation of the different of $E_v/\mathbb{Q}_p$; $A_{*,b}$ is the archimedean quadratic form corrected by classes. Source: [385-4, Theorem 10.2](#/papers/385-4).

**Remark 3.8.** Theorem 1.1 is obtained from a special case of Theorem 3.4 by optimization: take one nonrational point with order two on the interval $[1,T)$, coordinate lines as targets at every place, and optimize the weight at each place. The integral of the single-frequency gain $I_2(uw)$ against $du/u^2$ gives $b_T$ of [Two-layer local quantities and spectral height](#/read/spectral-height-def); the archimedean quadratic forms and the scalar contact terms give the constants (Corollary 3.5 of the paper): for $T>1$, with $F(x)=x\ln x$,

$$K_\epsilon(T)=-\Gamma_0+\frac{-F(q)-F(\ell)+\epsilon D(T)/2+2\sum_{p,j\ge1}(\ln p)(p^{-j}-q)_+}{\ell},\qquad q=\frac{1}{T},\quad \ell=1-q,\quad D(T)=F(2)-2F(1+q)+F(2q),$$

and taking $P=[1:x]$, $L$ the identity, coordinate lines as targets and optimal weights gives, for every $x\in \overline{\mathbb{Q}}\setminus \mathbb{Q}$, $\sum_v n_vb_T(c_v,d_v)\le 2h_2(x)+K_{+1}(T)$, with $2h_2(x)+K_{-1}(T)$ on the right when $x$ is totally real. The sum contains only prime powers $p^j<T$: it is empty for $T=2$ and contains only $p=2$ for $T=3$. Numerically $K_{+1}(2)\approx-0.85890$ and $K_{-1}(3)\approx-1.37537$; the constants $0.8588$ and $1.3753$ of Theorem 1.1 round them, so the inequalities there are strict.

## Avoiding degree errors

This section explains where degree errors enter the proof and how they are removed, and proves the identity used to remove them.

**Remark 4.1 (source of degree errors).** Put unit rows for the $k$ conjugates of a point into a matrix. Estimating the operator norm by $\sqrt{k}$ can cost $\frac{1}{2}\ln k$ in the height. Keeping that term would make the inequality depend on the field needed to specify the point. The paper instead uses many rows, each with its own order: at a finite place the conditions are imposed one layer at a time, each new condition reads a linear form on the kernel of all earlier conditions, the least valuation of a nonzero reading measures the size of its image, and the weighted sum of these valuations is a local volume; the local volumes are then compared with archimedean volumes of the filtered rows.

**Lemma 4.2.** Let $n$ be even, $t,a$ real, and $q_i=nt+a(i-n/2)$ for $0\le i\le n$. Then

$$\sum_{i=0}^n q_i(2i-n)=a\frac{n(n+1)(n+2)}{6}.$$

*Proof.* By symmetry $\sum_{i=0}^n(2i-n)=0$, so the common term $nt$ contributes nothing and the left side equals $\frac{a}{2}\sum_{i=0}^n(2i-n)^2$. Moreover $\sum_{i=0}^n(2i-n)^2=4\sum i^2-4n\sum i+n^2(n+1)=n(n+1)(\frac{2(2n+1)}{3}-n)=\frac{n(n+1)(n+2)}{3}$. ∎

**Remark 4.3.** Complete the row $\lambda$ of a point to a pair $(\lambda,\mu)$ of determinant one. In the symmetric power of even degree $n$, give the monomial $\lambda^i\mu^{n-i}$ the order $q_i$; after orthogonalizing in decreasing order of $i$ in the quotient metric of the tensor power, the coefficient of $\ln‖\lambda‖$ in each residual log length is $2i-n$. By Lemma 4.2 the mean order $nt$ cancels in the sum, leaving the cubic factor $J=n(n+1)(n+2)/6$; at every finite place the local gain carries the same factor $J$. For fixed auxiliary data the total order integrated against $du/u^2$ is of order $n^2$, so the logarithmic loss per unit of order vanishes after division by $J$. The mean order can still cost a cubic amount in the quadratic form; the paper controls this with integer step functions built from carries in addition, $\lfloor(U+V)u\rfloor-\lfloor Uu\rfloor-\lfloor Vu\rfloor$. Lemma 4.2 alone does not achieve this step.

## A corollary

This section derives from Theorem 1.1 and the computations of [Two-layer local quantities and spectral height](#/read/spectral-height-def) the contribution of unramified contacts to the inequality, and indicates later uses.

**Corollary 5.1 (contribution of unramified contacts).** In Theorem 1.1, a simple zero or pole at an unramified place contributes $0$ to both sums; a double zero or pole at an unramified place over an odd prime $p$ contributes $n_v\ln p$ to either sum.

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

> Check: Use the formula of Remark 3.8 to compute $K_{+1}(2)$ and check that it is about $-0.8589$; then list the values of the terms in the computation of $K_{-1}(3)$. Take $\gamma\approx0.57722$.

> Solution: For $T=2$, $q=\ell=1/2$. Then $-F(q)-F(\ell)=2\cdot\frac{1}{2}\ln 2=\ln 2$, $D(2)=F(2)-2F(3/2)+F(1)=2\ln 2-3\ln(3/2)$, and the sum over prime powers is empty. The numerator is $\ln 2+\ln 2-\frac{3}{2}\ln(3/2)$; dividing by $\ell=1/2$ gives $4\ln 2-3\ln(3/2)\approx2.7726-1.2164=1.5562$. With $\Gamma_0=\gamma+\ln(2\pi)\approx0.5772+1.8379=2.4151$, $K_{+1}(2)\approx-2.4151+1.5562=-0.8589$. For $T=3$, $q=1/3$ and $\ell=2/3$: $-F(q)-F(\ell)=\frac{1}{3}\ln 3-\frac{2}{3}\ln(2/3)\approx0.6365$; $D(3)=2\ln 2-\frac{8}{3}\ln(4/3)+\frac{2}{3}\ln(2/3)\approx0.3488$, contributing $-D(3)/2\approx-0.1744$ for $\epsilon=-1$; the only prime power is $2$, contributing $2(\ln 2)(\frac{1}{2}-\frac{1}{3})=\frac{1}{3}\ln 2\approx0.2310$. The numerator is about $0.6931$, dividing by $2/3$ gives $1.0397$, and $K_{-1}(3)\approx-1.3754$.

> Check: Verify Lemma 4.2 directly for $n=2$ and $n=4$.

> Solution: $n=2$: $q_0=2t-a$, $q_1=2t$, $q_2=2t+a$, and the coefficients $2i-n$ are $-2,0,2$, so the sum is $-2(2t-a)+2(2t+a)=4a$; the formula gives $a\cdot2\cdot3\cdot4/6=4a$. $n=4$: the coefficients are $-4,-2,0,2,4$, the common term $4t$ is multiplied by their sum $0$, and what remains is $\frac{a}{2}\sum(2i-4)^2=\frac{a}{2}(16+4+0+4+16)=20a$; the formula gives $a\cdot4\cdot5\cdot6/6=20a$.

> Check: Corollary 5.1 concerns unramified places only. By Proposition 2.5, at an unramified place where $x$ is a unit ($m=0$) the contribution is zero. Use the golden ratio to show that this fails at a ramified place.

> Solution: At an unramified place with $m=0$, $c_v=d_v=0$ and $b_T(0,0)=0$, so the contribution vanishes. The golden ratio $x$ is a unit at every finite place, but $5$ ramifies in $\mathbb{Q}(\sqrt5)$, and by Example 3.2 of [Two-layer local quantities and spectral height](#/read/spectral-height-def) there $c_v=0$, $d_v=-(\ln 5)/2$ and $n_v=1$, so the contribution is $b_T(0,d_v)=d_v\approx-0.805$. A unit at a ramified place can contribute a negative amount; this is where the negative left side in Example 2.1 comes from.
