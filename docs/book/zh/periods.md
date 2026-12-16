# 从周期矩阵到 Schanuel 与奇 ζ 值

怎样排除 $e$ 和 $\pi$ 之间所有可能的有理系数多项式关系？先看一个只需两步的推论，再看张量怎样把一组积分值的等式变成整族矩阵都必须满足的等式。

> 2026-12-16 核对了 [12 月 12 日公布的 Family 382](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md#december-12-2026) 八篇预印本的相关陈述和论证段落，采用 12 月 11 日仓库版。下文按原稿陈述新结果，解释关键推理。完整证明的独立复核与 Lean 覆盖范围另计。

## 先从两个数算起

若一组数不满足任何非零有理系数多项式方程，就称它们在 $\mathbb{Q}$ 上**代数无关**。它们生成的域里，最多能选出几个代数无关的数，便是这个域对 $\mathbb{Q}$ 的**超越次数**。例如 $\pi$ 和 $\pi^2$ 各自都是超越数，但第二个是第一个的平方，合起来只贡献 1。

[复 Schanuel 稿，定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L155-L167) 给出一条可直接代入的下界。对任意有限复数列 $z$，记 $r(z)$ 为其分量在有理数上张成的向量空间的维数，指数按分量取。

$$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,e^z) \ge r(z)$$

1. 取 $z=(1,i\pi)$。比较实部和虚部可知 $r(z)=2$。指数恰是 $e,-1$。
2. 加入代数数 $i$ 不改变超越次数。于是 $\mathbb{Q}(e,\pi)$ 的超越次数至少为 2，两个生成元只能代数无关。因而 $e+\pi$ 也必超越，否则它的最小多项式 $P$ 就会给出关系 $P(e+\pi)=0$。

试把输入换成 $(i\pi,2i\pi)$。这次指数都是代数数，右端只有 1。多写一个有理倍数不会让下界变大。[推论 1.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L281-L301) 还给出四指数结论。若 $x_1,x_2$ 和 $y_1,y_2$ 两对各自在有理数上线性无关，则四个 $e^{x_i y_j}$ 中至少一个超越。取 $(\ln 2,\ln 3)$ 和 $(1,t)$，$t$ 为无理实数，就得到 $2^t,3^t$ 至少一个超越，无法据此指定哪一个。

## 为什么指数问题会碰到周期

沿路径 $u(s)=\exp(sz)$ 从 $s=0$ 走到 $1$，有 $du/u=z\,ds$。于是 $z$ 就是沿这条路径从 $1$ 到 $e^z$ 的积分。若路径再绕原点一圈，终点不动，积分多出 $2\pi i$。因此既要记录微分形式，也要记录路径。

**周期矩阵**把两种数据配对。选一组有理 Betti 循环和一组代数 de Rham 上同调类，逐个积分，得到矩阵 $M$。按[周期论文的方向约定](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L139-L155)，$c$ 从 Betti 映到 de Rham，所以 $M=c^{-1}$。数域上的固定对象可直接研究这个矩阵。一般的 $e^z$ 可能超越，不能一律把端点当成代数点。

[复 Schanuel 稿，§1、§§4–7](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L170-L215) 在端点变化时同时跟踪 $z$ 与 $e^z$ 满足的代数方程，在附近分支上用代数点逼近，并比较函数消失的阶数。其[定理 1.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L401-L421) 把最终目标写成微分的秩。在域扩张 $\mathbb{C}/\mathbb{Q}$ 的 Kähler 微分空间中，

$$\dim_{\mathbb{C}}\langle dz_j-d(e^{z_j})/e^{z_j}\rangle_j = r(z)$$

这里的 $d$ 是域的泛导子，只预设加法与乘法法则。直接套用解析函数的链式法则会把每一项误算成零。上式各项都落在 $\mathbb{Q}(z,e^z)$ 的微分所张成的空间里，特征零时后者的维数就是超越次数。这样就得到开头的不等式。

## 怎样给消没阶设上限

取函数空间 $V$，让 $F^j$ 由在零点至少消失到 $j$ 阶的函数组成。它是一列递减的子空间，称为滤过。把阶数截到 $n$，适配这列子空间的基中，一个阶数为 $l$ 的向量会被数到 $\min(l,n)$ 次。平均截断阶数因此为

$$\bar{m}_n = \frac{\sum_{j=1}^{n}\dim F^j}{\dim V}$$

