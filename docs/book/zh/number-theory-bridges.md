# 四大数论家族与同期对照路线

在 2026 年 12 月 12 日至 14 日的两次集中更新中，OpenAI 仓库将算术张量几何推进到数论与算术几何的四个核心家族（共 16 篇稿件）；几乎同一周，Levent Alpöge 与一位匿名合作者借助 Claude，沿着截然不同的传统算术几何路线也提交了覆盖部分相同猜想的大规模 Lean 证明。

## OpenAI 算术张量几何四大数论家族

| 家族编号 | 发布日期 | 稿件数 | 核心覆盖命题 | ATG 的具体落点 |
|---|---|---|---|---|
| **Family 382**（超越数与周期） | 2026-12-12 | 8 篇 | 复与 $p$-adic Schanuel 猜想（含 $e, \pi$ 代数无关、四指数猜想）、$\pi, ζ(3), ζ(5), \dots$ 联合代数独立、Zagier 多重 zeta 维数公式、Leopoldt 与 Gross–Kuz'min、Abel 簇 Mumford–Tate 猜想 | ATG 基础 + Hodge 滤过阿代尔比较 + 周期单值群，排除周期与指数值间的异常代数关系。 |
| **Family 383**（丢番图几何） | 2026-12-12 | 3 篇 | 有效 $abc$ 猜想（$c \le \max\{\mathrm{tow}_6(10^{15}N), \mathrm{rad}(abc)^{1+ε}\}$，其中 $N = 1 + \lceil 1/ε \rceil$；有理 $ε$ 下最小常数 $K_ε$ 可计算）、数域 $abc$、有效截断 Vojta 不等式与强 Bombieri–Lang、混合 Shimura 簇有效 Zilber–Pink | 把互素三元组或有理点在边界除子处的接触重数编码进多素数同余逼近矩阵/张量，由谱比较推出截断高度不等式。 |
| **Family 384**（解析数论） | 2026-12-12 | 1 篇 | 任意数域 Dedekind $ζ_K(s)$ 的扩展黎曼猜想（ERH），含经典 RH、本原 Dirichlet $L$ 函数 GRH、有限阶 Hecke 与 Artin $L$ 函数 | **张量版 Stepanov–Bombieri 方法**：以有限域曲线上的重数法为模型，对素数做加权计数，并用张量取代单个行列式来给每个素数高重数（辅助素数 $q$ 与 $b^m \equiv b \pmod{q}$ 等细节出自论文正文，尚未逐条核对）。 |
| **Family 385**（高次幂方程） | 2026-12-14 | 4 篇 | Beal 猜想（$x^i + y^j = z^k, i,j,k \ge 3 \implies \gcd(x,y,z) > 1$）、费马大定理新证（Lean 6 行推论）、正整数 Nagell–Ljunggren 方程、有理带符号 Catalan 方程、Erdős–Mollin–Walsh（EMW）三连续强幂数猜想 | 绕过有效 $abc$ 的 6 层指数塔，用同时阿代尔比较 + $A_{\mathrm{inf}}$ 绝对谱高度不等式 + 6 次/12 次覆叠（$U^6=1$）+ 爱森斯坦整数分解压出小常数界 $M < 2^{57}$。 |

```figure
fig-four-families
```

## 为何有效 abc 不能直接秒杀 Beal？

按 Darmon–Granville 的标准归约，对双曲签名（$1/i + 1/j + 1/k < 1$）的本原解套用 Family 383 的有效 $abc$（取 $ε = 1/42$），得到的统一上界是 6 层指数塔 $\mathrm{tow}_6(43 \cdot 10^{15})$，完全超出任何计算机穷举范围。Family 385 因此另行发展出不含次数误差项、常数很小的绝对谱高度不等式：至少两项为 4-full（素数 3 除外）时 $M < 2^{57}$，落入可穷举范围；余下的两立方情形在爱森斯坦整数环 $\mathbb{Z}[ζ_3]$ 中处理（4-full 本原和满足 $M < 2^{55}$，从而 $k \le 38$）。论文说明其证明不依赖上面这条 $abc$ 估计；另据 `openai/math` 的 `lean/docs/385.md`，Beal 的 Lean 证明走的又是与论文正文不同的路径。

```figure
fig-fermat-signatures
```

## 罕见的同期对照实验：OpenAI ATG vs. Alpöge–Claude

2026 年 12 月 7 日，Levent Alpöge 与匿名合作者公开了 41 个仅含陈述的 Lean 文件（`statements_only.tar.gz`），并于 12 月 12 日向 MIT 的 Andrew Sutherland 递交了 **15 个完整 Lean 项目，合计 100,327 个模块、14,577,554 行 Lean 代码**（截至 12 月 14 日已全部通过多内核独立检查）。

| 维度 | OpenAI 内部模型路线（ATG） | Alpöge–Anonymous–Claude 路线 |
|---|---|---|
| **署名与流程** | 稿件署名 OpenAI；论文自述该理论借助 AI 建立，未披露具体流程 | Alpöge 与一位同事使用 Claude 得到结果（据 `history.md` 转述其公告） |
| **核心数学语言** | Strassen 张量渐近谱 + $\mathrm{CAT}(0)$ 几何 + 阿代尔张量比较 | 偏传统算术几何/表示论扩展（如 theta lifts、“绝对 shtukas”候选框架） |
| **独有覆盖亮点** | 矩阵乘法 $9/4$、Valiant 分层、Schanuel、奇数 $ζ$ 值、Beal & EMW | 有效 Roth、有效 Mordell / Shafarevich、Artin/Dedekind 猜想、Skolem 可判定性 |
| **Lean 工程体量** | 单家族约 17.6 万 – 260.7 万行 Lean | 15 个项目合计 1,457.7 万行 Lean |

两条语言完全不同的路线在同一周都触及 ERH、$abc$、Vojta 与 Zilber–Pink，是一组少见的平行对照样本；ERH 论文自述其工作在不了解对方证明的情况下独立完成，且不主张优先权。
