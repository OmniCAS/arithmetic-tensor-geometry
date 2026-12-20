# Local smoothing for the Euclidean wave equation

This preprint treats Sogge's local smoothing conjecture for the wave equation: how many derivatives of the initial data are needed to control the $L^p$ norm of a wave once it is averaged in time. The preprint claims a proof of the conjecture in every spatial dimension $n\ge2$, and derives from it the Bochner–Riesz conjecture, the bounds for Stein's square function, Fourier restriction estimates for the sphere and the cone, and the Kakeya and Nikodym maximal conjectures. It is signed by OpenAI and dated 25 October 2026.

## Problem and background

**Definition 1.1 (half-wave propagator and notation).** On $\mathbb{R}^n$ write $|D|=\sqrt{-\Delta}$; the half-wave propagator is $U(T)=e^{-iT|D|}$. Put $I=[1,2]$, $J=(1-\Delta)^{1/2}$, the critical exponent $p_c=2n/(n-1)$, and

$$s_+(p)=\max\{0,\frac{n-1}{2}-\frac{n}{p}\}.$$

**Definition 1.2 (local smoothing conjecture).** The conjecture asserts that for $n\ge2$, $2\le p<\infty$ and every $\varepsilon>0$, the $L^p$ norm of $U(T)f$ on $\mathbb{R}^n\times I$ is bounded by the $L^p$ norm of $J^{s_+(p)+\varepsilon}f$. At a fixed nonzero time the sharp Sobolev order is $(n-1)(1/2-1/p)$ (Peral, Miyachi, and Seeger–Sogge–Stein). The content of the conjecture is therefore that for $p\ge p_c$ averaging in time gains any amount less than $1/p$ over the fixed-time order, and that for $2<p<p_c$ any small positive regularity suffices. The paper uses a focusing wave to show that $s_+(p)$ cannot be lowered.

**Earlier results.** The history section of the paper lists the following. Sogge obtained a positive gain for every $p>2$ in two dimensions. Wolff obtained every gain below $1/p$ in the plane for $p>74$, and Łaba and Wolff extended this to higher dimensions. The cone decoupling theorem of Bourgain–Demeter gives this gain for $p\ge2(n+1)/(n-1)$ in every dimension. Heo, Nazarov and Seeger obtained the exact gain $1/p$ for $n\ge4$ and $p>2(n-1)/(n-3)$. Guth, Wang and Zhang reached the critical exponent $p=4$ in the plane. In three dimensions, Gao, Liu, Miao and Xi obtained every gain below $2/9$ at $n=p=3$ (the conjectured value is $1/3$), and Gan, He, Li and Wu obtained the full gain up to an arbitrarily small loss for $p\ge10/3$.

## Main results

**Theorem 2.1 (Euclidean local smoothing, preprint Theorem 1.1).** For $n\ge2$, $2\le p<\infty$ and $\varepsilon>0$,

$$‖U(T)f‖_{L^p(\mathbb{R}^n\times I)}\le C_{n,p,\varepsilon}‖J^{s_+(p)+\varepsilon}f‖_{L^p(\mathbb{R}^n)}.$$

At $p=2$ one may take $\varepsilon=0$. The paper states the estimate for complex Schwartz data; the other cases follow by density.

**Theorem 2.2 (critical annular estimate, preprint Theorem 1.2).** Let $n\ge2$, $p=p_c$, $\varphi\in C_c^\infty(\mathbb{R}^n\setminus\{0\})$, and for $N\ge2$ put $P_N=\varphi(D/N)$. Then

$$‖U(T)P_Nf‖_{L^p(\mathbb{R}^n\times I)}\le C_{n,\varphi}(\log(2+N))^{2/p}‖f‖_{L^p(\mathbb{R}^n)}.$$

The paper notes that for general data the optimal power of the logarithm here lies between $1/p_c$ and $2/p_c$; with any positive angular regularity the power $1/p_c$ suffices (the angular endpoint theorem in the appendix).

**Corollary 2.3 (consequences in Fourier analysis, preprint Sections 9 to 12).** The paper derives the following from Theorem 2.1.

1. The Bochner–Riesz means $B_R^\alpha=(1-|D|^2/R^2)_+^\alpha$ are uniformly bounded on $L^p$ for $1\le p\le\infty$ and $\alpha>\max\{0,n|1/p-1/2|-1/2\}$; for $2\le p<\infty$ the same orders give an $L^p$ bound for the maximal function taken over all radii.
2. Stein's square function satisfies the conjectured bounds for $2\le p<\infty$ and $\alpha>1/2+s_+(p)$.
3. For $1<a\le\infty$ and $b<\infty$, the Fourier extension operator from the unit sphere is bounded from $L^a$ to $L^b$ whenever $b>2n/(n-1)$ and $b>(n+1)a'/(n-1)$ ($a'$ the conjugate exponent); the same holds for the truncated cone (Corollary 9.3). Rescaling small caps gives the estimate for the compact paraboloid and local smoothing for the Schrödinger equation in $n-1$ dimensions.
4. Kakeya maximal conjecture: for $0<\delta\le1$, the operator taking the largest average of $|f|$ over unit tubes of radius $\delta$ in each direction has norm at most $C_n(\log(2/\delta))^{4/p_c}$ from $L^n(\mathbb{R}^n)$ to $L^n(S^{n-1})$ (Corollary 9.1). In particular, every set in $\mathbb{R}^n$ containing a unit segment in each direction has Hausdorff dimension $n$. A projective change of variables gives the corresponding Nikodym maximal estimate.

