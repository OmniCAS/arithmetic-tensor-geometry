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

**Corollary 2.3 (consequences in Fourier analysis, preprint Sections 9 to 12).** The paper deduces the following from Theorems 2.1 and 2.2.

1. The Bochner–Riesz means $B_R^\alpha=(1-|D|^2/R^2)_+^\alpha$ are uniformly bounded on $L^p$ for $1\le p\le\infty$ and $\alpha>\max\{0,n|1/p-1/2|-1/2\}$; for $2\le p<\infty$ the same orders give an $L^p$ bound for the maximal function over all radii (Theorem 10.1).
2. Stein's square function has its conjectured bounds for $2\le p<\infty$ and $\alpha>1/2+s_+(p)$ (Theorem 11.1).
3. For $1<a\le\infty$ and $b<\infty$ with $b>2n/(n-1)$ and $b>(n+1)a'/(n-1)$ ($a'$ the conjugate exponent), the Fourier extension operator of the unit sphere is bounded from $L^a$ to $L^b$, and so is that of the truncated cone; these are strong-type estimates also for $a=\infty$ (Corollary 9.3). Rescaling small caps gives the estimate for the compact paraboloid and local smoothing for the Schrödinger equation in $n-1$ dimensions (Corollary 12.1).
4. The Kakeya maximal conjecture: for $0<\delta\le1$, the operator taking the largest average of $|f|$ over unit tubes of radius $\delta$ in each direction has norm at most $C_n(\log(2/\delta))^{4/p_c}$ from $L^n(\mathbb{R}^n)$ to $L^n(S^{n-1})$; the same corollary bounds spherical extension in $L^{p_c}$ on balls of radius $R$ with loss $(\log(2+R))^{2/p_c}$ (Corollary 9.1). In particular, a subset of $\mathbb{R}^n$ containing a unit segment in every direction has Hausdorff dimension $n$. A projective change of variables gives the corresponding Nikodym maximal estimate.

**Proposition 2.4 (sharpness, preprint Propositions 8.1 and 8.2).** For all sufficiently large $N$ there is radial initial data with frequencies in $5N/4<|\xi|<7N/4$ for which the ratio of the $L^p$ spacetime norm to the norm of the data is at least a constant for $2\le p<p_c$, at least a constant times $(\log N)^{1/p_c}$ for $p=p_c$, and at least a constant times $N^{(n-1)/2-n/p}$ for $p>p_c$. For $2<p\le p_c$ the weak-type spacetime norm also has the lower bound $(\log N)^{(n-1)(1/2-1/p)}$. Hence $s_+(p)$ cannot be lowered, and the optimal logarithmic power in Theorem 2.2 lies between $1/p_c$ and $2/p_c$.

**Theorem 2.5 (angular endpoint, preprint Theorem B.1).** Let $p=p_c$ and $B>1/2+1/p$. If the angular regularity $‖L(\Lambda_\omega)^Bf‖_p$ of the data is added on the right ($\Lambda_\omega$ the angular derivative on the sphere, $L$ a logarithmic weight), the logarithmic power drops to $1/p_c$, and the weak-type spacetime norm is controlled by the angular term alone; the angular term may be replaced by $‖\Lambda_\omega^\sigma f‖_p$ for any $\sigma>0$.

**Theorem 2.6 (symmetric pencils, preprint Theorem E.1).** Let $C_1,\dots,C_n$ be real symmetric $n\times n$ matrices and $\phi(\xi)$ the largest eigenvalue of $\sum_j\xi_jC_j$. If on an open cone $\Gamma$ this eigenvalue is simple and the Hessian of $\phi$ is positive definite on $\xi^⊥$, then for $b\in C_c^\infty(\Gamma)$ the operator $e^{-iT\phi(D)}b(hD)$ satisfies an estimate of the same form as Theorem 2.2, with loss $(\log(2/h))^{2/p_c}$. The paper gives an example whose characteristic cone is an irreducible cubic cone.

## Outline of the proof

