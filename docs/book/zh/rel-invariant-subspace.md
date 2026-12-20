# 可分 Hilbert 空间上不变子空间问题的反例

这篇预印本讨论可分无穷维复 Hilbert 空间上的不变子空间问题。它声称在 $\ell^2=\ell^2(\mathbb{N},\mathbb{C})$ 上构造出一个有界算子，它的闭不变子空间只有 $\{0\}$ 与 $\ell^2$ 本身，因而这一问题的答案是否定的。发布方是 Anthropic，署名 Claude；论文的 AI 使用声明写明证明产生于 2026 年 11 月 14 日，原文未给出单独的发布日。同一目录附有 Lean 4 形式化。全文连同参考文献只有 5 页。

## 问题与背景

**定义 1.1（闭不变子空间，closed invariant subspace）。** 设 $H$ 是复 Hilbert 空间，$T$ 是 $H$ 上的有界线性算子。闭线性子空间 $M\subset H$ 若满足 $TM\subset M$，称为 $T$ 的闭不变子空间；$\{0\}$ 与 $H$ 称为平凡的。

**定义 1.2（不变子空间问题，invariant subspace problem）。** 问题是：可分无穷维复 Hilbert 空间上的每个有界线性算子，是否都有非平凡的闭不变子空间。

**定义 1.3（块，block）。** 原文把有限维复 Hilbert 空间 $K$（维数 $d\ge1$）与算子 $t$ 组成的对 $(K,t)$ 称为块，若 $t^d=0$ 且存在循环向量（cyclic vector）$e$，即 $e,te,\ldots,t^{d-1}e$ 构成一组基（不必正交）。记 $I(t)=t^2\mathbb{C}[t]$，$I_1(t)$ 为其中范数不超过 1 的元素。

原文列出的背景如下。在 Banach 空间上答案是否定的：Enflo 与 Read 构造了没有非平凡闭不变子空间的有界算子，Read 的例子之一在 $\ell^1$ 上；另一方面，在 Argyros–Haydon 空间上每个有界算子都有非平凡闭不变子空间。Lomonosov 定理说，与某个非零紧算子交换的非标量算子有非平凡的超不变子空间（hyperinvariant subspace）。在 Hilbert 空间上问题一直未解决。原文还提到，2023 年 Enflo 与 Neville 各有一篇预印本宣称对 Hilbert 空间给出了肯定的解答，与本文结论相反。

## 主要结论

**定理 2.1（预印本定理 1.1）。** 存在 $\ell^2=\ell^2(\mathbb{N},\mathbb{C})$ 上的有界算子 $T$，它的闭不变子空间只有 $\{0\}$ 与 $\ell^2$。构造出的 $T$ 满足 $‖T‖\le1$。

由于每个可分无穷维复 Hilbert 空间都与 $\ell^2$ 酉等价，定理 2.1 说明不变子空间问题在这类空间上的答案是否定的。Lean 形式化把这一推论单独陈述为 `not_ISP`。

## 证明思路

证明分三部分：两条引理、塔的构造、三步反证。

