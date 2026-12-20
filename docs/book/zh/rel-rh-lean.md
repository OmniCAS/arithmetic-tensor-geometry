# Riemann 猜想与 Dirichlet L 函数广义 Riemann 猜想的 Lean 证明

这一项是一份 Lean 4 开发，其最终定理陈述 Riemann 猜想（Riemann hypothesis）与 Dirichlet L 函数的广义 Riemann 猜想（generalized Riemann hypothesis，GRH）。结论一句话：Lean 接受了这些形式陈述的证明，经第三方机器检查；没有公开的文字证明，数学内容未经评审。它不能被读作“Riemann 猜想已被证明”。署名 Levent Alpöge 与 Claude，2026 年 11 月 20 日以一份 4 页公告和一份 Lean 源码归档发布，随后由 Lean 社区整理为公开仓库。

## 问题与背景

**定义 1.1（Riemann ζ 函数与 Riemann 猜想，Riemann zeta function and Riemann hypothesis）。** Riemann ζ 函数是 $\sum_{n\ge1}n^{-s}$ 在 $\mathbb{C}$ 上除 $s=1$ 外的亚纯延拓。Riemann 猜想说：若 $\zeta(s)=0$ 且 $s$ 不是平凡零点 $-2,-4,\ldots$，则 $\mathrm{Re}\,s=1/2$。Mathlib 把这一命题定义为 `RiemannHypothesis`，并在 $s=1$ 处给 ζ 一个非零的约定值，所以陈述里附加的条件 $s\ne1$ 不改变内容。

**定义 1.2（Dirichlet L 函数与 GRH，Dirichlet L-function）。** 对模 $N\ge1$ 的 Dirichlet 特征 $\chi$，$L(s,\chi)$ 是 $\sum_{n\ge1}\chi(n)n^{-s}$ 的解析延拓；Mathlib 中为 `DirichletCharacter.LFunction`，且 $N=1$ 时它就是 ζ。Dirichlet L 函数的 GRH 说：$L(s,\chi)$ 在临界带 $0<\mathrm{Re}\,s<1$ 内的零点都在 $\mathrm{Re}\,s=1/2$ 上。

**定义 1.3（形式陈述与第三方机器检查，formal statement and third-party machine check）。** 形式陈述是证明助手中只用某个库（这里是 Mathlib）的定义写出的命题。第三方机器检查指开发者以外的人重新构建开发、打印定理依赖的公理，并用独立实现的内核或比较检查器重新检查证明项。机器检查说明 Lean 接受证明，不说明人读懂了证明。

这两个命题都是数论的经典猜想，此前没有证明。本项目的陈述范围只到 Dirichlet L 函数，不含 Dedekind ζ 函数、Hecke L 函数或一般自守 L 函数。

## 主要结论

开发的 `Main.lean` 有五条最终定理，陈述只用 Mathlib 的定义（经 `Statements.lean`，它只导入 Mathlib）。以下按“开发声称、Lean 接受”的意义陈述。

**定理 2.1（Lean 定理 `riemannHypothesis` 与 `riemannZeta_eq_zero_re`）。** Mathlib 的 `RiemannHypothesis` 成立；第二条是同一命题的展开写法：$\zeta(s)=0$、$s$ 不是 $-2,-4,\ldots$、$s\ne1$ 时 $\mathrm{Re}\,s=1/2$。

**定理 2.2（Lean 定理 `LFunction_ne_zero_of_half_lt_re`）。** 对每个 $N\ge1$ 与每个模 $N$ 的 Dirichlet 特征 $\chi$（不要求本原），若 $\mathrm{Re}\,s>1/2$，且 $\chi$ 非平凡或 $s\ne1$，则 $L(s,\chi)\ne0$。

**定理 2.3（Lean 定理 `LFunction_eq_zero_re` 与 `LFunction_eq_zero_re_of_isPrimitive`）。** 对每个 Dirichlet 特征 $\chi$，若 $0<\mathrm{Re}\,s<1$ 且 $L(s,\chi)=0$，则 $\mathrm{Re}\,s=1/2$；第二条是限于本原特征的同一陈述。

非本原特征比相应本原特征多出的 Euler 因子只在 $\mathrm{Re}\,s=0$ 上为零，所以包含非本原特征不会使临界带内的陈述变弱。

## 证明思路

没有公开的文字证明。公开的是一份 4 页公告，只给出思路与时间线，以及 Lean 源码。从源码可以读出的只是顶层结构：

1. **末端推导。** 定理 2.1 与 2.3 由定理 2.2 推出：由 ζ 与完全 L 函数的函数方程，“右半平面 $\mathrm{Re}\,s>1/2$ 内无零点”推出零点都在临界线上。这部分文件只导入 Mathlib，是经典论证。
2. **唯一的深部输入。** 定理 2.2 在开发中由一条陈述给出，它由三块组成：一个弱局部–整体陈述、一个部分局部 Langlands 陈述，以及一个窗口型上界。这几块的数学证明只存在于 Lean 代码中。
3. **读者的重构。** 发布后有读者借助 Claude 从代码写出说明性文本，把顶层归约（末端、带窗口的 Landau 判据、特征平均）完整追踪下来，但四处承重的论证只追踪到陈述层面；公告中提到的思路在已追踪部分没有找到明确对应。这些重构文本都没有经过评审。

开发规模很大：最初的归档有 175,187 个模块、约 1,737 万行 Lean。开发中有若干名称取自经典定理的中间陈述实际上是弱化形式或平凡命题；这不影响最终定理在内核意义下的正确性，只说明中间名称不能当作经典定理来读。

## 与算术张量几何的关系

本书[第 20 章](#/read/dedekind-erh)讲的是 OpenAI 的另一条路线：经算术张量几何证明 Dedekind ζ 函数的扩展 Riemann 假设，有文字证明的预印本。那是比 Dirichlet GRH 更广的陈述，方法经张量价格、阿代尔比较与谱高度。本项目的公开材料（公告、源码说明、审查报告）不提张量价格、张量渐近谱的欧氏几何、阿代尔比较或谱高度。两者方法上没有公开的联系，本书的定理也不依赖这份 Lean 开发。

## 条件与核验

没有公开的文字证明，数学内容未经评审。已核实的形式事实如下。最初发布的开发钉在工具链 Lean v4.33.1 与 Mathlib 提交 0df444a（tag v4.33.1）；没有 sorry，不引入额外公理，五条定理只依赖 Lean 的三条标准公理（propext、Classical.choice、Quot.sound）。最终陈述只用 Mathlib 的 `RiemannHypothesis`、`riemannZeta` 与 `DirichletCharacter.LFunction`，静态审查没有发现重定义或别名。深层陈述由第三方机器检查：MIT 的 Andrew Sutherland 记录了全量构建、逐模块内核重放、nanoda、lean4lean、con-leche 与 con-ron 的检查，以及与已发布陈述的比较检查；Lean 社区随后把源码整理为公开仓库，附 comparator 配置与核验笔记。11 月 25 日又有一个重写的展开版发布在后续仓库中，换用 Lean v4.35.0，MIT 记录对它的检查也已全部完成。一个独立审计项目只用 comparator 认证了末端推导（定理 2.2 推出定理 2.1 与 2.3），深层陈述本身没有自行复现。Lean 检查的是“这些形式陈述有证明”，不检查任何人类可读的论证。

## 出处

Levent Alpöge 与 Claude，Riemann 猜想与 Dirichlet L 函数 GRH 的 Lean 4 证明，2026 年 11 月 20 日，社区整理仓库 [https://github.com/leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis)。
