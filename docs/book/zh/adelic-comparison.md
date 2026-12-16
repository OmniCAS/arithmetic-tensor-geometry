# 双误差稳定性、阿代尔比较定理与 Hodge 滤过

把复杂度论的张量谱几何平移到数论，需要跨过两道根本障碍：**逼近噪声**（实数截断与模素数幂同余同时出现）与**跨赋值全局平衡**（高阶张量没有行列式，如何写出乘积公式？）。2026 年 12 月 11 日与 14 日的四篇基础论文正是为解决这两道障碍而建。

> **对数约定**：《Arithmetic tensor geometry》与 11 月的欧氏几何论文用二进制对数 $\log_2$；《Simultaneous adelic comparison》通篇用自然对数 $\ln$。本章第一步用 $\log_2$，第二步起用 $\ln$，两者相差常数因子 $\ln 2$，换算常数时要留意。

## 第一步：双误差稳定平面谱下界

《Arithmetic tensor geometry》把张量因子放在平面点集 $S$ 上。对非空子集 $I \subseteq S$，记 $Δ(I)$ 为其凸包的半周长（线段取长度，单点取 0），$D_I(d) = \sum_{j=1}^{d} \otimes_{x \in I} e_j$ 为 $I$ 上共享一个 $d$ 值指标的对角张量。设 $Y = \otimes_{\nu} D_{I_\nu}(d_\nu)$ 是若干独立共享指标的乘积，其加权导线长度为 $w(Y) = \sum_{\nu} Δ(I_\nu) \log_2 d_\nu$。对高次张量幂写分解：

$$Y^{\otimes n} = Z_n + G_n + L_n$$

同时允许两种误差：

1. **阿基米德小误差** $L_n$：相对 Frobenius 范数趋零（$‖L_n‖_F / ‖Y‖_F^n \to 0$）；
2. **$2$-进大同余误差** $G_n$：分量被 $2^{q_n}$ 整除（$G_n \in 2^{q_n}\mathbb{Z}$，其欧氏范数可以任意大）。

论文的 Theorem 1.1 先对单个分解 $Y = Z + G + L$ 给出定量界。设 $Z$ 的分量属于 $2^{-b}\mathbb{Z}$、$G$ 的分量属于 $2^{q}\mathbb{Z}$（$b \ge 0$、$q \ge 1$ 为整数），记 $\mathcal{P}$ 为平面上全体相容复谱泛函的逐点上确界，则只要 $\alpha + \beta < 1$，

$$(1 - \alpha - \beta)(\mathcal{P}(Y) - \mathcal{P}(Z)) \le (\alpha + \beta) \operatorname{diam}(S) \log_2 D_Y + Δ(S) \log_2 3$$

其中 $\alpha = \log_2(1 + 3‖L‖_F / ‖Y‖_F)$ 度量范数误差，$\beta = b / (b + q)$ 是分母位数在“分母位数加同余位数”中的占比，$D_Y$ 是 $Y$ 的分量总数（含零分量）。右端第一项随两种误差一起变小，第二项是与张量幂次无关的常数。

把它用到 $Y^{\otimes n}$ 上：$D_{Y^{\otimes n}} = D_Y^n$，$\mathcal{P}(Y^{\otimes n}) = n \cdot w(Y)$，两边除以 $n$。只要 $b_n / q_n \to 0$ 且 $‖L_n‖_F / ‖Y‖_F^n \to 0$，就有 $\alpha, \beta \to 0$，于是 $\liminf_n \mathcal{P}(Z_n) / n \ge w(Y)$：近似项每份的谱代价不低于 $w(Y)$。若 $Z_n$ 还是 $2^{o(n)}$ 个导线乘积的限制之和，则其中某个乘积的加权导线长度至少为 $n \cdot w(Y) - o(n)$；例如在单位等边三角形三顶点间共享 $n$ 比特，某个求和项至少需要 $3n/2 - o(n)$ 比特的导线容量。这样的下界才经得起数论中取域迹（field trace）时共轭分量的大幅波动。

```figure
fig-two-error-decay
```

## 第二步：带温度的直和规则与局部张量泛函

在《Simultaneous adelic comparison and arithmetic tensor geometry》（Dec 14）中，一个**张量泛函** $Π$ 给非零放置张量赋予实数、给零张量赋予 $-\infty$，满足三条规则：

1. **乘积可加**：$Π(T_1 \otimes T_2) = Π(T_1) + Π(T_2)$，对标量 $c$ 取 $Π(c) = -\mathrm{val}(c)$。
2. **局部整线性映射单调**：在单点施加整系数线性映射，泛函值不增。
3. **几何温度直和**：点集 $S$ 上的分块直和，取值为各项值的 $\operatorname{soft}_w$，温度是平面半周长 $w = W(S)$。对 $w > 0$，