| 取 $n=6$ 的基 | 各向量消没阶 | $\dim F^1,\dots,\dim F^6$ | 平均 |
|---|---|---|---|
| $1,t,t^2$ | $0,1,2$ | $2,1,0,0,0,0$ | $1$ |
| $1,t^3,t^6$ | $0,3,6$ | $2,2,2,1,1,1$ | $3$ |

两组基在零点求值都给出行 $(1,0,0)$。只看这行，连平均阶数变了三倍都看不出来。论文引入另外一批行，即 Galois 作用下的平移。难点在于这些行在不同嵌入下测得，必须先让它们作用在同一个有限格商上，才能利用共同核很小这一事实。

**第一步，控制不同赋值处的总损失。** [Hodge 滤过论文，定理 A.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L386-L436) 用自然对数。取全虚数域 $K$ 上非零放置张量 $T$，$n_v$ 为局部次数除以 $[K:\mathbb{Q}]$，$F_v$ 在无穷处取系数的欧氏范数，在有限处取最大范数。对某个几何泛函 $H$，每个 $\lambda>0$ 在各处有局部泛函 $P_v$ 的概率分布，使

$$g_v=H(T)+\lambda\ln F_v(T)-P_v(T)\ge 0$$

$$\sum_v n_v\mathbb{E}g_v\le\lambda\sum_v n_v\ln F_v(T)$$

