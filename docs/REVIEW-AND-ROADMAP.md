# 算术张量几何仓库：评审记录、问题清单、重构方案与路线图

- 评审日期：2026-12-16
- 评审基线：提交 `aad8095`（“Fix TeX macro expansion …”），工作区在评审前是干净的
- 评审范围：仓库全部文件；对照姊妹仓 `cryptography-lab`、`integer-factorization-lab`、`math-formalization-template`，以及调研缓存 `openai_math/`（`history.md`、`CONTENTS.md`、`lean_379/382/383/384/385.md`、8 篇引言 `intros/`、`genealogy/`）
- 本文不进 `docs/book/`，不参与双语构建
- 本轮改动未提交、未推送，等待复核 `git diff`

## 0. 结论

1. **基线全绿，但绿得不可信。** 四条命令在基线上都通过，而站上最核心的一条公式（Smith 降秩不等式里的嵌套分式）以原始 `\frac{q}{…}` 的样子显示在中英文章节和机制页上，`\theta` 也原样漏出。检查器只对一份白名单正则做匹配，又被逐字母加斜体的步骤拆散了 `frac`，所以没报。
2. **这个仓库最看重的“证据口径”恰恰有几处失守**：三脚架的 `8/3` 被写成既定事实（论文是假设句加反证）；本地 Lean 声明自称与 FormalConjectures “exact” 一致，其实是改写；“42%”是 10 月 7 日的旧数字；审计台账有两行与我能取到的页面快照对不上。
3. **`atglab` 与浏览器实验台是两份互不约束的手写实现**，其中有会静默给出错误结果的输入（`a·b·c` 超过 2^53、浮点被截断成整数、三脚架臂长改成 2 就得出“ω ≥ 4.5”）。
4. **本轮已修**：渲染器、检查器、双实现的共享向量与交叉测试、上述事实与表述、若干前端问题。Node 测试 2 → 15 项，Python 测试 9 → 30 项，四条命令重跑全部通过。
5. **没有动的是骨架**：“算法页”模板装定理这件事本身是错位的，知识地图只有 8 页线性目录，四大家族没有一章深入，Lean 目录无法 `lake build`。这些放进第 4–6 节的重构方案与四阶段计划。
6. **需要派活方复核的一件事**：`vojta/` 与 `zilber-pink/` 两行的审计状态（见 1.6 与 P0-4）。

## 1. 实跑与构建验收记录

### 1.1 环境

| 项 | 值 |
|---|---|
| Node.js | v26.13.1（`package.json` 要求 ≥ 20） |
| Python | 3.12.16（只用标准库） |
| Lean | 本机 elan 装有 v4.33.1、v4.35.0、v4.36.0；仓库钉的 `v4.34.1` **没有安装**；`lean/` 下没有 `lakefile`，不能 `lake build` |
| 依赖 | 无 `node_modules`、无第三方 Python 包 |

### 1.2 首轮（基线 `aad8095`）

| 命令 | 结果 | 备注 |
|---|---|---|
| `npm run formalization` | 通过，导出 2 项 | 把已跟踪的 `lean/docs/formalization.json` 的 `ref` 从 `main` 改成当前提交号，工作区变脏（P1-27） |
| `npm run build` | 通过，5 篇文章、3 个机制页 | `dist/data.json` 约 163 KB，文章的 Markdown 原文与 HTML 各存一份 |
| `npm run check` | 通过 | Lean 检查 2 项 `stated`；内容检查通过；Node 测试 2 项；Python 测试 9 项 |
| `python3 -m unittest discover -s tests -v` | 9 项通过 | 0.011 s |

### 1.3 首轮附加校验（自写脚本，结论）

| 校验 | 结果 |
|---|---|
| 把 `dist/data.json` 里每个会上屏的字段都渲染一遍，去掉标签后找残留的 `\命令`、`$`、`^{`、`_{` | **79 处**。其中 `\frac` 未展开 4 处（中英章节各 1、中英机制页各 1），`\theta` 5 处，其余是写在 `$…$` 外面的 `2^{57}`、`p^{-λ v_p(d_j)}`、`E_{λ,p}` 等 |
| 知识地图卡片的摘要（取原文前 140 字符） | 2 处把标记切断：`zh/genealogy` 停在 `$\omega` 中间，`en/adelic-comparison` 停在 `**simultaneous appro` 中间，卡片上直接显示 `$` 与 `**` |
| `\mathrm{tow}`、`\mathrm{rad}`、`\mathrm{val}`、`\operatorname{soft}`、`\operatorname{diag}`、`\operatorname{conv}` | 被逐字母加斜体，看起来是 t·o·w 这样的乘积 |
| 论文标题用的 `*…*` | 渲染器不认单星号，页面上留着星号 |
| 中英 `algorithms.json` 逐字段比对 | 公式与伪代码一致；数字出现处有多处不对称（例如英文坑点写“176k”，中文写“924 个模块、176,178 行”） |
| 图示与小例里的数字对照 `atglab` 重算 | 全部吻合（0.5390、0.7309、1.2699、3.5976、2.3277；0.7802、0.3102、1.8212、5.8867、4.0655；1.8990、2.9545、2.7082、4.1421、3.6603），但其中多数**没有任何测试断言** |
| `web/lab.js` 边界输入（读代码加事后回归测试） | `a·b·c` 以双精度相乘后再分解，超过 2^53 时结果无意义；Smith 因子接受 `1e3`、`0x10` 与超过 2^53 的整数；点集里有空白行就报错；`q` 的输入框写 `min=2` 而校验接受 1 和小数 |
| `atglab` 边界输入 | `smith_adelic_comparison([1, 6.9])` 把 6.9 截成 6 照算；`unramified_two_layers(4, 1)` 接受非素数；`tripod_matrix_exponent(arm_length=2)` 返回“下界 9/2” |
| 本地 Lean 文件 | 用已装的 v4.36.0 与 v4.33.1 显式指定工具链各跑一遍 `lean Challenge/Main.lean`：能通过，两处 `sorry` 警告。钉的 v4.34.1 未装，没有触发下载 |

### 1.4 更新后重跑

| 命令 | 结果 |
|---|---|
| `npm run formalization` | 通过，导出 2 项；`ref` 现在固定写分支名 `main`，重复运行不再改动文件 |
| `npm run build` | 通过：`Built arithmetic-tensor-geometry (algorithm-deep-dive template): 5 articles, 3 mechanism pages -> dist/` |
| `npm run check` | 通过：Lean 检查 2 项 `stated`；`Vector check passed: 44 cases reproduce from atglab/`；内容检查（结构对称、链接、残留标记、小例数字）通过；Node 测试 **15 项**（`lab-core.test.mjs` 7 项、`site.test.mjs` 8 项）；Python 测试 **30 项** |
| `python3 -m unittest discover -s tests -v` | 30 项通过，0.054 s |

### 1.5 检查器是否真能拦住问题

把工作区复制到临时目录，逐个注入 14 种错误再跑 `node scripts/check.mjs`，14 种全部被拦下：未知 TeX 宏、正文里的 `2^{57}`、未闭合的 `$`、坏的站内链接、只在一种语言里多出的公式、只改一种语言的小例数字、两种语言一起改成向量里没有的数字、公式不一致、未知实验预设、不存在的源码路径、`book.json` 里写错的页面名、表格单元里的 `|`、宿主机路径、Lean 条目指向不存在的页面。临时目录已删除。

### 1.6 外部事实核对

审计台账的数字要对照 MIT 页面。2026-12-16 抓取结果：

