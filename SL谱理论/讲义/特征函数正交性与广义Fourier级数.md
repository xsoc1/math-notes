---
title: "正交补、对偶性与完备性"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- Hilbert 空间中的正交几何
- SL 特征函数正交性
- 广义 Fourier 级数
stage_type: lecture
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\04_fourier.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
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

> [!note] 命题 4.1. 删去常数项仍然稠密

^l2-point-loss

在 $L^2(I)$ 中, $\overline{\mathcal P_0}=L^2(I)$.

**证明.**

要使近似多项式在原点取零, 只需从 $1$ 减去一个在原点取值为 $1$ 而在远处很小的多项式. 取

$$
q_n(x)=1-(1-x^2)^n,\qquad
\|1-q_n\|_2^2=\int_{-1}^1(1-x^2)^{2n}\,dx .
$$

右端被积函数不超过 $1$, 除原点外处处趋于零. 由控制收敛定理, $q_n\to1$ 于 $L^2$. 由于 $q_n\in\mathcal P_0$, 闭包包含 $1$, 从而包含 $\mathcal P$. 多项式在 $L^2(I)$ 中稠密, 故结论成立. $\square$

在多项式上, 点值 $\delta_0(p)=p(0)$ 定义明确. 但 $\delta_0(1-q_n)=1$ 而 $\|1-q_n\|_2\to0$, 所以这个泛函没有到 $L^2(I)$ 的连续延拓.

### 4.1.2 在能量范数下逼近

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

最佳近似在闭包中取到, 为 $1-k/2$. 它在原点有折角, 因而没有一个不带常数项的多项式能达到这一距离.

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

