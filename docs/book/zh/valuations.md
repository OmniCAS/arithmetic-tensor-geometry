# 赋值与阿代尔

本章定义绝对值与位、$p$ 进赋值、数域上归一化的绝对值与阿代尔环，陈述乘积公式；再定义整矩阵的 Smith 标准形与行列式因子，研究整矩阵模各素数的秩，并证明一条由乘积公式与 Hadamard 不等式得到的矩阵不等式（命题 5.6）。这一不等式是第 14 章同时阿代尔比较定理在矩阵上的特例。本章不依赖前面各章。全章对数为自然对数。

## 绝对值与位

本节定义域上的绝对值及其等价类“位”，并陈述有理数域上全部的位。

**定义 1.1（绝对值，absolute value）。** 域 $K$ 上的绝对值是函数 $|\cdot|:K\to[0,\infty)$，满足 $|x|=0$ 当且仅当 $x=0$，$|xy|=|x||y|$，以及 $|x+y|\le|x|+|y|$。若更强的超度量不等式（ultrametric inequality）$|x+y|\le \max(|x|,|y|)$ 成立，称它是非阿基米德的（non-archimedean），否则称为阿基米德的（archimedean）。对 $x\ne0$ 取 $|x|=1$ 的绝对值称为平凡的。

**定义 1.2（等价与位，equivalence and place）。** 若存在 $c>0$ 使 $|\cdot|_1=|\cdot|_2^c$，称两个绝对值等价。非平凡绝对值的一个等价类称为 $K$ 的一个位。

**定义 1.3（$p$ 进赋值，$p$-adic valuation）。** 设 $p$ 是素数。非零有理数 $x$ 可唯一写成 $x=p^m a/b$，其中 $a,b$ 是与 $p$ 互素的整数；令 $v_p(x)=m$，$v_p(0)=+\infty$，并令 $|x|_p=p^{-v_p(x)}$，$|0|_p=0$。通常的绝对值记作 $|\cdot|_\infty$。

**引理 1.4。** $|\cdot|_p$ 是 $\mathbb{Q}$ 上的非阿基米德绝对值，$|p|_p=p^{-1}$。

*证明。* 由唯一分解，$v_p(xy)=v_p(x)+v_p(y)$。若 $x=p^m a/b$，$y=p^n c/d$，$m\le n$，则 $x+y=p^m(ad+p^{n-m}cb)/(bd)$，分母与 $p$ 互素，所以 $v_p(x+y)\ge \min(v_p(x),v_p(y))$。两式取 $p^{-(\cdot)}$ 即得乘法性与超度量不等式。∎

**定理 1.5（Ostrowski 定理，Ostrowski's theorem）。** $\mathbb{Q}$ 上每个非平凡绝对值都等价于 $|\cdot|_\infty$ 或恰好一个 $|\cdot|_p$。

这是经典结论（Ostrowski 1916），本章不证。由此 $\mathbb{Q}$ 的位与集合 $\{\infty\}\cup\{\text{素数}\}$ 一一对应；$\infty$ 称为无穷位（infinite place），其余称为有限位（finite place）。

## p 进赋值与乘积公式

本节定义 $p$ 进数域与一般的加法赋值，并证明有理数域上的乘积公式。

**定义 2.1（$p$ 进数，$p$-adic numbers）。** $\mathbb{Q}$ 对 $|\cdot|_p$ 的完备化记作 $\mathbb{Q}_p$，$\mathbb{Z}_p=\{x\in \mathbb{Q}_p:|x|_p\le1\}$ 是它的赋值环（valuation ring），$\mathbb{Z}_p/p\mathbb{Z}_p\cong \mathbb{F}_p$ 是剩余域（residue field）。$\mathbb{Q}$ 对 $|\cdot|_\infty$ 的完备化是 $\mathbb{R}$。

**定义 2.2（加法赋值，additive valuation）。** 域 $K$ 上的实值加法赋值是函数 $\mathrm{val}:K\to \mathbb{R}\cup\{+\infty\}$，满足 $\mathrm{val}(x)=+\infty$ 当且仅当 $x=0$，$\mathrm{val}(xy)=\mathrm{val}(x)+\mathrm{val}(y)$，$\mathrm{val}(x+y)\ge \min(\mathrm{val}(x),\mathrm{val}(y))$。对非零 $x$ 取 $\mathrm{val}(x)=0$ 的称为平凡赋值。若 $|\cdot|$ 非阿基米德，则 $-\ln|\cdot|$ 是加法赋值；例如 $-\ln|x|_p=v_p(x)\ln p$。

**命题 2.3（$\mathbb{Q}$ 上的乘积公式，product formula）。** 对 $x\in \mathbb{Q}^\times$，