右边是高度的 $\lambda$ 倍。若它只有 $B$，期望损失至少为 $a>0$ 的位置总权重至多 $B/a$。这解释了为什么能控制异常位置。此处包含无穷处，和[后来的同时阿代尔比较](#/read/adelic-comparison)有不同的归一化。

**第二步，同时选嵌入。** [定理 H.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L13937-L13974) 把穿孔直线上的权零极化整 Hodge 变分编码在格坐标的有限二进制位上。在该文 §§H1a–H1c 的局部条件和相对高度条件下，每个尺度可从两组嵌入各选一个，使给定有界清单中所有测试的归一化平方位移在两侧有相同的超滤极限。允许每项测试单独选点就无法比较共同核。消没阶滤过和 Hodge 滤过都满足微分至多降低一级的横截性条件，[周期论文定理 5.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L2633-L2653) 在其兼容性假设下把比较扩展到这类滤过。

**第三步，用一条直线制造矛盾。** [命题 7.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L3046-L3055) 在原文的高度、横截性、平移行张成的格指数等假设下，对选出的点给出平均阶数上极限的界 $(3-\eta_0)a/(2\eta_0)$。这里 $a$ 控制权与 Hodge 指标的绝对值，$\eta_0>0$ 由尺度参数确定。关键在于这个界与截断阶数无关。

看[推论 7.2 的固定点特例](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L3176-L3202)。假定一个整 Betti 行 $b$ 的 Galois 平移在任意有限扩域后仍张成整个 $\mathbb{Q}_2$ 对偶空间。若存在非零代数向量 $v$ 使 $bMv=0$，就令第 1 到第 $n$ 级滤过都等于 $v$ 张成的直线。平均阶数变成 $n/\dim V$。在固定点没有微分条件阻止增大 $n$，这就超过了刚才的上界。

**端点变化时怎样用同一个界？** [复 Schanuel 稿 §6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L1464-L1478) 把次数至多 $d$ 的多项式放进上述构造，权与 Hodge 指标的界取 $a=2d$。记 $C=(3-\eta_0)/\eta_0$。在截断阶数 $n=Ld$ 处，平均值最多是 $Cd$。若局部像没有包含所需的群在单位元附近的部分，[§7 的泰勒系数计数](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Schanuels-conjecture-December-11-2026/build/main.tex#L1728-L1765) 却给出

$$Ld-C_1 h! L^h \le \bar{m}_{Ld} \le Cd$$

$h$ 是群的维数，有固定上界。先固定整数 $L>C$，再把 $d$ 取得足够大，左端就超过右端。这迫使局部像包含所需的群芽。原稿再把包含关系带回出发点，利用端点函数在零点或极点的对数微分有非零整数留数，排除微分秩不足的最小反例。

## 从一行到整条轨道

若平移行没有张满对偶空间，就要保留它们的共同核。原稿先把滤过编码得到的状态推到商空间，因为共同核未必是 Hodge 子结构。然后再次用上下界比较，得到任何消失的行关系在每个平移下仍消失。[周期轨道定理 7.3 及证明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L3210-L3340) 再用张量幂处理多项式。

例如 $M_{11}M_{22}-M_{12}M_{21}$ 中的两项都是 $M\otimes M$ 的矩阵元。不同次数的项用张量幂的直和放在一起，就能把多项式关系写成一个线性关系。关键是每个因子上用**同一个**群元素。

对定义在数域点上且满足兼容性条件的系统，令 $G$ 表示 $2$ 进 Galois 像的 Zariski 闭包的单位连通分支在有理数上的下降。对代数系数多项式 $P$，该稿主张

$$P(M)=0 \implies P(gM)=0 \quad (g\in G(\mathbb{C}))$$

这里的兼容性要求 Betti、de Rham 和算术 $2$ 进实现中的映射在比较下相符，Betti 映射还应保持混合 Hodge 结构。由于 $M$ 可逆，$g\mapsto gM$ 保持维数。包含 $M$ 的最小代数系数闭集延拓到复数后，必须容下这条轨道。因此 $M$ 的矩阵元的超越次数至少为 $\dim G$。这个包含关系本身并没有证明一般的 Grothendieck 周期猜想。

- **非复乘椭圆曲线。** 若椭圆曲线定义在数域上且没有几何复乘，[Serre 开像定理](https://arxiv.org/abs/2403.16147)给出 $G=\mathrm{GL}_2$，维数为 4。矩阵只有四个数，于是[原稿推出两个周期和两个拟周期代数无关](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/build/main.tex#L188-L211)。
- **一般阿贝尔簇。** [Mumford–Tate 稿，定理 1.1、1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/build/main.tex#L99-L167) 对定义在数域上的阿贝尔簇和有限个 1-动机的直和主张，对每个素数 $\ell$，连通代数 Galois 群 $G_\ell$ 等于 Mumford–Tate 群向 $\mathbb{Q}_\ell$ 的基变换。后者由 Hodge 结构确定。这一步需要额外的群论论证，不能只凭两个群有相同的中心化子代数推出。

## 奇 ζ 值和权重 8 的四个基向量

[奇 ζ 值稿，定理 1.1、1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/build/main.tex#L116-L173) 主张 $\pi,\zeta(3),\zeta(5),\dots$ 在代数数域上联合代数无关，即任意有限子列都代数无关。偶数项不能加入，已有 $6\zeta(2)=\pi^2$。

为何会遇到矩阵？在去掉 $0,1,\infty$ 的射影直线上，沿单位区间依次积分 $dt/(1-t),dt/t,dt/t$ 可得 $\zeta(3)$。第一个积分是 $-\ln(1-t)=\sum_{k\ge1}t^k/k$，其余两次积分各使第 $k$ 项再除以 $k$，最后在 1 求值得到 $\sum_{k\ge1}1/k^3$。这些迭代积分可以组织成有限长度的路径周期数据。

[该文 §§3–5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/build/main.tex#L223-L305) 还需证明每个长度截断下的 $2$ 进像在相应群中 Zariski 稠密。这样轨道才足够大，能保证 Brown 的动机多重 ζ 值代数在取实际数值后不产生新关系。仅有动机层面的基定理不能保证这一点。

多重 ζ 值 $\zeta(n_1,\dots,n_r)$ 对 $0<m_1<\dots<m_r$ 求 $1/(m_1^{n_1}\cdots m_r^{n_r})$ 的和，$n_i$ 为正整数且 $n_r\ge2$，权重为各指数之和。[Brown 在 2011 年已证明](https://arxiv.org/abs/1102.1312)，只用 2 和 3 作指数的 Hoffman 族可以在有理数上张成所有多重 ζ 值。新稿主张这个族在有理数和全体代数数上都是一组基，跨权重也线性无关。按最后一个指数分组，若数值基结论成立，维数满足

$$d_w=d_{w-2}+d_{w-3}\quad(w\ge1),\qquad d_0=1,\quad d_j=0\ (j<0)$$

权重 8 的四个词是 $(2,2,2,2)$、$(2,3,3)$、$(3,2,3)$、$(3,3,2)$，恰好 $d_6+d_5=2+2=4$。枚举这些词只能得出候选基的大小，线性无关性依赖前面的论证。

## 另一路推理从 p 进对数出发

[Leopoldt 与 Gross–Kuz’min 稿，定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/build/main.tex#L199-L220) 固定代数数到 $\mathbb{C}_p$ 的嵌入，取 $\log_p p=0$。对非零代数数的 $p$ 进对数，若它们在有理数上线性无关，该稿断言它们在代数数上代数无关。一般情形的全部多项式关系由有理线性关系生成。

这里能直接看到几何下界。把输入 $A$、中途测试 $B$ 和输出 $C$ 放在单位等边三角形三个顶点。两端共享一位的代价为 1，三点共享为 $3/2$。如果 $B$ 无需读取某个有 $q$ 种取值的块编号，节省量为

$$\frac{|AB|+|BC|-|AC|}{2}\log_2 q$$

[原稿的反证构造](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/build/main.tex#L825-L889) 从假想多项式关系得到重复矩阵块，使越来越多的编号绕过中途测试。复嵌入下的同一构造却近似要求中途也记录这些编号。加权域迹和截断把两边合成一个分解，其范数误差与分母位数占比下降得足够快。[ATG 定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L234-L265) 此时把谱值下降限制在常数内，与不断增长的节省量矛盾。可在[凸包画板](#/lab?preset=mean-width)把第三点移到另两点之间，此时差额归零，说明非共线放置为何重要。

[该文定理 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/build/main.tex#L361-L416) 把弱对数结论用到调节子矩阵的子式。以全实三次数域为例，两个基本单位给出两列，三个嵌入给出三行，三行之和为零。若前两行的行列式为零，就有一个二次关系。按弱对数结论，它由有理线性关系生成。清分母后，每条线性关系对应一个对数为零的单位乘积，它只能是单位根。改取实绝对值的自然对数仍满足所有这些关系，于是实调节子也退化，和 Dirichlet 单位定理冲突。

| 对任意数域及素数 $p$ | 原稿给出的秩 |
|---|---|
| Leopoldt，通常单位的局部对数 | $r_1+r_2-1$，其中 $r_1,r_2$ 分别为实嵌入数和共轭复嵌入对数 |
| Gross–Kuz’min，$p$-单位在 $p$ 上方各处的局部范数的对数 | 若有 $s$ 个这样的位，像恰为坐标和为零的超平面，秩 $s-1$ |

[完整 p 进 Schanuel 稿，定理 A](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/build/main.tex#L215-L255) 则允许指数值超越。规范化 $v_p(p)=1$ 后，要求每个输入在开圆盘 $v_p(z_j)>1/(p-1)$ 内，才有原稿给出的 $\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(z,\exp_p z)\ge r(z)$。例如 $p=2$ 时可以代入 4，不能代入 2。完整论证用弱对数结论处理代数端点，还调用[横截滤过比较](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/build/main.tex#L726-L752)。

## 核验范围与后续工作

[Family 382 的 Lean 范围说明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/382.md#L16-L25) 列出了复与 $p$ 进 Schanuel、调节子秩、奇 ζ 值与多重 ζ 值等目标。一般张量界、Hodge 比较、周期轨道定理和 Mumford–Tate 猜想均未列为 Comparator 目标。另一个可单独查阅的[曲线周期逼近命题](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/ComparatorChallenges/CurvePeriodApproximation.lean#L22-L61) 涉及在代数数域上用光滑仿射曲线的迭代积分生成的域，要求曲线和路径端点均在代数数域上定义，该域中每个无理实数的无理性指数为 2。命题文件列出检验目标，外部证明重放见[审计台账](#/read/verification-audit)。本站没有重跑这些证明。

12 月 13 日还有两份后续预印本，均依赖上述工作。以下按各自的摘要及作者披露列出，尚未独立核验其证明。

- [Long 与 Le Blanc 的相对 Schanuel 稿](https://hexagonmath.org/2612.01535) 把基域从有理数扩大到周期生成的域。若加入阿贝尔周期和全部多重 ζ 值并取代数闭包，作者提出微分秩应按模去 $2\pi i\mathbb{Q}$ 后的有理秩计算，因为基域中元素的相对微分已为零。作者披露只有部分归约在明确假设下做过 Lean 检查。
- [Goel 的椭圆 Schanuel 稿](https://hexagonmath.org/2612.01656) 把问题推进到任意复格，特别要处理 $j$ 不变量超越、因而不能直接使用固定数域椭圆曲线论证的情形。这两份稿件都没有提供对上述八篇预印本的独立同行评审。
