# 张量：秩、限制、直和与 Kronecker 积

本章定义张量（tensor）及其上的基本运算：限制、退化、直和与 Kronecker 积；定义秩、子秩、边界秩与展平秩，并证明它们之间的基本不等式。主要结论是：双线性映射的乘法次数等于其张量的秩（命题 2.3）；秩在直和下次可加、在 Kronecker 积下次可乘（命题 4.4）；每个展平秩夹在子秩与边界秩之间（命题 5.3）。本章是全书的起点，不依赖其他章。全章取定一个域 $k$；讨论边界秩与退化时取 $k=\mathbb{C}$。

## 张量与多线性映射

本节定义有限维向量空间的张量积中的元素，并把三阶张量与双线性映射对应起来。

**定义 1.1（三阶张量，tensor of order three）。** 设 $U,V,W$ 是 $k$ 上的有限维向量空间。$U\otimes V\otimes W$ 中的元素称为三阶张量。取基 $(u_a)$、$(v_b)$、$(w_c)$ 后，张量写成 $T=\sum_{a,b,c}T_{abc}\,u_a\otimes v_b\otimes w_c$，系数 $T_{abc}\in k$ 组成一个三维数组。形如 $u\otimes v\otimes w$ 的非零张量称为秩一张量（rank-one tensor）。

**定义 1.2（点位上的张量，tensor on a set of sites）。** 设 $S$ 是有限集，其元素称为点位（site）。给每个 $x\in S$ 一个有限维 $k$ 向量空间 $V_x$。$S$ 上的张量是 $\otimes_{x\in S}V_x$ 的元素。同一点位上的若干因子合并成一个因子，一维因子可以随意增删。$|S|=3$ 时就是定义 1.1。

**例 1.3。** 设 $B:U\times V\to W$ 是双线性映射（bilinear map）。取 $U,V$ 的基与对偶基 $(u_a^*)$、$(v_b^*)$，令 $T_B=\sum_{a,b}u_a^*\otimes v_b^*\otimes B(u_a,v_b)\in U^*\otimes V^*\otimes W$。这个元素与基的选取无关，$B\mapsto T_B$ 是双线性映射全体与 $U^*\otimes V^*\otimes W$ 之间的线性同构。秩一张量 $f\otimes g\otimes w$ 对应于双线性映射 $(x,y)\mapsto f(x)g(y)w$，它只用一次乘法。

**定义 1.4（单位张量，unit tensor）。** 对整数 $r\ge1$，令

$$D_r=\sum_{i=1}^r e_i\otimes e_i\otimes e_i\in k^r\otimes k^r\otimes k^r.$$

一般地，对 $S$ 的非空子集 $I$ 和整数 $q\ge1$，令 $D_I(q)=\sum_{j=1}^{q}\otimes_{x\in I}e_j$，其余点位取一维因子，称为 $I$ 上的共享标签（shared label）。$D_r$ 就是 $|S|=3$ 时的 $D_S(r)$。约定 $D_0=0$。

**注 1.5。** $D_I(q)$ 可以理解为 $I$ 中各点位共同持有一个取 $q$ 个值的标签 $j$。$|I|=2$、$q=2$ 时称为一条二进制导线（binary wire）。后面各部分把点位放进度量空间，再给这些张量定价，见第 8 章。

**例 1.6（复数乘法）。** 把 $\mathbb{C}$ 看成以 $1,i$ 为基的二维实向量空间，复数乘法 $B(x,y)=xy$ 是实双线性映射 $\mathbb{R}^2\times \mathbb{R}^2\to \mathbb{R}^2$。记 $x=x_0+x_1i$，$y=y_0+y_1i$，则 $xy=(x_0y_0-x_1y_1)+(x_0y_1+x_1y_0)i$。按例 1.3，$T_B$ 的八个系数中 $T_{000}=1$，$T_{110}=-1$，$T_{011}=T_{101}=1$，其余四个为 0；这里第一个下标对应 $x$ 的坐标，第二个对应 $y$ 的坐标，第三个对应输出的实部（0）或虚部（1）。直接按公式计算要四次乘法。改写为

