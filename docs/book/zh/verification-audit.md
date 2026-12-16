# 四维证据口径与 MIT 多内核 Lean 4 审计追踪

一条 Lean 定理通过核验，可以支持论文中的一个结论。同一篇论文的其他结果、文字证明和数值实验仍各有自己的证据。先看核验了哪一句，再看用了哪些检查器。

## 八份独立审计记录

2026-12-16 18:10 UTC 核对了 [MIT 的 Andrew Sutherland](https://math.mit.edu/~drew/) 发布的七份 OpenAI 审计和一份对照记录。卡片总评沿用各页结论，按工具列出的状态另保留明确中断的全闭包重放。各页可能共用大量依赖，行数不能相加当作独立证明的规模。

```figure
fig-audit-dashboard
```

## 看懂一次核验

1. **先找陈述。** 挑战文件规定要证明的命题，解答给出证明。挑战模板可含 `sorry`。检查解答时，要看目标实际依赖的公理。这里的三个标准公理为 `propext`、`Classical.choice`、`Quot.sound`。
2. **再看比对。** Comparator 检查解答是否满足挑战。与 Formal Conjectures 的源码文本对照另算一层。例如 [ERH](https://math.mit.edu/~drew/erh/) 的 RH 命题使用 Mathlib 定义，而 Artin 命题只限制开带内零点和极点的位置，不能据此排除临界线上的极点。
3. **看重放范围。** `--from-export` 检查导出文件，逐模块重放分别检查各模块，`--fresh` 在一个进程内从头重放整个依赖闭包，包含 Mathlib。Lean 4.36 捆绑的 lean4lean 读不了这些 4.34 导出文件时，审计使用兼容版本重放。徽章概括工具级证据，具体运行方式见原页。
4. **回到数学。** 在所用公理和内核健全性的前提下，重放支持形式命题的逻辑推导。人仍需核对定义、量词、例外集与论文表述。再现小例可以检验公式的实现，不能证明一般命题。

## 为什么两处中断只有一处总评为部分完成

- [复 Schanuel](https://math.mit.edu/~drew/schanuel/) 的九个挑战逐项通过，lean4lean 全闭包也通过。Lean 自带内核的全闭包重放耗尽内存，原页将这次中止列入总评，故标为部分完成。
- [Zilber–Pink](https://math.mit.edu/~drew/zilber-pink/) 的导出检查和 lean4lean 全闭包通过。机器中断的那次 `leanchecker --fresh` 在原页正文说明，未计入结果表。因此保留原页通过的总评，并标出这次未完成的尝试。两次中断均没有拒绝任何声明。
- [Leopoldt 与周期](https://math.mit.edu/~drew/leopoldt/) 的 Lean 导出检查通过。lean4lean 全闭包的成功退出码可在时间线追溯，原日志没有保留。

## 重新运行时改了什么

12 月 12 日曾出现挑战与解答中的辅助证明项不同，导致 Comparator 拒收。到提交 `d8a83e95f278`，[abc](https://math.mit.edu/~drew/abc/) 与 [Vojta](https://math.mit.edu/~drew/vojta/) 修改了挑战侧的实例选择，解答导出文件逐字节未变。Zilber–Pink 同时修改了挑战文件和三个证明模块。引用重跑结果时需要带上版本。

**对照组也有两个版本。** Alpöge–Anonymous–Claude 的[原始交付](https://math.mit.edu/~drew/alpoge-anon-claude/release/index.html)包含 14 个压缩包、15 个项目，按项目累计 14,577,554 行。41 条公开陈述均通过目标比对和 Lean 内核检查，部分独立工具遇到限制。核验团队在不改变声明命题的情况下做了 12 处调整并整理命名。[12 月 16 日可读版](https://math.mit.edu/~drew/alpoge-anon-claude/)累计 14,579,190 行，卡片使用这一版。56 个证明文件各做八项检查，共 448 项，另有 50 次全闭包重放。另列的 62 条后续定理中，60 条有独立挑战，未计入最初 41 条。

## 论文与本地复现的边界

- [Beal 审计](https://math.mit.edu/~drew/beal/)覆盖 Beal 和由此推出的费马大定理。[Family 385 说明](https://github.com/openai/math/blob/main/lean/docs/385.md)明确指出 Lean 证明走了另一条路线，其余三篇的主结果，包括 EMW，未在这组形式化中覆盖。
- [Family 382 的范围](https://github.com/openai/math/blob/main/lean/docs/382.md)未包括一般张量界、Hodge 滤过比较、周期关系的单值群定理与阿贝尔簇的 Mumford–Tate 猜想。[Family 379](https://github.com/openai/math/blob/main/lean/docs/379.md)在本站仅追踪上游范围，矩阵乘法指数与逐尺寸门数下界也须分别核对。
- 本站的 `lean/Challenge/Main.lean` 仅有两个标为 `stated` 的参考目标，均含 `sorry`。一个改写了 Beal 的公因数条件，另一个只核对三脚架比值的算术等式。[实验台](#/lab)与 `atglab/` 使用共享测试数据，覆盖有限输入。
