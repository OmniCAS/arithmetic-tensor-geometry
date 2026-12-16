# Two-Error Stability, Adelic Comparison & Hodge Filtrations

Moving tensor spectral geometry from complexity theory into number theory requires overcoming two fundamental barriers: **simultaneous approximation noise** (archimedean rounding plus prime-power congruences) and **global cross-place comparison** (higher-order tensors have neither determinants nor Smith normal forms). The four foundational papers of December 11 and 14, 2026 were built for these two barriers.

> **Logarithm conventions**: *Arithmetic tensor geometry* and the November Euclidean-geometry paper use binary logarithms $\log_2$; *Simultaneous adelic comparison* uses natural logarithms $\ln$ throughout. Step 1 below uses $\log_2$ and Steps 2 onward use $\ln$; the two differ by the constant factor $\ln 2$, which matters when constants are translated.

## Step 1: Two-Error Stability in the Plane

*Arithmetic tensor geometry* places the tensor factors at a planar set of points $S$. For a nonempty subset $I \subseteq S$ let $Δ(I)$ be half the perimeter of its convex hull (length for a segment, 0 for a point) and let $D_I(d) = \sum_{j=1}^{d} \otimes_{x \in I} e_j$ be the diagonal tensor sharing one $d$-valued index on $I$. Let $Y = \otimes_{\nu} D_{I_\nu}(d_\nu)$ be a product of independent shared indices, with weighted wire length $w(Y) = \sum_{\nu} Δ(I_\nu) \log_2 d_\nu$. Consider a decomposition of tensor powers:

$$Y^{\otimes n} = Z_n + G_n + L_n$$

allowing two simultaneous errors:

1. **Archimedean error** $L_n$: vanishing relative Frobenius norm ($‖L_n‖_F / ‖Y‖_F^n \to 0$);
2. **$2$-adic congruence error** $G_n$: entries divisible by $2^{q_n}$ ($G_n \in 2^{q_n}\mathbb{Z}$, with arbitrarily large Euclidean norm).

Theorem 1.1 of the paper first gives a quantitative bound for a single decomposition $Y = Z + G + L$. Let the entries of $Z$ lie in $2^{-b}\mathbb{Z}$ and those of $G$ in $2^{q}\mathbb{Z}$ (integers $b \ge 0$, $q \ge 1$), and let $\mathcal{P}$ be the pointwise supremum of all compatible complex spectral functionals on the plane. Whenever $\alpha + \beta < 1$,

$$(1 - \alpha - \beta)(\mathcal{P}(Y) - \mathcal{P}(Z)) \le (\alpha + \beta) \operatorname{diam}(S) \log_2 D_Y + Δ(S) \log_2 3$$

where $\alpha = \log_2(1 + 3‖L‖_F / ‖Y‖_F)$ measures the norm error, $\beta = b / (b + q)$ is the share of denominator bits among denominator plus congruence bits, and $D_Y$ counts all entries of $Y$ (zeros included). The first term on the right shrinks with the two errors; the second is a constant that does not depend on the tensor power.

Apply this to $Y^{\otimes n}$: $D_{Y^{\otimes n}} = D_Y^n$ and $\mathcal{P}(Y^{\otimes n}) = n \cdot w(Y)$; divide by $n$. If $b_n / q_n \to 0$ and $‖L_n‖_F / ‖Y‖_F^n \to 0$ then $\alpha, \beta \to 0$, hence $\liminf_n \mathcal{P}(Z_n) / n \ge w(Y)$: the approximant costs at least $w(Y)$ per copy. If moreover $Z_n$ is a sum of $2^{o(n)}$ restrictions of products of wires, some product has weighted wire length at least $n \cdot w(Y) - o(n)$; for instance, sharing $n$ bits among the vertices of a unit equilateral triangle needs at least $3n/2 - o(n)$ bits of wire capacity in some summand. A bound of this kind survives the large conjugates that appear when a field trace is taken.

```figure
fig-two-error-decay
```

## Step 2: Local Tensor Functionals and $\operatorname{soft}_w$ Direct Sums

In *Simultaneous adelic comparison and arithmetic tensor geometry* (December 14, 2026), a **tensor functional** $Π$ assigns a real number to every nonzero placed tensor and $-\infty$ to zero tensors, obeying three rules:

1. **Product additivity**: $Π(T_1 \otimes T_2) = Π(T_1) + Π(T_2)$, with $Π(c) = -\mathrm{val}(c)$ on scalars.
2. **Integral restriction monotonicity**: an integral linear map acting at a single point cannot increase $Π$.
3. **Geometric direct-sum aggregation**: a direct sum on $S$ has value $\operatorname{soft}_w$ of the summand values, with temperature the planar half-perimeter $w = W(S)$. For $w > 0$,