$$xy=(x_0y_0-x_1y_1)+((x_0+x_1)(y_0+y_1)-x_0y_0-x_1y_1)i$$

只用 $x_0y_0$、$x_1y_1$、$(x_0+x_1)(y_0+y_1)$ 三次乘法，相应地 $T_B$ 写成三个秩一张量之和。例如 $x=1+2i$，$y=3+4i$ 时三个乘积为 $3$、$8$、$21$，得 $xy=(3-8)+(21-3-8)i=-5+10i$。

## 秩与边界秩

本节定义秩，说明它等于双线性算法所需的最少乘法次数，再定义边界秩并给出一个秩与边界秩不同的例子。

**定义 2.1（秩，rank）。** 三阶张量 $T$ 的秩 $R(T)$ 是把 $T$ 写成秩一张量之和所需的最少项数：

$$R(T)=\min\{r:T=\sum_{s=1}^r u_s\otimes v_s\otimes w_s\}.$$

零张量的秩为 0。

**定义 2.2（双线性秩，bilinear rank）。** 双线性映射 $B:U\times V\to W$ 的长度为 $r$ 的双线性算法（bilinear algorithm）是一个表达式 $B(x,y)=\sum_{s=1}^r f_s(x)g_s(y)w_s$，其中 $f_s\in U^*$，$g_s\in V^*$，$w_s\in W$。最小的 $r$ 称为 $B$ 的双线性秩。

**命题 2.3。** 双线性映射 $B$ 的双线性秩等于 $R(T_B)$。

*证明。* 长度为 $r$ 的双线性算法 $\sum_s f_s(x)g_s(y)w_s$ 在例 1.3 的同构下恰好对应 $T_B=\sum_s f_s\otimes g_s\otimes w_s$，反之亦然。∎

**注 2.4。** 双线性秩只计两个线性形式相乘的次数，乘法前的线性预处理和乘法后的线性重组不计成本。一般算术电路还计入加法等成本，两种模型在固定规模上不能直接画等号。

**定义 2.5（边界秩，border rank）。** 设 $k=\mathbb{C}$。三阶张量 $T$ 的边界秩 $R̲(T)$ 是最小的 $r$，使 $T$ 是一列秩不超过 $r$ 的张量的极限（在有限维空间的通常拓扑下）。显然 $R̲(T)\le R(T)$。

**例 2.6（W 张量）。** 令 $W=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1\in \mathbb{C}^2\otimes \mathbb{C}^2\otimes \mathbb{C}^2$。则 $R(W)=3$，$R̲(W)=2$。

*证明。* 对 $\epsilon \ne0$，展开 $(e_0+\epsilon e_1)^{\otimes 3}$ 得

$$\frac{1}{\epsilon}((e_0+\epsilon e_1)^{\otimes 3}-e_0^{\otimes 3})=W+\epsilon(e_1\otimes e_1\otimes e_0+e_1\otimes e_0\otimes e_1+e_0\otimes e_1\otimes e_1)+\epsilon^2e_1^{\otimes 3}.$$

左边的秩不超过 2，令 $\epsilon \to0$ 得 $R̲(W)\le2$。由命题 5.3 与例 5.4，$R̲(W)\ge2$。

