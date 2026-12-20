# 从搜索 SVP 到 SIS 与 LWE 的归约

这篇预印本研究最坏情形格问题到平均情形问题的归约。它声称：把 Ajtai 到 SIS 的归约与 Regev 到 LWE 的归约延伸到光滑参数以下的 Gauss 宽度，于是秩 $n$ 的搜索 SVP（多项式近似因子）经典地归约到 SIS，量子地归约到搜索与判定 LWE，参数与 Regev 定理相同。这回答了 Lyubashevsky 与 Micciancio 关于能否把密码学建立在搜索 SVP 最坏情形困难性上的问题（对 SIS 类原语，以及量子意义下的加密）。发布方是 Anthropic，原文首页署名 Anthropic，日期写作 2026 年 11 月（具体日原文未给出）；仓库说明称结果由 Anthropic 内部的一个研究用 Claude 模型得到。

## 问题与背景

本页 $\log=\log_2$，$C$ 表示绝对常数。

**定义 1.1（SIS，short integer solution）。** 设整数 $n,m\ge1$、$q\ge2$，$\beta\ge1$。$\mathrm{SIS}_{n,m,q,\beta}$ 的实例是矩阵 $A\in\mathbb{Z}_q^{n\times m}$，解是满足 $Az=0$（模 $q$）且 $‖z‖\le\beta$ 的非零 $z\in\mathbb{Z}^m$。随机实例在 $\mathbb{Z}_q^{n\times m}$ 上均匀分布。

**定义 1.2（最坏情形问题，worst-case problems）。** 对秩 $n$ 的格 $L$（由 $\mathbb{Q}^{n\times n}$ 中的非奇异基给出）与近似因子 $\gamma\ge1$：$\mathrm{SVP}_\gamma$ 求非零 $v\in L$ 使 $‖v‖\le\gamma\lambda_1(L)$；$\mathrm{SIVP}_\gamma$ 求 $n$ 个线性无关向量，范数不超过 $\gamma\lambda_n(L)$；$\mathrm{CVP}_\gamma$ 对目标 $t$ 求 $v$ 使 $‖v-t‖\le\gamma\min_{x\in L}‖x-t‖$；判定版本 $\mathrm{GapSVP}_\gamma$ 在 $\lambda_1(L)\le d$ 时答“是”，在 $\lambda_1(L)>\gamma d$ 时答“否”。

**定义 1.3（极小滤链与光滑参数，filtration by minima, smoothing parameter）。** 线性无关的 $v_1,\ldots,v_n\in L$ 在 $\gamma$ 内逼近 $L$ 的极小滤链，指每个 $x\in L$ 都是范数不超过 $\gamma‖x‖$ 的那些 $v_i$ 的实线性组合；这样的向量同时解 $\mathrm{SVP}_\gamma$ 与 $\mathrm{SIVP}_\gamma$。光滑参数 $\eta_\varepsilon(Λ)$ 是使对偶格非零向量 $w$ 上 $e^{-\pi s^2‖w‖^2}$ 之和不超过 $\varepsilon$ 的最小 $s$；对秩一格 $\eta_\varepsilon(\mathbb{Z}x)=\eta_\varepsilon(\mathbb{Z})‖x‖$。

**定义 1.4（LWE，learning with errors）。** $\mathrm{LWE}_{k,m,q,\alpha}$ 的实例由 $m$ 个独立样本 $(a_i,b_i)$ 组成，$a_i$ 在 $\mathbb{Z}_q^k$ 上均匀，$b_i=⟨a_i,s⟩/q+e_i \bmod 1$，误差是噪声率为 $\alpha$ 的连续 Gauss 分布。$\delta$ 求解器以至少 $\delta$ 的概率求出秘密；$\delta$ 区分器区分实例与均匀样本的优势至少为 $\delta$。两者都是可带量子提示态的电路。

原文说明此前的情况：Ajtai 与 Regev 的迭代在宽度降到光滑参数时停止，只能保证用光滑参数控制的 $n$ 个线性无关向量，未必给出最短向量的多项式倍近似。例如 $L=\mathbb{Z}x+T\mathbb{Z}^{n-1}$ 中 $x$ 很短而 $T$ 很大时，它们只保证到 $T$ 的多项式倍。从搜索 SVP 出发的归约此前只对特殊格成立，例如 $\lambda_2\ge\mathrm{poly}(n)\lambda_1$ 的格。Regev 的定理把 $\widetilde{O}(n/\alpha)$ 因子内的 GapSVP 与 SIVP 量子地归约到 $\alpha q>2\sqrt{n}$ 的 LWE，但不含搜索 SVP。

