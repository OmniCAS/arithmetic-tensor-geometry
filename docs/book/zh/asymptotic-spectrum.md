# 渐近谱

本章对张量取幂，定义渐近秩、渐近子秩与渐近限制（asymptotic restriction），定义谱点（spectral point），并陈述 Strassen 对偶定理：渐近秩是全体谱点取值的最大值。随后定义矩阵乘法张量与矩阵乘法指数 $\omega$，证明经典的界 $2\le \omega \le \log_2 7$，最后列出几类已知的谱点。本章依赖[第 1 章](#/read/tensors)的秩、子秩、边界秩、限制、退化、直和、Kronecker 积与展平秩（定义 2.1、2.5、3.1、3.4、3.5、4.1、4.2、5.1）。全章取定点位集 $S$，对数以 2 为底。

## 渐近秩与渐近限制

本节说明张量幂的秩按指数增长且增长率存在，并定义只在渐近意义下成立的限制。

**引理 1.1（Fekete 引理，Fekete's lemma）。** 设实数列 $(a_k)_{k\ge1}$ 满足 $a_k\ge0$ 与 $a_{k+l}\le a_k+a_l$。则 $a_k/k$ 收敛，并且

$$\lim_{k\to \infty}\frac{a_k}{k}=\inf_{k\ge1}\frac{a_k}{k}.$$

*证明。* 固定块长 $m$，写 $k=am+b$，$0\le b<m$，则 $a_k\le a\,a_m+c_m$，其中 $c_m$ 是 $a_1,\ldots,a_{m-1}$ 与 0 中的最大者。除以 $k$ 并令 $k\to \infty$，得上极限不超过 $a_m/m$。这对每个 $m$ 成立，所以上极限不超过下确界，而下确界不超过下极限。∎

**命题 1.2（渐近秩，asymptotic rank）。** 对非零张量 $T$，下式中的极限存在并等于下确界：

$$\log_2 \widetilde R(T)=\lim_{k\to \infty}\frac{\log_2 R(T^{\otimes k})}{k}=\inf_{k\ge 1}\frac{\log_2 R(T^{\otimes k})}{k}.$$

这个值 $\widetilde R(T)$ 称为 $T$ 的渐近秩。

*证明。* 记 $a_k=\log_2 R(T^{\otimes k})$。$T$ 非零，故 $R(T^{\otimes k})\ge1$，$a_k\ge0$。由第 1 章命题 4.4，$a_{k+l}\le a_k+a_l$。用引理 1.1。∎

**定义 1.3（渐近子秩，asymptotic subrank）。** 对非零张量 $T$，令 $\widetilde Q(T)=\lim_{k\to \infty}Q(T^{\otimes k})^{1/k}$。

**引理 1.4。** 定义 1.3 中的极限存在，等于 $Q(T^{\otimes k})^{1/k}$ 对 $k\ge1$ 的上确界，并且 $1\le \widetilde Q(T)\le \widetilde R(T)$。

*证明。* 取线性形式使 $T$ 的某个系数非零，可得 $D_S(1)≼ T$，故 $Q(T^{\otimes k})\ge1$。由第 1 章命题 4.4，$b_k=\log_2 Q(T^{\otimes k})$ 满足 $b_{k+l}\ge b_k+b_l$。取一个点位 $x$，把 $T$ 看成从其余点位的对偶空间到 $V_x$ 的线性映射，记其秩为 $r_x(T)$。与第 1 章引理 5.2 的论证相同，$r_x$ 在限制下不增、对 Kronecker 积可乘，并且 $r_x(D_S(q))=q$；因此 $Q(T)\le r_x(T)\le R(T)$，$Q(T^{\otimes k})\le r_x(T)^k$。于是 $c_k=k\log_2 r_x(T)-b_k$ 非负且次可加。对 $c_k$ 用引理 1.1 即得极限存在并等于上确界。由 $Q(T^{\otimes k})\le R(T^{\otimes k})$ 得最后一个不等式。∎

**定义 1.5（渐近限制，asymptotic restriction）。** 若存在函数 $f:\mathbb{N}\to \mathbb{N}$，$f(n)/n\to0$，使对每个 $n$ 有 $T^{\otimes n}≼ T'^{\otimes(n+f(n))}$，则称 $T$ 是 $T'$ 的渐近限制，记作 $T≲ T'$。

**命题 1.6。** 若 $T≲ D_S(r)$，则 $\widetilde R(T)\le r$。

*证明。* 由第 1 章引理 4.3，$D_S(r)^{\otimes m}\simeq D_S(r^m)$，所以 $R(T^{\otimes n})\le r^{n+f(n)}$。开 $n$ 次方并令 $n\to \infty$。∎

**定理 1.7（退化蕴含渐近限制）。** 设 $k=\mathbb{C}$。若 $T⊴ T'$，则 $T≲ T'$。特别地，$\widetilde R(T)\le R̲(T)$。

这是经典结论（Bini 1980；Strassen 1987），本章不证。证明的要点是：退化可以用多项式近似写出，近似的阶只带来多项式大小的额外因子，在开 $n$ 次方后消失。第二句由第 1 章命题 3.7 和本章命题 1.6 得到。

**例 1.8。** 取 $|S|=3$。由第 1 章引理 4.3，$D_S(2)^{\otimes n}\simeq D_S(2^n)$，$D_S(3)^{\otimes n}\simeq D_S(3^n)$。在每个点位上取保持前 $2^n$ 个基向量、把其余基向量送到 0 的投影，得 $D_S(2^n)≼ D_S(3^n)$。所以 $D_S(2)≲ D_S(3)$，并且可取 $f=0$。反过来，若 $D_S(3)^{\otimes n}≼ D_S(2)^{\otimes(n+f(n))}$，由第 1 章引理 5.2，第一个展平秩给出 $3^n\le2^{n+f(n)}$，即 $f(n)\ge(\log_2 3-1)n\approx0.585n$，与 $f(n)/n\to0$ 矛盾。所以 $D_S(3)$ 不是 $D_S(2)$ 的渐近限制。

## 谱点

本节定义谱点，并证明每个谱点给出渐近秩的下界和渐近子秩的上界。

**定义 2.1（谱点，spectral point）。** $S$ 上的谱点是定义在 $S$ 上全体张量上、取非负实值的函数 $F$，满足：

1. 若 $T'≼ T$，则 $F(T')\le F(T)$；
2. $F(T\oplus T')=F(T)+F(T')$；
3. $F(T\otimes T')=F(T)F(T')$；
4. $F(D_S(1))=1$，$F(0)=0$。

