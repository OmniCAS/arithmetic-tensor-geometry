# 41 条数论 Lean 陈述

这一组材料是 41 条数论与丢番图几何陈述的 Lean 形式陈述及其 Lean 证明，题名涉及 abc 不等式、Vojta 与 Bombieri–Lang、有效 Mordell 与 Faltings、扩展 Riemann 假设等。它们只以 Lean 代码的形式公开，没有文字证明。署名为 Levent Alpöge、一位匿名作者与 Claude：2026 年 12 月 7 日 Alpöge 公布 41 条陈述，12 月 12 日 Andrew Sutherland 收到证明，12 月 16 日 Sutherland 的核验页记录全部检查通过。结论一句话：Lean 接受了这 41 条已公布陈述的证明，并经多个独立内核检查；这些陈述是否表达了预期的数学含义，公开材料没有回答。本书[附录 E](#/read/claude-line)第 3 节已经讨论过这组材料，本页是它的独立介绍。

## 问题与背景

**定义 1.1（形式陈述与形式证明，formal statement and formal proof）。** 形式陈述是证明助手中的一个命题，连同它用到的定义；形式证明是证明助手内核接受的、该命题的一个证明项。只有形式证明时，被证明的是形式陈述本身；它与通常意义下的数学命题是否一致，要逐条比对定义、规范化与量词才能判断。

**定义 1.2（比较检查，comparison check）。** 把公布的陈述单独编译成“挑战”文件（证明处为 sorry），把证明编译成“解答”文件，再由检查器核对解答中的定理与挑战中的陈述逐字相同、只用 Lean 的三条标准公理，称为比较检查。

41 条题名中的大多数是数论中著名的猜想或其有效形式，例如 abc 猜想、Vojta 猜想、Szpiro 猜想、挠点猜想、Skolem 问题。对每一条，形式陈述采用哪种规范化、常数是否有效、例外集取什么形式，都要读 Lean 文件才能知道；公开材料中没有逐条的文字解释。

## 主要结论

下表按题名把 41 条陈述分组。分组是本页按题名所作的整理，不是发布方给出的分组；个别题名（如 HeightConjecture、ClassGroupsAndFields）的确切内容需读 Lean 文件，本页没有逐条核对。

| 主题 | 条数 | Lean 题名 |
|---|---|---|
| abc 与 Szpiro | 5 | AbcInequalityRationals、AbcInequalityFields、AbcInequalityRelative、SzpiroConjecture、SzpiroConjectureSharp |
| Vojta 与 Bombieri–Lang | 5 | VojtaConjecture、BombieriLangConjecture、BombieriLangHeights、BombieriLangHypersurface、UniformBombieriLang |
| Mordell 与 Faltings | 8 | EffectiveMordell、EffectiveMordellSharp、SharpMordellConjecture、MordellPlaneCurves、UniformMordellCount、UniformMordellCountSharp、EffectiveFaltings、EffectiveFaltingsCosets |
| 丢番图逼近 | 3 | EffectiveRoth、EffectiveRidout、EffectiveSubspace |
| Shafarevich | 2 | EffectiveShafarevich、ShafarevichVarieties |
| 椭圆曲线、挠点与高度 | 4 | TorsionConjecture、SerreUniformityQuestion、LangSilvermanConjecture、HeightConjecture |
| L 函数的零点 | 3 | ExtendedRiemannHypothesis、DedekindConjecture、ArtinHolomorphy |
| Zilber–Pink | 2 | ZilberPinkConjecture、ZilberPinkHeights |
| 其他 | 9 | BogomolovMiyaokaYau、ClassGroupsAndFields、ErdosSzemeredi、FourTermEquation、FueterPolyaConjecture、FueterPolyaExplicit、PolynomialValues、SkolemProblem、SkolemPositivity |

**定理 2.1（核验页的结论）。** 41 条已公布陈述在 15 个 Lean 项目中由 56 个证明文件里的 59 条定理证明；其中 15 条陈述由若干具名部分分别证明。每个目标只依赖 Lean 的三条标准公理（propext、Classical.choice、Quot.sound）。

41 条中有 13 条与本书[第 19 章](#/read/vojta-abc)、[第 20 章](#/read/dedekind-erh)所依据的预印本题名相同，对照如下（取自附录 E 注 3.2）。

| 41 条中的题名 | 本书对应的预印本 | 本书中的位置 |
|---|---|---|
| AbcInequalityRationals、AbcInequalityFields、AbcInequalityRelative | [383-1](#/papers/383-1) abc 猜想 | 第 19 章第 3 节 |
| VojtaConjecture、BombieriLangConjecture、BombieriLangHeights、BombieriLangHypersurface、UniformBombieriLang | [383-2](#/papers/383-2) Vojta 与强 Bombieri–Lang | 第 19 章 |
| ZilberPinkConjecture、ZilberPinkHeights | [383-3](#/papers/383-3) 有效 Zilber–Pink | 第 19 章第 5 节 |
| ExtendedRiemannHypothesis、DedekindConjecture、ArtinHolomorphy | [384-1](#/papers/384-1) Dedekind ζ 的 ERH | 第 20 章与 [Hecke 与 Artin L 函数](#/read/l-functions) |

## 证明思路

没有公开的文字证明，证明方法也没有文字说明。公开的是两样东西：Alpöge 公布的 41 条陈述（一个只含陈述的压缩包），以及 Sutherland 收到的 14 个压缩包，内含 15 个 Lean 项目。Sutherland 在 GitHub 上发布了这些项目的可读版：把发布中的编码标识符和模块名换成可读名字并按目录整理，其中 2,193 个声明、命名空间与字段逐个选名，其余 282,317 个编码由词典各指定一个词。可读版仍是同一份 Lean 代码，不是文字证明。按项目分别计数，证明文件及其导入共 100,327 个模块、14,579,190 行 Lean（不含 Mathlib），工具链为 Lean v4.34.1 与 Mathlib d13f23b7，没有其他依赖。

## 与算术张量几何的关系

这组材料与本书讨论部分相同的问题：上面第二张表中的 13 条在题名上与本书第 19、20 章依据的预印本一致。关系只停留在题名层面。没有文字证明，无从判断证明是否用到张量价格、张量渐近谱的欧氏几何、阿代尔比较或谱高度；Lean 代码中是否有对应的构造，本页没有检查。要断言某条 Lean 陈述与某篇预印本的定理是同一个命题，需要逐条比对高度与判别式的规范化、例外集的形式、常数是否有效、量词顺序与域的范围，本书没有做这一比对。所以本书不把 41 条中的任何一条当作对应预印本定理的独立证明，也不反过来；本书的定理不依赖这些陈述，这些陈述也不依赖本书的预印本。

## 条件与核验

这组结论没有文字证明，数学内容未经评审。第三方检查由 Sutherland（MIT）借助 Claude Code 完成，核验页记录：每个项目在沙箱中从仓库文件构建，无错误；对每个证明文件，由两个比较检查器（con-leche 与 con-ron）对照公布的陈述，再由五个内核与 lake comparator 重新检查解答，共 448 项检查全部通过；Lean 内核与 lean4lean 对每个项目所作的 50 次全闭包重放（连同 Mathlib）也全部通过。按原样接收时，Lean 内核已接受每个目标，但部分独立检查器在部分目标上中途停止；Sutherland 为此在同一 Lean 与 Mathlib 下对 12 处声明作了不改变任何陈述的修改，之后全部通过。另有 62 条不在 41 条之内的定理，同样只依赖三条标准公理。核验页明确说明，这些检查表明 Lean 接受了已公布陈述的证明，而这些陈述是否表达了预期的含义是另一个问题，核验页没有解决。

## 出处

Andrew Sutherland，*Verification of the Alpöge–Anonymous–Claude Lean proofs*（陈述与证明署名 Levent Alpöge、匿名作者与 Claude），2026 年 12 月 16 日，[https://math.mit.edu/~drew/alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/)。
