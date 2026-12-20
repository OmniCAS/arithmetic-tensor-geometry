# 对偶攻击的逆命题

这篇预印本问：如果一个电路能把模某个固定格的高斯噪声与均匀分布区分开，能否由它找到对偶格中的短向量。预印本声称可以，用量子算法能找到范数为 $\tilde{O}(\sqrt{n})/\tau$ 的非零对偶向量；由此得到从近似 SIVP 到 LWE 的量子归约，近似因子约为 $\alpha^{-1/2}$，此前已知的是 $1/\alpha$ 的量级。发布方是 Anthropic，署名 Claude，首页日期为 2026 年 11 月。它建立在同期的[配套论文](#/read/rel-lattice-svp-sis-lwe)之上，同组还有[第四篇](#/read/rel-lattice-pke)。

## 问题与背景

本页 $\log=\log_2$，$\ln$ 为自然对数，$C$ 表示常数，未注明依赖时为绝对常数。

**定义 1.1（格问题，lattice problems）。** 秩 $n$ 的格 $L=B\mathbb{Z}^n$ 由可逆矩阵 $B\in\mathbb{Q}^{n\times n}$ 给出，$L^*$ 是对偶格（dual lattice），$\lambda_1(L)$ 与 $\lambda_n(L)$ 是第一与第 $n$ 个逐次极小。近似因子 $\gamma\ge1$ 的 SVP$_\gamma$ 要求一个长度不超过 $\gamma\lambda_1(L)$ 的非零格向量；SIVP$_\gamma$（最短无关向量问题，shortest independent vectors problem）要求 $n$ 个线性无关、长度都不超过 $\gamma\lambda_n(L)$ 的格向量。

**定义 1.2（LWE，learning with errors）。** LWE$_{k,m,q,\alpha}$ 的实例由 $m$ 个独立样本 $(a_i,b_i)\in\mathbb{Z}_q^k\times\mathbb{R}/\mathbb{Z}$ 组成，$a_i$ 均匀，$b_i=⟨a_i,s⟩/q+e_i \bmod 1$，误差 $e_i$ 是宽度 $\alpha$ 的连续高斯（标准差 $\alpha/\sqrt{2\pi}$）。$k$ 是维数，$q$ 是模数，$\alpha$ 是噪声率。$\delta$ 求解器在均匀秘密上以至少 $\delta$ 的概率输出秘密 $s$；$\delta$ 区分器对 LWE 样本与均匀样本的接受概率之差至少为 $\delta$。

对偶攻击（dual attack）的出发点是：非零向量 $d\in L^*$ 给出一个区分器，区分模 $L$ 的宽度 $\tau$ 的高斯噪声与均匀分布，优势约为 $\frac{1}{2}e^{-\pi\tau^2‖d‖^2}$；反过来，除非 $L^*$ 有范数不超过 $\sqrt{n}/\tau$ 的非零向量，这一噪声与均匀分布的统计距离不超过 $2^{-n}$（Micciancio–Regev）。原文写到的此前结果：从 SIVP 或 GapSVP 到 LWE 的归约，近似因子都是 $1/\alpha$ 乘多项式因子，适用的秩到 $k$（Regev，Peikert–Regev–Stephens-Davidowitz），或到约 $k\log q/\log(1/\alpha)$（Brakerski 等人，以及原文记为 GINX16 的工作）。

## 主要结论

区分器是不带量子建议（quantum advice）的电路。下面的“相干使用”指归约在更大的量子电路中调用去掉测量的电路及其逆。

**定理 2.1（由区分器得对偶短向量，预印本定理 A）。** 存在绝对常数 $C$ 与量子算法，满足：设 $L=B\mathbb{Z}^n$，$B\in\mathbb{Q}^{n\times n}$ 可逆，$\tau^2>0$ 与 $0<\delta\le1$ 为有理数，$D$ 是 $p$ 比特精度的区分器（输入是网格 $(2^{-p}\mathbb{Z}/\mathbb{Z})^n$ 中按基 $B$ 的坐标），在宽度 $\tau$ 处的优势至少为 $\delta$。输入 $(B,\tau^2,\delta,p,D)$，算法以至少 $\frac{1}{2}$ 的概率返回 $d\in L^*\setminus\{0\}$，满足

$$‖d‖\le \frac{C\sqrt{n}\log(2n/\delta)}{\tau}.$$

相干调用 $D$ 的次数至多 $Cn^7\delta^{-1}\log^3(2n/\delta)$，运行时间至多为 $\delta^{-1}$ 乘 $D$ 的规模乘 $n$、$p$ 与 $(B,\tau^2,\delta)$ 比特长度的多项式；这两个界对任意 $p$ 比特精度的区分器都成立。

原文指出逆方向只到 $O(\sqrt{\log n})/\tau$，两者差 $\sqrt{n}$ 量级；对任意接受函数，$\sqrt{n}$ 不可去掉（命题 13.1）。

**定理 2.2（从近似 SIVP 到 LWE 的量子归约，预印本定理 B）。** 对每个 $\xi\in[1,2)$，存在常数 $C$ 与量子算法，满足：设 $k,m\ge1$、$n\ge2$ 为整数，$q=2^{\ell_q}$，$\alpha\in(0,1)$ 与 $\delta\in(0,1]$ 为有理数，$\ell_\delta=\ln(nm/\delta)$，$Q=Cn^{5/2}\sqrt{\ell_\delta\ln n}$，并设

$$\alpha q\ge Q,\qquad n\le \xi\left(\frac{k\ell_q}{\log(Q/\alpha)}-C\sqrt{n}\right).$$

给定 LWE$_{k,m,q,\alpha}$ 的 $\delta$ 求解器或 $\delta$ 区分器（不带量子建议的电路，相干使用），算法以至少 $1-2^{-n}$ 的概率解秩 $n$ 的 SIVP$_\gamma$，$\gamma=Cn^{5/4}\sqrt{\ell_\delta}\,\alpha^{-1/2}$。$\xi$ 固定时运行时间是 $n$、$m$、$1/\delta$、$\ell_q$、电路规模与输入比特长度的多项式。

**定理 2.3（从搜索 LWE 到近似 SIVP，预印本定理 C）。** 存在绝对常数 $C$ 与经典多项式时间算法，满足：设整数 $N\ge C$，$1\le k\le\frac{3}{4}N$，$q\ge2$，$q^{k/N}\ge C\sqrt{N}$，$\log q\le 2^N$，$\alpha>0$，$\gamma\ge1$，$\epsilon\in(0,1)$，且

$$\frac{1}{\alpha}\ge C\gamma\sqrt{N\ln(N/\epsilon)}\ q^{k/N}.$$

给定秘密任意的 LWE$_{k,N,q,\alpha}$ 实例（$b_i$ 至少保留 $\log(CN/\alpha)$ 位二进制）以及 $q$ 元格 $Λ^⊥(A)=\{z\in\mathbb{Z}^N: Az=0\}$ 的一个 SIVP$_\gamma$ 解，其中 $A$ 的列是 $a_i$，且该解在给定 $A$ 时与误差条件独立，算法求出秘密，失败概率至多 $\epsilon+2^{-N/8}$。

**定理 2.4（秩为 $k\ell_q/\ell_\alpha$ 量级时的等价，预印本定理 20.1）。** 对每个 $K\ge1$ 与 $\epsilon\in(0,1)$ 存在常数 $C$：设整数 $k\ge2$、$1\le m\le k^K$，$q=2^{\ell_q}$，$\alpha\in(0,1)$ 与 $\delta\in[k^{-K},1]$ 为有理数，$\ell_\alpha=\log(1/\alpha)\ge C\log k$，$\ell_\alpha+C\log k\le\ell_q\le k^K$；令 $N_*=2k\ell_q/\ell_\alpha$，$\vartheta=\ell_\alpha^2/(4k\ell_q)$，整数 $n$ 满足 $N_*/K\le n\le KN_*$。则 (a) LWE$_{k,m,q,\alpha}$ 的 $\delta$ 求解器或区分器给出以至少 $1-2^{-n}$ 的概率解秩 $n$ 的 SIVP（近似因子 $2^{(1+\epsilon)\vartheta n}$）的量子算法；(b) 秩 $n$、近似因子 $2^{(1-\epsilon)\vartheta n}$ 的 SIVP 求解器给出 LWE$_{k,\lceil N_*\rceil,q,\alpha}$ 的量子 $\frac{1}{2}$ 求解器；(c) 给出不同参数的 LWE 之间的归约。原文说明 $2^\vartheta$ 正是估计基本对偶攻击成功所需的根 Hermite 因子。

原文另由定理 2.1 推出：Regev 的 LWE 密码体制在 Regev 参数下的 IND-CPA 安全性可基于搜索 CVP（近似因子 $\tilde{O}(n^{3/2})$）的最坏情形量子困难性（推论 12.1）。

## 证明思路

1. **秩一更新与平移（第 7 节）。** 沿向量 $\zeta$ 加一维高斯噪声，噪声协方差加上 $\zeta\zeta^T$ 的倍数；对目标 $t=\lambda+u$ 查询 $jt+z$ 等于把噪声中心平移 $ju$。定理 7.3 把前者引起的接受概率变化写成某个函数均值关于中心的梯度与 $\zeta$ 的内积，每个函数值是一次查询所得符号的期望。
2. **预处理（第 8 节）。** 在环面的商上维护高斯测度（子格 $L'\subseteq L^*$ 与范数 $‖\cdot‖_\Gamma$）。梯度小时沿 $\zeta$ 加噪声（$\det\Gamma$ 约乘 $3/2$），否则记录梯度；每次更新后做 LLL 约化并删去 Gram–Schmidt 长度过大的末向量。势函数论证给出至多 $O(n^2)$ 次更新。
3. **译码（第 9、10 节）。** 用外推的中心差分估计梯度，外推权由有限 Blaschke 乘积给出（引理 9.2）；误差要求 $J$ 取 $\log(2n/\delta)$ 量级，这就是定理 2.1 中对数因子的来源。最小二乘得到误差向量的近似，迭代 $O(n)$ 次后取整。
4. **量子步。** 由译码算法构造译码器，套用配套论文中的 Regev 量子步（其中以译码器成功概率给出对偶高斯质量的上界，代替原来对对偶格第一极小的假设），得到 $L'$ 上的离散高斯样本；Banaszczyk 尾界说明样本短，$\det\Gamma$ 的界说明它以常数概率非零。只有这一步需要量子计算（定理 5.1）。
5. **定理 2.2。** 照 Regev 的经典步与 Kannan 嵌入构造类似 LWE 的样本，用定理 2.1 得到“$n$ 个短的无关向量，或一个短对偶向量”（定理 16.3）；配套论文的推论 4.4 把近似 SIVP 化到扰动的 Haar 随机格，对这类格从离散高斯样本构造所需的基（第 17 节）；对秩归纳，每步把范围扩大常数倍（第 18 节）。
6. **定理 2.3 与 2.4。** 定理 2.3 是 Peikert 的求逆算法，以 SIVP 解为陷门，用 Babai 舍入。定理 2.4 交替使用定理 2.2 与 2.3：一次复合把 $(\log\gamma)/N$ 乘以 $x^2/(2x-1)$，它与 1 只差 $x-1$ 的二阶项（引理 20.3）。

原文说明这些运行时间是高次多项式，对具体参数没有意义。

## 与算术张量几何的关系

在原文中搜索 tensor、asymptotic spectrum、price、adelic、height：tensor 只出现在把量子建议态取若干份张量积的引理 2.4 中，其余各词没有出现。原文不引用张量价格、张量渐近谱的欧氏几何、阿代尔比较或谱高度，与本书没有关系。本书没有讲格密码的章节。

## 条件与核验

论文未经同行评审。原文的假设已写进上面的定理；带量子建议的电路与 Module-LWE 的情形原文没有处理。仓库说明页写明，四篇论文的 Lean 4 形式化由 AI 写成：本篇有 19 条主陈述、35 条进一步陈述，按印刷编号陈述，由 Comparator 检查，并在 Lean 内核与独立内核 nanoda 中重放，只依赖三条标准公理；所引用的已发表定理连同证明一并形式化。算法是量子 word RAM 的程序，时间按机器步数计，因此部分界与印刷的界相差对数因子；原文只引用而未给出的子程序换成仓库自己的实现；Lean 陈述与正文的差别列在 docs/departures.md。陈述是否与论文一致由 AI 读者比对。工具钉在 Lean v4.34.1 与 Mathlib d13f23b7；这一目录暂未提交 Palomar，没有 formalization.yaml，仓库 CI 只在手动运行时检查它。说明页还写明这些结果是渐近的，对 ML-KEM 与 ML-DSA 的参数不实用。我读到的公开材料没有提到仓库以外的第三方检查。

## 出处

Claude（Anthropic），*A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates*，2026 年 11 月，[https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices)。
