# 四维证据口径与 MIT 多内核 Lean 4 审计追踪

面对数十万至上千万行由 AI 产出的形式化代码与数百页未经过同行评审的预印本，最容易犯的错误是把**机器内核验真**、**定义忠实度**、**未形式化正文审查**与**人类数学理解**混为一谈。本仓库严格采用四维独立口径记录状态。

## 拆清“形式化保证什么”与“不能保证什么”

许多大众科普声称“Lean 形式化只能保推导步没错，保不了中间核心引理有没有隐藏漏洞”。这一说法对**零 `sorry`、仅依赖三大标准公理、经多个独立检查器重放且命题与标准库逐字一致的简单定理**并不准确：

1. **机器多内核已彻底消除的风险**：当 `#print axioms` 仅打印 Lean 三大标准公理（`propext`、`Classical.choice`、`Quot.sound`），不含 `sorry`、不含自定义公理、也不依赖 `Lean.ofReduceBool` / `native_decide`，且 Lean 自带内核的逐模块重放（`leanchecker`）与独立实现的检查器（`lean4lean`、`nanoda`、`con-leche`、`con-ron`）都接受时，**中间十几万行里的引理即使写得再绕，也不会让最终陈述在逻辑上落空**（前提是这些内核本身健全）。对于 `BealConjecture.beal_conjecture`（3 行初等自然数算术，与 DeepMind `FormalConjectures` 逐字一致）、`FermatLastTheorem` 与 `RiemannHypothesis`（直接使用 Mathlib 标准定义），逻辑真值仅取决于类型论内核健全性与基础定义本身。
2. **依然需要数月乃至数年人工核验的四个真实边界**：
   - **未形式化手稿**：`openai/math` 的 `history.md` 最近一次给出的比例是 2026-10-07 的 300 / 719 ≈ 42% 顶层结论有 Lean 证明，此后新增的家族没有更新这个数字。就本站涉及的家族而言，Family 385 另外三篇论文的主要结果（含 EMW 猜想）、Family 382 的 Mumford–Tate 猜想与 Hodge 滤过阿代尔比较均**不在形式化范围内**。稿件出错并非假想：同一份 `history.md` 记录了 2026-10-07 因一处符号错误使抵消论证失效而撤回三篇关联稿件。
   - **Lean 路径与论文正文路径不同**：`openai/math` 的 `lean/docs/385.md` 明确写明，Beal 猜想的 Lean 证明**不同于第一篇论文的证明**，且形式化不覆盖另外三篇论文的主要结果；因此论文正文仍需独立数学审稿。
   - **复杂几何命题的定义忠实度**：Vojta 截断高度不等式、混合 Shimura 簇 Zilber–Pink、Artin $L$ 函数等的 challenge 文件长达数百至上千行，需领域专家逐行审计其定义是否完全等价于经典文献陈述。
   - **同行评审、人类理解与奖项规则**：Beal 百万美元悬赏与克雷千禧年奖均要求在权威同行评审期刊正式发表并获得数学界广泛认可。

## MIT Andrew Sutherland 独立多内核审计台账（截至 2026-12-16）

```figure
fig-audit-dashboard
```

以下数据转录自 MIT 计算数论学家 Andrew Sutherland 维护的公开审计页面（192 核 AWS 机器，运行证明代码的步骤都在无网沙箱内，借 Claude Code 编排，`Lean v4.34.1` / `Mathlib d13f23b7`）。“状态”一列是各页面的总括结论，逐项检查以页面为准：

