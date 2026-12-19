# Hecke 与 Artin L 函数

[第 20 章](#/read/dedekind-erh)讲了 Dedekind ζ 函数零点定理的论证，[第 6 章](#/read/zeta-l)给出了显式公式与 Frobenius 计数。本章问三件事。第一，这个零点定理怎样推广到 Hecke 特征和 Artin 表示的 L 函数。第二，每种推广用的是哪一条不等式：张量的阿代尔比较、谱高度不等式，还是解析数论中的矩估计。第三，结论能否排除临界线上的极点。第 1 节补齐定义和经典结论。第 2 至 8 节各讲一篇工作，第 9 节讲 Selberg 类中的反例，第 10 节用一张表汇总。除特别说明外，对数为自然对数。

## 预备

本节固定数域 $F$，记 $\mathcal O_F$ 为整数环，$N𝔭=|\mathcal O_F/𝔭|$ 为素理想 $𝔭$ 的范数，$C_F=𝔸_F^{\times}/F^{\times}$ 为 idèle 类群。$s=\sigma+it$。阶 $\mathrm{ord}_{s_0}$ 在零点取正值，在极点取负值。

**定义 1.1（Hecke 特征）。** $F$ 的 Hecke 特征是连续同态 $\omega:C_F\to\mathbb{C}^{\times}$。若 $|\omega|=1$，称 $\omega$ 为酉特征；若像是有限群，称 $\omega$ 为有限阶特征。范数特征记作 $N_F$，规定 $N_F(𝔭)=N𝔭$。对实数 $t$，$\omega N_F^{it}$ 仍是酉特征。

**定义 1.2（Hecke L 函数）。** 设 $\omega$ 是酉 Hecke 特征，$𝔣$ 是其导子。对不整除 $𝔣$ 的素理想，$\omega(𝔭)$ 为 $\omega$ 在 $𝔭$ 处局部分量于一个素元上的取值。在 $\mathrm{Re}\,s>1$ 上令

$$L_F(s,\omega)=\prod_{𝔭\nmid𝔣}(1-\omega(𝔭)N𝔭^{-s})^{-1}.$$

$\omega=1$ 时得到 Dedekind ζ 函数 $\zeta_F$。由定义，$L_F(s,\omega N_F^{it})=L_F(s-it,\omega)$。

**定义 1.3（完备 L 函数）。** 给 L 函数乘上无穷位处由 $\Gamma$ 函数组成的局部因子和导子的幂，所得函数称为完备 L 函数，记作 $\Lambda$。记 $\Gamma_{\mathbb{R}}(s)=\pi^{-s/2}\Gamma(s/2)$。

**定理 1.4（Hecke）。** 设 $\omega$ 是酉 Hecke 特征。$\Lambda(s,\omega)$ 亚纯延拓到全平面，满足 $\Lambda(s,\omega)=W(\omega)\Lambda(1-s,\bar{\omega})$，其中 $|W(\omega)|=1$。当 $\omega$ 不等于任何 $N_F^{it}$ 时 $L_F(s,\omega)$ 是整函数；$\omega=N_F^{it}$ 时它等于 $\zeta_F(s-it)$，只在 $1+it$ 有一个单极点。有限阶特征的 Γ 因子在开带 $0<\mathrm{Re}\,s<1$ 内既无零点也无极点。

**定义 1.5（Artin L 函数）。** 设 $E/F$ 是有限 Galois 扩张，群为 $G$，$\rho:G\to\mathrm{GL}(V)$ 是有限维复表示，特征标为 $\chi$。对 $F$ 的素理想 $𝔭$，取其上方的素理想，记 $I_{𝔭}$ 为惯性群，$\phi_{𝔭}$ 为算术 Frobenius 的一个提升。在 $\mathrm{Re}\,s>1$ 上令

$$L(s,\rho)=\prod_{𝔭}\det(1-N𝔭^{-s}\rho(\phi_{𝔭})\mid V^{I_{𝔭}})^{-1}.$$

完备函数为 $\Lambda(s,\rho)=Q(\rho)^{s/2}\Gamma_\infty(s,\rho)L(s,\rho)$，其中 $Q(\rho)$ 由判别式与 Artin 导子决定，$\Gamma_\infty$ 是 Γ 因子之积。在 $F=\mathbb{Q}$ 时，$\Gamma_\infty(s,\rho)=\Gamma_{\mathbb{R}}(s)^{r_+}\Gamma_{\mathbb{R}}(s+1)^{r_-}$，$r_{\pm}$ 是复共轭的 $\pm1$ 特征值重数。

**引理 1.6（Artin 形式）。** (a) $L(s,\rho_1\oplus\rho_2)=L(s,\rho_1)L(s,\rho_2)$。(b) 对子群 $H=\mathrm{Gal}(E/K)$ 和 $H$ 的表示 $\sigma$，$L(s,\mathrm{Ind}_H^G\sigma)=L_K(s,\sigma)$。(c) 一维表示经 Artin 互反律对应于有限阶 Hecke 特征，两边的 L 函数相同。(d) $\zeta_E(s)=\prod_{\psi\in\mathrm{Irr}(G)}L(s,\psi)^{\psi(1)}$。若 $G$ 是阿贝尔群，则 $\zeta_E(s)=\prod_{\eta}L_F(s,\eta)$，$\eta$ 取遍 $G$ 的特征。这些都是经典结论。

**定理 1.7（Brauer）。** 每个特征标 $\chi$ 可写成 $\sum_i n_i\mathrm{Ind}_{H_i}^G\lambda_i$，$n_i\in\mathbb{Z}$，$\lambda_i$ 为一维特征标。于是 $L(s,\rho)=\prod_i L_{K_i}(s,\lambda_i)^{n_i}$ 亚纯延拓到全平面，并满足 $\Lambda(s,\rho)=W(\rho)\Lambda(1-s,\rho^{∨})$，$|W(\rho)|=1$。

**猜想 1.8（Artin 全纯性猜想）。** 对每个非平凡不可约 $\rho$，$L(s,\rho)$ 是整函数。

$n_i$ 可以为负，所以定理 1.7 不能推出猜想 1.8。下面的不等式说明 Dedekind ζ 的零点信息能控制 Artin L 函数到什么程度。

**命题 1.9（Foote–Murty 型不等式）。** 设 $E/F$ 是有限 Galois 扩张，群为 $G$，$s_0$ 在开带 $0<\mathrm{Re}\,s<1$ 内。记 $n_\psi=\mathrm{ord}_{s_0}L(s,\psi)$，$m=\mathrm{ord}_{s_0}\zeta_E$。则

$$\sum_{\psi\in\mathrm{Irr}(G)}n_\psi^2\le m^2.$$

*证明。* 令 $Θ=\sum_\psi n_\psi\psi$。对循环子群 $U$，Frobenius 互反与引理 1.6 (b) 给出 $Θ|_U=\sum_{\lambda}\mathrm{ord}_{s_0}L(s,\lambda)\lambda$，$\lambda$ 取遍 $U$ 的特征，右边的 L 函数是 $E/E^U$ 的有限阶 Hecke L 函数。由定理 1.4，它们在开带内全纯，所以系数非负；由引理 1.6 (d)，系数之和为 $m$。于是 $Θ|_U$ 是一个次数为 $m$ 的真特征标，对 $g\in U$ 有 $|Θ(g)|\le m$。取 $U=⟨g⟩$ 后，对所有 $g$ 成立 $|Θ(g)|\le m$。由正交关系，$\sum_\psi n_\psi^2=|G|^{-1}\sum_g|Θ(g)|^2\le m^2$。∎

**推论 1.10。** 在命题 1.9 的记号下，若 $\zeta_E(s_0)\ne0$，则每个 $L(s,\psi)$ 在 $s_0$ 全纯且不为零。因此，若 $\zeta_E$ 在开带内的零点都在临界线上，则每个 Artin L 函数在开带内的零点和极点都在临界线上。

**注 1.11。** 在临界线上 $m$ 可以为正，命题 1.9 允许某些 $n_\psi$ 为负。所以由 Dedekind ζ 的零点定理只能把 Artin L 函数的零点与极点一起放到线上，不能排除线上的极点。[第 20 章](#/read/dedekind-erh)推论 1.2 记录的 Artin 结论正是这一点。本章第 5 节用另一条不等式补上极点。

**定理 1.12（Dedekind ζ 的 ERH）（预印本定理）。** 对每个数域 $K$，$\zeta_K$ 在开带内的零点都在 $\mathrm{Re}\,s=1/2$ 上。结合引理 1.6 (d)、定理 1.4 与推论 1.10：有限阶 Hecke L 函数在开带内的零点，以及 Artin L 函数在开带内的零点与极点，都在 $\mathrm{Re}\,s=1/2$ 上。出处为 [384-1 的定理 1.1 与推论 1.2](#/papers/384-1)，论证见[第 20 章](#/read/dedekind-erh)。

**引理 1.13（Landau）。** 设 $U\ge0$ 在 $[0,\infty)$ 上局部可积，积分 $B(z)=∫_0^\infty e^{-zT}U(T)\,dT$ 对某个实数 $z$ 收敛，$\sigma$ 是其收敛横坐标的下确界且 $\sigma>-\infty$。则 $B$ 不能全纯延拓到实点 $\sigma$ 的任何邻域。

*证明。* 设 $B$ 在 $|z-\sigma|<4\epsilon$ 内全纯。在 $\sigma+\epsilon$ 处积分号下求导合法，$B^{(k)}(\sigma+\epsilon)=∫_0^\infty(-T)^ke^{-(\sigma+\epsilon)T}U(T)\,dT$。Taylor 级数在 $\sigma-\epsilon$ 处收敛，各项非负，单调收敛定理给出

$$B(\sigma-\epsilon)=\sum_{k\ge0}\frac{(2\epsilon)^k}{k!}∫_0^\infty T^ke^{-(\sigma+\epsilon)T}U(T)\,dT=∫_0^\infty e^{-(\sigma-\epsilon)T}U(T)\,dT<\infty,$$

与 $\sigma$ 的定义矛盾。∎

**定理 1.14（独立阶定理）（预印本定理）。** 设 $E/\mathbb{Q}$ 是全虚的有限 Galois 扩张，群为 $G$，$e=[E:\mathbb{Q}]$。对有限位 $v\mid p$ 记 $n_v=[E_v:\mathbb{Q}_p]/e$，赋值规范为 $\nu_v(p)=\log p$。在每个复嵌入取与复共轭相容、行列式为一的 Hermite 度量，对 $x\in E^2$ 令 $h([x])=e^{-1}\sum_ι\log‖ι(x)‖-\sum_vn_v\min_j\nu_v(x_j)$，这是 $\mathbb{P}^1(E)$ 上的高度。数据如下：每个有限位 $v$ 一条旗线 $\alpha_v\in\mathbb{P}^1(E)$ 与权 $w_v\ge0$，只有有限个 $w_v$ 为正；每个 $g\in G$ 一个紧支于 $(0,\infty)$ 的非负整值阶梯函数 $a_g$，并在 $a_g>0$ 处分段取定直线 $\Lambda_g(u)\in\mathbb{P}^1(E)$。记 $dR=du/u^2$。直线 $L$ 的质量为

$$M(L)=\sum_{\alpha_v=L}n_vw_v+\frac{1}{e}\sum_g∫_{\Lambda_g=L}a_g\,dR.$$

若每条直线的质量不超过总质量的一半，则对每个满足包络条件的阶梯函数族 $b$ 和每个容许的分类，

$$\sum_vn_v(G_v-w_vh(\alpha_v))\le\frac{1}{e}\sum_g∫a_gh(\Lambda_g)\,dR+\frac{1}{2e}A_{*,b}(a).$$

这里 $G_v$ 是 $v$ 处的局部增益：Fontaine 环上按指定阶计算的局部体积，减去标量接触 $C_v(a)$ 的一半与差分项 $\delta_vR(a^2)/4$，再除以 $e$，其中 $\delta_v$ 是局部差分的赋值；$A_{*,b}$ 是由 Γ 因子导出的阿基米德二次型。完整定义见 [385-4 的第 10 节](#/papers/385-4)，后续文献称此定理为“定理 10.2”。同文定理 8.4 是带滤过局部展开的体积比较，第 3 节要用到它。

**定义 1.15（Selberg 类）。** Dirichlet 级数 $F(s)=\sum_{n\ge1}a_F(n)n^{-s}$ 属于 Selberg 类 $S$，指以下条件成立：级数在 $\mathrm{Re}\,s>1$ 绝对收敛，$a_F(1)=1$，对每个 $\eta>0$ 有 $a_F(n)\ll_\eta n^\eta$；存在整数 $m_F\ge0$ 使 $(s-1)^{m_F}F(s)$ 延拓为有限阶整函数；存在 $Q_F>0$、$\lambda_j>0$、$\mathrm{Re}\,\mu_j\ge0$ 与 $|w_F|=1$，使

$$\Lambda_F(s)=Q_F^{s}F(s)\prod_{j=1}^{r}\Gamma(\lambda_js+\mu_j),\qquad\Lambda_F(s)=w_F\bar{\Lambda}_F(1-\bar{s});$$

存在 $c_0<1/2$，使 $\mathrm{Re}\,s>1$ 时 $\log F(s)=\sum_p\sum_{l\ge1}b_F(p^l)p^{-ls}$，$b_F(p^l)\ll p^{lc_0}$。这里 $\bar{\Lambda}_F(1-\bar{s})$ 表示 $\Lambda_F(1-\bar{s})$ 的复共轭。次数为 $d_F=2\sum_j\lambda_j$。若 $F\ne1$，且 $F$ 在 $S$ 中的每个分解 $F=GH$ 都有 $G=1$ 或 $H=1$，称 $F$ 为本原的。

Dirichlet L 函数和 Dedekind ζ 函数属于 $S$。定义 1.15 只要求 Euler 乘积、函数方程和增长条件，不要求函数来自 Galois 表示或自守表示。

## 迹比较与有限阶 Hecke 特征的 ERH

**问题。** 对任意数域 $F$ 和任意有限阶 Hecke 特征 $\chi$，证明 $L_F(s,\chi)$ 在开带内的零点都在临界线上。同时，在一份未发表书稿提出的迹公式框架内，把投影迹与局部迹之差写成一个显式的“带外零点项”，并证明它为零。

**需要的定义。** 对 $f\in C_c^\infty(\mathbb{R})$ 令 $m_f(z)=∫f(u)e^{zu}\,du$，$R(f)=m_f(1/2)+m_f(-1/2)$。$m_{\chi,\rho}$ 是零点 $\rho$ 的重数。称 $0<\alpha<1/2$ 可容许，若存在 $c_\alpha>0$，使每个零点满足 $\big||\mathrm{Re}(\rho-1/2)|-\alpha\big|\ge c_\alpha(1+(\mathrm{Im}\,\rho)^2)^{-1}$。

**定理 2.1（有限阶 Hecke 特征的 ERH）（预印本定理）。** 设 $F$ 是数域，$\chi$ 是 $F$ 的有限阶 Hecke 特征。若 $L_F(\rho,\chi)=0$ 且 $0<\mathrm{Re}\,\rho<1$，则 $\mathrm{Re}\,\rho=1/2$。取 $\chi=1$ 即得 $\zeta_F$ 的情形。当 $F=\mathbb{Q}$ 时，结论对每个酉 Hecke 特征成立。

**定理 2.2（带外零点项）（预印本定理）。** 设 $\chi$ 是本原 Dirichlet 特征，$\alpha$ 可容许，$f\in C_c^\infty(\mathbb{R})$ 且 $f(0)=0$。记 $G_{\alpha,\chi}(f)$ 为投影迹的截断极限，$W_\chi(f)$ 为局部和，$\delta_\chi$ 在 $\chi=1$ 时为 1、否则为 0。不对零点位置作任何假设，有

$$G_{\alpha,\chi}(f)-W_\chi(f)+\delta_\chi R(f)=\sum_{|\mathrm{Re}(\rho-1/2)|>\alpha}m_{\chi,\rho}\,m_f(\rho-1/2).$$

对 $\chi=1$ 还有有理径向比较：若 $\mathrm{supp}\,f\subset[-B,B]$，有限集 $S⊇\{\infty\}\cup\{p\le e^B\}$，则两种算子次序下投影迹的极限相等，且等于 $W_S(f)-R(f)=-\sum_{|\mathrm{Re}(\rho-1/2)|<\alpha}m_\rho m_f(\rho-1/2)$。由定理 2.1，右边的带外和为零。

*证明思路。*

1. 迹的计算。在书稿的框架内取 Sobolev 次数四的权，保留到闭 theta 子空间的正交投影。两种算子次序下分别计算整体迹，独立计算局部项，包括分歧壳。减去完整的显式公式，就得到定理 2.2 的恒等式。这一步只用解析与算子计算。原文指出，只用普通显式公式也能得到后面需要的素数估计；迹计算的作用是在投影迹中识别出这一障碍。
2. 从零点到素数超额。设有偏离临界线的零点，用函数方程取 $\mathrm{Re}\,\rho_*>1/2$。对模 $M$ 的特征族令 $M_\theta(\rho)=\sum_\chi\bar{\chi}(\theta)\,\mathrm{ord}_\rho L(s,\chi^*)$。先处理 $M=1$，即黎曼 ζ。$M>1$ 时 ζ 在 $\rho$ 不为零，所以 $\sum_\theta M_\theta(\rho)=d\cdot\mathrm{ord}_\rho\zeta=0$，其中 $d=\varphi(M)$。若零点是实的，又有 $M_1(\rho)>0$，所以某个 $M_\theta(\rho)<0$，选这个剩余类；若是非实共轭对，选 $\theta=1$。紧支卷积幂把主导零点分离出来，得到一个基本区域 $L^{∘}$ 和约 $\log m$ 个对数长度固定的区间，其并集 $Y$ 满足下面第一个不等式。记号与[第 20 章第 4 节](#/read/dedekind-erh)相同：$q$ 是辅助素数，$b=\log q$，$m=q^{\lfloor(1/2-\delta)\log X/b\rfloor}$，$\xi=\delta/1000$，$D_p=(p-1)/p^2$。

$$m\inf_{s\in Y}S_s(\theta)\ge\frac{mb}{d}+\frac{m^\xi}{d},\qquad S_s(\theta)=\sum_{sp/X\in L^{∘},\ p\equiv\theta\pmod{M}}D_p\log p.$$

3. 反向的张量界。对每个剩余类，同一对几何泛函 $H,J$ 给出上界 $C_2/A$（算术上界）和下界 $(b\Delta/100)A-C_1$（独立数字的下界），二者作用于同一个增量 $(J(T^+)-H(T)-B)/n$。这里用到[阿代尔比较](#/read/adelic-comparison-theorem)（[382-2 的定理 A.1](#/papers/382-2)，以及 [382-1](#/papers/382-1) 和 [379-1](#/papers/379-1) 的平面估计），并改编了 [384-1](#/papers/384-1) 第 3、5 节的多项式与数字构造。由此得到：存在常数 $C_{\mathrm{add}}$，使 $\max_\theta\inf_{s\in Y}mS_s(\theta)\le mb/d+C_{\mathrm{add}}$。$X\to\infty$ 时 $m^\xi/d\to\infty$，与第 2 步矛盾。
4. 推广。对一般 Galois 扩张 $K/\mathbb{Q}$，给属于共轭类 $[\theta]$ 的未分歧素数赋权 $1/|[\theta]|$，同一论证排除 $\zeta_K$ 的带外零点。在 $\zeta_K$ 的实零点 $\beta$ 处，单位类的系数为 $\mathrm{ord}_\beta\zeta_K/|G|>0$，各类系数之和为 $\mathrm{ord}_\beta\zeta_{\mathbb{Q}}=0$，所以有系数为负的类。降到子域并用引理 1.6 (d) 的阿贝尔分解，得到有限阶 Hecke 特征的情形。$F=\mathbb{Q}$ 时酉特征唯一写成 Dirichlet 特征乘 $N^{i\tau}$，作竖直平移即可。

**条件与核验。** 定理 2.1 不把 [384-1](#/papers/384-1) 的零点结论或其定理 5.5、5.6 当作前提，但所用的阿代尔比较与平面估计来自预印本 [382-2](#/papers/382-2)、[382-1](#/papers/382-1)、[379-1](#/papers/379-1)，论证改编自 [384-1](#/papers/384-1) 和作者此前关于 Dedekind ζ 的另一份预印本，这些都未经同行评审。所以定理 2.1 应读作“以这些预印本中的比较定理为前提”。原文明确说明：它没有完成书稿原有的整体到局部比较，那一步仍然开放；数域上一般酉特征的情形不在原文范围内。原文未声称有 Lean 形式化，作者声明只有部分内容经人工核读。

**出处。** Baiying Liu，Hexagon 2612.03173v1，2026-12-17，[https://hexagonmath.org/2612.03173v1](https://hexagonmath.org/2612.03173v1)。

## 两区间 Frobenius 相关与 Laplace 变换

**问题。** 用谱高度理论中的体积比较给出 Frobenius 相关的一个单边界，再用非负函数的 Laplace 变换推出有限阶 Hecke L 函数的 ERH。

**需要的定义。** 设 $L/\mathbb{Q}$ 是有限 Galois 扩张，$G$ 是其群，$m=|G|$。对未分歧素数 $p$，$C_p$ 是 Frobenius 共轭类，令 $s_p(c)=𝟏_{C_p}(c)/|C_p|$；对分歧素数令 $s_p=0$。取 $K$ 不小于所有分歧素数。给每个 $\tau\in G$ 一个支于 $[0,T]$ 的有界非负可测函数 $f_\tau$，令

$$P(f)=\sum_{p>K,\ j\ge1}\log p\sum_{c,\tau\in G}s_p(c)∫f_\tau(u-j\log p)f_{c^j\tau}(u)e^{-u}\,du,\qquad M(f)=\frac{1}{m}I_1(f)I_0(f),$$

其中 $I_a(f)=\sum_\tau∫f_\tau(u)e^{-au}\,du$。

**定理 3.1（区间不等式）（预印本定理）。** 给定有限个群元 $\tau_i$、起点 $t_i\ge0$、宽度 $b_i>0$ 与高度 $n_i\ge0$，设同一 $\tau$ 的半开区间两两不交，令 $f_\tau=\sum_{\tau_i=\tau}n_i𝟏_{[t_i,t_i+b_i)}$，$D_L=m^{-1}\log|\mathrm{disc}\,L|$，$\gamma$ 为 Euler 常数。则

$$P(f)-M(f)\le\sum_in_i^2e^{-t_i}C_L(b_i),\qquad C_L(b)=\frac{1-e^{-b}}{2}\Big(D_L-\gamma-\log(2\pi)-\log(1-e^{-b})+\frac{b}{e^b-1}\Big).$$

**定理 3.2（有限阶 Hecke 特征的 ERH）（预印本定理）。** 对每个数域 $F$ 和每个有限阶 Hecke 特征 $\psi$，$L_F(s,\psi)$ 在开带内的零点都在 $\mathrm{Re}\,s=1/2$ 上；去掉有限个 Euler 因子后结论不变。

*证明思路。*

1. 区间不等式（有限计算之外的输入）。取 $E=L(\sqrt{-1},\zeta_\ell)$，$\ell$ 是足够大的奇素数。对每个区间和 $\tau_i$ 在 $E$ 中的每个提升，构造一个标量阶，对它们应用 [385-4 的定理 8.4](#/papers/385-4)（体积比较），再用同文引理 9.6 的取整函数构造让辅助项趋于零。依次令截断 $X\to\infty$、高度尺度 $N\to\infty$、步数 $J\to\infty$、$\ell\to\infty$。不等次幂的接触给出 $P(f)$，等次幂的接触给出相对差分，所以最后只剩 $L$ 的判别式。阿基米德项给出 $C_L$。
2. 两个区间。固定 $0<\beta\le1/10$。单位元配区间 $[0,\beta)$、高度 1，元素 $c$ 配区间 $[x,x+\beta)$、高度 $e^{x/2}$。于是 $\sum_in_i^2e^{-t_i}=1+e^xe^{-x}=2$，与间距 $x$ 无关。令 $H(v)=e^{-|v|/2}(1-e^{-(\beta-|v|)_+})$，$B=\beta(1-e^{-\beta})$，$a_{p,j}(c)=\sum_{d^j=c}s_p(d)$，以及

$$q_c(x)=\sum_{p>K,\ j\ge1}\frac{\log p}{p^{j/2}}a_{p,j}(c)H(x-j\log p)-\frac{B}{m}e^{x/2}.$$

定理 3.1 给出：$0\le x\le\beta$ 时 $q_c(x)\le0$，$x>\beta$ 时 $q_c(x)\le2C_L(\beta)+3B/m$。记右端常数为 $C'$。
3. Laplace 变换。令 $W(z)=∫H(v)e^{-zv}\,dv$，$s=z+1/2$，$D_F=-\zeta_F'/\zeta_F$，$D_{F,K}$ 为其在 $p\le K$ 上方的 Euler 项。直接计算得

$$W(z)=\prod_{\pm}\frac{1-e^{-(1/2\pm z)\beta}}{1/2\pm z},\qquad\sum_c∫_0^\infty q_c(x)e^{-zx}\,dx=W(z)(D_{\mathbb{Q}}-D_{\mathbb{Q},K})(s)-\frac{B}{z-1/2}.$$

单位元一项乘以 $m$ 后，右边的 $D_{\mathbb{Q}}$ 换成 $D_L$。$|\mathrm{Re}\,z|<1/2$ 时 $W(z)\ne0$，且 $W(1/2)=B$。
4. 正性。$R=\sum_c(C'-q_c)\ge0$。它的 Laplace 变换在 $z=1/2$ 的留数为 $-W(1/2)+B=0$。$0<s<1$ 时 $(1-2^{1-s})\zeta(s)>0$，所以 $D_{\mathbb{Q}}$ 在 $(1/2,1)$ 上没有极点。于是这个变换在每个实点 $z>0$ 附近全纯。由引理 1.13，$R$ 的 Laplace 积分对 $\mathrm{Re}\,z>0$ 收敛。由 $|q_c|\le C'+R$，每个 $q_c$ 的积分也收敛，单位元一项在 $\mathrm{Re}\,z>0$ 全纯。若 $\zeta_L$ 在 $1/2<\mathrm{Re}\,\rho<1$ 有零点，右边在 $z=\rho-1/2$ 有留数 $-W(\rho-1/2)\mathrm{ord}_\rho\zeta_L\ne0$，矛盾。函数方程给出另一半带。对非 Galois 的 $F$，取 Galois 闭包 $L$，由 Aramata–Brauer 定理 $\zeta_L/\zeta_F$ 是整函数。
5. 单个 Hecke 特征。设 $\psi$ 经类域论对应阿贝尔扩张 $E/F$，取 Galois 的 $L⊇ E$，$H=\mathrm{Gal}(L/F)$，把 $\psi$ 膨胀为 $H$ 上的 $\chi$。对 $p>K$ 有 $\frac{m}{|H|}\sum_{h\in H}\chi(h)a_{p,j}(h)=\sum_{𝔭\mid p,\ f_{𝔭}\mid j}f_{𝔭}\psi(𝔭)^{j/f_{𝔭}}$，$f_{𝔭}$ 是剩余次数。因此 $\frac{m}{|H|}\sum_h\chi(h)ℒq_h(z)=W(z)(D_\psi-D_{\psi,K})(s)-𝟏_{\chi=1}B/(z-1/2)$，其中 $ℒq_h$ 是 $q_h$ 的 Laplace 变换。第 4 步已给出左边在 $\mathrm{Re}\,z>0$ 全纯，同样的留数论证排除零点。对 $\bar{\psi}$ 重复，再用定理 1.4 的函数方程。

先对整个群求和，再取单个特征，是为了不对单个 L 函数的实零点作任何假设。

**条件与核验。** 定理 3.1 以 [385-4](#/papers/385-4) 的定理 8.4、引理 6.18、9.6、9.10 为前提，这些是未经同行评审的预印本结论。原文说明，引理 9.6 的证明用了显式公式和 Dirichlet L 函数的经典无零区域，没有假设零点在临界线上。第 2 至 5 步只用经典解析数论。原文指出，两区间论证已出现在同作者讨论 Artin 全纯性的预印本 Hexagon 2612.02665 中，见[文献](#/read/bibliography)。原文未声称有 Lean 形式化。

**出处。** Baiying Liu，Hexagon 2612.02752v1，2026-12-16，[https://hexagonmath.org/2612.02752v1](https://hexagonmath.org/2612.02752v1)。

## 酉 Hecke 与 Weil L 函数的无零点半平面

**问题。** 有限阶特征之外，对一般的酉 Hecke 特征（例如无穷阶特征），能证明多大的无零点半平面？这两篇工作用的不是张量不等式，而是三次 theta 函数的矩估计，有限阶 ERH 只作为输入。

**需要的定义。** $W_F$ 是 $F$ 的 Weil 群。记 $\nu_t=N_F^{t}$，规范为 $N_F(\mathrm{Frob}_{𝔭})=N𝔭$，其中 $\mathrm{Frob}_{𝔭}$ 是几何 Frobenius。$W_F$ 的有限维连续酉表示 $V$ 的 L 函数 $L_F(s,V)$ 按 Euler 乘积定义；一维表示即酉 Hecke 特征，$L_F(s,\nu_{i\tau})=\zeta_F(s-i\tau)$。

**定理 4.1（13/15 半平面）（预印本定理）。** 设 $\omega$ 是数域 $K$ 的连续酉 Hecke 特征。对 $\mathrm{Re}\,s_0>13/15$，若 $s_0=1+it$ 且 $\omega=N^{it}$，则 $\mathrm{ord}_{s_0}L_K(s,\omega)=-1$；否则为 0。

**定理 4.2（酉 Weil 表示）（预印本定理）。** 设 $V$ 是 $W_F$ 的有限维连续酉表示。对 $\mathrm{Re}\,s_0>13/15$，

$$\mathrm{ord}_{s_0}L_F(s,V)=-\dim\mathrm{Hom}_{W_F}(\nu_{s_0-1},V).$$

**推论 4.3（Artin 表示）（预印本定理）。** 设 $E/F$ 是有限 Galois 扩张，$r=\bigoplus_j\rho_j\otimes\nu_{i\tau_j}$，$\rho_j$ 是 $\mathrm{Gal}(E/F)$ 的不可约表示，$\tau_j$ 为实数。则对 $\mathrm{Re}\,s_0>1/2$ 有 $\mathrm{ord}_{s_0}L_F(s,r)=-\dim\mathrm{Hom}_{W_F}(\nu_{s_0-1},r)$。

**定理 4.4（$b_{â}$ 半平面）（预印本定理）。** 令 $b_{â}=(2786-935\sqrt{3})/1352=0.86281989269\ldots$。存在绝对常数 $\epsilon_0>0$，使对每个数域 $F$：(1) 对每个连续酉 Hecke 特征 $\omega$，$L_F(s,\omega)$ 在 $\mathrm{Re}\,s>b_{â}-\epsilon_0$ 内全纯且不为零，唯一的例外是 $\omega=N_F^{it}$ 时 $1+it$ 处的单极点；(2) 对 $W_F$ 的每个有限维连续酉表示 $V$，记 $m_V(t)=\dim\mathrm{Hom}_{W_F}(N_F^{it},V)$，则在 $\mathrm{Re}\,s>b_{â}-\epsilon_0$ 内，$s=1+it$ 时 $\mathrm{ord}_sL_F(s,V)=-m_V(t)$，$\mathrm{Re}\,s\ne1$ 时为 0。

$b_{â}<19/22<13/15<7/8$。$\epsilon_0$ 没有给出数值。

*定理 4.1 的证明思路。*

1. 换到 $F=K(\zeta_{12})$，把 $\omega$ 换成 $\omega_F=\omega∘ N_{F/K}$。$L_K$ 在开带内的零点也是 $L_F(s,\omega_F)$ 的零点。若 $\omega_F$ 等于某个有限阶特征 $\theta$ 乘 $N^{it}$，则 $L_F(s,\omega_F)=L_F(s-it,\theta)$，由 $F$ 上有限阶 Hecke 特征的 ERH（定理 1.12）结论已成立，所以只需处理其余情形。
2. 设 $\beta$ 是 $\omega_F$ 的有限阶扭曲族零点实部的上确界，并设 $\beta>13/15$。取 $13/15<B<\min\{\beta,7/8\}$，构造辅助函数 $J_\psi$ 及其主项 $f_\psi$，令 $C(s)=s-2/3$，证明两个估计：$|J_\psi(Z)|\ll Z^{C(B)+\epsilon}$（直接估计，不用开带内的任何无零区域），以及 $|J_\psi(Z)-f_\psi(Z)|\ll Z^{C(\beta)-m}$，其中 $m>0$ 对所有 $\psi$ 相同。
3. Mellin 反演给出：对 $\mathrm{Re}\,s>\sigma_*=\max\{B,\beta-m\}$，$L_F^S(s,\psi)∫_0^\infty f_\psi(Z)Z^{-C(s)}\,dZ/Z=e^{(s-5/6)^2}H_\psi(s)\ne0$，而左边的积分全纯。所以 $L_F(s,\psi)$ 在那里不为零，$\beta\le\sigma_*<\beta$，矛盾。
4. 有限阶 ERH 用在第 2 步的第二个估计：对非主的有限阶特征 $\chi_u$，它给出 $|L_F^S(1/2+\eta+iv,\chi_u)|\ll(q_u(3+|v|))^\epsilon$ 和素数和的界，并把决定 $\beta$ 的零点限制在有限阶扭曲之中。只需要 $K(\zeta_{12})$ 上的有限阶 ERH。
5. 数值 13/15 来自三个直接约束 $L_0=L_K=11/12-\ell/4$、$L_J=19/24+3\ell/8$。因为 $(3/5)L_0+(2/5)L_J=13/15$，有 $\max\{L_0,L_J\}\ge13/15$，等号恰在 $\ell=1/5$ 时成立。
6. 定理 4.2 由阶的比较得出。对 $W_{E/F}$ 上方同一轨道的不可约表示 $V_P$，有 $\sum_P(\dim P)n_P=M$ 与 $\sum_Pn_P^2\le M^2$，其中 $M$ 是 $L_E(s,\chi)$ 的阶，这是命题 1.9 的推广。由定理 4.1，$\mathrm{Re}\,s_0>13/15$ 时 $M=0$，只有 $\chi=N^{i\tau}$、$s_0=1+i\tau$ 时 $M=-1$。推论 4.3 只用 $\chi=1$ 与定理 1.12，和定理 4.1 无关，就是推论 1.10。

*定理 4.4 相对定理 4.1 的改进。* 一是数值：$b_{â}$ 小于 13/15。二是方法：把三次 theta 和与六次 Kubota 留数配对，用两种次序计算同一个加权和。第一种次序经轨道求和得到含 $1/L^S(s,\psi)$ 的 Mellin 积分，误差由六次扭曲零点的密度估计控制。第二种次序先用三次 theta 变换，再用两个 $A_2$ 型函数方程，给出整体界。两个指数为 $b_+(r)=17/4-3r/2-5\sqrt{(1-r/2)/3}$ 和 $b_-(r)=17r/6-7/6$，二者在 $r_{â}=(770-165\sqrt{3})/676$ 处都等于 $b_{â}$。三是严格改进：排除矩估计同时取等号的情形，把 $b_{â}$ 换成 $b_{â}-\epsilon_0$。定理 4.1 和定理 4.4 都不以先前的 7/8 界为输入，后者也不以 13/15 为输入。

**条件与核验。** 两篇都把有限阶 ERH 列为输入，引用 [384-1 的定理 1.1 与推论 1.2](#/papers/384-1)。所以定理 4.1、4.2、4.4 都是条件定理：设有限阶 Hecke L 函数满足 ERH（定理 1.12），则结论成立。定理 4.4 的原文指出，只用 Dedekind ζ 的 ERH 也够。两篇还依赖此前关于 7/8 半平面的预印本中的三次 theta 变换与矩估计，均未经同行评审。前一篇说明不用 ERH 时最好的指数约为 0.8733，代入后可得同样形式的结论。前一篇写明 Lean 形式化正在进行，后一篇未提形式化。两篇的作者声明都只有部分内容经人工核读。这两篇不排除也不涉及临界线上的极点，它们讨论的是 $\mathrm{Re}\,s>b$ 的半平面。

**出处。** Baiying Liu，Hexagon 2612.03527v1（2026-12-17）与 2612.04021v1（2026-12-18），[https://hexagonmath.org/2612.03527v1](https://hexagonmath.org/2612.03527v1)，[https://hexagonmath.org/2612.04021v1](https://hexagonmath.org/2612.04021v1)。

## 有符号谱高度不等式与 Artin 全纯性

**问题。** 对数域上每个非平凡不可约 Artin 表示，证明完备 L 函数是整函数，并且零点都在临界线上。关键在于排除注 1.11 中留下的线上极点。

**需要的定义。** 设 $E/\mathbb{Q}$ 是全虚的有限 Galois 扩张，$G$ 是其群，$N=|G|$。$\rho$ 是 $G$ 的非平凡不可约酉表示，维数为 $r$，特征标为 $\chi$，Artin 导子为 $q_\rho$。对素数幂令 $c_\rho(p^a)=\mathrm{tr}(\rho(\phi_v^a)\mid V^{I_v})$。对 $T>0$ 和实数 $\omega$ 令

$$S_\rho(T,\omega)=\mathrm{Re}\sum_p\sum_{a\ge1}\frac{c_\rho(p^a)\log p}{p^{a(1/2+i\omega)}}(T-a\log p)_+,\qquad J(\omega)=∫_0^\infty\frac{1-\mathrm{cos}(\omega x)}{2\,\mathrm{sinh}(x/2)}\,dx.$$

**命题 5.1（有符号不等式）（预印本定理）。** 设定理 1.14 成立。对一族实值阶梯函数 $f_g$，若对每个 $u$ 有 $\sum_gf_g(u)=0$，则

$$\sum_vn_v\Big(C_v(f)-\frac{\delta_v}{2}R(f^2)\Big)\le A_{*,b}(|f|).$$

**定理 5.2（素数和的上界）（预印本定理）。** 设定理 1.14 成立。对每个 $T>0$ 和实数 $\omega$，

$$2S_\rho(T,\omega)\le T\Big(\log q_\rho-r\big(\gamma+\log(8\pi)-\frac{\pi}{2}\big)+2rJ(\omega)\Big)+\frac{\pi^2r}{2}.$$

**命题 5.3（亚纯函数的单边判据）（预印本定理）。** 设 $L≢0$ 在 $\mathbb{C}$ 上亚纯，$-L'/L=\sum_{n\ge2}b_nn^{-s}$ 在 $\mathrm{Re}\,s>1$ 绝对收敛。若对每个实数 $\omega$ 有常数 $C_\omega$，使对所有 $T\ge0$ 成立 $S(T,\omega)=\mathrm{Re}\sum_nb_nn^{-1/2-i\omega}(T-\log n)_+\le C_\omega(1+T)$，则 $L$ 在 $\mathrm{Re}\,s>1/2$ 内没有零点和极点，在 $\mathrm{Re}\,s=1/2$ 上没有极点。

*证明。* 固定 $\omega$，令 $U=C_\omega(1+T)-S(T,\omega)\ge0$，$D=-L'/L$，$D^{#}(s)$ 为 $D(\bar{s})$ 的复共轭。因为 $(T-\log n)_+$ 的 Laplace 变换是 $n^{-z}/z^2$，对 $\mathrm{Re}\,z>1/2$ 有

$$∫_0^\infty e^{-zT}U(T)\,dT=C_\omega\Big(\frac{1}{z}+\frac{1}{z^2}\Big)-\frac{D(1/2+z+i\omega)+D^{#}(1/2+z-i\omega)}{2z^2}.$$

记 $P$ 为 $D$ 在 $\mathrm{Re}\,s>1/2$ 内极点虚部的集合，它是可数集。取 $\omega∉(P+P)/2$，则右边在正实轴上没有极点，由引理 1.13 积分在 $\mathrm{Re}\,z>0$ 收敛并全纯。这个选择使分子两项的极点不能互相抵消，所以 $D$ 在 $\mathrm{Re}\,s>1/2$ 没有极点，也就是 $L$ 在那里没有零点和极点。现在对任意 $\omega$，右边在正实轴上全纯，左边非负，所以对实数 $x>0$ 有 $\mathrm{Re}\,D(1/2+x+i\omega)\le C_\omega(1+x)$。在 $s_0=1/2+i\omega$ 处，$D$ 的主部为 $-\mathrm{ord}_{s_0}(L)/(s-s_0)$。乘以 $x$ 并令 $x\to0^+$，得 $-\mathrm{ord}_{s_0}(L)\le0$，即 $s_0$ 不是极点。∎

**定理 5.4（Artin 全纯性与临界线）（预印本定理）。** 设定理 1.14 成立。设 $K$ 是数域，$\rho$ 是 $\mathrm{Gal}(\bar{K}/K)$ 的非平凡不可约连续复表示，像有限。则 $L(s,\rho)$ 与 $\Lambda(s,\rho)$ 都是整函数，$\Lambda(s,\rho)$ 的零点都在 $\mathrm{Re}\,s=1/2$ 上。

**推论 5.5（ζ 商）（预印本定理）。** 设定理 1.14 成立。对每个有限扩张 $L/K$，$\zeta_L/\zeta_K$ 是整函数；对 $\bar{\mathbb{Q}}$ 中任意两个数域 $K,M$，$\zeta_{KM}\zeta_{K\cap M}/(\zeta_K\zeta_M)$ 是整函数。

*证明思路。*

1. 命题 5.1。在定理 1.14 中取两条坐标线 $(1,0)$、$(0,1)$ 为标记直线，高度都为零。$f_g(u)>0$ 处在第一条线上要求阶 $|f_g(u)|$，$f_g(u)<0$ 处在第二条线上要求阶 $|f_g(u)|$。零和条件使两条线的质量相等，稳定性成立。局部体积分解为 $V_v=C_v(f^+)+C_v(f^-)$，平行四边形恒等式给出 $2V_v-C_v(|f|)=C_v(f)$，代入即可。实值情形用有理逼近。
2. 定理 5.2。把命题 5.1 用于对数区间上特征标乘振荡因子的实部和虚部。非平凡不可约特征标在 $G$ 上平均为零，零和条件成立。Schur 正交关系 $\mathbb{E}_g\chi(g)\bar{\chi}(\tau^{-1}g)=\chi(\tau)/r$ 把不同频率的接触化成迹 $c_\rho(p^a)$，同频率的接触经分歧群给出导子 $\log q_\rho$。阿基米德项给出含 $\gamma$、$\log(8\pi)$ 和 $J(\omega)$ 的部分。
3. 定理 5.4。在 $K=\mathbb{Q}$ 上，定理 5.2 给出命题 5.3 的假设，Brauer 定理 1.7 给出亚纯性和函数方程。因为 $S_{\rho^∨}(T,\omega)=S_\rho(T,-\omega)$，对偶表示同样成立，再由函数方程排除左半平面。导子和 Γ 因子在 $\mathrm{Re}\,s\ge1/2$ 全纯且不为零，结论传给 $\Lambda$。对一般 $K$，取包含 $K$ 的全虚 Galois 扩张 $E/\mathbb{Q}$，$H=\mathrm{Gal}(E/K)$。由 Frobenius 互反，$\mathrm{Ind}_H^G\rho$ 没有不变向量，所以 $L_K(s,\rho)=\prod_\sigma L(s,\sigma)^{m_\sigma}$，其中 $\sigma$ 非平凡不可约，$m_\sigma\ge0$。指数非负，所以乘积是整函数。
4. 推论 5.5。置换表示减去常值函数所在的线，剩下的部分没有不变向量。

**注 5.6（逆命题）。** 原文附录证明：若 $\Lambda(s,\rho)$ 是整函数且零点都在线上，则 $2S_\rho(T,\omega)\le T(\log q_\rho-r(\gamma+\log(8\pi))+rJ(\omega)+\frac{\pi}{2}(r_--r_+)_+)+\pi^2r/2$。这一方向只用 Weil 显式公式，不用谱高度。因此，对固定的 $\rho$，“每个频率下 $S_\rho$ 有关于 $T$ 的线性上界”等价于定理 5.4 的结论。

**条件与核验。** 定理 5.4 在原文中就写成“设独立阶定理成立”，即以定理 1.14（[385-4](#/papers/385-4) 的定理 10.2）为前提。原文强调它不需要关于 Artin L 函数零点的额外假设，也不用定理 1.12。原文给出 Lean 4 形式化（[源码](https://github.com/mengxing2514/artin-spectral-height-lean/tree/73991a58d95f89d368f41fd8b262de1523195421)，提交 73991a5）：在显式假设下证明核心推导，即从有符号不等式经 Frobenius 相关到 $S_\rho\le C(1+T)$，再经 Laplace 论证到整函数性和零点位置。假设中包括定理 1.14 在两条坐标线上的特殊情形、局部算术数据和经典 Artin 理论。定理 5.2 的精确常数、推论 5.5 和注 5.6 不在形式化范围内。作者声明全文没有经过人工核读。同一结论的另两条路线见 Hexagon 2612.02665（[文献](#/read/bibliography)）。

**出处。** Wenxuan Chen，Hexagon 2612.02619v2，2026-12-16，[https://hexagonmath.org/2612.02619v2](https://hexagonmath.org/2612.02619v2)。

## 任意秩的谱高度不等式

**问题。** 定理 1.14 只处理射影直线。把它推广到任意有限秩向量空间的滤过，并找出不等式对所有度量成立的充要条件。

**需要的定义。** 设 $E/\mathbb{Q}$ 是全虚的有限 Galois 扩张，$V=E^r$。槽位指二元组 $s=(g,u)\in G\times(0,\infty)$。在每个槽位给 $V$ 一个递减滤过 $V⊇ V_{s,1}⊇ V_{s,2}⊇\cdots$，在有限个区间上分段为常数，最终为零。阶为 $q_{s,i}=#\{j\ge1:\dim V_{s,j}\ge i\}$，平均为 $\mu_s$，中心化阶为 $a_{s,i}=q_{s,i}-\mu_s$。在每个有限位给一个完全旗 $H_{v,0}<\cdots<H_{v,r}$ 和和为零的非增实权 $w_{v,i}$，只有有限个位的权非零。子空间 $Z$ 的质量为

$$M(Z)=\frac{1}{e}∫\sum_{j\ge1}\dim(Z\cap V_{s,j})\,dR(s)+\sum_vn_v\sum_iw_{v,i}\big(\dim(Z\cap H_{v,i})-\dim(Z\cap H_{v,i-1})\big).$$

令 $\Delta=M(V)/r$。若每个子空间满足 $M(Z)\le\Delta\dim Z$，称数据半稳定。局部增益 $G_v$、子空间高度之和 $Φ$ 与阿基米德型 $A_{*,b}(a)$ 按原文第 2 节定义，在 $r=2$ 时退化为定理 1.14 中的对应量。

**定理 6.1（半稳定判据）（预印本定理）。** 对上述数据，以下三条等价：(i) 滤过与带权旗是半稳定的；(ii) 对每种容许的分类与包络，以及每个与共轭相容的 Hermite 度量系，

$$e\sum_vn_vG_v\le eΦ+A_{*,b}(a);$$

(iii) 对某一种固定的容许分类与包络，上式对每个与共轭相容、行列式为一的 Hermite 度量系成立。

**定理 6.2（素数乘积的关系格）（预印本定理）。** 固定 $m\ge3$，令 $A_i(X)=\prod_{iX<p\le(i+1)X}p$（$1\le i\le m$），$L(X)=\{c\in\mathbb{Z}^m:\sum_ic_iA_i(X)=0\}$，$\lambda_j(X)$ 为 $L(X)$ 中 $j$ 个线性无关、最大范数不超过 $T$ 的向量存在时最小的 $T$。则对 $1\le j\le m-1$ 有 $\lim_{X\to\infty}\log\lambda_j(X)/X=1/(m-1)$。

*证明思路。*

1. (iii) 推出 (i)。设 $Z$ 违反半稳定性。在每个嵌入上把 $ι Z$ 上的长度乘以 $e^{-t}$，保持正交补不变。对固定的子空间 $U$，$H_t(U)=-t\dim(U\cap Z)+O_U(1)$。代入得 $Φ_t=t(\Delta\dim Z-M(Z))+O(1)\to-\infty$。整体伸缩恢复行列式为一，不改变 $Φ_t$，因为权和为零、层高度已中心化。其余各项与度量无关，所以 (iii) 不成立。(ii) 推出 (iii) 是显然的。
2. (i) 推出 (ii)。核心是控制随一段素数区间变动的局部条件下格的逐次极小。按对数长度的阈值把方向分组，在每个阈值取包含相应行的最小固定子空间，例外指标集的上 Banach 密度为零，于是得到一面旗。沿这面旗改变窗口高度，用乘积公式得到阈值之和的下界，用 Minkowski 第二定理得到反向的上界。然后证明带滤过局部展开的体积比较，把 [385-4 的定理 8.4](#/papers/385-4) 中由二元对称幂组成的块换成任意半稳定块，再构造所需的包，转回原空间。乘积公式、局部展开规则和校准取自 [385-4](#/papers/385-4) 第 5 至 7 节。
3. 定理 6.2。取一条直线和 $m-1$ 维空间中 $m$ 个固定超平面。直线记录被检验的关系，第 $i$ 个区间里的素数在直线约化进第 $i$ 个超平面时作出贡献。在高频短区间上重复这条直线以放大贡献，再用高度界控制关系的大小，得到 $\lambda_1$ 的下界。行列式与 Minkowski 第二定理给出上界。

**条件与核验。** 定理 6.1 与 6.2 以 [385-4](#/papers/385-4) 第 5 至 7 节的乘积公式、局部展开规则与校准定理为外部输入，它们是预印本结论，且不在 OpenAI 配套 Lean 发布的范围内。原文写明证明没有形式化，作者声明全文没有经过人工核读。本节结论不直接涉及 L 函数，下一节把它的秩 $r$ 情形用作判据的框架。

**出处。** Wenxuan Chen，Hexagon 2612.02852v1，2026-12-16，[https://hexagonmath.org/2612.02852v1](https://hexagonmath.org/2612.02852v1)。

## 与 Artin 全纯性和 GRH 等价的谱高度判据

**问题。** 固定有限 Galois 扩张 $E/\mathbb{Q}$，把“黎曼猜想，加上每个非平凡不可约 Artin L 函数的全纯性与 GRH”写成谱高度不等式的等价形式。

**定义 7.1。** 设 $E/\mathbb{Q}$ 是有限 Galois 扩张，群为 $G$。$A_E$ 表示以下两条同时成立：$\zeta$ 满足黎曼猜想；对 $G$ 的每个非平凡不可约表示 $\rho$，$\Lambda(s,\rho)$ 是整函数且零点实部都是 $1/2$。

单独写出平凡表示，是因为只用 $G$ 上平均为零的函数作检验时，平凡表示的信息会丢失。另外，$\zeta_E=\prod_\rho L(s,\rho)^{\dim\rho}$ 把各因子的阶以正系数相加；即使知道 $\zeta_E$ 的全部零点，总阶为正也不排除因子之间相互抵消。$A_E$ 保留每个因子阶的符号。

**定理 7.2（几何判据）（预印本定理）。** 设 $E$ 全虚，固定 $r\ge2$。以下各条等价：(i) $A_E$；(ii) 对原文构造的严格稳定检验族，秩 $r$ 的谱高度不等式成立，只需标准度量、有限位权为零和两组固定的有理正交基；(iii) 对所有容许的包行、滤过、度量与框架权，标量体积比较成立；(iv) 对原文指定的族，标量体积比较成立，该族每个单元用三个叶份额相等的包，行矩阵幺模，元素取 0 或 1，每行至多三个 1。

**定理 7.3（二次首项）（预印本定理）。** 设 $E$ 全虚，固定 $r\ge2$。对秩 $r$ 的每个系统 $D$，存在实数 $L_\infty(D)$，使 $D$ 的每层重复 $N$ 次后局部增益之和满足 $L_N(D)=N^2L_\infty(D)+O_D(N\log(2N))$。以下各条等价：(i) $A_E$；(ii) 对每个秩 $r$ 的半稳定 $D$ 和所有容许的分类与包络，$L_\infty(D)\le A_{*,b}(a)$；(iii) 对每个秩 $r$ 的半稳定 $D$，存在 $N_0(D)$，使 $N\ge N_0(D)$ 时 $L_N(D)\le N^2A_{*,b}(a)$。

**定理 7.4（未分歧素数的算术判据）（预印本定理）。** 对任意有限 Galois 扩张 $E/\mathbb{Q}$，以下每一条都等价于 $A_E$：(i) 原文规定的单个素数和 $Q_N$ 对 $N$ 有上界，只需 $\limsup_{N\to\infty}Q_N/\log^2(2+N)\le0$；(ii) 对原文的有理矩阵 $A_N$，有无穷多个正整数 $N$ 使 $\lambda_{\max}(A_N)<\lceil\sqrt{N}\rceil$；(iii) 对每个 $N\ge1$，原文的对称矩阵 $W(B_EI-A_N)$ 正定，其中整数 $B_E$ 由 $e$ 与 $\lceil\log_2|\mathrm{disc}\,E|\rceil$ 显式给出。

**注 7.5。** 原文还证明：在 $A_E$ 下 $\lambda_{\max}(A_N)$ 的正部有有限极限；若开带内的零点与极点都在临界线上而线上有极点，它线性增长，首项系数显式；若有零点或极点偏离临界线，它指数增长，增长率等于零点与极点向线右侧偏离的上确界。所以这个判据能把“线上有极点”与“零点偏离”分开。判据 (iii) 只要一次失败就能否定 $A_E$，但有限规模上的成功不构成证明。

*证明思路。* (i) 推出 (ii) 时证明一个更强的不等式：对每个局部分量上有同时整坐标的半稳定滤过，高度项可以整个删去。局部体积与层的两两相交计数之差 $Z_v\ge0$，等号恰在局部坐标条件成立时取到。(ii) 推出 (i) 时，增大主阶而保持辅助阶不变，恢复两条坐标线上的比较。所得二次型与显式公式之和相差一项分组代价；投影到一个特征标后，这项代价受连续谱密度控制，不能抵消负的点质量，由此得到零点位置和极点符号，包括平凡特征标的贡献。(iv) 推出 (i) 时，三个包在每个单元产生一个规定的和与两个其他输出，取整函数控制多余输出。对数长度为 $T$ 的区间上剩下的界是 $O(\log(2+T))$，而线上的极点会贡献 $\log^2(2+T)$ 量级的正项。定理 7.3 把有限位的局部条件化为离散赋值环上的插值，两两差的赋值决定一棵树，首项系数由树顶点上的旗优化给出。

**条件与核验。** 定理 7.2 至 7.4 是等价命题，不是 $A_E$ 本身的证明。原文说明，两个方向都不假设三种比较定理中的任何一个，只用局部定义与 [385-4](#/papers/385-4) 的代数规则，以及经典的亚纯延拓与函数方程；带固定矩阵的加强形式还用了同文引理 9.6。原文未提形式化，作者声明全文没有经过人工核读。

**注 7.6（与第 3、5 节的关系）。** 下面的推断是本书作出的，原文没有写。设定理 1.14 成立。定理 5.4 给出 $A_E$ 的第二条；Dedekind ζ 的 ERH（定理 1.12 或定理 3.2）给出第一条。于是对每个全虚 Galois 的 $E$，$A_E$ 成立，由定理 7.2 的 (i) 推出 (ii)，那一族检验上的谱高度不等式也成立。这个推断依赖的仍是预印本定理。

**出处。** Wenxuan Chen，Hexagon 2612.03294v1，2026-12-17，[https://hexagonmath.org/2612.03294v1](https://hexagonmath.org/2612.03294v1)。

## Weil 配对的指标与二次 Dirichlet L 函数

**问题。** 对黎曼 ζ 和二次 Dirichlet L 函数，把 Weil 配对写成算术曲面上的相交数，确定它的负指标，再用算术张量的比较证明配对正定，从而得到这些函数的黎曼猜想。

**需要的定义。** 设 $\chi$ 是导子 $D_\chi>1$ 的本原二次 Dirichlet 特征，$\chi(-1)=(-1)^\kappa$，$\kappa\in\{0,1\}$。令

$$\xi(s,\chi)=\Big(\frac{D_\chi}{\pi}\Big)^{(s+\kappa)/2}\Gamma\Big(\frac{s+\kappa}{2}\Big)L(s,\chi),\qquad\xi(s)=\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s).$$

零点写成 $\rho=1/2+i\gamma$，$\gamma$ 可以是复数，重数为 $m_\rho$。对 $f\in C_c^\infty(\mathbb{R})$ 令 $\tilde f(z)=∫f(x)e^{izx}\,dx$，记 $\tilde g^{c}(z)$ 为 $\tilde g(\bar{z})$ 的复共轭。**Weil 配对**是 Hermite 型 $W_\xi(f,g)=\sum_\rho m_\rho\tilde f(\gamma)\tilde g^{c}(\gamma)$，每个不同的零点计一次。若所有 $\gamma$ 都是实数，则 $W_\xi(f,f)\ge0$。

**例 8.1（曲线情形）。** 设 $C$ 是 $\mathbb{F}_q$ 上亏格 $g$ 的光滑射影几何连通曲线。在 $C\times C$ 上记 $V,H_0$ 为竖直与水平纤维，$\Gamma_i$ 为 $q^i$ 次 Frobenius 的图像，令 $Z_i=q^{-i/2}(\Gamma_i-H_0-q^iV)$。它们与丰富类 $H_0+V$ 正交，由 Hodge 指标定理，相交数的负值在这些类上正定。又 $-Z_i\cdot Z_i=2g$，$k=|i-j|>0$ 时 $-Z_i\cdot Z_j=q^{-k/2}(1+q^k-#C(\mathbb{F}_{q^k}))$。对 $Z_0,Z_k$ 用 Cauchy–Schwarz，得 $|#C(\mathbb{F}_{q^k})-1-q^k|\le2gq^{k/2}$。本节的工作要在 $\mathbb{Z}$ 上的射影直线上模仿这一论证。

**定理 8.2（负指标）（预印本定理）。** $W_\xi$ 的负指标，即 $C_c^\infty(\mathbb{R})$ 中使 $W_\xi$ 负定的复子空间维数的上确界，等于 $\xi$ 在 $\mathrm{Re}\,\rho>1/2$ 内不同零点的个数。两者都可以是无穷。特别地，负指标为零等价于黎曼猜想。

**定理 8.3（相交公式）（预印本定理）。** 固定素数 $p$。在 $\mathbb{P}^1_{\mathbb{Z}}$ 上，于 $X=0$ 与 $X=\infty$ 两处、在 $p$ 上方的纤维中反复胀开，得到两条例外曲线链，对合 $ι:X\mapsto X^{-1}$ 交换两条链。对每个检验函数 $f$ 构造完备化例外类空间中的类 $Z(f)$。不对零点作任何假设，对所有 $f,g$ 有 $W_\xi(f,g)=-Z(f)\cdotι^{*}\bar{Z}(g)$，其中 $\bar{Z}(g)$ 是 $Z(g)$ 的复共轭。把 $f$ 平移 $\log n$，对应于用 $X\mapsto X^n$ 拉回并归一化，两个分量再分别乘以 $n$ 与 $n^{-1}$。

**定理 8.4（有限曲面）（预印本定理）。** 令 $\phi_j(x)=e^{-3x/2}𝟏_{[j,j+1)}(e^{-x})$，$H_N=(W_\xi(\phi_i,\phi_j))_{1\le i,j<N}$。不对零点作任何假设：(i) $H_N=L_N+L_N^{T}$，其中 $L_N$ 是上三角矩阵，素数只经由 $n<N$ 的 $\chi(n)\Lambda(n)$ 进入，$n$ 的贡献是 $-\chi(n)\Lambda(n)n^{-2}B_N(n)\Delta_N$，$(B_N(n))_{ij}=𝟏_{ni\le j<n(i+1)}$，$\Delta_N$ 是以 $((j+1)^3-j^3)/3$ 为对角元的对角阵；(ii) $H_N$ 的负特征值个数随 $N$ 不减，极限等于 $\mathrm{Re}\,\rho>1/2$ 内不同零点的个数，所有 $H_N$ 正定当且仅当所有零点都在临界线上；(iii) 记 $\lambda_{k,N}$ 为 $-\Delta_N^{-1/2}H_N\Delta_N^{-1/2}$ 第 $k$ 大特征值的正部，$\beta_k$ 为使至少 $k$ 个不同零点满足 $\mathrm{Re}\,\rho\ge1/2+b$ 的 $b>0$ 的上确界（没有这样的 $b$ 时取 0），则 $\lim_{N\to\infty}\log(1+\lambda_{k,N})/\log N=\beta_k$。

**定理 8.5（二次情形的黎曼猜想）（预印本定理）。** 黎曼 ζ 函数和每个二次 Dirichlet L 函数在开带 $0<\mathrm{Re}\,s<1$ 内的零点实部都是 $1/2$。等价地，$W_\xi(f,f)>0$ 对每个非零 $f$ 成立。

*证明思路。*

1. 指标的上界。一对非实零点 $\gamma,\bar{\gamma}$ 有相同重数，对 $W_\xi(f,f)$ 的贡献为 $(m_\rho/2)(|\tilde f(\gamma)+\tilde f(\bar{\gamma})|^2-|\tilde f(\gamma)-\tilde f(\bar{\gamma})|^2)$，只含一个负平方，与重数无关。下界要选检验函数，使负平方在其余所有零点存在时仍然保留。
2. 相交公式。在 $\mathrm{Re}\,s=3/2$ 上用显式公式，那里 Euler 乘积绝对收敛。$Z(f)$ 在 $X=0$ 上方的分量只依赖于 $f$，在 $X=\infty$ 上方的分量经 $\xi'/\xi$ 在这条线上的值依赖于 $\xi$。在单个分支上 Hodge 指标定理给出 $-D\cdot D>0$，但交叉项 $-D\cdotι^{*}D$ 的符号不受它控制。所以公式本身不给出正性。
3. 由负方向到素数超额。对二次域 $K=\mathbb{Q}(\sqrt{d_\chi})$，$\zeta_K=\zeta\cdot L(s,\chi)$。对未分歧素数，$(1\pm\chi(p))/2$ 分别是分裂素数与惰性素数的指示函数，所以两个 Weil 配对的和与差给出所需的素数和。若有负方向，就有分裂素数或惰性素数的超额，对许多伸缩参数同时成立。
4. 张量比较。用有限位比较（与[同时阿代尔比较](#/read/adelic-comparison-theorem)相同类型，来自 [382-2 的定理 A.1](#/papers/382-2)）给出增量的上界 $o(1)$，用 [379-1](#/papers/379-1) 的引理 2.2、命题 3.3、推论 3.4 与定理 4.3 在有限域上完成反射，给出 $\sqrt{\log m}$ 量级的下界，二者矛盾。这一步的结构与[第 20 章](#/read/dedekind-erh)第 4 节相同。

**条件与核验。** 定理 8.2 至 8.4 不依赖零点位置，也不用张量结论。定理 8.5 以两条 OpenAI 结论为前提：[382-2](#/papers/382-2) 的有限位比较（原文也给出从 OpenAI Lean 源码中乘积公式的推导）和 [379-1](#/papers/379-1) 的四条谱几何结论，都是预印本。原文说明它不以 [384-1](#/papers/384-1) 的定理 1.1 或其中间估计为前提；同时指出，由 $\zeta_K=\zeta\cdot L(s,\chi)$，定理 8.5 也可由 Dedekind ζ 的 ERH（定理 1.12）直接推出。原文本身没有 Lean 形式化，作者声明只有部分内容经人工核读。

**出处。** Adrian Diaconu，Hexagon 2612.03769v1，2026-12-18，[https://hexagonmath.org/2612.03769v1](https://hexagonmath.org/2612.03769v1)。

## Selberg 类中的反例

**问题。** 只用 Euler 乘积、函数方程和增长条件（定义 1.15），能否推出零点在临界线上？本节两篇工作不用算术张量几何，构造了 Selberg 类中违反黎曼猜想的函数。

**需要的定义。** 对 $F,G\in S$ 令 $⟨F,G⟩_x=\sum_{p\le x}a_F(p)\bar{a}_G(p)/p$。Selberg 猜想 A：每个 $F\ne1$ 有正整数 $n_F$，使 $⟨F,F⟩_x=n_F\log\log x+O(1)$。猜想 B：对本原的 $F,G$，$⟨F,F⟩_x=\log\log x+O(1)$；$F\ne G$ 时 $⟨F,G⟩_x=O(1)$。对整数 $d$，考虑形如下式的 Euler 乘积：

$$F(s)=\prod_p\prod_{j=1}^{d}(1-\alpha_{p,j}p^{-s})^{-1},\qquad|\alpha_{p,j}|=1,\qquad\alpha_{p,j}\ne\alpha_{p,j'}\ (j\ne j').$$

**定理 9.1（素数和矩阵的取值范围）（预印本定理）。** 设整数 $d\ge5$，$N\ge1$。$N$ 阶 Hermite 矩阵 $M$ 能作为两两不同、次数为 $d$、具有上述 Euler 乘积的本原函数 $F_1,\ldots,F_N\in S$ 的矩阵 $(⟨F_j,F_l⟩_x)=M\log\log x+O(1)$ 出现，当且仅当 $M$ 属于 $\{ww^{*}:w\in\mathbb{C}^N,\ |w_j|\le d\}$ 的闭凸包。所有 $F_j$ 可取为整函数，函数方程相同。

**推论 9.2。** 取 $w=(1,-1)/\sqrt{2}$，得到两个不同的本原函数，系数为实数，函数方程相同，对角和为 $\frac{1}{2}\log\log x+O(1)$，混合和为 $-\frac{1}{2}\log\log x+O(1)$。这违反猜想 A 和猜想 B 的两部分。系数 1/2 不是整数，所以这些函数不是自守 L 函数。

**定理 9.3（零点密度）（预印本定理）。** 令 $\tau=1/(100d(d-1))$。定理 9.1 中的函数可以取得使每个都满足：对 $1/2\le b<1-1/d-\tau$ 和 $\epsilon>0$，当 $T$ 充分大时 $N_F(b,T)-N_F(1,T)\gg T^{1-d\tau-\epsilon}\log T$，其中 $N_F(\sigma,T)$ 计 $\mathrm{Re}\,s\ge\sigma$、$T\le\mathrm{Im}\,s\le2T$ 的零点。特别地，每个函数在 $b<\mathrm{Re}\,s<1$ 内有无穷多个零点，所以黎曼猜想不成立；密度假设在 $\sigma=1-2/d$ 处不成立，Lindelöf 假设也不成立。

**定理 9.4（线上没有零点）（预印本定理）。** 设实数 $d>3$，$\max(1/d,1/(2(d-2)))<b<1/2$。对每个充分大的实数 $Q$，存在次数为 $d$ 的本原整函数 $F\in S$，系数为实数且完全积性，其完备函数在 $b\le\mathrm{Re}\,s\le1-b$ 内没有零点，在临界线上为正。对 $1/2\le\sigma<1$，零点计数的指数为 $\lim_{T\to\infty}\log(1+N_F(\sigma,T))/\log T=\min\{1,d(1-\sigma)\}$，只计单零点时也一样。这也否定了次数猜想。

**定理 9.5（满足黎曼猜想的反例）（预印本定理）。** 对每个整数 $d\ge11$ 和充分大的整数 $L$，存在 $\mathrm{GL}_d(𝔸_{\mathbb{Q}})$ 的两个自对偶不可约容许表示 $\Pi_\pm$，处处缓和、局部一般、在每个有限素数处非分歧，且都不近似等价于自守表示。它们的有限标准 L 函数 $F_\pm$ 对每个本原 Dirichlet 特征的扭曲都是本原整函数，零点都在临界线上，并且三个素数和都等于 $\log\log x+O(1)$。

**定理 9.6（次数 25 的反例）（预印本定理）。** 存在次数为 25、Dirichlet 系数为实数的 $F\in S$，它有一对共轭零点 $\rho,\bar{\rho}$，满足 $1/2<\mathrm{Re}\,\rho<1$、$\mathrm{Im}\,\rho>0$。在每个素数 $p$，Euler 因子是 $1/P_p(p^{-s})$，$P_p$ 是 25 次多项式，根都在单位圆上。

*证明思路。*

1. 定理 9.1 的必要性。$w_p=(a_{F_j}(p))_j$ 的各分量模长不超过 $d$，除以 $\sum_{p\le x}1/p$ 后，素数和矩阵是 $w_pw_p^{*}$ 的凸组合。充分性则逐个素数选向量 $y_n$，使累计误差 $E_n$ 满足 $‖E_n‖\ll\sqrt{n}$，再由“按指定素数系数构造本原函数”的定理实现。那个定理用公共符号 $\epsilon_p=\pm1$ 和小修正 $|c_p|\le p^{-\theta}(\log p)^{-3}$（$\theta=1/(800d(d-1))$）在保持局部条件的同时满足函数方程，用临界线上的大均值强迫本原性。
2. 定理 9.4。在变量 $n^{1/d}$ 中把一个径向密度插值到素数上，用 Schauder–Tychonoff 不动点定理同时得到素数系数与主项修正。主项把零点排除在中心带外，再在随机选取的高度上放大主项，产生所需的单零点。
3. 定理 9.6。分两种情形。若 $\zeta$ 在 $1/2<\mathrm{Re}\,s<1$ 内有零点，$\zeta(s)^{25}$ 就是例子，局部因子为 $(1-X)^{25}$。否则，在 $N^{16}$ 附近取 $N^9$ 个素数，令 $a_N(p)=-1$，用径向 Fourier 方法修正大素数处的系数以满足函数方程。截断 Mellin 积分给出：当 $11/20\le\mathrm{Re}\,s\le23/40$、$|\mathrm{Im}\,s|\le3$ 时，

$$F_N(s)=\zeta(25s)(1-N^{9-16s})+O(N^{-5/2}).$$

$1-N^{9-16s}$ 的零点是 $s=9/16+2\pi ij/(16\log N)$，$j\in\mathbb{Z}$，而 $\zeta(25s)$ 在那里不为零。Rouché 定理给出一个单实零点和一对单非实共轭零点。第二种情形需要短区间素数估计 $\pi(x+x^{4/5})-\pi(x)\gg x^{4/5}/\log x$，原文在“ζ 在该带内无零点”的假设下用积分 Perron 公式证明了它。

**为什么与本章各定理不矛盾。** 本章第 2 至 8 节的定理处理的是 Hecke 特征、Weil 群表示和 Artin 表示的 L 函数。它们的证明用到这些函数的算术来源：Frobenius 共轭类、局部域的差分与分歧群、类域论，以及张量比较中对整数和代数整数的整除性。定义 1.15 不要求这些结构。推论 9.2 和定理 9.5 中的函数可证明不来自自守表示，定理 9.6 第二种情形中的函数系数是人为指定的。所以本节说明：Euler 乘积加函数方程这组公理不足以决定零点的位置；Hecke 与 Artin L 函数的零点定理必须用到更多的算术结构。两类结论讨论的对象不同。

**条件与核验。** 定理 9.1 至 9.5 的原文在若干步骤中用到黎曼 ζ 的黎曼猜想、Dirichlet L 函数的 GRH 以及 Artin 全纯性与 Dedekind ζ 的 ERH，例如短区间素数的均方估计、Landau–Siegel 零点的排除和定理 9.5 中的公共 Artin 因子。原文引用的是另一组作者用 Claude 完成、经外部核查的 Lean 证明。按本书的脉络，这些输入对应定理 1.12、定理 2.1 与定理 5.4，所以定理 9.1 至 9.5 应读作以这些结论为前提。原文称公开仓库中有 Lean 形式化，覆盖范围原文未细述；作者声明只有部分内容经人工核读。定理 9.6 是无条件的：两种情形合起来不需要判定 ζ 的黎曼猜想。原文称 Lean 4.28.0 形式化通过内核检查，只用到 propext、Classical.choice 与 Quot.sound 三条公理，作者声明全文没有经过人工核读，也没有独立审阅。

**出处。** Qiyuan Gu、Jonas Iskander，Hexagon 2612.02573v4，2026-12-18；Adam Henriksson，Hexagon 2612.03876v1，2026-12-18；[https://hexagonmath.org/2612.02573v4](https://hexagonmath.org/2612.02573v4)，[https://hexagonmath.org/2612.03876v1](https://hexagonmath.org/2612.03876v1)。

## 小结

本章的推广分三类。第一类沿用张量比较（第 2、8 节）或谱高度的体积比较（第 3 节），结论到有限阶 Hecke 特征为止，不涉及线上极点。第二类用独立阶定理的有符号形式（第 5 节），同时得到零点位置和线上无极点。第三类用三次 theta 的矩估计（第 4 节），处理一般酉特征，但只给出半平面。第 6、7 节给出谱高度不等式本身的推广和等价形式；第 9 节说明，Selberg 类的公理不足以得到这些结论。

| 定理 | 依赖的上游定理 | 条件类型 | 线上极点 |
|---|---|---|---|
| 命题 1.9、推论 1.10 | 定理 1.4、1.7（经典） | 无条件 | 不排除 |
| 定理 1.12 | 384-1 定理 1.1 | 预印本定理 | 不排除 |
| 定理 2.1、2.2 | 382-2 定理 A.1，382-1，379-1，384-1 的方法 | 以预印本定理为前提 | 有限阶特征无极点 |
| 定理 3.1、3.2 | 385-4 定理 8.4、引理 9.6 | 以预印本定理为前提 | 有限阶特征无极点 |
| 定理 4.1、4.2、4.4 | 定理 1.12，三次 theta 矩估计 | 另设假设（有限阶 ERH） | 只讨论半平面 |
| 推论 4.3 | 定理 1.12，命题 1.9 型不等式 | 以预印本定理为前提 | 不排除 |
| 定理 5.2、5.4、推论 5.5 | 定理 1.14 | 另设假设（独立阶定理） | 排除 |
| 定理 6.1、6.2 | 385-4 第 5 至 7 节 | 以预印本定理为前提 | 不涉及 |
| 定理 7.2 至 7.4 | 经典延拓与函数方程，385-4 的局部规则 | 等价命题，不断言 $A_E$ | 判据能区分 |
| 定理 8.2 至 8.4 | 经典解析 | 无条件（预印本） | 不涉及 |
| 定理 8.5 | 382-2 定理 A.1，379-1 | 以预印本定理为前提 | 不涉及 |
| 定理 9.1 至 9.5 | 定理 1.12、2.1、5.4 对应的结论 | 以预印本或外部 Lean 结论为前提 | 不涉及 |
| 定理 9.6 | 无 | 无条件（预印本，Lean） | 不涉及 |
