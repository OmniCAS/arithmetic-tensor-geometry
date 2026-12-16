# 从谱高度到 Beal 与强幂数间隔

$8=2^3$ 和 $9=3^2$ 都是强幂数，每个素因子至少出现两次。再添一个相邻整数，为什么就难了？四篇预印本把整除重数换成局部逼近，再用全局高度限制这些逼近能同时有多好。追踪一个分歧素数和两次临界估计，就能看出这套方法哪里最敏感。

> 本章核对的是 OpenAI 2026 年 12 月 14 日版 [Family 385](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/CONTENTS.md#family-385)，核对日为 2026 年 12 月 16 日。下文定理按预印本主张陈述，均用自然对数。文末列出本站实算范围及 Lean 覆盖。

## 四篇论文共用哪一步

设 $A=B+C$，三项是两两互素的非零整数。把它写成射影直线上的点 $x=-B/C$。素数整除 $B$、$C$、$A$，分别意味着 $x$ 靠近 $0$、$∞$、$1$。例如 $x-1=-A/C$，若 $p$ 在 $A$ 里恰好出现 $m$ 次，就有 $-\ln |x-1|_p=m\ln p$。问题变成能否把各处的逼近深度加起来，反过来限制整数的大小。

| 原文定位 | 传给下一步的量 |
|---|---|
| [同时阿代尔比较，定理 1.3，第 3 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/paper.pdf) | 每个素数只选一套概率律，同一次抽样可评价所有张量和所有正尺度。 |
| [强幂数论文，定理 6.6，第 45 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/paper.pdf) | 把比较推广到频率区间。有限处平均节省量之和受无穷处调整成本控制。 |
| [绝对谱高度，定理 2.1、3.3，第 9、18 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/paper.pdf) | 将逼近目标、代数点和接触重数放进比较式，消去随点的次数增长的误差项。 |
| [Beal 论文，定理 1.1–1.3，第 1–3 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf) | 借两张覆叠把高度界变成整数大小界，再分类处理幂方程。 |

看[同时比较的公式](#/read/adelic-comparison)时，可留意求期望的顺序。若两个测量分别取最优值，最优的局部泛函可能不同，差值就未必代表同一输入多读了一层的成本。共同抽样让我们可以先作差，再取平均。强幂数论文还在这个共同基础上走了另一条路，用自己的定理 3.5 处理等差数列。Beal 的证明用到了该文的窗口乘积公式，无需枚举强幂数对。

## 为什么要读第二层

固定有限 Galois 扩张 $E/\mathbb{Q}$，取 $x \in E \setminus \mathbb{Q}$。在 $v \mid p$ 处令 $\nu_v=-\ln |\cdot|_v$，$\nu_v(p)=\ln p$，权重 $n_v=[E_v:\mathbb{Q}_p]/[E:\mathbb{Q}]$。取 $t=x$ 或 $1/x$，使 $\nu_v(t)\ge 0$。普通深度 $c_v=\nu_v(t)$ 只记录零或极点有多深。

在 Fontaine 环 $A_{\mathrm{inf}}$ 中选兼容的 $p$ 次根，得到乘法提升 $⟨t⟩$。代入映射 $\theta$ 把它送回 $t$，核由 $\xi=p-⟨p⟩$ 生成。在 $A_{\mathrm{inf}}[1/p]/(\xi^2)$ 内，还能取满足 $t$ 在 $\mathbb{Q}_p$ 上的极小多项式并代入为 $t$ 的代数提升 $\tilde{t}$。两者差的首项给出第二层。截断后的 $d_v$ 与根系的选择无关。

$$\partial t=\theta((\tilde{t}-⟨t⟩)/\xi), \qquad d_v=\min(c_v,\nu_v(\partial t)).$$

若 $v$ 非分歧且 $t=p^m u$，$u$ 为单位，$m>0$，展开到一阶给出 $\partial t=mp^{m-1}u+p^m\partial u$。因为 $\nu_v(\partial u)\ge 0$，当 $p\nmid m$ 时第一项决定 $d_v=(m-1)\ln p$，当 $p\mid m$ 时两项都至少达到 $m\ln p$，截断后 $d_v=c_v$。单位本身的 $d_v$ 为零。

把频率记为 $u$，权重记为 $w\ge 0$。在坐标目标、两层、单个频率的情形，局部净收益为 $I_2(uw)=\min(uw,d,2c-uw)$。若 $d>0$，从频率 $1$ 到 $T$ 都能达到最高值 $d$，恰需 $d\le w$ 且 $Tw\le2c-d$。若区间太宽，两端必有损失。对 $du/u^2$ 加权取平均再优化 $w$，得到下式，其中 $y_{+}=\max(y,0)$。

$$b_T(c,d)=d-\frac{(\sqrt{T d_{+}}-\sqrt{2c-d})_{+}^2}{T-1},\qquad T>1.$$

例如 $p=5$、$m=3$ 时，$(c,d)=(3,2)\ln 5$。取 $T=2$ 刚好有 $Td=2c-d$，所以 $b_2=2\ln 5$。改为 $T=3$，最优 $w=\sqrt{d(2c-d)/3}$，损失为 $(\sqrt{6}-2)^2\ln 5/2$。可在[实验台](#/lab?preset=spectral-height)换重数，或对照[原文第 19–21 页的优化](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L1708-L1826)。

## 一个不能删掉负项的算例

原文[定理 1.1，第 1–2 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L275-L339)把这些局部量同绝对高度比较。令 $e=[E:\mathbb{Q}]$，对所有复嵌入 $\tau$ 取平均，有限处另计分母。

$$h_2(x)=\frac{1}{2e}\sum_{\tau}\ln (1+|\tau x|^2)+\sum_v n_v\max(0,-\nu_v(x)).$$

对每个非有理代数数，论文给出 $\sum_v n_v b_2(c_v,d_v)<2h_2(x)-0.8588$。若 $x$ 全实，即每个共轭都为实数，还给出

$$\sum_v n_v b_3(c_v,d_v)<2h_2(x)-1.3753.$$

用黄金比 $x=(1+\sqrt{5})/2$ 检验第二式。它是单位，范数为 $-1$。两个共轭的 $1+|\tau x|^2$ 之积等于 $5$，所以 $2h_2(x)=(\ln 5)/2$，右端约为 $-0.571$。若只读普通整除，所有 $c_v$ 都是零，左端会变成零，立刻出错。

1. $\mathbb{Q}(\sqrt{5})$ 的判别式为 $5$，只有 $5$ 分歧。其余有限处的单位给 $d_v=0$。
2. 在 $5$ 处记 $s=\sqrt{5}$，取 $⟨5⟩=⟨s⟩^2$。由 $(\tilde{s}-⟨s⟩)(\tilde{s}+⟨s⟩)=\xi$ 得 $\partial s=1/(2s)$。
3. $2⟨x⟩-1-⟨s⟩$ 代入为零，因而等于 $\xi a$，其中 $a\in A_{\mathrm{inf}}$。由 $2\tilde{x}-1=\tilde{s}$，有 $2\partial x=\partial s-\theta(a)$。后一项整，抵消不了前一项的负赋值。
4. 唯一的 $v\mid 5$ 有 $n_v=1$，$d_v=-(\ln 5)/2$。于是左端 $b_3(0,d_v)=d_v$ 约为 $-0.805$，确实小于 $-0.571$。

这是按定义推演的全局例子。[非分歧局部模型](#/algorithm/spectral-height-beal)只能计算上节那类输入。

## 绝对高度怎样摆脱次数误差

坐标目标的定理 1.1 便于验算。Beal 论文使用的定理 3.3 允许按位换目标、按频率换点与测试阶数。先看[定理 2.1 的平衡条件及公式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L675-L853)。

在正频率轴有限个有界且远离零的区间内，分段指定代数点 $P(u)$ 和正整数测试阶数 $a(u)$，区间外阶数为零。每个有限处有一个有理目标 $\alpha_v$，取自整可逆基的第一行。权重 $w_v\ge 0$ 只有有限项非零。将 $a(u)du/u^2$ 等分给点的共轭，再把 $n_vw_v$ 加到目标上。若任何一条线所占均不超过总质量的一半，论文声称

$$\sum_v n_v(G_v-w_v h(\alpha_v))\le∫ a(u)h(P(u))\frac{du}{u^2}+\frac{C_P(a)+D_P(a)}{2}.$$

- $h$ 可在无穷处统一使用任意行列式为一的实线性变换后再取欧氏范数。$G_v$ 在前面读数的核上逐层求最小非零输出赋值，积分后扣除一半标量输入的重叠量。因为 $u,pu,p^2u,\dots$ 由 Frobenius 相联，逐频率独立求和会忽略这种共享。
- $C_P,D_P$ 是无穷处的显式二次型。令 $s=1/u$，不同区间间的相互作用含 $1/|s-s'|$，与反射区间的相互作用含 $1/(s+s')$。相同的点、被每个复共轭交换的点对分别使对应项取负号。
- 当所有 $P(u)$ 都非有理，[定理 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L1580-L1594)允许放弃质量限制，代价是把 $h(\alpha_v)$ 换成 $\max(h(\alpha_v),-\frac{1}{2}∫ a(u)du/u)$。

消去次数误差的一个关键计算见[第 4 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Absolute-spectral-height-inequalities-on-the-projective-line-December-14-2026/build/main.tex#L446-L522)。在偶数次对称幂中，给第 $i$ 个单项式阶数 $q_i=nt+a(i-n/2)$。正交化后，目标行对数长度的系数是 $2i-n$。把系数加权求和，公共项 $nt$ 恰好消失。

$$\sum_{i=0}^n q_i(2i-n)=a\frac{n(n+1)(n+2)}{6}.$$

局部收益也带同一个三次因子。固定辅助数据后，总阶数只有二次量级，所以每单位阶数的对数损耗除以三次因子就趋于零。公共项在二次型中仍可能产生三次量级的代价，原文另用取整函数的进位构造来控制它。这一步也是单靠上面恒等式无法完成的部分。

## 两张覆叠怎样压出 57 比特

[Beal 定理 1.1](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/build/main.tex#L115-L166)称，正整数满足 $x^i+y^j=z^k$ 且整数指数均至少为 $3$，则三个底数有共同素因子。假设有反例，任何整除两个底数的素数也整除第三个，故三项两两互素。每个素因子在所在项中至少出现三次，称为 3-full。

写本原和 $T_1+T_2+T_3=0$，$M=\max_i |T_i|$，$H=\ln M$。用 $P(T)$ 表示在 $T$ 中恰出现三次的所有 $p\ge5$ 之积，空积取 $1$。定理 1.2 对任意两项给出

$$M<2^{65}P(T_iT_j)^{37500/5027}\quad(i\ne j),\qquad M<2^{42}P(T_1T_2T_3)^{17550000/4362877}.$$

若所选两项除素数 $3$ 外每个素因子的阶数都至少为四，论文进一步给出 $M<2^{57}$。这个加强用到 $2$ 处的精细计算。把 $P(T_iT_j)=1$ 代入第一式只能得到 $2^{65}$。

把所选两项连同适当符号记作 $B,C$，余项写作 $A=B+C$。两张覆叠把整除转成靠近 $U^6=1$ 的六个顶点，再通过换坐标得到有理目标。[第 3 节](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/build/main.tex#L711-L758)给出纤维的具体方程。

| 覆叠 | 位于 $-B/C$ 上方的点 | 测量对象 | 平均高度主项 |
|---|---|---|---|
| $D$，6 次 | $r^2=-B/C$，$U^3=(1+r)/(1-r)$ | $B,C$ 分别对应 $U^3=1,-1$ | $H/6$ |
| $X$，12 次 | $t^4=-B/C$，$U^3=i(1+t)/(1-t)$，$i^2=-1$ | 测量 $A$。当 $p>3$ 整除 $A$ 时，一半纤维点约化到六个顶点 | $H/12$ |

为什么要两张？令 $a=|A|/M$。把局部下界用 $\sum_p v_p(T)\ln p=\ln |T|$ 合并，再与高度上界相减。[第 34 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/build/main.tex#L2918-L2943)的最后两步可以直接验算。

- 若 $a\le1/2$，$B,C$ 的绝对值都至少是 $M/2$。给最大项系数 $0.12199$，另一项 $0.05112$，两者之和 $0.17311$ 略大于 $1/6$。移项得 $H<(0.313-0.0948+0.05112\ln 2)/(0.17311-1/6)<39.364$。
- 若 $a\ge1/2$，在 $X$ 上只测量 $A$。三阶时仍有 $0.10009>1/12$，故 $H<(0.368+0.224+0.10009\ln 2)/(0.10009-1/12)<39.470$。

两式都小于 $57\ln 2$，约为 $39.509$。第二式的余量不足 $0.04$。这也解释了为何一个额外的次数误差会破坏这个具体界。

## 从有限界到幂方程

**至多一个指数为三。** 另两项自动 4-full。令 $S$ 是小于 $2^{57}$ 的正整数四次及更高次幂组成的集合，含 $1$。给 $S$ 加入同一范围的正立方得到 $T$。对每对 $u\le v$ 属于 $S$，查 $u+v$ 和 $v-u$ 是否在 $T$ 中，就同时覆盖了最大项在所选两项内外的两种情形。每次命中再测 $\gcd(u,v)=1$。

**至少两个指数为三。** 允许立方底数带符号，写成 $x^3+y^3=z^k$。在爱森斯坦整数环内取三次本原单位根 $\zeta$，令 $S=x+y$，$\beta=\zeta x+\zeta^2 y$。此时 $S+\beta+\bar{\beta}=0$ 且 $S\beta\bar{\beta}=z^k$。若 $3\mid S$ 就把三项同除以 $\zeta-\zeta^2$。当 $k\ge4$ 时，[引理 2.2，第 5 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/build/main.tex#L416-L473)得到本原 4-full 和，配合定理 1.3 得

$$7^k\le\frac{x^2-xy+y^2}{3^j}<\exp(75.08),\qquad j=1\ \text{if}\ 3\mid S,\quad j=0\ \text{otherwise}.$$

左端来自分母约去后任一素因子 $\ell$。模 $\ell$ 的 $-x/y$ 具有阶三，故 $\ell\ge7$，且重数至少为 $k$。于是 $k\le38$。论文第 2 节再用降幂、已有的小指数结果及同余排除剩余情形，$k=3$ 用经典递降。

[同文第 40 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/build/main.tex#L3424-L3474)还给出两项分类。正整数 $x,y>1$，$n>2$，$q\ge2$ 时，$(x^n-1)/(x-1)=y^q$ 仅有 $(x,y,n,q)=(3,11,5,2),(7,20,4,2),(18,7,3,3)$。若 $x,y$ 为非零有理数，$i,j\ge2$ 且不同时为二，则带符号的 $\pm x^i\pm y^j=1$ 仅有两项 $9,-8$，指数依次为 $2,3$，允许互换。

## 强幂数的间隔与逐项排除

强幂数指每个素因子至少出现两次的正整数，包括 $1$。[Erdős–Mollin–Walsh 论文定理 1.1、1.2](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/build/main.tex#L231-L276)称，若整数 $n>d>0$ 且 $n-d,n,n+d$ 都是强幂数，则有两个不同的限制。

$$d\ge3,\qquad d>\frac{n^{1-3/\sqrt{10}}}{52}.$$

第二式独立于有限搜索，随 $n$ 增大而加强。要排除所有步长 $1,2$，还得处理较小的 $n$。把中项唯一写成 $n=r^2s^3$，其中 $s$ 无平方因子。每个奇重数素因子先取走三次，余下都是平方。因 $s^6\le ns^3$，[定理 15.4，第 160 页](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/build/main.tex#L13042-L13058)对 $ns^3$ 的上界同时控制了可选的 $s$。

| 步长 | 奇偶条件 | 论文给出的必要条件 | 实际搜索上限 | 不同的强幂数对 $n,n+d$ |
|---|---|---|---|---|
| $1$ | $4\mid n$ | $ns^3<2^{112.15}$ | $2^{114}$ | $46$ |
| $2$ | $n$ 为奇数 | $ns^3<2^{127.35}$ | $3\cdot2^{126}$ | $15$ |

即便 $s=1$，逐个扫描平方数也太慢。论文把 $d(n+d)$ 写成 $d+rs\sqrt{-ds}$ 的范数，再利用 $n+d=u^2v^3$ 中 $\min(u,v)\le(n+d)^{1/5}$，先在理想格中枚举较小的归一化范数。拿到候选后，每一行只需指出一个在 $n-d$ 中恰出现一次的素数即可排除。例如 $8,9$ 左边是 $7$，而步长二的 $25,27$ 左边是 $23$。

## 三篇后续研究把条件改在了哪里

**12 月 15 日 · 允许幂之间有任意间隔。** [Kika Zen-U Hotta，修订稿定理 1.3、1.4](https://hexagonmath.org/pdf/2612.02415v1#page=2)沿用谱高度结果和六个有理目标。令 $a,b,p,q$ 为不小于二的整数，$X=\max(a^p,b^q)$，$K=|a^p-b^q|>0$。即使底数不互素，作者也声称

$$X<\min(2^{160}K^{44.63},2^{152}K^{45.07}).$$

固定差值就能把无穷多指数缩成有限范围，因每个指数都至多是 $\log_2 X$。该稿还声称强 Fermat–Catalan 问题恰有表 1 所列十组本原值三元组，条件是整数指数 $r,s,t\ge2$、$1/r+1/s+1/t<1$。后一论证另用到 Dedekind zeta 结果和数域枚举等输入。两项均为后续预印本主张。

**12 月 16 日 · 让 $2$ 和 $3$ 的重数完全自由。** [Santiago Pineda Montoya，定理 1.1–1.2](https://hexagonmath.org/pdf/2612.02697v1#page=2)明确以假设 2.1 的十二次覆叠高度比较和局部估计为前提。设 $a+b=c$ 为正整数本原和，$a\le b$，且 $abc$ 中每个 $p\ge5$ 的正重数至少为四。该稿给出的条件式分类只剩 $1+1=2$、$1+2=3$、$1+3=4$ 和 $1+8=9$。允许小素数例外有直接用途，等差三项 $u,v,w$ 满足 $u+w=2v$，系数 $2$ 会改变重数。仅凭 Beal 猜想的结论无法获得这里需要的局部估计。

**12 月 16 日 · 阶乘离完全幂有多远。** [Hotta 的 Brocard–Ramanujan 预印本](https://hexagonmath.org/2612.02559v1)署期 15 日，16 日收录。对 $n!+1=m^2$，若 $n\ge4$，令 $u=(m-1)/2$，则 $u(u+1)=n!/4$。作者交换相邻两数的顺序，两次应用 [Beal 的 Lean 证明中的循环高度不等式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean#L36-L39)再平均，使估计只需乘积中各素数的重数。[定理 1.1–1.2 及第 6 节](https://hexagonmath.org/pdf/2612.02559v1#page=9)声称正整数解仅有 $(4,5),(5,11),(7,71)$，并且整数 $n\ge8$、$m,k\ge2$ 时 $|n!-m^k|>n$。本站用整数平方根复算了 $1\le n<8000$ 的第一条，恰得三组解。排除更大 $n$ 仍依赖论文的高度论证，阶乘结论本身未在该稿中形式化。

## 哪些步骤已经复算

除上面的阶乘检查外，本站于 2026 年 12 月 16 日对 Family 385 原稿及补充材料（版本 `d8a83e95`）做了两项有限核对。

- **Beal。** 用 Clang 21 和 C++17 重跑[第 2 节的枚举程序](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/verification/direct/direct.cpp#L9-L42)。两个集合分别有 23,299 和 546,773 个值。遍历 271,433,350 对，和命中 167 次，差命中 258 次，互素命中均为 0。同一恒等式可重复命中。这个检查只覆盖至多一个指数为三且已落入大小界的情况。
- **强幂数。** 用独立 Python 计算逐行核对[步长一的表](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/verify/pairs.tsv)、[素数证书](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/verify/primes.json)和[步长二的表及证书](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/step2/pairs.json)。61 对的幂分解、范围、奇偶性及左邻项的一次素因子均吻合。小素数用试除，大素数按 $p-1$ 的分解递归检查乘法阶。此检查未重跑[两次完整格搜索](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/verification/computations/README.md)，不能独立保证候选表无遗漏。

[Family 385 的 Lean 说明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md)列出 Beal 和由等指数情形推出的费马大定理。其 Beal 证明走另一条路线，另三篇论文的主要定理均未被这份形式化覆盖。本站也没有据此认证谱高度不等式。外部检查另见[审计台账](#/read/verification-audit)。