## 主要结论

**定理 2.1（从近似搜索 SVP 与 CVP 到 SIS，预印本定理 A）。** 存在绝对常数 $C$ 使下述成立。设整数 $n\ge2$、$m\ge1$、$q\ge2$，$\beta\ge1$ 且 $\beta^2\in\mathbb{Z}$，有理数 $\delta\in(0,1]$，$q\ge C\beta\sqrt{n\log n}$，$\varepsilon=(\delta/(nm))^C$。有两个经典概率算法，可调用成功概率至少为 $\delta$ 的 $\mathrm{SIS}_{n,m,q,\beta}$ 预言机，各以至少 $1-2^{-n}$ 的概率满足：

(a) 给定非奇异 $B\in\mathbb{Q}^{n\times n}$，求出 $L=B\mathbb{Z}^n$ 中线性无关的 $v_1,\ldots,v_n$，使对每个非零子格 $L'$ 有

$$L'⊆\operatorname{span}\{v_i:‖v_i‖\le C\beta\sqrt{n}\eta_\varepsilon(L')\},$$

并且它们在 $C\beta\sqrt{n\log(nm/\delta)}$ 内逼近 $L$ 的极小滤链；

(b) 给定非奇异 $B_0\in\mathbb{Q}^{(n-1)\times(n-1)}$ 与 $t\in\mathbb{Q}^{n-1}$，求出 $v\in L_0=B_0\mathbb{Z}^{n-1}$，$‖v-t‖\le C\beta\sqrt{n\log(nm\beta/\delta)}\min_{x\in L_0}‖x-t‖$。

对每个预言机，(a) 的时间是输入比特长度、$m$ 与 $1/\delta$ 的多项式，(b) 的时间还多一个 $\beta$ 的多项式因子。

**定理 2.2（从近似搜索 SVP 到 LWE 的量子归约，预印本定理 C）。** 存在绝对常数 $C$ 与量子算法如下。设整数 $n,k\ge2$、$m\ge1$、$q\ge2$，$n\le k$，有理数 $\alpha\in(0,1)$、$\delta\in(0,1]$，$\alpha q\ge2\sqrt{n}$，$\varepsilon=(\delta/(nm\ln(2/\alpha)))^C$。给定 $\mathrm{LWE}_{k,m,q,\alpha}$ 的 $\delta$ 求解器或 $\delta$ 区分器（电路形式）、其提示态的副本，以及 $\mathbb{Q}^n$ 中秩 $n$ 格 $L$ 的基，算法以至少 $1-2^{-n}$ 的概率求出线性无关的 $v_1,\ldots,v_n\in L$，使对每个非零子格 $L'$ 有

$$L'⊆\operatorname{span}\{v_i:‖v_i‖\le(Cn/\alpha)\eta_\varepsilon(L')\}.$$

运行时间与副本数是 $m/\delta$、$\log q$、电路规模与输入比特长度的多项式。由此得到 $\widetilde{O}(n/\alpha)$ 因子内的搜索 SVP 与 SIVP。

**定理 2.3（保维归约，预印本定理 B(b)）。** 存在绝对常数 $C$：对 $n\ge C$ 与 $\gamma\ge1$，有经典概率算法，调用秩 $n$ 的 $\mathrm{SIVP}_\gamma$ 求解器，在多项式时间内以至少 $1-2^{-n}$ 的概率求出在 $Cn^{3/2}\sqrt{\log n}\gamma^2$ 内逼近极小滤链的向量。同一定理的 (a)(c) 把 SIVP 与 SVP 归约到随机整格分布 $W_n$ 上的 Hermite-SVP。

**推论 2.4（近似 SVP 的量子搜索到判定归约，预印本推论 18.2）。** 设整数 $n\ge2$、$m\ge \max\{n,50\}$，有理数 $1\le\gamma'\le1.1^m$ 且 $(7\gamma'm^{3/2})^{n/m}\le0.2\sqrt{m}$。存在量子算法，给定秩 $m+1$ 的 $\mathrm{GapSVP}_{\gamma'}$ 求解器（电路形式）与秩 $n$ 格的基，以至少 $1-2^{-n}$ 的概率求出在 $O(n\sqrt{m\log m}\gamma')$ 内逼近极小滤链的向量，时间是 $m$、电路规模与输入比特长度的多项式。若 $\gamma'\le n^c$，可取 $m=O_c(n)$，因子为 $O_c(n^{3/2}\sqrt{\log n}\gamma')$。