$$\operatorname{soft}_w(a_1, \dots, a_m) = w \cdot \ln \sum_{j=1}^{m} \exp(a_j / w)$$

当 $w = 0$（单点）时定义为 $\max_j a_j$；当各项相等时恰好给出 $a + w \ln m$。

```figure
fig-softw-curve
```

## 第三步：同时阿代尔比较定理（高阶张量乘积公式）

对非零整数标量 $c$，乘积公式是 $\sum_p (-\ln |c|_p) = \ln |c|$。对秩为 $q > 0$、非零 Smith 因子为 $d_1, \dots, d_q$ 的整矩阵 $T$，任意尺度 $\lambda > 0$ 下的跨素数降秩界为：

$$\sum_{p} \ln \frac{q}{\sum_{j=1}^{q} |d_j|_p^{\lambda}} \le \lambda \ln ‖T‖_F$$

$\lambda \to \infty$ 时分母趋于模 $p$ 的秩；有限尺度下每个 Smith 因子贡献 $p^{-\lambda v_p(d_j)}$，因而同时记录整除的深度；标量（$q = 1$）时它就是乘积公式。把矩阵的两个指标放在相距 1 的两点上，这条不等式正是下面定理的特例：此时几何值为 $H(T) = \ln q$，$p$ 处的局部值为 $P_\lambda(T) = \ln \sum_j |d_j|_p^{\lambda}$，左端的求和项就是 $H(T) - P_\lambda(T)$。

高阶张量没有 Smith 标准型。**同时阿代尔比较定理**（Theorem 1.3）断言：在 $\overline{\mathbb{Q}}$ 上存在一个几何张量泛函 $H$（取平凡赋值，对点位的正伸缩一次齐次），并且对每个素数 $p$ 存在**一个** Borel 概率律，取值为二元组 $(v, P_1)$：$v \mid p$ 是一个位，$P_1$ 是 $v$ 处尺度为 1 的局部张量泛函（赋值取 $-\ln |\cdot|_v$）。各尺度由同一次抽样经伸缩得到，$P_\lambda(T; x) = \lambda P_1(T; x / \lambda)$，其赋值为 $-\lambda \ln |\cdot|_v$。对所有分量为代数整数的非零放置张量 $T$ 与所有 $\lambda > 0$ 同时成立：

$$P_\lambda(T) \le H(T), \qquad \sum_{p} \mathbb{E}_{\lambda, p}[H(T) - P_\lambda(T)] \le \lambda \cdot h_{\infty}(T)$$

第一条不等式在每个素数处概率律的整个支撑上成立。$h_{\infty}(T)$ 是各复嵌入处对数 Frobenius 范数的平均：对数域 $K$ 上的张量，$h_{\infty}(T) = [K : \mathbb{Q}]^{-1} \sum_{\sigma} \ln ‖\sigma T‖_F$。具体矩阵原型可至 [阿代尔比较与 Smith 降秩不等式](#/algorithm/adelic-smith-comparison) 互动验证。

## 第四步：两条下游引擎——Hodge 滤过输运与 Fontaine 环探测

- **超越数论方向（Hodge 滤过）**：《Adelic comparison for tensors and Hodge filtrations》把只定义在复向量空间上的 Hodge 滤过编码进有限二进格商的一段二进制位，用局部张量泛函之差构造度量（单个旗的替换 $e \mapsto e + f$ 跨过 $p - q$ 级时，平方位移为 $2(p - q)$），并用**传输能量**（给定边界条件下对数体积的损失）控制接收圆盘处对数体积的增长。其传输定理在每个尺度从两组嵌入中各选一个，使有界清单里的每个检验在两侧的归一化平方位移沿一个固定的非主超滤子有相同极限；下游论文据此处理周期之间的消没阶与多项式关系。据 `openai/math` 的 `lean/docs/382.md`，一般张量界、Hodge 滤过的阿代尔比较与周期关系的单值定理都不在 Comparator 陈述的覆盖范围内。
- **丢番图量化方向（Fontaine $A_{\mathrm{inf}}$）**：《Absolute spectral height inequalities on the projective line》将 $p$-adic 周期环 $A_{\mathrm{inf}}$ 中的评估映射 $\theta$ 与核生成元 $\xi = p - ⟨p⟩$ 引入频率区间测量，用一阶算术导数 $\partial t = \theta((\tilde{t} - ⟨t⟩)/\xi)$ 区分 $m = 1$ 的普通零点与 $m \ge 2$ 的高重数幂次，详见 [Fontaine 两层局部探测与 Beal 谱高度界](#/algorithm/spectral-height-beal)。