$S$ 上全体谱点组成的集合称为渐近谱（asymptotic spectrum），记作 $Δ_S$。

**引理 2.2。** 对每个谱点 $F$ 和整数 $r\ge0$，$F(D_S(r))=r$。

*证明。* $D_S(r)$ 是 $r$ 个 $D_S(1)$ 的直和，由第 2、4 条得到。∎

**命题 2.3。** 设 $F$ 是谱点，$T$ 是非零张量，则对每个 $k\ge1$，

$$Q(T^{\otimes k})^{1/k}\le F(T)\le R(T^{\otimes k})^{1/k}.$$

因此 $\widetilde Q(T)\le F(T)\le \widetilde R(T)$。

*证明。* 由 $D_S(q)≼ T^{\otimes k}≼ D_S(r)$、引理 2.2 及第 1、3 条，$q\le F(T)^k\le r$。取 $q=Q(T^{\otimes k})$，$r=R(T^{\otimes k})$ 并开 $k$ 次方，得到所列不等式。再令 $k\to \infty$，用命题 1.2 与引理 1.4。∎

**命题 2.4。** 若 $T≲ T'$，则对每个谱点 $F$ 有 $F(T)\le F(T')$。

*证明。* 由第 1、3 条，$F(T)^n\le F(T')^{n+f(n)}$。若 $F(T')=0$，则 $F(T)=0$。否则开 $n$ 次方，$F(T')^{f(n)/n}\to1$，得 $F(T)\le F(T')$。∎