定义写成三项，故 $R(W)\le3$。设 $W=a_1\otimes b_1\otimes c_1+a_2\otimes b_2\otimes c_2$。把第三个因子按 $e_0,e_1$ 展开，$W=S_0\otimes e_0+S_1\otimes e_1$，其中 $S_0=e_1\otimes e_0+e_0\otimes e_1$，$S_1=e_0\otimes e_0$，看成 $2\times2$ 矩阵，$S_0$ 的两行为 $(0,1)$ 与 $(1,0)$，$S_1$ 的两行为 $(1,0)$ 与 $(0,0)$。$S_0,S_1$ 都落在 $a_1\otimes b_1$ 与 $a_2\otimes b_2$ 张成的空间里。$S_0$ 可逆，秩为 2，所以 $a_1,a_2$ 线性无关，$b_1,b_2$ 也线性无关。于是存在可逆矩阵 $A,B$ 与对角矩阵 $\Lambda_0,\Lambda_1$，使 $S_0=A\Lambda_0B^{\mathrm{T}}$，$S_1=A\Lambda_1B^{\mathrm{T}}$，$\Lambda_0$ 可逆。这时 $S_0^{-1}S_1=(B^{\mathrm{T}})^{-1}\Lambda_0^{-1}\Lambda_1B^{\mathrm{T}}$ 可对角化。但 $S_0^{-1}=S_0$，直接计算得 $S_0^{-1}S_1$ 的两行为 $(0,0)$ 与 $(1,0)$，它是非零的幂零矩阵，不可对角化，矛盾。所以 $R(W)=3$。∎

## 限制与退化

本节定义比较两个张量的两种偏序：限制与它的闭包退化，并用它们重新刻画秩与边界秩。

**定义 3.1（限制，restriction）。** 设 $T\in \otimes_{x\in S}V_x$，$T'\in \otimes_{x\in S}V'_x$。若存在线性映射 $f_x:V_x\to V'_x$ 使 $T'=(\otimes_{x\in S}f_x)T$，则称 $T'$ 是 $T$ 的限制，记作 $T'≼ T$。

**引理 3.2。** 限制是预序（preorder）：$T≼ T$；若 $T''≼ T'$ 且 $T'≼ T$，则 $T''≼ T$。

*证明。* 取恒等映射得自反性。若 $T'=(\otimes_x f_x)T$，$T''=(\otimes_x g_x)T'$，则 $T''=(\otimes_x g_xf_x)T$。∎

**命题 3.3。** 对三阶张量，$R(T)=\min\{r:T≼ D_r\}$。

*证明。* 若 $T=\sum_{s=1}^r u_s\otimes v_s\otimes w_s$，取三个线性映射分别把 $e_s$ 送到 $u_s$、$v_s$、$w_s$，它们把 $D_r$ 送到 $T$。反过来，若 $T=(A_1\otimes A_2\otimes A_3)D_r$，令 $u_s,v_s,w_s$ 分别为 $A_1,A_2,A_3$ 的第 $s$ 列，便得到 $r$ 项分解。∎

由命题 3.3，对一般的点位集 $S$ 把秩定义为 $R(T)=\min\{r:T≼ D_S(r)\}$。

**定义 3.4（子秩，subrank）。** $Q(T)=\max\{q:D_S(q)≼ T\}$。

**定义 3.5（退化，degeneration）。** 设 $k=\mathbb{C}$。若 $T'$ 属于集合 $\{(\otimes_x f_x)T\}$ 的闭包，即 $T'$ 是 $T$ 的一列限制的极限，则称 $T'$ 是 $T$ 的退化，记作 $T'⊴ T$。

**引理 3.6。** 退化是预序，并且 $T'≼ T$ 蕴含 $T'⊴ T$。

*证明。* 第二句由定义直接得到，它也给出自反性。设 $T''⊴ T'$，$T'⊴ T$。对固定的映射组 $f=(f_x)$，$X\mapsto(\otimes_x f_x)X$ 连续，所以 $(\otimes_x f_x)T'$ 属于 $T$ 的全体限制的闭包；于是 $T'$ 的全体限制都在这个闭包里，它们的闭包也在其中。$T''$ 属于后者，故 $T''⊴ T$。∎

**命题 3.7。** 对三阶复张量，$R̲(T)=\min\{r:T⊴ D_r\}$。

