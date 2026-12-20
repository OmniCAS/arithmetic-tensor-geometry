# 周期

本章定义代数无关与超越次数，陈述经典的超越定理与 Schanuel 猜想；然后用一个二维例子建立周期理论的基本对象：相对同调、代数 de Rham 类、周期矩阵与比较同构，单值群，以及 Hodge 滤过。例子是乘法群相对两点 $\{1,2\}$ 的上同调，它的周期是 $\ln 2$ 与 $2\pi i$。主要结论是：$\ln 2$ 与 $2\pi i$ 的比是超越数（例 2.7）；若 Schanuel 猜想成立，两者代数无关（命题 2.9）；本例的单值群固定 $2\pi i$ 并平移 $\ln 2$（命题 4.2）。本章不依赖前面各章。全章记 $L=\ln 2$，$T=2\pi i$。

## 代数无关与超越次数

本节定义代数数、代数无关与超越次数，并证明 $L$ 与 $T$ 在 $\mathbb{Q}$ 上线性无关。

**定义 1.1（代数无关与超越次数，algebraic independence and transcendence degree）。** 复数 $x$ 若是某个非零有理系数多项式的根，称为代数数（algebraic number），否则称为超越数（transcendental number）。设 $k\subseteq K$ 是域扩张。$K$ 中的元素 $x_1,\dots,x_m$ 称为在 $k$ 上代数无关，如果不存在非零多项式 $P\in k[X_1,\dots,X_m]$ 使 $P(x_1,\dots,x_m)=0$。$K$ 中在 $k$ 上代数无关的子集的最大元素个数称为 $K$ 对 $k$ 的超越次数，记作 $\operatorname{trdeg}_k K$。

**引理 1.2。** 若 $K=k(x_1,\dots,x_m)$，则 $\operatorname{trdeg}_kK\le m$，等号成立当且仅当 $x_1,\dots,x_m$ 在 $k$ 上代数无关。

这是域论的标准结论：每个生成元组都包含一组超越基（transcendence basis），而所有超越基的元素个数相同。证明见 Lang《Algebra》第 VIII 章 §1。

**命题 1.3。** $L$ 与 $T$ 在 $\mathbb{Q}$ 上线性无关。

*证明。* 设 $mL+nT=0$，$m,n\in \mathbb{Q}$。$L$ 是非零实数，$T$ 是非零纯虚数。取实部得 $mL=0$，故 $m=0$；取虚部得 $n\cdot 2\pi=0$，故 $n=0$。∎

**注 1.4。** 线性无关比代数无关弱得多。例如 $L$ 是超越数（推论 2.5），所以 $L$ 与 $L^2$ 在 $\mathbb{Q}$ 上线性无关，但它们满足非零多项式关系 $X^2-Y=0$。

**例 1.5。** 设 $t$ 是未定元，$K=\mathbb{Q}(t)$ 是有理函数域。$t$ 不满足任何非零有理系数多项式，由引理 1.2（$m=1$），$\operatorname{trdeg}_{\mathbb{Q}}K=1$。取生成元组 $(t,t^2+1)$，它也生成 $K$，但多项式 $P(X,Y)=Y-X^2-1$ 满足 $P(t,t^2+1)=0$，所以这两个元素不代数无关，引理 1.2（$m=2$）给出 $\operatorname{trdeg}_{\mathbb{Q}}K<2$，与上面的值 1 一致。又 $\sqrt{2}$ 是 $X^2-2$ 的根，$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(\sqrt{2})=0$。

## 经典超越定理

本节陈述 Lindemann–Weierstrass 定理、Gelfond–Schneider 定理与 Baker 定理，以及 Schanuel 猜想，并推出它们对 $L$ 与 $T$ 的结论。

**定理 2.1（Lindemann–Weierstrass 定理，Lindemann–Weierstrass theorem）。** 若代数数 $\alpha_1,\dots,\alpha_n$ 在 $\mathbb{Q}$ 上线性无关，则 $e^{\alpha_1},\dots,e^{\alpha_n}$ 在 $\mathbb{Q}$ 上代数无关。

这是经典结论（Lindemann 1882；Weierstrass 1885），本章不证。

