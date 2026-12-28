---
title: "正交补、对偶性与完备性"
date: '2026-12-28'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- Hilbert 空间中的正交几何
- SL 特征函数正交性
- 广义 Fourier 级数
stage_type: lecture
status: self-reviewed
prerequisites:
- '[[Sturm比较定理与零点交错]]'
lecture_chapter: 4
---

# 第 4 章 正交补、对偶性与完备性

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 用连续线性泛函判定删项后的闭包, 求出点值的表示向量, 再由边界形式导出带权正交性.
>
> **基本问题.** 删去多项式的常数项, 究竟损失了一个方向, 还是仍能逼近原来的每个函数?

## 4.1 删去常数项以后

^point-loss

在 $I=(-1,1)$ 上, 记 $\mathcal P=\mathbb C[x]$,

$$
\mathcal P_0=\operatorname{span}\{x,x^2,x^3,\ldots\}
=\{p\in\mathcal P:p(0)=0\}.
$$

在代数上, $\mathcal P_0$ 在 $\mathcal P$ 中的余维为 $1$. 取闭包后能否找回常数函数 $1$, 取决于用什么范数衡量误差. 本书内积对第一变量线性.

### 4.1.1 在平方平均意义下逼近

> [!note] 命题 4.1. 多项式的稠密性与删项

^l2-point-loss

对任意有限区间 $(a,b)$, $\mathbb C[x]$ 在 $L^2(a,b)$ 中稠密. 在 $I=(-1,1)$ 上, 删去常数项后仍有 $\overline{\mathcal P_0}^{\,L^2(I)}=L^2(I)$. 具体地,

$$
\begin{gathered}
q_n(x)=1-(1-x^2)^n,\\
q_n\in\mathcal P_0,\\
\|1-q_n\|_2\longrightarrow0.
\end{gathered}
$$

**证明.**

$C[a,b]$ 在 $L^2(a,b)$ 中稠密. 对连续函数的实部与虚部分别用 Weierstrass 逼近定理, 再用 $\|h\|_2\le\sqrt{b-a}\,\|h\|_\infty$, 即得多项式的稠密性.

要使多项式在原点取零而又逼近 $1$, 可把误差集中在原点附近. 事实上, $q_n(0)=0$, 而 $\|1-q_n\|_2^2=\int_{-1}^1(1-x^2)^{2n}\,dx$. 被积函数不超过 $1$, 除原点外处处趋于零, 故由控制收敛定理知 $q_n\to1$ 于 $L^2(I)$. 于是 $\mathcal P_0$ 的闭包包含 $1$, 从而包含全部多项式. $\square$

在多项式上, 点值 $\delta_0(p)=p(0)$ 定义明确. 但 $\delta_0(1-q_n)=1$ 而 $\|1-q_n\|_2\to0$, 所以这个泛函没有到 $L^2(I)$ 的连续延拓.

### 4.1.2 在能量范数下逼近

^anchored-energy

改用一个同时计入左端值和导数的空间. 令

$$
V_E=\left\{u(x)=a+\int_{-1}^x h(t)\,dt:
a\in\mathbb C,\ h\in L^2(I)\right\},
$$

$$
(u,v)_E=u(-1)\overline{v(-1)}
+\int_{-1}^1u'(x)\overline{v'(x)}\,dx .
$$

