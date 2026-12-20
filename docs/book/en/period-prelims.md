# Periods

This chapter defines algebraic independence and transcendence degree and states the classical transcendence theorems and Schanuel's conjecture. It then uses a two-dimensional example to set up the basic objects of period theory: relative homology, algebraic de Rham classes, the period matrix and the comparison isomorphism, the monodromy group, and the Hodge filtration. The example is the cohomology of the multiplicative group relative to the two points $\{1,2\}$, whose periods are $\ln 2$ and $2\pi i$. The main results are: the ratio of $\ln 2$ and $2\pi i$ is transcendental (Example 2.7); if Schanuel's conjecture holds, the two are algebraically independent (Proposition 2.9); the monodromy group of the example fixes $2\pi i$ and translates $\ln 2$ (Proposition 4.2). The chapter does not depend on earlier chapters. Throughout, $L=\ln 2$ and $T=2\pi i$.

## Algebraic independence and transcendence degree

This section defines algebraic numbers, algebraic independence and transcendence degree, and proves that $L$ and $T$ are linearly independent over $\mathbb{Q}$.

**Definition 1.1 (algebraic independence and transcendence degree).** A complex number $x$ is an algebraic number if it is a root of a nonzero polynomial with rational coefficients, and a transcendental number otherwise. Let $k\subseteq K$ be a field extension. Elements $x_1,\dots,x_m$ of $K$ are algebraically independent over $k$ if there is no nonzero polynomial $P\in k[X_1,\dots,X_m]$ with $P(x_1,\dots,x_m)=0$. The largest number of elements of a subset of $K$ algebraically independent over $k$ is the transcendence degree of $K$ over $k$, written $\operatorname{trdeg}_k K$.

**Lemma 1.2.** If $K=k(x_1,\dots,x_m)$, then $\operatorname{trdeg}_kK\le m$, with equality if and only if $x_1,\dots,x_m$ are algebraically independent over $k$.

This is a standard fact of field theory: every generating tuple contains a transcendence basis, and all transcendence bases have the same number of elements. For a proof see Lang, *Algebra*, Chapter VIII, §1.

**Proposition 1.3.** $L$ and $T$ are linearly independent over $\mathbb{Q}$.

*Proof.* Suppose $mL+nT=0$ with $m,n\in \mathbb{Q}$. $L$ is a nonzero real number and $T$ a nonzero purely imaginary number. Taking real parts gives $mL=0$, so $m=0$; taking imaginary parts gives $n\cdot 2\pi=0$, so $n=0$. ∎

**Remark 1.4.** Linear independence is much weaker than algebraic independence. For example, $L$ is transcendental (Corollary 2.5), so $L$ and $L^2$ are linearly independent over $\mathbb{Q}$, yet they satisfy the nonzero polynomial relation $X^2-Y=0$.

**Example 1.5.** Let $t$ be an indeterminate and $K=\mathbb{Q}(t)$ the field of rational functions. $t$ satisfies no nonzero polynomial with rational coefficients, so by Lemma 1.2 (with $m=1$), $\operatorname{trdeg}_{\mathbb{Q}}K=1$. The tuple $(t,t^2+1)$ also generates $K$, but the polynomial $P(X,Y)=Y-X^2-1$ satisfies $P(t,t^2+1)=0$, so these two elements are not algebraically independent, and Lemma 1.2 (with $m=2$) gives $\operatorname{trdeg}_{\mathbb{Q}}K<2$, consistent with the value 1 above. Also $\sqrt{2}$ is a root of $X^2-2$, so $\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(\sqrt{2})=0$.

## Classical transcendence theorems

This section states the Lindemann–Weierstrass theorem, the Gelfond–Schneider theorem, Baker's theorem and Schanuel's conjecture, and derives their consequences for $L$ and $T$.

**Theorem 2.1 (Lindemann–Weierstrass theorem).** If algebraic numbers $\alpha_1,\dots,\alpha_n$ are linearly independent over $\mathbb{Q}$, then $e^{\alpha_1},\dots,e^{\alpha_n}$ are algebraically independent over $\mathbb{Q}$.