**推论 2.2。** $e$ 与 $\pi$ 都是超越数。

*证明。* 取 $n=1$，$\alpha_1=1$，得 $e$ 超越（这是 Hermite 1873 年的定理）。若 $\pi$ 是代数数，则 $i\pi$ 是非零代数数，由定理 2.1，$e^{i\pi}$ 是超越数，但 $e^{i\pi}=-1$，矛盾。∎

**定理 2.3（Gelfond–Schneider 定理，Gelfond–Schneider theorem）。** 设 $a,b$ 是代数数，$a\ne0,1$，$b$ 不是有理数。则 $a^b$ 的每个取值都是超越数。

这是经典结论（Gelfond 1934；Schneider 1934），本章不证。

**定理 2.4（Baker 定理，Baker's theorem）。** 设 $\alpha_1,\dots,\alpha_n$ 是非零代数数，$\log \alpha_1,\dots,\log \alpha_n$ 是它们对数的某些取值，并且在 $\mathbb{Q}$ 上线性无关。则 $1,\log \alpha_1,\dots,\log \alpha_n$ 在全体代数数组成的域 $\overline{\mathbb{Q}}$ 上线性无关。

这是经典结论（Baker 1966），本章不证。定理 2.3 是 $n=2$ 时的特例。

**推论 2.5。** $L$ 是超越数。

*证明。* 取 $n=1$，$\alpha_1=2$，$\log \alpha_1=L\ne0$。由定理 2.4，$1,L$ 在 $\overline{\mathbb{Q}}$ 上线性无关，即 $L$ 不是代数数。∎

**推论 2.6。** $\ln 3/\ln 2$ 是超越数。

*证明。* 若 $b=\ln 3/\ln 2$ 是有理数 $u/v$，则 $3^v=2^u$，与唯一分解矛盾。若 $b$ 是代数无理数，由定理 2.3，$2^b=3$ 是超越数，矛盾。∎

**例 2.7。** $L/T$ 是超越数。

*证明。* 取 $\alpha_1=2$，$\alpha_2=1$，对数取值 $\log \alpha_1=L$，$\log \alpha_2=T$。由命题 1.3 它们在 $\mathbb{Q}$ 上线性无关，由定理 2.4，$1,L,T$ 在 $\overline{\mathbb{Q}}$ 上线性无关。若 $L/T=\beta$ 是代数数，则 $L-\beta T=0$ 是一个非平凡的 $\overline{\mathbb{Q}}$ 线性关系，矛盾。∎

**猜想 2.8（Schanuel 猜想，Schanuel's conjecture）。** 对任意 $z=(z_1,\dots,z_m)\in \mathbb{C}^m$，记 $r(z)$ 为 $z_1,\dots,z_m$ 在 $\mathbb{Q}$ 上张成的向量空间的维数，则 $\mathbb{Q}(z_1,\dots,z_m,e^{z_1},\dots,e^{z_m})$ 对 $\mathbb{Q}$ 的超越次数至少为 $r(z)$。

这一猜想由 Schanuel 提出，见 Lang 1966 年的《Introduction to Transcendental Numbers》。当 $z_1,\dots,z_m$ 都是代数数时，它推出定理 2.1。取 $z=(1,i\pi)$，它推出 $e$ 与 $\pi$ 代数无关，这一点目前未知。

**命题 2.9。** 若猜想 2.8 成立，则

$$\operatorname{trdeg}_{\mathbb{Q}}\mathbb{Q}(L,T)=2$$

即 $L$ 与 $T$ 在 $\mathbb{Q}$ 上代数无关。

*证明。* 取 $z=(L,T)$。由命题 1.3，$r(z)=2$。指数为 $e^L=2$，$e^T=1$，都是有理数，所以 $\mathbb{Q}(z,e^z)=\mathbb{Q}(L,T)$。由猜想 2.8，其超越次数至少为 2；由引理 1.2 至多为 2。∎

**注 2.10。** 对单个多项式，例如 $L^2+LT+3T^2=0$，可以逐式计算排除。命题 2.9 在猜想 2.8 的前提下一次排除所有非零有理系数多项式关系。第 18 章回到 $L$ 与 $T$ 之间的代数关系。