积分表示给出了 $Uu=(u(-1),u')$ 的逆, 故 $U:V_E\to\mathbb C\oplus L^2(I)$ 是满等距同构. 特别地, $V_E$ 完备. 由 $U(\mathcal P)=\mathbb C\oplus\mathcal P$ 知多项式在 $V_E$ 中仍然稠密.

> [!note] 命题 4.2. 点值约束留下的距离

^energy-point-kernel

在 $V_E$ 中,

$$
\overline{\mathcal P_0}^{\,V_E}=\{u\in V_E:u(0)=0\},\qquad
\operatorname{dist}_E(1,\mathcal P_0)=\frac{1}{\sqrt2}.
$$

**证明.**

从 $u(0)=u(-1)+\int_{-1}^0u'$ 看出, 在直和空间中, 点值的表示向量是 $(1,\mathbf1_{(-1,0)})$. 用 $U^{-1}$ 把它送回 $V_E$, 得

$$
k(x)=\begin{cases}x+2,&-1\le x\le0,\\2,&0<x\le1.\end{cases}
\qquad (u,k)_E=u(0),\qquad \|k\|_E^2=k(0)=2.
$$

所以 $\overline{\mathcal P_0}^{\,V_E}\subset k^\perp$. 反过来, 若 $u(0)=0$, 先选 $p_n\in\mathcal P$ 使 $p_n\to u$ 于 $V_E$. 由表示公式, $p_n(0)\to0$. 于是

$$
p_n-p_n(0)\in\mathcal P_0,\qquad
\|p_n-p_n(0)-u\|_E\le\|p_n-u\|_E+|p_n(0)|\longrightarrow0.
$$

这就证明了闭包等式. 常数函数 $1$ 在 $\operatorname{span}\{k\}$ 上的正交投影是 $k/2$, 故所求距离为 $\|k/2\|_E=1/\sqrt2$. $\square$

最佳近似 $1-k/2$ 在原点有折角, 只在闭包中取到, 不是多项式.

![[fig_projection.svg|850]]
**图 4.1.** 左图中 $q_n(0)=0$, 而 $q_n$ 在 $L^2$ 中逼近 $1$. 右图中 $k$ 表示能量空间的原点取值泛函, 它的斜率在原点从 $1$ 降到 $0$.

^fig-point-loss

### 4.1.3 连续性决定核的闭包

> [!note] 定理 4.1. 稠密子空间上的单个线性条件

^kernel-dichotomy

设 $D$ 是赋范空间 $X$ 的稠密线性子空间, $\ell:D\to\mathbb C$ 是非零线性泛函. 则

$$
\overline{\ker\ell}^{\,X}=
\begin{cases}
\ker\widetilde\ell,&\ell\text{ 关于 }X\text{ 的范数有界},\\
X,&\ell\text{ 关于 }X\text{ 的范数无界},
\end{cases}
$$

其中 $\widetilde\ell$ 是第一种情形下 $\ell$ 到 $X$ 的唯一连续延拓.

**证明.**

若 $\ell$ 有界, 取 $v\in D$ 使 $\ell(v)=1$. 给定 $x\in\ker\widetilde\ell$, 取 $x_n\in D$ 使 $x_n\to x$. 则

$$
x_n-\ell(x_n)v\in\ker\ell,\qquad x_n-\ell(x_n)v\longrightarrow x,
$$

因为 $\ell(x_n)\to0$. 另一方向的包含关系来自 $\widetilde\ell$ 的连续性.

若 $\ell$ 无界, 对每个 $n$ 可取 $w_n\in D$ 使 $|\ell(w_n)|>n\|w_n\|$. 令 $z_n=w_n/\ell(w_n)$, 则 $\ell(z_n)=1$, $\|z_n\|<1/n$. 因而对每个 $x\in D$,

$$
x-\ell(x)z_n\in\ker\ell,\qquad
\|x-(x-\ell(x)z_n)\|\le|\ell(x)|/n.
$$

核的闭包包含 $D$, 即为 $X$. $\square$

有界时用固定向量修正趋于零的残差; 无界时残差固定, 修正向量趋于零. 多个无界泛函却可能有非零的有界组合, 见习题 [[#习题 4.7|4.7]].

### 4.1.4 从点值的表示向量到 Green 函数

回看[[#^energy-point-kernel|表示向量]] $k$. 它在原点两侧满足 $-k''=0$, 并且

$$
k'(-1)=k(-1),\qquad k'(1)=0,\qquad k'(0^+)-k'(0^-)=-1.
$$

在原点两侧分部积分, 得

$$
\begin{gathered}
(u,k)_E=u(-1)\bigl(k(-1)-k'(-1)\bigr)\\
+u(1)k'(1)
+u(0)\bigl(k'(0^-)-k'(0^+)\bigr).
\end{gathered}
$$

两端项消失, 原点的导数跳跃留下 $u(0)$. 这就是左 Robin, 右 Neumann 问题的 Green 核在源点 $0$ 的截面. 后面还会从[[Green函数预解式与紧性#^green-formula|左右齐次解]]构造核, 说明它怎样[[特征值的变分刻画与单调性#^green-evaluation|表示点值]].

## 4.2 带权空间中的投影与对偶

^weighted-projection

设 $r\in C[a,b]$ 且 $r>0$. 在 $L_r^2(a,b)$ 中取 $(f,g)_r=\int_a^b rf\bar g\,dx$. 乘以 $\sqrt r$ 给出到 $L^2(a,b)$ 的酉映射. 若保持函数不变, 则由

$$
(\min r)\|f\|_2^2\le\|f\|_r^2\le(\max r)\|f\|_2^2
$$

可知两种范数给出相同的闭包, 但最佳近似和泛函的表示向量都可能改变.

### 正交投影

^orthogonal-projection

设 $M$ 是 Hilbert 空间 $H$ 的闭子空间. 在 $H=M\oplus M^\perp$ 中, $f$ 的 $M$ 分量 $P_Mf$ 是 $f$ 在 $M$ 中的唯一最佳近似. 对任意线性子空间 $N$, 取 $M=\overline N$, 由 $N^\perp=M^\perp$ 得 $(N^\perp)^\perp=\overline N$.

### Riesz 表示

^riesz-representation

每个 $\ell\in H^*$ 都有唯一的表示向量 $g\in H$, 使 $\ell(f)=(f,g)$ 对所有 $f\in H$ 成立, 且 $\|\ell\|=\|g\|$.

> [!example] 例 4.1. 相同的约束, 不同的法向量

^weighted-normal

给定 $h\in L^2(a,b)$, 泛函 $\ell(f)=\int_a^b f\bar h\,dx$ 在普通 $L^2$ 中的表示向量为 $h$, 在 $L_r^2$ 中则是 $h/r$. 在后者中, 当 $h\ne0$ 时,

$$
P_{\ker\ell}f=f-\frac{\ell(f)}{\int_a^b |h|^2/r\,dx}\,\frac{h}{r}.
$$

约束 $\ell(f)=0$ 未变, 但用于修正误差的法向量随权改变了.

式 [[正则Sturm-Liouville问题#^eq-string-energy|(1.7)]] 在普通 $L^2(a,b)$ 中把弦的斜率误差 $e'$ 投影到常数子空间, 得到端点连线的斜率 $d$. 若要使位移的平方平均误差最小, 减去的还会是同一条直线吗?

> [!example] 例 4.2. 仿射投影和两个消失的矩

在 $L^2(-1,1)$ 中取 $M=\operatorname{span}\{1,x\}$. 两个方向正交, 范数平方分别为 $2$ 和 $2/3$. 因此

$$
\begin{gathered}
P_Mf=\ell_0(f)\,1+\ell_1(f)\,x,\\
\ell_0(f)=\frac12\int_{-1}^1 f(x)\,dx,\\
\ell_1(f)=\frac32\int_{-1}^1xf(x)\,dx.
\end{gathered}
\tag{4.1}
$$

^projection-affine-example

两坐标的表示向量分别为 $1/2$ 和 $3x/2$, 故 $\|\ell_0\|=1/\sqrt2$, $\|\ell_1\|=\sqrt{3/2}$.

例如 $f(x)=x^2$ 时, $\ell_0(f)=1/3$, $\ell_1(f)=0$. 由勾股等式, 对 $a,b\in\mathbb C$ 有

$$
\|x^2-a-bx\|_2^2=\frac8{45}+2\left|a-\frac13\right|^2+\frac23|b|^2,
$$

其中 $8/45=\|x^2\|_2^2-\|1/3\|_2^2=2/5-2/9$.

对 $f=x^2$, 式 [[正则Sturm-Liouville问题#^eq-string-fix|(1.4)]] 减去的是端点连线 $1$, 这里减去的却是 $1/3$. 前者让余项的两个端值为零, 后者让余项 $h=f-P_Mf$ 满足 $\int_{-1}^1h=\int_{-1}^1xh=0$. 从左端积分两次, 这两个矩决定[[边界相容多项式与稳定基#^affine-second-data|引理 18.1]] 中右端的值和导数. 在[[高阶左定空间中的构造与删项#^repeat-primitive|反复积分构造 (§20.2)]]中, 每次二重积分后都要减去仿射投影, 恢复零矩.

## 4.3 哪些正交条件足以确定极限

^annihilator-test

> [!note] 定理 4.2. 完备性判据

^orthogonal-completeness

设 $\mathcal G$ 是 Hilbert 空间 $H$ 中的任意族, $M=\overline{\operatorname{span}\mathcal G}$. 由[[#^orthogonal-projection|正交投影定理]]和[[#^riesz-representation|Riesz 表示定理]],

$$
M=H \quad\Longleftrightarrow\quad \mathcal G^\perp=\{0\}
\quad\Longleftrightarrow\quad
\{\ell\in H^*:\ell|_{\mathcal G}=0\}=\{0\}.
$$

若 $\mathcal G=(e_n)_{n\ge1}$ 是正交规范系, 对 $f\in H$ 记 $c_n=(f,e_n)$. 到前 $N$ 项线性包 $M_N$ 的正交投影 $P_Nf=\sum_{n=1}^Nc_ne_n$ 满足

$$
\begin{gathered}
\|f-P_Nf\|^2=\|f\|^2-\sum_{n=1}^N|c_n|^2,\\
\sum_{n=1}^\infty|c_n|^2\le\|f\|^2.
\end{gathered}
\tag{4.2}
$$

^fourier-distance

因 $P_Nf=P_NP_Mf$ 且 $\bigcup_N M_N$ 在 $M$ 中稠密, 由最佳逼近性得 $P_Nf\to P_Mf$. 故 $M=H$ 当且仅当对每个 $f\in H$ 都有 Parseval 等式 $\sum_n|c_n|^2=\|f\|^2$.

Bessel 不等式保证 $c_n\to0$, 却不保证完备性. 从 $\ell^2$ 的标准基删去 $e_1$, 剩余向量的闭线性包是 $\{x:x_1=0\}$, $e_1$ 到它的距离为 $1$. 这里的坐标 $x\mapsto x_1$ 在 $\ell^2$ 中连续, 而多项式的常数项 $p\mapsto p(0)$ 关于 $L^2(-1,1)$ 范数不连续.

若在稠密子空间 $D\subset H$ 上同时施加几个线性条件, 即使每个条件都不连续, 它们的差也可能连续. 哪些组合在取闭包后仍能限制极限?

> [!note] 引理 4.1. 有限个约束中能连续延拓的组合

^constraint-combinations

设 $H$ 为 Hilbert 空间, $D$ 为其稠密线性子空间, $T:D\to\mathbb C^m$ 线性. 记

$$
\begin{gathered}
\mathcal C_T=\{a\in\mathbb C^m:\\
f\mapsto(Tf,a)_{\mathbb C^m}\text{ 关于 }H\text{ 的范数有界}\}.
\end{gathered}
$$

对 $a\in \mathcal C_T$, 用 $g_a\in H$ 表示上述泛函的连续延拓, 即 $(f,g_a)_H=(Tf,a)_{\mathbb C^m}$ 对 $f\in D$ 成立. 则

$$
\begin{gathered}
(\ker T)^\perp=\{g_a:a\in \mathcal C_T\},\\
\operatorname{codim}_H\overline{\ker T}\\
=\dim \mathcal C_T-\dim(\operatorname{ran}T)^\perp .
\end{gathered}
$$

**证明.**

由定义, 每个 $g_a$ 都垂直于 $\ker T$. 反过来, 若 $g\perp\ker T$, 则 $Tf\mapsto(f,g)_H$ 在 $\operatorname{ran}T$ 上良定义, 因为同像向量的差属于 $\ker T$. 在这个有限维空间中用 Riesz 表示, 得到 $a\in\operatorname{ran}T$ 使 $(Tf,a)_{\mathbb C^m}=(f,g)_H$. 因此 $a\in \mathcal C_T$ 且 $g_a=g$.

由于 $D$ 稠密, 表示向量唯一. 等式两边都对第二变量共轭线性, 所以 $a\mapsto g_a$ 线性. 它的核恰为 $(\operatorname{ran}T)^\perp\subset \mathcal C_T$. 由秩与零度公式即得余维. $\square$

所以 $\overline{\ker T}$ 是这些连续延拓的公共核. 例如, 删去多项式的前若干项会留下几条独立的限制? 先求代数上的条件, 再筛出连续的组合, 两次计数可以不同 (习题 [[#习题 4.8|4.8]]).

### 4.3.1 正交化怎样给出 Legendre 方程

^legendre-common

把 $x^n$ 投影到次数低于 $n$ 的多项式空间, 余项只有一个可能的方向. 例如式 [[#^projection-affine-example|(4.1)]] 给出的 $q=x^2-1/3$ 满足 $-((1-x^2)q')'=6q$. 为什么等号左边的微分运算保留了余项的方向? 先只在有限维的多项式空间上计算, 看[[Liouville标准形#^legendre-liouville|例 2.2]]中的微分表达式怎样作用于这个正交补.

> [!note] 引理 4.2. Legendre 多项式的正交规范化与本征方程

^legendre-polynomial-basis

令 $J=(-1,1)$, $p(x)=1-x^2$, 在多项式上记 $\mathcal Lu=-(pu^\prime)^\prime$. 在 $L^2(J;dx)$ 中依次正交化 $1,x,x^2,\ldots$, 取首项系数为正的实单位向量 $L_n$ ($\deg L_n=n$). 则 $(L_n)_{n\ge0}$ 是正交规范基, 且

$$
\begin{gathered}
\mathcal L L_n=\mu_n L_n,\\
\mu_n=n(n+1),\qquad L_n(1)>0.
\end{gathered}
$$

**证明.**

前 $n+1$ 项张成 $\mathbb C[x]_{\le n}$. 由[[#^l2-point-loss|命题 4.1]], 多项式在 $L^2(J)$ 中稠密, 故这组向量完备. 由 $\mathcal L u=-pu''+2xu'$ 知 $\mathcal L$ 不提高次数. 又因 $p(\pm1)=0$, 对任意多项式 $u,v$ 有

$$
(\mathcal L u,v)_{L^2}=\int_J p\,u'\overline{v'}=(u,\mathcal L v)_{L^2}.
$$

于是对 $\deg v<n$ 有 $(\mathcal L L_n,v)_{L^2}=(L_n,\mathcal Lv)_{L^2}=0$. 在次数不超过 $n$ 的多项式中, 这个正交补恰好是一维, 故 $\mathcal L L_n$ 是 $L_n$ 的倍数. 比较首项系数, 倍数为 $n(n-1)+2n=\mu_n$, 常数项对应 $\mu_0=0$. 若 $n\ge1$ 且 $L_n$ 在某个 $a\ge1$ 处为零, 写 $L_n=(x-a)r$, 则 $(L_n,r)_{L^2}=\int_J(x-a)|r|^2<0$, 与正交性矛盾. 由首项系数为正即得 $L_n(1)>0$. $\square$

端点归一化的多项式记为 $P_n=L_n/L_n(1)$. [[正交多项式与Krein-Sobolev系#^invariant-flag|命题 13.1]] 将用同一维数论证判别一般的正交化何时产生本征向量.

这里的对称性来自 $p(\pm1)=0$. 对一般的正则问题, $p$ 在端点为正, 要靠边界条件使分部积分的端项相消.

## 4.4 分离边界条件与带权正交性

设 $p\in C^1[a,b]$, $p>0$, $q,r\in C[a,b]$ 为实函数且 $r>0$, 配以两端各一个实分离边界条件. 对经典解记 $Lu=-(pu')'+qu$.

> [!note] 定理 4.3. 特征值实性, 单重性与正交性

^sl-simple-separated

每个特征值为实数, 特征空间是一维的. 不同特征值的特征函数在 $L^2_r$ 中正交.

**证明.**

Lagrange 恒等式给出

$$
\int_a^b\bigl((Lu)\bar v-u\overline{Lv}\bigr)\,dx
=\bigl[p(u\overline{v'}-u'\bar v)\bigr]_a^b.
$$

在每个端点, 由于边界条件的系数为实数, $(u,pu')$ 与 $(\bar v,p\overline{v'})$ 满足同一个非平凡的齐次线性方程. 两个向量的行列式为零, 所以边界项逐端消失.

若 $Lu=\lambda ru$, $Lv=\mu rv$, 左边就等于 $(\lambda-\bar\mu)(u,v)_r$. 先取 $v=u\ne0$, 得 $\lambda=\bar\lambda$. 再取 $\lambda\ne\mu$, 便有 $(u,v)_r=0$.

固定 $\lambda$ 后, 左端条件把初值 $(u(a),p(a)u'(a))$ 限制在一维空间内. 由初值唯一性, 同时满足两端条件的解空间至多一维; 当 $\lambda$ 是特征值时, 它恰为一维. $\square$

> [!example] 例 4.3. 正弦系数能告诉我们什么

^sine-coefficients

在 $[0,\pi]$ 上, $e_n(x)=\sqrt{2/\pi}\sin(nx)$ 是 $-u''=\lambda u$ 配两端 Dirichlet 条件的正交规范特征函数. 对 $f=1$, 有 $c_n=\sqrt{2/\pi}\,(1-(-1)^n)/n$.

部分和是最佳平方平均逼近, 极限是 $f$ 到正弦系闭线性包的投影. [[完备性与Fourier收敛#^sine-cosine-bases|正弦系的完备性]]将说明这个投影就是 $f$, 因而 Parseval 等号成立.

> [!note] 注 4.1. 热方程的模态解释

若 $0\le\lambda_1<\lambda_2<\cdots$, 热方程把模态系数 $c_n$ 变成 $c_ne^{-\lambda_nt}$. 首个非零系数对应的模态衰减最慢, 零模态不衰减. 要从系数恢复任意 $L^2_r$ 初值, 仍须证明完备性.

## 4.5 习题

习题 [[#习题 4.7|4.7]] 和 [[#习题 4.8|4.8]] 连做, 比较约束的条数与闭包的余维.

##### 习题 4.1

[[#习题 4.1 的解答|查看解答]]

**[基础]** 设 $(e_j)_{j\ge1}$ 为 $\ell^2$ 的标准基, $M_N=\operatorname{span}\{e_j-e_{j+1}:1\le j\le N\}$. 求 $e_1$ 到 $M_N$ 的距离. 各 $M_N$ 中的向量坐标和都为零, 为什么它们的并却稠密?

##### 习题 4.2

[[#习题 4.2 的解答|查看解答]]

**[主线]** 在 $L^2_r(a,b)$ 中求 $f$ 到常数子空间的投影, 并写出最佳逼近误差. 设两根弦的两端均自由, 振型分别满足

$$
\begin{gathered}
-y''=\lambda r_j y,\\
y'(a)=y'(b)=0,\\
j=1,2,
\end{gathered}
$$

其中 $r_1,r_2\in C[a,b]$ 均为正. 证明: 两根弦对所有位形 $f\in L^2(a,b)$ 给出相同的零模态分量, 当且仅当两种线密度成比例. 只比较多项式位形是否就够了?

##### 习题 4.3

[[#习题 4.3 的解答|查看解答]]

**[基础]** 设 $(e_n)_{n\ge1}$ 是 $H$ 的正交规范基, $P_N$ 是前 $N$ 项的正交投影. 证明 $\|f-P_Nf\|\to0$ 在每个紧集上一致成立. 取 $f=e_{N+1}$ 说明为何不能换成闭单位球.

##### 习题 4.4

[[#习题 4.4 的解答|查看解答]]

**[主线]** 对 $\ell(f)=\int_a^bf(x)\,dx$, 在 $L^2_r$ 中求 Riesz 表示向量和泛函范数.

##### 习题 4.5

[[#习题 4.5 的解答|查看解答]]

**[主线]** 求 $f(x)=x(\pi-x)$ 的正弦系数 $b_n=\frac2\pi\int_0^\pi f(x)\sin(nx)\,dx$. 仅用本章的结论和这些系数, 能说明哪些收敛性质?

##### 习题 4.6

[[#习题 4.6 的解答|查看解答]]

**[基础]** 在[[#^energy-point-kernel|能量空间]] $V_E$ 中, 对 $-1<t<1$, 求 $u\mapsto u(t)$ 的表示向量及泛函范数. 检验所求函数在 $t$ 处的导数跳跃.

##### 习题 4.7

[[#习题 4.7 的解答|查看解答]]

**[主线]** 在 $L^2(-1,1)$ 的多项式子空间上定义

$$
\ell_1(p)=p(0),\qquad \ell_2(p)=p(0)+\int_{-1}^1p(x)\,dx.
$$

证明两个泛函分别无界, 并求 $\ker\ell_1\cap\ker\ell_2$ 在 $L^2$ 中的闭包.

##### 习题 4.8

[[#习题 4.8 的解答|查看解答]]

**[拓展]** 沿用习题 [[#习题 4.7|4.7]], 取 $Tp=(\ell_1(p),\ell_2(p),\int_{-1}^1p)$. 求使 $(Tp,a)_{\mathbb C^3}$ 关于 $L^2$ 范数有界的所有 $a$, 再找出使它恒为零的 $a$. 为什么有界组合的系数空间是二维的, 而 $\overline{\ker T}$ 的余维是 $1$?

## 本章小结

取闭包时, 保留的是约束的全部连续组合. 多项式在原点的取值关于 $L^2$ 范数无界, 在能量空间中却由 Green 核的截面表示. 分离边界条件给出带权正交性, [[完备性与Fourier收敛#^sl-spectral|定理 7.2]] 将由预解算子的单射性推出完备性.

## 标准参考与延伸阅读

[[Zettl参考映射#^src-teschl-quantum|Teschl]] [3], §1.2–§1.3: 正交基, 投影与 Riesz 表示.

## 习题解答

#### 习题 4.1 的解答

[[#习题 4.1|返回题目]]

**[基础]** 在前 $N+1$ 个坐标中, 与所有差向量正交就是各坐标相等. 因此 $e_1$ 的投影余项为 $(e_1+\cdots+e_{N+1})/(N+1)$, 距离为 $1/\sqrt{N+1}$. 若 $x\perp\bigcup_N M_N$, 全部坐标都相等, 平方可和又迫使它们全为零. 由定理 [[#^orthogonal-completeness|4.2]], 这个递增的并稠密. 坐标和在有限支撑向量上有定义, 却不连续: 上述余项的坐标和始终为 $1$.

#### 习题 4.2 的解答

[[#习题 4.2|返回题目]]

**[主线]** 写 $Pf=c_r(f)\,1$. 由 $(f-Pf,1)_r=0$ 和勾股等式, 得

$$
\begin{gathered}
c_r(f)=\frac{\int_a^b rf\,dx}{\int_a^b r\,dx},\\
\|f-Pf\|_r=\left(\|f\|_r^2-\frac{|\int_a^b rf\,dx|^2}{\int_a^br\,dx}\right)^{1/2}.
\end{gathered}
$$

最佳常数一般是复数; 公式中的绝对值平方不能换成普通平方.

取 $\lambda=0$, 方程给出 $y''=0$, 自由端条件再给出 $y'=0$. 故零模态分量正是到常数子空间的投影, 对两根弦分别为 $c_{r_j}(f)\,1$. 线密度成比例时, 比值中的比例因子相消, 两个投影相同.

反之, 只须假设两个投影对所有多项式都相同. 记 $m_j=\int_a^b r_j\,dx$, $g=r_1/m_1-r_2/m_2$. 由于 $g$ 为实函数, 对每个多项式 $p$ 都有

$$
(p,g)_{L^2}=\int_a^b pg\,dx=c_{r_1}(p)-c_{r_2}(p)=0.
$$

由[[#^l2-point-loss|命题 4.1]], $g=0$ 几乎处处, 再由连续性得 $r_2=(m_2/m_1)r_1$ 在 $[a,b]$ 上处处成立.

#### 习题 4.3 的解答

[[#习题 4.3|返回题目]]

**[基础]** 给定 $\varepsilon>0$, 用有限个半径为 $\varepsilon/2$ 的开球覆盖紧集. 由定理 [[#^orthogonal-completeness|4.2]], 可取同一 $N_0$ 使 $N\ge N_0$ 时各球心 $g$ 都有 $\|(I-P_N)g\|<\varepsilon/2$. 对球内的 $f$, 再用 $\|(I-P_N)(f-g)\|\le\|f-g\|$ 即得一致估计. 但 $\|(I-P_N)e_{N+1}\|=1$, 所以单位球上的最坏误差恒为 $1$.

#### 习题 4.4 的解答

[[#习题 4.4|返回题目]]

**[主线]** 因 $r$ 连续且有正下界, $1/r\in L^2_r$. 由 $\ell(f)=\int_a^b f\,dx=(f,1/r)_r$ 和 Cauchy–Schwarz 不等式知 $\ell$ 有界. 所以表示向量为 $g=1/r$, 泛函范数为 $\|\ell\|=\|1/r\|_r=(\int_a^b r^{-1}\,dx)^{1/2}$.

#### 习题 4.5 的解答

[[#习题 4.5|返回题目]]

**[主线]** $f=x(\pi-x)$ 与 $\sin(nx)$ 在两端都为零. 两次分部积分并用 $f''=-2$, 得

$$
\int_0^\pi f\sin(nx)\,dx
=-\frac1{n^2}\int_0^\pi f''\sin(nx)\,dx
=\frac{2(1-(-1)^n)}{n^3}.
$$

所以 $b_n=4(1-(-1)^n)/(\pi n^3)$, 奇数项为 $8/(\pi n^3)$, 偶数项为零. 归一化后 $c_n=\sqrt{\pi/2}\,b_n$, 故 $b_n\sin(nx)=c_ne_n(x)$. 由[[#^orthogonal-completeness|最佳逼近与完备性判据]], 部分和在 $L^2$ 中收敛到 $f$ 在正弦系闭线性包中的投影. 又因 $\sum_n|b_n|<\infty$, 级数绝对且一致收敛到该投影的连续代表. 投影是否就是 $f$, 上述估计尚未回答. [[完备性与Fourier收敛#^sine-cosine-bases|正弦系的完备性]]将给出肯定的答案.

#### 习题 4.6 的解答

[[#习题 4.6|返回题目]]

**[基础]** 在 $U$ 给出的直和坐标下, 取值 $u(t)=u(-1)+\int_{-1}^tu'$ 由 $(1,\mathbf1_{(-1,t)})$ 表示. 因此

$$
\begin{gathered}
k_t(x)=1+\int_{-1}^x\mathbf1_{(-1,t)}(y)\,dy\\
=2+\min\{x,t\},\\
\|\delta_t\|=\sqrt{k_t(t)}=\sqrt{2+t}.
\end{gathered}
$$

左导数为 $1$, 右导数为 $0$, 所以从左到右的跳量为 $-1$.

#### 习题 4.7 的解答

[[#习题 4.7|返回题目]]

**[主线]** 令 $w_n=1-q_n=(1-x^2)^n$. 由[[#^l2-point-loss|命题 4.1]], $w_n\to0$ 于 $L^2$, 但 $\ell_1(w_n)=1$, $\ell_2(w_n)\to1$. 两个条件同时成立等价于原点取值与积分均为零, 故闭包包含在 $1^\perp$ 中. 反之, 若 $\int f=0$, 可取 $p_n\in\mathcal P_0$ 在 $L^2$ 中逼近 $f$. 令

$$
r_n(x)=p_n(x)-\frac32\left(\int_{-1}^1p_n(t)\,dt\right)x^2 .
$$

因 $\int_{-1}^1x^2\,dx=2/3$, 有 $r_n(0)=\int r_n=0$. 修正项趋于零, 故闭包正是 $1^\perp$.

#### 习题 4.8 的解答

[[#习题 4.8|返回题目]]

**[拓展]** 设 $a=(a_1,a_2,a_3)$. 按内积对第一变量线性的约定,

$$
(Tp,a)_{\mathbb C^3}
=\overline{a_1+a_2}\,p(0)+\overline{a_2+a_3}\int_{-1}^1 p .
$$

积分有界而点值无界, 因此 $a_1+a_2=0$ 是组合有界的充要条件. 在这个二维平面内, 组合恒为零还要求 $a_2+a_3=0$ (取 $p=1$), 即 $a\in\operatorname{span}\{(-1,1,-1)\}$. 这条直线对应第二个条件等于第一、第三个条件之和. 扣去这一维, 由引理 [[#^constraint-combinations|4.1]] 得余维为 $1$. 所有表示向量都是常数, 故闭包仍为 $1^\perp$.

## 相关链接

**删项与约束.** [[约束与删项后的完备性#^finite-dual|原点处的连续迹]] · [[高阶左定空间中的构造与删项#^tail-functional|高阶删项后留下的泛函]]

**投影与完备性.** [[正则Sturm-Liouville问题#1.3.2 例子|两端固定的弦]] · [[从L2展开到能量空间#^energy-domain-id|正弦级数的能量域]] · [[边界条件与Krein模型#^krein-first-scale|由正交补识别型域]] · [[第二第三左定空间中的完备性#^sparse-zero-vector|所有矩为零时的结论]]

**表示向量与最佳逼近.** [[特征值的变分刻画与单调性#^green-evaluation|点值与核的对角线]] · [[特征值渐近与Weyl公式#9.7.1 有限个光滑段|分段问题中的表示向量]] · [[约束与删项后的完备性#^green-traces|两个迹的表示元]] · [[现代左定理论的阅读入口#^gram-best|非正交坐标下的投影]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[Sturm比较定理与零点交错|上一章]]
- [[自伴边界条件与Hilbert空间框架|下一章]]

## 跨主题参照

- [[数学物理方程/讲义/波动方程的分离变量法#1. 空间本征振型的筛选与双初值模态叠加（课件第 2—16 页）|波动方程的分离变量法]]。看同一组空间正交坐标如何分别表示波方程的位移初值和速度初值。
