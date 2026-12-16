# 谱系与原创性：从 Strassen 渐近谱到算术张量几何

算术张量几何（Arithmetic Tensor Geometry, ATG）在 2026 年 11 月至 12 月间集中现身于 OpenAI 公开仓库 `openai/math`（Family 379、382、383、384、385），先后被用于宣称证明矩阵乘法指数 $\omega = 9/4$、Schanuel 猜想、有效 $abc$ 猜想、截断 Vojta 不等式、扩展黎曼猜想（ERH）与 Beal 猜想。这些都是尚未经同行评审的预印本结论；其中哪些已有 Lean 证明并经外部重放，见[四维证据口径与审计台账](#/read/verification-audit)。

要客观评估这套理论究竟“新在哪里”，必须把**人类已有地基**与**模型新建结构**严格分开。

```figure
fig-genealogy-timeline
```

## 五条人类数学与理论计算机地基

对照六篇核心奠基稿件的参考文献，ATG 的每一块基础积木都有清晰的学术谱系，并非凭空诞生：

| 谱系脉络 | 代表文献 | 为 ATG 提供的关键积木 |
|---|---|---|
| **张量渐近谱** | V. Strassen (1987–1991)；Christandl–Vrana–Zuiddam (2019, 2023, 2025)；Wigderson–Zuiddam (2026)；H. Hirai (2025)；Sakabe–Doğan–Walter / Alman–Li–Pratt / Botero 等 (2026) | 渐近限制、谱点（spectral points）、支持泛函与量子泛函、图张量秩估计、Hadamard 流形上的纠缠多胞体优化。 |
| **非正曲率与凸几何** | Bridson–Haefliger (1999)；Mendel–Naor (2013–2015)；Lang–Schroeder (1997)；Schneider (1996, 2014)；Bryant–Tupper | $\mathrm{CAT}(0)$ 非正曲率度量空间、非线性谱微积分（用于有界度端口图）、凸体归一化平均宽度。 |
| **算法推下界与交叉分解** | Ryan Williams (2013)；AKS / Batcher / Beneš / Leighton 排序网络；2026 年 10–11 月反 ETH 稿件与 K. Khoruzhii 交叉分解 | “更快算法压缩网络 $\implies$ 对角化矛盾”范式，以及利用外代数/费米子交叉分解证明四边形不等式与路由压缩。 |
| **丢番图高度与阿代尔向量丛** | 经典乘积公式；Bombieri–Gubler；Gaudron–Rémond (2012) 张量斜率；Roth / Ridout / Schmidt / Schlickewei | 高度理论、阿代尔埃尔米特向量丛张量积的极小高度估计、$p$-adic 子空间定理。 |
| **Hodge 理论与有限域重数法** | Griffiths (1968)；Schmid (1973)；Fontaine / Fargues–Fontaine（$p$-adic 周期环 $A_{\mathrm{inf}}$）；Stepanov (1969) / Bombieri (1974) | Hodge 滤过变分、评估映射 $\theta: A_{\mathrm{inf}} \to O_{\mathbb{C}_p}$ 与 Witt 提升、有限域曲线 Frobenius 重数法。 |

## 五项真正的体系级原创

在数学史上，体系级原创不意味着“不引用前人”，而是**发明新的中层数学对象与主干定理，在原本不相干的学科之间架起可复用的结构桥梁**。ATG 的五项核心突破如下：

1. **放置张量与欧氏谱平直存在性（11.24）**：把离散阶数的张量谱连续嵌入实希尔伯特空间的点位（sites）上，证明任意域上存在任意正有限维的欧氏谱平直空间，把共享比特代价唯一迫定为凸包平均宽度 $W(S)$，并证明谱价格给出的度量在 Alexandrov 意义下非正曲率（$\mathrm{CAT}(0)$）。
2. **双误差稳定的平面谱下界（12.11）**：突破经典代数复杂度“仅对精确等式或 Zariski 闭包有效”的限制，证明平面谱下界在**欧氏小误差**与**任意大 $2$-adic 同余误差**同时存在时依然稳定，从而能够承接数论中的域迹与多赋值逼近。
3. **高阶张量版乘积公式——阿代尔比较定理（12.11 & 12.14）**：3 阶及以上张量没有行列式与 Smith 标准型。ATG 公理化引入由 $W(S)$ 控制直和的局部张量泛函 $P_\lambda$（直和规则为 $\operatorname{soft}_{W(S)}$），建立跨所有素数的局部谱损失之和与无穷远高度之间的全局比较，并延伸出 Hodge 滤过传输能量度量。
4. **嫁接 Fontaine $A_{\mathrm{inf}}$ 的绝对谱高度不等式（12.14）**：利用 $p$-adic 周期环中的一阶算术导数 $∂t$ 过滤单零点（$m=1$）并精准放大高重数素因子（$m \ge 2$），得到不含点次数误差项的绝对谱高度不等式；对至少两项为 4-full（素数 3 除外）的本原和给出 $M < 2^{57}$，而有效 $abc$ 给出的统一上界是 6 层指数塔。
5. **张量版 Stepanov–Bombieri 路线攻克 ERH（12.12）**：以 Stepanov–Bombieri 方法为模型，把“有理点个数”换成“素数的加权计数”，并用张量取代单个行列式来给每个素数高重数。辅助素数 $q$ 与“Frobenius 影子” $b^m \equiv b \pmod{q}$ 等构造细节出自论文正文，本仓库尚未逐条核对。

## 为什么值得单独立库持续研究？

本仓库的目标不是复读新闻头条，而是像密码学研究库一样，把这套新框架拆成**可复核的定义、可手算的机制、可运行的 Python 数值检验（`atglab/`）与可追踪的独立审计台账**，把“已有 Lean 证明并经外部重放的陈述”与“尚待人类消化、尚未形式化的论证”分开记录。
