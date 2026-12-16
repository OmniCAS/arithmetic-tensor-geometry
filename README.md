# 算术张量几何 · Arithmetic Tensor Geometry (`OmniCAS/arithmetic-tensor-geometry`)

OmniCAS 面向**欧氏 / $\mathrm{CAT}(0)$ 张量谱几何**与**算术张量几何（Arithmetic Tensor Geometry, ATG）**的独立研究知识库、数值验证实验包与独立审计台账。

> **证据状态**：本站讨论的定理全部出自 2026 年 11–12 月尚未经同行评审的预印本；其中部分陈述有 Lean 证明并经第三方重放。数学状态、出处、Lean 状态与本地数值实验四者分开记录，见 `docs/book/*/verification-audit.md`。当前版本的评审意见、已知问题与分阶段计划见 [`docs/REVIEW-AND-ROADMAP.md`](docs/REVIEW-AND-ROADMAP.md)。

类比姊妹仓 [OmniCAS/cryptography-lab](https://github.com/OmniCAS/cryptography-lab) 与 [OmniCAS/integer-factorization-lab](https://github.com/OmniCAS/integer-factorization-lab)，本仓库把 2026 年 11–12 月兴起的算术张量几何新数学体系组织为：

1. **中英双语理论地图与章节书**（`docs/book/{zh,en}/`）：系统拆解人类已有地基（Strassen 张量渐近谱、$\mathrm{CAT}(0)$ 非正曲率几何、交叉分解、Gaudron–Rémond 张量斜率、Fontaine 周期环 $A_{\mathrm{inf}}$、Stepanov–Bombieri 方法）与 AI 新建结构（放置张量、双误差稳定性、同时阿代尔比较定理、绝对谱高度不等式、张量版 ERH），并横向对照同期 Alpöge–Anonymous–Claude 路线。
2. **核心机制独立页与具体数学图示**（`content/{zh,en}/algorithms.json`、`web/diagrams.js`）：逐一拆解「放置张量与 $\mathrm{CAT}(0)$ 9/4 三脚架」「Smith 降秩阿代尔比较」「Fontaine 两层局部探测与 Beal 谱高度界」，每页自带具体几何/数值 SVG 与可步进手算演示。
3. **纯标准库 Python 数值核验包**（`atglab/` + `tests/`）：可复现地计算 2D 凸包平均宽度与蒙特卡洛高斯期望、`soft_w` 温度直和、由 $\omega \le 9/4$ 迫出的临界共享率 $8/3$ 与三脚架比值、Smith 降秩阿代尔不等式（含对随机整矩阵先求 Smith 不变因子再检验）、Fontaine 两层局部量 $(c_v, d_v)$ 与 $b_T(c, d)$、$abc$ 质量及 $3$-full/$4$-full 素因子阶数诊断。`atglab/` 是参考实现，它生成的向量文件 `tests/fixtures/atg_vectors.json` 同时约束浏览器实现、图示与正文小例里的数字。
4. **零后端浏览器交互实验台**（`web/lab.js` 界面 + `web/lab-core.js` 数值内核）：直接在静态站中试算上述三组数学模型；内核与 `atglab/` 对同一份向量回放，防止两套实现漂移。
5. **四维证据独立分离与 MIT 审计台账**（`docs/book/*/verification-audit.md`、`lean/`）：严格区分数学状态、一手出处、本地参考声明（`stated`）与 MIT Andrew Sutherland 的外部多内核 Lean 4 审计结果（不虚标本地 `certified`）。

## 内容结构

| 部分 | 章节 / 机制页 | 对应源码 / 实验 |
|---|---|---|
| 一、理论谱系与核心公理 | 谱系与原创性 · 欧氏张量谱几何与 CAT(0) · 双误差稳定性与阿代尔比较 | `docs/book/{zh,en}/genealogy.md` 等 |
| 二、核心工具与机制拆解 | 放置张量与凸包平均宽度定价 · 阿代尔比较与 Smith 降秩 · Fontaine 两层探测与 Beal 谱高度 | `atglab/{mean_width,adelic,spectral_height}.py` |
| 三、数论应用与审计追踪 | 四大数论家族与 Alpöge–Claude 对照 · 四维证据口径与 MIT 多内核审计台账 | `docs/book/{zh,en}/verification-audit.md`, `lean/Challenge/Main.lean` |

## 本地构建与全量核验

```bash
# Node.js >= 20, Python >= 3.9（零外部依赖）
npm run formalization   # 从 lean/Challenge/Main.lean 导出声明索引并运行 sorry 防线检查
npm run vectors         # 由 atglab/ 重新生成共享向量 tests/fixtures/atg_vectors.json（改了数值代码后运行）
npm run check           # Lean 声明检查 + 向量过期检查 + 双语结构/链接/残留标记/小例数字检查 + JS 测试 + Python 测试
npm run build           # 生成纯静态站 dist/
npm run dev             # 本地预览 http://127.0.0.1:10374
python3 -m unittest discover -s tests -v
```

## 目录布局

```text
site.config.json          站点元数据与双语品牌配置
content/{zh,en}/          首页、知识地图、三个核心机制的结构化双语配置
docs/book/{zh,en}/        五篇中英双语理论研究与审计章节
docs/AUTHORING.md         OmniCAS 制图与四维证据写作规范
atglab/                   Python 教学与数值核验模块（零第三方依赖）
tests/                    Python 单元测试；tests/fixtures/atg_vectors.json 是 Python 与浏览器两套实现共用的向量
lean/                     本地参考陈述（stated）与声明导出脚本
web/                      零依赖静态前端（3 组由 lab-core.js 现算的 SVG、3 模式交互实验台）
scripts/                  build.mjs、check.mjs、dev.mjs、markdown.mjs、export_vectors.py、site.test.mjs、lab-core.test.mjs
docs/REVIEW-AND-ROADMAP.md  评审记录、问题清单、重构方案与分阶段计划
```

## 许可

代码（`atglab/`、`web/`、`scripts/`、`tests/`、`lean/`）采用 MIT 许可；文档与讲解正文（`docs/`、`content/`、`README.md`）采用 CC BY 4.0 许可，见 [LICENSE](LICENSE)。引用的外部预印本、源码与审计报告保留其原权利。
