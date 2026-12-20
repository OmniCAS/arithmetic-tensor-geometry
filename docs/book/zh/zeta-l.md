# ζ 函数与 L 函数

本章定义 Riemann ζ 函数与 Dedekind ζ 函数，从对数导数出发定义 von Mangoldt 函数与 Chebyshev 函数，写出 Perron 反演与截断显式公式，证明 Riemann 猜想等价于素数计数的平方根误差（定理 4.4）；最后定义 Hecke 特征与 Artin 表示的 L 函数，陈述 Artin 全纯性猜想，并证明 Dedekind ζ 的零点控制 Artin L 函数的零点与极点（命题 5.8 与命题 5.10）。凡未在此证明的都是已知定理，注明出处。本章依赖[第 4 章](#/read/valuations)的数域的位、理想范数与 idèle 类群（定义 3.1、3.6）。全章对数为自然对数，记作 $\log$；复变量写作 $s=\sigma+it$。

## Riemann ζ 与 Dedekind ζ

本节定义两类 ζ 函数，陈述它们的 Euler 乘积、解析延拓与函数方程。

**定义 1.1（Riemann ζ 函数，Riemann zeta function）。** 在 $\sigma>1$ 内令 $\zeta(s)=\sum_{n\ge1}n^{-s}$。由唯一分解与绝对收敛，

$$\zeta(s)=\prod_p(1-p^{-s})^{-1},\qquad \sigma>1.$$

右边称为 Euler 乘积（Euler product）。

**定理 1.2（Riemann）。** $\zeta$ 亚纯延拓到全平面，唯一的极点是 $s=1$ 处留数为 1 的单极点。令 $\Gamma_{\mathbb{R}}(s)=\pi^{-s/2}\Gamma(s/2)$，完备 ζ 函数 $\xi(s)=\Gamma_{\mathbb{R}}(s)\zeta(s)$ 满足 $\xi(s)=\xi(1-s)$。$\zeta$ 在 $s=-2,-4,\ldots$ 有单零点，称为平凡零点（trivial zero）；其余零点都在临界带（critical strip）$0<\sigma<1$ 内，称为非平凡零点（nontrivial zero），并关于 $\sigma=1/2$ 和实轴对称。

这是经典结论（Riemann 1859；直线 $\sigma=1$ 上无零点由 Hadamard 与 de la Vallée Poussin 1896 年证明），本章不证。

**定义 1.3（理想范数与 Dedekind ζ 函数，ideal norm and Dedekind zeta function）。** 设 $K$ 为数域，$\mathcal{O}_K$ 为整数环，非零整理想 $I$ 的范数为 $N(I)=|\mathcal{O}_K/I|$。在 $\sigma>1$ 内令 $\zeta_K(s)=\sum_{I\ne 0}N(I)^{-s}$。由理想的唯一分解，$\zeta_K(s)=\prod_P(1-N(P)^{-s})^{-1}$，$P$ 取遍非零素理想。$\zeta_{\mathbb{Q}}=\zeta$。

**定理 1.4（Hecke）。** 设 $K$ 有 $r_1$ 个实嵌入、$r_2$ 对复嵌入，判别式为 $d_K$。令 $\Gamma_{\mathbb{C}}(s)=2(2\pi)^{-s}\Gamma(s)$ 与

$$\Lambda_K(s)=|d_K|^{s/2}\Gamma_{\mathbb{R}}(s)^{r_1}\Gamma_{\mathbb{C}}(s)^{r_2}\zeta_K(s).$$

则 $\zeta_K$ 亚纯延拓到全平面，唯一的极点是 $s=1$ 处的单极点，并且 $\Lambda_K(s)=\Lambda_K(1-s)$。

这是经典结论（Hecke 1917），本章不证。$\zeta_K$ 在开带 $0<\sigma<1$ 内的零点称为它的非平凡零点。

**例 1.5。** 只保留 Euler 乘积中 $p=2,3$ 两个因子，在 $s=2$ 处得 $(1-\frac{1}{4})^{-1}(1-\frac{1}{9})^{-1}=\frac{4}{3}\cdot \frac{9}{8}=\frac{3}{2}$。展开两个几何级数，它等于 $\sum n^{-2}$，$n$ 取遍形如 $2^a3^b$ 的正整数。不超过 $10$ 的这种 $n$ 是 $1,2,3,4,6,8,9$；缺少的 $5,7,10$ 恰是含不小于 $5$ 的素因子的数。作为比较，$\sum_{n\le10}n^{-2}\approx1.5498$。

## 对数导数与 von Mangoldt 函数

本节证明 $-\zeta'/\zeta$ 的 Dirichlet 系数是 von Mangoldt 函数，估计素数幂与素数两种计数的差，并计算数域中一个未分歧素数在对数导数中的贡献。

**定义 2.1（von Mangoldt 函数与 Chebyshev 函数，von Mangoldt function and Chebyshev functions）。** 对素数 $p$ 和 $k\ge1$ 令 $\Lambda(p^k)=\log p$，其余正整数处 $\Lambda=0$。对实数 $x$ 令 $\psi(x)=\sum_{n\le x}\Lambda(n)$，$\theta(x)=\sum_{p\le x}\log p$，$\pi(x)$ 为不超过 $x$ 的素数个数。

**命题 2.2。** 在 $\sigma>1$ 内，

$$F(s)=-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\sum_{k\ge 1}(\log p)p^{-ks}=\sum_{n\ge 1}\Lambda(n)n^{-s}.$$

*证明。* 在 $\sigma>1$ 内 Euler 乘积绝对收敛，取对数得 $\log \zeta(s)=\sum_p\sum_{k\ge1}p^{-ks}/k$，此级数在 $\sigma>1$ 内局部一致绝对收敛，可以逐项求导。对 $s$ 求导，第 $(p,k)$ 项给出 $-(\log p)p^{-ks}$，求导产生的 $k$ 约掉了分母。按 $n=p^k$ 重排即得最后一个等号。∎

**例 2.3。** $\psi(10)-\theta(10)=2\log 2+\log 3$，来自素数幂 $4,8,9$。

**定理 2.4（Chebyshev 估计）。** $\theta(y)\ll y$。

这是经典结论（Chebyshev 1852）。下面证明 $\theta(y)\le y\log 4$。

*证明。* 先对正整数 $n$ 证明 $\theta(n)\le n\log 4$。$\theta(1)=0$，$\theta(2)=\log 2$。设 $n\ge3$，结论对更小的正整数成立。若 $n$ 是偶数，它不是素数，$\theta(n)=\theta(n-1)\le(n-1)\log 4$。若 $n=2m+1$，$m\ge1$，令 $C=\frac{(2m+1)!}{m!(m+1)!}$。满足 $m+2\le p\le2m+1$ 的素数 $p$ 整除 $(2m+1)!$，不整除 $m!(m+1)!$，所以它们的乘积整除 $C$。$C$ 在 $\sum_{k=0}^{2m+1}\frac{(2m+1)!}{k!(2m+1-k)!}=2^{2m+1}$ 中出现两次（$k=m$ 与 $k=m+1$），故 $C\le4^m$。于是 $\theta(2m+1)-\theta(m+1)\le m\log 4$；由归纳假设 $\theta(m+1)\le(m+1)\log 4$，相加得 $\theta(2m+1)\le(2m+1)\log 4$。对实数 $y\ge1$，$\theta(y)=\theta(\lfloor y\rfloor)\le y\log 4$；$y<2$ 时 $\theta(y)=0$。∎

**命题 2.5。** 对 $x\ge2$，

$$\psi(x)-\theta(x)=\theta(\sqrt{x})+\sum_{3\le k\le \log x/\log 2}\theta(x^{1/k})=\theta(\sqrt{x})+O(x^{1/3}\log x).$$

*证明。* 按指数 $k$ 分组，$\psi(x)=\sum_{k\ge1}\theta(x^{1/k})$。当 $k>\log x/\log 2$ 时 $x^{1/k}<2$，相应项为零，得第一个等号。由定理 2.4，每个 $k\ge3$ 的项为 $O(x^{1/3})$，项数为 $O(\log x)$，得第二个等号。∎

**注 2.6。** 由素数定理（prime number theorem，Hadamard 与 de la Vallée Poussin 1896），$\psi(x)\sim x$，$\theta(\sqrt{x})$ 渐近于 $\sqrt{x}$。若只证带对数损失的平方根误差，可以把素数幂吸收进误差项；若要判断同尺度偏差的正负，就要单独处理素数平方。

**命题 2.7。** 在 $\sigma>1$ 内，

$$-\frac{\zeta_K'(s)}{\zeta_K(s)}=\sum_P\sum_{k\ge 1}(\log N(P))N(P)^{-ks}.$$

*证明。* 对定义 1.3 中的 Euler 乘积取对数并逐项求导，与命题 2.2 的证明相同。∎

**定义 2.8（Frobenius 元素，Frobenius element）。** 设 $K/\mathbb{Q}$ 为 $d$ 次 Galois 扩张，群为 $G$。对未分歧素数 $p$ 和其上的素理想 $P$，[Frobenius 元素](https://math.mit.edu/classes/18.785/2021fa/LectureNotes21.pdf#page=1) $\mathrm{Frob}_P\in G$ 是唯一固定 $P$ 且在剩余域上作用为 $z\mapsto z^p$ 的元素。换 $P$ 只把它换成共轭元，其共轭类记作 $\mathrm{Frob}_p$。

**命题 2.9。** 在定义 2.8 的设定下，设 $\mathrm{Frob}_P$ 的阶为 $f$。则 $f$ 等于剩余次数，$p$ 上恰有 $d/f$ 个素理想，各自范数为 $p^f$。合并后 $p$ 在命题 2.7 中的贡献为

$$d\log p\sum_{k\ge 1}p^{-fks}.$$

*证明。* $\mathrm{Frob}_P$ 生成 $P$ 的分解群，分解群同构于剩余域扩张的 Galois 群，后者是 $f$ 次循环群，故阶等于剩余次数 $f$。$p$ 未分歧，由 $efg=d$ 及 $e=1$，素理想个数为 $g=d/f$，每个范数为 $p^f$。代入命题 2.7，每个 $P$ 贡献 $f\log p\sum_k p^{-fks}$，乘以 $d/f$ 即得。∎

**例 2.10。** 在 $\mathbb{Q}(i)$ 中，$-1$ 模 $5$ 是平方，模 $3$ 不是。于是 $5$ 分裂，$3$ 惰性。它们在级数中最先出现的项分别是 $2(\log 5)5^{-s}$ 和 $2(\log 3)9^{-s}$。按理想范数截到 $8$ 时，只能看到前者。

**定义 2.11（共轭类的权重，weight of a conjugacy class）。** 对 $G$ 的共轭类 $C$，令 $F_C$ 在 $C$ 上取值 $1/|C|$，在 $G$ 的其余元素上取零。它在 $G$ 上的平均值为 $1/d$。

**定理 2.12（Chebotarev 密度定理，Chebotarev density theorem）。** 在定义 2.8 的设定下，对每个共轭类 $C$，满足 $\mathrm{Frob}_p=C$ 的素数在全体素数中的密度为 $|C|/d$。

这是经典结论（Chebotarev 1926），本章不证。

## 显式公式与零点计数

本节用 Perron 公式把 $\psi$ 写成竖线积分，计算被积函数的留数，陈述截断显式公式与零点计数，并给出平滑形式的显式公式。

**定义 3.1（Perron 核，Perron kernel）。** 取 $c>1$，$T>0$。对 $y>0$ 定义 $K_T(y)$ 如下式左边；展开 $F$ 后，其中第 $n$ 项出现 $K_T(x/n)$，故有右边的恒等式。

$$K_T(y)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}\frac{y^s}{s}\,ds,\qquad \sum_{n\ge 1}\Lambda(n)K_T(x/n)=\frac{1}{2\pi i}∫_{c-iT}^{c+iT}F(s)\frac{x^s}{s}\,ds.$$

**引理 3.2。** 当 $T\to \infty$ 时，$K_T(y)$ 在 $y>1$ 时趋于 $1$，在 $0<y<1$ 时趋于 $0$，在 $y=1$ 时趋于 $1/2$。

*证明。* 设 $y>1$，$U>0$，取以 $c-iT$、$c+iT$、$-U+iT$、$-U-iT$ 为顶点的逆时针长方形围道。$y^s/s$ 在其中唯一的极点是 $s=0$，留数为 $1$。左边竖线上 $|y^s|=y^{-U}$，$|s|\ge U$，长为 $2T$，积分绝对值不超过 $2Ty^{-U}/U$，$U\to \infty$ 时趋于零。两条水平边上 $|s|\ge T$，积分绝对值各不超过 $\frac{1}{T}∫_{-\infty}^{c}y^\sigma\,d\sigma=\frac{y^c}{T\log y}$。所以

$$|K_T(y)-1|\le \frac{y^c}{\pi T|\log y|}.$$

设 $0<y<1$，改取以 $c\pm iT$、$U\pm iT$ 为顶点的长方形，其中没有极点。右边竖线上的积分不超过 $2Ty^{U}/U$，$U\to \infty$ 时趋于零；水平边各不超过 $\frac{1}{T}∫_{c}^{\infty}y^\sigma\,d\sigma=\frac{y^c}{T|\log y|}$。所以同一个上界对 $|K_T(y)|$ 成立。两种情形的上界都随 $T\to \infty$ 趋于零。若 $y=1$，令 $s=c+it$，则 $K_T(1)=\frac{1}{2\pi}∫_{-T}^{T}\frac{dt}{c+it}$；被积函数的虚部是奇函数，实部为 $c/(c^2+t^2)$，所以 $K_T(1)=\mathrm{arctan}(T/c)/\pi \to 1/2$。∎

**推论 3.3。** 记 $\psi_0(x)$ 为 $\psi$ 在 $x$ 处左右极限的平均值。则当 $T\to \infty$ 时，定义 3.1 右边的积分趋于 $\psi_0(x)$。

*证明。* 记 $\delta(y)$ 在 $y>1$ 时为 $1$，在 $0<y<1$ 时为 $0$，在 $y=1$ 时为 $1/2$，则 $\psi_0(x)=\sum_n\Lambda(n)\delta(x/n)$。在线段 $\mathrm{Re}\,s=c$ 上，$F(s)$ 的级数被收敛级数 $\sum_n\Lambda(n)n^{-c}$ 控制，可以逐项积分，所以定义 3.1 右边的积分等于 $\sum_n\Lambda(n)K_T(x/n)$。若 $x$ 是整数，$n=x$ 一项与极限之差为 $\Lambda(x)|K_T(1)-\frac{1}{2}|$，由引理 3.2 趋于零。令 $\eta$ 为 $|\log(x/n)|$ 在 $n\ne x$ 上的最小值；除有限个 $n$ 外 $|\log(x/n)|\ge \log 2$，所以 $\eta>0$。由引理 3.2 证明中的不等式，其余各项之差的和不超过 $\frac{x^c}{\pi T\eta}\sum_n\Lambda(n)n^{-c}$，随 $T\to \infty$ 趋于零。另见 [Perron 反演](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#tpf2)。∎

**引理 3.4（留数）。** $F$ 在 $s=1$ 处的留数为 $+1$。若 $\rho$ 是 $\zeta$ 的 $r$ 重零点，则 $F$ 在 $\rho$ 处的留数为 $-r$。因此 $F(s)x^s/s$ 在 $1$ 与 $\rho$ 处的留数分别为 $x$ 与 $-rx^\rho/\rho$。

*证明。* $\zeta$ 在 $1$ 有一阶极点，写 $\zeta(s)=(s-1)^{-1}g(s)$，$g(1)\ne0$，则 $\zeta'/\zeta=-1/(s-1)+g'/g$，故 $F$ 的留数为 $+1$。在 $\rho$ 附近写 $\zeta(s)=(s-\rho)^r g(s)$，$g(\rho)\ne 0$，则 $\zeta'/\zeta=r/(s-\rho)+g'/g$，故 $F$ 的留数为 $-r$。乘以在这两点全纯的 $x^s/s$ 即得后一句。∎

**定理 3.5（截断显式公式，truncated explicit formula）。** 令 $Z(T)$ 为满足 $\beta \ge 1/4$、$|\gamma|\le T$ 的非平凡零点 $\rho=\beta+i\gamma$ 的集合，按重数计。对任意 $x,T\ge 2$，

$$\psi(x)=x-\sum_{\rho \in Z(T)}\frac{x^\rho}{\rho}+O(x^{1/4}\log^2 T+\frac{x}{T}\log^2 x).$$

这是 [陶哲轩讲义定理 21](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#vnmef) 取参数为 $1/4$ 的情形，属于已知结论。它的证明在引理 3.4 之外还要估计截断误差、两条水平边和新的竖边。

**注 3.6。** 定理 3.5 的左端按整权计入端点，跳点的半权差额已含在误差内。固定 $x$ 时第一项误差界随 $T$ 增长，所以不能据此令 $T$ 趋于无穷得到逐点恒等式。

**定理 3.7（零点计数，zero counting）。** 记 $N(T)$ 为高度绝对值不超过 $T$ 的非平凡零点个数，按重数计。则 $N(T)\ll T\log T$。

这是经典结论，本章不证；更精确的 Riemann–von Mangoldt 公式给出 $N(T)/2=\frac{T}{2\pi}\log \frac{T}{2\pi}-\frac{T}{2\pi}+O(\log T)$，其中 $N(T)/2$ 是满足 $0<\gamma \le T$ 的零点个数。

**定义 3.8（对数轴上的平滑，smoothing on the logarithmic axis）。** 取光滑紧支撑函数 $W:\mathbb{R}\to \mathbb{R}$，令 $M_W(z)=∫_{\mathbb{R}} W(v)e^{zv}\,dv$。它是整函数，并沿竖线快速衰减。

**命题 3.9（平滑显式公式，smoothed explicit formula）。** 设 $X$ 为中心尺度。在有理数域上，

$$\sum_{n\ge 1}\frac{\Lambda(n)}{n}W(\log(n/X))=M_W(0)-\sum_\rho M_W(\rho-1)X^{\rho-1}+O_W(X^{-1}).$$

零点和按重数计，且绝对收敛。

*证明思路。* 在 $\mathrm{Re}(z)=1$ 上反演 $F(1+z)M_W(z)X^z$ 得到左端。把积分线移到 $\mathrm{Re}(z)=-3/2$，由 $M_W$ 沿竖线快速衰减，水平边的贡献趋于零。$z=0$ 处的留数给出 $M_W(0)$，$z=\rho-1$ 处由引理 3.4 给出零点项，新竖线上的积分为 $O_W(X^{-1})$。∎

**注 3.10。** 权重 $1/n$ 使主项成为固定的对数面积，临界线零点的幂次也从 $X^{1/2}$ 变成 $X^{-1/2}$。

**例 3.11。** 取 $c=2$，$T=2$，则 $K_T(1)=\mathrm{arctan}(1)/\pi=1/4$，离极限 $1/2$ 还很远；$T=200$ 时 $K_T(1)=\mathrm{arctan}(100)/\pi \approx0.4968$。对 $y=e$，$c=2$，$T=100$，引理 3.2 证明中的不等式给出 $|K_T(e)-1|\le e^2/(100\pi)\approx0.0235$。

## Riemann 猜想及其误差形式

本节陈述 Riemann 猜想与扩展 Riemann 猜想，证明 Riemann 猜想等价于 $\psi(x)=x+O(\sqrt{x}\log^2 x)$，再把这一等价换成关于 $\pi(x)$ 的陈述，最后证明 Dirichlet 积分的 Landau 引理。

**猜想 4.1（Riemann 猜想，Riemann hypothesis，RH）。** $\zeta$ 的非平凡零点都满足 $\sigma=1/2$。

**猜想 4.2（扩展 Riemann 猜想，extended Riemann hypothesis，ERH）。** 对每个数域 $K$，$\zeta_K$ 在 $0<\sigma<1$ 内的零点都满足 $\sigma=1/2$。

**引理 4.3。** 一对共轭单零点 $\rho,\bar{\rho}$ 在定理 3.5 的截断和中对 $\psi(x)-x$ 的贡献为

$$-2x^\beta\,\mathrm{Re}\left(\frac{e^{i\gamma \log x}}{\rho}\right).$$

*证明。* $x^{\bar{\rho}}/\bar{\rho}$ 是 $x^\rho/\rho$ 的复共轭，两者之和为 $2\mathrm{Re}(x^\rho/\rho)$，而 $x^\rho=x^\beta e^{i\gamma \log x}$。∎

除去 $x^\beta$ 后，这一贡献在 $\log x$ 上的周期是 $2\pi/|\gamma|$，振幅是 $2/|\rho|$。即使 $\beta>1/2$，它也会变号，还可能和其他零点抵消。下面的等价性证明不需要逐点下界。

**定理 4.4（RH 的平方根误差刻画）。** RH 成立当且仅当

$$\psi(x)=x+O(\sqrt{x}\log^2 x).$$

这是[经典等价条件](https://terrytao.wordpress.com/2014/12/09/254a-notes-2-complex-analytic-multiplicative-number-theory/#equi)。下面的证明所用的解析输入是 ζ 的亚纯延拓、函数方程和定理 3.7。

*证明。* 设 RH 成立。在定理 3.5 中取 $T=x$，每项分子的模长都是 $\sqrt{x}$。由定理 3.7，在 $2^j<|\gamma|\le 2^{j+1}$ 内至多有 $O(2^j(j+1))$ 项，每项的 $1/|\rho|$ 至多为 $2^{-j}$。连同有界高度内的有限项，对 $j\le \log x/\log 2$ 求和得 $\sum_{\rho \in Z(x)}1/|\rho|=O(\log^2 x)$。截断误差为 $O(x^{1/4}\log^2 x+\log^2 x)$，于是得到所述估计。

反过来，设该估计成立。对 Dirichlet 级数作分部求和，在 $\sigma>1$ 有

$$F(s)-\frac{s}{s-1}=s∫_1^\infty(\psi(t)-t)t^{-s-1}\,dt.$$

由所设估计，右端积分在 $\sigma>1/2$ 的每个紧集上一致绝对收敛，从而在 $\sigma>1/2$ 内全纯，并给出左端的解析延拓。若 ζ 在 $\sigma>1/2$ 有零点，由引理 3.4 左端在该处有极点，矛盾。函数方程把零点关于 $\sigma=1/2$ 对称地反射，故左半带也没有零点。∎

**命题 4.5。** 对 $x\ge2$，

$$\pi(x)=\frac{\theta(x)}{\log x}+∫_2^x\frac{\theta(t)}{t\log^2 t}\,dt.$$

*证明。* 对素数 $p\le x$，$\frac{1}{\log p}=\frac{1}{\log x}+∫_p^x\frac{dt}{t\log^2 t}$。两边乘以 $\log p$ 并对 $p\le x$ 求和，左边为 $\pi(x)$，右边第一项为 $\theta(x)/\log x$，第二项交换有限和与积分后为 $∫_2^x(\sum_{p\le t}\log p)\frac{dt}{t\log^2 t}$，即所列积分。∎

**推论 4.6。** 记 $\mathrm{Li}(x)=∫_2^x dt/\log t$。则 RH 成立当且仅当 $\pi(x)=\mathrm{Li}(x)+O(\sqrt{x}\log x)$。

*证明。* 设 RH 成立。由定理 4.4 与命题 2.5，$\theta(x)=x+O(\sqrt{x}\log^2 x)$。代入命题 4.5，主项 $t$ 给出 $\mathrm{Li}(x)$ 加一个常数，端点误差为 $O(\sqrt{x}\log x)$，积分误差为 $O(∫_2^x t^{-1/2}\,dt)=O(\sqrt{x})$。反过来，对 $\pi$ 以 $\log t$ 为权做同样的分部求和，得到 $\theta$ 的误差界 $O(\sqrt{x}\log^2 x)$，再由命题 2.5 得到 $\psi$ 的误差界，由定理 4.4 得 RH。∎

带显式常数的版本见 [DLMF §27.12](https://dlmf.nist.gov/27.12#E7)。

**引理 4.7（Landau 引理，Landau's lemma）。** 设 $U\ge0$ 在 $[0,\infty)$ 上局部可积，积分 $B(z)=∫_0^\infty e^{-zT}U(T)\,dT$ 对某个实数 $z$ 收敛，$\sigma$ 是其收敛横坐标的下确界且 $\sigma>-\infty$。则 $B$ 不能全纯延拓到实点 $\sigma$ 的任何邻域。

*证明。* 设 $B$ 在 $|z-\sigma|<4\epsilon$ 内全纯。在 $\sigma+\epsilon$ 处积分号下求导合法，$B^{(k)}(\sigma+\epsilon)=∫_0^\infty(-T)^ke^{-(\sigma+\epsilon)T}U(T)\,dT$。Taylor 级数在 $\sigma-\epsilon$ 处收敛，各项非负，单调收敛定理给出

$$B(\sigma-\epsilon)=\sum_{k\ge0}\frac{(2\epsilon)^k}{k!}∫_0^\infty T^ke^{-(\sigma+\epsilon)T}U(T)\,dT=∫_0^\infty e^{-(\sigma-\epsilon)T}U(T)\,dT<\infty,$$

与 $\sigma$ 的定义矛盾。∎

**例 4.8。** 数值计算给出 $\zeta$ 的第一个非平凡零点 $\rho_1=\frac{1}{2}+i\gamma_1$，$\gamma_1\approx14.134725$（见 [LMFDB 的 ζ 零点表](https://www.lmfdb.org/zeros/zeta/)）。于是 $|\rho_1|\approx14.1436$，引理 4.3 中这对零点的振幅为 $2/|\rho_1|\approx0.1414$，在 $\log x$ 上的周期为 $2\pi/\gamma_1\approx0.4445$。例如 $x=10^6$ 时，这对零点对 $\psi(x)-x$ 的贡献绝对值不超过 $10^3\cdot0.1414\approx141$。

## Hecke 特征与 Artin 表示的 L 函数

本节固定数域 $F$，定义 Hecke L 函数与 Artin L 函数，陈述 Artin 形式理论、Brauer 定理与 Artin 全纯性猜想，并证明 Dedekind ζ 的零点控制 Artin L 函数的零点与极点。记 $N𝔭=|\mathcal O_F/𝔭|$，$C_F$ 为 idèle 类群（第 4 章定义 3.6）。阶 $\mathrm{ord}_{s_0}$ 在零点取正值，在极点取负值。本节中完备 L 函数记作 $\Lambda(s,\cdot)$，与 von Mangoldt 函数 $\Lambda(n)$ 由自变量区分。

**定义 5.1（Hecke 特征，Hecke character）。** $F$ 的 Hecke 特征是连续同态 $\omega:C_F\to \mathbb{C}^{\times}$。若 $|\omega|=1$，称 $\omega$ 为酉特征；若像是有限群，称 $\omega$ 为有限阶特征。范数特征记作 $N_F$，规定 $N_F(𝔭)=N𝔭$。对实数 $t$，$\omega N_F^{it}$ 仍是酉特征。

**定义 5.2（Hecke L 函数，Hecke L-function）。** 设 $\omega$ 是酉 Hecke 特征，$𝔣$ 是其导子（conductor）。对不整除 $𝔣$ 的素理想，$\omega(𝔭)$ 为 $\omega$ 在 $𝔭$ 处局部分量于一个素元上的取值。在 $\mathrm{Re}\,s>1$ 上令

$$L_F(s,\omega)=\prod_{𝔭\nmid𝔣}(1-\omega(𝔭)N𝔭^{-s})^{-1}.$$

$\omega=1$ 时得到 Dedekind ζ 函数 $\zeta_F$。由定义，$L_F(s,\omega N_F^{it})=L_F(s-it,\omega)$。给 L 函数乘上无穷位处由 $\Gamma$ 函数组成的局部因子和导子的幂，所得函数称为完备 L 函数（completed L-function），记作 $\Lambda$。

**定理 5.3（Hecke）。** 设 $\omega$ 是酉 Hecke 特征。$\Lambda(s,\omega)$ 亚纯延拓到全平面，满足 $\Lambda(s,\omega)=W(\omega)\Lambda(1-s,\bar{\omega})$，其中 $|W(\omega)|=1$。当 $\omega$ 不等于任何 $N_F^{it}$ 时 $L_F(s,\omega)$ 是整函数；$\omega=N_F^{it}$ 时它等于 $\zeta_F(s-it)$，只在 $1+it$ 有一个单极点。有限阶特征的 Γ 因子在开带 $0<\mathrm{Re}\,s<1$ 内既无零点也无极点。

这是经典结论（Hecke 1918–1920），本章不证。

**定义 5.4（Artin L 函数，Artin L-function）。** 设 $E/F$ 是有限 Galois 扩张，群为 $G$，$\rho:G\to \mathrm{GL}(V)$ 是有限维复表示，特征标为 $\chi$。对 $F$ 的素理想 $𝔭$，取其上方的素理想，记 $I_{𝔭}$ 为惯性群，$\phi_{𝔭}$ 为算术 Frobenius 的一个提升。在 $\mathrm{Re}\,s>1$ 上令

$$L(s,\rho)=\prod_{𝔭}\det(1-N𝔭^{-s}\rho(\phi_{𝔭})\mid V^{I_{𝔭}})^{-1}.$$

完备函数为 $\Lambda(s,\rho)=Q(\rho)^{s/2}\Gamma_\infty(s,\rho)L(s,\rho)$，其中 $Q(\rho)$ 由判别式与 Artin 导子决定，$\Gamma_\infty$ 是 Γ 因子之积。在 $F=\mathbb{Q}$ 时，$\Gamma_\infty(s,\rho)=\Gamma_{\mathbb{R}}(s)^{r_+}\Gamma_{\mathbb{R}}(s+1)^{r_-}$，$r_{\pm}$ 是复共轭的 $\pm1$ 特征值重数。

**引理 5.5（Artin 形式理论，Artin formalism）。** (a) $L(s,\rho_1\oplus \rho_2)=L(s,\rho_1)L(s,\rho_2)$。(b) 对子群 $H=\mathrm{Gal}(E/K)$ 和 $H$ 的表示 $\sigma$，$L(s,\mathrm{Ind}_H^G\sigma)=L_K(s,\sigma)$。(c) 一维表示经 Artin 互反律对应于有限阶 Hecke 特征，两边的 L 函数相同。(d) $\zeta_E(s)=\prod_{\psi \in \mathrm{Irr}(G)}L(s,\psi)^{\psi(1)}$。若 $G$ 是阿贝尔群，则 $\zeta_E(s)=\prod_{\eta}L_F(s,\eta)$，$\eta$ 取遍 $G$ 的特征。(e) 在 $F=\mathbb{Q}$ 时，$-L'/L(s,\chi)$ 在未分歧 $p$ 处 $p^{-ks}$ 的系数为 $\chi(\mathrm{Frob}_p^k)\log p$。

这些都是经典结论，见 [Artin 形式理论](https://jmilne.org/math/CourseNotes/CFT.pdf#page=271)。(d) 来自正则表示中每个不可约表示的重数等于其维数。阶相同的元素可能不共轭，特征标能区分不同的共轭类。

**定理 5.6（Brauer 诱导定理，Brauer induction theorem）。** 每个特征标 $\chi$ 可写成 $\sum_i n_i\mathrm{Ind}_{H_i}^G\lambda_i$，$n_i\in \mathbb{Z}$，$\lambda_i$ 为一维特征标。于是 $L(s,\rho)=\prod_i L_{K_i}(s,\lambda_i)^{n_i}$ 亚纯延拓到全平面，并满足 $\Lambda(s,\rho)=W(\rho)\Lambda(1-s,\rho^{∨})$，$|W(\rho)|=1$。

这是经典结论（Brauer 1947），本章不证。

**猜想 5.7（Artin 全纯性猜想，Artin holomorphy conjecture）。** 对每个非平凡不可约 $\rho$，$L(s,\rho)$ 是整函数。

$n_i$ 可以为负，所以定理 5.6 不能推出猜想 5.7。下面的不等式说明 Dedekind ζ 的零点信息能控制 Artin L 函数到什么程度。

**命题 5.8（Foote–Murty 型不等式）。** 设 $E/F$ 是有限 Galois 扩张，群为 $G$，$s_0$ 在开带 $0<\mathrm{Re}\,s<1$ 内。记 $n_\psi=\mathrm{ord}_{s_0}L(s,\psi)$，$m=\mathrm{ord}_{s_0}\zeta_E$。则

$$\sum_{\psi \in \mathrm{Irr}(G)}n_\psi^2\le m^2.$$

*证明。* 令 $Θ=\sum_\psi n_\psi \psi$。对循环子群 $U$，Frobenius 互反与引理 5.5 (b) 给出 $Θ|_U=\sum_{\lambda}\mathrm{ord}_{s_0}L(s,\lambda)\lambda$，$\lambda$ 取遍 $U$ 的特征，右边的 L 函数是 $E/E^U$ 的有限阶 Hecke L 函数。由定理 5.3，它们在开带内全纯，所以系数非负；由引理 5.5 (d)，系数之和为 $m$。于是 $Θ|_U$ 是一个次数为 $m$ 的真特征标，对 $g\in U$ 有 $|Θ(g)|\le m$。取 $U=⟨g⟩$ 后，对所有 $g$ 成立 $|Θ(g)|\le m$。由正交关系，$\sum_\psi n_\psi^2=|G|^{-1}\sum_g|Θ(g)|^2\le m^2$。∎

这一不等式的原型见 Foote 与 Murty 1989 年关于 Artin L 函数零点与极点的工作。

**推论 5.9。** 在命题 5.8 的记号下，若 $\zeta_E(s_0)\ne0$，则每个 $L(s,\psi)$ 在 $s_0$ 全纯且不为零。

*证明。* $m=0$ 时命题 5.8 给出每个 $n_\psi=0$。∎

**命题 5.10。** 若 ERH 成立，则有限阶 Hecke L 函数在开带内的零点，以及 Artin L 函数在开带内的零点与极点，都在 $\mathrm{Re}\,s=1/2$ 上。

*证明。* 对 Artin L 函数用推论 5.9 与猜想 4.2。有限阶 Hecke L 函数经引理 5.5 (c) 是一维 Artin L 函数，由定理 5.3 它在开带内全纯。∎

**注 5.11。** 在临界线上 $m$ 可以为正，命题 5.8 允许某些 $n_\psi$ 为负。所以由 Dedekind ζ 的零点信息只能把 Artin L 函数的零点与极点一起放到线上，不能排除线上的极点。

**定义 5.12（Selberg 类，Selberg class）。** Dirichlet 级数 $F(s)=\sum_{n\ge1}a_F(n)n^{-s}$ 属于 Selberg 类 $S$，指以下条件成立：级数在 $\mathrm{Re}\,s>1$ 绝对收敛，$a_F(1)=1$，对每个 $\eta>0$ 有 $a_F(n)\ll_\eta n^\eta$；存在整数 $m_F\ge0$ 使 $(s-1)^{m_F}F(s)$ 延拓为有限阶整函数；存在 $Q_F>0$、$\lambda_j>0$、$\mathrm{Re}\,\mu_j\ge0$ 与 $|w_F|=1$，使

$$\Lambda_F(s)=Q_F^{s}F(s)\prod_{j=1}^{r}\Gamma(\lambda_js+\mu_j),\qquad \Lambda_F(s)=w_F\bar{\Lambda}_F(1-\bar{s});$$

存在 $c_0<1/2$，使 $\mathrm{Re}\,s>1$ 时 $\log F(s)=\sum_p\sum_{l\ge1}b_F(p^l)p^{-ls}$，$b_F(p^l)\ll p^{lc_0}$。这里 $\bar{\Lambda}_F(1-\bar{s})$ 表示 $\Lambda_F(1-\bar{s})$ 的复共轭。次数为 $d_F=2\sum_j\lambda_j$。若 $F\ne1$，且 $F$ 在 $S$ 中的每个分解 $F=GH$ 都有 $G=1$ 或 $H=1$，称 $F$ 为本原的。

Selberg 类由 Selberg 1989 年引入。本原 Dirichlet 特征的 L 函数和 Dedekind ζ 函数属于 $S$。定义 5.12 只要求 Euler 乘积、函数方程和增长条件，不要求函数来自 Galois 表示或自守表示。

**例 5.13。** 取 $F=\mathbb{Q}$，$E=\mathbb{Q}(i)$，$G=\{1,g\}$，$\mathrm{Irr}(G)=\{1,\eta\}$。由引理 5.5 (d)，$\zeta_E(s)=\zeta(s)L(s,\eta)$。$3$ 惰性，$\eta(3)=-1$，Euler 因子为 $(1-9^{-s})^{-1}=(1-3^{-s})^{-1}(1+3^{-s})^{-1}$；$5$ 分裂，$\eta(5)=1$，Euler 因子为 $(1-5^{-s})^{-2}$。命题 5.8 中 $Θ=n_1+n_\eta \eta$，$Θ(1)=n_1+n_\eta=m$，$Θ(g)=n_1-n_\eta$，正交关系给出 $n_1^2+n_\eta^2=\frac{1}{2}(Θ(1)^2+Θ(g)^2)$。$\zeta$ 与 $L(s,\eta)$ 在开带内都全纯（定理 1.2、定理 5.3），所以 $n_1,n_\eta \ge0$，$|Θ(g)|\le m$。例如 $n_1=2$，$n_\eta=1$ 时 $m=3$，左边 $5\le9$。

## 习题

> 自测：对 $x=9$，推论 3.3 中积分的对称极限与 $\psi(9)$ 相差多少？改成 $x=10$ 呢？

> 解答：只有 $n=x$ 可能被赋予半权。$9=3^2$，故 $\psi_0(9)=\psi(9)-(\log 3)/2$。因为 $\Lambda(10)=0$，第二次没有差额。

> 自测：沿用定理 3.5 的截断式，若取 $T=x^{1/3}$，假设 RH 后能直接得到平方根界吗？

> 解答：零点和仍然符合要求，但截断误差中有 $x^{2/3}\log^2 x$。这项估计太大。换成 $T=\sqrt{x}$ 已足以把它降到所需的量级。

> 自测：在 $\mathbb{Q}(i)$ 中取恒等类 $C$。对 $p=3$ 与 $p=5$，分别计算 $F_C(\mathrm{Frob}_p)$ 和 $F_C(\mathrm{Frob}_p^2)$。若最后只计素数，能直接用对数导数的系数吗？

> 解答：$3$ 的 Frobenius 阶为 $2$，两项是 $0,1$。$5$ 的 Frobenius 为恒等元，两项是 $1,1$。可见 $3$ 虽不分裂，$3^2$ 仍进入加权级数。须另估高次幂的贡献才能得到只含素数的和。

> 自测：在 $\mathbb{Q}(i)$ 中，$G$ 是二阶群。用引理 5.5 (d) 核对 $\zeta_{\mathbb{Q}(i)}$ 中 $3^{-s}$ 与 $5^{-s}$ 的系数。

> 解答：$\zeta_{\mathbb{Q}(i)}=\zeta \cdot L(s,\eta)$，$\eta$ 是非平凡特征，$p\equiv1\pmod{4}$ 时 $\eta(p)=1$，$p\equiv3\pmod{4}$ 时 $\eta(p)=-1$。$5^{-s}$ 的系数为 $1+\eta(5)=2$，对应两个范数为 $5$ 的理想；$3^{-s}$ 的系数为 $1+\eta(3)=0$，没有范数为 $3$ 的理想。

> 自测：用命题 2.5 的第一个等号计算 $\psi(30)-\theta(30)$，再直接列出素数幂核对。

> 解答：$\theta(\sqrt{30})=\theta(5)=\log 30$，$\theta(30^{1/3})=\theta(3.10\ldots)=\log 6$，$\theta(30^{1/4})=\theta(2.34\ldots)=\log 2$，$k=5$ 时 $30^{1/5}<2$。和为 $\log 360$。直接列出：$4,8,16$ 各贡献 $\log 2$，$9,27$ 各贡献 $\log 3$，$25$ 贡献 $\log 5$，和为 $\log(8\cdot9\cdot5)=\log 360$。

> 自测：在定理 2.4 的证明中取 $m=5$，写出 $C$ 并检验所用的两个事实。

> 解答：$C=\frac{11!}{5!\,6!}=462=2\cdot3\cdot7\cdot11$。满足 $7\le p\le11$ 的素数是 $7,11$，乘积 $77$ 整除 $462$。$462\le4^5=1024$。由此 $\theta(11)-\theta(6)\le \log 462$；实际上 $\theta(11)-\theta(6)=\log 77$，$\theta(11)=\log 2310\approx7.75\le11\log 4\approx15.25$。

> 自测：引理 4.7 要求 $U\ge0$。去掉这一条件，取 $U(T)=(-1)^{\lfloor T\rfloor}$，结论还成立吗？

> 解答：不成立。对 $\mathrm{Re}\,z>0$，$B(z)=\frac{1-e^{-z}}{z}\sum_{k\ge0}(-1)^ke^{-kz}=\frac{1-e^{-z}}{z(1+e^{-z})}$。实数 $z\le0$ 时积分不收敛，所以收敛横坐标的下确界是 $0$。但右端在 $z=0$ 附近全纯，取值趋于 $1/2$，最近的奇点是 $z=\pm i\pi$。证明中 Taylor 系数非负这一步依赖 $U\ge0$。

> 自测：命题 2.9 要求 $p$ 未分歧。在 $\mathbb{Q}(i)$ 中 $2=-i(1+i)^2$ 分歧，照搬公式会错在哪里？

> 解答：$2$ 上只有一个素理想 $(1+i)$，范数为 $2$，由命题 2.7 它的贡献是 $\log 2\sum_k2^{-ks}$。照搬 $d\log p\sum_kp^{-fks}$（$d=2$，$f=1$）得到 $2\log 2\sum_k2^{-ks}$，多了一倍。原因是 $e=2$，$efg=d$ 给出 $g=1$ 而不是 $d/f=2$；而且分歧时 Frobenius 元素本身没有定义。
