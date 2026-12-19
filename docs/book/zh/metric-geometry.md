# 度量与凸几何

本章收集后面欧氏张量几何部分要用的度量几何与凸几何：度量空间与测地线，度量树与三脚架，CAT(0) 空间，高斯平均宽度，以及 Ptolemy 不等式与欧氏可嵌入性。主要结论是：度量树是 CAT(0) 空间（定理 3.6）；平面有限点集的平均宽度等于其凸包周长的一半（命题 4.5）；带中心的三脚架不能等距嵌入任何欧氏空间（例 2.6、例 5.7）。本章只用初等分析与概率，不依赖前面各章。

## 度量空间与测地线

本节定义度量、测地线与中点，并在希尔伯特空间中给出中点的平行四边形恒等式。

**定义 1.1（度量与伪度量，metric and pseudometric）。** 集合 $X$ 上的伪度量是满足 $d(x,x)=0$、$d(x,y)=d(y,x)$ 与三角不等式 $d(x,z)\le d(x,y)+d(y,z)$ 的函数 $d:X\times X\to[0,\infty)$。若此外 $d(x,y)=0$ 蕴含 $x=y$，称 $d$ 为度量，$(X,d)$ 为度量空间（metric space）。有限集上的伪度量记作 $d_{ij}=d(i,j)$。

**定义 1.2（测地线，geodesic）。** 度量空间 $X$ 中从 $x$ 到 $y$ 的测地线是映射 $c:[0,\ell]\to X$，满足 $c(0)=x$，$c(\ell)=y$，并且对所有 $s,t$ 有 $d(c(s),c(t))=|s-t|$；此时 $\ell=d(x,y)$。它的像称为测地线段（geodesic segment），记作 $[x,y]$。若任意两点之间都有测地线，称 $X$ 为测地空间（geodesic space）；若这样的测地线唯一，称 $X$ 为唯一测地的（uniquely geodesic）。$[x,y]$ 上满足 $d(x,m)=d(m,y)=d(x,y)/2$ 的点 $m$ 称为中点（midpoint）。

**例 1.3。** 实希尔伯特空间 $K$ 中，直线段 $t\mapsto x+t(y-x)/‖y-x‖$ 是测地线。$K$ 是唯一测地的：若 $d(x,z)+d(z,y)=d(x,y)$，则 $‖u‖+‖v‖=‖u+v‖$，其中 $u=z-x$，$v=y-z$；展开平方得 $⟨u,v⟩=‖u‖‖v‖$，由 Cauchy–Schwarz 不等式的等号条件，$u,v$ 同向，$z$ 在直线段上。

**引理 1.4（中线公式，Apollonius identity）。** 在实希尔伯特空间中，设 $m=(y+z)/2$，则对任意 $x$，

$$‖x-m‖^2=\frac{1}{2}‖x-y‖^2+\frac{1}{2}‖x-z‖^2-\frac{1}{4}‖y-z‖^2.$$

*证明。* 记 $a=x-y$，$b=x-z$，则 $x-m=(a+b)/2$，$y-z=b-a$。两边都等于 $(‖a‖^2+‖b‖^2+2⟨a,b⟩)/4$。∎

**例 1.5（度量图，metric graph）。** 给有限连通图的每条边一个正长度，并把每条边看成相应长度的线段，两点之间的距离取连接它们的路径长度的下确界。这样得到的空间是测地空间。

## 度量树与三脚架

本节定义有限集上的树伪度量与一般的度量树，并说明最简单的度量树三脚架不能放进欧氏空间。

**定义 2.1（树伪度量，tree pseudometric）。** 设 $V$ 是有限集，$T$ 是有限树，每条边有非负长度。若映射 $\psi:V\to T$ 使 $d(i,j)$ 等于 $\psi(i)$ 与 $\psi(j)$ 之间唯一路径的长度，则称 $d$ 是 $V$ 上的树伪度量。$\psi(V)$ 的点可以是内部顶点，也可以重合。$\psi(V)$ 张成的最小子树称为 $V$ 的张成子树（spanning subtree）。

**定理 2.2（四点条件，four-point condition）。** $V$ 上的伪度量 $d$ 是树伪度量，当且仅当对任意 $i,j,k,l\in V$，三个和 $d_{ij}+d_{kl}$、$d_{ik}+d_{jl}$、$d_{il}+d_{jk}$ 中最大的两个相等。