**例 2.11。** 按注 2.10 排除 $L^2+LT+3T^2=0$。数值上 $L\approx0.693147$，$T=2\pi i\approx6.283185i$。$L^2\approx0.480453$，$LT\approx4.355172i$，$3T^2=-12\pi^2\approx-118.435253$。和的实部约为 $-117.954800$，虚部约为 $4.355172$，不为零。精确地说，虚部等于 $2\pi L$，由 $L\ne0$ 即知它不为零。

## 周期与周期矩阵

本节定义周期，对乘法群相对两点定义 Betti 一侧与 de Rham 一侧的二维空间，计算周期矩阵，并陈述比较同构。

**定义 3.1（周期，period）。** 复数称为周期，如果它的实部与虚部都是有理系数有理函数在 $\mathbb{R}^n$ 中由有理系数多项式不等式定义的区域上的绝对收敛积分的值。

这是 Kontsevich 与 Zagier 2001 年给出的定义。全体周期构成一个可数的环，包含全部代数数。例如 $L=∫_1^2dx/x$，$\pi$ 是单位圆盘 $x^2+y^2\le1$ 的面积，$T=2\pi i$ 的虚部 $2\pi$ 也是周期。

**定义 3.2（相对同调，relative homology）。** 乘法群 $\mathrm{G}_m$ 的复点是 $X=\mathbb{C}^{\times}$。令 $D=\{1,2\}$。令 $\gamma$ 为沿正实轴从 1 到 2 的路径，$\delta$ 为绕原点逆时针一圈的闭路。$\gamma$ 不是闭路，但它的边界 $[2]-[1]$ 落在 $D$ 上，所以 $\gamma$ 在相对同调 $H_1(X,D)$ 中定义一个类。本节同调一律取有理系数。

**命题 3.3。** 空间对 $(X,D)$ 的长正合列给出短正合列

$$0\to H_1(X)\to H_1(X,D)\to \operatorname{ker}(H_0(D)\to H_0(X))\to 0$$

其中左端由 $\delta$ 生成，右端由 $[2]-[1]$ 生成。因此 $H_1(X,D)$ 是二维的，$(\gamma,\delta)$ 是它的一组基。

*证明。* $D$ 是两个点，$H_1(D)=0$，所以 $H_1(X)\to H_1(X,D)$ 是单射。连接映射 $H_1(X,D)\to H_0(D)$ 的像等于 $H_0(D)\to H_0(X)$ 的核。$X$ 连通，$H_0(X)=\mathbb{Q}$，$H_0(D)=\mathbb{Q}^2$ 映到 $\mathbb{Q}$ 是满射，核由 $[2]-[1]$ 生成。$H_1(\mathbb{C}^{\times})$ 由 $\delta$ 生成。$\gamma$ 的边界是 $[2]-[1]$，所以 $\gamma$ 是右端生成元的一个提升，$(\gamma,\delta)$ 是中间空间的基。∎

对偶的 Betti 上同调（Betti cohomology）$H^1(X,D)$ 中的类由它在 $\gamma$、$\delta$ 上的取值确定。

**定义 3.4（de Rham 类与周期矩阵，de Rham class and period matrix）。** 在代数 de Rham 上同调（algebraic de Rham cohomology）一侧取相对类 $[du]$ 与 $[du/u]$。把每个类在每条路径上积分，以路径为行标、形式为列标，得到的矩阵称为这个例子的周期矩阵 $M$。

| 路径 | 积分 $du$ | 积分 $du/u$ |
|---|---|---|
| $\gamma$ | $2-1=1$ | $L$ |
| $\delta$ | $0$ | $T$ |

**注 3.5。** $du$ 有原函数 $u$，但 $u$ 在 1 与 2 处的值不同，不能减去一个常数使它在两端同时为零。因此 $du$ 在相对上同调中给出非零类，它在 $\gamma$ 上的积分 1 就是这个边界贡献。

**命题 3.6。** $\det M=T\ne0$。因此 $[du]$ 与 $[du/u]$ 线性无关。

*证明。* 行列式为 $1\cdot T-L\cdot 0=T$。若 $a[du]+b[du/u]=0$，则它在 $\gamma$、$\delta$ 上的积分都为零，即 $a+bL=0$，$bT=0$。由 $T\ne0$ 得 $b=0$，再得 $a=0$。∎

