# Two-Error Stability, Adelic Comparison & Hodge Filtrations

Moving tensor spectral geometry from complexity theory into number theory requires overcoming two fundamental barriers: **simultaneous approximation noise** (archimedean rounding plus prime-power congruences) and **global cross-place comparison** (higher-order tensors have neither determinants nor Smith normal forms).

## Step 1: Two-Error Stability in the Plane

In *Arithmetic tensor geometry* (December 11, 2026), let $Y$ be a product of shared indices on planar sites $S$ with total geometric cost $w(Y) = \sum Δ(I) \log_2 d$. Consider a decomposition of tensor powers:

$$Y^{\otimes n} = Z_n + G_n + L_n$$

allowing two simultaneous errors:

1. **Archimedean error** $L_n$: vanishing relative Frobenius norm ($‖L_n‖_F / ‖Y‖_F^n \to 0$);
2. **$2$-adic congruence error** $G_n$: entries divisible by $2^{q_n}$ ($G_n \in 2^{q_n}\mathbb{Z}$, with arbitrarily large Euclidean norm).

Whenever the dyadic denominator bits of $Z_n$ satisfy $b_n / q_n \to 0$, the planar spectral lower bound per copy stays at least $w(Y) - o(1)$. This stability unlocks field-trace arguments in Diophantine approximation and transcendence.

## Step 2: Local Tensor Functionals and soft_w Direct Sums

In *Simultaneous adelic comparison and arithmetic tensor geometry* (December 14, 2026), a **tensor functional** $Π$ assigns a real number to every nonzero placed tensor and $-\infty$ to zero tensors, obeying three axioms:

1. **Product additivity**: $Π(T_1 \otimes T_2) = Π(T_1) + Π(T_2)$, with $Π(c) = -\mathrm{val}(c)$ on scalars.
2. **Integral restriction monotonicity**: integral linear maps acting at a single site cannot increase $Π$.
3. **Geometric direct-sum aggregation**: a direct sum on $S$ has value controlled by temperature $w = W(S)$:

$$\operatorname{soft}_w(a_1, \dots, a_m) = w \cdot \ln \sum_{j=1}^{m} \exp(a_j / w)$$

At $w = 0$ (a single site) this reduces to $\max_j a_j$; for $m$ equal terms it gives $a + w \ln m$.

## Step 3: Simultaneous Adelic Comparison (Tensor Product Formula)

For a nonzero integer scalar $c$, the classical product formula reads $\sum_p (-\ln |c|_p) = \ln |c|$. For a rank-$q$ integer matrix $T$ with nonzero Smith factors $d_1, \dots, d_q$, the scale-$\lambda$ rank-drop comparison reads:

$$\sum_{p} \ln \frac{q}{\sum_{j=1}^{q} |d_j|_p^{\lambda}} \le \lambda \ln ‖T‖_F$$

Theorem 1.3 extends this simultaneously to all nonzero algebraic-integer placed tensors $T$ and all scales $\lambda > 0$: there exist a single geometric functional $H$ and one Borel probability law per prime $p$ on pairs $(v, P_\lambda)$ ($v \mid p$, valuation $-\lambda \ln |\cdot|_v$) satisfying:

$$P_\lambda(T) \le H(T), \qquad \sum_{p} E_{\lambda, p}[H(T) - P_\lambda(T)] \le \lambda \cdot h_{\infty}(T)$$

where $h_{\infty}(T)$ is the average logarithmic Frobenius norm across complex embeddings. Explore the matrix prototype in [Adelic Comparison & Smith Rank-Drop](#/algorithm/adelic-smith-comparison).

## Step 4: Two Downstream Engines — Hodge Transport & Fontaine A_inf

- **Transcendence (Hodge filtrations)**: *Adelic comparison for tensors and Hodge filtrations* encodes complex Hodge filtrations onto finite dyadic lattice quotients and builds a **transport-energy metric** from tensor functional gaps, comparing filtration displacements across embeddings to prove Schanuel's conjecture and period independence.
- **Effective Diophantine bounds (Fontaine $A_{\mathrm{inf}}$)**: *Absolute spectral height inequalities on the projective line* uses Fontaine's $p$-adic period ring $A_{\mathrm{inf}}$ and first-order lifts $∂t = \theta((t̃ - ⟨t⟩)/ξ)$ to zero out simple primes ($m=1$) and isolate higher powers ($m \ge 2$). See [Fontaine Two-Layer Probes & Beal Spectral Height](#/algorithm/spectral-height-beal).