这是经典结果（Buneman 1974），本章不证。

**定义 2.3（三脚架，tripod）。** 给定 $\alpha,\beta,\gamma \ge0$，把长为 $\alpha,\beta,\gamma$ 的三条线段的一端粘在同一点 $c$，所得度量图称为三脚架，$c$ 称为中心（center），三条线段称为臂（arm），另一端 $x,y,z$ 称为端点。端点之间的距离为 $d(x,y)=\alpha+\beta$，$d(x,z)=\alpha+\gamma$，$d(y,z)=\beta+\gamma$。

**引理 2.4。** 任意三个满足三角不等式的非负数 $d_{xy},d_{xz},d_{yz}$ 都是某个三脚架端点之间的距离，臂长为

$$\alpha=\frac{d_{xy}+d_{xz}-d_{yz}}{2},\qquad \beta=\frac{d_{xy}+d_{yz}-d_{xz}}{2},\qquad \gamma=\frac{d_{xz}+d_{yz}-d_{xy}}{2}.$$

*证明。* 三角不等式说明三个数都非负。直接相加得 $\alpha+\beta=d_{xy}$，$\alpha+\gamma=d_{xz}$，$\beta+\gamma=d_{yz}$。∎

**定义 2.5（度量树，metric tree）。** 测地空间 $X$ 称为度量树（又称实树，real tree），如果对任意三点 $x,y,z$ 和任意测地线段 $[x,y]$、$[x,z]$、$[y,z]$，存在点 $c$ 使 $[x,y]=[x,c]\cup[c,y]$，$[x,z]=[x,c]\cup[c,z]$，$[y,z]=[y,c]\cup[c,z]$。即每个测地三角形都是一个（可能退化的）三脚架。度量树的有限子集上的诱导度量是树伪度量，带正边长的有限树（例 1.5）是度量树。

**例 2.6（单位臂三脚架）。** 取 $\alpha=\beta=\gamma=1$。三个端点两两相距 2，中心到每个端点的距离为 1。这四个点不能等距地放进任何实希尔伯特空间。

*证明。* 若能放进，由 $d(x,c)+d(c,y)=d(x,y)$ 和例 1.3，$c$ 是线段 $[x,y]$ 的中点；同理 $c$ 也是 $[x,z]$ 与 $[y,z]$ 的中点。于是 $c=(x+y)/2=(x+z)/2$，得 $y=z$，与 $d(y,z)=2$ 矛盾。∎

**注 2.7。** 边长为 2 的平面等边三角形与单位臂三脚架的三个端点两两距离相同，但等边三角形的外接圆半径是 $2/\sqrt{3}$：外心与重心重合，到顶点的距离是高 $\sqrt{3}$ 的 $2/3$。欧氏空间中到三个顶点等距的点在三角形所在平面上的投影是外心，所以它到顶点的距离至少为 $2/\sqrt{3}>1$。三点距离相同的两个空间，在要求中心点也保持距离时就不同了。

## CAT(0) 空间

本节用比较三角形定义非正曲率，证明 CAT(0) 空间唯一测地、满足 CN 不等式与四边形不等式，并证明度量树是 CAT(0) 空间。

**定义 3.1（比较三角形，comparison triangle）。** 测地空间中的测地三角形由三点 $x,y,z$ 与三条测地线段 $[x,y]$、$[y,z]$、$[z,x]$ 组成。由三角不等式，平面 $\mathbb{R}^2$ 中存在三点 $\bar{x},\bar{y},\bar{z}$，两两距离与 $x,y,z$ 的相同，称为比较三角形。边 $[x,y]$ 上的点 $p$ 的比较点是 $[\bar{x},\bar{y}]$ 上满足 $‖\bar{x}-\bar{p}‖=d(x,p)$ 的点 $\bar{p}$，其余两边同理。

**定义 3.2（CAT(0) 空间，CAT(0) space）。** 测地空间 $X$ 称为 CAT(0) 空间，如果对每个测地三角形和其上任意两点 $p,q$，有 $d(p,q)\le‖\bar{p}-\bar{q}‖$。

**命题 3.3。** CAT(0) 空间是唯一测地的。