$$|x|_\infty \prod_p|x|_p=1.$$

*证明。* 写 $x=\pm \prod_p p^{v_p(x)}$，只有有限个 $v_p(x)\ne0$。则 $|x|_\infty=\prod_p p^{v_p(x)}$，而 $\prod_p|x|_p=\prod_p p^{-v_p(x)}$。∎

**推论 2.4。** 对正整数 $n$，$\sum_p v_p(n)\ln p=\ln n$。

*证明。* 对 $x=n$ 在命题 2.3 两边取对数。∎

**例 2.5。** 对整数 $m>0$，$2^{-m}$ 的实绝对值为 $2^{-m}$，2 进绝对值为 $2^m$；$2^m$ 的两个绝对值恰好相反。因此当 $m\to \infty$ 时，$2^{-m}$ 的实绝对值趋零而 2 进绝对值增大，$2^m$ 则相反。

## 数域的位、归一化与阿代尔环

本节固定数域上绝对值的归一化，陈述数域的乘积公式，并定义阿代尔环与 idèle 类群。

**定义 3.1（数域的位与归一化，places of a number field and normalization）。** 设 $K$ 是数域。$K$ 的无穷位对应于实嵌入与成对的复嵌入；有限位 $v$ 对应于 $K$ 的非零素理想，它位于唯一的素数 $p$ 之上，记作 $v\mid p$。对每个位 $v$ 取延拓 $\mathbb{Q}$ 上相应绝对值（在复位取通常模）的绝对值 $|\cdot|_v$，并赋权 $n_v=[K_v:\mathbb Q_v]/[K:\mathbb Q]$，其中 $K_v$ 是完备化，分母中的 $\mathbb Q_v$ 指相应的底域完备化。复位的局部次数为 2，所以复位在权重里计两次。记 $\nu_v=-\ln|\cdot|_v$，于是 $\nu_v(p)=\ln p$。

**注 3.2。** 设有限位 $v$ 对应素理想 $𝔭$，分歧指数为 $e$。由 $|p|_v=p^{-1}$ 得 $\nu_v(x)=(\ln p/e)\,\mathrm{ord}_{𝔭}(x)$。由 $\sum_{v\mid p}[K_v:\mathbb{Q}_p]=[K:\mathbb{Q}]$，对每个 $p$ 有 $\sum_{v\mid p}n_v=1$，同样 $\sum_{v\mid \infty}n_v=1$。

**定理 3.3（乘积公式）。** 对 $a\in K^\times$，有 $\sum_v n_v\ln |a|_v=0$。

这是代数数论的标准结论，本章不证。证明的要点是：对每个 $p$，$\prod_{v\mid p}|a|_v^{[K_v:\mathbb{Q}_p]}=|N_{K/\mathbb{Q}}(a)|_p$，无穷位同理，再对范数 $N_{K/\mathbb{Q}}(a)\in \mathbb{Q}^\times$ 用命题 2.3。若 $L/K$ 是有限扩张，$a\in K$，则 $\sum_{w\mid v}n_w\ln|a|_w=n_v\ln|a|_v$，所以这些带权的和与所取的数域无关。

**命题 3.4。** 若 $a\in K^\times$ 是代数整数，则每个有限位 $v$ 上 $\ln|a|_v\le0$，并且

$$\sum_{v\nmid \infty} n_v(-\ln |a|_v)=\sum_{v\mid \infty} n_v\ln |a|_v.$$

*证明。* 代数整数在每个有限位的赋值环中，所以 $|a|_v\le1$。把定理 3.3 中有限位的项移到等式另一边即得。∎

**注 3.5。** 命题 3.4 的左边各项非负，衡量 $a$ 在各素数处的整除程度。因此 $a$ 若在很多素数处同时被高次整除，右边就大，即 $a$ 在某些复嵌入下的绝对值大。若允许分母，左边会出现符号相反的项，这一约束便不再成立。

**定义 3.6（阿代尔环与 idèle 类群，adele ring and idele class group）。** $K$ 的阿代尔环 $𝔸_K$ 是全体 $K_v$ 关于赋值环 $\mathcal{O}_v$ 的限制直积：其元素是 $(x_v)_v$，$x_v\in K_v$，并且只有有限个有限位 $v$ 使 $x_v∉\mathcal{O}_v$。它的单位群 $𝔸_K^\times$ 称为 idèle 群，$K^\times$ 对角地嵌入其中，商群 $C_K=𝔸_K^\times/K^\times$ 称为 idèle 类群。idèle 的绝对值为 $‖x‖=\prod_v|x_v|_v^{[K_v:\mathbb{Q}_v]}$。

