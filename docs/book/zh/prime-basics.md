# 从 ζ 的对数导数到素数超额

黎曼猜想为什么能控制数素数的误差？反过来，假如一个零点偏离临界线，怎样把它变成张量比较所需要的、在一批区间上同时为正的素数超额？

## 对数导数为什么数素数幂

设 $s=\sigma+it$。在 $\sigma>1$ 内对 Euler 乘积取对数，素数 $p$ 对 $\log\zeta(s)$ 的贡献为 $\sum_{k\ge 1}p^{-ks}/k$。求导产生的 $k$ 正好约掉分母。由局部一致绝对收敛，

$$F(s)=-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge 1}(\log p)p^{-ks}=\sum_{n\ge 1}\Lambda(n)n^{-s}.$$

这里 $\Lambda(p^k)=\log p$，其余处为零。这是 von Mangoldt 函数。记 $\psi(x)=\sum_{n\le x}\Lambda(n)$，$\theta(x)=\sum_{p\le x}\log p$，$\pi(x)$ 为不超过 $x$ 的素数个数。以下用自然对数。

**换权重的代价有多大？** 在 $x=10$ 时，$\psi(10)-\theta(10)=2\log 2+\log 3$，来自 $4,8,9$。一般地，用 Chebyshev 估计 $\theta(y)\ll y$ 得

$$\psi(x)-\theta(x)=\theta(\sqrt{x})+\sum_{3\le k\le \log x/\log 2}\theta(x^{1/k})=\theta(\sqrt{x})+O(x^{1/3}\log x).$$

由素数定理，首项渐近于 $\sqrt{x}$。若只想证明带对数损失的平方根误差，可以把素数幂吸收进误差项。若要判断同尺度偏差的正负，就要单独处理素数平方。

## Perron 反演与截断的代价

取 $c>1$。沿竖线积分，展开 $F$ 后每一项都出现核 $K_T(y)$，其中 $y=x/n$。

$$K_T(y)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}\frac{y^s}{s}\,ds,\qquad \sum_{n\ge 1}\Lambda(n)K_T(x/n)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}F(s)\frac{x^s}{s}\,ds.$$