*证明。* 由命题 3.3，$D_r$ 的全体限制恰是秩不超过 $r$ 的张量全体。$T⊴ D_r$ 即 $T$ 属于这个集合的闭包，也就是 $R̲(T)\le r$。∎

**例 3.8。** 例 2.6 的 $W$ 满足 $W≼ D_3$：令线性映射 $A_1,A_2,A_3:\mathbb{C}^3\to \mathbb{C}^2$ 把 $(e_1,e_2,e_3)$ 分别送到 $(e_1,e_0,e_0)$、$(e_0,e_1,e_0)$、$(e_0,e_0,e_1)$，则

$$(A_1\otimes A_2\otimes A_3)D_3=e_1\otimes e_0\otimes e_0+e_0\otimes e_1\otimes e_0+e_0\otimes e_0\otimes e_1=W.$$

又 $D_2≼ D_3$：在三个因子上都取保持 $e_1,e_2$、把 $e_3$ 送到 0 的投影。由例 2.6，$R(W)=3$，所以由命题 3.3，$W⋠ D_2$；而 $R̲(W)=2$，由命题 3.7，$W⊴ D_2$。因此限制与退化是两个不同的预序。

## 直和与 Kronecker 积

本节定义张量的两种组合方式，并证明秩与它们相容。

**定义 4.1（直和，direct sum）。** 设 $T\in \otimes_{x\in S}V_x$，$T'\in \otimes_{x\in S}V'_x$。把 $V_x$ 与 $V'_x$ 都看成 $V_x\oplus V'_x$ 的子空间，$T\oplus T'$ 是 $\otimes_x(V_x\oplus V'_x)$ 中的元素 $T+T'$。两项在每个点位都占据互不相交的块。

**定义 4.2（Kronecker 积，Kronecker product）。** $T\otimes T'$ 是 $\otimes_x(V_x\otimes V'_x)$ 中的元素：把 $T\otimes T'\in(\otimes_xV_x)\otimes(\otimes_xV'_x)$ 的因子按点位重新组合。张量 $T$ 的 $n$ 次幂 $T^{\otimes n}$ 是 $n$ 个 $T$ 的 Kronecker 积。

**引理 4.3。** $D_S(r)\oplus D_S(s)\simeq D_S(r+s)$，$D_S(r)\otimes D_S(s)\simeq D_S(rs)$，这里 $\simeq$ 表示在每个点位上作可逆线性变换后相等。若 $T_1≼ T_2$，则对任意 $T$ 有 $T_1\oplus T≼ T_2\oplus T$，$T_1\otimes T≼ T_2\otimes T$。

*证明。* 前一式把两组基拼成一组基即得。后一式中，$D_S(r)\otimes D_S(s)=\sum_{i,j}\otimes_x(e_i\otimes e_j)$，取 $e_i\otimes e_j$ 为新基即得 $D_S(rs)$。若 $T_1=(\otimes_xf_x)T_2$，则 $T_1\oplus T=(\otimes_x(f_x\oplus \mathrm{id}))(T_2\oplus T)$，$T_1\otimes T=(\otimes_x(f_x\otimes \mathrm{id}))(T_2\otimes T)$。∎

**命题 4.4。** $R(T\oplus T')\le R(T)+R(T')$，$R(T\otimes T')\le R(T)R(T')$；子秩满足 $Q(T\oplus T')\ge Q(T)+Q(T')$，$Q(T\otimes T')\ge Q(T)Q(T')$。

*证明。* 设 $T≼ D_S(r)$，$T'≼ D_S(s)$。由引理 4.3 和引理 3.2，$T\oplus T'≼ D_S(r)\oplus T'≼ D_S(r)\oplus D_S(s)\simeq D_S(r+s)$，乘积同理。子秩的两条把限制的方向反过来，论证相同。∎

**注 4.5。** 命题 4.4 中的不等式可以是严格的。秩在 Kronecker 积下可以严格次可乘，这正是下一章对张量取幂、讨论渐近秩的原因。