$$\operatorname{soft}_w(a_1, \dots, a_m) = w \cdot \ln \sum_{j=1}^{m} \exp(a_j / w)$$

At $w = 0$ (a single point) it is defined as $\max_j a_j$; for $m$ equal terms it gives $a + w \ln m$.

```figure
fig-softw-curve
```

## Step 3: Simultaneous Adelic Comparison (Tensor Product Formula)

For a nonzero integer scalar $c$, the classical product formula reads $\sum_p (-\ln |c|_p) = \ln |c|$. For an integer matrix $T$ of rank $q > 0$ with nonzero Smith factors $d_1, \dots, d_q$, the rank-drop comparison at any scale $\lambda > 0$ reads:

$$\sum_{p} \ln \frac{q}{\sum_{j=1}^{q} |d_j|_p^{\lambda}} \le \lambda \ln ‖T‖_F$$

As $\lambda \to \infty$ the denominator tends to the rank modulo $p$; at finite scale each Smith factor contributes $p^{-\lambda v_p(d_j)}$, so the depth of divisibility is recorded as well; for a scalar ($q = 1$) it is the product formula. With the two indices of the matrix placed one unit apart, this inequality is a special case of the theorem below: the geometric value is $H(T) = \ln q$, the local value at $p$ is $P_\lambda(T) = \ln \sum_j |d_j|_p^{\lambda}$, and each summand on the left is $H(T) - P_\lambda(T)$.

Higher-order tensors have no Smith form. The **simultaneous adelic comparison theorem** (Theorem 1.3) states: over $\overline{\mathbb{Q}}$ there is a geometric tensor functional $H$ (trivial valuation, homogeneous of degree one under positive dilation of the points) and, for each prime $p$, **one** Borel probability law on pairs $(v, P_1)$: a place $v \mid p$ and a local tensor functional $P_1$ at $v$ of scale one (valuation $-\ln |\cdot|_v$). All scales come from the same draw by dilation, $P_\lambda(T; x) = \lambda P_1(T; x / \lambda)$, with valuation $-\lambda \ln |\cdot|_v$. For every nonzero placed tensor $T$ with algebraic-integer entries and every $\lambda > 0$, simultaneously:

$$P_\lambda(T) \le H(T), \qquad \sum_{p} \mathbb{E}_{\lambda, p}[H(T) - P_\lambda(T)] \le \lambda \cdot h_{\infty}(T)$$

The first inequality holds on the whole support of the law at each prime. $h_{\infty}(T)$ is the average logarithmic Frobenius norm over complex embeddings: for a tensor over a number field $K$, $h_{\infty}(T) = [K : \mathbb{Q}]^{-1} \sum_{\sigma} \ln ‖\sigma T‖_F$. Explore the matrix prototype in [Adelic Comparison & Smith Rank-Drop](#/algorithm/adelic-smith-comparison).

## Step 4: Two Downstream Engines — Hodge Transport & Fontaine $A_{\mathrm{inf}}$

- **Transcendence (Hodge filtrations)**: *Adelic comparison for tensors and Hodge filtrations* encodes Hodge filtrations, which live on complex vector spaces, on a finite interval of binary digits of dyadic lattice quotients, builds a metric from differences of local tensor functionals (for a single flag, the substitution $e \mapsto e + f$ crossing $p - q$ steps has squared displacement $2(p - q)$), and uses a **transport energy** (the loss of log volume under boundary conditions) to control the growth of log volume at the receiving disk. Its transport theorem chooses one embedding from each of two sets at each scale so that, for every test in a bounded list, the normalized squared displacements on the two sides have the same limit along a fixed nonprincipal ultrafilter; the downstream papers use this for orders of vanishing and polynomial relations among periods. Per `lean/docs/382.md` in `openai/math`, the general tensor bounds, the adelic comparison of Hodge filtrations and the monodromy theorem for period relations are outside the Comparator statements.
- **Effective Diophantine bounds (Fontaine $A_{\mathrm{inf}}$)**: *Absolute spectral height inequalities on the projective line* brings the evaluation map $\theta$ of the $p$-adic period ring $A_{\mathrm{inf}}$ and the kernel generator $\xi = p - ⟨p⟩$ into measurements on frequency intervals, and uses the first-order arithmetic derivative $\partial t = \theta((\tilde{t} - ⟨t⟩)/\xi)$ to separate simple zeros ($m = 1$) from higher powers ($m \ge 2$). See [Fontaine Two-Layer Probes & Beal Spectral Height](#/algorithm/spectral-height-beal).