**注 3.7。** 定理 3.3 等价于：对 $a\in K^\times$，$‖a‖=1$。所以 $‖\cdot‖$ 在 $C_K$ 上有定义。第 6 章用 $C_K$ 定义 Hecke 特征。

## Smith 标准形与行列式因子

本节陈述整矩阵的 Smith 标准形，并用行列式因子证明它的唯一性。

**定理 4.1（Smith 标准形，Smith normal form）。** 设 $T$ 是秩为 $q$ 的整矩阵。存在行列式为 $\pm1$ 的整矩阵 $U,V$，使 $UTV$ 是对角矩阵，前 $q$ 个对角元 $d_1,\ldots,d_q$ 为正整数且 $d_1\mid d_2\mid \cdots \mid d_q$，其余元素为零。$d_1,\ldots,d_q$ 称为 $T$ 的非零 Smith 因子（Smith invariant factors）。

存在性是经典结论（Smith 1861），可由整数上的行列初等变换得到，本章不证。唯一性由下面的推论 4.4 给出。

**定义 4.2（行列式因子，determinantal divisor）。** 对 $1\le j\le q$，$T$ 的全体 $j$ 阶子式的最大公因数记作 $Δ_j(T)$，并令 $Δ_0(T)=1$。

**引理 4.3。** 若 $U,V$ 是行列式为 $\pm1$ 的整矩阵，则 $Δ_j(UTV)=Δ_j(T)$。

*证明。* 由 Cauchy–Binet 公式，$UT$ 的每个 $j$ 阶子式是 $T$ 的 $j$ 阶子式的整系数线性组合，所以 $Δ_j(T)$ 整除 $Δ_j(UT)$。又 $T=U^{-1}(UT)$，$U^{-1}$ 也是整矩阵，所以反过来也整除。右乘 $V$ 同理。∎

**推论 4.4。** $d_1\cdots d_j=Δ_j(T)$，从而 $d_j=Δ_j(T)/Δ_{j-1}(T)$，Smith 因子由 $T$ 唯一决定。

*证明。* 由引理 4.3，只需对 Smith 形 $D$ 计算。$D$ 的非零 $j$ 阶子式是 $j$ 个不同 $d_i$ 的乘积，其中 $d_1\cdots d_j$ 整除所有这样的乘积，且自身出现，所以最大公因数是 $d_1\cdots d_j$。∎

**例 4.5。** 对两行为 $(2,4)$ 与 $(6,8)$ 的矩阵，$Δ_1=2$，行列式为 $-8$，$Δ_2=8$，所以 Smith 因子是 $2,4$。行矩阵 $(2,2)$ 的唯一非零 Smith 因子是 2。

**定理 4.6（Hadamard 不等式，Hadamard's inequality）。** 实方阵行列式的绝对值不超过各行欧氏长度之积。

这是经典结论，本章不证。

## 整矩阵在各素数处的秩

本节把整矩阵模 $p$ 的秩用 Smith 因子表示，引入一族连续的权重代替“秩是否下降”的零一判断，并证明各素数处的秩亏损之和受 Frobenius 范数控制。以下设整矩阵 $T$ 的秩为 $q>0$，非零 Smith 因子为 $d_1,\ldots,d_q$，$‖T‖_F$ 是全部分量平方和的平方根。

**命题 5.1。** $T$ 模 $p$ 的秩等于 $p$ 不整除的 Smith 因子 $d_j$ 的个数。特别地，只有整除 $d_q$ 的有限个素数处秩会下降。

*证明。* 写 $T=U^{-1}DV^{-1}$，$D$ 是 Smith 形。$U,V$ 的行列式为 $\pm1$，模 $p$ 后仍可逆，所以 $T$ 模 $p$ 的秩等于 $D$ 模 $p$ 的秩，即 $p\nmid d_j$ 的 $j$ 的个数。由 $d_1\mid \cdots \mid d_q$，秩下降当且仅当 $p\mid d_q$。∎

**例 5.2。** $A=\mathrm{diag}(1,2)$ 与 $B=\mathrm{diag}(1,8)$ 在每个有限域上的秩相同：模 2 都是 1，模其他素数都是 2。但 $B$ 的第二个 Smith 因子多含两个因子 2。模 $p$ 的秩看不到这一差别。

**定义 5.3（秩亏损，rank deficiency）。** 对素数 $p$ 和 $\lambda>0$，

$$L_p(\lambda)=\ln q-\ln \sum_{j=1}^q p^{-\lambda v_p(d_j)}.$$

若 $p\nmid d_1\cdots d_q$，和式的每一项为 1，$L_p(\lambda)=0$。

