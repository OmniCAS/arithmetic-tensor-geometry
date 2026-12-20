# 欧氏波方程的局部光滑估计

这篇稿件处理 Sogge 提出的波方程局部光滑猜想：对时间求平均后，波的 $L^p$ 范数需要初值的多少阶导数来控制。预印本声称在每个空间维数 $n\ge2$ 证明了这一猜想，并由此推出 Bochner–Riesz 猜想、Stein 平方函数的界、球面与锥面的 Fourier 限制估计，以及 Kakeya 与 Nikodym 极大猜想。稿件由 OpenAI 署名，日期为 2026 年 10 月 25 日。

## 问题与背景

**定义 1.1（半波传播子与记号，half-wave propagator）。** 在 $\mathbb{R}^n$ 上记 $|D|=\sqrt{-\Delta}$，半波传播子为 $U(T)=e^{-iT|D|}$。令 $I=[1,2]$，$J=(1-\Delta)^{1/2}$，临界指数 $p_c=2n/(n-1)$，并令

$$s_+(p)=\max\{0,\frac{n-1}{2}-\frac{n}{p}\}.$$

**定义 1.2（局部光滑猜想，local smoothing conjecture）。** 猜想断言：对 $n\ge2$、$2\le p<\infty$ 与每个 $\varepsilon>0$，$U(T)f$ 在 $\mathbb{R}^n\times I$ 上的 $L^p$ 范数被 $J^{s_+(p)+\varepsilon}f$ 的 $L^p$ 范数控制。固定一个非零时刻时，最优的 Sobolev 阶是 $(n-1)(1/2-1/p)$（Peral、Miyachi 与 Seeger–Sogge–Stein）。所以猜想的内容是：当 $p\ge p_c$ 时，对时间平均后可以比固定时刻多得小于 $1/p$ 的任意增益；当 $2<p<p_c$ 时，任意小的正正则性就够了。原文用聚焦波说明 $s_+(p)$ 不能再降低。

**此前的结果。** 原文的历史一节列出：Sogge 在二维对每个 $p>2$ 得到正的增益；Wolff 在平面上对 $p>74$ 得到小于 $1/p$ 的每个增益，Łaba 与 Wolff 推广到高维；Bourgain–Demeter 的锥解耦（decoupling）定理在每个维数对 $p\ge2(n+1)/(n-1)$ 给出这一增益；Heo、Nazarov 与 Seeger 对 $n\ge4$、$p>2(n-1)/(n-3)$ 得到恰好 $1/p$ 的增益；Guth、Wang 与 Zhang 在平面上达到临界指数 $p=4$。三维中，Gao、Liu、Miao 与 Xi 在 $n=p=3$ 得到小于 $2/9$ 的增益（猜想值为 $1/3$），Gan、He、Li 与 Wu 对 $p\ge10/3$ 得到差任意小损失的完整增益。

## 主要结论

**定理 2.1（欧氏局部光滑，预印本定理 1.1）。** 对 $n\ge2$、$2\le p<\infty$ 与 $\varepsilon>0$，

$$‖U(T)f‖_{L^p(\mathbb{R}^n\times I)}\le C_{n,p,\varepsilon}‖J^{s_+(p)+\varepsilon}f‖_{L^p(\mathbb{R}^n)}.$$

在 $p=2$ 时可取 $\varepsilon=0$。原文对复值 Schwartz 初值陈述，其余情形由稠密性得到。

**定理 2.2（临界环形估计，critical annular estimate，预印本定理 1.2）。** 设 $n\ge2$，$p=p_c$，$\varphi\in C_c^\infty(\mathbb{R}^n\setminus\{0\})$，对 $N\ge2$ 令 $P_N=\varphi(D/N)$。则

$$‖U(T)P_Nf‖_{L^p(\mathbb{R}^n\times I)}\le C_{n,\varphi}(\log(2+N))^{2/p}‖f‖_{L^p(\mathbb{R}^n)}.$$

原文指出，对一般初值，这里对数的最优幂介于 $1/p_c$ 与 $2/p_c$ 之间；加上任意正的角向正则性，幂 $1/p_c$ 就够了（附录中的角向端点定理）。

**推论 2.3（Fourier 分析中的推论，预印本第 9 至 12 节）。** 原文由定理 2.1 推出以下各条。

1. Bochner–Riesz 平均 $B_R^\alpha=(1-|D|^2/R^2)_+^\alpha$ 对 $1\le p\le\infty$ 与 $\alpha>\max\{0,n|1/p-1/2|-1/2\}$ 在 $L^p$ 上一致有界；对 $2\le p<\infty$，同样的阶给出对一切半径取上确界的极大函数的 $L^p$ 界。
2. Stein 平方函数（square function）在 $2\le p<\infty$、$\alpha>1/2+s_+(p)$ 时有猜想中的界。
3. 对 $1<a\le\infty$、$b<\infty$，只要 $b>2n/(n-1)$ 且 $b>(n+1)a'/(n-1)$（$a'$ 为共轭指数），单位球面的 Fourier 延拓（extension）算子从 $L^a$ 到 $L^b$ 有界；截断锥同样成立（推论 9.3）。由小帽的重标度得到紧抛物面的估计和 $n-1$ 维 Schrödinger 方程的局部光滑。
4. Kakeya 极大猜想：对 $0<\delta\le1$，在每个方向取单位长、半径 $\delta$ 的管上 $|f|$ 的最大平均值，这个算子从 $L^n(\mathbb{R}^n)$ 到 $L^n(S^{n-1})$ 的范数不超过 $C_n(\log(2/\delta))^{4/p_c}$（推论 9.1）。特别地，$\mathbb{R}^n$ 中在每个方向都含单位线段的集合，Hausdorff 维数等于 $n$。射影变换给出对应的 Nikodym 极大估计。