*证明。* 设 $c,c'$ 是从 $y$ 到 $z$ 的两条测地线，长为 $\ell$。取顶点为 $y,z,z$ 的测地三角形，边为 $c$、常值路径与 $c'$。比较三角形退化为长为 $\ell$ 的线段，$c(t)$ 与 $c'(t)$ 的比较点都是距 $\bar{y}$ 为 $t$ 的点，所以 $d(c(t),c'(t))\le0$。∎

**定理 3.4（CN 不等式，CN inequality）。** 测地空间 $X$ 是 CAT(0) 空间，当且仅当对任意 $x,y,z\in X$ 以及任一测地线段 $[y,z]$ 的中点 $m$，

$$d(x,m)^2\le \frac{1}{2}d(x,y)^2+\frac{1}{2}d(x,z)^2-\frac{1}{4}d(y,z)^2.$$

这是经典结果（Bruhat 与 Tits 1972；见 Bridson 与 Haefliger《Metric Spaces of Non-positive Curvature》第 II.1 章）。“仅当”的方向可以直接验证：对三角形 $x,y,z$ 取 $p=x$，$q=m$，比较点 $\bar{m}$ 是 $[\bar{y},\bar{z}]$ 的中点，由定义 3.2 与引理 1.4，$d(x,m)^2\le‖\bar{x}-\bar{m}‖^2$ 恰为右端。由引理 1.4，实希尔伯特空间中 CN 不等式取等号；欧氏空间、实希尔伯特空间、双曲平面都是 CAT(0) 空间。

**引理 3.5（四边形不等式，quadrilateral inequality）。** 设 $X$ 是 CAT(0) 空间，$x_1,x_2,x_3,x_4\in X$，$d_{ij}=d(x_i,x_j)$。则

$$d_{13}^2+d_{24}^2\le d_{12}^2+d_{23}^2+d_{34}^2+d_{41}^2.$$

*证明。* 设 $m$ 是 $[x_1,x_3]$ 的中点。对 $x=x_2$ 和 $x=x_4$ 分别使用定理 3.4 中已验证的方向，得 $d(x_2,m)^2\le \frac{1}{2}(d_{12}^2+d_{23}^2)-\frac{1}{4}d_{13}^2$ 与 $d(x_4,m)^2\le \frac{1}{2}(d_{14}^2+d_{34}^2)-\frac{1}{4}d_{13}^2$。由三角不等式和 $(u+v)^2\le2u^2+2v^2$，$d_{24}^2\le2d(x_2,m)^2+2d(x_4,m)^2$。代入两式即得结论。∎

**定理 3.6。** 度量树是 CAT(0) 空间。

*证明。* 取测地三角形 $x,y,z$，按定义 2.5 取中心 $c$，记 $\alpha=d(x,c)$，$\beta=d(y,c)$，$\gamma=d(z,c)$，则三边长为 $A=\alpha+\beta$，$B=\alpha+\gamma$，$C=\beta+\gamma$。设 $p,q$ 在三角形上。若它们在同一边上，两者的距离与比较点的距离相同。任意两边有公共顶点，不妨设 $p\in[x,y]$，$q\in[x,z]$，$a=d(x,p)$，$b=d(x,q)$。

先估计 $d(p,q)$ 的上界。若 $a,b\le \alpha$，两点都在 $[x,c]$ 上，$d(p,q)=|a-b|$。若 $a\le \alpha<b$，则 $q\in[c,z]$，$d(p,q)\le d(p,c)+d(c,q)=b-a$；对称情形同理。若 $a,b>\alpha$，则 $d(p,q)\le(a-\alpha)+(b-\alpha)$。

再估计 $‖\bar{p}-\bar{q}‖$ 的下界。由三角不等式，$‖\bar{p}-\bar{q}‖\ge|a-b|$，这处理了前两种情形。设 $a=\alpha+s$，$b=\alpha+t$，$0<s\le \beta$，$0<t\le \gamma$，记 $\varphi$ 为比较三角形在 $\bar{x}$ 处的角，$\kappa=\mathrm{cos}\,\varphi$。由余弦定理，

$$‖\bar{p}-\bar{q}‖^2-(s+t)^2=2(1-\kappa)\alpha(\alpha+s+t)-2(1+\kappa)st.$$

