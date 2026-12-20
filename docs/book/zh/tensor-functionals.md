# 张量泛函与局部损失

本章定义算术张量几何的基本对象：带温度的软和（soft sum with temperature）$\operatorname{soft}_w$、张量泛函（tensor functional）、几何张量泛函与局部张量泛函，以及局部损失（local loss）。本章只证明这些定义的直接推论：软和的上下界、共享标签与按分量的取值界、尺度变换，以及整矩阵的几何值与局部值。比较定理放在[同时阿代尔比较定理](#/read/adelic-comparison-theorem)一章。本章依赖[张量：秩、限制、直和与 Kronecker 积](#/read/tensors)中的限制与直和，[度量与凸几何](#/read/metric-geometry)中平面凸体的平均宽度等于半周长，[赋值与阿代尔](#/read/valuations)中的位、绝对值归一化、Smith 标准形与整矩阵的局部损失 $L_p(\lambda)$（定义 5.3），以及[放置与价格](#/read/placements-prices)中的放置张量、导线与共享标签。全章使用自然对数 $\ln$。

## 带温度的软和

本节定义一种依赖参数 $w\ge0$ 的聚合函数。参数 $w$ 称为温度（temperature）；$w=0$ 时它就是最大值。

**定义 1.1（软和，soft sum）。** 对 $w > 0$ 和 $a_1,\dots,a_m\in \mathbb{R}\cup\{-\infty\}$，令

$$\operatorname{soft}_w(a_1, \dots, a_m) = w \cdot \ln \sum_{j=1}^{m} \exp(a_j / w)$$

约定 $\exp(-\infty)=0$，$\ln 0=-\infty$。当 $w = 0$ 时定义 $\operatorname{soft}_0(a_1,\dots,a_m)=\max_j a_j$。

**命题 1.2。** 设 $w\ge0$。(a) $\max_j a_j\le \operatorname{soft}_w(a_1,\dots,a_m)\le \max_j a_j+w\ln m$。(b) 当各项都等于 $a$ 时，$\operatorname{soft}_w(a,\dots,a)=a+w\ln m$。

*证明。* $w=0$ 时两条都由定义直接得出。设 $w>0$，$M=\max_j a_j$。和式 $\sum_j\exp(a_j/w)$ 至少为 $\exp(M/w)$，至多为 $m\exp(M/w)$。取 $w\ln$ 得 (a)。各项相等时和式恰为 $m\exp(a/w)$，得 (b)。∎

**命题 1.3（伸缩）。** 对 $\lambda>0$ 和 $w\ge0$，$\lambda \operatorname{soft}_{w/\lambda}(a_1,\dots,a_m)=\operatorname{soft}_w(\lambda a_1,\dots,\lambda a_m)$。

*证明。* $w=0$ 时两边都是 $\lambda \max_j a_j$。$w>0$ 时左边等于 $\lambda \cdot(w/\lambda)\ln \sum_j\exp(\lambda a_j/w)=w\ln \sum_j\exp(\lambda a_j/w)$，即右边。∎

**注 1.4。** 软和是谱点直和可加性的对数形式。若 $F$ 在直和上可加，$Π=w\ln F$，则 $Π(T_1\oplus \cdots \oplus T_m)=w\ln \sum_j F(T_j)=w\ln \sum_j\exp(Π(T_j)/w)$，正是 $\operatorname{soft}_w$。[放置与价格](#/read/placements-prices)一章的价格正是这样从谱点得到的。

```figure
fig-softw-curve
```

## 张量泛函

本节在带赋值的域上定义张量泛函。点位取在平面 $\mathbb{R}^2$ 中；对平面有限点集 $S$，$W(S)$ 是其凸包的半周长（线段的周长按来回计两次），由[度量与凸几何](#/read/metric-geometry)，它等于 $S$ 的平均宽度。

**定义 2.1（整映射，integral map）。** 设域 $k$ 带有实值非阿基米德加法赋值（valuation）$\mathrm{val}$，允许平凡赋值，$\mathrm{val}(0)=+\infty$。赋值非负的元素称为整的。系数全为整元素的线性映射称为整映射。只作用在一个点位上的限制称为该点位上的映射（map at a point）。

放置张量（placed tensor）、限制（restriction）与点集 $S$ 上的直和（direct sum on $S$）按[放置与价格](#/read/placements-prices)一章理解：直和的各项在 $S$ 的**每个**点位上都占据互不相交的块。

**定义 2.2（张量泛函，tensor functional）。** $k$ 上的**张量泛函** $Π$ 给每个非零放置张量赋予一个实数、给零张量赋予 $-\infty$，满足三条规则：

1. **乘积可加**：$Π(T_1 \otimes T_2) = Π(T_1) + Π(T_2)$，对标量 $c$ 取 $Π(c) = -\mathrm{val}(c)$。
2. **整映射单调**：在单个点位施加整映射，泛函值不增。
3. **几何温度直和**：点集 $S$ 上的直和，取值为各项取值的 $\operatorname{soft}_w$，温度 $w = W(S)$。

**命题 2.3（共享标签的值）。** 对平面非空有限点集 $S$ 和正整数 $q$，共享标签 $D_S(q)=\sum_{j=1}^{q}\otimes_{x\in S}e_j$ 满足 $Π(D_S(q))=W(S)\ln q$。

*证明。* $D_S(q)$ 是 $q$ 个标量 $1$ 在 $S$ 上的直和。由规则 1，$Π(1)=-\mathrm{val}(1)=0$。由规则 3 与命题 1.2(b)，$Π(D_S(q))=\operatorname{soft}_{W(S)}(0,\dots,0)=W(S)\ln q$。∎

**例 2.4（导线）。** 设 $S=\{x,y\}$ 是相距 $‖x-y‖$ 的两点。由命题 2.3，$q$ 维导线 $D_S(q)$ 的值为 $‖x-y‖\ln q$。当两端重合时，$\sum_j e_j\otimes e_j$ 的两条腿都在同一点位，其值为 $0$：在该点位上，整映射可以从 $1$ 造出它，也可以取一个对角元把它变回 $1$。

**命题 2.5（按分量的界）。** 设 $T$ 是 $S$ 上有 $N$ 个分量的非零放置张量，$T=\sum_{j=1}^{N}T_j$ 是其坐标展开，$T_j$ 只保留第 $j$ 个分量。则

$$\max_j Π(T_j)\le Π(T)\le \operatorname{soft}_{W(S)}(Π(T_1),\dots,Π(T_N))\le \max_jΠ(T_j)+W(S)\ln N$$

*证明思路。* 普通加法可以用整映射实现：先作 $T_1,\dots,T_N$ 在 $S$ 上的直和，再在每个点位把各块加到共同的坐标空间。由规则 2 与规则 3 得中间的不等式，最右边一项由命题 1.2(a) 得到。反方向上，在每个点位投影到第 $j$ 个分量所在的坐标是整映射，它把 $T$ 变为 $T_j$，得左边的不等式。∎

**注 2.6。** 由例 2.4，乘以一条导线再在一端缩并，可以把一条 $q$ 维的腿从 $x$ 移到 $y$，值至多增加 $‖y-x‖\ln q$；移回去得到反方向的同一个界。因此每个非零放置张量的值关于放置是 Lipschitz 连续的。

## 几何张量泛函与局部张量泛函

本节固定代数闭包 $\overline{\mathbb{Q}}$，在它上面区分两类张量泛函，并定义阿基米德大小。位与绝对值的归一化按[赋值与阿代尔](#/read/valuations)。

**定义 3.1（几何张量泛函，geometric tensor functional）。** $\overline{\mathbb{Q}}$ 上的**几何张量泛函**是取平凡赋值的张量泛函，并且在所有点位同时作正伸缩时一次齐次：$H(T;tx)=tH(T;x)$，$t>0$。这里 $T;x$ 表示张量 $T$ 连同其各腿的位置列表 $x$。

**定义 3.2（局部张量泛函，local tensor functional）。** 对素数 $p$、$\overline{\mathbb{Q}}$ 的位 $v\mid p$ 和尺度（scale）$\lambda>0$，$v$ 处尺度 $\lambda$ 的**局部张量泛函**是取赋值 $-\lambda \ln |\cdot|_v$ 的张量泛函，其中 $|p|_v=p^{-1}$。于是标量 $c$ 的值是 $\lambda \ln|c|_v$。

**命题 3.3（尺度变换）。** 设 $P_1$ 是 $v$ 处尺度 1 的局部张量泛函。对 $\lambda>0$ 令

$$P_\lambda(T; x) = \lambda P_1(T; x / \lambda)$$

则 $P_\lambda$ 是 $v$ 处尺度 $\lambda$ 的局部张量泛函。

*证明。* 乘积与限制和改变放置可交换，所以规则 1 的可加性与规则 2 保持；标量的值变为 $\lambda \ln|c|_v=-(-\lambda \ln|c|_v)$，对应赋值 $-\lambda \ln|\cdot|_v$。在这个赋值下，整元素就是 $|c|_v\le1$ 的元素，与尺度无关，所以规则 2 中的整映射不变。对规则 3，$W(S/\lambda)=W(S)/\lambda$，再由命题 1.3，$\lambda \operatorname{soft}_{W(S)/\lambda}(a_j)=\operatorname{soft}_{W(S)}(\lambda a_j)$。∎

**定义 3.4（阿基米德大小，archimedean size）。** 对数域 $K$ 上的非零张量 $T$，令

$$h_\infty(T)=\frac{1}{[K:\mathbb{Q}]}\sum_{\sigma}\ln‖\sigma T‖_F,$$

求和取遍 $K$ 的全部复嵌入 $\sigma$，$‖\cdot‖_F$ 是全部分量平方和的平方根（Frobenius 范数）。每个嵌入有相同个数的延拓，所以扩大 $K$ 不改变这个值。

## 局部损失

本节定义局部损失，并在整矩阵上算出它。

**定义 4.1（局部损失，local loss）。** 给定几何张量泛函 $H$ 与 $v$ 处尺度 $\lambda$ 的局部张量泛函 $P_\lambda$。对分量为代数整数的非零放置张量 $T$，称 $H(T)-P_\lambda(T)$ 为 $T$ 在 $(v,P_\lambda)$ 处的**局部损失**。

**命题 4.2（整矩阵的两种值）。** 设整矩阵 $T$ 的秩为 $q>0$，非零 Smith 因子为 $d_1,\dots,d_q$，两个指标放在相距 1 的两点上。则对任意几何张量泛函 $H$ 和 $v\mid p$ 处尺度 $\lambda$ 的任意局部张量泛函 $P_\lambda$，

$$H(T)=\ln q,\qquad P_\lambda(T)=\ln \sum_{j=1}^{q}|d_j|_p^{\lambda}.$$

*证明。* 写 $T=UDV$，$U,V$ 是整可逆矩阵，$D$ 是 Smith 形（见[赋值与阿代尔](#/read/valuations)）。$U,V$ 及其逆在每个素数处都是整映射，分别作用在两个点位上，所以由规则 2，$T$ 与 $D$ 的值相同。去掉 $D$ 的零行零列也是整映射，并且可以整地补回，所以值不变。剩下的是 $q$ 个 $1\times1$ 标量 $d_j$ 在两点上的直和，温度为两点距离 1。对 $H$，平凡赋值给出 $H(d_j)=0$，由命题 1.2(b)，$H(T)=\ln q$。对 $P_\lambda$，$P_\lambda(d_j)=\lambda \ln|d_j|_v=\lambda \ln|d_j|_p$，于是 $P_\lambda(T)=\ln \sum_j\exp(\lambda \ln|d_j|_p)=\ln \sum_j|d_j|_p^{\lambda}$。∎

**注 4.3（与整矩阵局部损失的关系）。** [赋值与阿代尔](#/read/valuations)定义 5.3 对整矩阵定义了

$$L_p(\lambda)=\ln q-\ln \sum_{j=1}^q p^{-\lambda v_p(d_j)},$$

其中 $v_p$ 是 $p$ 进赋值。由命题 4.2 与 $|d_j|_p^{\lambda}=p^{-\lambda v_p(d_j)}$，在本节的放置下，$L_p(\lambda)$ 就是 $T$ 在任一 $v\mid p$ 处按定义 4.1 计算的局部损失 $H(T)-P_\lambda(T)$，与 $H$ 和 $P_\lambda$ 的选取无关。

**例 4.4。** 这是[赋值与阿代尔](#/read/valuations)例 5.4 的矩阵，现在读作张量泛函的局部损失。设 $m>0$，$T_m=\mathrm{diag}(1,2^m)$。在有理数上两列独立；模 2 时第二列变成零，秩从 2 降到 1，与 $m$ 无关。局部损失区分不同的 $m$：只有 $p=2$ 的损失非零，

$$L_2(\lambda)=\ln 2-\ln(1+2^{-m\lambda}).$$

当 $\lambda=1$ 时，$m=1$ 给出 $\ln(4/3)$，$m=3$ 给出 $\ln(16/9)$。当 $\lambda \to \infty$ 时 $L_2(\lambda)\to \ln 2$，在零点的右导数为 $m\ln 2/2$。

```figure
fig-prime-depth
```

**注 4.5。** 由[赋值与阿代尔](#/read/valuations)命题 5.1，$T$ 模 $p$ 的秩等于 $p$ 不整除的 $d_j$ 的个数。因此当 $\lambda \to \infty$ 时 $\sum_j p^{-\lambda v_p(d_j)}$ 趋于 $T$ 模 $p$ 的秩，若模 $p$ 的秩为正，局部损失趋于 $\ln q$ 减去模 $p$ 秩的对数；有限尺度下，每个 Smith 因子贡献 $p^{-\lambda v_p(d_j)}$，因而同时记录整除的深度。各素数处的局部损失之和的上界见第 14 章。可在[实验台](#/lab?preset=adelic)改动因子和尺度。

## 习题

> 自测：对 $T=\mathrm{diag}(2,2)$，两个指标放在相距 1 的两点上，求几何值 $H(T)$、$v\mid 2$ 处的局部值 $P_\lambda(T)$ 与局部损失。

> 解答：Smith 因子为 $2,2$，$q=2$。由命题 4.2，$H(T)=\ln 2$，$P_\lambda(T)=\ln(2\cdot2^{-\lambda})=\ln 2-\lambda \ln 2$，局部损失为 $\lambda \ln 2$，随尺度线性增长。其他素数处损失为零，所以各素数处的损失之和为 $\lambda \ln 2=\frac{\lambda}{2}\ln(2\cdot 2)$，这时[赋值与阿代尔](#/read/valuations)命题 5.5 取等号。

> 自测：把 $q$ 维导线的两端放在同一点位，按规则 3 计算 $q$ 个标量 $1$ 在单点上的直和，结果与例 2.4 一致吗？

> 解答：一致。单点的半周长为 $0$，规则 3 的温度为 $0$，直和取各项的最大值，即 $\operatorname{soft}_0(0,\dots,0)=0$。这与例 2.4 用整映射得到的值 $0$ 相同。

> 自测：在例 4.4 中，当 $\lambda \to0$ 时 $L_2(\lambda)$ 趋于什么？右导数怎样依赖 $m$？

> 解答：$1+2^{-m\lambda}\to2$，所以 $L_2(\lambda)\to0$。对 $\lambda$ 求导得 $m\ln 2\cdot 2^{-m\lambda}/(1+2^{-m\lambda})$，在 $\lambda=0$ 处为 $m\ln 2/2$。右导数与 $m$ 成正比，所以小尺度一端记录平均的整除深度。

> 自测：$2\times2$ 全 1 矩阵的两个指标放在相距 1 的两点上，其几何值是多少？与命题 2.5 的上界相比如何？

> 解答：它的秩为 1，唯一的非零 Smith 因子为 1，由命题 4.2，几何值为 $\ln 1=0$。四个分量的几何值都是 $0$，命题 2.5 给出 $0\le H(T)\le \ln 4$，下界取等号。

> 自测：整矩阵 $T$ 的两行为 $(2,4)$ 与 $(4,2)$，两个指标放在相距 1 的两点上。求 $T$ 的 Smith 因子、模 $2,3,5$ 的秩，以及 $\lambda=1$ 时各素数处的局部损失之和；再求 $p=2$ 与 $p=3$ 处的损失在 $\lambda \to \infty$ 时的极限。

> 解答：全部分量的最大公约数为 $2$，行列式为 $4-16=-12$，所以 Smith 因子为 $d_1=2$，$d_2=6$，$q=2$。模 2 时所有分量为零，秩为 $0$；模 3 时只有 $d_2$ 被 3 整除，秩为 $1$；模 5 时秩为 $2$。由注 4.3，$L_2(\lambda)=\ln 2-\ln(2\cdot 2^{-\lambda})=\lambda \ln 2$，$L_3(\lambda)=\ln 2-\ln(1+3^{-\lambda})$，其余素数处为零。$\lambda=1$ 时总和为 $\ln 2+\ln(3/2)=\ln 3\approx1.099$，不超过[赋值与阿代尔](#/read/valuations)命题 5.5 的上界 $\frac{1}{2}\ln 12\approx1.242$。当 $\lambda \to \infty$ 时 $L_3(\lambda)\to \ln 2=\ln q-\ln 1$，与注 4.5 一致（模 3 的秩为 1）；$L_2(\lambda)=\lambda \ln 2$ 趋于无穷，这正是注 4.5 要求模 $p$ 的秩为正的原因。

> 自测：用命题 1.2 和命题 1.3 验算 $\operatorname{soft}_1(0,\ln 3)$：求出它的值，检查 (a) 的上下界；再验证 $2\operatorname{soft}_{1/2}(0,\ln 3)=\operatorname{soft}_1(0,2\ln 3)$。

> 解答：$\operatorname{soft}_1(0,\ln 3)=\ln(e^0+e^{\ln 3})=\ln 4\approx1.386$。最大项为 $\ln 3\approx1.099$，$m=2$，上界为 $\ln 3+\ln 2=\ln 6\approx1.792$，确有 $\ln 3\le \ln 4\le \ln 6$。取 $\lambda=2$，$w=1$：左边 $2\cdot \frac{1}{2}\ln(1+e^{2\ln 3})=\ln 10$，右边 $\ln(1+e^{2\ln 3})=\ln 10$，两边相等。

> 自测：对两行为 $(1,1)$ 与 $(1,-1)$ 的整矩阵 $T$ 走一遍命题 4.2 的证明：写出整可逆矩阵 $U,V$ 使 $T=UDV$，$D$ 为 Smith 形，并求 $H(T)$ 与 $v\mid 2$ 处的 $P_\lambda(T)$。

> 解答：把第二行减去第一行，得两行 $(1,1)$、$(0,-2)$；再把第二列减去第一列并把第二列乘以 $-1$，得 $D=\mathrm{diag}(1,2)$。于是 $T=UDV$，其中 $U$ 的两行为 $(1,0)$、$(1,1)$，$V$ 的两行为 $(1,1)$、$(0,-1)$；两者行列式为 $\pm1$，本身与逆矩阵都是整矩阵，在每个素数处都是整映射，所以由规则 2，$T$ 与 $D$ 的值相同。$D$ 是标量 $1$ 与 $2$ 在相距 1 的两点上的直和，$q=2$。几何值 $H(T)=\operatorname{soft}_1(0,0)=\ln 2$；$v\mid 2$ 处 $P_\lambda(1)=0$，$P_\lambda(2)=\lambda \ln|2|_2=-\lambda \ln 2$，所以 $P_\lambda(T)=\ln(1+2^{-\lambda})$，局部损失为 $\ln 2-\ln(1+2^{-\lambda})$，与例 4.4 中 $m=1$ 的情形相同。

> 自测：命题 4.2 的证明要求 $U,V$ 的逆也是整的。比较单位矩阵 $I_2$ 与 $\mathrm{diag}(1,2)$ 在 $v\mid 2$ 处的局部值，说明只要求 $U,V$ 在有理数上可逆为什么不够。

> 解答：由命题 4.2，$P_\lambda(I_2)=\ln 2$，$P_\lambda(\mathrm{diag}(1,2))=\ln(1+2^{-\lambda})<\ln 2$。在一个点位上施加整映射 $\mathrm{diag}(1,2)$ 把 $I_2$ 变成 $\mathrm{diag}(1,2)$，规则 2 只给出 $P_\lambda(\mathrm{diag}(1,2))\le P_\lambda(I_2)$。逆映射 $\mathrm{diag}(1,1/2)$ 在 $\mathbb{Q}$ 上存在，但 $|1/2|_2=2>1$，它在 $v\mid 2$ 处不是整映射，不能用来得到反方向的不等式，两个值确实不同。在奇素数 $p$ 处 $|1/2|_p=1$，逆映射是整的，两者在 $v\mid p$ 处的值都是 $\ln 2$。