当 $T\to\infty$，$y>1$ 时向左闭合围道，跨过 $0$ 得 $1$。$0<y<1$ 时向右闭合得 $0$。若 $y=1$，直接积分得 $\mathrm{arctan}(T/c)/\pi\to 1/2$。因此 [Perron 反演](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#tpf2)在跳点给左右极限的平均值 $\psi_0(x)$。

> 自测：对 $x=9$，上式积分的对称极限与 $\psi(9)$ 相差多少？改成 $x=10$ 呢？

> 解答：只有 $n=x$ 可能被赋予半权。$9=3^2$，故 $\psi_0(9)=\psi(9)-(\log 3)/2$。因为 $\Lambda(10)=0$，第二次没有差额。

**在有限高度移动围道。** $\zeta$ 在 $1$ 有一阶极点，所以 $F$ 的留数是 $+1$。在 $r$ 重零点 $\rho$ 附近，写 $\zeta(s)=(s-\rho)^r g(s)$，其中 $g(\rho)\ne 0$，立刻得到 $F$ 的留数为 $-r$。于是被积函数分别贡献 $x$ 和 $-rx^\rho/\rho$。

还需估计截断误差、两条水平边和新的竖边。[陶哲轩讲义定理 21](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#vnmef)给出可直接使用的版本。取其中的参数为 $1/4$，令 $Z(T)$ 收集 $\beta\ge 1/4$、$|\gamma|\le T$ 的非平凡零点 $\rho=\beta+i\gamma$，按重数计。对任意 $x,T\ge 2$，

$$\psi(x)=x-\sum_{\rho\in Z(T)}\frac{x^\rho}{\rho}+O(x^{1/4}\log^2 T+\frac{x}{T}\log^2 x).$$

这里左端按整权计入端点，跳点的半权差额已在误差内。固定 $x$ 时第一项误差界随 $T$ 增长，不能据此令 $T$ 趋于无穷得到逐点恒等式。

## 平方根误差为何等价于 RH

一对共轭单零点在截断和中对 $\psi(x)-x$ 的贡献为

$$-2x^\beta\,\mathrm{Re}\left(\frac{e^{i\gamma\log x}}{\rho}\right).$$

除去 $x^\beta$ 后，它在 $\log x$ 上的周期是 $2\pi/|\gamma|$，振幅是 $2/|\rho|$。即使 $\beta>1/2$，它也会变号，还可能和其他零点抵消。要证明等价性，可以避开逐点的下界问题。

**从零点到误差。** 假定 RH，取 $T=x$，每项的分子模长都是 $\sqrt{x}$。用经典零点计数界 $N(T)\ll T\log T$，其中 $N(T)$ 按重数计高度绝对值不超过 $T$ 的非平凡零点。在 $2^j<|\gamma|\le 2^{j+1}$ 内，至多有 $O(2^j(j+1))$ 项，每项的 $1/|\rho|$ 至多 $2^{-j}$。连同有界高度的有限项，求和得 $O(\log^2 x)$。截断式遂给出

$$\psi(x)=x+O(\sqrt{x}\log^2 x).$$

**从误差到零点。** 对 Dirichlet 级数作分部求和，在 $\sigma>1$ 有

$$F(s)-\frac{s}{s-1}=s∫_1^\infty(\psi(t)-t)t^{-s-1}\,dt.$$

上述误差界使右端在 $\sigma>1/2$ 的每个紧集上一致绝对收敛，从而全纯。若此处存在零点，左端就有无法消去的极点。再用函数方程给出的对称性排除左半带的零点。这就证明了[经典等价条件](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#equi)，所用的解析输入包括 ζ 的亚纯延拓、函数方程和零点计数界。

**换回普通素数计数。** 由第一节，同样的误差界适用于 $\theta$。对每个素数的权重乘以 $1/\log p$，分部求和得

$$\pi(x)=\frac{\theta(x)}{\log x}+∫_2^x\frac{\theta(t)}{t\log^2 t}\,dt.$$

代入主项 $t$ 得 $\mathrm{Li}(x)=∫_2^x dt/\log t$ 加一个常数。端点误差为 $O(\sqrt{x}\log x)$，积分误差仅为 $O(\sqrt{x})$。反向对 $\pi$ 以 $\log t$ 为权做同一运算，又得到 $\theta$ 的误差界。因此 $\pi(x)=\mathrm{Li}(x)+O(\sqrt{x}\log x)$ 也等价于 RH。[DLMF §27.12](https://dlmf.nist.gov/27.12#E7)还给出带显式常数的版本。

> 自测：沿用同一个截断式，若取 $T=x^{1/3}$，假设 RH 后能直接得到上述平方根界吗？

> 解答：零点和仍然符合要求，但截断误差中有 $x^{2/3}\log^2 x$。这项估计太大。换成 $T=\sqrt{x}$ 已足以把它降到所需的量级。

## 数域中一个素数贡献多少

设 $K$ 为数域，非零整理想 $I$ 的范数是 $N(I)=|\mathcal{O}_K/I|$。Dedekind 函数 $\zeta_K(s)=\sum_{I\ne 0}N(I)^{-s}$ 的 Euler 乘积按素理想 $P$ 分解。因此

$$-\frac{\zeta_K'(s)}{\zeta_K(s)}=\sum_P\sum_{k\ge 1}(\log N(P))N(P)^{-ks},\qquad \sigma>1.$$

设 $K/\mathbb{Q}$ 为 $d$ 次 Galois 扩张，群为 $G$。未分歧素数 $p$ 上的 $P$ 决定一个 [Frobenius 元素](https://math.mit.edu/classes/18.785/2021fa/LectureNotes21.pdf#page=1)，它在剩余域上作用为 $z\mapsto z^p$。换 $P$ 只改变共轭代表。设这个元素的阶为 $f$，也就是剩余次数。则有 $d/f$ 个这样的 $P$，各自范数为 $p^f$。合并后该素数贡献

$$d\log p\sum_{k\ge 1}p^{-fks}.$$

**算例。** 在 $\mathbb{Q}(i)$ 中，$-1$ 模 $5$ 是平方，模 $3$ 不是。于是 $5$ 分裂，$3$ 惰性。它们在级数中最先出现的项分别是 $2(\log 5)5^{-s}$ 和 $2(\log 3)9^{-s}$。按理想范数截到 $8$ 时，只能看到前者。

**从阶到共轭类。** 阶相同的元素可能不共轭。要区分它们，可以对表示的特征标 $\chi$ 使用 Artin 函数。对未分歧 $p$，其负对数导数中 $p^{-ks}$ 的系数为 $\chi(\mathrm{Frob}_p^k)\log p$。正则表示中不可约表示的重数为其维数，故由 [Artin 形式理论](https://jmilne.org/math/CourseNotes/CFT.pdf#page=271) 得

$$\zeta_K(s)=\prod_{\chi\in\mathrm{Irr}(G)}L(s,\chi)^{\chi(1)}.$$

ERH 要求每个数域的 Dedekind ζ 在 $0<\sigma<1$ 的零点都满足 $\sigma=1/2$。要把它用于单个因子，需再用类域论和 Brauer 诱导。前者将有限阶的一维情形化为带内全纯的 Hecke 因子，后者允许一般 Artin 函数写成这些因子的商。于是 ERH 能把带内零点和极点都限制在临界线上。要排除线上极点还需要额外论证，见[原稿推论 1.2 的证明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L11452-L11474)。

> 自测：在 $\mathbb{Q}(i)$ 中取恒等类 $C$。对 $p=3$ 与 $p=5$，分别计算 $F_C(\mathrm{Frob}_p)$ 和 $F_C(\mathrm{Frob}_p^2)$。若最后只计素数，能直接用对数导数的系数吗？

> 解答：$3$ 的 Frobenius 阶为 $2$，两项是 $0,1$。$5$ 的 Frobenius 为恒等元，两项是 $1,1$。可见 $3$ 虽不分裂，$3^2$ 仍进入加权级数。须另估高次幂的贡献才能得到只含素数的和。

## 从偏线零点到有限尺度的正超额

以下解读 2026 年 12 月 11 日版 ERH 预印本的反证路线。原文与教材核对于 2026-12-16。这里说明作者如何从经典公式走向张量比较，文稿的新论断未在本站独立重证。

**先在对数轴上平滑。** 取光滑紧支撑函数 $W$，记 $M_W(z)=∫_{\mathbb{R}} W(v)e^{zv}\,dv$。以 $X$ 为中心尺度，在 $\mathrm{Re}(z)=1$ 上反演 $F(1+z)M_W(z)X^z$。移线至 $-3/2$，由 $M_W$ 沿竖线快速衰减，在有理数域上得到

$$\sum_{n\ge 1}\frac{\Lambda(n)}{n}W(\log(n/X))=M_W(0)-\sum_\rho M_W(\rho-1)X^{\rho-1}+O_W(X^{-1}).$$

这里按重数求和且绝对收敛。权重 $1/n$ 使主项变为固定的对数面积，临界线零点的幂次也从 $X^{1/2}$ 变成 $X^{-1/2}$。在数域情形，给定共轭类 $C$，令 $F_C$ 在 $C$ 上为 $1/|C|$，其余处为零。群平均为 $1/d$。在[文稿的显式公式](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1790-L1872)中，未分歧素数幂的系数乘以 $F_C(\mathrm{Frob}_p^k)$，分歧处保留局部修正，主项变为 $M_W(0)/d$。零点项的负号换成相应对数导数的留数 $r_C(\rho)$，它已包含重数，每个不同零点只取一次。

**怎样取得正号？** 对实零点，恒等类的留数是负的，而 $\sum_C|C|r_C(\rho)=0$，因为把各类合并后回到在开带内没有实零点的有理数域 ζ。因此必有另一个类给出正号。对非实零点还要控制相位。文稿[把区间指示函数与方差为 $c\log X$ 的高斯核卷积](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1874-L1928)，在 $\rho-1$ 处给变换的模长乘上

$$X^{c((1-\beta)^2-\gamma^2)/2}.$$

即使不存在最靠右的零点，$-\gamma^2$ 也使得只有有限个零点能争夺最大的指数。各指数关于 $c$ 是仿射函数，选取足够小的 $c>0$ 并避开至多可数个交点，就能把主导项隔离到一个实零点或一对共轭零点。对后一种情形，把中心尺度改为 $X/a$ 后，作者[只保留相位满足 $\mathrm{cos}(\theta_X-\gamma\log a)\ge 1/2$ 的整段区间](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1929-L1998)，其中 $\theta_X$ 与伸缩参数 $a$ 无关。这给出一批正的偏差。

**去掉素数幂的代价。** 选取偏线零点 $\beta_{*}+i\gamma_{*}$，使 $\beta_{*}>1/2+10\delta$。文稿给平滑超额留下 $X^{-1/2+7\delta}$。由于权重随 $X$ 改变，须重新估计移线误差。截掉高斯尾部后，若 $p^k$ 落在 $[Y,eY]$ 且 $k\ge 2$，至多有 $O(\sqrt{Y}\log Y)$ 项，每项权重至多为 $O((\log Y)/Y)$。从下文参数给出的最小尺度 $Y=Xm^{-2\xi}$ 起按几何级数求和，损失为 $O(X^{-1/2}m^\xi\log^2 X)$，比所留余量小。把平滑权换成区间仍需要另外的论证。

**张量比较实际需要什么？** 按[定义 3.2 和引理 3.3](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L1619-L1704)，若 ERH 失效，作者得到某个 Galois 数域和 $0<\delta<10^{-3}$，记 $\xi=\delta/1000$。可固定任意大的合适素数 $q$，它完全分裂并有主素理想在其上。令 $m=q^u$ 与 $X^{1/2-\delta}$ 同阶。对所有充分大的 $X$，有一组区间 $E$ 和一批伸缩参数 $a$。令 $P(a)$ 为满足 $ap/X\in E$ 的未分歧素数集。对规定范围内的每个 $a$，同一个 $E$ 都要满足

$$\sum_{p\in P(a)}F_C(\mathrm{Frob}_p)\frac{p-1}{p^2}\log p\ge\frac{\log q}{d}+m^{-1+\xi}.$$

这里 $E$ 从乘以 $q$ 的基本域中削去少量边界而来，削去前的对数长度为 $\log q$。主项对应这整个长度。权重 $1/p-1/p^2$ 与局部张量估计匹配。一次偶然的素数偏多无法满足这组同时成立的不等式。

乘以重数 $m$ 后，主项与编码 $m$ 位的主要高度代价抵消，余量至少为 $m^\xi$，足以超过 $\sqrt{\log m}$ 量级的额外位数代价。[文稿的两条比较界](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex#L2969-L3049)对同一对泛函给出冲突的预测。若有上述超额，所有合格张量族的每路净增益 $e(T)$ 都满足 $e(T)\le o(1)$。几何构造则声称存在一族，其净增益至少为某个正常数乘 $\sqrt{\log m}$ 再减去低阶项。接读[从素数重数到零点](#/read/zeta-and-heights)，可从四阶行列式看局部整除怎样参与这场比较。
