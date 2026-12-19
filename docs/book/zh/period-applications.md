# 周期轨道的应用

[第 7 章](#/read/period-prelims)和[第 18 章](#/read/period-orbit-theorem)说明了周期轨道定理：周期矩阵满足的代数关系沿单值群的整条轨道成立。本章问，这条定理以及 Lean 库中一条已形式化的代数无关定理，能直接推出哪些新结论。第 1 节把轨道定理写成编号的陈述，并补上 Dirichlet L 值的定义。第 2 节用轨道定理给出一级多重 Eisenstein 值空间维数的下界。第 3 节从 Lean 库中的 Dirichlet L 值代数无关定理推出 Gieseking 常数的超越性。第 4 节在指数周期的情形用同一种轨道论证，前提换成 Fresán–Jossen 的指数周期猜想。第 5 节列表小结。全书主线的定义见[预备知识](#/read/tensors)各章。

## 预备

本节固定 $\overline{\mathbb{Q}}$ 为 $\mathbb{C}$ 中全体代数数构成的域。代数无关与超越次数的定义见[第 7 章](#/read/period-prelims)第 1 节。

**定义 1.1（相容表示的系统与周期矩阵）。** 设系统定义在数域的点上，由光滑拟射影簇的上同调、光滑对、Tate 对象经张量运算和取子商得到，并且它的 Betti 实现、代数 de Rham 实现和 2 进算术实现中的子对象在比较同构下相符，Betti 子对象保持混合 Hodge 结构。这样的系统称为相容表示的系统。取 de Rham 一侧的代数基与 Betti 一侧的有理基，比较同构的矩阵 $P$ 称为它的周期矩阵（从 de Rham 到 Betti）。记 $G$ 为该系统 2 进 Galois 表示在 Betti 标记下代数单值群的单位连通分支。有限扩张基域不改变 $G$。

**定理 1.2（周期轨道定理）（预印本定理）。** 在定义 1.1 的记号下，$G$ 可下降到 $\mathbb{Q}$，并且对每个代数系数多项式 $F\in\overline{\mathbb{Q}}[X_{ij}]$ 和每个 $g\in G(\mathbb{C})$，

$$F(P)=0\implies F(gP)=0.$$

出处为 [382-3 的定理 7.3](#/papers/382-3)，论证见[第 18 章](#/read/period-orbit-theorem)第 3 节。清分母后，$F$ 可以含 $P$ 的逆矩阵的矩阵元以及 Tate 周期的商。

**推论 1.3。** 在定理 1.2 的记号下，$P$ 的矩阵元生成的域对 $\overline{\mathbb{Q}}$ 的超越次数至少为 $\dim G$。

*证明。* 设 $Z$ 是点 $P$ 在 $\overline{\mathbb{Q}}$ 上的 Zariski 闭包，即在 $P$ 处为零的全体代数系数多项式的公共零点集。$\overline{\mathbb{Q}}(P)$ 的超越次数等于 $\dim Z$。由定理 1.2，$Z(\mathbb{C})$ 包含轨道 $G(\mathbb{C})P$。$P$ 可逆，所以 $g\mapsto gP$ 是单射，轨道的维数为 $\dim G$。于是 $\dim Z\ge \dim G$。∎

**定义 1.4（Dirichlet L 值）。** 对模 $N\ge1$ 的 Dirichlet 特征 $\chi$ 和 $\mathrm{Re}\,s>1$，令 $L(s,\chi)=\sum_{m\ge1}\chi(m)m^{-s}$。若 $\chi$ 不能经由 $N$ 的真因子的模分解，称 $\chi$ 为本原的。若 $\chi(-1)=-1$，称 $\chi$ 为奇特征。记 $I$ 为全体二元组 $(n,\chi)$ 的集合，其中 $n\ge2$，$\chi$ 是某个模 $N\ge1$ 的复值本原 Dirichlet 特征，且 $\chi(-1)=(-1)^{n-1}$。$N=1$ 时 $\chi$ 是平凡特征，奇偶条件迫使 $n$ 为奇数，这部分值是 $\zeta(3),\zeta(5),\ldots$。

**定义 1.5（1-动机周期域）。** 记 $F_1$ 为 $\overline{\mathbb{Q}}$ 上由 $\overline{\mathbb{Q}}$ 上全体 1-动机的周期生成的 $\mathbb{C}$ 的子域。

**定理 1.6（Dirichlet L 值的代数无关性）（Lean 库定理，无文字证明）。** 族 $(L(n,\chi))_{(n,\chi)\in I}$ 在 $F_1$ 上代数无关，从而在 $\overline{\mathbb{Q}}$ 上代数无关。

这条定理在 382 至 384 系列预印本随附的公开 Lean 库中以已证定理的形式出现，所在的定理还断言非平凡特征的值在 $F_1$ 与多重 ζ 值生成的域的合成域上代数无关。库中注释引用的稿件标签在同时公开的十二篇稿件里找不到；这些稿件中只有[奇 ζ 值稿](#/papers/382-6)处理平凡特征，它用的是定理 1.2。所以定理 1.6 对非平凡特征没有可读的文字证明，它也不是 Comparator 挑战目标。下面凡用到定理 1.6 的结论，都写成以它为前提的条件定理。

## 一级多重 Eisenstein 值空间的维数

**问题。** 对一级 Eisenstein 级数的迭代积分，确定它们在给定权与长度之内张成的有理向量空间的维数，并给出余根滤过各步的维数。

**需要的定义。** 记 $q=e^{2\pi i\tau}$，$c_k=-B_k/(2k)$，$B_k$ 为 Bernoulli 数，$\sigma_{k-1}(n)$ 为 $n$ 的正因子的 $k-1$ 次幂之和。对偶数 $k\ge4$ 令

$$G_k(\tau)=c_k+\sum_{n\ge1}\sigma_{k-1}(n)q^n.$$

字母是二元组 $(k,s)$，$k\ge4$ 为偶数，$1\le s\le k-1$。一个词是字母的有限序列 $I=((k_1,s_1),\ldots,(k_r,s_r))$，它的**多重 Eisenstein 值**是

$$\Lambda(I)=∫_{0<t_1<\cdots<t_r<\infty}\prod_{i=1}^{r}G_{k_i}(it_i)\,t_i^{s_i-1}\,dt_i,$$

积分取切向正则化。记 $P(I)=i^{s_1+\cdots+s_r}\Lambda(I)$，空词的值为 1。称 $w=k_1+\cdots+k_r$ 为总模权，$r$ 为长度。对子域 $F\subseteq\mathbb{C}$，记 $M_{w,r}(F)$ 为双次数 $(w,r)$ 的值张成的 $F$ 向量空间，$𝓜_{W,R}(F)=\sum_{w\le W,\,r\le R}M_{w,r}(F)$，以及商 $Q_{w,r}=𝓜_{w,r}/(𝓜_{w-1,r}+𝓜_{w,r-1})$。$C_j𝓜_{w,r}$ 表示 Brown 的余根滤过在指定提升上取周期后得到的第 $j$ 步，$\mathrm{gr}^C_j=C_j/C_{j-1}$。对有限词表 $𝓘$，原文把各 $P(I)$ 表示成同一个向量上的有理 Betti 线性型，这个向量是最小有理混合 Hodge 子结构 $D$ 中 $1$ 的 $F^0$ 提升；这些线性型张成空间的维数记为 $u(𝓘)$。

**定理 2.1（解析上界）（预印本定理）。** 对每个权、每个长度和每个词表 $𝓘$，取 $F=\mathbb{Q}$ 或 $\overline{\mathbb{Q}}$，有 $\dim_F⟨\Lambda(I):I\in𝓘⟩_F\le u(𝓘)$。

**定理 2.2（算术下界）（预印本定理）。** 设定理 1.2 成立，并设 [383-3](#/papers/383-3) 的群比较定理 15.3 成立。则对每个有限词表 $𝓘$，$\dim_{\overline{\mathbb{Q}}}⟨\Lambda(I):I\in𝓘⟩_{\overline{\mathbb{Q}}}\ge u(𝓘)$。

**定理 2.3（精确维数）（预印本定理）。** 在定理 2.2 的前提下，取 $F=\mathbb{Q}$ 或 $\overline{\mathbb{Q}}$。

1. 对每个 $k\ge0$ 和每个权不超过 $k$ 的词表 $𝓘$，$\dim_F⟨\Lambda(I):I\in𝓘⟩_F=u(𝓘)=\dim_{\mathbb{Q}_2}\mathrm{pr}_{𝓘}B$。这里 $B$ 由一次有限计算得到：在权截断 $k$、长度截断 $\lfloor k/4\rfloor$ 的模余循环空间中，取在 5 处算术 Frobenius 下不动、空词坐标为 1 的唯一向量，从它的张成出发，反复添加当前空间在复共轭和 Frobenius 下的像，至多 $\dim𝓥-1$ 步后稳定，$𝓥$ 是原文给出的有限维函数空间。
2. 令 $z=x^2$，$A=z^2/(1-z)$，$B=z^7/((1-z)(1-z^2)(1-z^3))$。长度不超过 2 的部分满足

$$\sum_{n\ge0,\ 0\le r\le2}\dim_F Q_{2n,r}(F)\,z^ny^r=1+yA+y^2(A^2+2B).$$

3. 对 $r\ge2$，$n\ge2$，记 $a_{2i}$ 为 $B$ 中 $z^i$ 的系数，则 $\dim_F C_1𝓜_{2n,r}(F)=n+2\sum_{i\le n}a_{2i}$，并且 $\dim_F\mathrm{gr}^C_r𝓜_{2n,r}(F)$ 等于二项式系数 $\mathrm{C}(n-r,r)$。

第 2 款中 $2B$ 的系数 2 对应每个尖形本征平面及其扭曲上的两个独立坐标。第 2 款的上界只用四族解析关系，算术输入只用于反向不等式。

**例 2.4。** 原文对 $𝓜_{18,3}$ 给出余根滤过四步的维数 $1,17,44,64$。逐次相减得到分次块的维数 $1,16,27,20$。$A=z^2+z^3+\cdots$ 说明长度为 1 的商在每个权 $2n\ge4$ 恰好贡献一维。

*证明思路。*

1. 上界。原文用四族关系：洗牌关系使生成级数的对数为 Lie 级数；函数方程与余循环关系在已知低权部分后给出系数的线性方程；Rogers–Zudilin 关系交换两个因子和来约化二重值；对偶 Brunault–Zudilin 尖点方程联系不同长度。由此得到 $P(I)=\sum_\alpha R_{\alpha I}Y_\alpha$，其中 $Y_\alpha=\ell_\alpha(e)$ 是普通单形积分，$\ell_\alpha$ 是有理线性型，$e$ 是环境混合 Hodge 结构 $E$ 中唯一的 $F^0$ 向量。取 $D\subseteq E$ 为映满 $\mathbb{Q}(0)$ 的最小有理子结构，取有理基 $(b_i)$，令 $A_{iI}=\sum_\alpha\ell_\alpha(b_i)R_{\alpha I}$，$u(𝓘)=\mathrm{rk}_{\mathbb{Q}}A$。写 $e=\sum_iz_ib_i$，则 $P(I)=\sum_iz_iA_{iI}$，$A$ 的有理列关系对值成立。值是实数，所以 $\mathbb{Q}(i)$ 上的维数等于 $\mathbb{Q}$ 上的维数，这给出定理 2.1。这一步不用张量几何。
2. 下界。设 $\sum_Ia_IP(I)=0$，$a_I\in\overline{\mathbb{Q}}$。把第 1 步的约化代入，线性型 $\sum_{I,\alpha}a_IR_{\alpha I}\ell_\alpha$ 在 $e$ 上为零，这是环境比较矩阵及其逆的矩阵元之间的代数系数多项式关系。扩张数域使 2 进格模 4 平凡后，由 [383-3](#/papers/383-3) 的定理 15.3，环境系统上连通 2 进群等于 Mumford–Tate 群 $M$。由定理 1.2，该线性型在整条轨道 $M(\mathbb{C})e$ 上为零。原文证明 $e=u_0e^0$，$e^0$ 是被有理 Levi 子群固定的有理提升，$u_0$ 在单幂根中，于是 $⟨M(\mathbb{C})e⟩_{\mathbb{C}}=⟨M(\mathbb{C})e^0⟩_{\mathbb{C}}$。后者是有理的循环子表示的复化，按 Mumford–Tate 群的定义是一个映满 $\mathbb{Q}(0)$ 的子 Hodge 结构，由 $D$ 的最小性等于 $D_{\mathbb{C}}$。线性型因此在每个 $b_i$ 上为零，即 $Aa=0$。这给出定理 2.2。
3. 计算。$u(𝓘)=\dim_{\mathbb{Q}_2}\mathrm{pr}_{𝓘}B$ 由原文的两个算子给出，$B$ 的构造是有限线性代数。生成函数与第 3 款由此逐项计数得到。原文另附 SageMath 程序包 MultiEisenstein 计算这些量。

**条件与核验。** 定理 2.1 只用解析关系，是无条件的预印本定理。定理 2.2 与定理 2.3 的等式部分以 [382-3](#/papers/382-3) 的定理 7.3、[383-3](#/papers/383-3) 的定理 15.3、定理 7.6 与引理 6.1、[382-6](#/papers/382-6) 第 3 至 5 节的路径表示、稠密性与单射性论证为前提；这些稿件又依赖[阿代尔比较](#/papers/382-2)与[算术张量几何](#/papers/382-1)，都未经同行评审。原文声明主要由 AI 生成，作者核对了上界部分的若干内容，下界依赖的部分尚未完整核对；作者在版本说明里写明当前稿件难以阅读，将重写。原文没有 Lean 形式化。

**出处。** Weijia Wang，Hexagon 2612.03558v2，2026-12-17，[https://hexagonmath.org/2612.03558v2](https://hexagonmath.org/2612.03558v2)。

## Gieseking 常数的超越性

**问题。** Gieseking 常数是正则理想四面体的双曲体积。证明它是超越数，并证明它与 Catalan 常数在 $\mathbb{Q}$ 上代数无关。

**需要的定义。** Clausen 函数 $\mathrm{Cl}_2(\theta)=\sum_{m\ge1}\mathrm{sin}(m\theta)/m^2$。Gieseking 常数 $G=\mathrm{Cl}_2(\pi/3)=1.0149416064\ldots$。$\chi_{-3}$ 是模 3 的非平凡特征，在剩余 $1,2,0$ 上取值 $1,-1,0$；$\chi_{-4}$ 是模 4 的非平凡特征，在 $1,3$ 上取值 $1,-1$，在偶数上为 0。Catalan 常数 $K=L(2,\chi_{-4})$。

**引理 3.1。** $G=\frac{3\sqrt{3}}{4}L(2,\chi_{-3})$。

*证明。* 对 $m\ge1$，$\mathrm{sin}(2\pi m/3)=\frac{\sqrt{3}}{2}\chi_{-3}(m)$，逐项比较得 $\mathrm{Cl}_2(2\pi/3)=\frac{\sqrt{3}}{2}L(2,\chi_{-3})$。又 $\mathrm{sin}(m(\pi-\theta))=-(-1)^m\mathrm{sin}(m\theta)$，所以 $\mathrm{Cl}_2(\theta)-\mathrm{Cl}_2(\pi-\theta)=\sum_{m\ \text{偶}}2\,\mathrm{sin}(m\theta)/m^2=\frac{1}{2}\mathrm{Cl}_2(2\theta)$。取 $\theta=\pi/3$ 得 $\mathrm{Cl}_2(2\pi/3)=2G-2\,\mathrm{Cl}_2(2\pi/3)$，即 $G=\frac{3}{2}\mathrm{Cl}_2(2\pi/3)=\frac{3\sqrt{3}}{4}L(2,\chi_{-3})$。∎

注意 $\mathrm{sin}(\pi m/3)$ 本身与 $\chi_{-3}(m)$ 不成比例，例如 $m=2$ 时前者为正、后者为负，所以要经过 $\mathrm{Cl}_2(2\pi/3)$ 这一步。

**定理 3.2（Gieseking 常数与 Catalan 常数）（预印本定理）。** 设定理 1.6 成立。

1. $G$ 与 $K$ 都是超越数。
2. $L(2,\chi_{-3})$ 与 $K$ 在 $\mathbb{Q}$ 上代数无关，从而 $G$ 与 $K$ 在 $\mathbb{Q}$ 上代数无关。

*证明。* $\chi_{-3}$ 的导子整除素数 3 且不为 1，所以它是本原的；$\chi_{-3}(-1)=\chi_{-3}(2)=-1=(-1)^{2-1}$。$\chi_{-4}$ 的导子整除 4 且不为 1；它也不是 2，因为经由模 2 分解的特征在 1 与 3 上取值相同，而 $\chi_{-4}(1)=1\ne-1=\chi_{-4}(3)$；$\chi_{-4}(-1)=-1$。所以 $(2,\chi_{-3})$ 与 $(2,\chi_{-4})$ 都属于定义 1.4 中的 $I$，并且两者的模不同，是不同的指标。由定理 1.6，单元素族 $\{L(2,\chi_{-3})\}$ 在 $F_1⊇\mathbb{Q}$ 上代数无关，即 $L(2,\chi_{-3})$ 超越；$\frac{3\sqrt{3}}{4}$ 是非零代数数，由引理 3.1，$G$ 超越。$K$ 同理。代数无关族的子族仍代数无关，所以 $(L(2,\chi_{-3}),K)$ 在 $\mathbb{Q}$ 上代数无关。$G$ 是 $L(2,\chi_{-3})$ 的非零代数倍，而 $\mathbb{Q}$ 上与 $\overline{\mathbb{Q}}$ 上的代数无关性等价，所以 $(G,K)$ 也代数无关。∎

**注 3.3。** 定理 3.2 只用到定理 1.6 的一个弱形式：族在某个满足 $\overline{\mathbb{Q}}\subseteq F\subseteq\mathbb{C}$ 的中间域上代数无关。$F_1$ 的具体定义不进入论证。Lean 库还断言 $F_1$ 包含全体代数数的对数，从而包含 $\pi$；若把它与定理 1.6 合用，可得 $\pi,G,K$ 在 $\overline{\mathbb{Q}}$ 上代数无关。原文没有形式化这一推论，也不主张它。

**注 3.4（与周期轨道的关系）。** 定理 1.6 在平凡特征上的部分，即 $\pi,\zeta(3),\zeta(5),\ldots$ 的代数无关性，是奇 ζ 值稿的主定理，经由定理 1.2 证明。$G$ 与 $K$ 对应的是非平凡特征，这一部分只有 Lean 证明。所以定理 3.2 依赖的是一条形式证明，而不是一条有文字证明的轨道论证。

**条件与核验。** 定理 3.2 是定理 1.6 的形式推论。原文用 Lean 证明了 $G$ 与 $K$ 的超越性和 $(L(2,\chi_{-3}),K)$ 的代数无关性，陈述只涉及 Mathlib 与显式级数；定理 3.2 第 2 款的后半句没有形式化。原文从 Lean 库中抽出定理 1.6 所依赖的模块，在发布方之外从源码编译通过，所依赖的公理只有 Lean 的三条标准公理；原文明确说明这既不是定理 1.6 的独立证明，也不是独立内核的检查。定理 1.6 没有公开的文字证明，原文作者所知范围内也没有发布方以外的数学家审读过。原文声明陈述与推理链经作者核对，Lean 证明与脚本由 AI 代理写成、经机器检查。

**出处。** Guilherme Ferreira da Silva，Hexagon 2612.03971v1，2026-12-18，[https://hexagonmath.org/2612.03971v1](https://hexagonmath.org/2612.03971v1)。

## 1/π 与指数周期环的单位

**问题。** 指数周期是形如 $∫_\sigma e^{-f}\omega$ 的复数，$f$ 与 $\omega$ 是 $\overline{\mathbb{Q}}$ 上的代数函数与代数微分形式。问 $1/\pi$ 是否是指数周期，并确定指数周期环的单位。

**需要的定义。** Fresán 与 Jossen 构造了 $\overline{\mathbb{Q}}$ 上指数动机的中性 Tannaka 范畴，带 Betti 纤维函子 $R_B$、de Rham 纤维函子 $R_{dR}$ 和比较同构。对动机 $M$，取 $\omega\in R_{dR}(M)$ 与 $\sigma\in R_B(M)$ 的对偶元，数 $⟨\sigma,\mathrm{comp}(\omega)⟩$ 称为 $M$ 的周期；$\mathrm{Per}(M)$ 为它们张成的 $\overline{\mathbb{Q}}$ 向量空间。形如 $H^n(X,Y,f)$ 的动机的周期称为指数周期，全体记为 $\mathcal{P}_{\mathrm{exp}}$。Commelin–Habegger–Huber 证明它就是朴素指数周期的集合，并且是 $\mathbb{C}$ 的 $\overline{\mathbb{Q}}$ 子代数。例子：$E(\beta)=H^0(\mathrm{Spec}\,\overline{\mathbb{Q}},-\beta)$ 的周期是 $e^\beta$；$S=H^1(𝔸^1,x^2)$ 的周期是 $\sqrt{\pi}$；Tate 动机 $\mathbb{Q}(1)$ 的周期是 $1/(2\pi i)$。记 $G_N$ 为 $N$ 生成的 Tannaka 子范畴的动机 Galois 群，$G_N^{∘}$ 为其单位连通分支，$T_N$ 为周期挠子，比较同构是一个复点 $\mathrm{comp}\in T_N(\mathbb{C})$。对 $M$ 在该子范畴中，$F_{M,\omega,\sigma}(t)=⟨\sigma,t_M(\omega)⟩$ 是 $T_N$ 上的正则函数，并且 $F_{M,\omega,\sigma}(g\cdot\mathrm{comp})=⟨\sigma,g\,\mathrm{comp}(\omega)⟩$。

**猜想 4.1（指数周期猜想，Fresán–Jossen）。** 对 $\overline{\mathbb{Q}}$ 上每个指数动机 $N$，$\operatorname{trdeg}_{\overline{\mathbb{Q}}}\overline{\mathbb{Q}}(\mathrm{Per}(N))=\dim G_N$。

**引理 4.2（轨道引理）。** 设猜想 4.1 对 $N$ 成立，$G=G_N$。则 (a) $\mathrm{comp}$ 的 Zariski 闭包 $Z_N$ 满足 $Z_N(\mathbb{C})=G^{∘}(\mathbb{C})\cdot\mathrm{comp}$；(b) 若 $P\in\mathcal{O}(T_N)$ 满足 $P(\mathrm{comp})=0$，则对一切 $g\in G^{∘}(\mathbb{C})$ 有 $P(g\cdot\mathrm{comp})=0$；(c) 若 $F_0(g\cdot\mathrm{comp})=\sum_{i=1}^rc_iF_i(g\cdot\mathrm{comp})$ 对一切 $g\in G^{∘}(\mathbb{C})$ 成立，且函数 $g\mapsto F_i(g\cdot\mathrm{comp})$ 在 $\mathbb{C}$ 上线性无关，则 $c_i\in\overline{\mathbb{Q}}$。

*证明。* (a) $\overline{\mathbb{Q}}$ 代数闭，$T_N$ 有 $\overline{\mathbb{Q}}$ 点，作为带 $G$ 作用的簇同构于 $G$。它的连通分支不可约，维数为 $\dim G$，复点集恰是 $G^{∘}(\mathbb{C})$ 的轨道。$Z_N$ 不可约，其函数域是 $\overline{\mathbb{Q}}(\mathrm{Per}(N))$，由猜想维数为 $\dim G$，所以它是一个连通分支，复点集是 $\mathrm{comp}$ 的轨道。(b) $P$ 在 $\mathrm{comp}$ 处为零，从而在 $Z_N$ 上为零。(c) 把 $F_i$ 限制到 $Z_N$ 得 $f_i$。$Z_N(\mathbb{C})$ 在 $Z_N\times\mathbb{C}$ 中稠密，由 (a)，$f_1,\ldots,f_r$ 在 $\mathcal{O}(Z_N)\otimes\mathbb{C}$ 中线性无关且 $f_0=\sum c_if_i$。$f_0$ 属于 $\mathcal{O}(Z_N)$，又在 $f_i$ 的 $\mathbb{C}$ 张成中，所以在 $\overline{\mathbb{Q}}$ 张成中，由系数唯一性 $c_i\in\overline{\mathbb{Q}}$。∎

引理 4.2 (b) 是定理 1.2 的指数周期类比，不同之处在于这里的轨道性质由猜想推出，而定理 1.2 用阿代尔比较证明。

**定义 4.3（权）。** 经 Hodge 实现 $R_H$ 把指数动机送入 Kontsevich–Soibelman 的指数混合 Hodge 结构，后者带权滤过 $W_•$。令 $w(M)=\{n\in\mathbb{Z}:\mathrm{gr}^W_nR_H(M)\ne0\}$。

**命题 4.4（权的性质）。** (a) 对正合列 $0\to M'\to M\to M''\to0$，$w(M)=w(M')\cup w(M'')$。(b) 对非零 $M_1,M_2$，$w(M_1\otimes M_2)=w(M_1)+w(M_2)$，且 $w(M^∨)=-w(M)$。(c) $w(\mathbb{Q}(n))=\{-2n\}$。(d) $X$ 光滑时 $w(H^n(X,f))\subseteq\{n,n+1,\ldots\}$，$f$ 是逆紧映射时 $w(H^n(X,f))\subseteq\{n\}$。(e) $w(E(\beta))=\{0\}$，$w(S)=\{1\}$。原文还证明，$X$ 光滑、$Y$ 是严格正规交叉除子时 $w(H^n(X,Y,f))\subseteq\mathbb{Z}_{\ge0}$，并且这类动机中权含 0 的单子商同构于某个 $E(\beta)$。

**定理 4.5（权不相交）（预印本定理）。** 设猜想 4.1 成立。若指数动机 $M_1,M_2$ 满足 $w(M_1)\cap w(M_2)=\varnothing$，则 $\mathrm{Per}(M_1)\cap\mathrm{Per}(M_2)=\{0\}$。特别地，若 $M$ 的权全为负，则 $M$ 的非零周期都不是指数周期。

**定理 4.6（预印本定理）。** 设猜想 4.1 成立。则 $1/\pi$ 不是指数周期。

*证明。* $1/(2\pi i)$ 是 $\mathbb{Q}(1)$ 的周期，由命题 4.4 (c)，$w(\mathbb{Q}(1))=\{-2\}$，全为负。由定理 4.5，$1/(2\pi i)$ 不是指数周期。$\mathcal{P}_{\mathrm{exp}}$ 是 $\overline{\mathbb{Q}}$ 代数，$2i$ 是非零代数数，所以 $1/\pi$ 也不是。∎

**定理 4.7（代数元）（预印本定理）。** 设猜想 4.1 成立，$\beta_1,\ldots,\beta_s\in\overline{\mathbb{Q}}$，$u\in\mathcal{P}_{\mathrm{exp}}$。

1. 若 $u$ 在 $\overline{\mathbb{Q}}(e^{\beta_1},\ldots,e^{\beta_s})$ 上代数，则 $u$ 是若干 $e^{\gamma}$ 的 $\overline{\mathbb{Q}}$ 线性组合，$\gamma\in\mathbb{Q}\beta_1+\cdots+\mathbb{Q}\beta_s$。
2. 若 $u$ 在 $\overline{\mathbb{Q}}(\pi,e^{\beta_1},\ldots,e^{\beta_s})$ 上代数，则 $u$ 是若干 $\pi^{a/2}e^{\gamma}$ 的 $\overline{\mathbb{Q}}$ 线性组合，$a\in\mathbb{Z}_{\ge0}$，$\gamma$ 同上。

特别地，在 $\overline{\mathbb{Q}}(\pi)$ 上代数的指数周期恰是 $\overline{\mathbb{Q}}[\sqrt{\pi}]$ 的元素。

**定理 4.8（单位）（预印本定理）。** 设猜想 4.1 成立。环 $\mathcal{P}_{\mathrm{exp}}$ 的单位恰是 $\alpha e^\beta$，$\alpha\in\overline{\mathbb{Q}}$ 非零，$\beta\in\overline{\mathbb{Q}}$。

**推论 4.9（预印本定理）。** 设猜想 4.1 成立。(1) 对 $s\in\mathbb{Q}$，$\pi^s$ 是指数周期当且仅当 $2s$ 是非负整数。(2) $\mathcal{P}_{\mathrm{exp}}\cap\overline{\mathbb{Q}}(\pi)=\overline{\mathbb{Q}}[\pi]$，$\mathcal{P}_{\mathrm{exp}}\cap\overline{\mathbb{Q}}(e)=\overline{\mathbb{Q}}[e,e^{-1}]$。(3) $\mathcal{P}_{\mathrm{exp}}$ 不是域，$\beta\mapsto e^\beta$ 诱导 $(\overline{\mathbb{Q}},+)$ 到单位群模 $\overline{\mathbb{Q}}^{\times}$ 的同构。(4) 对 $a\in\mathbb{Q}\setminus\mathbb{Z}$ 和非零代数数 $\lambda$，$1/\Gamma(a)$、$\Gamma(a)/\pi$、$J_0(\lambda)$ 都不是指数周期，而 $\pi J_0(\lambda)$ 是。(5) 对 $m\ge1$，$\gamma/\pi^m$ 与 $\log 2/\pi^m$ 都不是指数周期，这里 $\gamma$ 是 Euler 常数。

*证明思路。*

1. 定理 4.5。设 $\theta\ne0$ 同时是 $M_1$ 与 $M_2$ 的周期，取 $N=M_1\oplus M_2$。函数 $F_{M_1,\omega_1,\sigma_1}-F_{M_2,\omega_2,\sigma_2}$ 在 $\mathrm{comp}$ 处为零，由引理 4.2 (b)，两个矩阵系数在 $G^{∘}(\mathbb{C})$ 上相等。这个函数在单位元处取 $\theta\ne0$，它生成的表示非零，同时是 $R_B(M_1)\otimes\mathbb{C}$ 与 $R_B(M_2)\otimes\mathbb{C}$ 的子商。原文的表示论引理把公共成分转化为权的公共元，与假设矛盾。这一步只用命题 4.4，不用权滤过是动机的这一未写出的结论。
2. 定理 4.8。设 $uu'=1$。由引理 4.2 (b)，对应的两个矩阵系数在 $G^{∘}(\mathbb{C})$ 上乘积为 1，所以 $\phi(g)=⟨\sigma,g\,\mathrm{comp}(\omega)⟩$ 是连通群上的可逆正则函数。由 Rosenlicht 定理，$\phi=u\psi$，$\psi$ 是特征。$\psi$ 与 $\psi^{-1}$ 分别是两个有效动机的成分，权非负，所以 0 是某个单子商 $A$ 的权，$A\cong E(\beta)$。再用引理 4.2 (c)（$r=1$）得 $u\in\overline{\mathbb{Q}}^{\times}e^\beta$。
3. 定理 4.7。令 $N$ 为 $u$ 所在动机与 $S$、各 $E(\beta_j)$ 的直和。由引理 4.2 (b)，$\phi$ 在由 $E(\beta_j)$ 与 $S$ 的特征生成的函数域上代数；连通性迫使 $\phi$ 是这些特征的线性组合，再用引理 4.2 (c) 得系数为代数数。

**命题 4.10（无条件的影子）（预印本定理）。** 设 $N\in\{2,3,4,6\}$，$R_N\subseteq\mathcal{P}_{\mathrm{exp}}$ 为由 $\Gamma(a)$（$a\in\frac{1}{N}\mathbb{Z}$，$a>0$）生成的 $\overline{\mathbb{Q}}$ 代数。则 $R_N$ 有分次 $R_N=\bigoplus_{d\ge0}R_N^{(d)}$，$R_N^{(0)}=\overline{\mathbb{Q}}$，$\pi\in R_N^{(2)}$，非整数的 $a$ 给出 $\Gamma(a)\in R_N^{(1)}$。因此 $1/\pi∉ R_N$，$R_N$ 的单位是非零代数数，并且 $R_N$ 中在 $\overline{\mathbb{Q}}(\pi)$ 上代数的元素在 $N$ 为偶数时构成 $\overline{\mathbb{Q}}[\sqrt{\pi}]$，在 $N=3$ 时构成 $\overline{\mathbb{Q}}[\pi]$。这一命题由 Chudnovsky 关于 $\pi$ 与 $\Gamma(1/3)$、$\pi$ 与 $\Gamma(1/4)$ 代数无关的定理推出。

**注 4.11。** 原文还指出，同一论证换成 Nori 动机与 Grothendieck 周期猜想，可得经典周期的 $1/\pi$ 不属于经典周期环；另有两份预印本不用周期猜想，改从定理 1.2 推出这一结论（以定理 1.2 为前提）。本节的定理 4.5 至推论 4.9 不依赖定理 1.2，也不用张量价格；它们与本章其余各节共享的只是“代数关系沿动机 Galois 群的轨道传播”这一原理。

**条件与核验。** 定理 4.5 至推论 4.9 以猜想 4.1 为前提，这是一个公开猜想，已知情形很少。原文还说明，Fresán–Jossen 书稿中 Hodge 实现 $R_H$ 的构造尚未写出，所以 $R_H$ 作为满足命题 4.4 前置性质的正合张量函子的存在性，可视为第二个前提。命题 4.10 只依赖 Chudnovsky 的定理，是无条件的。原文声明推导、证明与文字由一个 AI 系统在与作者的对话中完成，作者核对了全部内容，第 5、6 节的显式公式做过数值检验。原文没有 Lean 形式化。

**出处。** Aymen Mouaden，Hexagon 2612.03395v1，2026-12-17，[https://hexagonmath.org/2612.03395v1](https://hexagonmath.org/2612.03395v1)。

## 小结

本章三项结论使用轨道原理的方式各不相同。第 2 节用定理 1.2 证明一个维数下界，上界另由解析关系给出。第 3 节不用轨道论证本身，而是取 Lean 库中定理 1.6 的一个指标作形式推论。第 4 节在猜想 4.1 下重做轨道论证，结论与张量几何无关。

| 定理 | 依赖的上游定理 | 条件类型 |
|---|---|---|
| 推论 1.3 | 定理 1.2（382-3 定理 7.3） | 以预印本定理为前提 |
| 定理 2.1 | 四族解析关系 | 无条件（预印本） |
| 定理 2.2、2.3 | 382-3 定理 7.3，383-3 定理 15.3、7.6，382-6 第 3 至 5 节 | 以预印本定理为前提 |
| 引理 3.1 | Clausen 函数的倍角公式 | 经典 |
| 定理 3.2 | 定理 1.6（Lean 库定理） | 以无文字证明的 Lean 定理为前提 |
| 引理 4.2 | 猜想 4.1 | 另设假设 |
| 定理 4.5 至推论 4.9 | 猜想 4.1，Hodge 实现的存在性 | 另设假设 |
| 命题 4.10 | Chudnovsky 定理 | 无条件（预印本） |