## 证明思路

1. **约化。** 定理 2.1 由定理 2.2 经插值与对各频率环求和得到（原文第 7 节）。定理 2.2 先在固定环面上、频率落在一个小方向帽内、$‖f‖_2=1$ 的初值上证明，最后去掉空间周期。记 $h=1/N$，$a=Kh$，$K$ 为固定的大常数。
2. **守恒流。** 沿光线做虚平移 $-i\ell(1,\omega)$，频率为 $\xi$ 的模被乘以 $\exp(-\ell|\xi||\omega-\xi/|\xi||^2/2)$，从而按方向过滤。利用对称一阶波方程组的二次通量，原文在物理变量和两个辅助时间变量 $\tau\in\mathbb{R}^2$ 上构造一个半正定张量，它的每个实列散度为零，时间分量仍能检测所选帽上的原波（第 2 节）。这里的张量是偏微分方程意义下的守恒流。
3. **四元数行列式方程。** 固定 $(T,\tau)$，在剩下变量组成的纤维上解四元数 Hermite Hessian 的 Dirichlet 问题 $\det H_{\mathrm{fib}}(\lambda|Φ|^2+u)=\lambda\mu$，$u$ 在边界为零，$\mu>0$ 是正则化流的时间分量，$Φ$ 是沿流保持不变的复标量，$\lambda>0$ 取得很大（附录中的周期 Dirichlet 定理保证解存在）。背景项 $\lambda|Φ|^2$ 只提供一个方向的曲率，于是在小球上 $\mu\ge m$ 迫使 $u$ 的深度不小于半径平方乘 $m^{1/(n-1)}$，$∫(-u)\mu$ 检测 $m^{n/(n-1)}$。$\mu$ 是波的平方，所以得到的指数是 $2n/(n-1)$。
4. **能量与通量。** 给 $∫(-u)\mu$ 加上一个仿照 Aubin–Mabuchi 能量的修正，使对 $(T,\tau)$ 求 Laplace 时整个行列式抵消，修正后的能量 $ℱ$ 与原积分可比。唯一的正贡献来自穿过纤维侧壁的波通量。在携带通量的边界部分，Gauss 衰减强于在内部恢复波范数的代价，得到 $2a\le s=|\tau|\le3$ 上的标量不等式 $\Delta_{T,\tau}ℱ\le Cs^{-2}e^{-cs/h}ℱ$（第 5 节）。
5. **比较圆周。** 把 $ℱ$ 在 $|\tau|=s$ 上的圆周平均从观测时刻 $1\le T\le2$、半径 $2a$ 传到半径 1，再传回初始时刻、半径 $4a$。平面上的径向调和函数是半径对数的仿射函数，每次传递损失一个对数的倒数，两次共损失 $(\log(2/h))^2$。另两步把能量与波的 $L^{p_c}$ 范数比较。取 $p$ 次方根并对有限个帽求和，得到定理 2.2 中的幂 $2/p$。

新的工具是第 2 至 4 步：正的无散度流、纤维上的四元数行列式方程和带修正项的能量。Dirichlet 问题的正则性引用 Caffarelli–Nirenberg–Spruck、Evans–Krylov 与 Gilbarg–Trudinger 中的经典估计。由定理 2.1 到推论 2.3 的各步沿用 Sogge、Tao、Nicola 以及 Beckner–Carbery–Semmes–Soria 和 Bourgain 的已知归约。

## 与算术张量几何的关系

没有关系。原文中的“张量”一词只指上面第 2 步的半正定守恒张量，以及所引 Serre 的补偿可积性估计中的正张量。原文没有出现张量价格、张量渐近谱、Strassen、阿代尔比较或谱高度。本书在[同期发布一览](#/read/releases)中把它归入“无关”一类。

## 条件与核验

稿件未经同行评审，以上结论都是预印本的声称。主定理除 $n\ge2$ 与所列指数范围外没有另设假设。部分推论引用 OpenAI 的其他预印本作为对照，例如三维球面限制估计与三维、四维 Kakeya 结果，它们不是主证明的前提。稿件目录的 README 只给出题名、日期与引用格式，没有提到 Lean 形式化。公开材料中没有提到第三方检查。

## 出处

OpenAI，*Local smoothing for the Euclidean wave equation*，2026 年 10 月 25 日，[https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf](https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf)。
