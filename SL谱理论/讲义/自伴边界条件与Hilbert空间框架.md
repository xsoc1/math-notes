---
title: "一维 Sobolev 空间, 算子域与边界形式"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- 自伴边界条件
- SL 算子
- Sturm-Liouville 算子
stage_type: lecture
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\05_self_adjoint.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
prerequisites:
- '[[特征函数正交性与广义Fourier级数]]'
lecture_chapter: 5
---

# 第 5 章 一维 Sobolev 空间, 算子域与边界形式

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 由弱导数确定哪些端点值有意义, 用分部积分区分算子域和型域, 再用图范数证明算子的闭性.
>
> **基本问题.** 边界条件究竟应施加在哪一种函数空间上?

## 5.1 绝对连续函数与弱导数

> [!note] 定义 5.1. 绝对连续与弱导数

函数 $u:[a,b]\to\mathbb C$ 绝对连续, 指对任意 $\varepsilon>0$, 存在 $\delta>0$, 使任意有限个互不相交的区间 $(a_j,b_j)$ 若满足 $\sum_j(b_j-a_j)<\delta$, 则 $\sum_j|u(b_j)-u(a_j)|<\varepsilon$. 记为 $u\in AC[a,b]$.

对 $u,v\in L^1(a,b)$, 用在 $(a,b)$ 内有紧支撑的光滑函数 $\phi$ 作测试. 若

$$
\int_a^bu\phi'\,dx=-\int_a^bv\phi\,dx\quad(\phi\in C_c^\infty(a,b)),
$$

就称 $v$ 为 $u$ 的弱导数, 记作 $u'=v$. 等式中只对测试函数求导, 不要求 $u$ 逐点可导. 定义