**例 2.5。** 设 $|S|=3$，$T=e_0\otimes e_0\otimes e_0+e_1\otimes e_1\otimes e_0$。它的三个展平秩为 $r_1(T)=r_2(T)=2$，$r_3(T)=1$，$R(T)=2$（第 1 章习题第二题）。由第 1 章引理 5.2，$r_3(T^{\otimes k})=1$，由第 1 章命题 5.3，$Q(T^{\otimes k})\le1$；与引理 1.4 合起来 $\widetilde Q(T)=1$。又 $2^k=r_1(T^{\otimes k})\le R(T^{\otimes k})\le R(T)^k=2^k$，所以 $\widetilde R(T)=2$。于是命题 2.3 对每个谱点 $F$ 给出 $1\le F(T)\le2$。展平秩 $r_1$ 与 $r_3$ 都是谱点（命题 5.1），它们在 $T$ 上分别取 $2$ 与 $1$，两端都能取到。

## Strassen 对偶定理

本节陈述命题 2.3 与命题 2.4 的逆命题。

**定理 3.1（Strassen 对偶定理，Strassen duality theorem）。** 对 $S$ 上的张量 $T,T'$：

1. $T≲ T'$ 当且仅当对每个 $F\inΔ_S$ 有 $F(T)\le F(T')$；
2. 对非零 $T$，$\widetilde R(T)=\max_{F\inΔ_S}F(T)$，$\widetilde Q(T)=\min_{F\inΔ_S}F(T)$，最大值与最小值都能取到。