| 审计项目（`math.mit.edu/~drew/`） | 来源与家族 | 模块数 | Lean 行数 | 当前状态 | 关键声明对齐 |
|---|---|---:|---:|---|---|
| [beal/](https://math.mit.edu/~drew/beal/) | `openai/math` Family 385 (`d8a83e95`) | 925 | 176,218 | **全部通过**（12.15） | `Beal` 逐字匹配 `FormalConjectures`；FLT 为 6 行推论；3 标准公理 |
| [erh/](https://math.mit.edu/~drew/erh/) | `openai/math` Family 384 (`0a7d702b`) | 1,081 | 199,784 | **全部通过**（12.12） | `riemannHypothesis` 直接使用 Mathlib 标准定义；5/5 定理仅 3 标准公理 |
| [abc/](https://math.mit.edu/~drew/abc/) | `openai/math` Family 383 (`d8a83e95`) | 1,189 | 248,201 | **全部通过**（12.15） | `ClassicalABC` 逐字匹配 `FormalConjectures` |
| [vojta/](https://math.mit.edu/~drew/vojta/) | `openai/math` Family 383 (`d8a83e95`) | 1,789 | 374,926 | **全部通过**（12.15） | 需专家继续复核截断 Vojta 与强 Bombieri–Lang 的复杂陈述定义 |
| [schanuel/](https://math.mit.edu/~drew/schanuel/) | `openai/math` Family 382 (`0a7d702b`) | 5,993 | 1,410,020 | 截至 12.12 重放进行中 | 含复 Schanuel、$e, \pi$ 代数独立、四指数等 |
| [leopoldt/](https://math.mit.edu/~drew/leopoldt/) | `openai/math` Family 382 (`0a7d702b`) | 6,313 | 1,472,152 | 截至 12.12 重放进行中 | 含 $p$-adic Schanuel、Leopoldt、奇数 $ζ$ 值、Zagier MZV |
| [zilber-pink/](https://math.mit.edu/~drew/zilber-pink/) | `openai/math` Family 383 (`d8a83e95`) | 13,808 | 2,607,454 | 截至 12.15 重放进行中 | 混合 Shimura 簇最优子簇列表与次数界 |
| [alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/) | Alpöge–Anonymous–Claude（15 项目） | 100,327 | 14,577,554 | **全部通过**（12.14） | 附带 $abc$/ERH 桥接到 `FormalConjectures` 与 RFC 3161 时间戳 |

读这张表时要注意三点：

- **“全部通过”不是单一检查**：各审计页逐项列出沙箱构建、`#print axioms`、Lean 自带内核逐模块重放（`leanchecker`）、`lean4lean` 重放，以及对导出证明运行的 `nanoda`、`con-leche`、`con-ron` 与 Comparator 式陈述比对。审计页同时声明：被检查的是 OpenAI 挑战文件里的陈述，这些陈述是否就是论文所称的定理，不在检查范围内。
- **状态随提交变化，其中两行尚未对上**：`abc/` 页记录，12 月 12 日 `MinimalFourTermException` 曾被 `lake comparator` 拒绝（挑战与解答中一个辅助实例的证明项不一致，陈述相同），OpenAI 修改挑战文件后于 12 月 15 日在 `d8a83e95` 上重跑通过。本仓库在 2026-12-16 复查时，能取到的 `vojta/` 与 `zilber-pink/` 页面快照（抓取于 12 月 15 日 15:00 UTC）仍停在提交 `0a7d702b`：三个 Vojta 挑战与 Zilber–Pink 挑战各有 `lake comparator` 一项因同类原因未过，其余已完成的检查通过；Zilber–Pink 另有三项未跑完（其中 `nanoda` 因导出体积超出其容量上限而中止），行数记为 2,607,453。上表这两行的提交号、日期与状态沿用首版台账，尚未与实时页面再次对上，引用前请以审计页为准。
- **本台账没有 Family 379 的条目**：$\omega = 9/4$ 所在家族的外部重放记录尚未收录；其上游形式化范围见 `openai/math` 的 `lean/docs/379.md`（例如无限维希尔伯特空间的推广与逐尺寸下界 $\lceil n^{9/4}/2 \rceil$ 未形式化）。

> **本仓库范围声明**：本仓库不重复托管上述百兆级 Lean 证明导出树；本地 `lean/Challenge/Main.lean` 仅收录用于阅读对照的参考声明（明确标注为 `stated`），数值实验统一由 `atglab/` 与 `tests/test_atglab.py` 本地复现。