**定理 3.7（比较同构，comparison isomorphism）。** 把两侧系数扩到 $\mathbb{C}$ 后，积分给出从 de Rham 上同调到 Betti 上同调的同构。在本例中，$a\,du+b\,du/u$ 映到在 $(\gamma,\delta)$ 上取值 $(a+bL,bT)$ 的类。

这是经典结论（Grothendieck 的代数 de Rham 定理及其相对形式）。若把反方向、从 Betti 到 de Rham 的比较映射记作 $c$，则 $M=c^{-1}$。可对照 [Brown《Notes on motivic periods》§5.3，式 (5.2)](https://arxiv.org/pdf/1512.06410#page=27)。周期矩阵的元素都是定义 3.1 意义下的周期。

## 单值群

本节让端点变动，计算沿闭路延拓对路径类和周期的作用，并定义单值群。

**定义 4.1（变动端点，moving endpoint）。** 把端点 2 换成变量 $y\in \mathbb{C}\setminus\{0,1\}$，取 $D_y=\{1,y\}$。在 $y=2$ 附近取局部分支 $\ell(y)=\log y$，使 $\ell(2)=L$。第一列的形式换成 $du/(y-1)$，它在从 1 到 $y$ 的任一路径上的积分都等于 1。

**命题 4.2。** 端点沿圆 $y=2\exp(2\pi i t)$，$0\le t\le1$，走一圈后，路径类从 $\gamma$ 变成 $\gamma+\delta$，矩阵的第一行加上第二行，$L$ 变成 $L+T$。绕 $k$ 圈得到

$$\gamma \mapsto \gamma+k\delta,\qquad \delta \mapsto \delta,\qquad L\mapsto L+kT$$

*证明。* 沿端点运动连续延拓路径，终点回到 2 时得到的路径同伦于先走 $\gamma$、再沿半径为 2 的圆绕原点一圈；后者在 $X$ 中同调于 $\delta$。所以新路径类为 $\gamma+\delta$。$du/u$ 在 $\delta$ 上的积分是 $T$，故 $L$ 变为 $L+T$；$du/(y-1)$ 在两条路径上的积分仍为 1 与 0。$\delta$ 是闭路，不受端点运动影响。对 $k$ 归纳即得。∎

**定义 4.3（单值群，monodromy group）。** 沿底空间中以 $y=2$ 为基点的闭路延拓，在相对同调的路径类上诱导一组线性变换，它们构成的群称为这个族的单值群。把端点提升到记录绕数的覆盖空间上，对数就有单值分支。

**推论 4.4。** 本例的单值群由命题 4.2 中的平移组成，它固定 $\delta$，从而固定周期 $T$。

*证明。* 沿一条闭路延拓后，新路径与 $\gamma$ 之差同调于端点 $y$ 所走的闭路；它在 $X=\mathbb{C}^{\times}$ 中同调于 $k\delta$，$k$ 是它绕原点的圈数，绕点 1 的部分在 $X$ 中同调于零。所以每个闭路作用为 $\gamma \mapsto \gamma+k\delta$，$\delta \mapsto \delta$，$k=1$ 时就是命题 4.2。∎

**注 4.5。** 若一个多项式关系在某个开集的所有 $y$ 上成立，沿闭路延拓后仍然成立，从而得到更多关系。若关系只在 $y=2$ 一个点成立，恒等定理不适用。从一个点的数值关系推出整条轨道上的关系，需要算术输入，见第 18 章。

**例 4.6。** 端点沿圆 $y=\frac{3}{2}+\frac{1}{2}\exp(2\pi it)$，$0\le t\le1$，走一圈。这个圆从 $y=2$ 出发，绕点 1 一圈而不绕原点，所以按推论 4.4 的证明 $k=0$：路径类、$L$ 与周期矩阵都不变，$\ell(y)$ 沿这个圆延拓后回到 $L$。若改沿圆 $y=2\exp(-2\pi it)$ 走一圈，则 $k=-1$，$L$ 变成 $L-T\approx0.693147-6.283185i$，周期矩阵的两行变为 $(1,L-T)$ 与 $(0,T)$。

## Hodge 滤过

本节定义 Hodge 结构与混合 Hodge 结构，陈述本例的 Hodge 滤过，确定它在 Betti 坐标中对应的直线，并在两层情形检验 Griffiths 横截性。

**定义 5.1（Hodge 结构，Hodge structure）。** 权为 $n$ 的（纯）Hodge 结构是有限维 $\mathbb{Q}$ 向量空间 $V$ 及分解 $V_{\mathbb{C}}=\bigoplus_{p+q=n}V^{p,q}$，满足 $V^{q,p}$ 是 $V^{p,q}$ 的复共轭。它的 Hodge 滤过（Hodge filtration）是递减滤过 $F^p=\bigoplus_{p'\ge p}V^{p',n-p'}$。混合 Hodge 结构（mixed Hodge structure）是 $V$ 上的递增权滤过 $W_{•}$ 与 $V_{\mathbb{C}}$ 上的递减滤过 $F^{•}$，使 $F$ 在每个商 $W_n/W_{n-1}$ 上诱导权为 $n$ 的 Hodge 结构。

这是 Deligne 1971 年给出的定义。

**定义 5.2（对数形式，logarithmic form）。** 射影直线上的一个亚纯 1-形式称为在 $0$ 与 $\infty$ 处有对数极点（logarithmic pole），如果它在这两点至多有一阶极点，在其余点全纯。

**命题 5.3。** 在射影直线上，在 $0$ 与 $\infty$ 处有对数极点的全局 1-形式恰为 $du/u$ 的常数倍。令 $v=1/u$，则

$$du/u=-dv/v,\qquad du=-dv/v^2$$

所以 $du/u$ 合格，$du$ 在无穷远处有二阶极点。

*证明。* 这样的形式在 $\mathbb{C}^{\times}$ 上全纯，写成 $f(u)\,du$，$f$ 是 Laurent 多项式 $\sum_n a_nu^n$（在 0 与 $\infty$ 处至多有极点）。在 0 处至多一阶极点要求 $a_n=0$ 对 $n<-1$。由 $u^n\,du=-v^{-n-2}\,dv$，在 $\infty$ 处至多一阶极点要求 $n+2\le1$，即 $a_n=0$ 对 $n>-1$。所以只剩 $a_{-1}u^{-1}\,du$。两个显式公式由 $u=1/v$、$du=-dv/v^2$ 直接算出。∎

**定理 5.4（Deligne）。** 本例的相对上同调 $V$ 带有混合 Hodge 结构，其 Hodge 滤过为 $F^0=V$，$F^1=\mathbb{C}\cdot[du/u]$，$F^2=0$。边界类贡献权 0，商空间中绕圈的类贡献权 2。

这是经典结论（Deligne《Théorie de Hodge II》），本章不证。

**推论 5.5。** 在 Betti 坐标 $(\gamma,\delta)$ 下，$F^1$ 是周期矩阵第二列张成的直线 $\mathbb{C}\cdot(L,T)$。

*证明。* 由定理 5.4，$F^1$ 由 $[du/u]$ 张成；由定理 3.7，它映到在 $(\gamma,\delta)$ 上取值 $(L,T)$ 的类。∎

**命题 5.6（两层情形的横截性）。** 端点变动时，在局部固定的 Betti 基下，$F^1$ 由 $(\ell(y),T)$ 张成。它的导数 $(1/y,0)$ 不在这条直线上，但在 $F^0$ 中。

*证明。* $\ell'(y)=1/y$，$T$ 不依赖 $y$。若 $(1/y,0)=\lambda(\ell(y),T)$，由 $T\ne0$ 得 $\lambda=0$，与 $1/y\ne0$ 矛盾。$F^0$ 是全空间，所以导数在 $F^0$ 中。∎

**注 5.7。** 一般的 Griffiths 横截性（Griffiths transversality）要求沿平坦联络微分至多把滤过降低一级。本例中 $F^0$ 是全空间，这条条件本身排除不了任何代数关系。滤过的来历见 [Deligne《Théorie de Hodge II》§3.2](https://www.numdam.org/item/PMIHES_1971__40__5_0/) 的对数复形。

**例 5.8。** 在 $y=2$ 处，$F^1$ 是直线 $\mathbb{C}\cdot(L,T)\approx \mathbb{C}\cdot(0.693147,6.283185i)$。它不含 $\mathbb{Q}^2$ 中的非零向量：若 $\lambda(L,T)=(a,b)$，$a,b$ 是不全为零的有理数，则 $b\ne0$ 时 $L/T=a/b$ 是有理数，与例 2.7 矛盾；$b=0$ 时 $\lambda T=0$，$\lambda=0$，于是 $a=0$，矛盾。所以本例的 Hodge 滤过不能在有理 Betti 坐标中由有理方程定义。

## 习题

> 自测：再加入 $\ln 4$，Schanuel 下界能提高到 3 吗？如果把 $\ln 4$ 换成 $\ln 3$ 呢？

> 解答：第一种不能，因为 $\ln 4=2L$。第二种能。先比较虚部去掉 $T$，再把其余有理关系清分母并取指数，就得到 $2^m3^n=1$，只可能 $m=n=0$。新增的指数值仍是代数数。

> 自测：要找一个在 $\gamma$ 上取 0、在 $\delta$ 上取 1 的类，应怎样组合两个形式？这一步在哪个域上完成？

> 解答：由 $bT=1$、$a+bL=0$ 得到 $(du/u-L\,du)/T$。我们用了复系数。比较同构本身没有许诺两侧的有理基之间可以用有理矩阵换基。

> 自测：用定理 2.3 说明 $e^\pi$ 是超越数。

> 解答：$e^\pi=e^{-i\cdot i\pi}=(-1)^{-i}$，取 $a=-1$，$b=-i$。$a$ 是不等于 $0,1$ 的代数数，$b$ 是代数数且不是有理数，所以 $e^\pi$ 是 $(-1)^{-i}$ 的一个取值，是超越数。

> 自测：端点绕 $k$ 圈后，周期矩阵的行列式是多少？

> 解答：新矩阵的两行是 $(1,L+kT)$ 与 $(0,T)$，行列式仍为 $T$。第一行加上第二行的 $k$ 倍不改变行列式，这与推论 4.4 中 $T$ 被固定一致。

> 自测：计算周期矩阵 $M$ 的逆矩阵，并给出元素的数值。

> 解答：$M$ 的两行为 $(1,L)$ 与 $(0,T)$，$M^{-1}$ 的两行为 $(1,-L/T)$ 与 $(0,1/T)$。数值上 $-L/T=iL/(2\pi)\approx0.110318i$，$1/T=-i/(2\pi)\approx-0.159155i$。由定理 3.7 后的说明，这就是比较映射 $c$ 在所选基下的矩阵。

> 自测：按命题 5.3 的证明检验形式 $(u^{-2}+u^{-1}+u)\,du$ 的哪些项合格。

> 解答：$u^{-2}\,du$ 在 0 处有二阶极点，不合格。$u\,du=-v^{-3}\,dv$ 在 $\infty$ 处有三阶极点，不合格。$u^{-1}\,du=-v^{-1}\,dv$ 在两处都只有一阶极点，合格。所以只有 $u^{-1}\,du$ 这一项留下，与命题 5.3 一致。

> 自测：定理 2.3 要求 $b$ 不是有理数。去掉这一条件，取 $a=4$，$b=1/2$，结论还成立吗？

> 解答：不成立。$4^{1/2}$ 的两个取值是 $2$ 与 $-2$，都是代数数。推论 2.6 的证明正是先用唯一分解单独排除 $b$ 为有理数的情形，再对代数无理数用定理 2.3。

> 自测：定理 2.1 要求 $\alpha_1,\dots,\alpha_n$ 在 $\mathbb{Q}$ 上线性无关。去掉这一条件，取 $\alpha_1=1$，$\alpha_2=2$，结论还成立吗？

> 解答：不成立。$2\alpha_1-\alpha_2=0$，而 $e^{\alpha_1}=e$，$e^{\alpha_2}=e^2$ 满足非零多项式关系 $Y-X^2=0$，不代数无关。这与注 1.4 中 $L$ 与 $L^2$ 的情形相同。