**例 4.6。** 取 $T=W\oplus D_1$，$W$ 见例 2.6。由命题 4.4，$R(T)\le R(W)+R(D_1)=3+1=4$。$T$ 的第一个展平是 $W$ 与 $D_1$ 的第一个展平组成的分块对角矩阵，由引理 5.2 与例 5.4，$r_1(T)=2+1=3$。由命题 5.3，$3\le R(T)\le4$。对 Kronecker 积，$D_2\otimes W$ 的三个展平秩都是 $2\cdot2=4$，命题 4.4 给出 $R(D_2\otimes W)\le2\cdot3=6$，命题 5.3 给出 $R(D_2\otimes W)\ge4$。

## 展平与展平秩

本节把三阶张量看成矩阵，用矩阵的秩给出秩与子秩的下界与上界。

**定义 5.1（展平秩，flattening rank）。** 把 $T\in X_1\otimes X_2\otimes X_3$ 的第 $i$ 个因子与其余两个因子分开，看成从其余两个因子的对偶空间到 $X_i$ 的线性映射，其矩阵称为第 $i$ 个展平（flattening），其秩称为 $T$ 的第 $i$ 个展平秩，记作 $r_i(T)$。

**引理 5.2。** 每个 $r_i$ 在限制下不增，对直和可加，对 Kronecker 积可乘，并且 $r_i(D_r)=r$。

*证明。* 以 $i=1$ 为例。若 $T'=(A_1\otimes A_2\otimes A_3)T$，则 $T'$ 的第一个展平矩阵等于 $T$ 的第一个展平矩阵左乘 $A_1$、右乘 $A_2\otimes A_3$ 的转置，秩不增。直和的展平矩阵是两个展平矩阵组成的分块对角矩阵，秩相加。Kronecker 积的展平矩阵是两个展平矩阵的 Kronecker 积，秩相乘。$D_r$ 的展平矩阵是 $r$ 个线性无关的秩一矩阵之和，秩为 $r$。∎

**命题 5.3。** 对 $i=1,2,3$，$Q(T)\le r_i(T)\le R̲(T)\le R(T)$。

*证明。* 由 $D_q≼ T$ 和引理 5.2 得 $q\le r_i(T)$。秩不超过 $r$ 的矩阵全体是闭集（由 $(r+1)$ 阶子式全为零定义）。若 $T$ 是秩不超过 $r$ 的张量的极限，这些张量的第 $i$ 个展平秩不超过 $r$，极限也是，所以 $r_i(T)\le R̲(T)$。最后一个不等式见定义 2.5。∎

**例 5.4。** 例 2.6 的 $W$ 的第一个展平把 $e_1$ 方向对应到 $e_0\otimes e_0$，把 $e_0$ 方向对应到 $e_1\otimes e_0+e_0\otimes e_1$，两者线性无关，所以 $r_1(W)=2$。由对称性三个展平秩都是 2。

**注 5.5。** 由命题 5.3，展平秩给出秩的下界。对 $D_r$ 这些不等式全部取等号；对 $W$ 有 $r_i(W)=R̲(W)=2<3=R(W)$。

## 习题

> 自测：用引理 4.3 计算 $R(D_2\otimes D_3)$ 与 $Q(D_2\otimes D_3)$。

> 解答：$D_2\otimes D_3\simeq D_6$。由命题 3.3 得 $R\le6$；$D_6≼ D_6$ 给出 $Q\ge6$；由命题 5.3 与引理 5.2，$Q\le r_1(D_6)=6\le R$。所以两者都是 $6$。

> 自测：张量 $e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_0$ 的三个展平秩是多少？它的秩是多少？

> 解答：它等于 $(e_0\otimes e_0+e_1\otimes e_1)\otimes e_0$。前两个展平秩为 $2$，第三个为 $1$。写法本身给出 $R\le2$，由命题 5.3 得 $R\ge2$，所以秩为 $2$。