第一种情形用同一个向量修正趋于零的残差. 第二种情形的残差可以固定, 趋于零的是修正向量的范数. 当有几个条件时, 两个无界泛函的差也可能有界, 因此还要检查它们的线性组合, 见习题 [[#习题 4.7|4.7]].

### 4.1.4 从点值的表示向量到 Green 函数

回看[[#^energy-point-kernel|表示向量]] $k$. 它在原点两侧满足 $-k''=0$, 并且

$$
k'(-1)=k(-1),\qquad k'(1)=0,\qquad k'(0^+)-k'(0^-)=-1.
$$

在原点两侧分部积分, 得

$$
(u,k)_E=u(-1)\bigl(k(-1)-k'(-1)\bigr)+u(1)k'(1)
+u(0)\bigl(k'(0^-)-k'(0^+)\bigr).
$$

两端项正好消失, 只有原点的导数跳跃留下 $u(0)$. 这就是左端 Robin、右端 Neumann 问题在源点 $0$ 的 Green 函数截面. [[Green函数预解式与紧性#^green-inverse|第 6 章]]从齐次方程构造这个核, [[特征值的变分刻画与单调性#^green-evaluation|第 8 章]]将给出一般正则问题中的表示公式.

## 4.2 带权空间中的投影与对偶

^weighted-projection

设 $r\in C[a,b]$, $r>0$. 在 $L_r^2(a,b)$ 中取 $(f,g)_r=\int_a^b rf\bar g\,dx$. 乘以 $\sqrt r$ 给出到 $L^2(a,b)$ 的酉映射. 另一个自然映射是恒等映射, 它由

$$
(\min r)\|f\|_2^2\le\|f\|_r^2\le(\max r)\|f\|_2^2
$$

给出拓扑同构. 两种范数有相同的闭集, 但同一线性泛函的表示向量一般不同.

> [!note] 定理 4.2. 正交投影定理 (回顾)

^orthogonal-projection

若 $M$ 是 Hilbert 空间 $H$ 的闭子空间, 则 $H=M\oplus M^\perp$. 对每个 $f\in H$, 唯一最佳近似 $P_Mf\in M$ 由 $f-P_Mf\in M^\perp$ 确定.

> [!note] 定理 4.3. Riesz 表示定理 (回顾)

^riesz-representation

对每个 $\ell\in H^*$, 有唯一的 $g\in H$ 使 $\ell(f)=(f,g)$ 对所有 $f$ 成立, 且 $\|\ell\|=\|g\|$.

> [!example] 例 4.1. 相同的约束, 不同的法向量

^weighted-normal

给定 $h\in L^2(a,b)$, 泛函 $\ell(f)=\int_a^b f\bar h\,dx$ 在普通 $L^2$ 中的表示向量为 $h$, 在 $L_r^2$ 中则是 $h/r$. 在后者中, 当 $h\ne0$ 时,

$$
P_{\ker\ell}f=f-\frac{\ell(f)}{\int_a^b |h|^2/r\,dx}\,\frac{h}{r}.
$$

约束 $\ell(f)=0$ 未变, 但用于修正误差的法向量随权改变了.

> [!example] 例 4.2. 仿射投影和两个消失的矩

在 $L^2(-1,1)$ 中取 $M=\operatorname{span}\{1,x\}$. 两个方向正交, 范数平方分别为 $2$ 和 $2/3$. 因此

$$
P_Mf=\ell_0(f)\,1+\ell_1(f)\,x,\qquad
\ell_0(f)=\frac12\int_{-1}^1 f(x)\,dx,\quad
\ell_1(f)=\frac32\int_{-1}^1xf(x)\,dx.
\tag{4.1}
$$

^projection-affine-example

两坐标的表示向量分别为 $1/2$ 和 $3x/2$, 故 $\|\ell_0\|=1/\sqrt2$, $\|\ell_1\|=\sqrt{3/2}$.

取 $f(x)=x^2$. 由 $\int_{-1}^1x^2\,dx=2/3$ 和 $\int_{-1}^1x^3\,dx=0$ 得 $P_Mf=1/3$. 最佳误差的平方为 $\|x^2-1/3\|_2^2=2/5-4/9+2/9=8/45$. 对任意复数 $a,b$, 正交分解进一步给出

$$
\|x^2-a-bx\|_2^2
=\frac8{45}+2\left|a-\frac13\right|^2+\frac23|b|^2.
$$

因此最优系数唯一, 但最小误差仍为正.

一般地, 余项 $h=f-P_Mf$ 的两个矩都为零: $\int_{-1}^1 h=\int_{-1}^1xh=0$. [[边界相容多项式与稳定基#^affine-second-data|第 18 章]]从左端对 $h$ 积分两次, 用这两个矩确定右端的函数值和导数值; [[高阶左定空间中的构造与删项#^repeat-primitive|第 20 章]]则在每次二重积分后减去仿射投影, 恢复零矩.

## 4.3 哪些正交条件足以确定极限

^annihilator-test

给定 Hilbert 空间 $H$ 中的函数族 $\mathcal F$, 令 $M=\overline{\operatorname{span}\mathcal F}$. 由正交分解和 Riesz 表示,

$$
M=H \quad\Longleftrightarrow\quad \mathcal F^\perp=\{0\}
\quad\Longleftrightarrow\quad
\{\ell\in H^*:\ell|_{\mathcal F}=0\}=\{0\}.
$$

$\mathcal F$ 无须正交. [[第二第三左定空间中的完备性#^sparse-density-two|第 14 章]]用正交补导出矩递推, [[高阶左定空间中的构造与删项#^tail-functional|第 20 章]]用对偶求出删项后的全部限制.

> [!note] 定理 4.4. Bessel 不等式, 最佳逼近与完备性判据

^orthogonal-completeness

设 $(e_n)$ 为正交规范系. 对 $f\in H$, 记 $c_n=(f,e_n)$, $P_Nf=\sum_{n=1}^Nc_ne_n$. 则

$$
\|f-P_Nf\|^2=\|f\|^2-\sum_{n=1}^N|c_n|^2,
\qquad \sum_{n=1}^\infty|c_n|^2\le\|f\|^2.
\tag{4.2}
$$

^fourier-distance

$P_Nf$ 是 $f$ 在前 $N$ 项的线性包中的唯一最佳近似. 下列条件等价:

(i) $(e_n)$ 完备, 即其线性包稠密, 此时称它为正交规范基; (ii) $\{e_n:n\ge1\}^\perp=\{0\}$;

(iii) 对每个 $f$, $P_Nf\to f$; (iv) 对每个 $f$, $\|f\|^2=\sum_n|c_n|^2$ (Parseval 等式).

**证明.**

设 $M=\overline{\operatorname{span}\{e_n:n\ge1\}}$. 由有限正交投影的勾股等式得 [[#^fourier-distance|(4.2)]] 和最佳性. 特别地, $P_Nf=P_N(P_Mf)$. 对任意 $\varepsilon>0$, 可取有限和 $v$ 使 $\|P_Mf-v\|<\varepsilon$. 只要 $N$ 包含该和的全部指标, 就有

$$
\|P_N f-P_Mf\|\le\|v-P_Mf\|<\varepsilon.
$$

因此部分和总收敛到 $P_M f$. 这个极限对每个 $f$ 都是 $f$ 当且仅当 $M=H$, 也即 $M^\perp=\{0\}$. 再由 [[#^fourier-distance|(4.2)]] 得 Parseval 等式的等价条件. $\square$

> [!note] 注 4.1. 系数趋零不等于完备

Bessel 不等式总给出 $c_n\to0$, 即使正交规范系并不完备. 这里用的是平方可和性. 经典 Fourier 级数的 Riemann–Lebesgue 引理则适用于 $L^1$ 函数.

> [!example] 例 4.3. 删掉一个方向

在 $\ell^2$ 中, 标准单位向量 $e_1,e_2,\ldots$ 构成正交规范基, 因为截断误差的平方是收敛级数 $\sum_n|x_n|^2$ 的尾和. 删去 $e_1$ 后仍是正交规范系, 但闭线性包变为 $\{x:x_1=0\}$, 向量 $e_1$ 的全部剩余系数都是零.

## 4.4 分离边界条件与带权正交性

设 $p\in C^1[a,b]$, $p>0$, $q,r\in C[a,b]$ 为实函数且 $r>0$, 配以两端各一个实分离边界条件. 对经典解记 $Lu=-(pu')'+qu$.

> [!note] 定理 4.5. 特征值实性, 单重性与正交性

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

> [!example] 例 4.4. 正弦系数能告诉我们什么

^sine-coefficients

在 $[0,\pi]$ 上, $e_n(x)=\sqrt{2/\pi}\sin(nx)$ 是 $-u''=\lambda u$ 配两端 Dirichlet 条件的正交规范特征函数. 对 $f=1$, 有

$$
c_n=\sqrt{2/\pi}\,\frac{1-(-1)^n}{n}.
$$

部分和是最佳平方平均逼近, 极限是 $f$ 到正弦系闭线性包的投影. [[完备性与Fourier收敛#^sine-cosine-bases|第 7 章的正弦系完备性]]将说明这个投影就是 $f$, 因而 Parseval 等号成立.

> [!note] 注 4.2. 热方程的模态解释

设 $0\le\lambda_1\le\lambda_2\le\cdots$. 在热方程中, 若初值的第 $n$ 个系数为 $c_n$, 则时刻 $t$ 这一系数为 $c_ne^{-\lambda_nt}$. 若 $j$ 是使 $c_j\ne0$ 的最小指标, 则衰减最慢的因子为 $e^{-\lambda_jt}$; 若 $\lambda_j=0$, 这一模态不衰减. 提出 $e^{-\lambda_1t}$ 后, 其余模态的相对衰减率才是 $\lambda_n-\lambda_1$. 要让这组系数描述任意平方可积初值, 还需证明特征函数系完备.

## 4.5 习题

##### 习题 4.1

[[#习题 4.1 的解答|查看解答]]

**[主线]** 设 $M$ 是 Hilbert 空间 $H$ 的线性子空间. 证明 $M^\perp$ 是闭子空间, 并证明 $(M^\perp)^\perp=\overline M$.

##### 习题 4.2

[[#习题 4.2 的解答|查看解答]]

**[基础]** 在 $L^2_r(a,b)$ 中求 $f$ 到常数子空间的投影, 并写出最佳逼近误差.

##### 习题 4.3

[[#习题 4.3 的解答|查看解答]]

**[主线]** 证明任意正交规范列 $e_n$ 满足 $(f,e_n)\to0$, 但 $e_n$ 自身没有范数收敛子列.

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

**[拓展]** 设 $D$ 是 Hilbert 空间 $H$ 的稠密线性子空间, $T:D\to\mathbb C^m$ 是线性映射, 可不连续. 证明

$$
(\ker T)^\perp=\{g\in H:\exists a\in\mathbb C^m,\ (f,g)_H=(Tf,a)_{\mathbb C^m}\ \text{对所有 }f\in D\}.
$$

当 $T$ 满射时, 如何由右端可取的 $a$ 求 $\overline{\ker T}$ 的余维?

## 本章小结

在稠密子空间上施加一个非零线性条件, 其核的闭包由泛函的连续性决定. 原点取值在 $L^2$ 范数下无界, 在能量范数下则由一个 Green 函数截面表示. 对分离型 SL 问题, 边界形式给出带权正交性, 还须证明本征函数系的正交补为零. [[完备性与Fourier收敛#^sl-spectral|第 7 章]]会把这个正交补识别为预解算子的核.

## 标准参考与延伸阅读

延伸阅读: G. Teschl, *Mathematical Methods in Quantum Mechanics*, 作者在线的 2009 版, §1.2–§1.3 (正交基, 投影与 Riesz 表示).

## 习题解答

#### 习题 4.1 的解答

[[#习题 4.1|返回题目]]

**[主线]** 由内积的线性, $M^\perp$ 是子空间. 若 $x_n\in M^\perp$ 且 $x_n\to x$, 则对每个 $m\in M$ 有 $(x,m)=\lim_n(x_n,m)=0$, 故它闭. 对第二变量取极限又得 $M^\perp=(\overline M)^\perp$. 由[[#^orthogonal-projection|投影定理]], 每个 $x$ 可写成 $m+z$, 其中 $m\in\overline M$, $z\in M^\perp$. 若 $x\in(M^\perp)^\perp$, 则 $0=(x,z)=\|z\|^2$, 故 $x=m\in\overline M$. 反过来, $\overline M$ 中每个向量都与 $M^\perp$ 正交.

#### 习题 4.2 的解答

[[#习题 4.2|返回题目]]

**[基础]** 写 $Pf=c\cdot 1$. 由 $(f-c\cdot 1,1)_r=0$ 确定常数 $c$, 再用勾股恒等式求误差, 得

$$
c=\frac{(f,1)_r}{(1,1)_r}
=\frac{\int_a^b rf\,dx}{\int_a^b r\,dx},\qquad
\|f-Pf\|_r=\left(\|f\|_r^2-\frac{|\int_a^b rf\,dx|^2}{\int_a^br\,dx}\right)^{1/2}.
$$

最佳常数一般是复数; 公式中的绝对值平方不能换成普通平方.

#### 习题 4.3 的解答

[[#习题 4.3|返回题目]]

**[主线]** Bessel 给出 $\sum|(f,e_n)|^2\le\|f\|^2$, 故通项趋零. 但 $n\ne m$ 时 $\|e_n-e_m\|^2=2$, 任意子列都不是 Cauchy 列, 因而无范数收敛子列.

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

所以 $b_n=4(1-(-1)^n)/(\pi n^3)$, 奇数项为 $8/(\pi n^3)$, 偶数项为零. 归一化后 $c_n=\sqrt{\pi/2}\,b_n$, 故 $b_n\sin(nx)=c_ne_n(x)$. 由[[#^orthogonal-completeness|最佳逼近与完备性判据]], 部分和在 $L^2$ 中收敛到 $f$ 在正弦系闭线性包中的投影. 又因 $\sum_n|b_n|<\infty$, 级数绝对且一致收敛到该投影的连续代表. 投影是否就是 $f$, 上述估计尚未回答. [[完备性与Fourier收敛#^sine-cosine-bases|第 7 章的正弦系完备性]]将给出肯定的答案.

#### 习题 4.6 的解答

[[#习题 4.6|返回题目]]

**[基础]** 在 $U$ 给出的直和坐标下, 取值 $u(t)=u(-1)+\int_{-1}^tu'$ 由 $(1,\mathbf1_{(-1,t)})$ 表示. 因此

$$
k_t(x)=1+\int_{-1}^x\mathbf1_{(-1,t)}(y)\,dy=2+\min\{x,t\},\qquad
\|\delta_t\|=\sqrt{k_t(t)}=\sqrt{2+t}.
$$

左导数为 $1$, 右导数为 $0$, 所以从左到右的跳量为 $-1$.

#### 习题 4.7 的解答

[[#习题 4.7|返回题目]]

**[主线]** 令 $w_n=(1-x^2)^n$. 由[[#^l2-point-loss|章首计算]], $w_n\to0$ 于 $L^2$, 但 $\ell_1(w_n)=1$, $\ell_2(w_n)\to1$. 两个条件同时成立等价于原点取值与积分均为零, 故闭包包含在 $1^\perp$ 中. 反之, 若 $\int f=0$, 可取 $p_n\in\mathcal P_0$ 在 $L^2$ 中逼近 $f$. 令

$$
r_n(x)=p_n(x)-\frac32\left(\int_{-1}^1p_n(t)\,dt\right)x^2 .
$$

因 $\int_{-1}^1x^2\,dx=2/3$, 有 $r_n(0)=\int r_n=0$. 修正项趋于零, 故闭包正是 $1^\perp$.

#### 习题 4.8 的解答

[[#习题 4.8|返回题目]]

**[拓展]** 若 $g\perp\ker T$, 则 $Tf\mapsto(f,g)_H$ 在 $\operatorname{ran}T$ 上良定义, 因为同像向量的差属于 $\ker T$. 在这个有限维空间上用 Riesz 表示即得 $a$. 反向包含只需代入 $Tf=0$. 当 $T$ 满射时, 每个 $g$ 唯一确定 $a$; 由 $D$ 稠密, 反过来每个可取的 $a$ 也唯一确定 $g$. 对应 $a\mapsto g$ 线性, 所以余维等于使 $f\mapsto(Tf,a)$ 关于 $H$ 范数有界的所有 $a$ 组成的空间的维数.

## 相关链接

**删项与约束.** [[约束与删项后的完备性#^finite-dual|多个约束的连续部分]] · [[高阶左定空间中的构造与删项#^tail-functional|高阶删项后留下的泛函]]

**投影与完备性.** [[正则Sturm-Liouville问题#1.3.2 例子|两端固定的弦]] · [[从L2展开到能量空间#^energy-domain-id|正弦级数的能量域]] · [[边界条件与Krein模型#^krein-first-scale|由正交补识别型域]] · [[第二第三左定空间中的完备性#^sparse-zero-vector|所有矩为零时的结论]]

**表示向量与最佳逼近.** [[特征值的变分刻画与单调性#^green-evaluation|点值与核的对角线]] · [[特征值渐近与Weyl公式#9.7.1 有限个光滑段|分段问题中的表示向量]] · [[约束与删项后的完备性#^green-traces|两个迹的表示元]] · [[现代左定理论的阅读入口#^gram-best|非正交坐标下的投影]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[Sturm比较定理与零点交错|上一章]]
- [[自伴边界条件与Hilbert空间框架|下一章]]

## 跨主题参照

- [[数学物理方程/讲义/波动方程的分离变量法#1. 空间本征振型的筛选与双初值模态叠加（课件第 2—16 页）|波动方程的分离变量法]]。看同一组空间正交坐标如何分别表示波方程的位移初值和速度初值。
