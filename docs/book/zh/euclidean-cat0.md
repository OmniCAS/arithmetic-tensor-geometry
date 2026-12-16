# 欧氏张量谱几何与 CAT(0) 空间

算术张量几何的直接母体，是 2026 年 11 月 24 日发布的 Family 379（共 7 篇论文），核心奠基稿件为 *Euclidean geometry in the asymptotic spectrum of tensors* 与 *The matrix multiplication exponent is nine fourths*。

## 从 Strassen 谱点到放置张量

在 Strassen 渐近谱框架下，固定一组有限点位 $S$，一个**谱点（spectral point）** $F_S$ 给每个放置于 $S$ 的张量 $T$ 分配非负实数 $F_S(T)$，满足三条公理：

- **限制单调性**：在每个点位 $s \in S$ 独立施加线性映射（tensor restriction），$F_S$ 不增。
- **张量积可乘性**：$F_S(T_1 \otimes T_2) = F_S(T_1) \cdot F_S(T_2)$，且 $F_S(1) = 1, F_S(0) = 0$。
- **直和可加性**：在每个点位分块取直和时，$F_S(T_1 \oplus T_2) = F_S(T_1) + F_S(T_2)$。

将张量的每个指标（leg）安放到实希尔伯特空间 $K$ 的点位 $x = (x_1, \dots, x_r)$ 上，并取对数缩放，便得到**谱价格（spectral price）**：

$$H(T; x) = W(S) \cdot \log_2 F_S(T)$$

其中 $W(S)$ 是点集 $S$ 凸包的**归一化平均宽度（mean width）**。对标准高斯向量 $g$，它等于 $W(S) = \sqrt{2\pi} \cdot E[\max_{s \in S} ⟨g, s⟩]$；在平面 $\mathbb{R}^2$ 上，它恰好等于凸包周长的一半。

## 共享比特的几何定价定律

记 $Δ_S(q) = \sum_{j=1}^{q} \otimes_{s \in S} e_j$ 为点集 $S$ 共同持有一个 $q$ 值标签的对角张量。Theorem 1.1（Euclidean prices）证明：在任意域 $k$ 和任意实希尔伯特空间 $K$ 上，存在彼此相容的谱价格系统 $H(T; x)$，使得：

1. **两点导线（wire）**：两点 $u, v$ 之间共享 1 比特（$q=2$）的价格严格等于欧氏距离 $‖u - v‖$。
2. **多点共享标签**：$H(Δ_S(q)) = W(S) \cdot \log_2 q$。在平面三角形上，1 个三点共享比特只花**半周长** $P/2$，而三条独立导线合起来要花**整周长** $P$。
3. **凸包吸收性**：若点 $z$ 落在 $S$ 的凸包内部（例如在线段 $uv$ 上），在 $z$ 处追加该标签的副本不增加任何谱价格。

## 为什么必须走出欧氏平直：CAT(0) 三脚架与 9/4

一个极易被科普忽略的关键事实是：**纯欧氏平直空间只能给矩阵乘法推出平凡下界 $\omega \ge 2$！**

矩阵乘法张量 $T_n = \sum_{i,j,k=1}^{n} e_{ij} \otimes e_{jk} \otimes e_{ki}$ 在三个点位 $A, B, C$ 之间挂着三条独立导线，总价格为三角形周长乘以 $\log_2 n$。若存在秩为 $r$ 的双线性分解，则只需用一个三点共享的 $r$ 值标签经局部线性映射生成 $T_n$。单调性给出：

$$(\text{三角形周长}) \cdot \log_2 n \le D \cdot \log_2 r \implies \omega \ge \frac{\text{三角形周长}}{D}$$

- **在任意欧氏平直空间里**：共享标签单比特价格恒为半周长 $D = P/2$，比值永远锁死在 $P / (P/2) = 2$。
- **在完备非正曲率空间 $\mathrm{CAT}(0)$ 里**：考虑三条单位长臂汇于中心的**三脚架（tripod）**。三个端点沿臂的两两距离均为 $2$，总周长为 $6$；而该几何下的三点共享标签价格率为 $D = 8/3$，比值恰好给出：

$$\omega \ge \frac{6}{8/3} = \frac{9}{4} = 2.25$$

假设存在严格快于 $n^{9/4}$ 的矩阵乘法，就会排除这类均匀三脚架配置，迫使球面张量（sphere tensors）价格同步，进而把三价张量网络反复压缩，最终违背“批量检测多组独立列表元素互异性”的体积下界。详见独立机制页 [放置张量与凸包平均宽度定价](#/algorithm/mean-width-pricing) 及 `atglab/mean_width.py`。
