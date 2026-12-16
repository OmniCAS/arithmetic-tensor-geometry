# 从素数重数到零点，从三标点到高度界

扩展黎曼猜想（ERH）的这条论证要放大素数的重数，$abc$ 猜想却把每个素数只算一次。两者都用局部整除信息约束全局大小。第三条路线用周期比较约束特殊子簇的维数。

> 本章核对了 OpenAI [12 月 12 日发布](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md#december-12-2026)的四篇 12 月 11 日版预印本中的陈述与关键推导，核对日为 2026-12-16。以下新结果均按作者主张介绍，未独立重证。除显式标注外，$\log$ 为自然对数。

## ERH 的范围和一个可用的推论

对数域 $K$，非零整理想 $I$ 的范数 $N(I)$ 是整数环对 $I$ 取商后的元素个数。Dedekind ζ 函数在右半平面上可写成级数

$$\zeta_K(s)=\sum_{I\ne 0} N(I)^{-s},\qquad \mathrm{Re}(s)>1.$$

[ERH 定理 1.1 与推论 1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L85-L122)讨论这个函数亚纯延拓后的零点。作者声称，对每个数域，开带 $0<\mathrm{Re}(s)<1$ 内的零点都在 $\mathrm{Re}(s)=1/2$ 上。取 $K=\mathbb{Q}$ 就是经典 RH。

- 有限阶 Hecke 特征的 $L$ 函数在开带内全纯。借助类域论，相应的阿贝尔扩域的 Dedekind ζ 分解为这些因子的乘积。任一因子在带内的零点都会保留到乘积中。这涵盖本原 Dirichlet 特征的 GRH。
- 对有限 Galois 群的有限维复表示，[Brauer 诱导](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11452-L11474)允许分解中出现负指数。因而 Artin $L$ 函数在开带内的**零点与极点**都只能落在临界线上，线上是否有极点仍未排除。

**12 月 16 日跟进，怎样排除线上极点？** 乘积中，一个因子的极点可能被另一个因子的零点抵消。[Baiying Liu 的外部预印本 v1，定理 1.1 与表 1](https://hexagonmath.org/pdf/2612.02665v1#page=3)声称，对任意数域有限 Galois 扩张 $E/F$ 和 $\mathrm{Gal}(E/F)$ 的每个非平凡不可约复表示 $\rho$，Artin 函数 $L(s,\rho,E/F)$ 都能延拓为整函数。关键是逐个分离因子，证明各自的消失阶都非负。文中两条路线均从 Family 385 的[带滤过的局部展开体积比较，定理 8.4](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L12103-L12122)推导 Frobenius 相关和的区间界，再分别用高斯检验或拉普拉斯变换提取消失阶，均不预设 ERH。[作者说明](https://hexagonmath.org/2612.02665v1)称 Lean 形式化仍在进行。本站未独立核实这项证明，前述 ERH 审计也未覆盖它。

**短区间里的素数。** [附录 A，推论 A.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11479-L11521)给出定量应用。固定有限 Galois 扩张 $L/F$ 和一个共轭类 $C$，设 $D_L$ 是绝对判别式，$n_L$ 是 $L$ 对有理数域的次数。若 $x\ge 2$、$0<h\le x$，且对某个绝对常数 $c>0$ 满足

$$h\ge c\sqrt{x}\,(\log(2D_L)+n_L\log(x/h))$$

那么 $F$ 中存在一个素理想，其范数是落在 $(x,x+h)$ 内且与 $D_L$ 互素的有理素数，Frobenius 属于 $C$。取 $L=F=\mathbb{Q}$，就得到对充分大 $x$，长度为足够大常数倍 $\sqrt{x}\log x$ 的区间包含素数。

## 用四阶行列式看重数

Stepanov–Bombieri 方法在有限域曲线上寻找非零有理函数。如果它在 $N$ 个有理点各有至少 $r$ 阶零点，极点总次数至多 $D$，零极点次数相等便给出 $rN\le D$。换成一个非零整数 $n$，若每个 $p\le M$ 的素数都满足 $p^r\mid n$，对应的式子是 $r\sum_{p\le M}\log p\le \log|n|$。

[ERH §2.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L546-L585)用一个 Vandermonde 行列式同时收集所有素数。取 $M+1$ 个不同的整数 $y_i\in[0,H]$，列为 $1,Y,\ldots,Y^M$ 在这些点的取值。固定素数 $p$，把第 $j=kp+s$ 次幂列换成 $Y^s(Y^p-Y)^k$，其中 $0\le s<p$。新多项式首一且次数不变，所以整批换列是对角为一的三角变换。费马小定理又保证这一列各项都被 $p^k$ 整除。于是

$$\sum_{p\le M}\sum_{j=1}^{M}\lfloor j/p\rfloor\log p\le \log|\det(y_i^j)|\le \frac{M(M+1)}{2}\log H.$$

**手算。** 取 $y_i=0,1,2,3$。行列式是所有正差的乘积 $1!\,2!\,3!=12$。

| 素数 | 替换后的四列 | 至少提取的因子 |
|---|---|---|
| $2$ | $1,Y,Y^2-Y,Y(Y^2-Y)$ | $2^2$ |
| $3$ | $1,Y,Y^2,Y^3-Y$ | $3$ |

两次换列可以不同，因为行列式始终是同一个整数。这里左端正好是 $\log 12$。对一般 $M$，除以总次数后，每个固定 $p$ 的权重趋于 $(\log p)/p$。把整个行列式取 $m$ 次幂也会让总次数乘 $m$，归一化后毫无改善。

## 张量多记录了什么

考虑两行分别为 $(1,1)$ 和 $(1,1+p)$ 的矩阵 $U$。单看每一项，模 $p$ 全是单位。把第一行从第二行减去，再把第一列从第二列减去，得到 $\mathrm{diag}(1,p)$。在相距一个单位的两个位置上，几何值是 $\log 2$，局部值却只有 $\log(1+1/p)$。这个差额记录了两行模 $p$ 重合。[Smith 比较的小例](#/algorithm/adelic-smith-comparison)可用来继续试算。

对非零整系数放置张量 $U$，[ERH §2.5](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L959-L1049)在归一化 $\lambda=1$ 下写出

$$0\le \sum_p(H(U)-B_p(U))\le \log\|U\|_2.$$

这里 $H$ 是固定的几何泛函，$B_p$ 是与它相容的局部泛函在 $U$ 上的上确界，右端用系数的欧氏范数。每个素数可各自选整可逆变换，全局却只需对同一个张量估计一次。标量情形就退回整数分解公式。

### 一个辅助素数如何保留一个数字

区分两类素数。变动的 $p$ 用来计数，固定的辅助素数 $q$ 用来编码。取 $m=q^u$，则 $b^m\equiv b\pmod{q}$。[ERH §1.2 的拆分](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L420-L518)把一个高位 $v$ 写入

$$y=q^m v=w+(qb)^m,\qquad w=q^m(v-b^m).$$

若 $q=m=3$，令 $v=b$ 依次取 $0,1,2$。三组 $w$ 分别是 $0,0,-162$，模 $81$ 全为零。但 $y$ 的精确值仍有 $0,27,54$ 三种，Vandermonde 行 $(1,y,y^2)$ 的秩由只读模 $27$ 时的 $1$ 增至 $3$。

这解释了怎样引入一个幂而保留独立性。还差关键一步，$p$ 未必整除 $qb$。论文将幂展成多项，按张量指标在平面的方向筛选，在每一个允许方向检验重数，同时控制筛选后还能辨认多少个数字。

## 偏离临界线的零点怎样导出矛盾

**第一步，得到持续偏大的素数和。** 先写 $K=\mathbb{Q}$ 的版本。若 RH 失效，函数方程给出实部大于 $1/2$ 的带内零点。[§2.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L652-L727)用显式公式将零点的贡献转成素数幂计数的波动，在对数尺度上作高斯平滑，选取波动为正的区间。设 $X$ 很大，选取适当的 $0<\delta<10^{-3}$，$\xi=\delta/1000$，选取 $q$ 的幂 $m=q^u$，使它与 $X^{1/2-\delta}$ 同量级。文中构造对数长度至多 $\log q$ 的区间并集 $E$，使同一个 $E$ 在一系列伸缩参数 $s$ 上都满足

$$S(X,s;E)=\sum_{sp/X\in E}\frac{p-1}{p^2}\log p\ge \log q+m^{-1+\xi}.$$

要求同一个集合很关键。若只检验一个 $s$，直接挑出离散的采样点就能用零长度收集素数。[一般数域的引理 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1704)先转到次数为 $d$ 的 Galois 扩域，选完全分裂且上方有主素理想的 $q$。只计未分歧且 Frobenius 属指定共轭类 $C$ 的素数，各带额外权重 $1/|C|$，主项相应为 $(\log q)/d$。

**第二步，放大偏差。** 以上有理数情形中，权重 $(p-1)/p^2$ 来自局部 Frobenius 修正级数的系数赋值界。一个满足条件的局部标记，给每次幂贡献这份权重乘 $\log p$ 的节省。通过重数检验才能计满 $m$ 份。为精确输出预留 $A=\lfloor\sqrt{\log m}\rfloor$ 位后，输出绝对值小于 $q^{m+A}$。比较可得

$$m S(X,s;E)-(m+A)\log q\ge m^\xi-A\log q\to+\infty.$$

[§2.6 的单项模型](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1090-L1226)解释这个差额如何起作用。平移多项式 $(Y+z)^{\ell}$ 中的 $z^k$ 带有二项式系数。若每次幂还差 $R=m^\xi/2$，则 $k>0$ 时，弥补差额要求 $kR\le k\log(e\ell/k)$，即 $k/\ell\le e^{1-R}$。能用于读取输出的次数占比趋于零。全文用带权次数分组后取上确界的「压力」来处理多项与多方向，先在特征零插值恢复精确标签，再对系数模 $q$ 约化，以免把 $0$ 和 $q$ 当作同一标签。

**为什么会出现二分之一？** [§5 末尾](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L3036-L3049)解释了构造的另一项限制。频率约 $1/m$ 的信号在角度估计中已花费约 $m$，处理 $m$ 个数字就达到 $m^2$ 量级。把 $m$ 选在 $X$ 的平方根略下方，既能放大偏差，又使带小量损失的 $m^{2+50\xi}$ 仍比 $X$ 低一个幂次，因为 $(2+50\xi)(1/2-\delta)<1$。可对读 [Waterloo 的 Michael Rubinstein 约请 AI 编写的导读](https://math.uwaterloo.ca/~mrubinst/openai_erh/)（12 月 14 日第 1.1 版，仍在修订）。

**第三步，对同一增量给出互斥的界。** 从初始张量 $T$ 另加辅助余数和 $n$ 个精确输出的副本，得到 $T^+$。$J$ 是对应于 $H$ 的剩余域几何泛函。[§5.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2680-L2739)给每个余数副本预留独立共享一个 $q$ 值标签的代价，即新增凸包半周长乘 $\log q$。将这些代价的和记为 $B_{\mathrm{low}}$，每个输出的额外增量为

$$e(T)=\frac{J(T^+)-H(T)-B_{\mathrm{low}}}{n}.$$

| [ERH 定理 5.5、5.6](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3049) | 假设与量词 | 结论 |
|---|---|---|
| 算术上界 | 有上述持续偏差时，对满足大小、位置与重数检验的**每个**可容许族 | $e(T)\le o(1)$ |
| 几何下界 | 只用区间的覆盖与间隔性质，固定足够大的 $q$，能用额外独立数字构造**一个**可容许族 | $e(T)\ge c_0 A-o(A)$，其中 $c_0>0$ 固定 |

固定同一对 $H,J$，把上界用到第二行构造的族，便与 $A\to\infty$ 冲突。整个推理的难点在于同一个构造同时通过所有方向的重数检验，并在扣掉余数成本后保留增长量。[论文末节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11427-L11450)将两部分合并。前面的四阶行列式和一位数拆分仅展示各自的机制。

## Vojta 不等式如何给出 abc

换一个问题。若点在同一素数处与边界相交十次，能否只计一次，仍然控制点的高度？[Vojta 定理 A](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L297)给出如下主张。设 $X$ 是数域 $K$ 上光滑、固有、整的代数簇，$D$ 是在几何上具有正规交叉的约化除子，可为空，$A$ 是大线丛。固定模型、高度表示、包含所有无穷位的有限位集 $S$、整数 $r\ge1$ 与正有理数 $\eta$。可算出包含 $D$ 的真闭集 $Z$ 与正整数 $C$，对 $Z$ 外满足 $F=K(x)$、$[F:K]\le r$ 的点有

$$h_{K_X+D}(x)\le d(F)+N_S^{(1)}(D,x)+\eta h_A(x)+C.$$

- 左边是对数典范高度。$d(F)=\log|\mathrm{Disc}(F)|/[F:\mathbb{Q}]$ 记录分歧，系数为一。
- $N_S^{(1)}$ 对模型排除的位以外，逐个收集约化后落在边界上的有限位 $w$。每处仅计 $\log|\kappa(w)|/[F:\mathbb{Q}]$，即使同时碰到多个分支。
- 正维时可以指定任意整数作为 $C$，代价是容许改变 $Z$。论文用证明搜索求可行的例外集与常数，未给出运行时间界。

**三标点手算。** 取 $X=\mathbb{P}^1$，$D=[0]+[1]+[\infty]$，使用标准模型，不排除有限素数。$K_X+D$ 的次数为 $-2+3=1$。对互素正整数 $a+b=c$，点 $x=a/c$ 的高度是 $\log c$，约化到 $0,1,\infty$ 分别对应素数整除 $a,b,c$。例如 $1+8=9$，点 $1/9$ 模 $2$ 落在 $1$，模 $3$ 落在无穷远。尽管 $8=2^3$、$9=3^2$，截断计数只有 $\log 2+\log 3=\log 6$。

在有理数域上 $d(\mathbb{Q})=0$。把射影直线上的有限例外吸收到常数中，取 $\eta=\epsilon/(1+\epsilon)$，移项得

$$\frac{\log c}{1+\epsilon}\le \log \mathrm{rad}(abc)+C',\qquad c\le e^{(1+\epsilon)C'}\mathrm{rad}(abc)^{1+\epsilon}.$$

这里 $\mathrm{rad}$ 只乘不同的素因子。[三标点推论及证明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L298-L354)还解释了扩域后截断计数可能下降的部分如何由判别式项补足。

### 例外区间有几个，最后一个在哪里

[abc 定理 D](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L252-L274)的直接路线限制有多少个区间 $[2^{2^j},2^{2^{j+1}})$ 含有 $c\ge \mathrm{rad}(abc)^{1+\epsilon}$ 的三元组。即使只有一个这样的区间，它的下标也可能很大。

两篇论文有交叉引用，需看清方向。直接证明把三种整除信息写成三个整矩阵，在不同的位可以选用不同的矩阵。单对每个矩阵用乘积公式，无法约束逐位取出的最小值。[共同的 Witt 展开](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L409-L482)要求在多个标签处，三个矩阵经同一多项式矩阵作用后，低加权次数的系数相同，且在目标处给出单位阵。这样阿代尔比较才能把分散的局部条件联系起来。Vojta 稿用已独立建立的算术引理，并以[同余构造的辅助点](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L544-L620)替代多组违例。其[附录 A 定理 A.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L7887-L7916)再回到单个三元组，给出 [abc 定理 A](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L116-L154) 的显式界。对任意实数 $\epsilon>0$，令 $N=1+\lceil 1/\epsilon\rceil$，$\mathrm{tow}_0(t)=t$ 且 $\mathrm{tow}_{j+1}(t)=2^{\mathrm{tow}_j(t)}$，则

$$c\le \max\{\mathrm{tow}_6(10^{15}N),\mathrm{rad}(abc)^{1+\epsilon}\}.$$

**为何这还不足以直接求最小乘数？** 界外比值 $c/\mathrm{rad}(abc)^{1+\epsilon}$ 至多为 $1$，但 $(1,1,2)$ 只保证最大值至少是 $2^{-\epsilon}$。在 $\epsilon/2$ 的阈值之外再要求 $c>2^{2+\epsilon}$，比值才至多为 $c^{-\epsilon/(2+\epsilon)}<2^{-\epsilon}$。于是只需在有限范围内搜索。对 $\epsilon=u/v$，可精确比较有理数 $c^v/\mathrm{rad}(abc)^{u+v}$。[论文的算法](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L5036-L5074)由此给出可计算性，六层指数塔仍让穷举远超实际算力。

### 强 Bombieri–Lang 中的另一种例外集

[Vojta 定理 B、C](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L370-L460)对几何整的射影对数一般型对 $(X,D)$ 给出几何例外集。它由 $D$ 和相对该边界不属对数一般型的所有正维几何子簇组成。论文称其为真闭集。记补集为 $U$。当 $D$ 为空、基域为特征零有限生成域时，对每个有限生成扩域 $K'$，$U(K')$ 有限。一般边界情形则限制给定有限生成环模型上泛点落在 $U$ 中的整截面。定理 A 能计算某个例外集，这里没有给出计算上述几何例外集或列全其外有理点的算法。

## Zilber–Pink 的维数约束

这一支使用[有限精度的周期比较](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/build/main.tex#L432-L508)。在复混合 Shimura 簇 $S$ 中，记 $S_Z$ 为包含不可约子簇 $Z$ 的最小特殊子簇，称 $\delta(Z)=\dim S_Z-\dim Z$ 为缺陷。在局部闭的 $Y$ 内，若不可约相对闭子簇 $Z$ 的每一个严格不可约相对闭扩张都有更大缺陷，就称 $Z$ 最优。

例如在模曲线的三次积 $Y(1)^3$ 中，一条 Hodge 一般的不可约曲线有缺陷 $3-1=2$。若其上一点对应三个彼此同源且无复乘的椭圆曲线，模方程把它限制在特殊曲线上，它本身又非特殊点，缺陷为 $1$。所以这个点最优。

为什么比较周期有效？在论文的归约中，有限精度下满足的低复杂度方程给出一个可能比最优子簇 $Z$ 大的候选 $W$。比较周期图上切向量与 Hodge 旗的运动，令 $a(W)=\dim S_W$，得

$$a(W)+\dim Z\le \dim W+a(Z),\qquad \delta(W)\le \delta(Z).$$

若 $W$ 严格扩大了 $Z$，这就违背最优性。迫使 $W=Z$ 后，方程对次数和高度的限制才真正落到 $Z$ 上。[定理 1.1、1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/build/main.tex#L185-L268)给出的两种有效性有不同输入。

- 固定复混合 Shimura 簇及其射影空间中的局部闭嵌入。对次数至多 $d$ 的不可约局部闭复子簇，全部最优子簇的**次数之和**受递归函数 $F_S(d)$ 控制。此处允许超越系数。
- 在固定同余水平的连通情形，典范模型上的嵌入定义在有理数的代数闭包上，且给定所需周期数据。若输入由数域上的多项式等式经有限布尔运算描述且局部闭，即使可约，也可列出全部最优子簇、缺陷及特殊闭包。算法不负责从任意方程识别 Shimura 结构。

## 核验入口

以上原文行号固定到 2026-12-16 核对的版本。另查 [Family 384 的 Lean 命题](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/384.md#L7-L17)与 [Family 383 的 Lean 命题](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md#L9-L31)，可逐项核对结论的量词。外部重放范围与本站本地状态见[核验记录](#/read/verification-audit)。
