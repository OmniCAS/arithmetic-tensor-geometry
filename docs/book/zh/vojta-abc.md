# 有效截断 Vojta 不等式与 abc

本章陈述有效截断 Vojta 不等式及其证明思路，由它推出 $abc$ 不等式与最小乘数的可计算性，再陈述同一组预印本中变动二元型与曲线上的截断高度界和例外高度区间的计数，以及混合 Shimura 簇上 Zilber–Pink 问题的有效形式。第 1 节定义判别式项与截断计数；第 2 节陈述有效截断 Vojta 不等式与强 Bombieri–Lang；第 3 节证明 $abc$ 不等式是它的推论；第 4 节是变动二元型、带标点曲线与例外高度区间；第 5 节是 Zilber–Pink 的维数约束。Weil 高度、根基与 abc、Vojta 猜想的陈述见[高度](#/read/heights)；赋值与剩余域的归一化见[赋值与阿代尔](#/read/valuations)；证明中用到的比较定理见[同时阿代尔比较定理](#/read/adelic-comparison-theorem)。除显式标注外，$\log$ 为自然对数。

## 截断计数函数

本节定义有效截断 Vojta 不等式右端的两项：判别式项与截断计数。截断的要点是：一个点在某个素数处与边界相交多少次，都只计一次。

**定义 1.1（判别式项与截断计数，discriminant term and truncated counting function）。** 设 $K$ 是数域，$S$ 是包含全部无穷位的有限位集，$X$ 是 $K$ 上的固有簇，$D$ 是闭子集，并取定 $X$ 与 $D$ 的模型。对 $x\in(X\setminus D)(\overline{\mathbb{Q}})$，令 $F=K(x)$，

- $d(F)=\log|\mathrm{Disc}(F)|/[F:\mathbb{Q}]$；
- $N_S^{(1)}(D,x)$ 是对模型排除的位以外、约化后落在 $D$ 上的有限位 $w$ 求和 $\log|\kappa(w)|/[F:\mathbb{Q}]$，其中 $\kappa(w)$ 是剩余域。每个 $w$ 至多计一次，即使同时碰到多个分支。

**例 1.2（三标点直线，three-marked line）。** 取 $X=\mathbb{P}^1$，$D=[0]+[1]+[\infty]$，使用标准模型，不排除有限素数。对互素正整数 $a+b=c$，点 $x=a/c$ 的高度是 $\log c$；约化到 $0,1,\infty$ 分别对应素数整除 $a,b,c$。例如 $1+8=9$：点 $1/9$ 模 $2$ 落在 $1$，模 $3$ 落在无穷远。尽管 $8=2^3$、$9=3^2$，截断计数只有 $\log 2+\log 3=\log 6$。一般地，此时 $N_S^{(1)}(D,x)=\log\mathrm{rad}(abc)$，其中 $\mathrm{rad}$ 是不同素因子之积。

**引理 1.3（截断丢掉的部分）。** 设互素正整数 $a+b=c$ 满足 $c>\mathrm{rad}(abc)^{1+\eta}$，$\eta>0$。则

$$\sum_{p\mid abc}(\mathrm{ord}_p(abc)-1)\log p=\log(abc)-\log\mathrm{rad}(abc)>\log a+\log b+\frac{\eta}{1+\eta}\log c$$

*证明。* 等式由 $\log(abc)=\sum_p\mathrm{ord}_p(abc)\log p$ 与 $\log\mathrm{rad}(abc)=\sum_{p\mid abc}\log p$ 相减得到。由假设，$\log\mathrm{rad}(abc)<\log c/(1+\eta)$，所以 $\log(abc)-\log\mathrm{rad}(abc)>\log a+\log b+\log c-\log c/(1+\eta)$，即所示不等式。∎

**注 1.4。** 引理 1.3 说明，在 $abc$ 的反例中，按每个素数只计一次之后剩下的整除，比 $a,b$ 的对数大小之和还多出 $\log c$ 的一个正比例。Vojta 预印本的证明把这一部分编码进整数矩阵（第 2 节）。

## 有效截断 Vojta 不等式

本节陈述有效截断 Vojta 不等式（预印本定理）和证明思路，以及同一预印本中的强 Bombieri–Lang 定理。

**定理 2.1（有效截断 Vojta 不等式，effective truncated Vojta inequality；预印本定理）。** 设 $X$ 是数域 $K$ 上光滑、固有、整的代数簇，$D$ 是在几何上具有正规交叉（normal crossings）的约化除子（reduced divisor，可为空），$A$ 是大线丛（big line bundle）。固定模型、高度表示、$S$、整数 $r\ge1$ 与正有理数 $\eta$。则可以算出包含 $D$ 的真闭子集 $Z$（例外集，exceptional set）与正整数 $C$，使对 $Z$ 外满足 $F=K(x)$、$[F:K]\le r$ 的每个点 $x$，

$$h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C.$$

左边是对数典范高度（log canonical height）；判别式项 $d(F)$ 记录分歧，系数为一。$\dim X>0$ 时可以指定任意整数作为 $C$，代价是允许改变 $Z$。

**注 2.2。** 定理 2.1 的算法通过搜索证明来求可行的例外集与常数，原文没有给出运行时间的界。

*证明思路。* 原文的论证分三步。

1. **从证明搜索到一个点。** 枚举候选的 $(Z,C)$ 及其在固定递归理论中的证明。若搜索永不成功，紧性给出一个模型，其中有一个点避开所有标准的真闭子集，并对所有标准常数违反不等式；它的高度 $H$ 超过每个标准整数。于是只需在这一个点上证明 $h_{K_X+D}(x)\le N^{(1)}(D,x)+d(F)+o(H)$。
2. **编码收益。** 引理 1.3 的计算推广到直线的乘积上：一个素数同时碰到几个因子、阶数为 $v_i$ 时，收益来自 $\sum_i v_i-1$。原文把这个点及其整除信息编码成一个整数组 $z_*$ 与两个整数矩阵 $S_1,S_2$：$S_2$ 各元的最大公因数远大于 $S_1$ 的最大元的绝对值。在许多辅助素数 $\ell$ 处，用在 $\ell$ 进意义下靠近 $z_*$ 的同余构造的辅助点上的小矩阵，以高精度重现 $S_1-S_2$。
3. **检验不可能。** 对任意大的素数 $p\equiv1\pmod 4$，原文构造模 $p$ 的多项式矩阵 $G$，使它在 $z_*$ 处左逆 $S_1$，并在每个辅助点处消去对应的小矩阵；这些都是截断 Witt 环中的射流恒等式。原文专设一节用[阿代尔比较](#/read/adelic-comparison-theorem)证明大小与整除条件加上辅助同余后不能同时成立。∎

**注 2.3。** $abc$ 预印本对经典情形给出另一条直接证明：许多相隔很远的高度上的反例提供上述整数数据，而 Vojta 预印本只有一个反例，于是用同余构造的辅助点代替多组反例。两篇预印本互相引用：$abc$ 预印本定理 A 的显式阈值来自 Vojta 预印本附录 A 定理 A.1 对单个三元组的数值论证。

**定义 2.4（几何例外集，geometric exceptional locus）。** 设 $(X,D)$ 是几何整的射影对数一般型对。它的几何例外集是 $D$ 与所有相对该边界不属对数一般型的正维几何子簇之并。记其补集为 $U$。

**定理 2.5（强 Bombieri–Lang，strong Bombieri–Lang；预印本定理）。** 几何例外集是真闭集。当 $D$ 为空、基域是特征零的有限生成域时，对每个有限生成扩域 $K'$，$U(K')$ 有限。在一般边界情形，对给定的有限生成环上的模型，泛点落在 $U$ 中的整截面只有有限个。

**注 2.6。** 定理 2.1 能计算某个例外集。定理 2.5 没有给出计算几何例外集或列全其外有理点的算法。

出处：[Vojta 与强 Bombieri–Lang 预印本](#/papers/383-2)，定理 A、B、C 与证明概要。

## abc 作为推论

本节由定理 2.1 推出 $abc$ 不等式，陈述有效 $abc$，并证明最小乘数可以计算。

**推论 3.1（$abc$ 不等式，abc inequality）。** 设定理 2.1 成立。对每个有理数 $\epsilon>0$，存在常数 $C'$，使所有互素正整数 $a+b=c$ 满足

$$\frac{\log c}{1+\epsilon}\le \log \mathrm{rad}(abc)+C',\qquad c\le e^{(1+\epsilon)C'}\mathrm{rad}(abc)^{1+\epsilon}.$$

*证明。* 在例 1.2 的设定下取 $K=\mathbb{Q}$，$r=1$，$A$ 为次数一的线丛，$\eta=\epsilon/(1+\epsilon)$。$K_X+D$ 的次数为 $-2+3=1$，所以左端是点 $a/c$ 的高度 $\log c$。由于 $d(\mathbb{Q})=0$，定理 2.1 给出 $\log c\le \log\mathrm{rad}(abc)+\eta\log c+C$ 对 $Z$ 外的点成立。$Z$ 是 $\mathbb{P}^1$ 的真闭子集，只含有限个点，把它们吸收进常数得到 $C'$。由 $1-\eta=1/(1+\epsilon)$ 得第一个不等式，乘以 $1+\epsilon$ 后取指数得第二个。要求 $\epsilon$ 为有理数，是因为定理 2.1 中的 $\eta$ 须为正有理数；对实数 $\epsilon>0$，取有理数 $0<\epsilon'<\epsilon$，由 $\mathrm{rad}(abc)\ge1$ 可知同样的结论成立（常数换成 $\epsilon'$ 对应的常数）。∎

**注 3.2。** Vojta 预印本的三标点推论还说明了扩域后截断计数可能下降的部分怎样由判别式项补足。

**定理 3.3（有效 $abc$，effective abc；预印本定理）。** 令 $\mathrm{tow}_0(t)=t$，$\mathrm{tow}_{j+1}(t)=2^{\mathrm{tow}_j(t)}$。对任意实数 $\epsilon>0$，令 $N=1+\lceil 1/\epsilon\rceil$。则所有互素正整数 $a+b=c$ 满足

$$c\le \max\{\mathrm{tow}_6(10^{15}N),\mathrm{rad}(abc)^{1+\epsilon}\}.$$

**命题 3.4（最小乘数可计算）。** 设定理 3.3 成立，$\epsilon=u/v$ 是正有理数。则比值 $c/\mathrm{rad}(abc)^{1+\epsilon}$ 在全体互素正整数 $a+b=c$ 上的上确界在一个可明确写出的有限范围内取到，因而可以计算。

*证明。* 三元组 $(1,1,2)$ 给出比值 $2/2^{1+\epsilon}=2^{-\epsilon}$，所以上确界至少是 $2^{-\epsilon}$。对 $\epsilon/2$ 用定理 3.3：当 $c$ 超过相应阈值时，$\mathrm{rad}(abc)\ge c^{2/(2+\epsilon)}$，于是比值至多 $c^{1-2(1+\epsilon)/(2+\epsilon)}=c^{-\epsilon/(2+\epsilon)}$。若还有 $c>2^{2+\epsilon}$，这个数小于 $2^{-\epsilon}$。因此上确界在 $c$ 不超过两阈值中较大者的三元组中取到。这是有限集合，对每个三元组可精确比较有理数 $c^v/\mathrm{rad}(abc)^{u+v}$。∎

**注 3.5。** 六层指数塔使命题 3.4 的穷举远超实际算力。指数 $1+\epsilon$ 中的 $\epsilon$ 不能取零，见习题。

出处：[abc 预印本](#/papers/383-1)，定理 A 及其算法一节。

## 变动除子与例外高度区间

本节把三标点推广到变动的二元型与曲线上的有限个标点，截断计数在这里成为“联合根基”：一个素数无论碰到几个因子、阶数多高，都只计一次。节末的定理 4.6 回到 $\mathbb{Q}$ 上的经典三元组，计数可能出现 $abc$ 反例的高度区间。

**定义 4.1（联合截断计数，joint truncated count）。** 对数域 $K$ 令 $\delta_K=\log|\mathrm{Disc}\,K|/[K:\mathbb{Q}]$。$h$ 为绝对对数射影高度，在无穷处也用最大范数；对 $K$ 上的二元型 $F$，$h(F)$ 为其系数向量的高度。对 $P\in\mathbb{P}^1(K)$，$F(P)\ne0$，令 $N_K(F,P)$ 为对满足 $\bar{F}(\bar{P})=0$ 的有限素理想 $𝔭$ 求和 $\log N𝔭/[K:\mathbb{Q}]$。这里的约化是把 $F$ 的系数与 $P$ 的坐标**分别**缩放为整的、且各含至少一个单位后进行的。每个素理想只计一次，与重数及在那里相交的因子个数无关。

**例 4.2。** 取 $F=XY(X+Y)$，$K=\mathbb{Q}$，$P=(a:b)$，$a,b$ 互素且为正。$\bar{F}(\bar{P})=0$ 当且仅当 $p$ 整除 $a$、$b$ 或 $a+b$，所以 $N_{\mathbb{Q}}(F,P)=\log\mathrm{rad}(ab(a+b))$，与例 1.2 的截断计数相同。

**定理 4.3（变动二元型，moving binary forms；预印本定理）。** 固定整数 $d\ge1$、$r\ge3$ 与实数 $\eta>0$。对每个次数至多 $d$ 的数域 $K$、$K$ 上每个 $r$ 次无平方因子二元型 $F$，以及每个不在其零点除子上的 $P\in\mathbb{P}^1(K)$，

$$(r-2-\eta)h(P)\le N_K(F,P)+C_{d,r,\eta}(1+h(F)+\delta_K).$$

**推论 4.4（每个固定数域上的 $abc$）。** 设定理 4.3 成立。取 $F=XY(X+Y)$，$r=3$，即得每个固定数域上的 $abc$ 不等式。

*证明思路。* $(a:b)$ 与 $(a:b:a+b)$ 的高度至多相差 $\log 2$，被计数的素数恰是三个赋值不全相等的素数。在 $\mathbb{Q}$ 上取 $P=(a:b)$，由例 4.2 得 $N_{\mathbb{Q}}(F,P)=\log\mathrm{rad}(abc)$，且 $h(P)\ge \log c-\log 2$；取 $\eta=\epsilon/(1+\epsilon)$ 就得到带某个常数的经典 $abc$ 不等式。∎

**定理 4.5（曲线上的一致高度，uniform heights on curves；预印本定理）。** 设 $C\subset\mathbb{P}^m_K$ 是 $N$ 次、亏格 $g$ 的光滑几何整曲线，由 $K$ 上非零型 $F_1,\dots,F_u$ 在概形意义下切出（允许空列表）；$D$ 是 $C$ 的有限个几何点组成的 Galois 稳定集合。令 $ℋ=1+\sum_i h(F_i)+\sum_{Q\in D}h(Q)$，$N_{D,K}(P)$ 为与 $D$ 中某点约化相同的有限素理想按权 $\log N𝔭/[K:\mathbb{Q}]$ 各计一次之和。则对每个 $\eta>0$ 与每个 $P\in C(K)\setminus D$，

$$\left(\frac{2g-2+#D}{N}-\eta\right)h(P)\le N_{D,K}(P)+O(ℋ+\delta_K).$$

隐含常数只依赖 $\eta$ 以及 $[K:\mathbb{Q}]$、$m$、$N$、$u$、$#D$ 与定义型次数的上界。分子 $2g-2+#D$ 是对数典范丛的次数。

**定理 4.6（例外高度区间，exceptional ranges；预印本定理）。** 记 $ℐ_j=[2^{2^j},2^{2^{j+1}})$。对 $0<\eta<1$，若某个互素正整数三元组 $a+b=c$ 满足 $c\inℐ_j$ 且 $\log\mathrm{rad}(abc)\le(1-\eta)\log c$，称 $j$ 在水平 $\eta$ 是例外的。存在可有效计算的绝对常数 $C$（可取 $C=10^{12}$），使水平 $\eta$ 的例外 $j$ 的个数至多为 $\exp(\exp(\exp(C/\eta)))$。

**注 4.7。** 取 $\eta=\epsilon/(1+\epsilon)$，例外区间恰是含有满足 $c\ge\mathrm{rad}(abc)^{1+\epsilon}$ 的三元组的区间。定理 4.6 不限制例外区间的下标：即使只有一个这样的区间，它的下标也可能很大。定理 3.3 的显式阈值补上了这一点。

出处：[abc 预印本](#/papers/383-1)，定理 B、C、D。

## Zilber–Pink 的维数约束

本节定义混合 Shimura 簇中子簇的缺陷与最优性，陈述两种有效性定理。证明的核心是有限精度的周期比较。

**定义 5.1（特殊闭包、缺陷与最优子簇，special closure, defect and optimal subvarieties）。** 设 $S$ 是复混合 Shimura 簇。对不可约子簇 $Z$，记 $S_Z$ 为包含 $Z$ 的最小特殊子簇，$a(Z)=\dim S_Z$，称 $\delta(Z)=\dim S_Z-\dim Z$ 为 $Z$ 的缺陷。设 $Y\subseteq S$ 局部闭。若 $Y$ 中的不可约相对闭子簇 $Z$ 的每一个严格更大的不可约相对闭子簇 $W\subseteq Y$ 都有 $\delta(W)>\delta(Z)$，就称 $Z$ 在 $Y$ 中最优。

**例 5.2。** 在模曲线的三次积 $Y(1)^3$ 中，一条 Hodge 一般的不可约曲线的缺陷为 $3-1=2$。设其上一点对应三条彼此同源且无复乘的椭圆曲线。模方程把它限制在一条特殊曲线上；它本身不是特殊点，因为特殊点的每个坐标都有复乘。所以它的缺陷为 $1-0=1<2$，这个点在曲线中最优。

**命题 5.3（维数比较，预印本命题）。** 在 Zilber–Pink 预印本的归约中，有限精度下满足的低复杂度方程给出一个包含最优子簇 $Z$ 的候选 $W$。比较周期图上的切向量与 Hodge 旗的运动，得到

$$a(W)+\dim Z\le \dim W+a(Z),\qquad \delta(W)\le \delta(Z).$$

**推论 5.4。** 在命题 5.3 的设定下 $W=Z$。

*证明。* 第一个不等式移项即 $a(W)-\dim W\le a(Z)-\dim Z$，也就是第二个不等式。若 $W$ 严格包含 $Z$，最优性要求 $\delta(W)>\delta(Z)$，矛盾。∎

推论 5.4 之后，方程对次数和高度的限制才真正落到 $Z$ 上。下面两条定理的输入不同。

**定理 5.5（次数之和的界，预印本定理）。** 固定复混合 Shimura 簇 $S$ 及其在射影空间中的局部闭嵌入。存在递归函数 $F_S$，使对每个次数至多 $d$ 的不可约局部闭复子簇 $Y\subseteq S$，$Y$ 的全部最优子簇的**次数之和**至多 $F_S(d)$。此处允许超越系数。

**定理 5.6（列出全部最优子簇，预印本定理）。** 固定同余水平的连通混合 Shimura 簇，其典范模型在 $\overline{\mathbb{Q}}$ 上有局部闭射影嵌入，并给定所需的周期数据。若局部闭子集由数域上的多项式等式经有限布尔运算描述（可以可约），则可以列出它的全部最优子簇、缺陷及特殊闭包。算法不负责从任意方程识别 Shimura 结构。

**注 5.7（核验入口）。** [Family 383 的 Lean 命题](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md#L9-L31)可用来逐项核对本章结论的量词；外部重放范围见[附录的核验记录](#/read/verification-audit)。

出处：[Zilber–Pink 预印本](#/papers/383-3)，定理 1.1、1.2。

## 习题

> 自测：对 $1+(2^m-1)=2^m$，证明 $\mathrm{rad}(abc)<2c$。由此说明推论 3.1 中的指数 $1+\epsilon$ 不能换成任何小于 1 的指数 $\theta$。

> 解答：$\mathrm{rad}(abc)=2\,\mathrm{rad}(2^m-1)\le2(2^m-1)<2c$。若对所有三元组都有 $c\le K\mathrm{rad}(abc)^{\theta}$，代入得 $c\le K(2c)^{\theta}$，即 $c^{1-\theta}\le 2^{\theta}K$，而 $c=2^m$ 无界，矛盾。

> 自测：能否取 $\epsilon=0$，仅靠增大常数补偿？从 $1+8=9$ 出发，令 $c_j=3^{2^j}$，考察 $1+(c_j-1)=c_j$，其中 $j\ge1$。

> 解答：$v_2(c_1-1)=3$。因 $c_j\equiv1\pmod{8}$，$c_{j+1}-1=(c_j-1)(c_j+1)$ 每次恰多一个因子 $2$。于是 $v_2(c_j-1)=j+2$，截断至少丢掉 $2^{j+1}$ 这个因子。故 $\mathrm{rad}((c_j-1)c_j)\le3(c_j-1)/2^{j+1}$，最大项与根基数之比无界。

> 自测：对 $1+8=9$ 计算引理 1.3 左端的 $\sum_p(\mathrm{ord}_p(abc)-1)\log p$，并与 $\log a+\log b$ 比较。

> 解答：$abc=72=2^3\cdot3^2$，左端为 $2\log 2+\log 3=\log 12$，而 $\log a+\log b=\log 8$。差为 $\log(3/2)$。引理 1.3 的假设 $9>6^{1+\eta}$ 等价于 $\eta<\log(3/2)/\log 6$，此时 $\frac{\eta}{1+\eta}\log 9<\log(3/2)$，与直接计算相符。

> 自测：在 $Y(1)^3$ 中取一点，它的三个坐标都是有复乘的椭圆曲线。它的缺陷是多少？它在一条 Hodge 一般的曲线中是否最优？

> 解答：这是特殊点，$S_Z=Z$，缺陷为 $0-0=0$。曲线的缺陷为 $2>0$，所以若它在这条曲线上，它在曲线中最优。