This is classical (Lindemann 1882; Weierstrass 1885) and is not proved here.

**Corollary 2.2.** $e$ and $\pi$ are transcendental.

*Proof.* Taking $n=1$ and $\alpha_1=1$ shows that $e$ is transcendental (Hermite's theorem of 1873). If $\pi$ were algebraic, $i\pi$ would be a nonzero algebraic number, and by Theorem 2.1 $e^{i\pi}$ would be transcendental; but $e^{i\pi}=-1$, a contradiction. ∎

**Theorem 2.3 (Gelfond–Schneider theorem).** Let $a,b$ be algebraic numbers with $a\ne0,1$ and $b$ not rational. Then every value of $a^b$ is transcendental.

This is classical (Gelfond 1934; Schneider 1934) and is not proved here.

**Theorem 2.4 (Baker's theorem).** Let $\alpha_1,\dots,\alpha_n$ be nonzero algebraic numbers and $\log \alpha_1,\dots,\log \alpha_n$ some values of their logarithms, linearly independent over $\mathbb{Q}$. Then $1,\log \alpha_1,\dots,\log \alpha_n$ are linearly independent over the field $\overline{\mathbb{Q}}$ of all algebraic numbers.

This is classical (Baker 1966) and is not proved here. Theorem 2.3 is the special case $n=2$.

**Corollary 2.5.** $L$ is transcendental.

*Proof.* Take $n=1$, $\alpha_1=2$ and $\log \alpha_1=L\ne0$. By Theorem 2.4, $1,L$ are linearly independent over $\overline{\mathbb{Q}}$, that is, $L$ is not algebraic. ∎

**Corollary 2.6.** $\ln 3/\ln 2$ is transcendental.

*Proof.* If $b=\ln 3/\ln 2$ were a rational number $u/v$, then $3^v=2^u$, contradicting unique factorization. If $b$ were an algebraic irrational number, Theorem 2.3 would make $2^b=3$ transcendental, a contradiction. ∎

**Example 2.7.** $L/T$ is transcendental.

*Proof.* Take $\alpha_1=2$, $\alpha_2=1$ with logarithm values $\log \alpha_1=L$ and $\log \alpha_2=T$. By Proposition 1.3 these are linearly independent over $\mathbb{Q}$, and by Theorem 2.4, $1,L,T$ are linearly independent over $\overline{\mathbb{Q}}$. If $L/T=\beta$ were algebraic, $L-\beta T=0$ would be a nontrivial $\overline{\mathbb{Q}}$-linear relation, a contradiction. ∎

**Conjecture 2.8 (Schanuel's conjecture).** For any $z=(z_1,\dots,z_m)\in \mathbb{C}^m$, let $r(z)$ be the dimension of the $\mathbb{Q}$-vector space spanned by $z_1,\dots,z_m$. Then the transcendence degree of $\mathbb{Q}(z_1,\dots,z_m,e^{z_1},\dots,e^{z_m})$ over $\mathbb{Q}$ is at least $r(z)$.

The conjecture is due to Schanuel; see Lang's *Introduction to Transcendental Numbers* of 1966. When $z_1,\dots,z_m$ are all algebraic it implies Theorem 2.1. Taking $z=(1,i\pi)$, it implies that $e$ and $\pi$ are algebraically independent, which is currently unknown.

**Proposition 2.9.** If Conjecture 2.8 holds, then

$$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(L,T)=2$$

that is, $L$ and $T$ are algebraically independent over $\mathbb{Q}$.

*Proof.* Take $z=(L,T)$. By Proposition 1.3, $r(z)=2$. The exponentials are $e^L=2$ and $e^T=1$, both rational, so $\mathbb{Q}(z,e^z)=\mathbb{Q}(L,T)$. By Conjecture 2.8 its transcendence degree is at least 2; by Lemma 1.2 it is at most 2. ∎

**Remark 2.10.** A single polynomial such as $L^2+LT+3T^2=0$ can be excluded by direct computation. Under Conjecture 2.8, Proposition 2.9 excludes all nonzero polynomial relations with rational coefficients at once. Chapter 18 returns to algebraic relations between $L$ and $T$.

**Example 2.11.** We exclude $L^2+LT+3T^2=0$ as in Remark 2.10. Numerically $L\approx0.693147$ and $T=2\pi i\approx6.283185i$. Then $L^2\approx0.480453$, $LT\approx4.355172i$ and $3T^2=-12\pi^2\approx-118.435253$. The sum has real part about $-117.954800$ and imaginary part about $4.355172$, so it is not zero. Exactly, the imaginary part equals $2\pi L$, which is nonzero since $L\ne0$.

## Periods and period matrices

This section defines periods, defines the two-dimensional Betti and de Rham spaces of the multiplicative group relative to two points, computes the period matrix, and states the comparison isomorphism.

**Definition 3.1 (period).** A complex number is a period if its real and imaginary parts are values of absolutely convergent integrals of rational functions with rational coefficients over domains of $\mathbb{R}^n$ defined by polynomial inequalities with rational coefficients.

This definition is due to Kontsevich and Zagier (2001). The periods form a countable ring containing all algebraic numbers. For example $L=∫_1^2dx/x$, $\pi$ is the area of the unit disc $x^2+y^2\le1$, and the imaginary part $2\pi$ of $T=2\pi i$ is also a period.

**Definition 3.2 (relative homology).** The complex points of the multiplicative group $\mathrm{G}_m$ form $X=\mathbb{C}^{\times}$. Let $D=\{1,2\}$. Let $\gamma$ be the path along the positive real axis from 1 to 2 and $\delta$ the loop going once counterclockwise around the origin. $\gamma$ is not closed, but its boundary $[2]-[1]$ lies in $D$, so $\gamma$ defines a class in the relative homology $H_1(X,D)$. Homology in this section has rational coefficients.

**Proposition 3.3.** The long exact sequence of the pair $(X,D)$ gives the short exact sequence

$$0\to H_1(X)\to H_1(X,D)\to \operatorname{ker}(H_0(D)\to H_0(X))\to 0$$

whose left term is generated by $\delta$ and whose right term is generated by $[2]-[1]$. Hence $H_1(X,D)$ is two-dimensional with basis $(\gamma,\delta)$.

*Proof.* $D$ consists of two points, so $H_1(D)=0$ and $H_1(X)\to H_1(X,D)$ is injective. The image of the connecting map $H_1(X,D)\to H_0(D)$ is the kernel of $H_0(D)\to H_0(X)$. $X$ is connected, $H_0(X)=\mathbb{Q}$, and $H_0(D)=\mathbb{Q}^2$ maps onto $\mathbb{Q}$ with kernel generated by $[2]-[1]$. $H_1(\mathbb{C}^{\times})$ is generated by $\delta$. The boundary of $\gamma$ is $[2]-[1]$, so $\gamma$ lifts the generator on the right, and $(\gamma,\delta)$ is a basis of the middle space. ∎

A class in the dual Betti cohomology $H^1(X,D)$ is determined by its values on $\gamma$ and $\delta$.

**Definition 3.4 (de Rham class and period matrix).** On the algebraic de Rham cohomology side take the relative classes $[du]$ and $[du/u]$. Integrating each class over each path, with paths indexing rows and forms indexing columns, gives the period matrix $M$ of this example.

| Path | Integral of $du$ | Integral of $du/u$ |
|---|---|---|
| $\gamma$ | $2-1=1$ | $L$ |
| $\delta$ | $0$ | $T$ |

**Remark 3.5.** $du$ has the primitive $u$, but $u$ takes different values at 1 and 2, and no constant can be subtracted to make it vanish at both ends. So $du$ gives a nonzero class in relative cohomology, and its integral 1 over $\gamma$ is exactly this boundary contribution.

**Proposition 3.6.** $\det M=T\ne0$. Hence $[du]$ and $[du/u]$ are linearly independent.

*Proof.* The determinant is $1\cdot T-L\cdot 0=T$. If $a[du]+b[du/u]=0$, its integrals over $\gamma$ and $\delta$ vanish, that is $a+bL=0$ and $bT=0$. Since $T\ne0$ we get $b=0$ and then $a=0$. ∎

**Theorem 3.7 (comparison isomorphism).** After extending both sides to complex coefficients, integration gives an isomorphism from de Rham cohomology to Betti cohomology. In this example, $a\,du+b\,du/u$ maps to the class taking the values $(a+bL,bT)$ on $(\gamma,\delta)$.

This is classical (Grothendieck's algebraic de Rham theorem and its relative form). If the comparison map in the opposite direction, from Betti to de Rham, is written $c$, then $M=c^{-1}$. Compare [Brown, *Notes on motivic periods*, §5.3, equation (5.2)](https://arxiv.org/pdf/1512.06410#page=27). The entries of the period matrix are periods in the sense of Definition 3.1.

## The monodromy group

This section lets the endpoint move, computes the action of continuation along loops on path classes and periods, and defines the monodromy group.

**Definition 4.1 (moving endpoint).** Replace the endpoint 2 by a variable $y\in \mathbb{C}\setminus\{0,1\}$ and take $D_y=\{1,y\}$. Near $y=2$ take the local branch $\ell(y)=\log y$ with $\ell(2)=L$. Replace the form of the first column by $du/(y-1)$, whose integral over any path from 1 to $y$ equals 1.

**Proposition 4.2.** After the endpoint travels once around the circle $y=2\exp(2\pi i t)$, $0\le t\le1$, the path class changes from $\gamma$ to $\gamma+\delta$, the second row of the matrix is added to the first, and $L$ becomes $L+T$. After $k$ turns,

$$\gamma \mapsto \gamma+k\delta,\qquad \delta \mapsto \delta,\qquad L\mapsto L+kT$$

*Proof.* Continue the path along the motion of the endpoint. When the endpoint returns to 2, the resulting path is homotopic to $\gamma$ followed by one turn around the origin on the circle of radius 2, which is homologous to $\delta$ in $X$. So the new path class is $\gamma+\delta$. The integral of $du/u$ over $\delta$ is $T$, so $L$ becomes $L+T$; the integrals of $du/(y-1)$ over the two paths remain 1 and 0. $\delta$ is closed and unaffected by the motion of the endpoint. Induction on $k$ gives the rest. ∎

**Definition 4.3 (monodromy group).** Continuation along loops in the base based at $y=2$ induces linear transformations of the relative path classes; the group they form is the monodromy group of the family. Lifting the endpoint to the covering space that records winding numbers gives the logarithm a single-valued branch.

**Corollary 4.4.** The monodromy group of the example consists of the translations of Proposition 4.2; it fixes $\delta$ and hence the period $T$.

*Proof.* After continuation along a loop, the new path differs from $\gamma$ by the loop traced by the endpoint $y$; in $X=\mathbb{C}^{\times}$ this loop is homologous to $k\delta$, where $k$ is its winding number around the origin, and winding around the point 1 is null-homologous in $X$. So every loop acts by $\gamma \mapsto \gamma+k\delta$ and $\delta \mapsto \delta$; for $k=1$ this is Proposition 4.2. ∎

**Remark 4.5.** A polynomial relation holding for all $y$ in an open set still holds after continuation along loops, which yields further relations. A relation holding only at the single point $y=2$ is out of reach of the identity theorem. Passing from a numerical relation at one point to relations along a whole orbit needs arithmetic input; see Chapter 18.

**Example 4.6.** Let the endpoint go once around the circle $y=\frac{3}{2}+\frac{1}{2}\exp(2\pi it)$, $0\le t\le1$. This circle starts at $y=2$ and winds once around the point 1 but not around the origin, so $k=0$ by the proof of Corollary 4.4: the path class, $L$ and the period matrix are unchanged, and $\ell(y)$ continued along the circle returns to $L$. If instead the endpoint goes once around $y=2\exp(-2\pi it)$, then $k=-1$, $L$ becomes $L-T\approx0.693147-6.283185i$, and the rows of the period matrix become $(1,L-T)$ and $(0,T)$.

## The Hodge filtration

This section defines Hodge structures and mixed Hodge structures, states the Hodge filtration of the example, identifies the corresponding line in Betti coordinates, and checks Griffiths transversality in the two-step case.

**Definition 5.1 (Hodge structure).** A (pure) Hodge structure of weight $n$ is a finite-dimensional $\mathbb{Q}$-vector space $V$ with a decomposition $V_{\mathbb{C}}=\bigoplus_{p+q=n}V^{p,q}$ such that $V^{q,p}$ is the complex conjugate of $V^{p,q}$. Its Hodge filtration is the decreasing filtration $F^p=\bigoplus_{p'\ge p}V^{p',n-p'}$. A mixed Hodge structure is an increasing weight filtration $W_{•}$ on $V$ and a decreasing filtration $F^{•}$ on $V_{\mathbb{C}}$ such that $F$ induces a Hodge structure of weight $n$ on each quotient $W_n/W_{n-1}$.

This definition is due to Deligne (1971).

**Definition 5.2 (logarithmic form).** A meromorphic 1-form on the projective line has logarithmic poles at $0$ and $\infty$ if it has at most simple poles at these two points and is holomorphic elsewhere.

**Proposition 5.3.** On the projective line, the global 1-forms with logarithmic poles at $0$ and $\infty$ are exactly the constant multiples of $du/u$. With $v=1/u$,

$$du/u=-dv/v,\qquad du=-dv/v^2$$

so $du/u$ qualifies, while $du$ has a double pole at infinity.

*Proof.* Such a form is holomorphic on $\mathbb{C}^{\times}$; write it $f(u)\,du$ with $f$ a Laurent polynomial $\sum_n a_nu^n$ (it has at most poles at 0 and $\infty$). At most a simple pole at 0 requires $a_n=0$ for $n<-1$. Since $u^n\,du=-v^{-n-2}\,dv$, at most a simple pole at $\infty$ requires $n+2\le1$, that is $a_n=0$ for $n>-1$. Only $a_{-1}u^{-1}\,du$ remains. The two explicit formulas follow from $u=1/v$ and $du=-dv/v^2$. ∎

**Theorem 5.4 (Deligne).** The relative cohomology $V$ of the example carries a mixed Hodge structure with Hodge filtration $F^0=V$, $F^1=\mathbb{C}\cdot[du/u]$, $F^2=0$. The boundary class contributes weight 0, and the class of the loop in the quotient contributes weight 2.

This is classical (Deligne, *Théorie de Hodge II*) and is not proved here.

**Corollary 5.5.** In the Betti coordinates $(\gamma,\delta)$, $F^1$ is the line $\mathbb{C}\cdot(L,T)$ spanned by the second column of the period matrix.

*Proof.* By Theorem 5.4, $F^1$ is spanned by $[du/u]$; by Theorem 3.7 it maps to the class taking the values $(L,T)$ on $(\gamma,\delta)$. ∎

**Proposition 5.6 (transversality in the two-step case).** As the endpoint moves, $F^1$ is spanned by $(\ell(y),T)$ in a locally fixed Betti basis. Its derivative $(1/y,0)$ is not on this line but lies in $F^0$.

*Proof.* $\ell'(y)=1/y$, and $T$ does not depend on $y$. If $(1/y,0)=\lambda(\ell(y),T)$, then $T\ne0$ gives $\lambda=0$, contradicting $1/y\ne0$. $F^0$ is the whole space, so the derivative lies in $F^0$. ∎

**Remark 5.7.** General Griffiths transversality requires that differentiation along the flat connection lowers the filtration by at most one step. In this example $F^0$ is the whole space, so this condition by itself excludes no algebraic relation. For the origin of the filtration see the logarithmic complex in [Deligne, *Théorie de Hodge II*, §3.2](https://www.numdam.org/item/PMIHES_1971__40__5_0/).

**Example 5.8.** At $y=2$, $F^1$ is the line $\mathbb{C}\cdot(L,T)\approx \mathbb{C}\cdot(0.693147,6.283185i)$. It contains no nonzero vector of $\mathbb{Q}^2$: if $\lambda(L,T)=(a,b)$ with rational $a,b$ not both zero, then for $b\ne0$ the ratio $L/T=a/b$ would be rational, contradicting Example 2.7; for $b=0$ we get $\lambda T=0$, so $\lambda=0$ and $a=0$, a contradiction. So the Hodge filtration of this example cannot be defined by rational equations in rational Betti coordinates.

## Exercises

> Check: Would adjoining $\ln 4$ raise the Schanuel lower bound to 3? What about adjoining $\ln 3$ instead?

> Solution: The first choice cannot work because $\ln 4=2L$. The second works. Taking imaginary parts eliminates $T$. Clearing denominators in the remaining rational relation and exponentiating gives $2^m3^n=1$, forcing $m=n=0$. The new exponential remains algebraic.

> Check: Which combination evaluates to 0 on $\gamma$ and 1 on $\delta$? Over what field did we solve the problem?

> Solution: Solving $bT=1$ and $a+bL=0$ gives $(du/u-L\,du)/T$. We used complex coefficients. The comparison theorem makes no promise of a rational change of basis between the two rational structures.

> Check: Use Theorem 2.3 to show that $e^\pi$ is transcendental.

> Solution: $e^\pi=e^{-i\cdot i\pi}=(-1)^{-i}$; take $a=-1$ and $b=-i$. $a$ is an algebraic number other than $0,1$, and $b$ is algebraic and not rational, so $e^\pi$, a value of $(-1)^{-i}$, is transcendental.

> Check: What is the determinant of the period matrix after the endpoint has turned $k$ times?

> Solution: The new matrix has rows $(1,L+kT)$ and $(0,T)$, so the determinant is still $T$. Adding $k$ times the second row to the first does not change the determinant, in agreement with $T$ being fixed in Corollary 4.4.

> Check: Compute the inverse of the period matrix $M$ and give the numerical values of its entries.

> Solution: $M$ has rows $(1,L)$ and $(0,T)$, and $M^{-1}$ has rows $(1,-L/T)$ and $(0,1/T)$. Numerically $-L/T=iL/(2\pi)\approx0.110318i$ and $1/T=-i/(2\pi)\approx-0.159155i$. By the comment after Theorem 3.7, this is the matrix of the comparison map $c$ in the chosen bases.

> Check: Following the proof of Proposition 5.3, decide which terms of the form $(u^{-2}+u^{-1}+u)\,du$ qualify.

> Solution: $u^{-2}\,du$ has a pole of order two at 0 and does not qualify. $u\,du=-v^{-3}\,dv$ has a pole of order three at $\infty$ and does not qualify. $u^{-1}\,du=-v^{-1}\,dv$ has at most simple poles at both points and qualifies. So only the term $u^{-1}\,du$ survives, in agreement with Proposition 5.3.

> Check: Theorem 2.3 requires $b$ not to be rational. Without this condition, take $a=4$ and $b=1/2$. Does the conclusion still hold?

> Solution: No. The two values of $4^{1/2}$ are $2$ and $-2$, both algebraic. The proof of Corollary 2.6 deals with exactly this: it first excludes rational $b$ by unique factorization and only then applies Theorem 2.3 to algebraic irrational $b$.

> Check: Theorem 2.1 requires $\alpha_1,\dots,\alpha_n$ to be linearly independent over $\mathbb{Q}$. Without this condition, take $\alpha_1=1$ and $\alpha_2=2$. Does the conclusion still hold?

> Solution: No. $2\alpha_1-\alpha_2=0$, and $e^{\alpha_1}=e$, $e^{\alpha_2}=e^2$ satisfy the nonzero polynomial relation $Y-X^2=0$, so they are not algebraically independent. This is the same situation as $L$ and $L^2$ in Remark 1.4.
