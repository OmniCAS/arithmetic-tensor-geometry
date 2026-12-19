# 超越性与无理性度量

[第 7 章](#/read/period-prelims)、[第 18 章](#/read/period-orbit-theorem)和[周期轨道的应用](#/read/period-applications)三章给出了复 Schanuel 定理、周期轨道定理及其直接推论，它们的算术来源是[第 15 章](#/read/two-error-bound)的双误差界。本章以这些结论为前提，整理 2026 年 12 月公开的十六篇后续稿件，问它们推出了哪些代数无关、超越性与无理性度量的结论，以及每条结论实际依赖上游的哪一条。第 1 节补充本章要用的定义和三条此前未陈述的上游结论。第 2 至 8 节是 Schanuel 型推广：周期域上的相对秩、模函数值、阿贝尔簇与椭圆曲线。第 9 至 14 节是特殊值的代数无关：Γ 值、ζ 与 β 值、$p$ 进值、多面体体积和 Γ 的导数。第 15、16 节是无理性度量。第 17 节列表小结。

## 预备

本章固定 $\overline{\mathbb{Q}}$ 为 $\mathbb{C}$ 中全体代数数构成的域，记 $\tau_0=2\pi i$。代数无关与超越次数按[第 7 章定义 1.1](#/read/period-prelims) 理解，一族数代数无关指它的每个有限子族代数无关。

**定义 1.1（周期域与指数差）。** 一个比较矩阵指有理 Betti 基与代数 de Rham 基之间比较同构的矩阵，它的矩阵元称为周期。记 $𝒵$ 为全体收敛多重 ζ 值的集合（[第 18 章定义 5.5](#/read/period-orbit-theorem)）。令

- $F_{\mathrm{ab}}$ 为 $\overline{\mathbb{Q}}$ 上全体阿贝尔簇 $A$ 的 $H^1(A)$ 的周期、$𝒵$ 与 $\tau_0$ 生成的域在 $\mathbb{C}$ 中的代数闭包；
- $F_{\mathrm{o}}$ 为 $\overline{\mathbb{Q}}$ 上全体 Deligne 1-动机的周期与 $𝒵$ 生成的域在 $\mathbb{C}$ 中的代数闭包；
- $F_{\mathrm{KZ}}$ 为 Kontsevich–Zagier 周期环的分式域在 $\mathbb{C}$ 中的代数闭包；
- $𝓛=\{\ell\in\mathbb{C}:e^{\ell}\in\overline{\mathbb{Q}}^{\times}\}$，它是含 $\mathbb{Q}\tau_0$ 的有理向量空间，并且包含在 $F_{\mathrm{o}}$ 中。

对有理子空间 $D\subseteq\mathbb{C}$ 和有限复数组 $z=(z_1,\ldots,z_s)$，记 $r_D(z)$ 为 $z_1+D,\ldots,z_s+D$ 在 $\mathbb{C}/D$ 中张成的有理向量空间的维数。对子域 $F\subseteq\mathbb{C}$，在域的 Kähler 微分空间 $\Omega^1_{\mathbb{C}/F}$ 中令 $\omega_F(z)=dz-d(e^{z})/e^{z}$。$F=\overline{\mathbb{Q}}$ 时，$\omega_F$ 的秩就是[第 18 章定理 2.2](#/read/period-orbit-theorem) 中的秩。

**定义 1.2（椭圆周期与模值）。** 设 $\Omega=\mathbb{Z}\omega_1+\mathbb{Z}\omega_2$ 是复格，$\mathrm{Im}(\omega_2/\omega_1)>0$，记 $\tau=\omega_2/\omega_1\in ℍ$，$ℍ$ 为上半平面。记 $g_2,g_3$ 为 Weierstrass 不变量，$℘$ 与 $\zeta_\Omega$ 为 Weierstrass 函数，拟周期 $\eta_j=2\zeta_\Omega(\omega_j/2)$，它们满足 Legendre 关系 $\eta_1\omega_2-\eta_2\omega_1=2\pi i$。$E_\Omega:y^2=4x^3-g_2x-g_3$ 的周期矩阵取作第一行 $(\omega_1,\omega_2)$、第二行 $(-\eta_1,-\eta_2)$，行列式为 $2\pi i$。记 $k=\mathrm{End}^0(E_\Omega)$，它是 $\mathbb{Q}$ 或虚二次域。记 $q=e^{2\pi i\tau}$ 为 nome，$E_2,E_4,E_6$ 为常数项为 1 的 Eisenstein 级数，$j$ 为模不变量，$j'$、$j''$ 为对 $\tau$ 的导数。$\tau$ 是虚二次数时称为 CM 点。$\mathrm{GL}_2^{+}(\mathbb{Q})$ 以分式线性变换作用于 $ℍ$，同一轨道上的点对应的椭圆曲线同源。

**定义 1.3（曲线周期域与无理性指数）。** 令 $𝒞$ 为 $\overline{\mathbb{Q}}$ 上由如下迭代积分生成的域：曲线是 $\overline{\mathbb{Q}}$ 上的光滑仿射曲线，被积形式是其上的正则形式，路径分段 $C^1$ 且端点为代数点。对无理实数 $\xi$，其无理性指数 $\mu(\xi)$ 是使 $|\xi-a/b|<b^{-w}$ 有无穷多个有理解 $a/b$（$b>0$）的 $w$ 的上确界。由连分数，总有 $\mu(\xi)\ge2$。

**定义 1.4（Dirichlet β 值）。** 对 $s>1$，$\beta(s)=\sum_{m\ge0}(-1)^m(2m+1)^{-s}$，即 $L(s,\chi_{-4})$，$\chi_{-4}$ 是模 4 的非平凡特征。Catalan 常数是 $\beta(2)$。Dirichlet L 值、本原特征与奇特征的定义见[周期轨道的应用一章定义 1.4](#/read/period-applications)。

**注 1.5（已在前几章陈述的上游结论）。** 本章反复使用以下结论，都按前几章的陈述引用，不重复：复 Schanuel 定理与微分独立性（[第 18 章定理 4.1、2.2](#/read/period-orbit-theorem)，出处 [382-4](#/papers/382-4) 定理 1.1、1.5）；平均阶数界、固定直线检验与周期轨道定理（第 18 章命题 3.6、推论 3.7、定理 3.9，出处 [382-3](#/papers/382-3) 命题 7.1、推论 7.2、定理 7.3）；阿贝尔簇的 Mumford–Tate 猜想（第 18 章定理 3.12，出处 [382-5](#/papers/382-5)）；奇 ζ 值的代数无关性（第 18 章定理 5.1，出处 [382-6](#/papers/382-6)）；$p$ 进 Schanuel 定理（第 18 章定理 6.5，出处 [382-8](#/papers/382-8)）；Dirichlet L 值的代数无关性（[周期轨道的应用一章定理 1.6](#/read/period-applications)，Lean 库定理，没有文字证明）。

**定理 1.6（Kummer 像引理）（预印本定理）。** 设 $Z$ 是数域 $K$ 上的光滑几何整簇，$q$ 是 $Z$ 上取值不为 1 的正则单位。若 $q$ 在 $K(Z)^{\times}$ 中不是单位根，则 $Z$ 的算术 2 进单值群在相对同调 $H_1(\mathrm{G}_m,\{1,q\};\mathbb{Q}_2)$ 上的 Zariski 闭包是整个二维群 $\mathrm{G}_m⋉\mathrm{G}_a$。出处为 [382-4](#/papers/382-4) 引理 3.1。

**定理 1.7（有限精度比较的提升与淹没部分）（预印本定理）。** 在 [383-3](#/papers/383-3) 第 7 节的设定下，设 $p$ 是比较图上的一个适度点，$Y$ 是其剩余的低轨迹，$X$ 是其底点的低轨迹，$M_X$ 是 $X$ 上的一般 Mumford–Tate 群。则在 $p$ 的剩余的每个带间隙的代表点 $q$ 处，比较差映射 $Φ$ 限制到 $Y$ 后把一个芽映入 $M_X$，并且是到 $M_X$ 的淹没；特别地，对数微分 $Ω_q$ 把切空间 $T_qY$ 映满 $\mathrm{Lie}(M_X)_{\mathbb{C}}$。出处为 [383-3](#/papers/383-3) 定理 7.6 (ii)。本章第 4、5 节的稿件称它为有限精度比较定理。

**定理 1.8（曲线周期的逼近与子空间定理）（Lean 库定理）。** $𝒞$ 中每个无理实数的无理性指数为 2。设 $d\ge2$，$A_1,\ldots,A_d$ 是系数在 $𝒞\cap\mathbb{R}$ 中、线性无关的线性型，$S$ 是有限素数集，$\eta>0$。记 $f(t)=\prod_{\ell\in S}|t|_\ell$。则满足

$$\prod_{i=1}^{d}|A_i(z)|\prod_{i=1}^{d}f(z_i)\le‖z‖_\infty^{-\eta}$$

的非零整向量 $z\in\mathbb{Z}^d$ 落在有限个有理真子空间中。这两条是 382 系列 [Lean 范围说明](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md)中的 Comparator 目标，在 Lean 库中有形式证明；第二条按第 16 节稿件使用的形式写出（在有限位取恒等型）。本书所据的 382 至 385 系列文字稿中找不到它们的陈述与证明。

**定理 1.9（Catalan 常数的无理性）（预印本定理，附 Lean 形式化）。** $\beta(2)$ 是无理数。出处为 [OpenAI 2026 年 9 月 24 日的预印本](https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/preprints/Catalans-constant-is-irrational-September-24-2026/paper.pdf)。证明把一个大行列式的两种估计相比较，行列式的矩阵元是 1 与 $\beta(2)$ 的有理线性型。它与张量价格和周期轨道无关。

**注 1.10（三条前提在本章中的位置）。** 第 2 至 14 节的结论都经由注 1.5 与定理 1.6、1.7 依赖双误差界：[382-3](#/papers/382-3) 与 [383-3](#/papers/383-3) 的比较估计建立在[阿代尔比较](#/papers/382-2)与[算术张量几何](#/papers/382-1)之上。第 15 节只用定理 1.9，不经过本书主线。第 16 节只用定理 1.8，它在 Lean 中证明，文字稿中没有对应论证。

## 周期域上的相对 Schanuel 定理

**问题。** 把复 Schanuel 定理的基域 $\mathbb{Q}$ 换成周期生成的域 $F$，问 $\omega_F$ 的秩等于什么。

**定理 2.1（相对秩）（预印本定理）。** 设原文第 2 节列出的外部结论成立。取 $(F,D)=(F_{\mathrm{ab}},\mathbb{Q}\tau_0)$ 或 $(F_{\mathrm{o}},𝓛)$。则对每个有限复数组 $z$，

$$\operatorname{trdeg}_F F(z,e^{z})\ge \dim_{\mathbb{C}}⟨\omega_F(z_1),\ldots,\omega_F(z_s)⟩=r_D(z).$$

**推论 2.2（预印本定理）。** 在定理 2.1 的前提下，设 $a_i\in F_{\mathrm{o}}$ 且 $e^{a_1},\ldots,e^{a_s}$ 模 $\overline{\mathbb{Q}}^{\times}$ 乘法无关，则 $e^{a_1},\ldots,e^{a_s}$ 在 $F_{\mathrm{o}}$ 上代数无关。对 $a_i\in F_{\mathrm{ab}}$，只需 $a_1,\ldots,a_s$ 与 $\tau_0$ 有理线性无关。

**定理 2.3（普通周期域上的指数）（预印本定理）。** 设 [382-3](#/papers/382-3) 第 4 节引理 4.1–4.2、定理 5.2、5.5、6.1、命题 7.1 与定理 7.3 成立。

1. 对每个 $z\in\mathbb{C}$，$\omega_{F_{\mathrm{KZ}}}(z)=0$ 当且仅当 $z\in𝓛$。特别地，$e$ 在 $F_{\mathrm{KZ}}$ 上超越。
2. 再设定理 1.6 成立。若有限组 $z$ 的每个分量在 $F_{\mathrm{KZ}}(e^{z})$ 上代数，则 $\operatorname{trdeg}_{F_{\mathrm{KZ}}}F_{\mathrm{KZ}}(e^{z})=\dim_{\mathbb{C}}⟨\omega_{F_{\mathrm{KZ}}}(z_i)⟩=r_{𝓛}(z)$。

**定理 2.4（Γ 值与奇 ζ 值的联合包）（预印本定理）。** 设定理 2.1 的前提、[382-3](#/papers/382-3) 定理 7.3 对相关 CM 系统成立，并设奇 ζ 值定理成立。则

$$e,\ \pi,\ \Gamma(1/5),\ \Gamma(2/5),\ \zeta(3),\ \zeta(5),\ \ldots,\ \log2,\ \log3,\ \log5,\ \ldots$$

在 $\overline{\mathbb{Q}}$ 上代数无关（对数取不同素数）。更一般地，原文对 Γ 值表、$l$ 个奇 ζ 值、$p$ 个素数对数和若干 $e^{\alpha_i}$ 给出联合超越次数 $\mathrm{rk}_{\mathbb{Q}}W+l+p+r_{\mathbb{Q}\tau_0}(\alpha)$，$W$ 是 Γ 值的权矩阵；$N>2$ 时分母为 $N$ 的那部分秩为 $1+\varphi(N)/2$。

*证明思路。*

1. 原文先证明一个相对 Ax 判据：对在 $D$ 之外线性无关的 $z$，$\operatorname{trdeg}_F F(z,e^{z})\ge n$ 与 $\omega_F(z_i)$ 线性无关等价。所以只需算 $\omega_F$ 的秩。
2. 固定的周期系统（阿贝尔簇的 $H^1$、多重 ζ 值的混合 Tate 系统）与变动的端点 $e^{z_i}$ 放进同一个比较系统。对固定部分用 $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(P)\le \dim G$ 与 Mumford–Tate 群包含在 $G$ 中这两条输入，下界由第 18 章定理 3.9 给出。
3. 关键的有限计算是固定路径与变动路径的公共对数：在 $F_{\mathrm{ab}}$ 的情形它们只剩 $\mathbb{Q}\tau_0$，在 $F_{\mathrm{o}}$ 的情形是 $𝓛$。
4. 变动部分照搬复 Schanuel 稿的论证：用 [382-3](#/papers/382-3) 的片层逼近和平均阶数界（第 18 章命题 3.6），对次数 $d$ 的多项式比较截断阶数 $Ld$ 处的平均阶数，得到所需群芽，再回到秩等式。
5. 定理 2.4 由定理 2.1 加上 CM 系统的权计算得到：一个 Γ 值的 Laurent 单项式是代数数当且仅当其权为零。

**条件与核验。** 定理 2.1 依赖 [382-3](#/papers/382-3) 第 4 至 7 节与 §8.1 的比较估计，以及 [382-4](#/papers/382-4) 引理 3.1 与定理 1.5，原文第 2 节逐条列出。原文在第 8 节还提出假设 G：对 $\overline{\mathbb{Q}}$ 上光滑拟射影簇上同调的有限直和，$\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(P)\le \dim G$。它与第 18 章定理 3.9 合起来就是这些系统的 Grothendieck 周期猜想；原文只在把定理 2.1 的完整公式推广到 $(F_{\mathrm{KZ}},𝓛)$ 时用到它，并说明如何从公开 Lean 库读出这一假设，定理 2.3 不用它。原文声明全文主要由 AI 生成，没有任何部分经人核读理解；Lean 只检查了相对 Ax 判据、有限计数的归约和有限支撑的过渡，上游结论作为参数。[第 18 章注 7.3](#/read/period-orbit-theorem)提到这篇稿件，本节给出完整陈述。

**出处。** Christopher D. Long、Antoine-Auguste Le Blanc，Hexagon 2612.01535v1，2026-12-13，[https://hexagonmath.org/2612.01535v1](https://hexagonmath.org/2612.01535v1)。

## 一点处的模 Schanuel 与 Nesterenko 猜想

**问题。** 对非 CM 点 $\tau\in ℍ$，问 $q,\tau,\pi$ 与 Eisenstein 级数的值生成的域的超越次数。Nesterenko 定理给出 $q,E_2,E_4,E_6$ 中至少三个代数无关；Nesterenko 2001 年的猜想要求 $\tau,q,E_2,E_4,E_6$ 中至少四个。

**定理 3.1（一点处的非 CM 模 Schanuel）（预印本定理）。** 设原文第 2 节列出的上游结论成立（见条件与核验）。则对每个非 CM 点 $\tau\in ℍ$，

$$\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(q,\tau,\pi,E_2(\tau),E_4(\tau),E_6(\tau))\ge5.$$

等价地，$\overline{\mathbb{Q}}(q,\tau,\pi,j(\tau),j'(\tau),j''(\tau))$ 的超越次数至少为 5；对 $j(E)=j(\tau)$ 且 $g_2,g_3$ 在 $\mathbb{Q}(j(\tau))$ 上代数的 Weierstrass 模型，$\overline{\mathbb{Q}}(g_2,g_3,q,\omega_1,\omega_2,\eta_1,\eta_2)$ 的超越次数至少为 5。

**推论 3.2（预印本定理）。** 在定理 3.1 的前提下，设 $\tau\in ℍ$ 非 CM。

1. $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(\tau,q,E_2,E_4,E_6)\ge4$（Nesterenko 的五数猜想），且 $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(\tau,j,j',j'')\ge3$（一点处带导数的模 Schanuel 猜想）。
2. 若 $\tau$ 是代数数，则 $q,\pi,E_2(\tau),E_4(\tau),E_6(\tau)$ 代数无关。
3. 若 $q$ 是代数数且 $0<|q|<1$，则 $\pi,\log q,E_2,E_4,E_6$ 代数无关。
4. 若 $E$ 是 $\overline{\mathbb{Q}}$ 上的非 CM 椭圆曲线，则 $q,\omega_1,\omega_2,\eta_1,\eta_2$ 代数无关。
5. 若 $E_2(\rho)=0$，则 $\rho$ 非 CM，且 $\rho,e^{2\pi i\rho},\pi,E_4(\rho),E_6(\rho)$ 代数无关；特别地 $E_2$ 的每个零点都是超越数。

*证明思路。*

1. 取 Legendre 参数 $\lambda$ 使 $j(\tau)$ 等于 Legendre 曲线的 $j$ 不变量。由 Ramanujan 微分方程和 Eisenstein 级数与 Weierstrass 不变量的齐次关系，$\overline{\mathbb{Q}}(\lambda,q,\omega_1,\omega_2,\eta_1,\eta_2)$ 与定理中两个域有相同的代数闭包。这一步是显式计算。
2. 考虑 Legendre 族的 $H^1$ 与 $q$ 的 Kummer 系统的直和。它的群是五维的 $\mathrm{GL}_2⋉_{\det}\mathrm{G}_a$。
3. 由 Serre 开像定理（非 CM）与定理 1.6，在足够大的尺度上 2 进单值群等于这个五维群。
4. 用 [382-3](#/papers/382-3) 的片层逼近、定理 5.2、5.5、6.1 与命题 7.1 的平均阶数界，对一个固定的横截 jet 滤过得到矛盾，于是超越次数至少为 5。
5. 推论由定理 3.1 代入各特殊情形得到；例如 $\tau$ 是代数数时它不贡献超越次数，剩下五个数必须代数无关。

**条件与核验。** 原文标题与摘要称 Nesterenko 猜想“成立”。论证把 [382-3](#/papers/382-3) 命题 2.1、第 4 节、定理 5.2、5.5、6.1、命题 7.1、定理 7.3 与 [382-4](#/papers/382-4) 引理 3.1 作为已知，原文第 2 节逐条列出并说明取其内部证明为已知；不用 382-4 的定理 1.1、1.5，也不用 [382-5](#/papers/382-5)。所以定理 3.1 与推论 3.2 是以未经同行评审的预印本为前提的条件定理。原文声明工作绝大部分由 AI 模型在作者主导下完成，部分内容经人核读；没有 Lean 形式化，也没有独立核验的记录。原文把多个 Hecke 轨道的情形列为猜想 6.1，见下一节。

**出处。** Dave Goel，Hexagon 2612.01582v1，2026-12-13，[https://hexagonmath.org/2612.01582v1](https://hexagonmath.org/2612.01582v1)。

## 多个 Hecke 轨道上的模 Schanuel

**问题。** 对位于不同 $\mathrm{GL}_2^{+}(\mathbb{Q})$ 轨道上的若干非 CM 点，确定 $\tau_i,j(\tau_i),j'(\tau_i),j''(\tau_i)$ 的联合超越次数。记 $J(\tau)=(\tau,j(\tau),j'(\tau),j''(\tau))$。

**定理 4.1（绝对界）（预印本定理）。** 设定理 1.7 对 Legendre 同调、Tate 与 Kummer 块在其乘积底上的和成立。设 $\tau_1,\ldots,\tau_n\in ℍ$ 非 CM 且两两位于不同的 $\mathrm{GL}_2^{+}(\mathbb{Q})$ 轨道，$r=\dim_{\mathbb{Q}}⟨1,\tau_1,\ldots,\tau_n⟩-1$。则 $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(J(\tau_1),\ldots,J(\tau_n))\ge3n$，并且加入 $\pi$ 与 $q(\tau_1),\ldots,q(\tau_n)$ 后超越次数至少为 $3n+1+r$。

**定理 4.2（相对界）（预印本定理）。** 设定理 1.7、[382-6](#/papers/382-6) 的混合 Tate 表示与 1-动机的比较成立。设 $\tau_1,\ldots,\tau_m$ 两两位于不同轨道且 $j(\tau_i)$ 都超越，$(F,D)$ 取定理 2.1 中的两种之一。则对每个有限复数组 $z$，$\operatorname{trdeg}_F F(J(\tau_1),\ldots,J(\tau_m),z,e^{z})\ge3m+r_D(z)$。

**推论 4.3（预印本定理）。** 在定理 4.2 的前提下，若 $\rho_1,\ldots,\rho_n$ 是 $E_2$ 的零点且两两位于不同轨道，则 $e$ 与 $\rho_i,q(\rho_i),E_4(\rho_i),E_6(\rho_i)$（$1\le i\le n$）共 $4n+1$ 个数在 $F_{\mathrm{o}}$ 上代数无关。若定理 4.1 中各点的 $j$ 都是代数数，则 $\pi$ 与 $\tau_i,j'(\tau_i),j''(\tau_i)$ 共 $3n+1$ 个数在 $\overline{\mathbb{Q}}$ 上代数无关。

*证明思路。* 原文先由定理 1.7 得到一个逐点包含：把有理方向提升为向量场，并把邻近点的 Mumford–Tate 群放进同一个代数群，得出该点的 Mumford–Tate Lie 代数包含在比较差的对数微分像中。之后在椭圆框架与路径框架中数绝对方向：不同轨道的非 CM 曲线互不同源，每条曲线贡献三个无迹方向，路径与 Kummer 块贡献 $1+r$。相对情形再证明固定周期在变动时保持不变。

**条件与核验。** 原文写明全部新结论都用 [383-3](#/papers/383-3) 定理 7.6 (ii)，原文称已推出前一节稿件猜想 6.1 的两个界；也就是说，定理 4.1 以 383-3 的有限精度比较为前提，相对版本另用 [382-6](#/papers/382-6) 与 1-动机比较。原文声明全文主要由 AI 生成，没有任何部分经人核读；Lean 只检查了若干归约。

**出处。** Christopher D. Long、Antoine-Auguste Le Blanc，Hexagon 2612.01619v1，2026-12-13，[https://hexagonmath.org/2612.01619v1](https://hexagonmath.org/2612.01619v1)。

## 代数自变量处的模值与 Bertrand 猜想

**问题。** 记 $J(q)=j(\tau)=q^{-1}+744+\cdots$，$D=q\,d/dq$。代数自变量指 $q\in\overline{\mathbb{Q}}$ 且 $0<|q|<1$。Nesterenko 定理给出单个代数自变量处 $J,DJ,D^2J$ 代数无关。Bertrand 的两个猜想问多个代数自变量处的情形：(i) 若 $n\ge2$ 个代数自变量处的 $3n$ 个数 $D^mJ(q_i)$（$0\le m\le2$）代数相关，则有两个 $q_i,q_j$ 乘法相关；(ii) 若不可约多项式 $P\in\mathbb{Q}[X,Y]$ 使 $P(J(q_1),J(q_2))=0$，则 $q_1,q_2$ 乘法相关且 $P$ 是某个模多项式 $Φ_s$ 的有理倍数。

**定理 5.1（预印本定理）。** 设定理 1.7 成立。设 $q_1,\ldots,q_n$ 是代数自变量，$I$ 从每个乘法相关类中恰取一个指标，$z_i$ 是 $q_i$ 的对数，$\ell_1,\ldots,\ell_b$ 是若干非零代数数的对数，$\theta=2\pi i,L_1,\ldots,L_r$ 是 $\theta,z_1,\ldots,z_n,\ell_1,\ldots,\ell_b$ 张成的有理空间中含 $\theta$ 的一组基。记 $𝒥(q)=(J(q),DJ(q),D^2J(q))$，$k=|I|$。则 $(\theta,L_1,\ldots,L_r,𝒥(q_h):h\in I)$ 在 $\overline{\mathbb{Q}}$ 上代数无关；记 $F=\overline{\mathbb{Q}}(\theta,L_1,\ldots,L_r)$，$K=\overline{\mathbb{Q}}(𝒥(q_i):1\le i\le n)$，则 $\operatorname{trdeg}K=3k$，$\operatorname{trdeg}FK=1+r+3k$。

**推论 5.2（预印本定理）。** 设定理 1.7 成立，则 Bertrand 的两个猜想成立。

**命题 5.3（定量形式）（预印本定理）。** 在定理 5.1 的前提下，存在依赖于该数组 $v$ 的常数 $C>0$，使对每个 $T\ge2$ 与每个次数、degree 和仿射高度都不超过 $T$ 的非零多项式 $P\in\overline{\mathbb{Q}}[X_1,\ldots,X_N]$，有 $|P(v)|>\exp(-T^{C})$。

*证明思路。* 对每个代表自变量取格 $\mathbb{Z}+\mathbb{Z}z_i/\theta$ 的椭圆曲线。它的周期矩阵第一行与一个常值 Kummer 系统一起，用代数方程在局部孤立出比较图上的点。定理 1.7 于是把超越次数从下方界为一个混合 Mumford–Tate 群的维数，原文计算这个群。同一类内的代数关系由经典模方程及其前两阶导数给出，由此得到关系理想的完整描述。定量形式来自定理 1.7 的间隙结论。

**条件与核验。** 原文摘要写明以 OpenAI 的有限精度比较定理为前提，正文每条主结论都写成“设 [383-3](#/papers/383-3) 定理 7.6 (ii) 成立”。定理 5.1 与推论 5.2 在 Lean 4 中形式化为 `bertrand_main` 与 `bertrand_corollary`，两者都把编码 383-3 定理 7.6 (ii) 中提升与淹没部分（$g=1$、固定无穷尺度）的命题作为显式假设，形式化不证明这一比较定理。原文声明初稿由 AI 生成，作者重组修改，部分内容经人核读。

**出处。** Quanyu Tang、Lei Wu、Shenhao Xu，Hexagon 2612.03396v1，2026-12-17，[https://hexagonmath.org/2612.03396v1](https://hexagonmath.org/2612.03396v1)。

## 分裂 1-动机的子群转移

**问题。** 把复 Schanuel 稿中“局部像包含所需群芽”（第 18 章命题 4.2）推广到阿贝尔簇与变动的椭圆曲线族上的分裂 1-动机。

**需要的定义。** 设 $E_0$ 是含 $i$ 的数域，$W/E_0$ 是光滑不可约仿射簇，$x\in W(\mathbb{C})$ 在 $\overline{\mathbb{Q}}$ 上一般，$f\in E_0[W]$ 满足 $f(x)∉\overline{\mathbb{Q}}$。情形 I：$A$ 是 $E_0$ 上的极化阿贝尔簇，$G=\mathrm{MT}(A)$，$X$ 是 $A^m$ 的阿贝尔子商，给定截面 $P:W\to X$ 与单位 $y_1,\ldots,y_r$。情形 II：$\lambda:W\to\mathbb{P}^1\setminus\{0,1,\infty\}$ 非常值，$f=\lambda$，Legendre 族 $E_\lambda$，$G=\mathrm{GL}_2$，$X=E_\lambda^m$。两种情形都令环境群 $M=G⋉(V\oplus\mathbb{Q}(1)^r)$，$V=H_1(X,\mathbb{Q})$，比较差映射 $Φ(w)=c(w)^{-1}\sigma(w)$，$c$ 是比较矩阵，$\sigma$ 是在 $x$ 处与 $c$ 相等的代数候选矩阵，$\omega=Φ^{-1}dΦ$。

**定理 6.1（一致的移动片层子群转移）（预印本定理）。** 设原文第 2 节列出的上游结论成立。在情形 I 或 II 中：

1. 对充分大的尺度 $k$，[382-3](#/papers/382-3) 的细片层逼近上算术 2 进单值像的 Zariski 闭包连通，等于 $M$ 的某个映满 $G$ 的连通 $\mathbb{Q}$ 子群 $H_k$，并且整个细片层满足 $Φ(S_k)\subset H_{k,\mathbb{C}}$。
2. 存在映满 $G_{\mathbb{C}}$ 的连通复代数子群 $H^{*}$ 与切向量 $v\in T_xW$，使 $(H^{*},1)$ 包含在 $Φ$ 在 $x$ 处的芽中，$\omega_x(v)\in\mathrm{Lie}(H^{*})$，并且 $df_x(v)\ne0$。

*证明思路。* 用光滑除子胀开给出高维阿贝尔概形上点的相对 $H^1$ 的相容表示；在固定有限图册中用有符号二进倍增控制万有向量扩张上的路径修正；证明一个一次仿射线性的 Levi 剪切，得到一致的局部理想生成和接触阶界。最后套用 [382-3](#/papers/382-3) 定理 5.2、5.5、6.1 与命题 7.1 的形式，在细片层上得到一致的平均 jet 阶界 $h/q\le(3-\eta_0)d/\eta_0$，与子群不包含时的计数矛盾。

**条件与核验。** 原文第 2 节逐条列出取自 [382-3](#/papers/382-3)、[382-5](#/papers/382-5) 与 [382-4](#/papers/382-4) 第 3.1–3.3、5.1、6.2 节的陈述，取其内部证明为已知，不用 382-4 定理 1.1、1.5。情形 I 还用 Deligne 的绝对 Hodge 圈定理。定理 6.1 本身不是超越性结论，它是下两节的引擎。原文声明工作绝大部分由 AI 模型完成，部分内容经人核读；没有 Lean 形式化。

**出处。** Dave Goel，Hexagon 2612.01622v1，2026-12-13，[https://hexagonmath.org/2612.01622v1](https://hexagonmath.org/2612.01622v1)。

## 阿贝尔簇上的 Lindemann–Weierstrass 定理与四指数定理

**问题。** 对 $\overline{\mathbb{Q}}$ 上固定的阿贝尔簇 $A$，问它的周期、点的阿贝尔对数与第二类坐标、以及普通指数一起的超越次数。

**需要的定义。** 记 $P_0$ 为 $A$ 的比较矩阵，$G=\mathrm{MT}(A)$。$X$ 是 $A^m$ 的阿贝尔子商，$X^{♮}$ 是其万有向量扩张，$\ell$ 是 $P\in X(\mathbb{C})$ 经 $\overline{\mathbb{Q}}$ 上局部代数截面提升后的对数，其后 $\dim X$ 个坐标称为第二类坐标。称 $(X,P,y)$ 满足独立秩条件，如果 $\mathbb{Z}P$ 的 Zariski 闭包的单位分支是 $X$，且 $y_1,\ldots,y_r$ 乘法无关。

**定理 7.1（分裂半阿贝尔 Schanuel）（预印本定理）。** 设定理 6.1 与原文附录列出的上游结论成立（见条件与核验）。若 $(X,P,y)$ 满足独立秩条件，则 $\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(P,y,P_0,\ell,\tau_0,\log y)\ge \dim G+2\dim X+r$。一般地，对 $P_1,\ldots,P_m\in A(\mathbb{C})$ 与 $y_1,\ldots,y_r$，下界为 $\dim\mathrm{MT}(A)+2\dim X+r'$，$X$ 是 $\mathbb{Z}(P_1,\ldots,P_m)$ 闭包的单位分支，$r'$ 是 $y$ 生成的群模单位根的秩。

**定理 7.2（阿贝尔 Lindemann–Weierstrass）（预印本定理）。** 在定理 7.1 的前提下，设 $z_1,\ldots,z_m\in\mathrm{Lie}(A)(\overline{\mathbb{Q}})$，$X\subseteq A^m$ 是 Lie 代数含 $(z_1,\ldots,z_m)$ 的最小阿贝尔子簇，$u_1,\ldots,u_r\in\overline{\mathbb{Q}}$ 有理线性无关，$P_i=\exp_A(z_i)$，$\zeta_P$ 为第二类坐标。则 $\operatorname{trdeg}\overline{\mathbb{Q}}(P_0,P,\zeta_P,e^{u_1},\ldots,e^{u_r})=\dim G+2\dim X+r$，四个子域 $\overline{\mathbb{Q}}(P_0)$、$\overline{\mathbb{Q}}(P)$、$\overline{\mathbb{Q}}(\zeta_P)$、$\overline{\mathbb{Q}}(e^{u})$ 相互代数无关。

**推论 7.3（椭圆 Lindemann–Weierstrass）（预印本定理）。** 在定理 7.1 的前提下，设 $E/\overline{\mathbb{Q}}$ 是椭圆曲线（CM 与否均可），$t_1,\ldots,t_s\in\overline{\mathbb{Q}}$ 有理线性无关，$p_1,\ldots,p_n\in\overline{\mathbb{Q}}$ 在 $k$ 上线性无关。则 $e^{t_1},\ldots,e^{t_s},℘(p_1),\ldots,℘(p_n),\zeta_\Omega(p_1),\ldots,\zeta_\Omega(p_n)$ 在 $\overline{\mathbb{Q}}(\omega_1,\omega_2,\eta_1,\eta_2)$ 上代数无关。原文称这是 Bertolin–Waldschmidt 的猜想 2.3。

**定理 7.4（对数的代数无关与四指数）（预印本定理）。** 在定理 7.1 的前提下，设 $A$ 是单的，$P_1,\ldots,P_m\in A(\overline{\mathbb{Q}})$ 模挠点在 $\mathrm{End}^0(A)$ 上线性无关，$\alpha_1,\ldots,\alpha_r\in\overline{\mathbb{Q}}^{\times}$ 乘法无关。则 $P_i$ 的阿贝尔对数的 $gm$ 个坐标、第二类坐标的 $gm$ 个坐标与 $\log\alpha_1,\ldots,\log\alpha_r$ 在 $\overline{\mathbb{Q}}(P_0)$ 上代数无关。对椭圆曲线 $E/\overline{\mathbb{Q}}$：若 $x_1,x_2$ 与 $y_1,y_2$ 各自在 $k$ 上线性无关，则四个点 $\exp_E(x_iy_j)$ 中至少一个不在 $E(\overline{\mathbb{Q}})$ 中（椭圆四指数）。

*证明思路。* 代数端点的基本情形用 [382-3](#/papers/382-3) 定理 7.3 与 [382-5](#/papers/382-5) 算出直和混合 Hodge 结构的 Mumford–Tate 群为环境群，得到满秩。一般情形对分裂 1-动机作极小性归纳：由定理 6.1（情形 I）得到群芽，再在子群图闭包的光滑射影模型上分“零留数”与“紧 Albanese”两种情形排除秩亏。定理 7.2 与推论 7.3 由 Wüstholz 型非挠引理把代数切向量的情形化为定理 7.1；定理 7.4 取代数点代入定理 7.1。

**条件与核验。** 原文标题称这三个猜想“为真”。论证以前一节定理 6.1 与 [382-3](#/papers/382-3)、[382-5](#/papers/382-5) 为前提，原文附录逐条列出并取其内部证明为已知，不用 [382-4](#/papers/382-4) 的 Schanuel 定理。所以本节结论以三篇未经同行评审的预印本（其中一篇是同一作者的稿件）为前提。原文声明工作绝大部分由 AI 模型完成，部分内容经人核读；没有 Lean 形式化，也没有独立核验的记录。

**出处。** Dave Goel，Hexagon 2612.01642v1，2026-12-13，[https://hexagonmath.org/2612.01642v1](https://hexagonmath.org/2612.01642v1)。

## 任意复格上的椭圆 Schanuel 定理

**问题。** 去掉 $g_2,g_3$ 是代数数的限制，对任意复格陈述椭圆版本的 Schanuel 下界。记 $K=\overline{\mathbb{Q}}(t,e^{t},g_2,g_3,p,℘(p),\zeta_\Omega(p))$，$t=(t_1,\ldots,t_s)$，$p=(p_1,\ldots,p_n)$，$p_i∉\Omega$。

**定理 8.1（任意格上的分裂半椭圆 Schanuel）（预印本定理）。** 设原文附录列出的上游输入成立（见条件与核验）。对任意复格 $\Omega$，令 $s'$ 为 $t$ 在 $\mathbb{C}/2\pi i\mathbb{Q}$ 中张成空间的维数，$n'$ 为 $p$ 在 $\mathbb{C}/(\Omega\otimes\mathbb{Q})$ 中张成的 $k$ 向量空间的维数。则

$$\operatorname{trdeg}_{\overline{\mathbb{Q}}}K(\omega_1,\omega_2,\eta_1,\eta_2)\ge s'+\frac{4}{[k:\mathbb{Q}]}+2n'.$$

原文称这是 Bertolin–Waldschmidt 的猜想 4.1 与 4.3。

**定理 8.2（预印本定理）。** 在定理 8.1 的前提下，设 $t$ 有理线性无关，$p$ 在 $k$ 上线性无关。则 $\operatorname{trdeg}_{\overline{\mathbb{Q}}}K\ge s+2n-1$，若 $2\pi i\in\sum\mathbb{Q}t_i$ 且 $\Omega\subseteq\sum kp_i$；否则 $\operatorname{trdeg}_{\overline{\mathbb{Q}}}K\ge s+2n$（猜想 2.1）。特别地 $\operatorname{trdeg}\overline{\mathbb{Q}}(g_2,g_3,p,℘(p),\zeta_\Omega(p))\ge2n$（椭圆 Schanuel 猜想，猜想 2.2）。

**定理 8.3（预印本定理）。** 在定理 8.1 的前提下，设 $g_2,g_3\in\overline{\mathbb{Q}}$。(1) 若 $e^{t_\ell}\in\overline{\mathbb{Q}}^{\times}$，$t$ 有理线性无关，$p$ 在 $k$ 上线性无关，且对 $i\le m$ 有 $℘(p_i)\in\overline{\mathbb{Q}}$、对 $i>m$ 有 $\zeta_\Omega(p_i)\in\overline{\mathbb{Q}}$，则 $t_1,\ldots,t_s,p_1,\ldots,p_n$ 代数无关（猜想 2.4）。(2) 若 $\zeta_\Omega(p)\in\overline{\mathbb{Q}}$，$\alpha\in\overline{\mathbb{Q}}$ 不是 0 也不是 $E_\Omega$ 的自同构，则 $\zeta_\Omega(\alpha p)$ 超越（猜想 2.8）。

*证明思路。* $j(\Omega)$ 代数时化为前一节。$j(\Omega)$ 超越时，把变动的 Legendre 参数转移到子群图闭包的光滑开集上，用定理 6.1（情形 II）。由 Lang–Néron 有限生成定理与 2 进 Kummer 整除性，椭圆平移的几何单值群在 $\mathrm{SL}_2⋉(\mathbb{Q}^2)^m$ 中 Zariski 稠密。用 $[𝔭,𝔭]=𝔭$ 把椭圆平移与相关的环面单值分开，再投影到[第 18 章定理 2.2](#/read/period-orbit-theorem) 的微分独立性，得到秩 $4+2m+r$。定理 8.2、8.3 由一个无极点的周期交计数从定理 8.1 推出。

**条件与核验。** 原文标题称椭圆 Schanuel 猜想成立并完成 Bertolin–Waldschmidt 的全部七个猜想，而推论 1.5 的原话是“在附录列出的上游输入下”七个猜想成立。这些输入是同一作者的前两篇稿件（第 6、7 节）、[382-3](#/papers/382-3)、[382-5](#/papers/382-5) 与 [382-4](#/papers/382-4) 定理 1.5，都未经同行评审。原文还提到同期 Peng 与 Wu 的条件结果覆盖了其中若干猜想。原文声明工作绝大部分由 AI 模型完成，部分内容经人核读；没有 Lean 形式化。

**出处。** Dave Goel，Hexagon 2612.01656v1，2026-12-13，[https://hexagonmath.org/2612.01656v1](https://hexagonmath.org/2612.01656v1)。

## Γ 值、素数对数、奇 ζ 值与偶 β 值

**问题。** 给出一组明确的有理自变量，使这些点上的 Γ 值与 $\pi$、全体素数对数、奇 ζ 值、偶 β 值一起代数无关；并对任意自变量给出判据。

**需要的定义。** 记 $𝒯$ 为 $(\log p)_{p}$、$(\zeta(2j+3))_{j\ge0}$ 与 $(\beta(2j+2))_{j\ge0}$ 组成的族。对 $x=(x_i)_{i\in I}$，$x_i\in\mathbb{Q}\setminus\mathbb{Z}$，令 $𝒜(x)=(\pi,(\Gamma(x_i))_{i\in I},𝒯)$。记 $U_N=(\mathbb{Z}/N\mathbb{Z})^{\times}$，$\{y\}=y-\lfloor y\rfloor$。分母整除 $N$ 时令 $C_{x,N}(u)=\{ux\}-1/2$（$u\in U_N$），这是 Stickelberger 矩阵中心化后的列。原文定义 1 给出一张表 $𝔅$：对每个 $d\ge3$，按 $d$ 的素数幂分解规定局部剩余的取法，取“定向”单位 $b$ 的 $\min(b,d-b)/d$ 组成 $𝔅_d$，$𝔅=⋃_{d\ge3}𝔅_d$。

**定理 9.1（明确族）（预印本定理）。** 设原文所用的 Lean 库定理成立（见条件与核验）。则族 $𝒜(𝔅)$ 在 $\overline{\mathbb{Q}}$ 上代数无关。对每个 $N>2$，$𝔅$ 中分母整除 $N$ 的自变量恰有 $\varphi(N)/2$ 个。例如 $\pi,\log2,\log3,\Gamma(1/3),\Gamma(1/4),\Gamma(1/5),\Gamma(2/5),\zeta(3),\zeta(5),\beta(2),\beta(4)$ 代数无关。

**定理 9.2（任意自变量的判据）（预印本定理）。** 在同样前提下，$𝒜(x)$ 代数无关当且仅当对每个有限 $J\subseteq I$ 和每个被所有分母整除的 $N$，矩阵 $(C_{x_j,N}(u))_{u\in U_N,\,j\in J}$ 在 $\mathbb{Q}$ 上列满秩；取最小公分母即可。

**推论 9.3（预印本定理）。** 在同样前提下，记 $F$ 为 $\overline{\mathbb{Q}}$ 上由 $𝒜(𝔅)$ 生成的域，$F_{\mathrm{all}}$ 为再添入全体正有理数处 Γ 值所得的域，则 $F_{\mathrm{all}}=F(\sqrt{\pi})$，$[F_{\mathrm{all}}:F]=2$。

*证明思路。*

1. Γ 部分：由 Lean 库中 CM 周期的分次与标签定理，Γ 值的乘法类线性无关推出代数无关，而 $\Gamma(x)$ 的标签是 $1-\{gx\}$。判据因此化为 Stickelberger 列的秩，这是有限的线性代数。
2. 两个系数域：素数对数在纯几何周期域 $\mathcal{P}$ 上代数无关；奇 ζ 值与 β 值是 Dirichlet L 值，由注 1.5 中的 Lean 定理在 1-动机周期域 $F_1$ 上代数无关。原文证明 $\pi$ 与每个 Γ 值的某个正幂都在 $\mathcal{P}\cap F_1$ 中，从而三部分可以合并。
3. 算术部分：用奇本原特征分离分母，再用约化纤维上的差分离剩余的列，证明 $𝔅$ 在所有层同时满秩。推论 9.3 来自一个整约化：$C(P_N)=\bigoplus_{y\in𝔅[N]}\mathbb{Z}C_{y,N}$。

**条件与核验。** 定理 9.1 与 9.2 的超越性输入全部是 382 系列公开 Lean 库中的定理（`Grading.assembled`、`Labels.assembled`、`GammaLabels.assembled`、`OneGeometric.assembled`、`DirichletOverOne.assembled` 等），原文说明 382-6 的主定理单独不够。其中 `DirichletOverOne.assembled` 就是[周期轨道的应用一章定理 1.6](#/read/period-applications)，没有公开的文字证明。原文的 Lean 形式化 `FourRows.joint_independence` 在导入上述库定理后不再附加数学假设，公理只有 Lean 的三条标准公理；原文说明这不同于独立的内核重放，也不等于核验所引稿件的每一步。原文声明主要由 AI 生成，部分内容经人核读。

**出处。** xiang li，Hexagon 2612.02052v1，2026-12-14，[https://hexagonmath.org/2612.02052v1](https://hexagonmath.org/2612.02052v1)。

## 从 −1 到 i 的路径：偶 β 值与奇 ζ 值

**问题。** 用 $-1$ 与 $i$ 两个端点之间的路径，重新证明 $\pi$、$\log2$、偶 β 值与奇 ζ 值的联合代数无关，并给出它们的有理函数的无理性指数。

**需要的定义。** 记 $\mathrm{Li}_k(z)=\sum_{n\ge1}z^n/n^k$，$D_k=\mathrm{Li}_k(i)-\mathrm{Li}_k(-1)$。例如 $D_2=\pi^2/16+i\beta(2)$，$D_3=\frac{21}{32}\zeta(3)+i\pi^3/32$。一般地，$k$ 为偶数时 $\mathrm{Im}\,D_k=\beta(k)$，$k$ 为奇数时 $\mathrm{Re}\,D_k$ 是 $\zeta(k)$ 的非零有理倍，另一部分是 $\pi^k$ 的有理倍。

**引理 10.1。** 在 $\mathbb{C}\setminus\{0,1\}$ 上取 $a=dz/z$，$b=dz/(1-z)$。对每个 $k\ge1$，存在从 $-1$ 到 $i$、绕数不同的 $k$ 条路径 $\gamma_0,\ldots,\gamma_{k-1}$ 的有理组合 $\Gamma_k$，系数和为 1，使 $∫_{\Gamma_k}a^j=0$（$1\le j<k$）且 $∫_{\Gamma_k}a^{k-1}b=D_k$。

*证明。* $\gamma_m$ 沿实轴从 $-1$ 到 $-1/2$，在半径 $1/2$ 的圆上转角 $2\pi(m-1/4)$，再沿虚轴到 $i$，所以 $∫_{\gamma_m}a=2\pi i(m-1/4)$。逐次积分得 $∫_{\gamma_m}a^{k-1}b=\mathrm{Li}_k(i)-\sum_{j=1}^{k}\mathrm{Li}_j(-1)\Delta_m^{k-j}/(k-j)!$，$\Delta_m=2\pi i(m-1/4)$，它是 $m$ 的至多 $k-1$ 次多项式，在 $m=1/4$ 处取值 $D_k$；而 $∫_{\gamma_m}a^j=\Delta_m^j/j!$ 在 $m=1/4$ 处为零。取 $m=0,\ldots,k-1$ 处在 $1/4$ 的 Lagrange 插值系数即可。∎

**定理 10.2（预印本定理）。** 设原文第 3 节的输入成立，则 $\pi,\log2,\beta(2),\zeta(3),\beta(4),\zeta(5),\beta(6),\ldots$ 在 $\overline{\mathbb{Q}}$ 上代数无关。

**定理 10.3（预印本定理）。** 设定理 1.9 与定理 1.8 的逼近部分成立，则 $\mu(\beta(2))=2$。

**定理 10.4（预印本定理）。** 设定理 10.2 的输入与定理 1.8 的逼近部分成立。对定理 10.2 中有限个不同的数组成的 $\xi$ 和实代数系数的非常值有理函数 $R$，$R(\xi)$ 有定义、是超越数，且 $\mu(R(\xi))=2$。

*证明思路。* 对定理 10.2：路径同调截断到长度 $k$ 是 $\mathbb{Q}(i)$ 上的混合 Tate 对象，原文取它的一个子商 $0\to\mathbb{Q}(k)\to E_k\to\mathbb{Q}(0)\to0$，比较矩阵为第一行 $(1,0)$、第二行 $(D_k,(2\pi i)^k)$；引理 10.1 保证长度小于 $k$ 的纯 $a$ 幂被消去。对这些二维扩张的直和用周期轨道定理（注 1.5），Galois 作用的轨道张满，得到代数无关。定理 10.3：$\pi$ 与 $D_2$ 在 $𝒞$ 中，所以 $\beta(2)=(D_2-\pi^2/16)/i\in𝒞$，它无理（定理 1.9），再用定理 1.8。定理 10.4：每个 $D_k$ 在 $𝒞$ 中，各数也在 $𝒞$ 中；定理 10.2 保证分母不为零且值不是代数数，再用定理 1.8。

**条件与核验。** 定理 10.2 以 [382-3](#/papers/382-3) 定理 7.3 和路径同调的 Betti、de Rham、2 进实现在 382-3 §8.1 意义下相容为前提。原文说明这是 Goel 另一篇稿件（[Catalan 常数及其同类的超越性](https://github.com/david44hello/paper_catalans-constant-and-its-cousins-are-transcendental)）定理 1.1 的特殊情形的另证。定理 10.3 不用 382-3 定理 7.3，只用定理 1.9 与 Lean 中的曲线周期逼近定理；后者在 382 系列文字稿中没有证明。若定理 1.8 成立，第 15 节的数值上界就被 $\mu(\beta(2))=2$ 取代。原文声明主要由 AI 生成，部分内容经人核读；一位独立 AI 审稿人在定理 10.4 加入之前读过早期稿；随附精确检验与数值路径积分脚本，没有 Lean 形式化。

**出处。** twinheterodox，Hexagon 2612.01661v1，2026-12-13，[https://hexagonmath.org/2612.01661v1](https://hexagonmath.org/2612.01661v1)。

## 素数四次根与奇 ζ 值的另证

**问题。** 用固定直线检验而不是完整的周期轨道论证，证明 $\pi$、素数对数与奇 ζ 值联合代数无关；并研究一种多项式长除法构造的 $\zeta(7)$ 有理逼近。

**定理 11.1（预印本定理）。** 设原文的输入 (G) 成立（见条件与核验）。则对任意有限素数集 $\mathcal{P}$ 与任意有限的奇数 $s\ge3$ 的集合 $A$，$2\pi i$、$(\log p)_{p\in\mathcal{P}}$、$(\zeta(s))_{s\in A}$ 在 $\overline{\mathbb{Q}}$ 上代数无关；$2\pi i$ 可换成 $\pi$。

**定理 11.2（$\zeta(7)$ 的同步逼近）（预印本定理）。** 原文构造有理数 $R_{7,n}$ 与整数 $Q_n=\frac{n^4}{2}\mathrm{C}(2n,n)^5$，$\mathrm{C}$ 为二项式系数，令 $u_{7,n}=(-1)^nQ_n(\zeta(7)-R_{7,n})$；则 $u_{7,n}=\kappa_7n+\lambda_7+O(n^{-1})$，$\kappa_7=\frac{128}{225}(\log2)^4$。设定理 11.1 与定理 1.8 的子空间部分成立，则 $X\le n<2X$、$(b,n)=1$、整数 $a\ne0$ 时 $\max\{|n\zeta(7)-b|,|u_{7,n}-a|\}$ 的最小值为 $X^{-1/2+o(1)}$。在同样前提下 $\mu(\zeta(7))=2$。

*证明思路。* 对每个指标取二维扩张 $0\to\mathbb{Q}(0)\to U\to\mathbb{Q}(-w)\to0$，比较矩阵的逆为第一行 $(1,z)$、第二行 $(0,(2\pi i)^w)$：素数 $p$ 用 $H^1(\mathrm{G}_m,\{1,p\})$，$w=1$，$z=\log p$；奇数 $s$ 用 Dupont 的 ζ 动机拉回到 $\mathbb{Q}(-s)$，$w=s$，$z=\zeta(s)$。用素数四次根上的 Galois 作用算出对数平移的秩，在 $\mathbb{Q}_2$ 上满秩；插值把权 1 与奇权 $s\ge3$ 分开，一个 Betti 行检验有界多重次数的全部单项式。由固定直线检验（第 18 章推论 3.7）与 382-6 引理 3.1 的实现比较，消没的行只能是零。定理 11.2 由定理 11.1 得到 $1,\zeta(7),\kappa_7$ 有理线性无关，再用定理 1.8 的子空间部分。

**条件与核验。** 定理 11.1 以 [382-3](#/papers/382-3) 推论 7.2、[382-6](#/papers/382-6) 引理 3.1 与附录 A、Dupont 的计算为前提；原文第 1 版的标题明确写作条件证明，第 2 版改名但前提相同。Lean 形式化 OddZeta v2 覆盖定理 11.1 与 11.2，把 (G)（几何实现、相容性、整比较与固定直线检验）、(C)（曲线周期子空间定理）、(W)（Waldschmidt 在 $\log2$ 处的测度）作为外部参数；430 个模块的公理只有三条标准公理。原文的无条件部分是逼近的渐近公式、典型约化分母与第 7 阶的确定性搜索。作者核对了最初的长除法构造，未逐步核对其后论证。

**出处。** Jiaming Zhang，Hexagon 2612.01560v2，2026-12-15，[https://hexagonmath.org/2612.01560v2](https://hexagonmath.org/2612.01560v2)。

## p 进 ζ 值与 Kubota–Leopoldt L 值

**问题。** 固定素数 $p$，问奇深度一 $p$ 进 ζ 值与 $p$ 进 L 值是否代数无关。记 $\omega$ 为 Teichmüller 特征，$Z_p(n)=L_p(n,\omega^{1-n})$，它与 Furusho 的 $\zeta_p(n)$ 相差有理因子 $1-p^{-n}$。

**定理 12.1（预印本定理）。** 设原文第 1.1 节列出的比较结果成立。则对每个素数 $p$ 与每个奇数 $n\ge3$，$Z_p(n)$ 在 $\mathbb{Q}$ 上超越。

**定理 12.2（预印本定理）。** 在同样前提下，$Z_p(3),Z_p(5),Z_p(7),\ldots$ 在 $\overline{\mathbb{Q}}$ 上代数无关；族 $(L_p(n,\chi))$（$n\ge2$ 为整数，$\chi$ 跑遍 $\mathbb{Z}_p^{\times}$ 的有限阶偶特征）在 $\overline{\mathbb{Q}}$ 上代数无关。

**定理 12.3（预印本定理）。** 在同样前提下，记 $𝓛_p$ 为 $\overline{\mathbb{Q}}$ 上由非零代数数的 $p$ 进对数生成的域（$\log_pp=0$）。则 $L_p(n,\chi)$（$n\ge2$，$\chi$ 为本原偶 Dirichlet 特征，含导子 1 的特征）在 $𝓛_p$ 上代数无关。

*证明思路。* 单个值：取一个多项式消去局部原函数中较低的多对数，两个分圆层 $p$ 与 $p^2$ 上的平均给出 $(p^{2-n}-p)Z_p(n)$，系数非零；两个层提供所需的独立 Galois 平移。多个值：跟踪被同一对数的幂替代的因子，得到一个线性泛函，它在解析弧上的取值与在公共代数点上的取值在每个 Taylor 阶只差一个条件；在逐段的数位区间上插值，把这一差异变成矛盾。原文把所需的同时比较写成假设 1，并在定理 9.1 中从 [382-8](#/papers/382-8) 的估计推出它。任意导子的情形用 Huber–Wildeshaus 的分圆调节子定理。

**条件与核验。** 原文摘要写作“提出一个证明，假设 OpenAI 的指定比较结果”。这些结果是 [382-8](#/papers/382-8) 命题 7.5、引理 7.6–7.7、命题 7.8、推论 7.9、定理 8.1、命题 8.2、8.5、8.6、命题 9.1、9.2、引理 9.3–9.5、命题 9.6、引理 10.1–10.2、11.5、命题 11.8 与附录 A 的内容，原文说明主要的输运落在 382-8 命题 10.4 的条件之外，需另行推导。原文声明由 AI 系统在约四小时内完成数学，经另一 AI 审稿后改写，部分内容经人核读；没有 Lean 形式化。

**出处。** Morley Davidson，Hexagon 2612.02000v1，2026-12-14，[https://hexagonmath.org/2612.02000v1](https://hexagonmath.org/2612.02000v1)。

## 理想正多面体的体积

**问题。** 双曲空间中五种正理想多面体的体积能否写成 Dirichlet L 值的代数线性组合；若这些 L 值代数无关，体积之间有哪些关系。

**需要的定义。** $\mathrm{Cl}_2(\theta)=\sum_{k\ge1}\mathrm{sin}(k\theta)/k^2$，Lobachevsky 函数 $Л(x)=\frac{1}{2}\mathrm{Cl}_2(2x)$。Gieseking 常数 $G=\mathrm{Cl}_2(\pi/3)$，Catalan 常数 $K=\beta(2)$。$\chi_D$ 是 Kronecker 符号 $(D/\cdot)$，$D\in\{-3,-4,-15\}$；$\chi$ 是模 5、$\chi(2)=i$ 的特征，Gauss 和 $\tau(\chi)=-2\,\mathrm{sin}(4\pi/5)+2i\,\mathrm{sin}(2\pi/5)$。记 $V_{\mathrm{T}},V_{\mathrm{O}},V_{\mathrm{C}},V_{\mathrm{D}},V_{\mathrm{I}}$ 为正理想四面体、八面体、立方体、十二面体、二十面体的体积。

**引理 13.1。** 对模 $N$ 的本原奇特征 $\psi$，$\sum_{j\bmod N}\bar{\psi}(j)\mathrm{Cl}_2(2\pi j/N)=-i\,\tau(\bar{\psi})L(2,\psi)$。

*证明。* $\psi$ 本原时，对每个整数 $k$ 有 $\sum_j\bar{\psi}(j)e^{2\pi ijk/N}=\psi(k)\tau(\bar{\psi})$。把 $k$ 换成 $-k$ 并用 $\psi(-1)=-1$，得 $\sum_j\bar{\psi}(j)\mathrm{sin}(2\pi jk/N)=-i\,\psi(k)\tau(\bar{\psi})$。乘以 $k^{-2}$ 对 $k\ge1$ 求和。∎

**定理 13.2（预印本定理）。** $V_{\mathrm{I}}=-\frac{5}{4}\mathrm{Re}[(1-5i)\overline{\tau}L(2,\chi)]$，其中 $\overline{\tau}$ 是 $\tau(\chi)$ 的复共轭；$V_{\mathrm{D}}=11G+\frac{15\sqrt{15}}{8}L(2,\chi_{-15})$。经典地 $V_{\mathrm{T}}=G=\frac{3\sqrt{3}}{4}L(2,\chi_{-3})$，$V_{\mathrm{O}}=4K$；并且 $V_{\mathrm{C}}=5G$。

**定理 13.3（条件定理）（预印本定理）。** 设域 $F$ 满足 $\overline{\mathbb{Q}}\subseteq F\subseteq\mathbb{C}$，并设 $L(2,\chi_{-3}),L(2,\chi_{-4}),L(2,\chi_{-15}),L(2,\chi),L(2,\bar{\chi})$ 在 $F$ 上代数无关。则 $V_{\mathrm{T}},V_{\mathrm{O}},V_{\mathrm{D}},V_{\mathrm{I}}$ 在 $F$ 上代数无关；若 $\pi$ 在 $F$ 上代数，则 $\pi,V_{\mathrm{T}},V_{\mathrm{O}},V_{\mathrm{D}},V_{\mathrm{I}}$ 在 $\overline{\mathbb{Q}}$ 上代数无关。在 $F=\overline{\mathbb{Q}}$ 的假设下，五个体积之间的多项式关系恰由 $V_{\mathrm{C}}-5V_{\mathrm{T}}$ 生成。

*证明思路。* 十二面体由 120 个特征正交单形 $[5,3,6]$ 组成，Kellerhals 形式的 Lobachevsky 公式给出 $V_{\mathrm{D}}=20G+30[Л(11\pi/30)-Л(\pi/30)]$（Drewitz–Kellerhals 公式乘 120）。展开 $\mathrm{sin}(\pi n/3)\mathrm{cos}(2\pi n/5)$，用两个周期分别为 6 与 5 的有限恒等式把系数写成 $\chi_{-3}$、$\chi_{-15}$ 与 $[5\mid n]$ 的组合，这是有限检查。二十面体放在上半空间中直接积分，再用引理 13.1。条件部分：五个特征本原、奇、非平凡且两两不同，所以五个体积是五个 L 值的代数系数线性型，系数矩阵行列式非零；可逆线性替换保持代数无关。$\pi$ 的部分再用 Lindemann 定理。

**条件与核验。** 定理 13.2 无条件，每个恒等式另有脚本数值检验到 80 位。定理 13.3 的假设对 $F=F_1$ 由注 1.5 中的 Lean 库定理给出（取其 (i) 部分），对含多重 ζ 值的合成域由其 (ii) 部分给出，后者使 $\pi$ 代数；原文明确说明这一 Lean 定理没有公开的文字证明，所知范围内也没有 OpenAI 以外的数学家审读，并且这一推导本身没有形式化。原文还指出，无条件地连 $4K/G$ 是否无理都不知道。原文声明陈述与适用范围经作者核读，证明与脚本由 AI 写成并经机器数值检验，没有专家审读。

**出处。** Guilherme Ferreira da Silva，Hexagon 2612.04175v1，2026-12-19，[https://hexagonmath.org/2612.04175v1](https://hexagonmath.org/2612.04175v1)。

## 半整数处 Γ 导数的奇偶族

**问题。** 对 $s\in\frac{1}{2}\mathbb{Z}$，$s>0$，令偶族 $(\Gamma^{(2n)}(s)/\Gamma(s))_{n\ge1}$ 与奇族 $(\Gamma^{(2n+1)}(s)/\Gamma(s))_{n\ge1}$。问在全部这些族中至多有几个代数相关。记 (Z) 为 $\pi,\zeta(3),\zeta(5),\ldots$ 在 $\mathbb{Q}$ 上代数无关，(Z′) 为再加入 $\log2$ 后仍代数无关。

**定理 14.1（预印本定理）。** 设 (Z) 成立。在全部正半整数 $s\in\{1/2,3/2,5/2,\ldots\}$ 的偶族与奇族中，至多一个代数相关。

**推论 14.2（预印本定理）。** 设 (Z′) 成立。在全部正整数与正半整数处的偶族与奇族中，至多一个代数相关。

*证明思路。* 由 $\log(\Gamma(\frac{1}{2}-t)/\Gamma(\frac{1}{2}))=(\gamma+2\log2)t+\sum_{j\ge2}(2^j-1)\zeta(j)t^j/j$，半整数处的各族是 $\gamma+2\log2$、$\pi^2$ 与奇 ζ 值的有理系数多项式。原文把 Fradin–Bendahi 在整数点的论证写成公理形式（定理 3.1）：在可容许的取值映射下，两个不同的族在三条系数非零条件下不能同时相关。半整数情形需要的解析输入是正割级数的一个正性性质，由正弦与余弦的乘积公式推出。推论 14.2 中，整数点的族相关迫使 $\gamma$ 在 $\pi$ 与奇 ζ 值生成的域上代数，半整数点的族相关迫使 $\gamma+2\log2$ 如此，在 (Z′) 下两者互斥。

**条件与核验。** (Z) 是 [382-6](#/papers/382-6) 的主定理（注 1.5），原文明确把它和 (Z′) 当作假设，不检查其证明；(Z′) 不是 382 系列的主定理，原文列出它的几个可能来源（含第 9 节的稿件），也未检查。对 Euler 常数不作任何假设。原文声明全部内容经作者核读理解，使用了 AI 辅助，计算检查用 SymPy 与 mpmath 完成，没有 Lean 形式化。

**出处。** Aymen Mouaden，Hexagon 2612.03096v1，2026-12-16，[https://hexagonmath.org/2612.03096v1](https://hexagonmath.org/2612.03096v1)。

## Catalan 常数的无理性度量

**问题。** 给出 $\mu(\beta(2))$ 的上界，以及带明确分母范围的有效形式。

**定理 15.1（预印本定理，Lean 形式化）。** 对所有整数 $a$ 与所有充分大的整数 $b$，$|\beta(2)-a/b|>b^{-238.9791}$。因此 $\mu(\beta(2))\le238.9791$。

*证明思路。* 记 $\Delta_N(X)=\det(A_N^0+XL_N)$，定理 1.9 的行列式是 $\Delta_N(\beta(2))$；$Q_N$ 是清分母后的整系数多项式。设 $|\beta(2)-a/b|<b^{-\mu}$，取 $N\approx\mu\log b/\rho$ 使 $Q_N(a/b)\ne0$，则 $1\le|b^{dN}Q_N(a/b)|\le \exp(dN\log b-(\eta+o(1))N^2)$，$\eta=D-\Lambda$，于是 $\mu\le d\rho/\eta$。三个输入各用不同论证：分母指数 $\Lambda$ 由模 $p$ 余秩的一个对所有设计都成立的闭式下界积分得到，用 digamma 值写出；非零性在 $N=4p$ 处把整个铅笔模 $p$ 约化为三个 211 次多项式的乘积，在素数 1429 处验证无根，再由 Chebotarev 密度定理在每个窗口找到素数尺寸；小性通过一个 $4\times4$ Riemann–Hilbert 问题与四叶代数曲线估计，用局部 Airy 与 Bessel 解和极限问题的消没引理。

**定理 15.2（有效形式）（预印本定理）。** 设上游 Design C 构造成立。则对所有整数 $a$ 与所有 $b\ge10^{9.444\times10^{13}}$，$|\beta(2)-a/b|>b^{-270}$；原文另给出 $b^{-271}$（$b\ge10^{1.675\times10^{10}}$）到 $b^{-1000}$（$b\ge10^{30253}$）的若干级，以及对一切 $b\ge2$ 的 $|\beta(2)-a/b|>b^{-13000}$。

*证明思路。* 把上游构造中每个渐近的 $o(p^2)$、$o(p)$、素数分布、坏素数与扰动步骤换成有限 $p$ 的显式不等式：精确验证一个 $59\times58$ 非零性矩阵，给出坏素数余秩下降界，用 Broadbent–Kadiri–Lumley–Ng–Wilk 的 Chebyshev 界作 256 位区间算术认证；对小分母用 12288 位连分数检验到 $b\le10^{1500}$ 并拼接。

**条件与核验。** 两条结论都只用定理 1.9 这一路行列式方法，与本书主线无关。定理 15.1 的原文声明定理及其依赖的全部结果在 Lean 4 中形式化并经内核检查，没有未证步骤，公理只有三条标准公理，建立在 OpenAI 的 $\beta(2)$ 无理性形式化之上；原文同时声明没有任何部分经人核读理解。定理 15.2 的原文所说“无条件”指不用 RH 与 GRH，它以 Litsey 的较早稿件 hexagon:2610.00187v7（Design C 构造，$\mu\le270$）与定理 1.9 为前提；Lean 模块覆盖条件转移引理与 27 级的精确有理验证，区间算术认证在 Lean 之外。若定理 1.8 的逼近部分成立，第 10 节给出 $\mu(\beta(2))=2$。

**出处（定理 15.1）。** Sean Litsey，Hexagon 2612.01200v1，2026-12-11，[https://hexagonmath.org/2612.01200v1](https://hexagonmath.org/2612.01200v1)。

**出处（定理 15.2）。** Robert Kadlec，Hexagon 2612.00149v1，2026-12-02，[https://hexagonmath.org/2612.00149v1](https://hexagonmath.org/2612.00149v1)。

## 曲线周期系数的线性型与数字块

**问题。** 对系数为实曲线周期的线性型 $L=\sum_ia_iu_i-p$，给出考虑 $S$ 进部分的下界，并推出数字展开中重复块与复杂度的结论。

**需要的定义。** 对有限素数集 $S$ 与正整数 $m$，$s_S(m)=\prod_{\ell\in S}\ell^{v_\ell(m)}$，$c_S(m)=m/s_S(m)$。对实数 $x$ 与底 $b\ge2$，$d(x)$ 为其小数部分的 $b$ 进数字序列，$p_b(k)$ 为长度 $k$ 的不同因子个数，$r_b(k)$ 为长度 $k$ 的块第一次重复出现的位置。$𝒱_C$ 为取值有限、因子复杂度 $p_v(k)\le Ck$ 的无穷词全体，$H_N(u,v)$ 为前 $N$ 位中不相同的位数。

**定理 16.1（余因子下降）（预印本定理，Lean 形式化）。** 固定 $a_i\in𝒞\cap\mathbb{R}$（$i\in I$，有限）、有限素数集 $S$ 与 $\eta>0$。对 $u_i\in\mathbb{Z}\setminus\{0\}$、$p\in\mathbb{Z}$，令 $L=\sum_ia_iu_i-p$，$H=\max(‖u‖_\infty,|p|)$。当 $L\ne0$ 且 $H$ 充分大时，$|L|\prod_ic_S(|u_i|)>H^{-\eta}$；这包括 $p=0$ 并允许系数有理相关。若 $1$ 不在 $a_i$ 的有理张成中且 $p\ne0$，右端可乘上 $s_S(|p|)$。

**定理 16.2（分离与数字块）（预印本定理，Lean 形式化）。** 设 $x\in𝒞\cap\mathbb{R}$ 无理，$b\ge2$。对每个 $\eta>0$，当 $j$ 充分大、$0\le i<j$、$p\in\mathbb{Z}$ 时 $|(b^j-b^i)x-p|>b^{-\eta j}$；位置 $i<j$ 处相同的块长度一致地为 $o(j)$；$r_b(k)/k\to\infty$，$p_b(k)/k\to\infty$；对每个 $C\ge1$，$\min_{v\in𝒱_C}H_N(d(x),v)/\log N\to\infty$。这对 $\pi$、$\log2$、$\mathrm{arctan}(1/2)$ 成立；对双纽线常数 $2∫_0^1(1-t^4)^{-1/2}dt$ 在其无理的假设下成立。

*证明思路。* 定理 16.1 对 $z=(u,p)$ 使用定理 1.8 的子空间部分：普通坐标取权 $c_S(|z_i|)$，坐标 $p$ 取权 1 或 $f(p)$；若结论不成立，例外点落在有限个有理真子空间中，在每个子空间上降维重复，直到维数 1。定理 16.2 取 $u=(b^j,-b^i)$ 与 $S$ 为 $b$ 的素因子，$c_S$ 的因子为 1，由定理 16.1 得分离；块长与复杂度的结论由分离式逐步推出。

**条件与核验。** 本节结论只依赖定理 1.8，后者在 Lean 中证明，382 系列文字稿中没有对应论证。原文的 Lean 开发直接导入 OpenAI 对整向量子空间定理的证明，公理只有三条标准公理；用 nanoda 独立重放了 134669 个声明（含上游）。原文声明主要由 AI 生成，部分内容经人核读，正文与归属需另行审查。

**出处。** Mick Darling，Hexagon 2612.03455v1，2026-12-17，[https://hexagonmath.org/2612.03455v1](https://hexagonmath.org/2612.03455v1)。

## 小结

本章十六篇稿件中，凡涉及代数无关的结论都以未经同行评审的上游预印本为前提，没有一条是无条件的；其中声称解决著名猜想的四篇（第 3、7、8 节与第 5 节）分别以 382-3、382-4、382-5 或 383-3 定理 7.6 为前提，第 5 节的 Lean 形式化把后者写成显式假设。无条件的结论只有第 13 节的体积公式、第 15 节的 238.9791，以及第 11 节逼近的渐近部分。第 10 节与第 16 节只用到 Lean 库中的曲线周期定理，文字证明尚缺。

| 定理 | 依赖的上游定理 | 条件类型 |
|---|---|---|
| 定理 2.1、推论 2.2 | 382-3 第 4–7 节，382-4 引理 3.1、定理 1.5 | 以预印本定理为前提 |
| 定理 2.3、2.4 | 同上，382-3 定理 7.3，382-6 | 以预印本定理为前提 |
| 定理 3.1、推论 3.2 | 382-3 定理 5.2、5.5、6.1、7.3，382-4 引理 3.1，Serre 开像定理 | 以预印本定理为前提 |
| 定理 4.1 | 383-3 定理 7.6 (ii) | 以预印本定理为前提 |
| 定理 4.2、推论 4.3 | 383-3 定理 7.6 (ii)，382-6，1-动机比较 | 以预印本定理为前提 |
| 定理 5.1、推论 5.2、命题 5.3 | 383-3 定理 7.6 (ii) | 以预印本定理为前提（Lean 中为显式假设） |
| 定理 6.1 | 382-3，382-5，382-4 第 3、5、6 节 | 以预印本定理为前提 |
| 定理 7.1 至 7.4 | 定理 6.1，382-3，382-5 | 以预印本定理为前提 |
| 定理 8.1 至 8.3 | 定理 6.1、7.1，382-3，382-5，382-4 定理 1.5 | 以预印本定理为前提 |
| 定理 9.1 至推论 9.3 | Lean 库 CM 与周期域定理，DirichletOverOne | 以无文字证明的 Lean 定理为前提 |
| 定理 10.2 | 382-3 定理 7.3 | 以预印本定理为前提 |
| 定理 10.3、10.4 | 定理 1.8、1.9（10.4 另需 10.2） | 以 Lean 定理与预印本定理为前提 |
| 定理 11.1 | 382-3 推论 7.2，382-6 引理 3.1 | 以预印本定理为前提 |
| 定理 11.2 | 定理 11.1、1.8 | 以预印本定理与 Lean 定理为前提 |
| 定理 12.1 至 12.3 | 382-8 第 7–11 节与附录 A，Huber–Wildeshaus | 以预印本定理为前提 |
| 引理 13.1、定理 13.2 | Gauss 和、Lobachevsky 公式 | 无条件（预印本） |
| 定理 13.3 | 五个 L 值代数无关（由 DirichletOverOne 给出） | 另设假设 |
| 定理 14.1、推论 14.2 | 382-6 主定理（(Z)），(Z′)，Fradin–Bendahi | 另设假设 |
| 定理 15.1 | 定理 1.9 | 无条件（预印本，Lean 形式化） |
| 定理 15.2 | 定理 1.9，hexagon:2610.00187v7 | 以预印本定理为前提 |
| 定理 16.1、16.2 | 定理 1.8 | 以 Lean 定理为前提 |