取 $s=\beta$，$t=\gamma$ 时 $\bar{p}=\bar{y}$，$\bar{q}=\bar{z}$，左边为 $C^2-C^2=0$，所以 $(1-\kappa)\alpha(\alpha+\beta+\gamma)=(1+\kappa)\beta \gamma$。若 $(1-\kappa)\alpha=0$，则 $(1+\kappa)\beta \gamma=0$，从而 $(1+\kappa)st=0$（$\beta \gamma=0$ 时 $s,t$ 的取值范围有一个为空），右边为 0。否则令 $L=(1+\kappa)/((1-\kappa)\alpha)$，右边是 $2(1-\kappa)\alpha$ 乘以 $g(s,t)=\alpha+s+t-Lst$，并且 $g(\beta,\gamma)=0$。固定 $s$，$g$ 是 $t$ 的线性函数。若斜率 $1-Ls\ge0$，则 $g\ge g(s,0)=\alpha+s>0$。否则 $g\ge g(s,\gamma)$，后者是 $s$ 的线性函数，在 $s=0$ 处为 $\alpha+\gamma>0$，在 $s=\beta$ 处为 0，所以在 $[0,\beta]$ 上非负。总之 $‖\bar{p}-\bar{q}‖\ge s+t=a+b-2\alpha \ge d(p,q)$。∎

## 高斯平均宽度

本节定义有限点集的高斯平均宽度，计算单点与线段的值，并证明平面上的平均宽度等于凸包周长的一半。

**定义 4.1（高斯平均宽度，Gaussian mean width）。** 设 $S$ 是实希尔伯特空间 $K$ 中的非空有限集，$E$ 是包含 $S$ 的有限维子空间，$g$ 是 $E$ 上的标准高斯向量。令

$$W(S)=\sqrt{2\pi}\,\mathbb{E}\,\max_{s\in S}⟨g,s⟩.$$

把 $g$ 分解为 $E$ 中 $S$ 所张子空间上的分量与正交分量，后者与每个 $s$ 的内积为零，所以 $W(S)$ 与 $E$ 的选取无关。

**命题 4.2。** (a) 单点的 $W$ 为 0；两点 $u,v$ 的 $W$ 等于 $‖u-v‖$。(b) 把 $S$ 的全部点平移同一向量，或作用同一个正交变换，$W(S)$ 不变。(c) 若 $S\subseteq S'$，则 $W(S)\le W(S')$；对 $t\ge0$，$W(tS)=tW(S)$。(d) 若 $z$ 属于 $S$ 的凸包，则 $W(S\cup\{z\})=W(S)$。

*证明。* (a) 单点时 $\mathbb{E}⟨g,s⟩=0$。两点时 $\max(a,b)=(a+b)/2+|a-b|/2$，而 $⟨g,u-v⟩$ 是方差为 $‖u-v‖^2$ 的正态变量，绝对值的期望是 $‖u-v‖\sqrt{2/\pi}$，乘以 $\sqrt{2\pi}/2$ 得 $‖u-v‖$。(b) 平移 $a$ 使 $\max_{s}⟨g,s+a⟩=\max_s⟨g,s⟩+⟨g,a⟩$，而 $⟨g,a⟩$ 的期望为 0；标准高斯向量的分布在正交变换下不变。(c) 由最大值的单调性与齐次性。(d) 线性函数在凸包上的最大值在 $S$ 上取到。∎

**引理 4.3（Cauchy 周长公式，Cauchy's perimeter formula）。** 设 $P\subset \mathbb{R}^2$ 是有限点集的凸包，$h(\theta)=\max_{x\in P}⟨(\mathrm{cos}\,\theta,\mathrm{sin}\,\theta),x⟩$ 是它的支撑函数（support function）。则

$$∫_0^{2\pi}h(\theta)\,d\theta=\mathrm{per}(P),$$

其中 $\mathrm{per}(P)$ 是 $P$ 的周长，线段的周长按来回计两次。

*证明。* $∫_0^{2\pi}h\,d\theta=∫_0^{\pi}(h(\theta)+h(\theta+\pi))\,d\theta$，被积函数是 $P$ 在方向 $\theta$ 上投影的长度。$P$ 的边界是一条闭折线，投影时边界恰好覆盖投影区间两次，所以投影长度等于各边投影长度之和的一半：若第 $e$ 条边长为 $\ell_e$、方向角为 $\theta_e$，投影长度为 $\frac{1}{2}\sum_e\ell_e|\mathrm{cos}(\theta-\theta_e)|$。由 $∫_0^{\pi}|\mathrm{cos}(\theta-\theta_e)|\,d\theta=2$，积分等于 $\sum_e\ell_e$。∎

