# Tensor prices in other fields

This chapter collects six results outside number theory and complexity that use tensor prices or adelic comparison: two on cluster algebras, one on gradient descent in convex optimization, one on Diophantine quadruples and two on truncated Vojta inequalities. For each, the chapter states which step of the proof tensor geometry carries, or whether it supplies only an analogy or motivation. Tensors, restrictions, spectral points and prices are in [Chapter 1](#/read/tensors), [Chapter 2](#/read/asymptotic-spectrum) and [Chapter 8](#/read/placements-prices), the Euclidean price theorem is in [Chapter 9](#/read/euclidean-price-theorem), two-layer local quantities and the spectral height inequality are in [Chapter 16](#/read/spectral-height-def) and [Chapter 17](#/read/absolute-height-inequality), and truncated Vojta inequalities are in Section 2 of [Chapter 19](#/read/vojta-abc).

## Preliminaries

**Definition 1.1 (role of tensor geometry in a proof).** For the proof of a theorem, the role of tensor geometry is described by one of three cases. (1) Load-bearing: removing the tensor-geometric input leaves a step of the proof that the paper does not supply by other means. (2) Auxiliary: tensor geometry gives an estimate or identity for which the paper also gives a proof without it, or which can be replaced by an elementary argument. (3) Interpretive: quantities of tensor geometry equal or correspond to quantities in the proof, but the main proof does not pass through this correspondence.

**Lemma 1.2 (rank loss and determinants).** Let $T$ be a $2\times n$ integer matrix, $M$ one of its non-zero $2\times 2$ minors, and $s_p$ the loss of rank of $T$ modulo a prime $p$ relative to its rank over $\mathbb{Q}$. Then $\sum_p s_p\log p\le \log\mathrm{abs}(M)\le 2\log‖T‖_F$, where $‖T‖_F$ is the Frobenius norm.

*Proof.* If the rank drops modulo $p$, then $p$ divides every $2\times2$ minor of $T$, in particular $M$; the rank drops by at most 2, and a drop of $s_p$ gives $p^{s_p}$ dividing $M$ (for $s_p=2$, $T$ vanishes modulo $p$ and $p^2$ divides every minor). So $\prod_pp^{s_p}\le \mathrm{abs}(M)$. By Hadamard's inequality, $\mathrm{abs}(M)$ is at most the product of the two row norms, hence at most $‖T‖_F^2$. ∎

Lemma 1.2 is the simplest case of adelic comparison, for $2\times n$ matrices. Section 2 uses only this.

## Sign-coherence of c-vectors

**Problem.** For every skew-symmetrizable matrix $B$ and every mutation sequence starting from a seed with principal coefficients, prove that each column of the $C$-matrix (a c-vector) is non-zero and has entries of one sign.

**Definitions needed.** Let $B$ be an $n\times n$ integer matrix for which some diagonal matrix $D$ with positive integer entries makes $DB$ skew-symmetric. Mutating from the principal-coefficient seed along the $n$-regular tree gives at each vertex $t$ a $C$-matrix $C_t$ and a $G$-matrix $G_t$. The Fomin–Zelevinsky conjecture: every column of $C_t$ is non-zero, and its entries are all non-negative or all non-positive.

**Theorem 2.1 (sign-coherence) (preprint theorem).** For every skew-symmetrizable matrix $B$, the Fomin–Zelevinsky sign-coherence conjecture holds. Moreover, the $C$-matrix at every seed of a principal-coefficient pattern is unimodular.

*Sketch of proof.*

1. Induction on the length of mutation. On the initial cluster take the log-canonical Poisson bracket whose coefficient matrix is the block matrix $\Lambda$ with zero upper-left block, upper-right block $-D$, lower-left block $D$ and lower-right block $B^{\mathrm{T}}D$.
2. Use the separation formula $X_j=x^{g_j}F_j(ŷ)$ with $F_j(0)=1$. Mutable cluster variables of one seed Poisson-commute, which gives $C^{\mathrm{T}}DG=D$, that is, $C^{-1}=D^{-1}G^{\mathrm{T}}D$; this gives unimodularity.
3. Gauss initial forms of the $F$-polynomials give a $2\times n$ integer matrix $T$. For all but finitely many primes the $2\times2$ minors of $T$ vanish modulo $p$; Lemma 1.2 shows that a non-zero minor is divisible by only finitely many primes, so the minors vanish in $\mathbb{Z}$. This gives sign-coherence of the rows of $G$. The paper notes that this rank test can also be done directly over $\mathbb{Q}$.
4. The finite-length tropical duality $C^{-}(t,s)=C(s,t)^{-1}$ (Nakanishi–Zelevinsky) turns row signs of $G$ into column signs of $C$.

By Definition 1.1, tensor geometry is auxiliary here: its only input is Lemma 1.2, which the paper proves in full and notes can be replaced by an elementary argument.

**Conditions and verification.** Theorem 2.1 does not depend on unrefereed preprints; the paper cites Sections A.3 and A.4 of the simultaneous adelic comparison preprint as the source of Lemma 1.2 and proves it itself. The paper states that it was generated entirely by AI and has not been checked by any human. There is no Lean formalization. The sign-coherence conjecture had been proved earlier by Gross, Hacking, Keel and Kontsevich with scattering diagrams; the paper gives a different proof.

**Source.** Qiyue Tang, Hexagon 2612.03299v1, 2026-12-17, [https://hexagonmath.org/2612.03299v1](https://hexagonmath.org/2612.03299v1).

## Linear independence of cluster monomials

**Problem.** Prove that distinct cluster monomials of a cluster algebra are linearly independent over the group ring of the coefficient semifield.

**Definitions needed.** A cluster monomial is a monomial in the cluster variables of one seed. $\mathbb{P}$ is a semifield and $\mathbb{Z}\mathbb{P}$ is the integral group ring of its multiplicative group.

**Theorem 3.1 (linear independence) (preprint theorem).** For every skew-symmetrizable exchange matrix and every coefficient semifield $\mathbb{P}$, distinct cluster monomials are linearly independent over $\mathbb{Z}\mathbb{P}$.

**Theorem 3.2 (stable separation) (preprint theorem).** For exchange matrices without isolated mutable directions, the stable separation property defined in the paper holds. The paper uses a budget $W_k$ on the unit square and the tensor $Y_m=D_{13}(m)\otimes D_{24}(m)$ to obtain $W_k(Θ+E)\ge m^\rho-4bm^\kappa-d_\Omega-W_k(E)$, where $\rho=\sqrt{2}$, $\kappa=1+1/(2\sqrt{2})$, and $b,d_\Omega$ are constants defined in the paper.

*Sketch of proof.*

1. Theorem 3.1. For the ratio $S_\nu=U_\nu/U_0$ of two cluster monomials, $R_\nu=1/S_\nu$ is a Laurent polynomial in two charts. The paper introduces a chart-independent Cartier operator and proves a Cartier separation lemma: the constant term vanishes. Reduction modulo large primes gives linear independence. Tensor geometry is not used here.
2. Theorem 3.2. The paper proves $W_k(Y_m)=m^\rho$ for every finite field $k$ of characteristic two. Two wires give the upper bound. For the lower bound, any decomposition is lifted to an integral polynomial tensor, evaluated at complex points, combined with polynomial interpolation on tensor powers, and fed into the integral stability proposition at the square: $\mathcal{P}(A)\ge 2\rho\log m-2h_2(\alpha)/(1-\alpha)$ with $\alpha=\log(1+3‖L‖_F/m)<\frac{1}{2}$. To prove this proposition the paper cites the theorem "Euclidean flats for modular comparison" of [arithmetic tensor geometry](#/papers/382-1) with its dyadic comparison.

By Definition 1.1, tensor geometry carries no step of Theorem 3.1; for Theorem 3.2 it is load-bearing, since without this lower bound the budget inequality has no other proof.

**Conditions and verification.** Theorem 3.2 assumes the theorem "Euclidean flats for modular comparison" of [382-1](#/papers/382-1), which is unrefereed. Theorem 3.1 does not depend on it. The paper states that it was generated entirely by AI and has not been checked by a human. There is no Lean formalization.

**Source.** Qiyue Tang, Hexagon 2612.03326v1, 2026-12-17, [https://hexagonmath.org/2612.03326v1](https://hexagonmath.org/2612.03326v1).

## Entropy rigidity of gradient descent at the silver rate

**Problem.** For predetermined non-negative steps, the optimal worst-case rate of gradient descent on smooth convex functions is $n^{-p}$ with $p=\log_2(1+\sqrt{2})$. Prove that step sequences attaining this rate approximately repeat the proportions of the silver schedule under recursive splitting.

**Definitions needed.** Let $f$ be convex and $L$-smooth on $\mathbb{R}^d$ with minimizer $x_*$. For $h=(h_1,\ldots,h_n)\in[0,\infty)^n$ let $x_i=x_{i-1}-\frac{h_i}{L}∇ f(x_{i-1})$ and

$$E_n(h)=\sup\frac{2(f(x_n)-f(x_*))}{L‖x_0-x_*‖^2},$$

the supremum taken over all dimensions, all such $f,x_*$ and all $x_0\ne x_*$. Put $\rho=1+\sqrt{2}$, $p=\log_2\rho$, $\nu=1/p$. A block is a contiguous sublist of $h$, with scale $W(I)=1+\sum_{i\in I}h_i$. The split tree has the whole list as root; in each non-empty block the largest entry (leftmost on ties) is removed, and the left and right parts are the children. At the removed entry $i$ write $X_i,Y_i$ for the child scales; for $h_i>1$ put $e_i=h_i-1$ and

$$Q_i=\frac{(X_i,Y_i,e_i)}{X_i+Y_i+e_i},\qquad Q_*=(\rho^{-1},\rho^{-1},\rho^{-2}).$$

Let $Z(h)=\sum_{h_i>1}e_i^\nu$, and let the random variable $V$ take the value $i$ with probability $e_i^\nu/Z(h)$. $D_{\mathrm{KL}}(P‖Q)=\sum_aP_a\log_2(P_a/Q_a)$. $L_k(V)$ is the minimum of 1 and the sum of the relative entropies at $V$ and its first $k-1$ ancestors.

**Lemma 4.1 (entropy per cell).** For rows tiled by three tiles of lengths $1,1,2$ (written $0$, $1$, $01$), the distribution $P$ of the first tile satisfies $p-\frac{H(P)}{1+P_{01}}=\frac{D_{\mathrm{KL}}(P‖Q_*)}{1+P_{01}}$, where $H$ is entropy to base 2. In particular, $Q_*$ is the unique distribution maximizing entropy per cell.

*Proof.* $2\cdot2^{-p}+2^{-2p}=2\rho^{-1}+\rho^{-2}=1$, so $Q_*$ is a probability distribution, and $-\log_2Q_*$ equals $p,p,2p$ on the three tiles. Hence $D_{\mathrm{KL}}(P‖Q_*)=-H(P)+p(P_0+P_1+2P_{01})=-H(P)+p(1+P_{01})$. Dividing by $1+P_{01}$ gives the identity. Relative entropy is non-negative and vanishes only at $P=Q_*$. ∎

**Theorem 4.2 (entropy rigidity) (preprint theorem).** Fix $A>0$. If $E_n(h)\le An^{-p}$, then $\sum_{h_i>1}e_i^\nu D_{\mathrm{KL}}(Q_i‖Q_*)≲_A n$, and $Z(h)≍_A n\ln n$ for all sufficiently large $n$. Hence $\mathbb{E}\,D_{\mathrm{KL}}(Q_V‖Q_*)≲_A 1/\ln n$, and this order is sharp.

**Theorem 4.3 (successive splits) (preprint theorem).** Under the hypotheses of Theorem 4.2, for all sufficiently large $n$ and every $k\ge1$, $\mathbb{E}\,L_k(V)≲_A k/\ln n$.

*Sketch of proof.*

1. The key to the upper side is a covering inequality: the error is at least a constant times the negative $p$-th power of a weighted sum attached to the splits. The paper adapts the scalar comparison and four-gradient construction of Jeong and Hong, keeping the loss at each split and allowing a prescribed set of cuts; the appendices prove the case of non-negative steps. This step is analytic and does not use tensor geometry.
2. The covering inequality and $E_n(h)\le An^{-p}$ give the $O(n)$ bound on the weighted sum of relative entropies; $Z(h)≍ n\ln n$ comes from the two sides of the same estimate.
3. Sharpness: joining two silver schedules $H_k$ and $H_{k+1}$ gives examples of order $1/\ln n$.
4. The paper also proves an identity: in two-site adelic comparison, the difference of bit costs for prescribing the split proportions equals $\sum_i\pi_iD_{\mathrm{KL}}(Q_i‖Q_*)$; it uses stability of the rank of diagonal tensors (Hadamard's inequality gives rank at least $(1-o(1))D$), proved in the paper.

By Definition 1.1, tensor geometry is interpretive here: step 4 identifies the quantity of Theorem 4.2 with a difference of tensor costs, while the proofs of Theorems 4.2 and 4.3 go through steps 1 and 2 and not through this identification.

**Conditions and verification.** Theorems 4.2 and 4.3 do not depend on tensor-geometry preprints; step 1 relies on the lower-bound construction of Jeong and Hong, which the paper reproves for non-negative steps. The paper states that parts were checked by a human. There is no Lean formalization.

**Source.** Xiaoyu Li, Hexagon 2612.03862v1, 2026-12-18, [https://hexagonmath.org/2612.03862v1](https://hexagonmath.org/2612.03862v1).

## Regularity of Diophantine quadruples

**Problem.** A set $\{a,b,c,d\}$ of positive integers is a Diophantine quadruple if the product of any two of its elements plus one is a perfect square. The regularity conjecture asserts that for $a<b<c<d$

$$d=a+b+c+2abc+2\sqrt{(ab+1)(ac+1)(bc+1)}.$$

**Theorem 5.1 (regularity) (preprint theorem).** Assume the local comparison Lemma 2.7 and the spectral height inequality Theorem 3.5 of [385-2](#/papers/385-2), under the full hypotheses listed in the paper. Then every Diophantine quadruple is regular.

*Sketch of proof.*

1. Arithmetic part. Let $\{a,b,c,d\}$ be irregular and let $m$ be the normalized Pell index defined in the paper. The results of He and Togbé together with a finite reduction give $m\ge100$. Tensor geometry is not used here.
2. Spectral part. Using only the three conditions that $ad+1$, $bd+1$, $cd+1$ are squares, apply the two comparison statements on a degree-twelve cover of a Pell conic, with the twelve directions given by $F=\mathbb{Q}(\sqrt{3})$ and $\zeta=e^{\pi i/6}$, to get $d<(100ac)^{150}$.
3. Growth. The Pell recurrence gives $d>(4ac)^{2m}/(32a)$, hence $2m\log(4ac)<150\log(100ac)+\log(32a)$ (natural logarithms). Since $32a\le4ac$, $m<\frac{151}{2}+\frac{75\log 25}{\log(4ac)}$. A lemma of He and Togbé gives $ac>4000$, so $m<101$, that is, $m\le100$; the paper's Pell growth lemma then gives $ac\ge10^4$, and substituting back gives $m<99$, that is, $m\le98$. The paper completes the two numerical comparisons with the integer inequalities $25^{150}<16000^{51}$ and $25^{150}<40000^{47}$.
4. Steps 1 and 3 contradict each other, so no irregular quadruple exists.

By Definition 1.1, tensor geometry is load-bearing here: the upper bound of step 2 comes only from the two comparison statements, and the paper states that the upper bound of He and Togbé from linear forms in logarithms is not needed.

**Conditions and verification.** Theorem 5.1 assumes Lemma 2.7 and Theorem 3.5 of [385-2](#/papers/385-2), which the paper writes out as hypotheses; 385-2 in turn depends on [simultaneous adelic comparison](#/papers/385-3), and none of them is refereed. The paper states that parts were checked by a human. There is no Lean formalization.

**Source.** Bo He, Hexagon 2612.03628v1, 2026-12-17, [https://hexagonmath.org/2612.03628v1](https://hexagonmath.org/2612.03628v1).

## Weak Manin bound from the truncated Vojta inequality

**Problem.** On smooth projective varieties over a number field $k$, count rational points of bounded height with an upper bound whose exponent is the Fujita invariant plus $\varepsilon$.

**Definitions needed.** $X$ is smooth projective, $D$ a reduced normal crossings divisor, $A$ a big divisor. $h_{K_X+D}$ is a height, $N_D^{(1)}$ the truncated counting function, and $\Delta_D=N_D^{(1)}-h_{K_X+D}$. For big and nef $L$, $a(X,L)=\inf\{t:K_X+tL\ \text{big}\}$ and $H_L=e^{h_L}$.

**Theorem 6.1 (truncated counting) (preprint theorem).** Assume the following two statements: (V) the truncated Vojta inequality for rational points of [383-2](#/papers/383-2): for every $\eta>0$, off some proper closed subset, $h_{K_X+D}(x)\le N_D^{(1)}(x)+\eta h_A(x)+O(1)$; (T) the slope identity of Chen and Yuan, $\mu_{\max}(E\otimes F)=\mu_{\max}(E)+\mu_{\max}(F)$. Then for every $\varepsilon>0$ there are a proper closed subset $Z_\varepsilon$ containing $D$ and a constant $C_\varepsilon$ such that for all $R\ge1$ and all real $u$,

$$#\{x\in(X\setminus Z_\varepsilon)(k):h_A(x)\le R,\ \Delta_D(x)\le u\}\le C_\varepsilon e^{u+\varepsilon R}.$$

**Theorem 6.2 (weak Manin bound) (preprint theorem).** Under the hypotheses of Theorem 6.1, let $X$ be smooth projective and geometrically uniruled and $L$ big and nef. Then there is a non-empty Zariski open set $U$, independent of $\varepsilon$, such that for every $\varepsilon>0$, $#\{x\in U(k):H_L(x)\le B\}\ll_\varepsilon B^{a(X,L)+\varepsilon}$. For a Fano variety with $L=-K_X$ the exponent is $1+\varepsilon$.

*Sketch of proof.*

1. A sequence of points of logarithmic height $O(R_i)$ defines a product formula on the field $F$ generated by its generic tuple. The paper constructs a number $b(F)$ between zero and the normalized anticanonical height; (V) enters at this step.
2. Tangent semipositivity: using (T) and jet estimates for derivations, every quotient of the tangent space of $F$ has non-negative degree; a negative slope would make the bracket vanish, and the positive-slope part would give an algebraic foliation, contradicting minimality.
3. Successive congruences: for point sets of size $\exp(sR_i+o(R_i))$, let $u_0$ be the relative tangent degree and $n$ the relative dimension. One congruence of depth $t$ gives a new set with $s'\ge s-nt$, $u'_0\le u_0-n't$, $1\le n'\le n$. The total loss in $s-u_0$ is at most $nt$, so a positive initial gap would force a negative relative degree after finitely many steps. This gives $s\le b$, which is Theorem 6.1; comparing $D$ with $L$ gives Theorem 6.2, and a separate section of the paper shows that $U$ can be chosen independently of $\varepsilon$.
4. A further section of the paper treats curves and problems of abc type.

By Definition 1.1, tensor prices are only interpretive here: the paper cites the direct-sum identity $2^{H(\oplus a_vD_S(M_v))/w}=\sum_vM_v$, which only records a sum of point counts once the point sets have been constructed; the paper says explicitly that the tensor operation needed in the proof is the one controlling slopes of jets, and that the two serve different purposes. The actual contribution of tensor geometry to this section comes through (V), the truncated Vojta theorem of [383-2](#/papers/383-2), whose proof is described in [Chapter 19](#/read/vojta-abc).

**Conditions and verification.** Theorems 6.1 and 6.2 assume (V) and (T); (V) comes from [383-2](#/papers/383-2) and (T) from an arXiv preprint, neither refereed. The paper calls itself a research draft whose conclusions are conditional and await verification. There is no Lean formalization.

**Source.** Ma Yicen, Hexagon 2612.02629v1, 2026-12-16, [https://hexagonmath.org/2612.02629v1](https://hexagonmath.org/2612.02629v1).

## The truncated Vojta inequality over function fields

**Problem.** Extend the truncated Vojta inequality for rational points to algebraic points of bounded degree over function fields of characteristic zero.

**Definitions needed.** $k$ is an algebraically closed field of characteristic zero, $B$ a smooth projective curve over $k$, and $K=k(B)$. $X$ is smooth and complete over $K$, $D$ a reduced normal crossings divisor and $A$ a big divisor. For $x\in X(\overline{K})$, $d_K(x)$ is the relative discriminant term and $N^{(1)}_{K,S}(D,x)$ the truncated counting function outside a finite set of places $S$.

**Theorem 7.1 (truncated Vojta over function fields) (preprint theorem).** Let $r\ge1$ and $\varepsilon>0$. There are a proper closed subset $Z$ containing $D$ and a constant $c$ such that for every $x\in X(\overline{K})\setminus Z$ of degree at most $r$ and every finite set of places $S$,

$$h_{K_X+D}(x)\le d_K(x)+N^{(1)}_{K,S}(D,x)+\varepsilon h_A(x)+c+\deg S.$$

**Theorem 7.2 (cotangent inequality) (preprint theorem).** In the notation of the paper, $\deg U\le \mathrm{length}\,\theta_{x/\pi}(U)+\varepsilon h+c\max(0,2g(B)-2)$; the paper also gives a stable version valid over covers of unbounded degree.

**Corollary 7.3 (preprint theorem).** For a point $x$ on a curve $C\to B$, $\deg x^*(K_Y+E)\le \deg R_\pi+#x^{-1}E+\varepsilon h+c\max(0,2g(B)-2)$. If $C$ has gonality at most $r$, then $\deg x^*(K_Y+E)+\deg L_x\le 2g(C)-2+#x^{-1}E+\varepsilon h$.

*Sketch of proof.*

1. The paper transfers the Witt jet methods of [383-1](#/papers/383-1) and [383-2](#/papers/383-2) to function fields and proves the cotangent inequality (Theorem 7.2).
2. The cotangent inequality and the Riemann–Hurwitz formula give Theorem 7.1 and Corollary 7.3.
3. Section 10 of the paper explains separately that the relative truncated height theorem formalized in the library implies Theorem 7.1 by specialization, but the main proof is independent of this formal theorem.

By Definition 1.1, tensor prices do not occur in this section. The paper uses the Witt jet methods of the abc and Vojta preprints, which belong to the local part of the proofs described in [Chapter 19](#/read/vojta-abc), not to tensor prices themselves.

**Conditions and verification.** The main proof of the paper is self-contained; the alternative route of Section 10 depends on a Lean library theorem that has not been independently reviewed. The paper states that it was generated by an AI system and has not been checked by a human. The paper has no Lean formalization of its own.

**Source.** Xuyang Peng, Hexagon 2612.02436v1, 2026-12-15, [https://hexagonmath.org/2612.02436v1](https://hexagonmath.org/2612.02436v1).

## Summary

Of the six results, tensor geometry is load-bearing in two: the stable separation theorem of the cluster monomial paper depends on the theorem on Euclidean flats for modular comparison, and the Diophantine quadruple paper depends on the spectral height inequality. The c-vector paper uses only the rank-loss lemma, which can be replaced by an elementary argument; the gradient descent paper interprets relative entropy as a difference of tensor costs; the weak Manin paper depends on tensor geometry indirectly through the truncated Vojta theorem, with the price identity serving only as a remark; the function field paper uses only Witt jet methods.

| Theorem | Upstream theorems used | Role of tensor geometry | Type of condition |
|---|---|---|---|
| Theorem 2.1 | Lemma 1.2, Nakanishi–Zelevinsky duality | Auxiliary | Unconditional (preprint) |
| Theorem 3.1 | Cartier separation lemma | Absent | Unconditional (preprint) |
| Theorem 3.2 | 382-1 Euclidean flats for modular comparison | Load-bearing | Assumes a preprint theorem |
| Theorems 4.2, 4.3 | Jeong–Hong construction (reproved) | Interpretive | Unconditional (preprint) |
| Theorem 5.1 | 385-2 Lemma 2.7, Theorem 3.5 | Load-bearing | Assumes preprint theorems |
| Theorems 6.1, 6.2 | 383-2 truncated Vojta, Chen–Yuan slope identity | Through 383-2 | Assumes preprint theorems |
| Theorem 7.1 to Corollary 7.3 | Witt jet methods of 383-1, 383-2 | Absent | Unconditional (preprint) |