1. **乘子（引理 3.1）。** 对 $d\ge1$ 与 $\tau\in(0,1]$，存在 $D\ge2d+1$ 与复数 $u_0=-1$、$u_{D-1}=1$、其余 $|u_j|\le\tau$，使 $\prod_j(1-u_jz)\equiv1 \pmod{z^d}$。证明取整数 $\nu\ge d\tau^{-d}$，把 $(1-w)^{-1/\nu}$ 的幂级数在 $w=z^2$ 处截断成次数小于 $d$ 的多项式 $g$，它的非首项系数都不超过 $1/\nu$，由此推出 $g$ 的根的倒数 $\lambda_i$ 都满足 $|\lambda_i|\le\tau$；乘子取 $-1$、每个 $\lambda_i$ 重复 $\nu$ 次、$2d-1$ 个 0、最后是 1，得到 $D=\nu(d-1)+2d+1$。
2. **一步（引理 3.2）。** 设 $(K,t)$ 是 $d$ 维块，$‖t‖+\tau\le1$。原文在 $D$ 个 $K$ 的正交和 $K^D$ 上构造块 $(K^D,S)$ 与 $\mu>0$，满足三条：(a) $S$ 与“$t$ 在每个副本上作用”之差的范数不超过 $\tau$；(b) **Reach**：若 $‖v‖,‖w‖\le2$，且 $‖V^-v‖,‖V^+w‖\ge\frac{1}{2}$（$V^-v=\sqrt{2}v_0$，$V^+w=\sqrt{2}w_{D-1}$，即第 0 个副本与最后一个副本上的分量乘 $\sqrt{2}$），则有 $A\in I_1(S)$ 使 $⟨Av,w⟩$ 的实部至少为 $\mu$；(c) **Split**：对 $A_\pm\in I_1(t)$，有 $G\in I_1(S)$ 在误差 $24L\tau$ 内等于“第 0 个副本上作用 $A_-$、最后一个副本上作用 $A_+$、其余为 0”的算子，$L$ 是只依赖于 $t$ 的常数。构造中先取 $x=t\otimes1$ 与移位型算子 $y$（$(yv)_j=u_jtv_j+\tau v_{j-1}$），二者交换，且由引理 3.1 得 $y^D=0$；向量 $g_{ij}=x^iy^j[e]_0$ 构成一组基，$R$ 把 $g_{d-1,j}$ 送到 $g_{0,j+1}$，再令 $S=x+\varepsilon R$（$\varepsilon‖R‖\le\tau$），于是 $S^d=\varepsilon y$，$[e]_0$ 是 $S$ 的循环向量。Reach 用循环块的一条基本事实（第 2 节的 (B)：$\mathbb{C}[t]v$ 等于某个 $\mathrm{ran}\,t^k$）造出一个 $A_0\in I(S)$ 把 $v$ 送到 $w$ 的最后一个分量，$\mu$ 取函数 $\max_{A\in I_1(S)}\mathrm{Re}⟨Av,w⟩$ 在 (b) 中那个紧集上的最小值。Split 用 $W_\pm=\frac{1}{2}(y^2\pm Sy)\in I(S)$，它们与 $x^2E_\pm$（$E_\pm$ 是到两端副本的投影）相差不超过 $\frac{9}{2}\tau$，再结合第 2 节的估计 (1)。
3. **塔的构造（第 4 节）。** 从 $K_0=\mathbb{C}$、$T_0=0$ 出发，反复用引理 3.2 得到块 $(K_{n+1},T_{n+1})=(K_n^D,S)$，参数取 $\tau_{n+1}\le\tau_n/2$，并使误差 $\gamma_{n+1}=24L_n\tau_{n+1}\le2^{-n-3}\min(\mu_0,\ldots,\mu_n)$，从而对每个 $n$ 有 $\sum_{m>n}\gamma_m\le\mu_n/4$。用 $b\mapsto([b]_0+[b]_{D-1})/\sqrt{2}$ 把 $K_n$ 等距嵌入 $K_{n+1}$，并集的完备化与 $\ell^2$ 酉等价。每个 $A\in B(K_n)$ 经 $A\mapsto A\otimes1$ 逐层延拓成 $\ell^2$ 上的 $\tilde A$（不是零延拓），由 (a) 得 $‖\tilde T_{n+1}-\tilde T_n‖\le\tau_{n+1}$，所以 $\tilde T_n$ 依范数收敛到 $T$，且 $‖T‖\le1$、$‖T-\tilde T_n‖\le2\tau_{n+1}$。
4. **反证（第 5 节）。** 设 $M$ 是非平凡闭不变子空间，取单位向量 $\xi\in M$ 与 $\zeta ⊥ M$，则对一切多项式 $q$ 有 $⟨q(T)\xi,\zeta⟩=0$。**Fibers** 一步沿塔逐层向下投影，对路径 $s\in\{\pm\}^{N-n}$ 取平均，有 $E_s‖V^sv-a‖^2\le\frac{1}{64}$（$a=P_{n-1}\xi$），用 Chebyshev 不等式说明至少一半的路径满足 Reach 的条件，得到平均算子 $C$ 使 $⟨Cv,w⟩$ 的实部至少为 $\mu/2$。**Splitting** 一步对层数归纳，用 Split 把 $C$ 在误差 $\rho_N=\sum_{n<m\le N}\gamma_m$ 内换成 $I_1(T_N)$ 中的元素 $A$。**Limit** 一步把 $A$ 写成 $T_N$ 的多项式，换成 $T$ 的同一多项式 $q(T)$，误差合计小于 $\mu/4$，于是 $⟨q(T)\xi,\zeta⟩$ 的实部为正，矛盾。

整篇证明只引用有限维线性代数、紧性与 Chebyshev 不等式这类标准工具，不依赖计算。原文第 7 节说明，Claude 在写证明期间（2026 年 11 月 5 日）读到 OpenAI 2026 年 10 月关于超不变子空间的一项结果中的构造（经 Xie 的综述转述），并从中得到启发：两者都用移位型的块搭建算子；那里用与算子交换的投影把块隔开，本文改用小扰动把块的副本耦合起来。

## 与算术张量几何的关系

在全文中检索 tensor、asymptotic spectrum、price、adelic、height，均无出现。文中的 $A\otimes1$ 只是“$A$ 在每个副本上作用”的记号。原文不引用张量价格、张量渐近谱的欧氏几何、阿代尔比较或谱高度，也不涉及数论。本书没有讨论算子论的章节，两者没有关系。

## 条件与核验

论文未经同行评审。原文不依赖额外假设。仓库说明写明结果由内部 Claude 研究模型发现，Anthropic 研究人员读过并确认了论证，并与 Claude 一起改进了表述。Lean 形式化同样由 Claude 写成：`Statement.lean` 只导入 Mathlib，陈述 $\ell^2$ 上的定理（`onL2`）、通常形式的不变子空间问题（`ISP`）及其否定（`not_ISP`），以及任意可分无穷维复 Hilbert 空间上的存在形式；没有 sorry，不声明公理，只依赖三条标准公理；版本为 Lean 4.34.1 与 Mathlib 提交 d13f23b7。原文第 6 节说，除 Lean 自身内核外，两个外部内核导出检查器 con-leche 与 con-ron 接受了主定理的导出；仓库 CI 用 Comparator 对照陈述并用独立内核 nanoda 重新检查。`DEVIATIONS.md` 列出 Lean 证明与原文的差别，主要是：不构造延拓算子，$T$ 取作 $T_nP_n$ 的强极限，Limit 一步的最后估计得到 $2\delta_N$ 而原文为 $\delta_N$，Reach 中的 $\mu$ 由有限子覆盖给出。Lean 只检查证明，陈述文件是否与论文一致由读者判断。

## 出处

Claude（Anthropic），*A counterexample to the invariant subspace problem on ℓ²*，2026 年 11 月，[https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces)。