**命题 4.4。** 若 $S$ 落在 $K$ 的某个二维仿射平面内，则 $W(S)$ 等于 $S$ 的凸包周长的一半（线段按来回计两次）。

*证明。* 由命题 4.2 (b)，可设 $S$ 在一个二维线性子空间 $E\cong \mathbb{R}^2$ 中。写 $g=\rho n$，$n$ 是单位向量，$\rho=‖g‖$ 与 $n$ 独立，$n$ 在单位圆上均匀分布，且 $\mathbb{E}\rho=\sqrt{\pi/2}$。于是 $\mathbb{E}\max_s⟨g,s⟩=\sqrt{\pi/2}\cdot \frac{1}{2\pi}∫_0^{2\pi}h(\theta)\,d\theta$。由引理 4.3，$W(S)=\sqrt{2\pi}\sqrt{\pi/2}\cdot \mathrm{per}/(2\pi)=\mathrm{per}/2$。∎

**命题 4.5。** 任意三点 $S=\{x,y,z\}$ 的 $W(S)$ 等于三角形 $xyz$ 周长的一半，即 $(d(x,y)+d(y,z)+d(z,x))/2$。

*证明。* 三点落在一个二维仿射平面内。若三点不共线，凸包是三角形。若共线，凸包是线段，来回计两次的周长恰为三个两两距离之和。用命题 4.4。∎

**例 4.6。** 边长为 2 的等边三角形顶点的 $W$ 为 3。同一直线上依次排列、相邻间距为 1 的三点的 $W$ 为 2，与端点两点的 $W$ 相同，这符合命题 4.2 (d)。

**注 4.7。** 在 $\mathbb{R}^n$ 中，$W(S)$ 等于凸包的第一内蕴体积（first intrinsic volume）$V_1(\mathrm{conv}\,S)$，即 Steiner 公式 $\mathrm{Vol}_n(P+tB)=\sum_{j=0}^n\kappa_{n-j}V_j(P)t^{n-j}$ 中的系数 $V_1$，其中 $B$ 是单位球，$\kappa_j$ 是 $j$ 维单位球的体积。这是经典恒等式。

## Ptolemy 不等式与欧氏可嵌入性

本节定义 Ptolemy 不等式，证明欧氏空间满足它，并陈述有限度量能否放进欧氏空间的 Schoenberg 判据。

**定义 5.1（Ptolemy 不等式，Ptolemy inequality）。** 伪度量 $d$ 称为 Ptolemy 伪度量，如果对任意四点 $i,j,k,l$，

$$d_{ij}d_{kl}\le d_{ik}d_{jl}+d_{il}d_{jk}.$$

**命题 5.2。** 实希尔伯特空间中的距离满足 Ptolemy 不等式。

*证明。* 设 $a,b,c,o$ 四点，若 $a,b,c$ 中有一点等于 $o$，不等式直接成立；下设三者都不等于 $o$。令 $x^{*}=(x-o)/‖x-o‖^2$。对 $u=x-o$，$v=y-o$，

$$‖x^{*}-y^{*}‖^2=\frac{1}{‖u‖^2}+\frac{1}{‖v‖^2}-\frac{2⟨u,v⟩}{‖u‖^2‖v‖^2}=\frac{‖u-v‖^2}{‖u‖^2‖v‖^2}.$$

所以 $‖x^{*}-y^{*}‖=‖x-y‖/(‖x-o‖‖y-o‖)$。对 $a^{*},b^{*},c^{*}$ 用三角不等式 $‖a^{*}-c^{*}‖\le‖a^{*}-b^{*}‖+‖b^{*}-c^{*}‖$，两边乘以 $‖a-o‖‖b-o‖‖c-o‖$，得 $‖a-c‖‖b-o‖\le‖a-b‖‖c-o‖+‖b-c‖‖a-o‖$。四点的任意排列都是这种形式。∎

**定理 5.3。** CAT(0) 空间中的距离满足 Ptolemy 不等式。特别地，度量树中有限点集上的距离是 Ptolemy 伪度量。