## Outline of the proof

1. **Reduction.** Theorem 2.1 follows from Theorem 2.2 by interpolation and summation over frequency annuli (Section 7 of the paper). Theorem 2.2 is first proved on a fixed spatial torus, for data with $‖f‖_2=1$ whose frequencies lie in a small cap of directions; the spatial period is removed at the end. Write $h=1/N$ and $a=Kh$ with $K$ a fixed large constant.
2. **A conserved current.** An imaginary translation $-i\ell(1,\omega)$ along a light ray multiplies a mode of frequency $\xi$ by $\exp(-\ell|\xi||\omega-\xi/|\xi||^2/2)$, which filters the wave by direction. Using the quadratic fluxes of the symmetric first-order wave system, the paper builds, on the physical variables and two auxiliary time variables $\tau\in\mathbb{R}^2$, a positive semidefinite tensor each of whose real columns has zero divergence and whose time component still detects the original wave on the chosen cap (Section 2). The tensor here is a conserved current in the sense of partial differential equations.
3. **A quaternionic determinant equation.** Fix $(T,\tau)$ and, on the fibre formed by the remaining variables, solve the Dirichlet problem for the quaternionic Hermitian Hessian $\det H_{\mathrm{fib}}(\lambda|Φ|^2+u)=\lambda\mu$ with $u$ zero on the boundary, where $\mu>0$ is the time component of the regularized current, $Φ$ is a complex scalar constant along the current, and $\lambda>0$ is large (the periodic Dirichlet theorem in the appendix provides the solution). The background term $\lambda|Φ|^2$ supplies curvature in only one direction, so $\mu\ge m$ on a small ball forces the depth of $u$ to be at least the squared radius times $m^{1/(n-1)}$, and $∫(-u)\mu$ detects $m^{n/(n-1)}$. Since $\mu$ is a square of the wave, the resulting exponent is $2n/(n-1)$.
4. **Energy and flux.** A correction modelled on the Aubin–Mabuchi energy is added to $∫(-u)\mu$ so that the whole determinant cancels when one takes the Laplacian in $(T,\tau)$; the corrected energy $ℱ$ is comparable to the original integral. The only positive contribution comes from the wave flux through the side of the fibre. On the part of the boundary that carries flux, the Gaussian decay beats the cost of recovering the wave norm in the interior, giving the scalar inequality $\Delta_{T,\tau}ℱ\le Cs^{-2}e^{-cs/h}ℱ$ on $2a\le s=|\tau|\le3$ (Section 5).
5. **Comparing circles.** The circular mean of $ℱ$ on $|\tau|=s$ is carried from the observed times $1\le T\le2$ at radius $2a$ to radius 1, and then back to the initial time at radius $4a$. A radial harmonic function in the plane is affine in the logarithm of the radius, so each passage loses an inverse logarithm, and the two together lose $(\log(2/h))^2$. Two further steps compare the energy with the $L^{p_c}$ norm of the wave. Taking a $p$-th root and summing over finitely many caps gives the power $2/p$ in Theorem 2.2.

The new tools are steps 2 to 4: the positive divergence-free current, the quaternionic determinant equation on the fibres, and the corrected energy. Regularity for the Dirichlet problem is quoted from the classical estimates of Caffarelli–Nirenberg–Spruck, Evans–Krylov and Gilbarg–Trudinger. The passage from Theorem 2.1 to Corollary 2.3 follows known reductions of Sogge, Tao, Nicola, Beckner–Carbery–Semmes–Soria and Bourgain.

## Relation to arithmetic tensor geometry

There is none. The word "tensor" in the paper refers only to the positive semidefinite conserved tensor of step 2 above and to the positive tensors in Serre's compensated integrability estimates, which the paper cites. Tensor prices, asymptotic spectra of tensors, Strassen, adelic comparison and spectral heights do not occur. The [overview of contemporaneous releases](#/read/releases) classifies it as unrelated.

## Status and verification

The paper has not been peer reviewed, and all results above are claims of the preprint. Apart from $n\ge2$ and the stated ranges of exponents, the main theorem carries no further hypothesis. Some corollaries cite other OpenAI preprints for comparison, for example the three-dimensional sphere restriction estimate and the three- and four-dimensional Kakeya results; these are not premises of the main proof. The README of the manuscript directory gives only the title, date and citation and mentions no Lean formalization. The public material mentions no third-party check.

## Source

OpenAI, *Local smoothing for the Euclidean wave equation*, 25 October 2026, [https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf).