**例 5.4。** 设 $m>0$，$T_m=\mathrm{diag}(1,2^m)$。只有 $p=2$ 的秩亏损非零，$L_2(\lambda)=\ln 2-\ln(1+2^{-m\lambda})$。当 $\lambda \to \infty$ 时 $L_2(\lambda)\to \ln 2$，在零点的右导数为 $m\ln 2/2$。于是 $\lambda \to \infty$ 的一端只看模 $p$ 后剩下几维，$\lambda \to0$ 的一端看因子平均被 $p$ 整除多深。对例 5.2 的 $A$ 和 $B$，在 $\lambda=1$ 处，$A$ 的秩亏损为 $\ln 2-\ln(3/2)=\ln(4/3)$，$B$ 的秩亏损为 $\ln 2-\ln(9/8)=\ln(16/9)$，两者不同。

*证明。* 第一句由定义 5.3 后的说明得出，第二句直接代入。$2^{-m\lambda}\to0$ 给出极限。对 $\lambda$ 求导得 $m\ln 2\cdot 2^{-m\lambda}/(1+2^{-m\lambda})$，在 $\lambda=0$ 处取值 $m\ln 2/2$。最后两个值分别取 $m=1$ 与 $m=3$ 代入。∎

**命题 5.5。** 对每个 $\lambda>0$，

$$\sum_p L_p(\lambda)\le \frac{\lambda}{q}\sum_j\sum_p v_p(d_j)\ln p=\frac{\lambda}{q}\ln(d_1\cdots d_q).$$

*证明。* 对固定的 $p$，算术几何平均不等式给出 $\frac{1}{q}\sum_j p^{-\lambda v_p(d_j)}\ge p^{-(\lambda/q)\sum_j v_p(d_j)}$，取对数得 $L_p(\lambda)\le(\lambda/q)\sum_j v_p(d_j)\ln p$。只有有限个 $p$ 整除 $d_1\cdots d_q$，对 $p$ 求和并交换有限求和，得到不等式。由推论 2.4 得到等式。∎

**命题 5.6（矩阵情形）。** $d_1\cdots d_q\le‖T‖_F^q$，从而对每个 $\lambda>0$，

$$\sum_p L_p(\lambda)\le \lambda \ln ‖T‖_F.$$

*证明。* 由推论 4.4，$d_1\cdots d_q=Δ_q(T)$。选一个非零 $q$ 阶子式，它是 $Δ_q(T)$ 的非零倍数，绝对值至少为 $d_1\cdots d_q$。由定理 4.6，它的绝对值不超过所取 $q$ 行（截去未选的列）的欧氏长度之积，每一行的长度不超过 $‖T‖_F$，故至多为 $‖T‖_F^q$。再由命题 5.5，$\sum_p L_p(\lambda)\le(\lambda/q)\cdot q\ln‖T‖_F$。∎

```figure
fig-smith-ranks
```

**注 5.7。** 整可逆变换一般不保持 Frobenius 范数，所以命题 5.6 的右端用原矩阵的范数。把矩阵换成高阶张量时，展平会丢掉“各条腿必须分开操作”的限制；第 14 章的同时阿代尔比较定理处理一般的放置张量。

## 习题

> 自测：若每个 $d_j$ 都被 $p$ 整除，当 $\lambda \to \infty$ 时 $L_p(\lambda)$ 是否有有限的极限？

> 解答：没有。令 $m=\min_j v_p(d_j)>0$，先从和式中提出 $p^{-\lambda m}$。余下的和趋于取得最小值的项数，故 $L_p(\lambda)$ 按 $\lambda m\ln p$ 线性增长到无穷。取对数前的加权秩才趋于零。

> 自测：命题 5.6 对一阶非零整数矩阵取等号。对行矩阵 $(2,2)$，等号还成立吗？

> 解答：唯一的非零 Smith 因子是 2，所以左端是 $\lambda \ln 2$，右端为 $\lambda \ln(2\sqrt{2})$。两者之差是 $\lambda \ln 2/2$，来自 $‖T‖_F=2\sqrt{2}$ 大于 $d_1=2$。

> 自测：对例 4.5 中两行为 $(2,4)$ 与 $(6,8)$ 的矩阵，求它模 2、模 3 的秩。

> 解答：Smith 因子是 $2,4$。两者都被 $2$ 整除，模 $2$ 的秩为 $0$；都不被 $3$ 整除，模 $3$ 的秩为 $2$。直接看矩阵，模 $2$ 时所有元素为零，模 $3$ 时行列式 $-8$ 不为零，结论一致。

> 自测：对 $x=12/5$ 逐位验证命题 2.3。

> 解答：$|x|_\infty=12/5$，$|x|_2=1/4$，$|x|_3=1/3$，$|x|_5=5$，其余为 $1$。乘积为 $(12/5)\cdot(1/4)\cdot(1/3)\cdot5=1$。