> 自测：例 2.6 中为什么不能直接从 $R̲(W)=2$ 推出 $R(W)=2$？

> 解答：边界秩只要求 $W$ 是秩不超过 $2$ 的张量的极限。例中的二项表示带系数 $1/\epsilon$，$\epsilon \to0$ 时两项各自发散，只有它们的差收敛到 $W$。

> 自测：张量 $T=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_1+e_0\otimes e_1\otimes e_1$ 的秩是多少？

> 解答：合并后两项，$T=e_0\otimes e_0\otimes e_0+(e_0+e_1)\otimes e_1\otimes e_1$，所以 $R(T)\le2$。第一个展平把 $e_0^*$ 送到 $e_0\otimes e_0+e_1\otimes e_1$，把 $e_1^*$ 送到 $e_1\otimes e_1$，两者线性无关，$r_1(T)=2$。由命题 5.3，$R(T)\ge2$，所以 $R(T)=2$。

> 自测：对 $T=D_2\otimes S$，其中 $S=(e_0\otimes e_0+e_1\otimes e_1)\otimes e_0$，求三个展平秩与 $R(T)$。

> 解答：由第二道习题，$S$ 的三个展平秩为 $2,2,1$，$R(S)=2$。由引理 5.2，$T$ 的三个展平秩为 $4,4,2$。由命题 4.4，$R(T)\le R(D_2)R(S)=4$；由命题 5.3，$R(T)\ge r_1(T)=4$。所以 $R(T)=4$。

> 自测：把例 2.6 中证明 $R(W)=3$ 的论证用于例 1.6 的复数乘法张量 $T_B$，在实数域上证明 $R(T_B)=3$。在复数域上这个论证为什么失效？

> 解答：按输出坐标把 $T_B$ 写成 $S_0\otimes e_0+S_1\otimes e_1$。由例 1.6 的系数，$S_0$ 的两行为 $(1,0)$ 与 $(0,-1)$，$S_1$ 的两行为 $(0,1)$ 与 $(1,0)$。若 $T_B$ 是两个实秩一张量之和，与例 2.6 相同，$S_0$ 可逆推出 $S_0^{-1}S_1$ 在实数上可对角化。但 $S_0^{-1}=S_0$，$S_0^{-1}S_1$ 的两行为 $(0,1)$ 与 $(-1,0)$，特征多项式为 $\lambda^2+1$，没有实特征值，矛盾。所以 $R(T_B)\ge3$，与例 1.6 合起来 $R(T_B)=3$。在复数域上 $S_0^{-1}S_1$ 有两个不同的特征值 $\pm i$，可以对角化，论证得不出矛盾。事实上，记 $a=e_0+ie_1$，$\bar{a}=e_0-ie_1$，逐个核对八个系数可得 $T_B=\frac{1}{2}(a\otimes a\otimes \bar{a}+\bar{a}\otimes \bar{a}\otimes a)$（对应 $x_0+ix_1$ 与 $x_0-ix_1$ 两个乘性线性形式），所以复化后 $R(T_B)\le2$；又第一个展平秩为 2，故复数乘法的复化在 $\mathbb{C}$ 上秩为 2。

> 自测：命题 5.3 的证明用到“秩不超过 $r$ 的矩阵全体是闭集”。秩不超过 $2$ 的三阶张量全体是否也是闭集？

> 解答：不是。由例 2.6，张量 $\frac{1}{\epsilon}((e_0+\epsilon e_1)^{\otimes 3}-e_0^{\otimes 3})$ 的秩不超过 $2$，当 $\epsilon \to0$ 时收敛到秩为 $3$ 的 $W$。所以这个集合不闭，这正是边界秩可以严格小于秩的原因；展平秩的论证必须先把张量变成矩阵，再用矩阵秩的闭性。