这是经典结果（Foertsch、Lytchak 与 Schroeder 2007），本章不证。第二句由定理 3.6 得到。反过来不成立：Ptolemy 伪度量不一定能等距嵌入 CAT(0) 空间。

**定义 5.4（距离二次型与 Cayley–Menger 行列式，distance quadratic form and Cayley–Menger determinant）。** 对 $m+1$ 个点的距离 $d_{ij}$（$1\le i,j\le m+1$），令 $D=(d_{ij}^2)$ 为平方距离矩阵。在超平面 $\sum_i\lambda_i=0$ 上定义二次型 $q_D(\lambda)=-\frac{1}{2}\lambda^{\mathrm{T}}D\lambda$。Cayley–Menger 行列式是在 $D$ 外加一行一列得到的矩阵 $B$ 的行列式

$$\mathrm{CM}(D)=\det B,\qquad B_{00}=0,\quad B_{0j}=B_{j0}=1,\quad B_{ij}=d_{ij}^2\quad(1\le i,j\le m+1).$$

**定理 5.5（Schoenberg 判据与体积公式，Schoenberg criterion and volume formula）。** 距离 $d_{ij}$ 能由某个欧氏空间中的点实现，当且仅当 $q_D$ 在超平面 $\sum_i\lambda_i=0$ 上半正定。若 $P_0,\dots,P_m\in \mathbb R^m$，则 $\mathrm{CM}(D)=(-1)^{m+1}2^m(m!)^2\mathrm{Vol}_m(P_0,\dots,P_m)^2$，其中 $\mathrm{Vol}_m$ 是这些点张成的单形的体积。

这是经典结果（Schoenberg 1935；体积公式来自 Cayley 与 Menger），本章不证。体积公式在 $m=1$ 时给出 $2d_{01}^2$，在 $m=2$ 时给出三角形面积平方的 $-16$ 倍。

**例 5.6。** 对 $\lambda$ 展开得 $q_D(\lambda)=-\sum_{i<j}\lambda_i\lambda_jd_{ij}^2$。

**例 5.7。** 例 2.6 中的四点（三个端点与中心）满足四点条件和 Ptolemy 不等式，但不能嵌入欧氏空间。取 $\lambda=(1,1,1,-3)$，端点之间的三对各贡献 $1\cdot1\cdot4$，端点与中心的三对各贡献 $1\cdot(-3)\cdot1$，由例 5.6 得 $q_D(\lambda)=-(12-9)=-3<0$。由定理 5.5 不能嵌入。Ptolemy 不等式的三个乘积都等于 2，满足 $2\le2+2$。

## 习题

> 自测：在单位臂三脚架中验证 CN 不等式，取 $x$ 为一个端点，$[y,z]$ 为另两个端点之间的测地线段。不等式两边差多少？

> 解答：$m$ 是中心，$d(x,m)^2=1$。右端为 $\frac{1}{2}\cdot4+\frac{1}{2}\cdot4-\frac{1}{4}\cdot4=3$，差为 $2$。一般地，若 $x$ 的臂长为 $\alpha$，$y,z$ 的臂长为 $\beta \ge \gamma$，差为 $2\alpha \gamma$。

> 自测：单位正方形的四个顶点按顺序为 $a,b,c,d$。Ptolemy 不等式 $d_{ac}d_{bd}\le d_{ab}d_{cd}+d_{ad}d_{bc}$ 是否取等号？

> 解答：取等号。两条对角线之积为 $\sqrt{2}\cdot \sqrt{2}=2$，两组对边之积的和为 $1+1=2$。四点共圆时 Ptolemy 不等式取等号。

> 自测：单位臂三脚架三个端点的距离由命题 4.5 定出的 $W$ 是多少？它等于等边三角形的哪个量？

> 解答：三个两两距离都是 $2$，$W=3$，等于边长为 $2$ 的等边三角形的半周长。$W$ 只依赖于三个两两距离，看不到中心。

> 自测：在平面上取 $S=\{(0,0),(1,0),(0,1)\}$，计算 $W(S)$，并说明加入点 $(1/3,1/3)$ 后的值。

> 解答：周长为 $2+\sqrt{2}$，$W(S)=1+\sqrt{2}/2$。新点在凸包内，由命题 4.2 (d)，值不变。
