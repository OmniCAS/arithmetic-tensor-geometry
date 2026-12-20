# 由 GapSVP 的经典困难性得到公钥加密

这篇预印本讨论公钥加密能基于多小近似因子的 GapSVP 经典困难性。预印本声称给出两个经典归约，把秩 $n$ 的 GapSVP 化到维数 $kn$、模数指数大小的判定 LWE，近似因子为 $\tilde{O}(kn\alpha^{-1/k})$，此前的经典归约是 $\tilde{O}(n/\alpha)$；由此 Regev 加密方案的安全性可基于近似因子 $n^{1+1/k+o(1)}$ 乃至 $n(\log n)^{3/2+\delta}$ 的 GapSVP。发布方是 Anthropic，署名 Claude，首页日期为 2026 年 11 月。同组的[第二篇](#/read/rel-lattice-svp-sis-lwe)与[第三篇](#/read/rel-lattice-dual-attack)处理量子归约。

## 问题与背景

**定义 1.1（规范化行列式，normalized determinant）。** 非零格 $U$ 的规范化行列式是 $\mathrm{nd}(U)=\det(U)^{1/\mathrm{rk}\, U}$。格 $L$ 的最小规范化行列式 $\mathrm{nd}_{\min}(L)$ 是 $\mathrm{nd}(U)$ 在 $L$ 的一切非零子格（各种秩）上的最小值，取到最小值的子格称为最稠密子格（densest sublattice）。由 Minkowski 第一定理，秩 $n$ 时 $\lambda_1(L)/\sqrt{n}\le\mathrm{nd}_{\min}(L)\le\lambda_1(L)$。

**定义 1.2（GapSVP 与判定 LWE）。** GapSVP$_\gamma$ 是承诺问题（promise problem）：给定满秩格 $L\subset\mathbb{Q}^n$ 的基与有理数 $d>0$，已知 $\lambda_1(L)\le d$ 或 $\lambda_1(L)>\gamma d$，判定是哪一种；概率算法要对每个输入以至少 $\frac{2}{3}$ 的概率答对。LWE$_{n',m,q,\alpha}$ 在这里是带取整高斯误差的平均情形判定问题：区分 $m$ 个样本 $(a,⟨a,s⟩+e)\in\mathbb{Z}_q^{n'}\times\mathbb{Z}_q$ 与 $m$ 个均匀对，误差 $e$ 是宽度 $\alpha q$ 的连续高斯取最近整数。无状态预言机（stateless oracle）对每次查询的回答只依赖于该查询，与此前的回答独立。

原文写到的此前结果：公钥加密可基于近似因子 $\tilde{O}(n^{1.5})$ 的 GapSVP 量子困难性（Regev）与 $\tilde{O}(n^2)$ 的经典困难性（Peikert）；两者都把近似因子 $\tilde{O}(n/\alpha)$ 的 GapSVP 化到维数 $n$ 的搜索 LWE，分别要求 $\alpha q>2\sqrt{n}$ 与 $q\ge2^{n/2}$，并已推广到判定版本。找更小近似因子的归约属于 Bennett 列出的公开问题 4.1。

## 主要结论

**定理 2.1（第二个归约，预印本定理 1.2）。** 对每个 $c\ge1$，存在常数 $C$ 与概率算法，满足：设整数 $n\ge3$、$q\ge2$、$k,m,p\ge1$，$0<\alpha<1$ 且 $\alpha^2$ 有理，$k,m,p,1/\alpha\le n^c$，$\alpha q\ge2^{n/2}$，令 $T_0=\ln n+\sqrt{k}\ln\ln n$。给定这些数、秩 $n$ 的格 $L\subset\mathbb{Q}^n$ 的基、有理数 $d>0$，以及一个在 LWE$_{kn,m,q,\alpha}$ 上优势至少 $1/p$ 的无状态预言机，算法以至少 $\frac{2}{3}$ 的概率判定下面两种情形中哪一种成立：

$$\lambda_1(L)\le d,\qquad \lambda_1(L)>C\sqrt{k}\,nT_0(T_0/\alpha)^{1/k}d.$$

运行时间为 $(n(\ln n)^k)^C$ 乘输入比特长度的多项式。

**定理 2.2（第一个归约，预印本定理 1.3）。** 条件同定理 2.1，但 $T_0=\ln n+\sqrt{k\ln n}$。对同样的输入与预言机，算法以至少 $\frac{2}{3}$ 的概率判定下面哪一种成立：

$$\mathrm{nd}_{\min}(L)\le d,\qquad \mathrm{nd}_{\min}(L)>C\sqrt{kn}\,T_0(T_0/\alpha)^{1/k}d.$$

运行时间为 $n^{Ck}$ 乘输入比特长度的多项式。

原文指出，在“是”的情形（$\lambda_1(L)\le d$ 或 $\mathrm{nd}_{\min}(L)\le d$）中，输出对每个无状态预言机都以至少 $\frac{2}{3}$ 的概率正确，不需要优势假设；$k=1$ 时近似因子在对数因子内回到 Peikert 等人的结果。

**推论 2.3（加密，预印本推论 1.4）。** 设 $c\ge1$。对 $n\ge4$ 取 $q=2^n$，整数 $k=k(n)\ge1$，$m=(kn+1)n+2n$，$\alpha=1/(8\lceil\log_2 n\rceil\sqrt{m})$，考虑维数 $kn$ 的 Regev 加密方案。若某个概率多项式时间对手对无穷多个 $n$ 以至少 $n^{-c}$ 的优势攻破其 IND-CPA 安全性，则存在常数 $C$ 与概率多项式时间算法，对这些 $n$ 中除有限个外的全部解：(a) $k$ 不依赖 $n$ 时，秩 $n$、近似因子 $Cn^{1+1/k}(\ln n)^{1+2/k}$ 的 GapSVP；(b) $k$ 是满足 $\lceil\log_2 n\rceil^k\le n^{c_0}$ 的最大整数（$c_0\ge1$ 为整数）时，近似因子 $Cn(\ln n)^{3/2+1/c_0}$ 的 GapSVP。$C$ 只依赖 $c$ 与 $k$ 或 $c_0$。

原文说明解密错误概率对大 $n$ 至多 $2e^{-\pi\lceil\log_2 n\rceil^2}$。结合 Brakerski 等人的模数换维数归约，原文还得到（推论 8.3）：对 $c,\delta>0$，存在维数 $n'=Θ(n^2\log n/\log\log n)$，使噪声率 $n^{-c}\le\beta<1$、模数 $2\sqrt{n}\,n'/\beta\le q'\le2^n$（含多项式模数）的判定 LWE 至少与近似因子 $n(\log n)^{3/2+\delta}$ 的 GapSVP 一样难，归约是概率多项式时间的经典归约。

## 证明思路

原文的概述略去常数、对数因子与 $\sqrt{k}$ 的幂；令 $d=1$，$\Lambda=L$，$K=\Lambda^*$。

1. **$k=1$ 的情形。** 与 Peikert 以及原文记为 CDLP13 的归约相近，它们运行 Goldreich–Goldwasser 协议。取点 $x$ 与以 $x$ 为均值的高斯向量 $X$，把对 $(y_0 \bmod qK,\ ⟨X+v,y_0⟩+\text{噪声} \bmod q)$ 交给预言机，$y_0$ 取自 $K$ 上的离散高斯，$v\in\Lambda/q\Lambda$ 均匀。若 $\mathrm{nd}_{\min}(\Lambda)\le1$，接受概率沿某个子空间不变；若 $\mathrm{nd}_{\min}(\Lambda)>\gamma$，这些对是 LWE 样本，接受概率随 $x$ 的范数变化。
2. **一个样本内宽度递减（新工具）。** 用宽度 $r$ 的高斯矩阵 $X$ 取以 $X^Ty_0$ 为中心的离散高斯 $y_1\in K$，并用随机分块上三角矩阵混合各块；分布只依赖 $X$ 模 $\Lambda\otimes K$。由 $\mathrm{nd}(\Gamma_0\otimes K)=\mathrm{nd}(\Gamma_0)\mathrm{nd}(K)$（$\Gamma_0$ 为最稠密子格），取 $r\approx1/\gamma$ 即可，$y_1$ 比 $y_0$ 窄约 $\sqrt{n}/\gamma$ 倍。$k$ 步后样本有 $kn+1$ 个分量，$\alpha\approx(\sqrt{n}/\gamma)^k$，即 $\gamma\approx\sqrt{n}\alpha^{-1/k}$。
3. **混合分布。** 这些样本不是 LWE 样本，所以归约估计 $k+2$ 个混合分布上的接受概率，找出预言机能区分的相邻一对。
4. **两个不变性。** 协方差取随机 Wishart 矩阵，回归系数矩阵是与 Schur 补独立的高斯矩阵（引理 2.8）；一种接受概率只依赖 $x^Tx$，另一种是 $\Lambda\otimes K$ 周期函数与高斯卷积的平均，在 $\mathrm{nd}_{\min}(\Lambda)\le1$ 时沿子空间不变。归约加噪声直到每个方向都敏感，删去噪声已近均匀的方向（换到子格），再比较这两个函数（第 5 节）。
5. **两种比较方式。** 第一个归约在 0 附近多点比较二阶导数，每降一层差值缩小 $n^{O(1)}$ 倍，时间 $n^{O(k)}$；第二个在算子范数与稳定秩都大的单点比较，每层只损失 $(\log n)^{O(1)}$。两者都在秩至多 $n^2$ 的格上引用 Regev–Stephens-Davidowitz 的反 Minkowski 定理（注记 1.5）。

原文说明模数是指数大小的，因为离散高斯样本用 LLL 约化基生成；推论 2.3 的公钥约 $k^2n^4$ 比特；有状态预言机与 SIVP 等搜索问题没有处理。

## 与算术张量几何的关系

在原文中搜索 tensor、asymptotic spectrum、price、adelic、height：tensor 只以格的张量积 $L\otimes L'$ 出现，用于规范化行列式的乘法性（第 2 步）和注记 7.17；其余各词没有出现。注记 7.17 提到 Bost 的问题：$\mathrm{nd}_{\min}$ 在格的张量积上是否可乘，以及数域上的类比（Bost–Chen 2013，Arakelov 几何中张量积的半稳定性）；原文说明 $\ln\mathrm{nd}_{\min}(L)$ 是 $L$ 的最小斜率。若该问题有肯定回答，第二个归约（定理 7.15）中的承诺 $\lambda_1(L)\le d$ 可换成 $\mathrm{nd}_{\min}(L)\le d$。这类张量积斜率问题属于本书[源流](#/read/genealogy)一章列出的背景之一，但原文的主定理不依赖它，也不引用张量价格、张量渐近谱的欧氏几何、阿代尔比较或谱高度。本书没有讲格密码的章节。

## 条件与核验

论文未经同行评审。定理本身不带猜想性假设，只有注记 7.17 以上述公开问题为条件。仓库说明页写明，四篇论文的 Lean 4 形式化由 AI 写成：本篇有 8 条主陈述、16 条进一步陈述，按印刷编号陈述，由 Comparator 检查，并在 Lean 内核与独立内核 nanoda 中重放，只依赖三条标准公理；所引用的已发表定理连同证明一并形式化。算法是量子 word RAM 的程序，时间按机器步数计，部分界与印刷的界相差对数因子；注记 7.17 与原文一样以公开问题为条件；Lean 陈述与正文的差别列在 docs/departures.md。陈述是否与论文一致由 AI 读者比对。工具钉在 Lean v4.34.1 与 Mathlib d13f23b7；这一目录暂未提交 Palomar，没有 formalization.yaml，仓库 CI 只在手动运行时检查它。我读到的公开材料没有提到仓库以外的第三方检查。

## 出处

Claude（Anthropic），*Public-key encryption from GapSVP within Õ(n), classically: an adaptive reduction to decision LWE in dimension kn with exponential modulus*，2026 年 11 月，[https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices)。