1. **Reductions (Sections 6 and 7).** On a fixed torus, for data with $‖f‖_2=1$ and frequencies in one small cap of directions, Proposition 6.3 bounds the spacetime $L^{p_c}$ norm by $(\log(2/h))^{2/p_c}‖f‖_{p_c}$, $h=1/N$. Section 7 removes the spatial period by a finite partition into caps and periodization, giving Theorem 2.2; Riesz–Thorin interpolation with the Plancherel bound at $p=2$ and the bound $O(h^{-(n-1)/2})$ at $p=\infty$, followed by summation over dyadic annuli, gives Theorem 2.1 and a Sobolev estimate with logarithmic factors (Corollary 7.1).
2. **A conserved current (Section 2, Proposition 2.2).** An imaginary translation $-i\ell(1,\omega)$ along a light ray multiplies a mode of frequency $\xi$ by $\exp(-\ell|\xi||\omega-\xi/|\xi||^2/2)$ and so filters by direction. Using the quadratic fluxes of the symmetric first-order wave system, the paper builds, in the physical variables and two auxiliary time variables $\tau\in\mathbb{R}^2$, a matrix $A^0=\chi\chi^*$: it is positive semidefinite, each real column has zero divergence, it is orthogonal to the gradient of a complex scalar $Φ$, and its time component $|\chi_T|^2$ still detects the original wave on the chosen cap. This tensor is a conserved current in the sense of partial differential equations.
3. **A quaternionic determinant equation (Section 3 and Appendix A).** For fixed $(T,\tau)$, on the fiber of the remaining variables, the paper solves the Dirichlet problem for the quaternionic Hermitian Hessian $\det H_{\mathrm{fib}}(\lambda|Φ|^2+u)=\lambda\mu$ with $u=0$ on the boundary, where $\mu>0$ is the time component of the regularized current and $\lambda>0$ is large; the determinant is the Moore determinant, whose cofactor also has divergence-free columns, so one can integrate by parts without boundary terms. The background $\lambda|Φ|^2$ supplies curvature in one direction only; adding $\alpha I$ gives determinant $(\beta+\alpha)\alpha^{n-1}$, so $\mu\ge m$ on a small ball forces the depth of $u$ to be at least the squared radius times $m^{1/(n-1)}$, and $∫(-u)\mu$ detects $m^{n/(n-1)}$. Since $\mu$ is a square of the wave, the exponent is $2n/(n-1)$. Existence, comparison and smooth dependence of the solutions come from Theorem A.1.
4. **Energy and flux (Sections 4 and 5).** A correction modelled on the Aubin–Mabuchi energy (an integral of the determinant along the segment from $\lambda|Φ|^2$ to $\lambda|Φ|^2+u$) is added to $∫(-u)\mu$, giving the energy $ℱ$. Proposition 4.2 is the energy balance: $\Delta_{T,\tau}ℱ$ plus a nonnegative term equals the wave flux through the side of the fiber. Proposition 5.1 uses a comparison function built from a spatial average of the squared wave to give three inequalities: $ℱ\le Ca^2‖f‖_{p_c}^{p_c}$ at $|\tau|=4a$, $T=0$; $ℱ\ge ca^2‖g_T‖_{p_c}^{p_c}$ at $|\tau|=2a$; and $\Delta_{T,\tau}ℱ\le Cs^{-2}e^{-cs/h}ℱ$ on $2a\le s=|\tau|\le3$. Here $a=Kh$ with a fixed large constant $K$; on the part of the boundary carrying flux, Gaussian decay beats the cost of recovering the wave norm in the interior.
5. **Comparing circles (Section 6).** Lemma 6.1 compares circular means of nonnegative functions with $\Delta E\le V(|\tau|)E$ by the maximum principle; the comparison functions are the probabilities that planar Brownian motion leaves an annulus through one side or the other, which are affine in the logarithm of the radius. The energy is carried from $|\tau|=2a$, $1\le T\le2$ to $|\tau|=1$ and back to the initial time at $|\tau|=4a$; each passage loses an inverse logarithm, $(\log(2/h))^2$ in total. Combining with the two ends of Proposition 5.1 and taking the $p_c$-th root gives Proposition 6.3.

The new tools are steps 2 to 4: the positive divergence-free current, the quaternionic determinant equation on fibers and the corrected energy. The Dirichlet theory of Appendix A quotes estimates of Caffarelli–Nirenberg–Spruck, Evans–Krylov and Gilbarg–Trudinger and the quaternionic results of Alesker and Zhu. The steps from Theorem 2.1 to Corollary 2.3 follow known reductions of Sogge, Bourgain and others. Appendix D replaces the determinant equation in two dimensions by a linear Dirichlet problem on a disk.

## Relation to arithmetic tensor geometry

There is none. The word "tensor" in the paper refers only to the positive semidefinite conserved tensor of step 2 above and to the positive tensors in Serre's compensated integrability estimates, which the paper cites. Tensor prices, asymptotic spectra of tensors, Strassen, adelic comparison and spectral heights do not occur. The [overview of contemporaneous releases](#/read/releases) classifies it as unrelated.

## Status and verification

The paper has not been peer reviewed, and all results above are claims of the preprint. Apart from $n\ge2$ and the stated ranges of exponents, the main theorem carries no further hypothesis. Some corollaries cite other OpenAI preprints for comparison, for example the three-dimensional sphere restriction estimate and the three- and four-dimensional Kakeya results; these are not premises of the main proof. The README of the manuscript directory gives only the title, date and citation and mentions no Lean formalization. The public material mentions no third-party check.

## Source

OpenAI, *Local smoothing for the Euclidean wave equation*, 25 October 2026, [https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf).
