# 同期发布一览：OpenAI 与 Anthropic 的数学结果

本附录列出 2026 年 10 月 16 日至 12 月 19 日之间，OpenAI 与 Anthropic 两方公开的全部数学结果，并逐项标明它与算术张量几何的关系。本书正文只讲其中与张量几何有关的部分；其余各项列在这里，是为了让读者看清本书的范围，不把同期的其他结果误认为同一理论的产物。表中各项都是未经同行评审的公开材料，结论照发布方的表述转述。

## 范围与判别

**定义 1.1（与张量几何的四种关系）。** 对一项结果，按它的公开证明所用的工具分为四类。

1. 本体：建立张量价格、阿代尔比较或谱高度这些概念和定理本身。
2. 基于：证明中引用第 1 类的定理作为前提。
3. 平行：处理同一问题，或也给张量定价，但不引用第 1 类的定理。
4. 无关：公开材料中不出现张量价格。

**注 1.2（判别的依据）。** OpenAI 一侧的归类依据发布记录中各组的说明，以及本书对各篇原文的阅读。Anthropic 一侧的归类依据其形式化仓库的说明页和[附录 E](#/read/claude-line)的比较。只有形式证明而没有文字证明的结果，证明方法没有公开；这样的结果归入“平行”时，指的是题目相同，不是方法相同。

**注 1.3（没有列入的材料）。** OpenAI 在 2026 年 10 月 6 日的一次发布和 10 月 7 日的撤稿与修订在本表的时间范围之前。Anthropic 仓库中把他人已发表论文形式化的两个项目不是新结果。两者都没有列入。

## OpenAI 的发布

发布记录在这段时间内共有六批、34 篇稿件。

| 发布日 | 组号 | 篇数 | 内容 | 关系 | 本书位置 |
|---|---|---|---|---|---|
| 10 月 26 日 | 079 | 1 | 欧氏波方程的局部光滑估计 | 无关 | 同期论文部分 |
| 10 月 26 日 | 378 | 1 | 指数时间假设不成立 | 无关 | 同期论文部分 |
| 11 月 23 日 | 无 | 1 | VP 与 VNP 不同 | 前身：把张量网络的连线放进欧氏空间按长度计价；结论被 379 组的两篇包含 | [第 12 章](#/read/exponents-circuits)讲包含它的两篇 |
| 11 月 24 日 | 379 | 7 | 张量渐近谱中的欧氏几何，矩阵乘法指数，Valiant 层级，电路下界，有限 Fourier 变换，整数乘法，向日葵 | 本体（欧氏部分） | [第 8 章](#/read/placements-prices)至第 12 章 |
| 11 月 24 日 | 380 | 2 | 强多项式时间线性规划，多面体图直径的超多项式下界 | 无关 | 同期论文部分 |
| 12 月 4 日 | 381 | 6 | 怪异四维球与光滑 Poincaré 猜想 | 无关 | 同期论文部分 |
| 12 月 12 日 | 382 | 8 | 算术张量几何，阿代尔比较，周期的代数关系，Schanuel 猜想，Mumford–Tate 猜想，奇 ζ 值，Leopoldt 与 Gross–Kuz'min 猜想，p 进 Schanuel 猜想 | 前两篇为本体，后六篇为基于 | [第 13 章](#/read/tensor-functionals)至第 15 章，[第 18 章](#/read/period-orbit-theorem) |
| 12 月 12 日 | 383 | 3 | abc 猜想，Vojta 猜想与强 Bombieri–Lang，有效 Zilber–Pink | 基于 | [第 19 章](#/read/vojta-abc) |
| 12 月 12 日 | 384 | 1 | Dedekind ζ 函数的扩展 Riemann 猜想 | 基于 | [第 20 章](#/read/dedekind-erh) |
| 12 月 14 日 | 385 | 4 | Beal 猜想，Erdős–Mollin–Walsh 猜想，同时阿代尔比较，射影直线上的绝对谱高度不等式 | 后两篇为本体，前两篇为基于 | [第 14 章](#/read/adelic-comparison-theorem)，[第 16 章](#/read/spectral-height-def)，[第 17 章](#/read/absolute-height-inequality)，[第 21 章](#/read/beal-theorem) |

**注 2.1。** 11 月 23 日的单篇稿件没有组号。发布记录写明它的结论被 379 组中讲层级分离和电路下界的两篇包含，原稿保留不动。它的摘要写明证明用到“在欧氏空间中定价的张量网络的刚性”，正文把连线放进欧氏空间并按长度计费，但不出现张量渐近谱和 379 组的价格公理。本书把它记为 379 组的前身，单列一类。

## Anthropic 的发布

Anthropic 一侧的材料有两个来源：公司的形式化数学仓库，以及 Levent Alpöge 与 Claude 署名、在仓库之外公开的 Lean 材料。

| 公开时间 | 结果 | 署名 | 公开形式 | 关系 | 本书位置 |
|---|---|---|---|---|---|
| 10 月下旬 | 指数时间假设不成立 | Claude | 论文与 Lean | 无关 | 同期论文部分 |
| 11 月 20 日 | Riemann 猜想与 Dirichlet L 函数的广义 Riemann 猜想 | Alpöge 与 Claude | 只有 Lean | 无关 | 同期论文部分 |
| 11 月 23 日 | 每个域上 VP ≠ VNP | Claude | 论文与 Lean | 平行：在度量空间里给张量定价，公理不同 | [附录 E](#/read/claude-line)第 2 节 |
| 11 月底 | 格问题与格密码的四篇论文 | Claude | 论文与 Lean | 无关 | 同期论文部分 |
| 12 月初 | 可分 Hilbert 空间上不变子空间问题的反例 | Claude | 论文与 Lean | 无关 | 同期论文部分 |
| 12 月 7 日陈述，12 月 12 日证明 | 41 条数论陈述，含 abc、Vojta、有效 Mordell、扩展 Riemann 猜想 | Alpöge、匿名作者与 Claude | 只有 Lean | 平行：13 条与 383、384 组同题，方法没有公开 | [附录 E](#/read/claude-line)第 3 节 |

**注 3.1（日期）。** 表中只写到旬的三个日期来自二手报道，本书没有在原始来源核对到具体的日子。仓库说明页给出各项目的陈述和所用的 Lean 版本，不给日期。

**注 3.2。** Anthropic 一侧没有一项结果引用算术张量几何的定理。与本书有交集的是两项：VP ≠ VNP 的证明用了另一套张量定价公理，41 条陈述中有 13 条与本书主定理同题。两者都在附录 E 中比较。

## 各篇的页面

每篇稿件有自己的一页。本书正文所讲的 23 篇，页面在“原始论文”中，并由相应的章展开：

- [379-1](#/papers/379-1) *Euclidean geometry in the asymptotic spectrum of tensors*
- [379-6](#/papers/379-6) *The matrix multiplication exponent is nine fourths*
- [379-2](#/papers/379-2) *Paths, trees and grids separate Valiant’s hierarchy*
- [379-3](#/papers/379-3) *Circuit lower bounds for Hamiltonian cycle and the permanent*
- [379-4](#/papers/379-4) *The logarithmic exponent of finite Fourier transforms*
- [379-5](#/papers/379-5) *The logarithmic exponent of integer multiplication on tapes*
- [379-7](#/papers/379-7) *An exponential bound for sunflowers*
- [382-1](#/papers/382-1) *Arithmetic tensor geometry*
- [382-2](#/papers/382-2) *Adelic comparison for tensors and Hodge filtrations*
- [382-3](#/papers/382-3) *Monodromy and algebraic relations among periods*
- [382-4](#/papers/382-4) *Schanuel’s conjecture*
- [382-5](#/papers/382-5) *The Mumford–Tate conjecture for abelian varieties*
- [382-6](#/papers/382-6) *Algebraic independence of odd zeta values*
- [382-7](#/papers/382-7) *The conjectures of Leopoldt and Gross–Kuz’min*
- [382-8](#/papers/382-8) *The p-adic Schanuel conjecture*
- [383-1](#/papers/383-1) *The abc conjecture*
- [383-2](#/papers/383-2) *Vojta’s conjecture and strong Bombieri–Lang*
- [383-3](#/papers/383-3) *Effective Zilber–Pink for mixed Shimura varieties*
- [384-1](#/papers/384-1) *The extended Riemann hypothesis for Dedekind zeta functions*
- [385-3](#/papers/385-3) *Simultaneous adelic comparison and arithmetic tensor geometry*
- [385-2](#/papers/385-2) *The Erdős–Mollin–Walsh conjecture and gaps in powerful progressions*
- [385-4](#/papers/385-4) *Absolute spectral height inequalities on the projective line*
- [385-1](#/papers/385-1) *Beal’s conjecture and primes of order three*

OpenAI 的其余 11 篇：

- [欧氏波方程的局部光滑估计](#/read/rel-local-smoothing)
- [指数时间假设不成立：k-CNF 计数的次指数算法](#/read/rel-eth-openai)
- [VP 与 VNP 不同](#/read/rel-vp-vnp-openai)
- [强多项式时间线性规划](#/read/rel-strongly-polynomial-lp)
- [单纯多面体图直径的超多项式下界](#/read/rel-polytope-diameter)
- [Khovanov 同调检测的怪异四维球](#/read/rel-khovanov-four-spheres)
- [四维中的粘合、扫掠算子与 skein 宽度](#/read/rel-skein-width)
- [纽结群为无限循环群的光滑打结二维球面](#/read/rel-knotted-two-sphere)
- [多项式单极子次数与无穷多个怪异四维球](#/read/rel-monopole-degrees)
- [一个怪异四维球的 Yamabe 不变量](#/read/rel-yamabe-four-sphere)
- [光滑同伦四维球的连通和幺半群](#/read/rel-connected-sum-monoid)

Anthropic 一侧的 9 篇（格问题的四篇各占一页）：

- [指数时间假设不成立：图灵机上的 k-CNF 计数](#/read/rel-eth-claude)
- [Riemann 猜想与 Dirichlet L 函数广义 Riemann 猜想的 Lean 证明](#/read/rel-rh-lean)
- [每个域上 VP ≠ VNP：度量定价路线](#/read/rel-vp-vnp-claude)
- [整格与模格问题的拟多项式量子算法](#/read/rel-lattice-quantum)
- [从搜索 SVP 到 SIS 与 LWE 的归约](#/read/rel-lattice-svp-sis-lwe)
- [对偶攻击的逆命题](#/read/rel-lattice-dual-attack)
- [基于经典 GapSVP 困难性的公钥加密](#/read/rel-lattice-pke)
- [可分 Hilbert 空间上不变子空间问题的反例](#/read/rel-invariant-subspace)
- [41 条数论 Lean 陈述](#/read/rel-lean-statements)

## 小结

| 类别 | OpenAI | Anthropic |
|---|---|---|
| 本体 | 11 篇：379 组 7 篇，382 组 2 篇，385 组 2 篇 | 无 |
| 基于 | 12 篇：382 组 6 篇，383 组 3 篇，384 组 1 篇，385 组 2 篇 | 无 |
| 平行 | 无 | 2 项 |
| 无关 | 10 篇 | 4 项 |
| 前身 | 1 篇：11 月 23 日的单篇稿件 | 无 |

本书正文所讲的就是前两行的 23 篇。

**出处。** OpenAI 发布记录，[https://github.com/openai/math/blob/main/history.md](https://github.com/openai/math/blob/main/history.md)，2026 年 12 月 19 日读取。Anthropic 形式化数学仓库说明页，[https://github.com/anthropics/formal-math](https://github.com/anthropics/formal-math)，同日读取。Andrew Sutherland 的核验页，[https://math.mit.edu/~drew/alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/)。