| 页面 | 抓到的内容 | 与仓库台账 |
|---|---|---|
| [erh/](https://math.mit.edu/~drew/erh/) | `0a7d702ba75d`，1,081 模块、199,784 行，全部通过，12-12 更新 | 一致 |
| [abc/](https://math.mit.edu/~drew/abc/) | `d8a83e95f278`，1,189 模块、248,201 行，全部通过，12-15 更新；页面说明 12-12 时 `MinimalFourTermException` 被 `lake comparator` 拒绝，挑战文件修改后重跑 | 一致（台账没有记这段历史） |
| [schanuel/](https://math.mit.edu/~drew/schanuel/) | `0a7d702ba75d`，5,993 模块、1,410,020 行，运行中，12-12 更新 | 一致 |
| [leopoldt/](https://math.mit.edu/~drew/leopoldt/) | `0a7d702ba75d`，6,313 模块、1,472,152 行，运行中，12-12 更新 | 一致 |
| [alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/) | 15 个项目、100,327 模块、14,577,554 行，41 条陈述，12-14 16:28 UTC 更新 | 一致 |
| [vojta/](https://math.mit.edu/~drew/vojta/) | 取到的是 12-15 15:00 UTC 的快照：`0a7d702ba75d`，12-12 更新，三个挑战各有 `lake comparator` 一项未过（提示“Const does not match between challenge and target”），其余 8 项通过 | **不一致**：台账写 `d8a83e95`、12.15、全部通过 |
| [zilber-pink/](https://math.mit.edu/~drew/zilber-pink/) | 同一时刻的快照：`0a7d702ba75d`，12-13 更新，检查已结束；`lake comparator` 未过，3 项未跑完，5 项通过；2,607,453 行 | **不一致**：台账写 `d8a83e95`、12.15 运行中、2,607,454 行 |
| beal/ | 页面本身取不到 | 925 模块、176,218 行、`d8a83e95f278` 由两处二手转述印证：[open-math-agents #300323](https://github.com/lefttosolve2/open-math-agents/issues/300323)、[todayinai #237](https://github.com/jaredec/todayinai/issues/237) |

`vojta/` 与 `zilber-pink/` 很可能和 `abc/` 一样在 12 月 15 日稍晚于快照的时间重跑过，那样台账就是对的；但我没能取到更新后的页面，所以没有改这两行的数字，只在表下加了说明。**这一条需要人工打开页面确认。**

另外两点来自同一批页面：检查项不止“四个内核”，各页列的是沙箱构建、`#print axioms`、`leanchecker`、`lean4lean`、`nanoda`、`con-leche`、`con-ron` 与 Comparator 式比对；页面自己声明只检查挑战文件里的陈述，不判断这些陈述是否等于论文所称的定理。

关于 Beal 陈述：`lean_385.md` 写明 Comparator 目标是 gcd 形式；[open-math-agents #300323](https://github.com/lefttosolve2/open-math-agents/issues/300323) 贴出的挑战文件结论是 `1 < Finset.gcd {A, B, C} id`。本地 `Main.lean` 写的是“存在大于 1 的公因数”，等价但不是同一串字符。

## 2. 完整问题清单

状态一栏：**已修** = 本轮已改并有测试或检查覆盖；**部分** = 改了表述或加了防线，根因留给后续阶段；**未修** = 只记录，括号里是计划阶段。

### 2.1 P0：硬伤

| 编号 | 位置 | 问题 | 依据 | 状态 |
|---|---|---|---|---|
| P0-1 | `web/lib.js` `mathHTML`；`docs/book/*/adelic-comparison.md`；`content/*/algorithms.json` | 嵌套花括号的 `\frac` 不展开，核心不等式以 `\frac{q}{∑…}` 原样上屏；`\theta` 没有宏 | 1.3 第一行；旧正则 `\frac\{([^{}]*)\}\{([^{}]*)\}` 不能匹配含 `_{j=1}^{q}` 的分母 | 已修：平衡括号解析，补 40 余个宏 |
| P0-2 | `scripts/check.mjs` | “零残留 TeX”只是 20 个命令的白名单；只查 `math[].formula`；在带标签的 HTML 上匹配，`f r a c` 被 `<i>` 拆开后漏检；不查链接、不查 `book.json` 引用、不查双语结构 | 基线上 79 处残留全部漏过 | 已修：重写，见 3.2 |
| P0-3 | `docs/book/*/euclidean-cat0.md`、`algorithms.json`、`home.json`、`diagrams.js` | “该几何下三点共享率为 8/3”写成事实，全站不解释 8/3 的来历 | `matmul_intro.tex`：原文是假设句，且说明在严格节省假设下这种三脚架不会出现；`8/3 = 6 / (9/4)` 由单调性与上界直接得到 | 部分：表述与推导已改；确定共享率的命题本身未拆解（Phase 1） |
| P0-4 | `docs/book/*/verification-audit.md`、`home.json` | 台账两行与页面快照不一致；“四个独立内核”漏了 `nanoda`，又把 Lean 自带内核算作独立实现；首页把 Vojta 归入“完成重放、均仅依赖三条公理” | 1.6 | 部分：措辞已改，表下加三条读表说明；两行数字待人工确认 |
| P0-5 | `lean/Challenge/Main.lean`、`formalization.manifest.json` | Beal 声明的文档串自称与 FormalConjectures “exact” 一致，实为改写；“三脚架参考陈述”是 `72 = 72` 还带 `sorry`，标题却叫 CAT(0) 三脚架比值 | 1.6 末段；文件本身 | 部分：文档串与清单标题改成如实描述；陈述本身未换（Phase 1、3） |
| P0-6 | `web/lab.js`、`atglab/*.py` | 两套实现没有任何交叉测试，且各有静默出错的输入 | 1.3 末三行 | 已修：`web/lab-core.js` 加共享向量，见 3.1 |
| P0-7 | `web/diagrams.js`、`AGENTS.md` 第 4 条、`README.md` | “图示与小例的每个数字都有测试覆盖”不成立：15 个手写数字里多数没有断言 | 基线 `tests/test_atglab.py` 只断言了其中 3 个量 | 已修：图示改为现算，小例数字由检查器对照向量 |
| P0-8 | `verification-audit.md`、`algorithms.json`、`number-theory-bridges.md` | 事实表述过时或无出处：“约 42%”当作现状（`history.md` 里是 2026-10-07 的 300/719）；“24 小时撤稿”“正负号约定”是添加的细节；“924 模块、176,178 行”与台账的 925、176,218 并存；“Anthropic 研究员”缓存内无出处 | `history.md`；1.6 | 已修 |
| P0-9 | `docs/book/zh/genealogy.md` 等 | 中文把预印本结论写成既成事实（“攻克”“半个世纪来首次打通”），英文写的是 claimed；四维证据的第一维在正文里没有守住 | 两种语言逐句对照 | 部分：导语与五项原创已改；全站语气还要通读一遍（Phase 1） |

### 2.2 P1：架构与数学深度缺口

**知识地图与信息架构**

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P1-1 | `content/*/algorithms.json`、`web/book.js` | 定理被塞进“算法”模板：“输入/输出”“伪代码”“执行步骤”描述的是计算器，不是定理；`maturity` 徽章用的 CSS 类是 `status-certified`，把来源标签涂成了认证色 | 部分：徽章改中性并加提示，栏目名改为“核心数学陈述”“常见误读与适用边界”，补“一手出处”一栏；数据模型未动（Phase 1） |
| P1-2 | `content/*/book.json` | 知识地图是 3 部分 8 页的线性目录。没有概念页（谱点、限制、放置张量、平均宽度、张量泛函、高度）、没有定理页、没有先修页（Strassen 渐近谱、CAT(0)、乘积公式、Smith 标准型、Stepanov 方法）、没有记号表、没有论文索引。对照：`cryptography-lab` 有 6 个领域各带一个要回答的问题、19 个算法页、21 篇专题、选型表；`math-formalization-template` 有节点表与依赖图 | 未修（Phase 1–2） |
| P1-3 | 全站 | 缺页与跳步：Family 379 另外 5 篇（Valiant 分层、哈密顿圈与积和式、有限傅里叶变换、带上整数乘法、向日葵）完全没有；ERH、abc/Vojta、Schanuel、Beal 各只有表格里一格；读者第一页读到的是“谱系与原创性”这种元叙述，而不是任何一个定义 | 未修（Phase 2–3） |
| P1-4 | `verification-audit.md` | 台账是手写 Markdown 表：没有抓取时间、没有逐项检查、没有历史、不与章节和机制联动、没有 Family 379 | 部分：加读表说明；数据化未做（Phase 1） |

**数学内容**

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P1-5 | 全站 | 符号冲突没有登记。`W(S)` 平均宽度、`w(Y)` 加权导线长度、`w` 温度、`ω` 指数；`D` 共享率、`D_I(d)` 对角张量、`D_Y` 分量个数、Beal 论文里的覆叠 `D`；`P` 周长、`P_λ` 局部泛函、`𝒫` 上确界、`P(T)` 素数乘积；`T` 张量、`b_T` 的参数、本原和的项 `T_i`、`T_n`；`q` 标签大小、秩、辅助素数、同余位数；`H` 价格、`H = ln M` | 部分：两章开头加了对数约定，`E` 统一为 `𝔼`；记号表未建（Phase 1） |
| P1-6 | `euclidean-cat0.md` | Theorem 1.1 的三条性质写错了：把“凸包吸收”当成定理条目，漏掉“来自谱点且相容”“只依赖距离且一次齐次” | 已修 |
| P1-7 | `adelic-comparison.md` | 双误差稳定性只有定性一句，没有定量界与推论的推导 | 已修：补了 `(1−α−β)(𝒫(Y)−𝒫(Z)) ≤ (α+β)·diam(S)·log₂D_Y + Δ(S)·log₂3` 及 α、β、D_Y 的定义与取极限的三步；分别控制两种误差的定理与域迹应用未写（Phase 2） |
| P1-8 | 同上 | 同时阿代尔比较：中文写“一族概率律”（应为每个素数一个律，取值为 `(v, P_1)`）；缺伸缩公式；缺矩阵情形与定理之间的对应；摘要后半（频率区间上的测量）没有出现 | 部分：前三项已修；频率区间测量未写（Phase 3） |
| P1-9 | 机制页 `adelic-smith-comparison` | 矩阵原型被当成深定理陈列，其实有三行初等证明，而且右端可以改进为 `λ ln(‖T‖_F/√q)`（附录 A）。真正的难点在 3 阶以上 | 部分：`atglab` 报告这条链并在 800 多个随机矩阵上测试；正文未写（Phase 1） |
| P1-10 | 机制页 `spectral-height-beal`、`atglab/spectral_height.py` | `b_T(c,d)`、`d_v` 的分段、常数 `0.8588`、`T = 3` 对应全实点，这些在缓存里**无法核对**：`intros/abs_spectral_intro.tex` 只有导言区，正文零行；`h_2`、`n_v` 也没有定义 | 部分：页面与模块文档串已标明“尚待对照原文”；核对未做（Phase 1） |
| P1-11 | 同上 | Beal 论文的主干没有出现：三阶素数定理的两条界（指数 `37500/5027` 与 `17550000/4362877`）、6 次与 12 次覆叠上平均高度 `H/6`、`H/12`、爱森斯坦整数定理 `H < 37.54` | 部分：坑点里补了一条；专章未写（Phase 3） |
| P1-12 | `number-theory-bridges.md` | ERH 只有一句，且 `b^m ≡ b (mod q)`、Vandermonde 的说法在缓存里核不到（`erh_intro.tex` 在“First attempt”处截断）；引言里现成的“曲线上的点 ↔ 素数”对照表没有用上；推论里“不排除临界线上的极点”没有提 | 部分：标注未核对；专章未写（Phase 3） |
| P1-13 | 同上 | Hodge 传输能量只有一句 | 部分：扩成四句并注明不在形式化范围；专章未写（Phase 3） |
| P1-14 | 机制页 `mean-width-pricing` | 论文引言写对偶指数 `1/2 ≤ α ≤ 2/3`，`lean_379.md` 写 Lean 证明了 `α = 1/2` 与矩形指数公式 `ω(a,b,c) = x + y + max(0,(x+y)z−xy)²/(4xyz)`；两处说法的差别没有交代，这条公式也没有出现 | 未修（Phase 1：进 `atglab` 与实验台） |
| P1-15 | `euclidean-cat0.md` | CAT(0) 本身没有定义（比较三角形或四点不等式），“谱空间”没有定义，“三脚架是 CAT(0)”只是断言 | 部分：补了“度量树”一句；概念页未写（Phase 2） |

**`atglab` 与实验台**

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P1-16 | `atglab/`、`web/lab.js` | 停在玩具算术：平均宽度只有二维；三脚架函数只做一次除法；整个包里没有一个张量——论文引言里那个 2×2 方格例子（两个切割上的秩是 `(2,1)` 与 `(1,2)`，几何平均在直和上是 3 而不是 `2√2`）正好可以算，却没有；没有 `soft_w` 实验、没有双误差界的求值、没有矩形指数、没有 abc 高质量三元组搜索、没有 r-full 枚举 | 部分：补了对实际整矩阵求 Smith 不变因子再检验、`D ≥ 周长/ω`、次可加性随机测试；其余未做（Phase 1–2） |
| P1-17 | `web/lab.js` | 结果只有文字：点不能拖、没有图、输入不进 URL、没有“用 Python 复现”的一行 | 未修（Phase 2） |

**前端**

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P1-18 | `web/lib.js` | 公式是正则替换成的纯文本：分式写成 `a/(b)`，`cases` 写成 `{ … ; … }`，为绕开缺的宏在源文件里直接打 Unicode | 部分：补宏、修嵌套；对这样重数学的站，应在构建期用 KaTeX 渲染（Phase 1） |
| P1-19 | `scripts/markdown.mjs`、`web/app.js` | 不支持嵌套列表（审计章“四个边界”的子项被拆成并列列表）；` ```figure ` 围栏会输出 `data-figure` 占位，但前端没有任何代码去填，文章里放不了图 | 未修（Phase 1） |
| P1-20 | `docs/book/` | 5 篇文章里没有一张图；全站只有 3 张 SVG | 未修（Phase 2） |

**Lean 与证据呈现**

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P1-23 | `lean/` | 没有 `lakefile`，钉的工具链本机未装，`lean/comparator/` 是空目录；导出脚本靠正则找声明，用 `\bsorry\b` 判断，不运行 Lean；`certified` 只要求比对配置文件存在 | 未修（Phase 3） |
| P1-24 | `web/book.js` | Lean 卡片不显示状态，状态只出现在手写的标题里 | 已修：加状态徽章、`sorry` 标记与论文定位 |

**工程**

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P1-25 | 仓库根 | 没有 CI；没有对 `app.js` 路由的 DOM 级测试 | 未修（Phase 1） |
| P1-26 | `scripts/site.test.mjs` | 原来 2 项测试，断言的是“页面里出现了 `1.8212` 这个字符串” | 已修：8 项，见 3.2 |
| P1-27 | `lean/scripts/export_formalization.py` | 每次导出把当前提交号写进已跟踪文件：提交后文件永远落后一个提交，行号锚点会指错，工作区每次都脏 | 已修：默认写分支名，`--pin-head` 可选 |
| P1-28 | `scripts/build.mjs` | `data.json` 里每篇文章的原文与 HTML 各存一份，只为了搜索 | 未修（Phase 1） |

### 2.3 P2：体验与打磨

| 编号 | 位置 | 问题 | 状态 |
|---|---|---|---|
| P2-1 | `web/lab.js` | 中文标签“奇素数 p”，英文“Prime p”，默认允许 2 | 已修 |
| P2-2 | `web/lab.js` | “欧氏比值”对任意点集都显示，而它只对三角形有意义（恒为 2） | 已修：只在三点成三角形时显示 |
| P2-3 | `web/diagrams.js` | 三脚架三条“单位臂”画成 84、91.3、91.3 像素；端点之间画了一个欧氏虚线三角形并标 `d = 2`，而三脚架上的测地线必经中心；端点没有标 A、B、C | 已修：三臂等长、去掉虚线三角形、加标注 |
| P2-4 | `web/diagrams.js`、机制页 | Smith 图用 `diag(1,12,360)`，手算小例和实验台默认值用 `diag(1,6,36)` | 部分：图注说明；统一留待改版 |
| P2-5 | `web/diagrams.js` | SVG 文字里有 `‖T‖_F`、`∑_p`、`A_inf` 这样的裸下划线 | 已修 |
| P2-6 | `web/lib.js` | `*强调*` 不渲染，论文标题两边留着星号 | 已修 |
| P2-7 | `scripts/markdown.mjs` | 摘要按字符数硬切，切断 `$…$` 与 `**…**` | 已修：按标记整体取舍 |
| P2-8 | `content/*/algorithms.json` | `2^{57}`、`p^{-λ v_p(d_j)}`、`E_{λ,p}` 写在 `$…$` 外面 | 已修，并由检查器禁止 |
| P2-9 | `web/app.js` | 机制页高亮的是“知识地图”；`#/part/:id` 不滚动到对应部分；`data.json` 加载失败时白屏；搜索结果里的公式不渲染 | 已修 |
| P2-10 | `web/app.js`、`web/book.js`、`scripts/dev.mjs` | 模板残留文字：“算法与选法”“Template 2”“按学习顺序组织的问题定义、复杂度权衡与逐算法独立精讲” | 已修 |
| P2-11 | `scripts/check.mjs` | 泄漏检查里硬编码了一个具体的用户目录名 | 已修：改成通用模式 |
| P2-12 | `number-theory-bridges.md` | 中英不对称：`M < 2^{55}, k ≤ 38` 只在英文；Darmon–Granville 只在中文；“工作流”一行两边说法不同且都无出处；结尾一句意思不同 | 已修：两边按 `history.md` 与论文自述统一 |
| P2-13 | 全站 | 稿件日期三套说法没有区分：TeX 里的 `\date`（ATG 是 12 月 9 日）、目录名（12 月 11 日）、发布日（12 月 12 日） | 未修（Phase 1：来源表分三个字段） |
| P2-14 | `web/style.css` | 实验台的文本框没有样式；错误信息与正常输出同色 | 已修 |
| P2-15 | `web/index.html` | 没有 favicon、描述与社交卡片标签；初始标题只有中文 | 未修（Phase 2） |
| P2-16 | `docs/AUTHORING.md`、`docs/DEPLOYMENT.md` | 是三种模板通用的说明，没有本站自己的写作约定 | 未修（Phase 1） |
| P2-17 | `atglab/__init__.py` | `check_primitive_sum_orders`、`radical` 没有导出 | 已修 |
| P2-18 | 首页 | “17.6 万 – 260.7 万行”与英文“176k – 2.6M”口径不齐 | 已修（英文改为 2.61M） |

## 3. 本轮已完成的更新

共改 37 个已有文件，新增 5 个文件（不含本文）。

### 3.1 数值：一份参考实现，两处回放

| 文件 | 改动 | 原因 |
|---|---|---|
| `web/lab-core.js`（新） | 把 `lab.js` 里的计算全部移出来并导出；整数一律要求在 2^53 以内；`abcStats` 逐个分解 a、b、c，不再相乘；新增 `softW`、`tripodRatio`、`minSharedLabelRate`、`parsePoints`、`parseIntegers` | 原实现不可测，且有静默错误 |
| `web/lab.js` | 只留界面；每类非法输入给出明确提示；`q` 必须是 ≥ 1 的整数；空白行忽略 | 同上 |
| `web/diagrams.js` | 三张图的数字全部由 `lab-core.js` 现算；重画三脚架 | P0-7、P2-3 |
| `atglab/mean_width.py` | `tripod_matrix_exponent` 的共享率随臂长伸缩（价格一次齐次），比值与臂长无关；新增 `min_shared_label_rate`；`soft_w` 处理 `±inf`、`nan`、负温度 | 原函数把臂长改成 2 就给出 9/2 |
| `atglab/adelic.py` | 输入只接受真正的整数；新增 `is_prime`、`padic_valuation`、`smith_invariant_factors`（行列式因子法，限 6×6）、`frobenius_norm`、`matrix_adelic_comparison`；结果里多报两个中间界 | 定理说的是任意整矩阵配它自己的范数，原代码只算对角矩阵 |
| `atglab/spectral_height.py` | `p` 必须是素数、`m` 必须是非负整数；文档串写明哪两条公式尚未对照原文 | P1-10 |
| `scripts/export_vectors.py`（新）、`tests/fixtures/atg_vectors.json`（新） | 由 `atglab` 生成 44 组向量；`--check` 在向量过期时失败 | 单一事实源 |
| `tests/test_vectors.py`（新）、`scripts/lab-core.test.mjs`（新） | 两套实现对同一份向量回放，容差 1e-9；另测各自的边界输入 | 防漂移 |
| `tests/test_atglab.py` | 9 → 23 项：臂长不变性、`D ≥ 6/(9/4) = 8/3`、退化点集、平移与伸缩、次可加性（200 组随机点集）、`soft_w` 边界与单调、λ→∞ 与 λ→0 两个极限、Smith 不变因子、800 多个随机整矩阵上的不等式与中间链、两层量的性质、输入校验、Reyssat 三元组 | 覆盖盲区 |

### 3.2 渲染、检查与测试

| 文件 | 改动 |
|---|---|
| `web/lib.js` | `\frac`、`\sqrt` 用平衡括号解析并递归；`\mathrm`、`\operatorname`、`\text` 的内容不再被逐字母加斜体；新增 `\theta` 等希腊字母、`\mathbb{E}`、`\mathcal{P}`、`\langle`、`\partial`、`\tilde`、`\overline`、`\simeq`、`\liminf` 等；支持 `*强调*` |
| `scripts/markdown.mjs` | 摘要取第一段，行内标记要么整体保留要么整体丢弃，不在拉丁单词中间断开 |
| `scripts/check.mjs` | 重写。对每个上屏字段去标签后查残留；双语比对目录、页面顺序、公式、伪代码、标题层级、表格行数、站内外链接、列表长度、小例里的小数；`book.json` 每页恰好出现一次；实验预设、源码路径、Lean 链接目标必须存在；小例里的四位小数必须是向量里的值；`dist/` 里不得有多余文件与宿主机路径。报出全部错误而不是第一个 |
| `scripts/site.test.mjs` | 2 → 8 项：两种语言下每个页面的各个栏目与死链；图示数字对照向量；小例数字对照向量；`mathHTML` 的 20 个用例；行内标记与摘要；路由与实验页；实验台表单逻辑（3 种模式的正常输出与 17 种非法输入）；Lean 导出与源文件行号 |
| `package.json` | `check` 加入向量过期检查；新增 `vectors`、`check:vectors`、`test:js` |
| `lean/scripts/export_formalization.py` | `ref` 默认写分支名 |

### 3.3 内容

| 文件 | 改动 |
|---|---|
| `docs/book/{zh,en}/euclidean-cat0.md` | 重写：记号说明；价格的定义；Theorem 1.1 三条按原文；谱平直存在性；增量界；Lean 覆盖范围；三脚架改为条件式并写出 `D ≥ 周长/ω` 的推导与反证的走向；声明本仓库只复算算术 |
| `docs/book/{zh,en}/adelic-comparison.md` | 对数约定；`Y`、`w(Y)`、`Δ(I)` 的定义；双误差的定量界与推论；`soft_w` 的定义域；矩阵与定理的对应；一个概率律与伸缩公式；`h_∞` 的定义；Hodge 一段扩写并注明形式化范围 |
| `docs/book/{zh,en}/genealogy.md` | 导语写明都是未经评审的预印本结论并链到证据章；五项原创去掉“首次”类措辞，ERH 一项注明未核对 |
| `docs/book/{zh,en}/number-theory-bridges.md` | `N = 1 + ⌈1/ε⌉`；Beal 一段补 `M < 2^{55}`、`k ≤ 38` 与“证明不依赖 abc 估计”；对照表按可核对的出处重写；去掉无出处的任职信息 |
| `docs/book/{zh,en}/verification-audit.md` | 检查器名单；42% 标明日期与分母；撤稿先例照 `history.md`；台账表下加三条读表说明（P0-4） |
| `content/{zh,en}/algorithms.json` | 公式用 `\mathbb{E}`；第二条公式换成单调性不等式加临界比值；每页加 `sources`；说明、步骤、坑点里的裸上下标收进 `$…$`；925 模块与 176,218 行统一；各加一条坑点 |
| `content/{zh,en}/home.json` | 公式用 `\mathbb{E}`；两条“关键边界”改成与正文一致的说法 |
| `lean/Challenge/Main.lean`、`formalization.manifest.json` | 文档串与标题如实描述；陈述与状态不变 |
| `README.md`、`AGENTS.md` | 证据状态声明；向量机制；新增第 5 条规则“表述跟着出处走” |

## 4. 系统性重构方案

### 4.1 三个参照仓各取什么

| 参照 | 它做对的事 | 本仓怎么用 |
|---|---|---|
| `cryptography-lab` | `handbook.json` 按领域分，每个领域带一个“要回答的问题”；“体系导读”是另一条线性阅读路径，每章列出它指向的页面与**尚无专页的缺口**；`lab-core.js` 与界面分开，用标准测试向量同时测 Python 与浏览器；检查器拒绝章号、拒绝未知 TeX | 导读与地图分成两套数据；缺口显式登记；数值内核分离（本轮已做） |
| `integer-factorization-lab` | `sources.json` 逐条记录来源、保存状态与校验和；`implementation-coverage.json` 记录哪个算法有哪种实现；研究快照有核查日期 | 来源表与覆盖表照搬思路 |
| `math-formalization-template` | 一张节点表 `nodes.yaml`（定义、引理、定理，带依赖、出处、Lean 声明），书页、依赖图、Lean 页都从它取数；节点状态由脚本从 Lean 源码与比对结果推出，不手写 | 概念与定理用节点表；状态分“上游”“外部审计”“本地”三栏，各由数据推出 |

这门学问的形状是“少数定义 + 两三条主干定理 + 四个应用家族”，证明都在别人的仓库里。所以它既不是算法目录，也不是本地形式化项目，而是**带证据台账的定理依赖图**。

### 4.2 五类对象与边界

| 对象 | 是什么 | 不是什么 | 数据文件 | 路由 |
|---|---|---|---|---|
| 概念 | 一个定义：谱点、限制、放置张量、平均宽度、价格、张量泛函、`soft_w`、高度、r-full | 不含证明，不含历史 | `content/nodes.json`（`kind: definition`） | `#/node/<id>` |
| 定理 | 一条陈述：假设、结论、出处到定理号、依赖哪些节点、三栏状态 | 不展开计算 | `content/nodes.json`（`kind: theorem` 等） | `#/node/<id>` |
| 机制 | 一个可以手算的现象，把一两条定理落到具体数字上：图、小例、常见误读 | 不负责陈述定理（引用节点） | `content/mechanisms.json` | `#/mechanism/<id>` |
| 实验 | 一个可运行的计算：输入模式、内核函数、Python 对应函数、向量键 | 不解释数学（链到机制） | `content/labs.json` | `#/lab/<id>` |
| 审计 | 一条外部检查记录或一条本地 Lean 声明 | 不是数学状态 | `content/audits.json`、`lean/docs/formalization.json` | `#/evidence`、`#/audit/<id>` |

另有三张支撑表：`content/sources.json`（论文与文档）、`content/notation.json`（记号）、`content/book.json`（导读顺序）。

**保留、拆分、新增**

| 处置 | 对象 |
|---|---|
| 直接保留 | `web/lib.js`、`web/i18n.js`、`web/lab-core.js`、`scripts/markdown.mjs`、`scripts/check.mjs` 的框架、`atglab/` 三个模块、共享向量机制、五篇文章的正文（拆后分流）、三张图 |
| 拆分或改名 | `algorithms.json` → `mechanisms.json`（去掉 `input`、`output`、`pseudocode` 三个必填项，改为可选的“计算配方”）；路由 `#/algorithm/` 保留为别名；`verification-audit.md` 的表格 → `audits.json`，正文只留解释；`number-theory-bridges.md` 拆成四个家族页；`genealogy.md` 从第一章移到“来源与谱系”一组 |
| 新增 | `nodes.json`、`sources.json`、`notation.json`、`audits.json`、`labs.json`、`map.json`；地图页、节点页、证据页三个视图；审计抓取脚本 |

### 4.3 数据模型草案

`content/nodes.json` 的一个节点：

```json
{
  "id": "euclidean-prices",
  "kind": "theorem",
  "domain": "euclidean",
  "title": {"zh": "欧氏价格定理", "en": "Euclidean prices"},
  "statement": {"zh": "…", "en": "…"},
  "deps": ["spectral-point", "placed-tensor", "mean-width", "spectral-flat-existence"],
  "sources": [{"paper": "euclidean-geometry", "ref": "Theorem 1.1", "checked": "intro-tex"}],
  "status": {
    "math": "preprint-claim",
    "upstreamLean": {"coverage": "partial", "scopeDoc": "openai/math lean/docs/379.md", "note": "finite-dimensional only"},
    "audits": [],
    "localLean": []
  },
  "mechanisms": ["mean-width-pricing"],
  "labs": ["mean-width"],
  "notation": ["W", "H", "F_S", "Delta_S"]
}
```

`sources[].checked` 取 `intro-tex`（对照过引言源码）、`pdf`（对照过正文）、`secondary`、`unchecked`，页面上直接显示。P1-10 那样的公式就会带着 `unchecked` 上屏，而不是看起来和别的一样可靠。

`status.math` 取 `classical`（已发表的经典结果）、`preprint-claim`、`withdrawn`；不设“已证明”，除非有同行评审出处。

`content/audits.json` 的一条：

```json
{
  "id": "mit-vojta",
  "auditor": "Andrew Sutherland (MIT)",
  "url": "https://math.mit.edu/~drew/vojta/",
  "family": 383,
  "upstream": {"repo": "openai/math", "commit": "0a7d702ba75d", "lean": "v4.34.1", "mathlib": "d13f23b7"},
  "size": {"modules": 1789, "lines": 374926},
  "pageUpdatedAt": "2026-12-12T21:39Z",
  "retrievedAt": "2026-12-15T15:00Z",
  "headline": "partial",
  "challenges": [
    {"name": "TruncatedVojta", "matchesFormalConjectures": false,
     "checks": [{"name": "lake comparator", "result": "fail", "note": "auxiliary proof term differs; statements agree"},
                {"name": "leanchecker", "result": "pass"}, {"name": "lean4lean", "result": "pass"},
                {"name": "nanoda", "result": "pass"}, {"name": "con-leche", "result": "pass"}, {"name": "con-ron", "result": "pass"}]}
  ],
  "covers": ["truncated-vojta", "strong-bombieri-lang"],
  "notCovered": [],
  "history": [],
  "transcription": {"method": "manual", "by": "reviewer", "reconciled": false, "note": "ledger row says d8a83e95 / all pass; not re-verified"}
}
```

要点：每条有 `retrievedAt` 与 `pageUpdatedAt`；逐项检查而不是一句“通过”；`covers` 指向节点，节点页由此自动显示“哪条外部审计覆盖了它”；`transcription.reconciled` 为假时页面显示警示。配一个 `scripts/fetch_audits.mjs`：抓页面、解析摘要表、与 `audits.json` 比对并报告差异，由人确认后写入，不自动改数据。

### 4.4 知识地图：分域矩阵加依赖图

矩阵的行是领域，列是层次，格子里是节点：

| 领域 \ 层次 | 先修（人类已有） | 定义 | 主干定理 | 机制与实验 | 应用 |
|---|---|---|---|---|---|
| A 张量与渐近谱 | 张量秩、限制、Strassen 渐近谱、支持泛函与量子泛函 | 谱点、价格 | — | 切割秩与方格反例 | — |
| B 欧氏张量几何 | 凸体平均宽度、Hilbert 空间 | 放置张量、导线、共享标签、谱平直 | 欧氏价格、谱平直存在、平直定律、增量界 | 平均宽度定价 | 向日葵、Valiant 分层、傅里叶、整数乘法 |
| C 非正曲率与矩阵乘法 | CAT(0)、度量树、非线性谱微积分 | 谱空间、三脚架、球面张量 | 非正曲率定理、`ω = 9/4`、矩形指数公式 | 临界三脚架、矩形指数 | 边界秩、电路下界 |
| D 算术张量几何 | 乘积公式、Smith 标准型、高度、阿代尔向量丛 | 加权导线长度、张量泛函、`soft_w`、局部与几何泛函、`h_∞` | 双误差界、同时阿代尔比较、此前的全虚域版本 | Smith 降秩、双误差界求值、`soft_w` | — |
| E 周期与超越 | Hodge 结构变分、周期、Schanuel 猜想 | 滤过的编码、传输能量 | 传输定理、单值与周期关系 | 旗位移小例 | Schanuel、奇数 ζ 值、Leopoldt、Mumford–Tate |
| F 丢番图与高度 | abc、Vojta、Roth、子空间定理 | 截断计数、移动除子 | 有效 abc、移动二元型、曲线上的一致高度 | abc 质量、塔函数 | Bombieri–Lang、Zilber–Pink |
| G ζ 函数 | Stepanov–Bombieri、Dedekind ζ | 加权素数计数、张量替代行列式 | ERH、Hecke 与 Artin 推论 | 曲线与整数对照表 | RH、GRH |
| H 高次幂方程 | 广义费马方程、Darmon–Granville、Fontaine `A_inf` | r-full、本原和、`P(T)`、两层局部量 | 绝对谱高度不等式、三阶素数定理、爱森斯坦整数定理、Beal | 两层探测、r-full 诊断 | 费马大定理、Nagell–Ljunggren、Catalan、EMW |
| Z 证据 | Lean 内核、Comparator、三条公理 | 四维口径 | — | 审计台账 | — |

依赖图由 `nodes.json` 的 `deps` 生成，按领域分泳道、按层次从左到右排。节点用三枚小标记分别表示上游形式化、外部审计、本地声明；数学状态用边框表示。这符合 `AUTHORING.md` 的制图原则：定理依赖图是唯一值得画连线的图。

顶栏：**导读 · 知识地图 · 概念与定理 · 机制 · 实验 · 证据与审计**，右侧搜索、语言、明暗。

### 4.5 数值：单一事实源的完整形态

本轮搭了第一层（`atglab` → 向量 → `lab-core.js`、图示、小例）。目标形态再加三层：

1. `labs.json` 声明每个实验的输入模式、内核函数名、Python 函数名、向量键；检查器据此断言三者都存在，实验页据此生成表单与“用 Python 复现”的一行命令。
2. 向量分两类：手挑的命名用例（进正文的那些）与每个函数 200 组带种子的随机用例。后者只在测试里用，不进站。
3. 内核函数一律返回结构化结果，界面与图示都只做格式化。检查器扫描 `diagrams.js` 与 `lab.js`，出现两位以上小数的字面量就报错。

不做的事：不把 Python 编译成 JavaScript，不引入 WebAssembly。两份手写实现加共享向量已经够用，而且两种语言各自可读。

### 4.6 本地 Lean 的定位

本仓不重放别人的百万行证明。本地 Lean 只做两件事：

1. **陈述对照**：把上游 Comparator 挑战文件里与本站相关的陈述逐字抄进 `lean/Challenge/`（需要 Mathlib），用一个小脚本对比上游文件的对应行，字符不一致就失败。这样“逐字一致”是机器检查出来的。
2. **小引理自证**：附录 A 的矩阵不等式、`soft_w` 的基本性质、`b_T` 的初等性质、`D ≥ 周长/ω` 这类算术，用 Mathlib 证明，零 `sorry`。这部分可以如实标 `proved`。

为此需要 `lakefile.toml`、`lake-manifest.json`、与上游一致的工具链，以及 CI 里的构建。

## 5. 分阶段计划

工作量：S ≤ 2 人日，M ≈ 1 周，L ≈ 2–3 周，XL ≥ 1 个月。

### Phase 1：对象模型与证据地基（L）

目标：把“算法页模板”换成五类对象，把所有事实挂到可核对的来源上。不加新数学内容，只把现有内容搬进新模型并补齐证据。

| 交付物 | 明细 |
|---|---|
| 来源表 | `content/sources.json`：Family 379 的 7 篇、382 的 8 篇、383 的 3 篇、384 的 1 篇、385 的 4 篇，加 `history.md` 与五份 `lean/docs/*.md`。字段含 `texDate`、`folderDate`、`releaseDate`、链接、核对日期、核对方式 |
| 节点表 | `content/nodes.json` 首批约 30 个节点：现有五篇文章与三个机制页里出现的全部定义与定理（4.4 矩阵里 A–D 行与 H 行的定义和主干定理） |
| 记号表 | `content/notation.json`，覆盖 P1-5 列的全部冲突；节点页与机制页侧栏显示本页用到的记号 |
| 审计台账数据化 | `content/audits.json` 8 条加 Family 379 的空条目；`scripts/fetch_audits.mjs`；证据页 `#/evidence` 与审计详情页；**先解决 `vojta/` 与 `zilber-pink/` 的对账** |
| 机制页迁移 | `algorithms.json` → `mechanisms.json`；三个页面改为引用节点；`#/algorithm/` 作为别名 |
| 原文核对 | 取得《Absolute spectral height inequalities》与 ERH 论文的引言全文，逐条核对 `b_T`、`d_v`、`0.8588`、`T = 3`、`b^m ≡ b (mod q)`，把相应 `checked` 从 `unchecked` 改掉或改正公式 |
| 公式渲染 | 构建期 KaTeX（作为唯一的开发依赖，输出 HTML，不带运行时）；源文件里的 Unicode 权宜写法改回 TeX；`mathHTML` 留作无依赖的后备 |
| Markdown | 嵌套列表；` ```figure ` 占位由前端填充 |
| `atglab` | `rectangular_exponent(a, b, c)`（公式取自 `lean_379.md`，测试 `ω(1,1,1) = 9/4`、`ω(1,1,t) = 2 ⇔ t ≤ 1/2`、对称性）；`two_error_bound(...)`（P1-7 的定量界求值，测试每份亏损随 n 趋于 0）；两者进向量与 `lab-core.js` |
| 机制页正文 | `adelic-smith-comparison` 写入附录 A 的证明，并明确“矩阵情形是初等的” |
| 工程 | GitHub Actions：`npm run check` 加 `npm run build`；`data.json` 去掉文章原文，改存纯文本索引；`AUTHORING.md` 改写成本站约定 |

依赖顺序：来源表 → 节点表与记号表 → 机制页迁移 → 视图；审计数据化与原文核对可并行。

硬性验收：
- 检查器新增并通过：每个节点至少一条来源且定位到定理号或节号；每个机制页引用的节点存在；每条审计的 `covers` 指向存在的节点；`reconciled: false` 的条目数为 0，或在页面上带警示。
- 站内不再有任何状态是手写在标题或正文里的。
- `unchecked` 的公式数为 0，或逐条列在证据页的“待核对”清单里。
- 旧链接 `#/algorithm/<id>`、`#/read/<id>` 全部可达。

### Phase 2：欧氏与 CAT(0) 张量谱几何完整树（L）

目标：把 Family 379 讲完整，让读者不看论文也能说清“价格是什么、为什么是半周长、为什么欧氏只给 2、三脚架为什么临界”。

| 交付物 | 明细 |
|---|---|
| 先修页 4 个 | `prereq-tensor-rank`（秩、边界秩、限制、退化）、`prereq-asymptotic-spectrum`（Strassen 对偶、谱点的例子：切割秩）、`prereq-cat0`（比较三角形、四点不等式、度量树）、`prereq-mean-width`（支撑函数、Cauchy 周长公式、高斯形式） |
| 节点约 25 个 | 导线三角不等式、沿区间插入点位、外代数与凸性、四边形不等式与非正曲率、平直定律、增量界、求和界（`m` 个备选至多加 `W(S) log₂ m`）、图张量的价格、谱平直存在、`ω = 9/4`、边界秩与电路门数推论、矩形下界 `max{ab, bc, ca, (abc)^{3/4}}`、对偶指数、三脚架命题、球面张量价格、独立列表下界、对数削减定理 |
| 机制页 4 个 | `cut-rank-and-square`（方格四角的两个切割：几何平均为何不是谱点）、`sum-bound`（备选之和的价格）、`rectangular-exponent`、`tripod-critical-rate`（三脚架命题的拆解：一条长臂的极限与多项式乘法的刚性） |
| 应用概览页 5 个 | Family 379 另外五篇各一页，只写陈述、ATG 在其中的作用、上游形式化范围 |
| 图 6 张 | 三角形上共享比特与三条导线；方格两条中线的切割；凸包吸收（点在包内与包外）；三脚架与欧氏三角形并排（已有，重排）；矩形指数随 `t` 的曲线；Family 379 证明的两条分支流程 |
| 实验 | 平均宽度实验改成可拖点的 SVG，实时显示凸包、`W(S)` 与追加一点的增量；`cut-rank` 实验：输入小张量，算各切割的秩及其加权几何平均；矩形指数计算器；输入写进 URL |
| `atglab` | `tensors.py`：小张量的展平秩（有理数高斯消元）、张量积、直和、限制；`mean_width_nd`（高斯蒙特卡洛，任意维）；方格反例的数值复现 |

验收：
- 方格反例的数字（`√2`、`3`、`2√2`）出自 `atglab.tensors` 并进向量。
- 三脚架页给出共享率的完整论证或逐步引用，`D = 8/3` 的 `checked` 不再是 `intro-tex`。
- 每个新页面中英文齐备，检查器的结构对称通过。

### Phase 3：算术侧与四大家族（XL）

目标：领域 D–H 各有一条读得下去的主线。

| 交付物 | 明细 |
|---|---|
| D 算术张量几何 | 节点：加权导线长度、两种误差分别的界、域迹论证、张量泛函三条规则、此前全虚域版本（`P_v ≤ H + λ ln F_v`）、同时阿代尔比较、频率区间测量。机制页 `two-error-stability`（三角形共享 n 比特的 `3n/2` 例子配求值器）、`soft-direct-sum` |
| E 周期与超越 | 一章加约 8 个节点：滤过编码、位移度量、传输能量、传输定理、单值与周期关系、Schanuel、奇数 ζ 值、Leopoldt。机制页 `flag-displacement`。明确标出哪些不在形式化范围 |
| F 丢番图 | 一章加约 8 个节点：有效 abc（含 `N`、塔函数）、移动二元型定理、曲线上一致高度 `((2g−2+#D)/N − η) h(P) ≤ …`、由它推 abc 的三行、指数 `1+ε` 最优的两个例子。实验 `abc-explorer`：给定范围枚举高质量三元组、画质量分布 |
| G ζ 函数 | 一章加约 6 个节点：Stepanov 的点数论证、Bombieri 的 `r(N+1) ≤ rQ + (2g+1)Q`、整数侧的类比 `r Σ ln p ≤ ln|n|`、张量如何取代行列式、ERH、推论及其界限。机制页 `stepanov-on-the-line`（`∏(t−a)^r = (t^Q − t)^r` 的小域手算） |
| H 高次幂方程 | 一章加约 10 个节点：r-full、本原和、三阶素数定理两条界、两个覆叠与平均高度、绝对谱高度不等式、爱森斯坦整数定理、两立方的处理、Beal、推论（FLT、Nagell–Ljunggren、Catalan）、EMW。实验 `r-full-sums`：在界内枚举 3-full 本原和，复现 Browkin–Brzeziński 例子所在的族 |
| 本地 Lean | `lakefile.toml` 加 Mathlib；`Challenge/` 逐字抄入 Beal、FLT、RH、经典 abc、`ω = 9/4` 的上游陈述并配逐行比对脚本；`Solution/` 证明附录 A、`soft_w` 性质、`b_T ≤ d`、`D ≥ 周长/ω` |
| 图 8 张 | 双误差分解示意；`soft_w` 随温度从 max 到 log-sum-exp；曲线与整数对照；两层量随 `m` 的柱图（已有）；三种签名在 `1/i+1/j+1/k` 平面上的位置；四大家族与基础论文的依赖图；abc 质量散点；审计时间线 |

验收：
- 领域 D–H 每个主干定理节点都有出处到定理号、形式化范围一句、至少一个机制页或小例。
- `lake build` 在 CI 通过；本地 `proved` 条目零 `sorry`；陈述比对脚本对每条抄录的陈述通过。
- 每个新实验的内核函数有 Python 对应与向量。

### Phase 4：联动、自动化与研究工具（L）

| 交付物 | 明细 |
|---|---|
| 依赖图视图 | `#/map` 的图模式：泳道、筛选（领域、状态、是否有审计覆盖）、点击节点展开卡片 |
| 审计自动化 | 定时运行 `fetch_audits.mjs`，页面变化时开议题并附差异；审计历史时间线 |
| 上游追踪 | 记录 `openai/math` 的提交号；上游 `history.md`、`CONTENTS.md`、`lean/docs/` 变化时提示受影响的节点 |
| 两条路线对照 | Alpöge–Claude 的 41 条陈述与本站节点的对应表：同一猜想在两边的 Lean 陈述并排 |
| 阅读路径 | 三条：复杂度背景的读者、数论背景的读者、只关心证据状态的读者；每条 6–8 页 |
| 开放问题页 | 论文与评论里明确留下的问题：`α` 的确切值、`r = 1/2` 是否可达、3-full 本原和的界、哪些正文还没有人读完 |
| 质量 | jsdom 下的路由测试；链接检查扩展到外链存活；无障碍检查；打印样式 |

验收：
- 任一节点页能在两次点击内到达它的出处、它的审计记录、它的实验。
- 上游或审计页变化后 24 小时内仓库里有对应议题。

## 6. 完整内容与实验总清单

状态：✅ 已有；◐ 已有但要重写或迁移；○ 待建。阶段指计划完成的 Phase。

### 6.1 导读与专题

| ID | 标题 | 状态 | 阶段 |
|---|---|---|---|
| `guide-what-is-atg` | 这门学问在回答什么问题 | ○ | 1 |
| `genealogy` | 谱系与原创性 | ◐ 移到“来源”组 | 1 |
| `euclidean-cat0` | 欧氏张量谱几何与 CAT(0) | ◐ 拆成节点后保留为导读 | 2 |
| `adelic-comparison` | 双误差稳定性与阿代尔比较 | ◐ 同上 | 3 |
| `family-379-overview` | Family 379 七篇总览 | ○ | 2 |
| `family-382-transcendence` | 周期与超越 | ○（现为表格一行） | 3 |
| `family-383-diophantine` | abc、Vojta、Zilber–Pink | ○ | 3 |
| `family-384-erh` | 张量版 Stepanov–Bombieri 与 ERH | ○ | 3 |
| `family-385-beal` | Beal 猜想与强幂数 | ○ | 3 |
| `two-routes` | 两条路线对照 | ◐ 现在 `number-theory-bridges` 后半 | 4 |
| `verification-audit` | 四维证据口径 | ◐ 表格移入数据 | 1 |
| `notation` | 记号表与对数约定 | ○ | 1 |
| `open-questions` | 开放问题 | ○ | 4 |

### 6.2 先修页

| ID | 内容 | 阶段 |
|---|---|---|
| `prereq-tensor-rank` | 秩、边界秩、限制、退化、矩阵乘法张量 | 2 |
| `prereq-asymptotic-spectrum` | Strassen 渐近谱与对偶、支持泛函、量子泛函 | 2 |
| `prereq-cat0` | CAT(0)、Hadamard 空间、度量树 | 2 |
| `prereq-mean-width` | 支撑函数、平均宽度、Cauchy 公式 | 2 |
| `prereq-product-formula` | 赋值、乘积公式、高度 | 3 |
| `prereq-smith-form` | Smith 标准型、行列式因子、模 p 的秩 | 1 |
| `prereq-stepanov` | Stepanov 与 Bombieri 的重数法 | 3 |
| `prereq-ainf` | Witt 向量、`A_inf`、`θ` 与 `ξ` | 3 |
| `prereq-hodge` | Hodge 滤过、周期映射、Griffiths 横截性 | 3 |
| `prereq-lean-audit` | 内核、公理、Comparator、陈述忠实度 | 1 |

### 6.3 概念与定理节点（按领域）

| 领域 | 节点 | 阶段 |
|---|---|---|
| A | `spectral-point`、`restriction`、`price`、`cut-rank`、`direct-sum-on-sites` | 1 |
| B | `placed-tensor`、`wire`、`shared-label`、`mean-width`、`euclidean-prices`、`spectral-flat`、`spectral-flat-existence`、`flat-law`、`incremental-bound`、`hull-absorption` | 1 |
| B | `sum-bound`、`graph-tensor-price`、`wire-triangle-inequality`、`site-insertion`、`exterior-convexity` | 2 |
| C | `spectral-space`、`quadrilateral-inequality`、`nonpositive-curvature`、`tripod`、`shared-rate-bound`、`critical-tripod`、`matmul-exponent`、`border-rank-bound`、`circuit-gate-bound`、`rectangular-exponent`、`dual-exponent`、`sphere-tensor`、`independent-lists-bound`、`log-shaving` | 1（前 7 个）、2 |
| D | `weighted-wire-length`、`two-error-bound`、`per-copy-corollary`、`tensor-functional`、`soft-w`、`geometric-functional`、`local-functional`、`archimedean-size`、`smith-rank-drop`、`simultaneous-adelic-comparison` | 1 |
| D | `separate-error-bounds`、`field-trace-argument`、`totally-imaginary-comparison`、`frequency-interval-measurement` | 3 |
| E | `filtration-encoding`、`displacement-metric`、`transport-energy`、`transport-theorem`、`period-relations`、`schanuel`、`odd-zeta-independence`、`leopoldt` | 3 |
| F | `radical`、`tower-function`、`effective-abc`、`moving-binary-forms`、`uniform-heights-on-curves`、`truncated-vojta`、`strong-bombieri-lang`、`effective-zilber-pink` | 3 |
| G | `stepanov-point-count`、`bombieri-bound`、`weighted-prime-count`、`tensor-for-determinant`、`erh`、`hecke-artin-corollary` | 3 |
| H | `r-full`、`primitive-sum`、`order-three-product`、`two-layer-quantities`、`absolute-spectral-height`、`primes-of-order-three`、`two-covers`、`eisenstein-theorem`、`beal`、`flt-corollary`、`nagell-ljunggren`、`signed-catalan`、`emw` | 1（前 5 个）、3 |

### 6.4 机制页

| ID | 内容 | 状态 | 阶段 |
|---|---|---|---|
| `mean-width-pricing` | 半周长定价与临界三脚架的算术 | ◐ | 1 |
| `adelic-smith-comparison` | Smith 降秩不等式，含初等证明 | ◐ | 1 |
| `spectral-height-beal` | 两层局部量与 `b_T` | ◐ 待核对原文 | 1 |
| `cut-rank-and-square` | 切割秩的平均为何不是谱点 | ○ | 2 |
| `sum-bound` | 备选之和的价格 | ○ | 2 |
| `rectangular-exponent` | 矩形指数公式与对偶指数 | ○ | 2 |
| `tripod-critical-rate` | 三脚架共享率的确定 | ○ | 2 |
| `two-error-stability` | `3n/2` 例子与定量界 | ○ | 3 |
| `soft-direct-sum` | 带温度的直和 | ○ | 3 |
| `flag-displacement` | 一步旗替换的位移 `2(p−q)` | ○ | 3 |
| `stepanov-on-the-line` | 射影直线上的重数法 | ○ | 3 |
| `abc-from-moving-forms` | 由二元型定理推 abc | ○ | 3 |
| `beal-two-covers` | 6 次与 12 次覆叠上的速率 | ○ | 3 |

### 6.5 实验、内核与 Python 模块

| 实验 ID | 计算 | `web/lab-core.js` | `atglab` | 状态 | 阶段 |
|---|---|---|---|---|---|
| `mean-width` | 凸包、`W(S)`、增量 | `meanWidth2D` | `mean_width.mean_width_2d` | ✅ 待加拖点 | 2 |
| `tripod` | `D ≥ 周长/ω`、临界比值 | `tripodRatio`、`minSharedLabelRate` | `mean_width.tripod_matrix_exponent` | ✅ 无界面 | 1 |
| `adelic` | Smith 因子上的降秩界 | `smithAdelic` | `adelic.smith_adelic_comparison` | ✅ | — |
| `adelic-matrix` | 输入整矩阵，求不变因子再检验 | `smithInvariantFactors`（待写） | `adelic.matrix_adelic_comparison` | ◐ 仅 Python | 1 |
| `spectral-height` | 两层量、`b_T`、abc 统计 | `twoLayer`、`bT`、`abcStats` | `spectral_height.*` | ✅ 待核对 | 1 |
| `soft-w` | 温度从 0 到大时的直和值 | `softW` | `mean_width.soft_w` | ✅ 无界面 | 3 |
| `rectangular-exponent` | `ω(a,b,c)` | 待写 | 待写 | ○ | 1 |
| `two-error-bound` | 定量界与每份亏损 | 待写 | 待写 | ○ | 1 |
| `cut-rank` | 小张量各切割的秩 | 待写 | `tensors.py`（待写） | ○ | 2 |
| `mean-width-nd` | 任意维的高斯估计 | 待写 | 待写 | ○ | 2 |
| `abc-explorer` | 高质量三元组枚举 | 待写 | 待写 | ○ | 3 |
| `r-full-sums` | 界内的 3-full 本原和 | 待写 | `spectral_height.check_primitive_sum_orders` 扩展 | ○ | 3 |
| `tower` | `tow_h(t)` 的位数阶梯 | 待写 | 待写 | ○ | 3 |
| `stepanov-line` | 小域上的 `(t^Q − t)^r` | 待写 | 待写 | ○ | 3 |

测试文件：`tests/test_atglab.py`（性质与边界）、`tests/test_vectors.py`（回放）、`scripts/lab-core.test.mjs`（回放与浏览器边界）、`scripts/site.test.mjs`（页面、图示、表单）。每新增一个实验，四处各加一段。

### 6.6 图示

| ID | 内容 | 状态 | 阶段 |
|---|---|---|---|
| `fig-triangle-vs-tripod` | 欧氏三角形与三脚架 | ✅ 本轮重画 | — |
| `fig-smith-losses` | 逐素数损失柱图 | ✅ 现算 | — |
| `fig-two-layer` | `b_2`、`b_3` 随 `m` | ✅ 现算 | — |
| `fig-shared-vs-wires` | 一个共享比特与三条导线 | ○ | 2 |
| `fig-square-cuts` | 方格的两条切割 | ○ | 2 |
| `fig-hull-absorption` | 包内追加与包外追加 | ○ | 2 |
| `fig-rectangular-curve` | `ω(1,1,t)` | ○ | 2 |
| `fig-379-proof-map` | Family 379 证明的两条分支 | ○ | 2 |
| `fig-two-errors` | `Y^{⊗n} = Z + G + L` | ○ | 3 |
| `fig-soft-temperature` | `soft_w` 随温度 | ○ | 3 |
| `fig-curve-integer-dictionary` | 曲线与整数对照 | ○ | 3 |
| `fig-signatures` | 广义费马方程的签名分区 | ○ | 3 |
| `fig-family-dag` | 基础论文与四大家族的依赖 | ○ | 3 |
| `fig-audit-timeline` | 审计时间线 | ○ | 4 |
| `fig-node-dag` | 全站节点依赖图 | ○ | 4 |

### 6.7 审计与本地 Lean

| ID | 内容 | 状态 | 阶段 |
|---|---|---|---|
| `mit-beal`、`mit-erh`、`mit-abc`、`mit-vojta`、`mit-schanuel`、`mit-leopoldt`、`mit-zilber-pink`、`mit-alpoge` | 八条外部审计记录 | ◐ 在 Markdown 表里；其中两条待对账 | 1 |
| `upstream-379` | Family 379 的上游形式化范围（无外部审计） | ○ | 1 |
| `lean-beal-statement` | 逐字抄录的上游陈述加比对 | ◐ 现为改写 | 3 |
| `lean-flt-statement`、`lean-rh-statement`、`lean-abc-statement`、`lean-matmul-statement` | 同上 | ○ | 3 |
| `lean-smith-rank-drop` | 附录 A 的形式证明 | ○ | 3 |
| `lean-soft-w`、`lean-b-T`、`lean-shared-rate` | 小引理 | ○ | 3 |
| `lean-tripod-arith` | 现有的 `72 = 72` | ◐ 由 `lean-shared-rate` 取代 | 3 |

## 附录 A：矩阵原型的初等证明

这是评审时写下的推导，不出自论文。`tests/test_atglab.py::test_inequality_on_random_integer_matrices` 在 800 多个随机整矩阵上检验了其中每一步。

**命题。** 设 `T` 是秩 `q > 0` 的整矩阵，非零 Smith 因子为 `d_1, …, d_q`。对任意 `λ > 0`，

```
Σ_p ln( q / Σ_j |d_j|_p^λ )  ≤  (λ/q) · ln(d_1 ⋯ d_q)  ≤  λ · ln( ‖T‖_F / √q )  ≤  λ · ln ‖T‖_F .
```

**第一步（逐素数，Jensen）。** 记 `x_j = |d_j|_p^λ = p^{−λ v_p(d_j)}`。对数是凹函数，`ln((1/q) Σ x_j) ≥ (1/q) Σ ln x_j`，所以

```
ln( q / Σ_j x_j )  ≤  −(1/q) Σ_j ln x_j  =  (λ/q) · Σ_j v_p(d_j) · ln p .
```

对 `p` 求和，右边是 `(λ/q) ln(d_1 ⋯ d_q)`。

**第二步（Cauchy–Binet 与均值不等式）。** `d_1 ⋯ d_q` 是 `T` 的全部 `q` 阶子式的最大公因数，所以不超过任何一个非零子式的绝对值，更不超过全体 `q` 阶子式的平方和的平方根。由 Cauchy–Binet，这个平方和等于 `T Tᵀ` 的特征值的第 `q` 个初等对称多项式；秩为 `q` 时就是 `q` 个非零奇异值平方的乘积 `σ_1² ⋯ σ_q²`。再由均值不等式，

```
σ_1² ⋯ σ_q²  ≤  ( (σ_1² + ⋯ + σ_q²) / q )^q  =  ( ‖T‖_F² / q )^q .
```

于是 `d_1 ⋯ d_q ≤ (‖T‖_F / √q)^q`，取对数乘以 `λ/q` 即得。

**第三步。** `√q ≥ 1`。

**读法。** `q = 1` 时三处都是等号，就是乘积公式。`λ → 0` 时左端除以 `λ` 趋于 `(1/q) ln(d_1 ⋯ d_q)`，第一步渐近取等；`λ → ∞` 时左端趋于 `Σ_p ln(q / rank_p T)`，右端趋于无穷。所以矩阵情形并不深，它的作用是告诉读者高阶定理在 2 阶时长什么样；难处在于 3 阶以上没有 Smith 因子可以代入，定理要用一个几何泛函和逐素数的概率律来代替它。

## 附录 B：未做与未能验证

1. `vojta/`、`zilber-pink/` 两行审计状态没有与更新后的页面对上（1.6）。台账数字未改，只加了说明。
2. `beal/` 页面本身取不到，925 模块与 176,218 行靠二手转述印证。
3. 《Absolute spectral height inequalities》的引言不在缓存里，`b_T`、`d_v`、`0.8588` 没有核对；ERH 引言在缓存里被截断，辅助素数的构造没有核对。
4. 三脚架共享率 `8/3` 的确定过程（论文的三脚架命题）没有读到正文，只写了它与上界的关系和引言里的两句走向。
5. 没有在浏览器里打开页面目视检查。SVG 用 XML 解析器验证了格式，并按字符宽度估算了文字不越界；表单逻辑用替身对象测过。
6. Lean 文件只用 v4.36.0 与 v4.33.1 检查过，没有用仓库钉的 v4.34.1。
7. 英文正文的语气没有像中文那样逐句清理一遍。
8. 第 4–6 节是方案，没有实现任何一项。
