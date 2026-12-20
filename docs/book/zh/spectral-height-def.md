# 两层局部量与谱高度

本章定义代数数在每个有限位上的两层局部量（two-layer local quantities）$c_v$、$d_v$，以及由它们组成的谱高度（spectral height）$b_T(c,d)$。普通深度 $c_v$ 记录模 $p$ 意义下的逼近深度；第二层 $d_v$ 在 Fontaine 环中比较同一个数的两种提升，记录接触重数是否被 $p$ 整除。本章证明非分歧位上 $d_v$ 的公式，计算一个分歧位上 $d_v$ 取负值的例子，并推导单频率收益的约束。不等式本身见第 17 章。本章依赖[赋值与阿代尔](#/read/valuations)中的位、局部权重 $n_v$ 与赋值 $\nu_v$（定义 3.1），[高度](#/read/heights)中的 Weil 高度与欧氏高度 $h_2$（定义 1.1、1.6），以及[张量泛函与局部损失](#/read/tensor-functionals)与[同时阿代尔比较定理](#/read/adelic-comparison-theorem)中多尺度局部测量的想法。全章使用自然对数。

## 高度与局部权重

本节固定记号。设 $E/\mathbb{Q}$ 是有限 Galois 扩张，$x\in E$。

**注 1.1（局部赋值与权重）。** 对有限位 $v\mid p$，沿用[赋值与阿代尔](#/read/valuations)定义 3.1 的赋值 $\nu_v=-\ln|\cdot|_v$（$\nu_v(p)=\ln p$）与局部权重 $n_v=[E_v:\mathbb{Q}_p]/[E:\mathbb{Q}]$。本章经 $v$ 把 $E$ 嵌入 $\mathbb{C}_p$，$\nu_v$ 延拓到 $\mathbb{C}_p$ 上。

**注 1.2（欧氏高度 $h_2$）。** 本章使用[高度](#/read/heights)定义 1.6 的欧氏高度

$$h_2(x)=\frac{1}{2[E:\mathbb{Q}]}\sum_{\tau}\ln(1+|\tau x|^2)+\sum_{v}n_v\max\{0,-\nu_v(x)\},$$

第一项对 $E$ 的全部复嵌入 $\tau$ 求和，第二项对有限位求和。它是射影直线上点 $[1:x]$ 的高度，无穷处用欧氏范数，有限处记分母，与 Weil 高度相差至多 $(\ln 2)/2$（该章命题 1.7）。扩大 $E$ 不改变 $h_2(x)$。

**例 1.3（黄金比的高度）。** 取 $x=(1+\sqrt{5})/2$，$E=\mathbb{Q}(\sqrt5)$。两个共轭 $x,x'$ 满足 $x+x'=1$，$xx'=-1$，所以

$$(1+x^2)(1+x'^2)=1+(x+x')^2-2xx'+(xx')^2=5.$$

$x$ 是代数整数，有限处不计分母，于是 $h_2(x)=(\ln 5)/4$，$2h_2(x)=(\ln 5)/2$。

## Fontaine 环与两层局部量

本节在 Fontaine 周期环中定义第二层。以下所用的环 $A_{\mathrm{inf}}$、取值映射 $\theta$ 与乘性提升是 $p$ 进 Hodge 理论中的经典构造（Fontaine 1994，*Le corps des périodes p-adiques*，第 1.2.2 节）。

**定义 2.1（乘性提升与代数提升，multiplicative and algebraic lifts）。** 记 $A_{\mathrm{inf}}$ 为 Fontaine 环，$\theta:A_{\mathrm{inf}}\to \mathcal{O}_{\mathbb{C}_p}$ 为取值映射（evaluation map），它是满的环同态，核由 $\xi = p - ⟨p⟩$ 生成。对整元素 $t\in \mathcal{O}_{\mathbb{C}_p}$，取一组相容的 $p$ 次幂根，记 $⟨t⟩$ 为由它得到的乘性提升（multiplicative lift），$\theta(⟨t⟩)=t$。设 $t$ 在 $\mathbb{Q}_p$ 上代数，记 $\tilde{t}$ 为 $t$ 在 $\mathbb{Q}_p$ 上的极小多项式在 $A_{\mathrm{inf}}[1/p]/(\xi^2)$ 中取值为 $t$ 的根，称为代数提升（algebraic lift）。

**定义 2.2（两层局部量，two-layer local quantities）。** 在有限位 $v$，当 $\nu_v(x)\ge0$ 时取 $t_v=x$，否则取 $t_v=1/x$。令

$$\partial t=\theta((\tilde{t}-⟨t⟩)/\xi),\qquad c_v=|\nu_v(x)|,\qquad d_v=\min\{c_v,\nu_v(\partial t_v)\}.$$

$c_v$ 称为普通深度，$d_v$ 称为第二层。

**注 2.3。** 商 $(\tilde{t}-⟨t⟩)/\xi$ 只在模 $\xi$ 意义下确定；用 $c_v$ 截断使 $d_v$ 与根系的选择无关。只有有限个二元组 $(c_v,d_v)$ 非零。

**引理 2.4。** 在 $\xi^2=0$ 的交换环中，对每个正整数 $m$，

$$p^m-(p-\xi)^m=mp^{m-1}\xi.$$

*证明。* 按二项式定理展开 $(p-\xi)^m$，含 $\xi^2$ 及更高次的项为零，剩下 $p^m-mp^{m-1}\xi$。∎

**命题 2.5（非分歧位的第二层）。** 设 $v$ 非分歧，$t_v=p^m u$，$u$ 为单位。若 $m>0$，则 $\partial t_v=mp^{m-1}u+p^m\partial u$，并且 $p\nmid m$ 时 $d_v=(m-1)\ln p$，$p\mid m$ 时 $d_v=c_v=m\ln p$。若 $m=0$，则 $d_v=0$。

*证明。* $u$ 的代数提升是整的，所以 $\nu_v(\partial u)\ge 0$。取 $⟨t_v⟩=⟨p⟩^m⟨u⟩$。代数提升保持乘法，且 $p$ 的代数提升就是 $p$，故 $\tilde{t}_v=p^m\tilde{u}$。于是 $\tilde{t}_v-⟨t_v⟩=(p^m-⟨p⟩^m)\tilde{u}+⟨p⟩^m(\tilde{u}-⟨u⟩)$。由 $⟨p⟩=p-\xi$ 与引理 2.4 的计算，$p^m-⟨p⟩^m=\xi \sum_{i=0}^{m-1}p^{i}⟨p⟩^{m-1-i}$；又 $\theta(⟨p⟩)=p$，$\theta(\tilde{u})=u$，除以 $\xi$ 后取 $\theta$ 得 $\partial t_v=mp^{m-1}u+p^m\partial u$。第一项的赋值为 $\nu_v(m)+(m-1)\ln p$，第二项的赋值至少为 $m\ln p=c_v$。$p\nmid m$ 时第一项的赋值 $(m-1)\ln p$ 严格小于第二项的下界，故 $\nu_v(\partial t_v)=(m-1)\ln p<c_v$，$d_v=(m-1)\ln p$。$p\mid m$ 时两项的赋值都至少为 $c_v$，截断后 $d_v=c_v$。$m=0$ 时 $c_v=0$ 而 $\nu_v(\partial u)\ge0$，故 $d_v=0$。∎

**推论 2.6。** 在非分歧位 $v\mid p$ 设 $t_v=p^m u$，$m\ge1$。则 $c_v=m\ln p$，$d_v=\min(m,m-1+v_p(m))\ln p$。特别地，单零点或单极点的 $d_v$ 为 $0$，奇素数处二重零点或二重极点的 $d_v$ 为 $\ln p$。

*证明。* 由命题 2.5：$p\nmid m$ 时 $v_p(m)=0$，最小值为 $m-1$；$p\mid m$ 时 $v_p(m)\ge1$，最小值为 $m$。∎

**例 2.7。** 对 $x=8/9$，在 $p=2$ 处 $t=8/9$，$m=3$；在 $p=3$ 处 $t=9/8$，$m=2$。由推论 2.6 得下表。

| 接触 | 普通深度 $c_v$ | 第二层 $d_v$ |
|---|---|---|
| $t=8/9$，$p=2$ | $3\ln 2$ | $2\ln 2$ |
| $t=9/8$，$p=3$ | $2\ln 3$ | $\ln 3$ |

两行都满足 $p\nmid m$，第二层恰少一层。若 $p\mid m$，系数 $m$ 补回这一层。模 $p$ 约化对所有 $m\ge1$ 给出同一结果，第二层把它们分开。

## 分歧位上的负第二层

本节在分歧位计算第二层，说明 $d_v$ 可以是负数。在分歧位，代数提升可以带分母。

**例 3.1。** 设 $p$ 为奇素数，$t_v^2=p$。取 $⟨p⟩=⟨t_v⟩^2$，则 $\tilde{t}_v^{\,2}-⟨t_v⟩^2=p-⟨p⟩=\xi$。分解为 $(\tilde{t}_v-⟨t_v⟩)(\tilde{t}_v+⟨t_v⟩)=\xi$，除以 $\xi$ 后取 $\theta$ 得 $\partial t_v\cdot 2t_v=1$，即 $\partial t_v=1/(2t_v)$。于是 $\nu_v(\partial t_v)=-(\ln p)/2$，$d_v=-(\ln p)/2$。

**例 3.2（黄金比的局部量）。** 取 $x=(1+\sqrt{5})/2$，$E=\mathbb{Q}(\sqrt5)$。

1. $E$ 的判别式为 $5$，只有 $5$ 分歧。其余有限位 $x$ 是单位，由命题 2.5 得 $c_v=d_v=0$。
2. 在 $5$ 处记 $s=\sqrt{5}$，取 $⟨5⟩=⟨s⟩^2$。由例 3.1，$\partial s=1/(2s)$。
3. $2⟨x⟩-1-⟨s⟩$ 取值为零，因而等于 $\xi a$，其中 $a\in A_{\mathrm{inf}}$。由 $2\tilde{x}-1=\tilde{s}$，有 $2\partial x=\partial s-\theta(a)$。后一项是整的，抵消不了前一项的负赋值。
4. 唯一的 $v\mid 5$ 有 $n_v=1$，$c_v=0$，$d_v=-(\ln 5)/2$。

**注 3.3。** 例 3.2 中所有 $c_v$ 都是零：只读普通整除时，黄金比在每个有限位都没有接触。第二层在 $5$ 处给出负值 $-(\ln 5)/2$。第 17 章的不等式保留这一负贡献；把它删去，不等式对黄金比不成立，计算见第 17 章。

## 单频率收益与谱高度

本节把两层局部量放到一个频率区间上测量，定义谱高度 $b_T$。

**定义 4.1（单频率两层收益，single-frequency gain）。** 设 $c\ge0$，$d\le c$。对频率 $u>0$ 与权重 $w\ge 0$，令 $x=uw$，一阶与二阶的局部收益分别为

$$I_1(x)=\min\{x/2,c-x/2\},\qquad I_2(x)=\min\{x,d,2c-x\}.$$

由 $d\le c$，$I_2$ 的最大值为 $d$，在 $x\in[d,2c-d]$ 上取到（当 $d>0$ 时）。

**引理 4.2。** 设 $d>0$，$T>1$。则 $I_2(uw)=d$ 对所有 $u\in[1,T]$ 成立，当且仅当 $d\le w$ 且 $Tw\le2c-d$。

*证明。* $I_2(uw)=d$ 当且仅当 $uw\ge d$ 且 $2c-uw\ge d$。前者对所有 $u\ge1$ 成立当且仅当 $w\ge d$；后者对所有 $u\le T$ 成立当且仅当 $Tw\le 2c-d$。这里只用到 $w\ge0$，没有用到 $d>0$，所以结论对 $d\le0$ 同样成立。∎

**例 4.3。** 取例 2.7 第一行，$c=3\ln 2$，$d=2\ln 2$。收益达到峰值当且仅当 $2\ln 2\le uw\le4\ln 2$。取 $w=2\ln 2$ 时，收益在 $1\le u<2$ 上处处达到峰值；在 $1\le u<3$ 上不存在使收益处处达到峰值的 $w$：取 $u=1$ 得 $w\ge2\ln 2$，令 $u$ 趋于 $3$ 得 $w\le \frac{4}{3}\ln 2$，矛盾。在整个频率区间上用同一个权重时会损失一部分深度。

**定义 4.4（谱高度，spectral height）。** 记 $y_{+}=\max(y,0)$。对 $T>1$ 和 $d\le c$，$c\ge0$，令

$$b_T(c,d)=d-\frac{(\sqrt{T d_{+}}-\sqrt{2c-d})_{+}^2}{T-1}.$$

**注 4.5。** 由引理 4.2，单个权重在整个 $[1,T)$ 上保持峰值，当且仅当 $Td\le 2c-d$；此时平方项为零，$b_T(c,d)=d$。区间更宽时两端必有损失。对 $I_2(uw)$ 关于测度 $du/u^2$ 在 $[1,T)$ 上取平均再对 $w$ 优化，得到 $b_T(c,d)$；推导见 [385-4](#/papers/385-4) 第 3 节。当 $d\le0$ 时 $d_+=0$，平方项为零，$b_T(c,d)=d$，负的第二层原样进入。

**例 4.6。** 取 $p=5$、$m=3$。由命题 2.5，$(c,d)=(3,2)\ln 5$。$T=2$ 时 $Td=2c-d=4\ln 5$，平方项为零，$b_2=d=2\ln 5$。$T=3$ 时平方项为 $(\sqrt{6}-2)^2\ln 5$，除以 $T-1=2$，损失为 $(\sqrt{6}-2)^2\ln 5/2$。可在[实验台](#/lab?preset=spectral-height)改变重数。

```figure
fig-two-layer-calc
```

## 习题

> 自测：在非分歧位，$p=3$，$t_v=3^3u$。$c_v$ 与 $d_v$ 各是多少？与 $p=2$、$t_v=2^3u$ 相比有何不同？

> 解答：$p=3$ 整除 $m=3$，由命题 2.5，$d_v=c_v=3\ln 3$。$p=2$ 不整除 $3$，$c_v=3\ln 2$，$d_v=2\ln 2$，第二层少一层。

> 自测：在例 3.2 中，为什么 $\theta(a)$ 不能抵消 $\partial s$ 的负赋值？

> 解答：$a\in A_{\mathrm{inf}}$，所以 $\theta(a)\in \mathcal{O}_{\mathbb{C}_p}$，赋值非负。$\partial s=1/(2s)$ 的赋值为 $-(\ln 5)/2<0$，两者之差的赋值等于较小者 $-(\ln 5)/2$。

> 自测：计算 $b_3(0,d)$，其中 $d<0$。

> 解答：$d_+=0$，$\sqrt{Td_+}=0$，而 $0-\sqrt{-d}\le0$，正部为零。所以 $b_3(0,d)=d$。

> 自测：取 $c=2\ln 3$，$d=\ln 3$（例 2.7 第二行）。最大的 $T$ 使 $b_T(c,d)=d$ 是多少？

> 解答：需要 $Td\le 2c-d=3\ln 3$，即 $T\le3$。所以 $T=3$ 时 $b_3(c,d)=\ln 3$，$T>3$ 时出现损失。

> 自测：取 $x=144/125\in \mathbb{Q}$。对每个素数求 $(c_v,d_v)$，再求 $\sum_v n_vb_2(c_v,d_v)$。

> 解答：在 $\mathbb{Q}$ 上每个素数只有一个位，$n_v=1$，且都非分歧，可用推论 2.6。$144=2^4\cdot3^2$，$125=5^3$。$p=2$：$t=x=2^4u$，$m=4$，$2\mid4$，$c=d=4\ln 2$。$p=3$：$t=x=3^2u$，$m=2$，$c=2\ln 3$，$d=\ln 3$。$p=5$：$\nu(x)<0$，$t=1/x=5^3u$，$m=3$，$c=3\ln 5$，$d=2\ln 5$。其余素数处 $x$ 是单位，$c=d=0$，$b_2(0,0)=0$。$p=2$ 处 $Td=8\ln 2>2c-d=4\ln 2$，平方项为 $(\sqrt8-2)^2\ln 2=(12-8\sqrt2)\ln 2$，$b_2=(8\sqrt2-8)\ln 2\approx2.297$；$p=3$ 处 $2\ln 3\le3\ln 3$，$b_2=\ln 3$；$p=5$ 处 $4\ln 5\le4\ln 5$，$b_2=2\ln 5$。总和约为 $2.297+1.099+3.219=6.614$。

> 自测：对 $p=3$、$t_v=9u$（$u$ 为单位）逐步写出命题 2.5 的证明中的计算，求 $\partial t_v$ 与 $d_v$；再对 $t_v=27u$ 做同样的计算。

> 解答：取 $⟨t_v⟩=⟨3⟩^2⟨u⟩$，$\tilde{t}_v=9\tilde{u}$。由 $⟨3⟩=3-\xi$，$9-⟨3⟩^2=(3-⟨3⟩)(3+⟨3⟩)=\xi(3+⟨3⟩)$，取 $\theta$ 后 $3+⟨3⟩$ 变为 $6$，所以 $\partial t_v=6u+9\partial u$。$\nu(6u)=\ln 3$，$\nu(9\partial u)\ge2\ln 3$，故 $\nu(\partial t_v)=\ln 3$，$c_v=2\ln 3$，$d_v=\ln 3$。对 $t_v=27u$：$27-⟨3⟩^3=\xi(9+3⟨3⟩+⟨3⟩^2)$，取 $\theta$ 得 $27$，$\partial t_v=27u+27\partial u$，两项的赋值都至少为 $3\ln 3=c_v$，截断后 $d_v=c_v=3\ln 3$。

> 自测：推论 2.6 说奇素数处二重零点的 $d_v$ 为 $\ln p$。若 $p=2$、$m=2$，结论变成什么？命题 2.5 证明中的哪一步不同？

> 解答：由推论 2.6，$d_v=\min(2,1+v_2(2))\ln 2=2\ln 2=c_v$，第二层不再少一层。在命题 2.5 的证明中，$\partial t_v=2\cdot2u+4\partial u=4u+4\partial u$，第一项的赋值为 $\nu(2)+\ln 2=2\ln 2$，不再严格小于第二项的下界 $2\ln 2$，只能得到 $\nu(\partial t_v)\ge c_v$，截断后 $d_v=c_v$。奇素数 $p$ 不整除 $2$，第一项的赋值为 $\ln p<2\ln p$，所以 $d_v=\ln p$。
