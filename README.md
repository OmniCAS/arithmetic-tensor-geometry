# 算术张量几何 · Arithmetic Tensor Geometry (`OmniCAS/arithmetic-tensor-geometry`)

OmniCAS 面向**欧氏 / $\mathrm{CAT}(0)$ 张量谱几何**与**算术张量几何（Arithmetic Tensor Geometry, ATG）**的独立研究知识库、数值验证实验包与独立审计台账。

调研窗口为 2026-10-16 至 2026-12-16。核心文献取自 [OpenAI 发布记录](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/history.md) 中的 23 篇预印本，包含 11 月 24 日的 7 篇、12 月 12 日的 8 + 3 + 1 篇和 12 月 14 日的 4 篇。另收录外部论文、讲解与复核。每个新结果按来源及条件陈述，数学论证、来源、外部核验和本地实验分开记录。

## 研究生阅读路线

入口为 `#/learn`。默认读者熟悉代数和分析。可以按问题直接进入论文，或先读[从双线性算法到渐近谱](docs/book/zh/tensor-basics.md)和[从乘积公式到局部损失](docs/book/zh/local-basics.md)。后三讲按方向选读，分别是[周期与单值群](docs/book/zh/period-basics.md)、[显式公式与素数超额](docs/book/zh/prime-basics.md)和[射影高度与接触重数](docs/book/zh/height-basics.md)。各讲配有可展开的自测推导。

在 `content/{zh,en}/learn.json` 同步维护两种语言的路线。每步的 section 和 until 是从 1 开始的二级标题序号，含首尾。切换语言时用对应章节的小节定位，读完指定范围可直接进入下一步。阅读顺序不代表定理的引用顺序。

## 阅读路径

- 从 [一个比特与素数](docs/book/zh/first-steps.md) 入门。站内可拖动指数，对比模 2 的秩和局部损失。
- 在 #/papers 按问题、定理和编号查 23 篇导读。每篇含原始 PDF 页码、TeX、关联文章、论证位置与 Lean 范围。编号后缀按各组 lean/docs 中的论文顺序排列，展示顺序按阅读关系排列。
- [欧氏几何与复杂度](docs/book/zh/euclidean-cat0.md) 和 [双误差与阿代尔比较](docs/book/zh/adelic-comparison.md) 说明可迁移的工具。[数论分支总览](docs/book/zh/number-theory-bridges.md) 解释不同论文的具体引用关系。
- 分别阅读 [周期与超越](docs/book/zh/periods.md)、[素数、零点与高度](docs/book/zh/zeta-and-heights.md)、[谱高度与强幂数](docs/book/zh/spectral-height.md)。后者区分原文推导、实际复算的有限枚举和未重跑的搜索。
- [后续研究](docs/book/zh/follow-ups.md) 收录图张量、有限精度检索、数论算例及 Gamma 值的进展。其他延伸接在相应主题章末。[独立核验](docs/book/zh/verification-audit.md) 对照 Andrew Sutherland 的来源页。本站 Lean 文件只有两项参考陈述，未在本地重放上游证明。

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
content/papers.json       固定提交、各篇题名、页码、相关论文及讲解小节序号
content/audits.json       逐项审计版本、检查器结果与边界说明
content/{zh,en}/          首页、地图、三个机制和逐篇导读的双语内容
docs/book/{zh,en}/        十五篇中英双语讲解与审计章节
docs/AUTHORING.md         OmniCAS 制图与四维证据写作规范
atglab/                   Python 教学与数值核验模块（零第三方依赖）
tests/                    Python 单元测试；tests/fixtures/atg_vectors.json 是 Python 与浏览器两套实现共用的向量
lean/                     本地参考陈述（stated）与声明导出脚本
web/                      零依赖静态前端（论文检索、可视化与四模式交互实验台）
scripts/                  build.mjs、check.mjs、dev.mjs、markdown.mjs、export_vectors.py、site.test.mjs、lab-core.test.mjs
docs/REVIEW-AND-ROADMAP.md  评审记录、问题清单、重构方案与分阶段计划
```

## 许可

代码（`atglab/`、`web/`、`scripts/`、`tests/`、`lean/`）采用 MIT 许可；文档与讲解正文（`docs/`、`content/`、`README.md`）采用 CC BY 4.0 许可，见 [LICENSE](LICENSE)。引用的外部预印本、源码与审计报告保留其原权利。
