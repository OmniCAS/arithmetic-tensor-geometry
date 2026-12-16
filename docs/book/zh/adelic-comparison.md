# 双误差稳定性、阿代尔比较定理与 Hodge 滤过

把复杂度论的张量谱几何平移到数论，需要跨过两道根本障碍：**逼近噪声**（实数截断与模素数幂同余同时出现）与**跨赋值全局平衡**（高阶张量没有行列式，如何写出乘积公式？）。2026 年 12 月 11 日与 14 日的四篇基础论文正是为解决这两道障碍而建。

## 第一步：双误差稳定平面谱下界

在《Arithmetic tensor geometry》（Dec 11）中，设 $Y$ 为平面点集 $S$ 上共享指标的乘积，其理想谱代价为 $w(Y) = \sum Δ(I) \log_2 d$。若对高次张量幂写分解：

$$Y^{\otimes n} = Z_n + G_n + L_n$$

同时允许两种误差：

1. **阿基米德小误差** $L_n$：相对 Frobenius 范数趋零（$‖L_n‖_F / ‖Y‖_F^n \to 0$）；
2. **$2$-进大同余误差** $G_n$：分量被 $2^{q_n}$ 整除（$G_n \in 2^{q_n}\mathbb{Z}$，其欧氏范数可以任意大！）。

定理表明：只要近似项 $Z_n$ 的二进制小数位数满足 $b_n / q_n \to 0$，则 $Z_n$ 的平面谱下界按份数仍至少为 $w(Y) - o(1)$。这使复杂度下界首次能承受数论中取域迹（field trace）时的共轭巨幅波动。

## 第二步：带温度的直和规则与局部张量泛函

在《Simultaneous adelic comparison and arithmetic tensor geometry》（Dec 14）中，一个**张量泛函** $Π$ 给非零放置张量赋予实数、给零张量赋予 $-\infty$，满足三条公理：

1. **乘积可加**：$Π(T_1 \otimes T_2) = Π(T_1) + Π(T_2)$，对标量 $c$ 取 $Π(c) = -\mathrm{val}(c)$。
2. **局部整线性映射单调**：在单点施加整系数线性映射，泛函值不增。
3. **几何温度直和**：对点集 $S$ 上的分块直和，取值由凸包平均宽度 $w = W(S)$ 控制的对数和指数函数给出：

$$\operatorname{soft}_w(a_1, \dots, a_m) = w \cdot \ln \sum_{j=1}^{m} \exp(a_j / w)$$

当 $w = 0$（单点）时退化为 $\max_j a_j$；当各项相等时恰好给出 $a + w \ln m$。

## 第三步：同时阿代尔比较定理（高阶张量乘积公式）

对非零整数标量 $c$，乘积公式是 $\sum_p (-\ln |c|_p) = \ln |c|$。对秩为 $q$、Smith 标准型因子为 $d_1, \dots, d_q$ 的整矩阵 $T$，加权尺度 $\lambda > 0$ 下的跨素数降秩界为：

$$\sum_{p} \ln \frac{q}{\sum_{j=1}^{q} |d_j|_p^{\lambda}} \le \lambda \ln ‖T‖_F$$

高阶张量没有 Smith 标准型，但**同时阿代尔比较定理**（Theorem 1.3）给出了完美替代：存在单一的全局几何张量泛函 $H$，以及对每个素数 $p$ 的一族概率律 $(v, P_\lambda)$（$v \mid p$，局部赋值为 $-\lambda \ln |\cdot|_v$），使所有非零代数整数放置张量 $T$ 在任意尺度 $\lambda > 0$ 下同时满足：

$$P_\lambda(T) \le H(T), \qquad \sum_{p} E_{\lambda, p}[H(T) - P_\lambda(T)] \le \lambda \cdot h_{\infty}(T)$$

其中 $h_{\infty}(T)$ 是无穷远复嵌入处的平均对数 Frobenius 范数。具体矩阵原型可至 [阿代尔比较与 Smith 降秩不等式](#/algorithm/adelic-smith-comparison) 互动验证。

## 第四步：两条下游引擎——Hodge 滤过输运与 Fontaine 环探测

- **超越数论方向（Hodge 滤过）**：《Adelic comparison for tensors and Hodge filtrations》将复向量空间上的 Hodge 滤过编码进有限二进格商的位段，利用局部张量泛函差构造**传输能量度量**，证明不同复嵌入之间的滤过位移极限可以同步比较，直接推向 Schanuel 猜想与周期代数无关性。
- **丢番图量化方向（Fontaine $A_{\mathrm{inf}}$）**：《Absolute spectral height inequalities on the projective line》将 $p$-adic 周期环 $A_{\mathrm{inf}}$ 中的评估映射 $\theta$ 与核生成元 $ξ = p - ⟨p⟩$ 引入频率区间测量，用一阶算术导数 $∂t = \theta((t̃ - ⟨t⟩)/ξ)$ 区分 $m = 1$ 的普通零点与 $m \ge 2$ 的高重数幂次，详见 [Fontaine 两层局部探测与 Beal 谱高度界](#/algorithm/spectral-height-beal)。