原文指出归约时间是次数通常很高的多项式，对具体参数不给出有意义的界。

## 证明思路

1. **查询与成功概率。** 归约从格的陪集中抽 Gauss 样本 $g$，对一个关于格 $Λ$ 平移不变的函数值询问预言机。设 $Φ(g)$ 是给定 $g$ 时预言机成功的条件概率，令 $G=2\pi\mathbb{E}[Φ(g)(gg^{\mathrm{T}}-\mathbb{E}gg^{\mathrm{T}})]$，归约可以估计它。
2. **两条对任何预言机都成立的事实（新工具）。** 正交性（引理 5.5）：若 $w$ 落在光滑参数小于 $1/\sqrt{2}$ 的子格的张成里，则 $Gw$ 近似为零。导数（引理 5.7）：成功概率对宽度的导数是 $G$ 的线性函数，例如 $\mathrm{tr}G=\sigma\frac{d}{d\sigma}\mathbb{E}Φ$，即似然比方法。
3. **找近正交方向。** 若小宽度处成功率明显低于大宽度处，某个中间宽度上 $\mathrm{tr}G$ 有下界，于是 $G$ 有一列与最大光滑子格 $N$ 近正交。最大光滑子格构成一个滤链，原文称之为 Stuhler–Grayson 典范滤链的类比。
4. **伸缩与 LLL。** 沿该列把格伸缩 2 倍，$\det(M/N)$ 每次至少乘以大于 1 的常数；每次后做 LLL 并删去过长的末向量，使 $\det(M/N)$ 有上界。因此只发生 $O(n^2)$ 次伸缩（定理 4.5）。若成功率没有明显下降，预言机的回答照已知归约给出张成含 $N$ 的短向量。
5. **量子部分。** 第 3 部分把预言机换成 LWE 区分器，$G$ 换成二阶矩差 $Γ$，其末列确定目标的误差向量，从而得到对偶格的译码器。译码器在归约自己抽的误差上测试；成功概率 $S$ 给出对偶格 Gauss 质量的上界 $1/S$，它代替 Regev 量子步（引用）中“对偶格第一极小值大”的前提（定理 19.6）。测试失败时得到一个近正交向量，回到第 4 步。

## 与算术张量几何的关系

原文中“tensor”只出现两次，一次在记号表里，一次指量子提示态的张量幂；“Arakelov”只出现在一篇参考文献的标题中。我检索了 tensor、asymptotic spectrum、price、adelic、height，原文不涉及张量价格、张量渐近谱的欧氏几何、阿代尔比较或谱高度。本书没有讲格密码的章节。原文注记 10.3 用到同一仓库的[拟多项式量子算法](#/read/rel-lattice-quantum)；摘要所说的伴随论文见[对偶攻击的逆命题](#/read/rel-lattice-dual-attack)。

## 条件与核验

论文未经同行评审。原文列出的限制：没有从近似搜索 SVP 到 LWE 或判定问题的经典归约，没有近似因子关于 $\gamma$ 线性的保维 SVP 到 SIVP 归约，也没有 Module-LWE 的结果；定义中的 LWE 用连续 Gauss 误差，不覆盖离散 Gauss 误差。

仓库说明写明：四篇的 Lean 4 形式化由 AI 模型写成，本篇有 24 条主陈述与 35 条补充陈述。算法写成约 1000 行定义的量子 word RAM 上的程序，时间按其步数计，因此部分界与印刷版相差对数因子；被引用的已发表结果也连同证明一并形式化，不假设任何猜想。Comparator 检查 `Solution/` 恰好证明 `Challenge/` 的陈述，只用三条标准公理，并在 Lean 内核与独立内核 nanoda 中重放。差别列在 `docs/departures.md`，陈述与原文的比对由 AI 读者完成。`lattices/` 暂未提交 Palomar，没有 `formalization.yaml`，CI 只手动运行，工具钉在 Lean v4.34.1 与 Mathlib d13f23b7。仓库说明同样写明结果是渐近的，对 ML-KEM 与 ML-DSA 的参数不实用。我读到的公开材料没有提到仓库以外的第三方检查。

## 出处

Anthropic（Claude），*Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP*，2026 年 11 月，[https://github.com/anthropics/formal-math/tree/main/lattices](https://github.com/anthropics/formal-math/tree/main/lattices)。