这是 Strassen 1988 年的定理（*J. Reine Angew. Math.* 384），对任意域和任意点位数成立，本章不证。证明来自实代数中关于预序半环的表示定理；命题 2.3 与 2.4 只用到谱点的四条公理，定理 3.1 的困难在于证明谱点足以分离渐近不可行的转换。证明见 [Wigderson 与 Zuiddam 的渐近谱讲义](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_Final_2025.pdf#page=31)。

**推论 3.2。** 要证明 $\widetilde R(T)>c$，只需找到一个谱点 $F$ 使 $F(T)>c$；要证明 $\widetilde R(T)\le c$，必须对全体谱点证明 $F(T)\le c$。

*证明。* 由定理 3.1 第 2 条。∎

**注 3.3。** 后面的欧氏张量几何部分正是沿推论 3.2 的第一句工作：用度量几何构造谱点，见第 8 章。

**例 3.4。** 对例 2.5 的 $T$，定理 3.1 第 2 条说 $\max_{F\inΔ_S}F(T)=\widetilde R(T)=2$，$\min_{F\inΔ_S}F(T)=\widetilde Q(T)=1$。由例 2.5，最大值由 $r_1$（或 $r_2$）取到，最小值由 $r_3$ 取到。对 $D_S(r)$，引理 2.2 说每个谱点都取 $r$，最大值与最小值重合，与本章习题第四题中 $\widetilde Q(D_S(r))=\widetilde R(D_S(r))=r$ 一致。

## 矩阵乘法张量与指数 ω

本节定义矩阵乘法张量和矩阵乘法指数，并证明经典的上下界。

**定义 4.1（矩阵乘法张量，matrix multiplication tensor）。** 对正整数 $a,b,c$，令

$$M_{a,b,c}=\sum_{i=1}^{a}\sum_{j=1}^{b}\sum_{k=1}^{c}e_{ij}\otimes e_{jk}\otimes e_{ki},$$

三个因子分别是 $a\times b$、$b\times c$、$c\times a$ 矩阵的空间，$e_{ij}$ 是矩阵单位。记 $M_n=M_{n,n,n}$。把第三个因子经转置与它的对偶等同后，$M_{a,b,c}$ 就是双线性映射 $(A,B)\mapsto AB$ 的张量（第 1 章例 1.3）。

**命题 4.2。** $M_{a,b,c}\otimes M_{a',b',c'}\simeq M_{aa',bb',cc'}$。特别地 $M_n\otimes M_m\simeq M_{nm}$，$M_2^{\otimes k}\simeq M_{2^k}$。

*证明。* 在每个因子上把指标对 $(i,i')$、$(j,j')$、$(k,k')$ 各看成一个指标，$e_{ij}\otimes e_{i'j'}$ 就是 $aa'\times bb'$ 矩阵的一个矩阵单位，展开后两边逐项相同。∎

**例 4.3（Strassen 算法）。** 把 $2\times2$ 矩阵 $A,B$ 分成元素 $A_{ij},B_{ij}$。下表的七个乘积满足 $C_{11}=P_1+P_4-P_5+P_7$，$C_{12}=P_3+P_5$，$C_{21}=P_2+P_4$，$C_{22}=P_1-P_2+P_3+P_6$，其中 $C=AB$。

| 乘积 | 表达式 |
|---|---|
| $P_1$ | $(A_{11}+A_{22})(B_{11}+B_{22})$ |
| $P_2$ | $(A_{21}+A_{22})B_{11}$ |
| $P_3$ | $A_{11}(B_{12}-B_{22})$ |
| $P_4$ | $A_{22}(B_{21}-B_{11})$ |
| $P_5$ | $(A_{11}+A_{12})B_{22}$ |
| $P_6$ | $(A_{21}-A_{11})(B_{11}+B_{12})$ |
| $P_7$ | $(A_{12}-A_{22})(B_{21}+B_{22})$ |

逐项展开可以核对四个等式。这是 Strassen 1969 年的算法，它说明 $R(M_2)\le7$。已知 $R(M_2)=7$（Winograd 1971）。

**定义 4.4（矩阵乘法指数，matrix multiplication exponent）。** $\omega$ 是使 $n\times n$ 矩阵乘法可以用 $O(n^\tau)$ 次域上算术运算完成的实数 $\tau$ 的下确界。$\omega$ 可能依赖于域的特征，需要时写作 $\omega_k$。

**定理 4.5（矩阵乘法指数的秩刻画）。** $\omega=\log_2\widetilde R(M_2)$。更一般地，对每个 $n\ge2$ 有 $\widetilde R(M_n)=n^\omega$。

这是代数复杂性理论中的标准结论（Strassen 1969；见 Bürgisser、Clausen 与 Shokrollahi 的《Algebraic Complexity Theory》第 15 章），本章不证。从秩到运算量的方向要分析分块递归，反方向要把算术电路双线性化。

**推论 4.6。** $\omega \le \log_2 7$。

*证明。* 由例 4.3、命题 4.2 和第 1 章命题 4.4，$R(M_{2^k})\le7^k$，所以 $\widetilde R(M_2)\le7$。用定理 4.5。∎

**命题 4.7。** $r_i(M_n)=n^2$（$i=1,2,3$），因而 $\omega \ge2$。

*证明。* 固定第一个因子的坐标 $(i,j)$ 后，剩下的切片 $\sum_k e_{jk}\otimes e_{ki}$ 共 $n^2$ 个，支撑两两不交，因而线性无关，所以 $r_1(M_n)=n^2$。另外两种展平同理。由第 1 章命题 5.3 与引理 5.2，$R(M_2^{\otimes k})\ge r_1(M_2^{\otimes k})=4^k$，故 $\widetilde R(M_2)\ge4$。用定理 4.5。∎

**注 4.8。** 由命题 1.2，$\widetilde R(M_2)$ 由所有 $R(M_{2^k})^{1/k}$ 的下确界决定，寻找更好的算法时可以一次处理许多份矩阵乘法。Strassen 算法之后上界经过多次改进，下界 $\omega \ge2$ 则来自展平这一类谱点。第 11 章回到矩阵乘法指数。

## 已知谱点的例子

本节列出几类经典的谱点，并说明它们在矩阵乘法张量上的取值。

**命题 5.1。** 每个展平秩 $r_i$ 都是三阶张量上的谱点。

*证明。* 由第 1 章引理 5.2。∎

**例 5.2。** 由命题 4.7，三个展平秩在 $M_n$ 上都取 $n^2$。由推论 3.2，它们只给出 $\widetilde R(M_n)\ge n^2$。

**定义 5.3（支撑泛函，support functional）。** 记 $Θ$ 为满足 $\theta_i\ge0$、$\theta_1+\theta_2+\theta_3=1$ 的三元组 $\theta$ 组成的单纯形。对三阶张量 $T$，在三个因子中各取一组基，$T$ 的非零系数的指标组成支撑 $\mathrm{supp}(T)\subseteq I_1\times I_2\times I_3$。对 $\mathrm{supp}(T)$ 上的概率分布 $P$，记 $P_i$ 为它在第 $i$ 个坐标上的边缘分布，$H$ 为以 2 为底的 Shannon 熵。上支撑泛函（upper support functional）是

$$\zeta^\theta(T)=\min_{g}\max_{P}2^{\theta_1H(P_1)+\theta_2H(P_2)+\theta_3H(P_3)},$$

其中 $g$ 取遍三个因子上的可逆线性变换，$P$ 取遍 $\mathrm{supp}(gT)$ 上的概率分布。

**定义 5.4（斜张量与自由张量，oblique tensor and free tensor）。** 若在某组基下 $T$ 的支撑在 $I_1\times I_2\times I_3$ 的逐坐标偏序下是反链（适当给每个 $I_i$ 排全序），称 $T$ 是斜张量。若在某组基下支撑中任意两个不同元素至少有两个坐标不同，称 $T$ 是自由张量。

**定理 5.5（Strassen 1991）。** 对每个 $\theta \inΘ$，$\zeta^\theta$ 在斜张量组成的子半环上满足定义 2.1 的四条，因而是这个子半环上的谱点。

这是经典结论（Strassen，*J. Reine Angew. Math.* 413），本章不证。

**定理 5.6（量子泛函，quantum functional）。** 设 $k=\mathbb{C}$。对 $\theta \inΘ$ 令

$$F^\theta(T)=\max\{2^{\theta_1H(\lambda_1)+\theta_2H(\lambda_2)+\theta_3H(\lambda_3)}:(\lambda_1,\lambda_2,\lambda_3)\in Δ(T)\},$$

其中矩多面体（moment polytope）$Δ(T)$ 是 $T$ 的可逆变换轨道闭包中的单位向量在三个因子上的约化密度矩阵的谱 $(\lambda_1,\lambda_2,\lambda_3)$ 组成的集合。则每个 $F^\theta$ 是全体三阶复张量上的谱点，并且在自由张量上 $F^\theta=\zeta^\theta$。

这是 [Christandl、Vrana 与 Zuiddam](https://arxiv.org/abs/1709.07851) 的定理，本章不证。

**例 5.7。** 对每个 $\theta \inΘ$，$F^\theta(M_n)=n^2$。

*证明。* $M_n$ 有 $n^3$ 个系数为 1 的项，除以 $n^{3/2}$ 得到单位向量，它在每个因子上的约化密度矩阵都是 $n^2$ 阶单位矩阵的 $1/n^2$ 倍，谱的熵为 $\log_2 n^2$，所以 $F^\theta(M_n)\ge n^2$。另一方面每个因子的维数是 $n^2$，谱的熵不超过 $\log_2 n^2$，所以 $F^\theta(M_n)\le n^2$。∎

**注 5.8。** 本节的谱点在 $M_n$ 上都取 $n^2$，因此都只给出 $\omega \ge2$。由推论 3.2，要得到更强的下界，需要一个在 $M_2$ 上取值大于 4 的谱点。

## 习题

> 自测：如果只证明 $R(M_2)=7$，能否推出 $\omega \ge \log_2 7$？

> 解答：不能。单份只给极限表达式中的第一项。哪怕某个 $k$ 只有一次严格改进 $R(M_{2^k})<7^k$，以它为块递归就会降低指数上界。

> 自测：为何不能把三种展平秩相乘后开立方，直接当成新谱点？试用两个展平秩分别为 $(2,2,1)$ 和 $(1,2,2)$ 的张量。

> 解答：两张量分别可取前两方、后两方共享一个二值标签，余下一方固定。直和的三个秩为 $(3,4,3)$。几何平均是 $36^{1/3}$，两项分别平均再相加为 $2\cdot 4^{1/3}$。两者不同，直和公理失效。

> 自测：用第 1 章例 2.6 的 $W$ 张量求 $\widetilde R(W)$。

> 解答：由定理 1.7，$\widetilde R(W)\le R̲(W)=2$。由命题 5.1 与命题 2.3，$\widetilde R(W)\ge r_1(W)=2$。所以 $\widetilde R(W)=2$，虽然 $R(W)=3$。

> 自测：用命题 2.3 说明 $\widetilde Q(D_S(r))=\widetilde R(D_S(r))=r$。

> 解答：$D_S(r)^{\otimes k}\simeq D_S(r^k)$，它的子秩与秩都是 $r^k$，开 $k$ 次方后两者都是 $r$。每个谱点在 $D_S(r)$ 上也取 $r$，与引理 2.2 一致。

> 自测：求 $M_{1,1,n}$ 的三个展平秩、秩、渐近秩与渐近子秩。

> 解答：$M_{1,1,n}=\sum_{k=1}^n e_{11}\otimes e_{1k}\otimes e_{k1}$，三个因子的维数为 $1,n,n$。$r_1=1$，$r_2=r_3=n$。$n$ 项的写法给出 $R\le n$，由第 1 章命题 5.3，$R\ge r_2=n$，所以 $R(M_{1,1,n})=n$。由命题 4.2，$M_{1,1,n}^{\otimes k}\simeq M_{1,1,n^k}$，秩为 $n^k$，故 $\widetilde R=n$。又 $Q(M_{1,1,n}^{\otimes k})\le r_1=1$，故 $\widetilde Q=1$。

> 自测：用例 4.3、命题 4.2 与命题 4.7 给出 $R(M_4)$ 的上下界。

> 解答：$M_4\simeq M_2\otimes M_2$，由第 1 章命题 4.4，$R(M_4)\le7^2=49$，少于按定义直接计算的 $4^3=64$ 次乘法。由命题 4.7，$r_1(M_4)=16$；由第 1 章命题 5.3，$R(M_4)\ge r_1(M_4)$。所以 $16\le R(M_4)\le49$。

> 自测：对数列 $a_k=\lceil k/2\rceil$ 走一遍引理 1.1 的证明，分别取块长 $m=2$ 与 $m=3$。

> 解答：$a_{k+l}\le a_k+a_l$ 成立。取 $m=2$：$a_2=1$，$c_2=a_1=1$，$k=2a+b$ 时 $a_k\le a+1$，除以 $k$ 后上极限不超过 $1/2$。取 $m=3$：$a_3=2$，$c_3=\max(a_1,a_2)=1$，$a_k\le2a+1$，上极限不超过 $2/3$。下确界为 $1/2$（偶数 $k$ 取到），所以极限是 $1/2$，块长 $m=2$ 已给出最优的界。

> 自测：命题 2.4 要求 $f(n)/n\to0$。去掉这一条件，取 $T=D_S(3)$，$T'=D_S(2)$，$f(n)=n$，结论还成立吗？

> 解答：$3^n\le4^n$，投影给出 $D_S(3)^{\otimes n}≼ D_S(2)^{\otimes 2n}$。但每个谱点有 $F(D_S(3))=3>2=F(D_S(2))$，结论失效。证明中 $F(T')^{f(n)/n}=2$ 不趋于 $1$，开 $n$ 次方后只得到 $F(T)\le F(T')^2=4$。