$$
H^1(a,b)=\{u\in L^2:u'\in L^2\},\qquad
H^2(a,b)=\{u\in H^1:u'\in H^1\},
$$

并取范数 $\|u\|_{H^k}^2=\sum_{j=0}^k\|u^{(j)}\|_2^2$.

由实变函数中的积分基本定理, $u\in AC[a,b]$ 当且仅当存在 $g\in L^1$ 使 $u(x)=u(a)+\int_a^x g(t)\,dt$. 此时 $u$ 几乎处处可导且导数等于 $g$. $H^1$ 的元素是按几乎处处相等划分的等价类. 能否为每个等价类选出一个满足上述公式的代表, 从而确定端点值?

> [!note] 引理 5.1. 一维弱导数的积分表示

函数 $u\in L^2$ 属于 $H^1$ 当且仅当它有如下形式的连续代表:

$$
u(x)=c+\int_a^xv(t)\,dt,\qquad v\in L^2.
$$

这个代表唯一且绝对连续, $v=u'$ 几乎处处成立, 并且

$$
|u(x)-u(y)|\le\|u'\|_2|x-y|^{1/2}.
\tag{5.1}
$$

^sobolev-holder

**证明.**

先设 $u\in H^1$, 弱导数为 $v$. 令 $U(x)=\int_a^x v(t)\,dt$. 对任意测试函数 $\phi$, 因 $v\in L^1$ 且 $\phi'$ 有界, 可用 Fubini 定理交换积分次序:

$$
\int_a^b U(x)\phi'(x)\,dx
=\int_a^b v(t)\!\int_t^b\phi'(x)\,dx\,dt
=-\int_a^b v(t)\phi(t)\,dt.
$$

可见 $w=u-U$ 的弱导数为零. 要证 $w$ 为常数, 先看哪些测试函数能写成另一个测试函数的导数.

若 $\eta\in C_c^\infty(a,b)$ 且 $\int_a^b\eta=0$, 则 $\phi(x)=\int_a^x\eta$ 在两端附近都为零, 故 $\phi\in C_c^\infty(a,b)$, $\int w\eta=\int w\phi'=0$. 固定 $\rho\in C_c^\infty(a,b)$ 使 $\int\rho=1$. 对一般的测试函数 $\eta$, 函数 $\eta-(\int\eta)\rho$ 的积分为零, 因而

$$
\int w\eta=c\int\eta,\qquad c=\int w\rho.
$$

于是 $w-c$ 与每个测试函数相乘后积分为零. 一般地, 设 $h\in L^1_{\rm loc}(a,b)$ 有此性质. 对任意 $[\alpha,\beta]\subset(a,b)$, 取 $0\le\eta_j\le1$ 的光滑截断, 支撑在固定的内部紧区间中, 使 $\eta_j\to\mathbf1_{[\alpha,\beta]}$ 几乎处处成立. 把光滑台阶函数平移缩放到两端, 一升一降再相乘, 就得到这样的截断. 由控制收敛定理, $\int_\alpha^\beta h=\lim_j\int h\eta_j=0$. 故 $h$ 的积分原函数为常数, 从而 $h=0$ 几乎处处成立. 取 $h=w-c$ 就得 $u=c+U$ 几乎处处成立. 对两个弱导数之差用同一论证, 也得弱导数唯一.

反过来, 上述换序计算表明 $c+U$ 的弱导数是 $v$. 两个连续代表几乎处处相等就处处相等. 最后对 $u(x)-u(y)=\int_y^xu'$ 用 Cauchy–Schwarz 不等式, 即得 [[#^sobolev-holder|(5.1)]]. $\square$

> [!note] 定理 5.1. Sobolev 完备性, 迹和分部积分

^sobolev-traces

$H^1,H^2$ 都是 Hilbert 空间. 取连续代表后, 端点取值 $u\mapsto u(a),u\mapsto u(b)$ 是 $H^1$ 上的有界线性泛函, 称为端点迹. 在 $H^2$ 上, 导数迹 $u\mapsto u'(a),u\mapsto u'(b)$ 也有界. 对 $u,v\in H^1$, 有

$$
\int_a^b u'\bar v\,dx+\int_a^bu\overline{v'}\,dx
=u(b)\overline{v(b)}-u(a)\overline{v(a)}.
\tag{5.2}
$$

^sobolev-ibp

**证明.**

内积取各阶导数的 $L^2$ 内积之和. 若 $(u_n)$ 在 $H^1$ 中是 Cauchy 列, 由 $L^2$ 完备性, 有 $u_n\to u$, $u_n'\to v$ 于 $L^2$. 对固定测试函数 $\phi$, 在 $\int u_n\phi'=-\int u_n'\phi$ 中取极限得 $u'=v$, 所以 $u_n\to u$ 于 $H^1$. 若原列在 $H^2$ 中是 Cauchy 列, 对 $(u_n')$ 再作同样的论证即可.

令 $\ell=b-a$. 对 $0<\delta\le\ell$ 和 $x\in[a,a+\delta]$, 由 [[#^sobolev-holder|(5.1)]] 得 $|u(a)|^2\le2|u(x)|^2+2\delta\|u'\|_2^2$. 在此区间上对 $x$ 取平均, 再加上右端同样的估计, 得

$$
|u(a)|^2+|u(b)|^2
\le\frac4\delta\|u\|_2^2+4\delta\|u'\|_2^2.
\tag{5.3}
$$

^trace-epsilon

对 $u\in H^2$, 将这个估计用于 $u'\in H^1$, 就得到导数迹的连续性. 最后, $u\bar v$ 绝对连续, 导数为 $u'\bar v+u\overline{v'}\in L^1$. 积分即得 [[#^sobolev-ibp|(5.2)]]. $\square$

> [!example] 例 5.1. 有尖点仍可属于能量空间

在 $[-1,1]$ 上, $u(x)=|x|$ 的弱导数是 $\operatorname{sgn}x$, 所以 $u\in H^1$. 但 $\operatorname{sgn}x$ 在零点两侧的极限不同, 没有连续代表. 因而 $\operatorname{sgn}x\notin H^1$, $u\notin H^2$.

## 5.2 紧嵌入与闭的边界约束

> [!note] 定义 5.2. 紧算子与紧嵌入

设 $X,Y$ 是赋范空间. 线性映射 $T:X\to Y$ 有界, 指存在常数 $C$ 使 $\|Tu\|_Y\le C\|u\|_X$ 对所有 $u\in X$ 成立. 若每个有界列 $(u_n)$ 的像列 $(Tu_n)$ 都有在 $Y$ 中收敛的子列, 就称这个有界算子为紧算子. 包含映射 $X\hookrightarrow Y$ 若是紧算子, 就称为紧嵌入.

> [!note] 定理 5.2. 一维能量空间的紧性

^sobolev-compact

设 $r\in C[a,b]$, $r>0$. 在 $H^1(a,b)\hookrightarrow C[a,b]\hookrightarrow L^2_r(a,b)$ 中, 第一个映射取连续代表, 连续且紧; 第二个映射连续. 因而 $H^1\hookrightarrow L^2_r$ 紧.

**证明.**

记 $\ell=b-a$. 至少有一点 $y$ 满足 $|u(y)|^2\le\|u\|_2^2/\ell$, 否则积分即得矛盾. 由 [[#^sobolev-holder|(5.1)]],

$$
\|u\|_\infty\le\ell^{-1/2}\|u\|_2+\ell^{1/2}\|u'\|_2.
$$

故 $H^1$ 有界列一致有界, 且有共同的连续模 $C|x-y|^{1/2}$. 在一个可数稠密集上逐点选取收敛子列, 用对角线法得到在该集每一点都收敛的子列.

给定 $\varepsilon>0$, 从稠密集中选有限多个网格点, 使每个 $x$ 都有邻近的网格点 $t$ 满足 $C|x-t|^{1/2}<\varepsilon/3$. 子列中足够靠后的任意两项, 在所有网格点上相差都小于 $\varepsilon/3$. 从 $x$ 到 $t$ 再回到 $x$, 三项误差相加小于 $\varepsilon$, 故子列一致收敛到连续函数. 最后用 $\|u\|_r\le(\int_a^b r)^{1/2}\|u\|_\infty$ 即可. $\square$

记 $H_0^1(a,b)=\{u\in H^1:u(a)=u(b)=0\}$. 由[[#^sobolev-traces|迹的连续性]], 它是 $H^1$ 的闭子空间, 因而包含 $C_c^\infty(a,b)$ 在 $H^1$ 中的闭包.

反过来, 将 $u\in H_0^1$ 在区间外补零. 两端零迹使分部积分没有边界项, 故延拓的弱导数就是 $u'$ 的零延拓. 取 $0<\varepsilon<(b-a)/2$, 将延拓后的函数与支撑在 $[-\varepsilon,\varepsilon]$ 内的标准磨光核卷积, 得 $u_\varepsilon$. 当 $\varepsilon\to0$ 时, $u_\varepsilon,u_\varepsilon'$ 分别在 $L^2(\mathbb R)$ 中逼近这两个延拓. 再以区间中点为中心, 把支撑从 $[a-\varepsilon,b+\varepsilon]$ 压缩到 $[a+\varepsilon,b-\varepsilon]$. 压缩比趋于 $1$, 求导时多出的因子是压缩比的倒数, 也趋于 $1$. 由伸缩在 $L^2$ 中的连续性, 函数和导数仍分别收敛. 这就得到了 $C_c^\infty(a,b)$ 中的 $H^1$ 逼近.

## 5.3 精确的正则算子与边界形式

以下固定实系数

$$
p\in C^1[a,b],\quad p>0,\qquad q,r\in C[a,b],\quad r>0.
\tag{5.4}
$$

^regular-coefficients

每端分别选 Dirichlet 条件或实参数的 Robin 条件. 用通量 $pu'$ 表示时, 左右两端的符号约定为

$$
u(a)=0\ \text{或}\ p(a)u'(a)=h_au(a),\qquad
u(b)=0\ \text{或}\ p(b)u'(b)=-h_bu(b).
\tag{5.5}
$$

^robin-convention

左右两端的外法向相反, 向外的通量分别为 $-p(a)u'(a)$ 和 $p(b)u'(b)$. 参数为零就得到 Neumann 条件. 选 Dirichlet 条件的端点不写相应的 $h$ 项.

> [!note] 定义 5.3. 算子域与型域

记 $Lu=-(pu')'+qu$. 在 $H=L^2_r(a,b)$ 中, 按 [[#^robin-convention|(5.5)]] 选定两端条件后, 定义

$$
Au=r^{-1}Lu,\qquad
D(A)=\{u\in H^2(a,b):u\text{ 满足所选的两端条件}\}.
\tag{5.6}
$$

^operator-domain

型域 $V$ 是 $H^1$ 中满足所选 Dirichlet 零迹条件的子空间. 在 Robin 端点不对 $V$ 中的函数施加导数条件. 对 $u,v\in V$ 定义

$$
\mathfrak a(u,v)=\int_a^b(pu'\overline{v'}+qu\bar v)\,dx
+h_au(a)\overline{v(a)}+h_bu(b)\overline{v(b)}.
\tag{5.7}
$$

^sl-form

这是 Hermite 型, 即它对第一变量线性且 $\mathfrak a(v,u)=\overline{\mathfrak a(u,v)}$. 记 $Q[u]=\mathfrak a(u,u)$.

在 $H^1$ 中端点导数一般没有定义, 但 [[#^sl-form|(5.7)]] 只用一阶弱导数和函数值的迹. 另一方面, $C_c^\infty(a,b)\subset D(A)$, 它在 $L^2_r$ 中稠密, 所以 $A$ 稠定. 事实上, 可先在 $L^2$ 中用区间阶梯函数逼近, 再在各区间端点附近用光滑截断逼近指示函数, 最后用带权范数等价性.

> [!note] 定理 5.3. 边界形式与能量恒等式

对任意 $u,v\in H^2$, 微分表达式 $L$ 满足

$$
\int_a^b\bigl((Lu)\bar v-u\overline{Lv}\bigr)\,dx
=\bigl[p(u\overline{v'}-u'\bar v)\bigr]_a^b.
\tag{5.8}
$$

^lagrange-boundary

当 $u,v\in D(A)$ 时, 左边为 $(Au,v)_r-(u,Av)_r$, 右边为零. 若只要求 $u\in D(A),v\in V$, 则有

$$
(Au,v)_r=\mathfrak a(u,v).
\tag{5.9}
$$

^operator-form

**证明.**

若 $u\in H^2$, 因 $p\in C^1$ 有 $pu'\in H^1$. 对 $v\in H^1$ 用一次[[#^sobolev-ibp|分部积分公式]], 得

$$
\int_a^b(Lu)\bar v\,dx
=\int_a^b(pu'\overline{v'}+qu\bar v)\,dx
+p(a)u'(a)\overline{v(a)}-p(b)u'(b)\overline{v(b)}.
$$

若 $v$ 也属于 $H^2$, 交换 $u,v$ 后取共轭, 再从上式减去所得等式, 即得 [[#^lagrange-boundary|(5.8)]].

现在取 $u\in D(A),v\in V$. 在 Dirichlet 端点, $v$ 的迹为零. 若左端取 Robin 条件, 由 [[#^robin-convention|(5.5)]] 得 $p(a)u'(a)=h_au(a)$; 若右端取 Robin 条件, 则 $-p(b)u'(b)=h_bu(b)$. 因此两个 $h$ 项前都是加号. 这就得到 [[#^operator-form|(5.9)]]. 若再取 $v\in D(A)$, 由型的共轭对称性得 $(Au,v)_r=(u,Av)_r$. $\square$

> [!example] 例 5.2. 同一个混合边界模型中的三个空间

在 $(0,1)$ 上取 $A=-d^2/dx^2$, 左端取 Dirichlet 条件 $u(0)=0$, 右端取 Robin 条件 $u'(1)+u(1)=0$. 三个空间依次为

$$
\begin{aligned}
H&=L^2(0,1),\\
V&=\{u\in H^1(0,1):u(0)=0\},\\
D(A)&=\{u\in H^2(0,1):u(0)=0,\ u'(1)+u(1)=0\}.
\end{aligned}
\tag{5.10}
$$

^mixed-domain-example

这里 $D(A)\subset V\subset H$. 在 $H$ 中, 端点值不由等价类确定. 在 $V$ 中, 连续代表给出端点值. 在 $H^2$ 中, $u'$ 也有连续代表, 这时才能对每个函数检验右端条件. 下表中的函数都属于 $H$.

| 函数 $u$               | $u\in V$ | $u\in D(A)$ |  $Au$  |
|:-----------------------|:--------:|:-----------:|:------:|
| $\mathbf1_{(1/2,1)}$   |    否    |     否      | 未定义 |
| $1$                    |    否    |     否      | 未定义 |
| $x$                    |    是    |     否      | 未定义 |
| $w(x)=1-(1-x)^{3/4}$   |    是    |     否      | 未定义 |
| $\phi(x)=x-\frac23x^2$ |    是    |     是      | $4/3$  |

阶跃函数没有连续代表, 所以未进入 $H^1$; 常数 $1$ 虽光滑, 却不满足左端零值. 对 $x$, 两端所需的迹都存在, 但右端残差为 $1+1=2$. 对 $w$, 有 $w(0)=0$ 且

$$
w'(x)=\frac34(1-x)^{-1/4},\qquad
\int_0^1|w'|^2\,dx=\frac98<\infty.
$$

故 $w\in V$. 但 $w'$ 在右端发散, 没有连续代表, 所以 $w'\notin H^1$, $w\notin H^2$. 最后, $\phi(0)=0$, $\phi'(1)=-1/3$, $\phi(1)=1/3$, 右端条件恰好成立, 故 $\phi\in D(A)$ 且 $A\phi=4/3$.

型只需要一阶导数和函数的端点值:

$$
\mathfrak a(u,v)=\int_0^1u'\overline{v'}\,dx+u(1)\overline{v(1)},\qquad
Q[u]=\int_0^1|u'|^2\,dx+|u(1)|^2\quad(u,v\in V).
$$

例如 $Q[x]=2$, 而对 $\phi$ 可同时从两边计算

$$
Q[\phi]=\frac7{27}+\frac19=\frac{10}{27}
=(A\phi,\phi)=\frac43\int_0^1\left(x-\frac23x^2\right)\,dx.
$$

对 $x$ 也能计算微分表达式 $-x''=0$, 但 $x\notin D(A)$, 因此不能写 $Ax=0$. 这正是 $Q[x]$ 有意义而 $(Ax,x)$ 没有意义的原因.

> [!example] 例 5.3. 弹性端点的能量

取 $p=r=1,q=0$, 区间 $[0,1]$, 两端 Robin. 则

$$
Q[u]=\int_0^1|u'|^2\,dx+h_a|u(0)|^2+h_b|u(1)|^2.
$$

当 $h_a,h_b\ge0$ 时, 型非负, 端点项是弹性势能. 若 $h_a+h_b<0$, 取 $u=1$ 即有 $Q[1]<0$. 波动方程的守恒能量须包含端点项; 自伴性本身并不保证正性.

## 5.4 下界, 图范数与闭算子

> [!note] 引理 5.2. 带边界能量的下界

存在 $c_0>0,C_0\ge0$, 对所有 $u\in V$ 有

$$
Q[u]\ge c_0\|u'\|_2^2-C_0\|u\|_r^2.
\tag{5.11}
$$

^form-lower

若 $\zeta<-C_0$, 则 $\mathfrak a_\zeta(u,v)=\mathfrak a(u,v)-\zeta(u,v)_r$ 是 $V$ 上的内积, 其范数与 $H^1$ 范数等价. 因而 $(V,\mathfrak a_\zeta)$ 是 Hilbert 空间.

**证明.**

令 $p_-=\min p$, $r_-=\min r$. 取 $B$ 为负 Robin 参数绝对值的最大值, 没有负参数时取 $B=0$. 由[[#^trace-epsilon|迹估计]], 对 $0<\delta\le b-a$ 有

$$
Q[u]\ge(p_- -4B\delta)\|u'\|_2^2
-\bigl(\|q\|_\infty+4B/\delta\bigr)\|u\|_2^2.
$$

先取 $\delta$ 使 $4B\delta\le p_-/2$, 再用 $\|u\|_2^2\le r_-^{-1}\|u\|_r^2$, 即得 [[#^form-lower|(5.11)]], 其中可取 $c_0=p_-/2$. 若 $\zeta<-C_0$, 则

$$
\mathfrak a_\zeta(u,u)\ge c_0\|u'\|_2^2+(-C_0-\zeta)\|u\|_r^2.
$$

两项系数均为正. 反向估计由系数有界和迹连续性给出. 所以平移后的型范数与 $H^1$ 范数等价, 而 $V$ 是 $H^1$ 的闭子空间, 故完备. $\square$

> [!note] 定义 5.4. 闭算子与图范数

算子 $A$ 闭, 指若 $u_n\in D(A)$, $u_n\to u$, $Au_n\to f$ 于 $H$, 则 $u\in D(A)$ 且 $Au=f$. 图范数为 $\|u\|_A=(\|u\|_r^2+\|Au\|_r^2)^{1/2}$. 映射 $u\mapsto(u,Au)$ 将 $D(A)$ 等距映到 $H\oplus H$ 中的图像上, 所以图像闭等价于 $D(A)$ 在图范数下完备.

> [!note] 定理 5.4. 正则算子域上的椭圆估计与闭性

^elliptic-closed

存在仅依赖于区间, 系数和边界条件的常数 $C>0$, 使

$$
C^{-1}\|u\|_{H^2}\le\|u\|_A\le C\|u\|_{H^2}\quad(u\in D(A)).
\tag{5.12}
$$

^graph-h2

特别地, [[#^operator-domain|(5.6)]] 定义的是闭对称算子.

**证明.**

由 [[#^operator-form|(5.9)]], [[#^form-lower|(5.11)]] 和 Cauchy–Schwarz 不等式,

$$
c_0\|u'\|_2^2\le\|Au\|_r\|u\|_r+C_0\|u\|_r^2.
$$

这就用图范数控制了 $\|u'\|_2$. 再由 $pu''=qu-rAu-p'u'$ 和 $p\ge p_->0$, 得 $\|u''\|_2\le C(\|u\|_r+\|Au\|_r)$, 即得左侧估计. 右侧由 $A$ 的表达式直接得到.

若 $u_n\to u$, $Au_n\to f$ 于 $H$, 将左侧估计用于 $u_n-u_m$, 可知 $(u_n)$ 在 $H^2$ 中是 Cauchy 列. 它的 $H^2$ 极限仍是 $u$. 迹连续性保留两端条件, 故 $u\in D(A)$, 右侧估计又给出 $Au=f$. $\square$

## 5.5 伴随与自伴: 需要再证明什么

> [!note] 定义 5.5. 伴随算子

^adjoint-operator

设 $A:D(A)\subset H\to H$ 稠定. 定义

$$
D(A^*)=\{v\in H:\exists w\in H,\ (Au,v)_r=(u,w)_r\ \text{对一切 }u\in D(A)\}.
$$

由 $D(A)$ 稠密, 两个这样的 $w$ 之差只能为零, 因而可定义 $A^*v=w$. 若 $D(A)\subseteq D(A^*)$ 且 $A^*u=Au$ 对所有 $u\in D(A)$ 成立, 就称 $A$ 对称, 记作 $A\subset A^*$. 若两个定义域也相等, 就称 $A$ 自伴.

分部积分只比较了 $D(A)$ 中的两个函数, 它给出 $A\subset A^*$. 反过来, 若 $v\in D(A^*)$, 它是否有两阶弱导数并满足这两端条件? [[Green函数预解式与紧性#^sl-self-adjoint|第 6 章]]将利用 $A-\zeta I$ 在某个实数 $\zeta$ 处的满射性证明 $v\in D(A)$.

> [!example] 例 5.4. 周期与反周期是耦合条件

^periodic-domains

取 $\sigma=1$ 或 $-1$. 在 $H^2$ 中施加 $u(b)=\sigma u(a)$ 和 $p(b)u'(b)=\sigma p(a)u'(a)$, 分别得到周期和反周期问题. 型域为 $V_\sigma=\{u\in H^1:u(b)=\sigma u(a)\}$. 因 $\sigma\bar\sigma=1$, 分部积分时两端项相消, 型中只剩积分项. 上述下界和图范数估计仍成立.

例如 $[0,\pi]$ 上的 $-u''$ 在周期条件下的特征值为 $0,4,4,16,16,\ldots$, 反周期条件下为 $1,1,9,9,\ldots$. 正频率 $k$ 分别满足 $e^{ik\pi}=1$ 或 $-1$, 每个频率都给出正弦和余弦两个方向. 因而[[特征函数正交性与广义Fourier级数#^sl-simple-separated|分离条件下的单重性]]不适用于这里.

## 5.6 习题

##### 习题 5.1

[[#习题 5.1 的解答|查看解答]]

**[基础]** 令 $u(x)=|x|$, $-1\le x\le1$. 求 $u$ 的弱导数, 并从定义验证 $u\in H^1$ 而 $u\notin H^2$.

##### 习题 5.2

[[#习题 5.2 的解答|查看解答]]

**[主线]** 证明 [[#^trace-epsilon|(5.3)]], 并说明对每个 $\varepsilon>0$, 可将右侧换成 $\varepsilon\|u'\|_2^2+C_\varepsilon\|u\|_2^2$.

##### 习题 5.3

[[#习题 5.3 的解答|查看解答]]

**[主线]** 将[[#^mixed-domain-example|混合模型]]的右端条件改为 $u'(1)+hu(1)=0$, $h\in\mathbb R$. 写出 $A_h=-d^2/dx^2$ 的算子域, 型域和型 $Q_h$, 判断何时 $x\in D(A_h)$, 并求使 $Q_h[u]\ge0$ 对所有 $u\in V$ 成立的全部 $h$. 提示: 从 $u(1)=\int_0^1u'$ 出发, 再用 $u=x$ 检查条件的必要性.

##### 习题 5.4

[[#习题 5.4 的解答|查看解答]]

**[主线]** 若 $u\in V$ 且存在 $f\in L^2_r$ 使 $\mathfrak a(u,v)=(f,v)_r$ 对所有 $v\in V$ 成立, 证明 $u\in D(A)$ 且 $Au=f$.

##### 习题 5.5

[[#习题 5.5 的解答|查看解答]]

**[拓展]** 对[[#^periodic-domains|上一例]]中 $-u''$ 的周期和反周期问题, 证明没有负特征值, 并分别判断 $0$ 是否为特征值. 若是, 求其重数.

## 本章小结

在一维, $H^1$ 保证函数有连续代表, $H^2$ 还保证一阶导数有连续代表. 算子域要检验两端的全部条件, 型域只保留函数值的约束. Robin 参数通过端点能量进入型. 迹估计给出型的下界, 图范数估计则保证算子闭.

## 标准参考与延伸阅读

本章用到实变函数中的积分基本定理, Fubini 定理和基本的 $L^p$ 逼近. 延伸阅读: [[Zettl参考映射#^src-teschl-quantum|G. Teschl]], *Mathematical Methods in Quantum Mechanics*, 作者在线的 2009 版, §2.2–§2.3 (伴随, 闭算子和二次型), §2.7 (绝对连续函数).

## 习题解答

#### 习题 5.1 的解答

[[#习题 5.1|返回题目]]

**[基础]** 对 $\phi\in C_c^\infty(-1,1)$ 在 $(-1,0)$ 和 $(0,1)$ 分段积分,

$$
\int_{-1}^1|x|\phi'(x)\,dx
=\int_{-1}^0\phi(x)\,dx-\int_0^1\phi(x)\,dx
=-\int_{-1}^1\operatorname{sgn}(x)\phi(x)\,dx.
$$

$|x|$ 与其弱导数 $\operatorname{sgn}x$ 都平方可积, 故 $|x|\in H^1$. 若 $|x|\in H^2$, 则 $\operatorname{sgn}x\in H^1$ 应有连续代表, 但这样的代表在 $(-1,0)$ 必恒为 $-1$, 在 $(0,1)$ 必恒为 $1$, 不可能在零点连续.

#### 习题 5.2 的解答

[[#习题 5.2|返回题目]]

**[主线]** 对 $x\in[a,a+\delta]$, 由 $u(a)=u(x)-\int_a^x u'$ 得 $|u(a)|^2\le2|u(x)|^2+2\delta\|u'\|_2^2$. 在左端小区间上积分并除以 $\delta$, 得 $|u(a)|^2\le(2/\delta)\|u\|_2^2+2\delta\|u'\|_2^2$. 右端同理, 相加即得 [[#^trace-epsilon|(5.3)]]. 给定 $\varepsilon>0$, 取 $\delta=\min\{b-a,\varepsilon/4\}$, 则 $4\delta\le\varepsilon$, 可取 $C_\varepsilon=4/\delta$.

#### 习题 5.3 的解答

[[#习题 5.3|返回题目]]

**[主线]** 左端仍取 Dirichlet 条件, 右端的导数条件只出现在算子域中:

$$
\begin{aligned}
D(A_h)&=\{u\in H^2(0,1):u(0)=0,\ u'(1)+hu(1)=0\},\\
V&=\{u\in H^1(0,1):u(0)=0\}.
\end{aligned}
$$

故 $x\in D(A_h)$ 当且仅当 $1+h=0$. 对任意 $u\in V$, 由 $u(1)=\int_0^1 u'\,dx$ 可得

$$
Q_h[u]=\int_0^1|u'|^2\,dx+h|u(1)|^2
=\int_0^1|u'-u(1)|^2\,dx+(1+h)|u(1)|^2.
$$

所以 $h\ge-1$ 时型非负. 若 $h<-1$, 取 $u=x\in V$ 就有 $Q_h[x]=1+h<0$. 故充要条件是 $h\ge-1$.

#### 习题 5.4 的解答

[[#习题 5.4|返回题目]]

**[主线]** 对任意 $\phi\in C_c^\infty(a,b)$, 取 $v=\bar\phi$, 得 $\int pu'\phi'=\int(rf-qu)\phi$. 由弱导数的定义, $(pu')'=qu-rf\in L^2$. 又 $pu'\in L^2$, 故 $pu'\in H^1$. 乘以 $1/p\in C^1$ 得 $u'\in H^1$, 所以 $u\in H^2$ 且 $Lu=rf$. 对任意 $v\in V$, 将 $\mathfrak a(u,v)-(f,v)_r=0$ 分部积分, 得

$$
\bigl(h_au(a)-p(a)u'(a)\bigr)\overline{v(a)}
+\bigl(h_bu(b)+p(b)u'(b)\bigr)\overline{v(b)}=0.
$$

若某端取 Dirichlet 条件, 对应项省去. 用仿射函数让 $v$ 在任一 Robin 端点取 $1$, 在另一端取 $0$, 即得该端的 Robin 条件. Dirichlet 条件由 $u\in V$ 保证. 故 $u\in D(A)$ 且 $Au=f$.

#### 习题 5.5 的解答

[[#习题 5.5|返回题目]]

**[拓展]** 设 $u\ne0$ 满足 $-u''=\lambda u$ 且 $u(\pi)=\sigma u(0)$, $u'(\pi)=\sigma u'(0)$, $\sigma=\pm1$. 分部积分的端点项相消, 得 $\lambda\|u\|_2^2=\|u'\|_2^2\ge0$, 无负特征值. 若 $\lambda=0$, 则 $u'=0$ 几乎处处, 所以 $u$ 常数. 周期条件允许任意常数, 零特征空间一维; 反周期要求常数等于其相反数, 只有零函数, 故零不是特征值.

## 相关链接

**不同的边界条件.** [[正则Sturm-Liouville问题#1.3.1 方程与边界条件|分离条件]] · [[特征值渐近与Weyl公式#9.5 Dirichlet 与 Neumann 的比较|Dirichlet 与 Neumann 比较]] · [[边界条件与Krein模型#^krein-domain|耦合条件]]

**导数与端点.** [[从L2展开到能量空间#^eq-energy-integer-domain|迭代边界条件]] · [[正交多项式与Krein-Sobolev系#^legendre-flux-traces|退化端点的通量]]

- [[完备性与Fourier收敛#7.5 范数收敛, 端点与一致收敛|算子域上的一致收敛]]
- [[特征值的变分刻画与单调性#^form-absolute|型域上的绝对一致收敛]]
- [[右定算子与左定空间#^selfadjoint-closed|由伴随定义证明闭性]]
- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[特征函数正交性与广义Fourier级数|上一章]]
- [[Green函数预解式与紧性|下一章]]
