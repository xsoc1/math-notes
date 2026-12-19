---
title: "Liouville 标准形与 Prüfer 变换"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- Liouville 标准形
- Liouville normal form
stage_type: lecture
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\02_standard_prufer.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
prerequisites:
- '[[正则Sturm-Liouville问题]]'
lecture_chapter: 2
---

# 第 2 章 Liouville 标准形与 Prüfer 变换

> [!info] 阅读位置
> [[SL · 正则问题与振荡|正则问题与振荡]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 用 Liouville 变换化简系数, 再用 Prüfer 相位把两端的边界条件化为一个标量方程.
>
> **基本问题.** 怎样从相位读出解的零点? 改变谱参数时, 右端相位怎样变化?

## 2.1 Liouville 标准形

在[[正则Sturm-Liouville问题#^regular-separated|第 1 章的正则条件]]下, 再要求 $p,r\in C^2[a,b]$. 通过换元可以把 SL 方程化为标准形

$$
z''+\bigl[\lambda+Q(s)\bigr]z=0.
\tag{2.1}
$$

原势记作 $q$, 变换后的势记作 $Q$. 注意标准形中 $Q$ 前的加号. 若 $p,r$ 只在开区间内光滑且为正, 下列计算仍可在内部进行, 但端点要另作分析.

### 2.1.1 自变量变换

设 $y(x)=Y(s(x))$. 展开 $(py')'$ 后, $Y_{ss}$ 的系数为 $p(s')^2$. 要使它等于 $r$, 取 $s'=\sqrt{r/p}$, 即

$$
s=\int_a^x\sqrt{\frac{r(t)}{p(t)}}\,dt,\qquad
c=\int_a^b\sqrt{\frac{r(t)}{p(t)}}\,dt,
\tag{2.2}
$$

其中 $c$ 称为 Liouville 长度. 由于 $s'>0$, 这给出从 $[a,b]$ 到 $[0,c]$ 的严格递增双射, 逆函数记为 $x=x(s)$. 在原方程

$$
-\bigl(p y'\bigr)'+q y=\lambda r y
\tag{2.3}
$$

中换元并除以 $r$, 二阶项成为 $-Y_{ss}$, 但一般还含有一阶项.

### 2.1.2 因变量变换

为消去一阶项, 令

$$
z(s)=\bigl[p(x(s))r(x(s))\bigr]^{1/4}y(x(s)),
\tag{2.4}
$$

并记

$$
f(x)=\bigl(p(x)r(x)\bigr)^{1/4},\qquad
\tau(x)=s'(x)=\sqrt{\frac{r(x)}{p(x)}},\qquad F(s)=f(x(s)).
\tag{2.5}
$$

这里 $y',f',\tau'$ 对 $x$ 求导, $z',F'$ 对 $s$ 求导. 因为 $F>0$, $y$ 和 $z$ 的零点一一对应.

> [!note] 定理 2.1. Liouville 变换的显式公式
> 上述变换把方程
>
> $$
> -(py')'+qy=\lambda ry
> \tag{2.6}
> $$
>
> 化为
>
> $$
> z''+\bigl[\lambda+Q(s)\bigr]z=0,
> 	\qquad
> 	Q(s)=-\frac{q(x(s))}{r(x(s))}-\frac{F''(s)}{F(s)}.
> \tag{2.7}
> $$

^liouville-explicit

**证明.** 在对应点 $s=s(x)$ 处计算. 由 $f^2=p\tau$ 得 $A(x):=pf'/f^2=f'/\tau$. 将 $y(x)=z(s(x))/f(x)$ 对 $x$ 求导, 得

$$
py'=\frac{p\tau}{f}z_s-\frac{pf'}{f^2}z=f z_s-Az.
\tag{2.8}
$$

再对 $x$ 求导. 两个含 $z_s$ 的项因 $A\tau=f'$ 抵消:

$$
(py')'=f\tau z_{ss}+(f'-A\tau)z_s-A'z=f\tau z_{ss}-A'z.
\tag{2.9}
$$

代入原方程, 除以 $-f\tau$, 并用 $f^2\tau=r$, 得

$$
z_{ss}+\left[\lambda-\frac qr-\frac{A'}{f\tau}\right]z=0.
\tag{2.10}
$$

由 $F(s(x))=f(x)$ 知 $F_s(s(x))=A(x)$, 所以

$$
F_{ss}(s(x))=\frac{A'(x)}{\tau(x)},\qquad
	\frac{F_{ss}(s(x))}{F(s(x))}=\frac{A'(x)}{f(x)\tau(x)}.
\tag{2.11}
$$

这就给出了 $Q(s)$ 的表达式. $\square$

例如 $p=r=1$ 时, $s=x-a$, $F=1$, 因而 $Q(s)=-q(x(s))$, 正好恢复 $-y''+qy=\lambda y$ 的符号.

边界条件也要随之变换. 将任一端的条件写成 $B_0y-B_1(py')=0$. 按第 1 章的记号, 左端取 $(B_0,B_1)=(K,L/p(a))$, 右端取 $(M,-N/p(b))$. 由 $y=z/F$ 与 $py'=Fz'-F'z$ 得

$$
\left(\frac{B_0}{F}+B_1F'\right)z-B_1Fz'=0.
$$

这里 $F,F'$ 在对应端点取值. 两个系数与 $\lambda$ 无关, 且因 $F>0$ 不会同时为零. Dirichlet 条件仍为 $z=0$, Neumann 条件则成为 $Fz'-F'z=0$, 仅在该端 $F'=0$ 时才等价于 $z'=0$. [[特征值渐近与Weyl公式#^eq-bc-transformed|第 9 章]]把变换后的两个边界角记为 $\alpha',\beta'$.

> [!note] 推论 2.1. Liouville 变换与带权内积
> 正则情形下, $U:L^2_r(a,b)\to L^2(0,c)$, $(Uy)(s)=F(s)y(x(s))$, 是酉算子. 在对应的边界条件下, 它把 $r^{-1}L$ 变为 $-d^2/ds^2-Q$.

^liouville-unitary

**证明.**

因 $F(s(x))^2s'(x)=r(x)$, 换元得

$$
\int_0^c|Uy(s)|^2\,ds=\int_a^b r(x)|y(x)|^2\,dx .
$$

逆映射为 $y(x)=z(s(x))/f(x)$. 在 $C^2$ 函数上, 上述求导公式给出

$$
U(r^{-1}Ly)=-z''-Qz,\qquad z=Uy.
$$

若 $w=Uv$, 同一点上的边界配对也满足

$$
p(y\overline{v'}-y'\bar v)=z\overline{w'}-z'\bar w .
$$

这里左边对 $x$ 求导, 右边对 $s$ 求导. 代入 $py'=Fz'-F'z$ 即可看到含 $F'$ 的两项相消.

对于[[自伴边界条件与Hilbert空间框架#^operator-domain|第 5 章的正则算子域]], 上述等式仍成立. 事实上, $s(x)$ 和 $x(s)$ 都有有界的一、二阶导数, 一阶导数还有正下界; $F$ 和 $1/F$ 均为 $C^2$ 函数. 对有绝对连续一阶导数的函数应用乘积与链式法则, 二阶导数是原函数及其前两阶导数换元后的有界系数线性组合. 换元在两个方向均保持平方可积性, 故 $U$ 把两侧的 $H^2$ 空间互相映满. 再用前面的端点公式即得定义域的对应. $\square$

> [!example] 例 2.1. Bessel 型方程: 变密度弦与 Bessel 函数
> 取 $p=1$, $r=x^2$, $q=0$, $0<x<1$. 取积分常数使 $s(0)=0$, 则
>
> $$
> s=\frac{x^2}{2},\qquad
> 	F(s)=(2s)^{1/4},\qquad
> 	Q(s)=\frac{3}{16s^2},
> \tag{2.12}
> $$
>
> 故标准形为 $z''+[\lambda+3/(16s^2)]z=0$, $0<s<1/2$. 在原端点 $x=0$ 对应的 $s=0$ 处, 势有奇性.

#### 变密度弦的物理意义

设弦的张力为 $1$, **线密度**为 $\rho(x)=x^2$, 横向位移为 $u(x,t)$, 则

$$
\rho(x)u_{tt}=(p u_x)_x
\quad\Longrightarrow\quad
x^2u_{tt}=u_{xx}.
\tag{2.13}
$$

按[[正则Sturm-Liouville问题#习题 1.4|习题 1.4]]的方法令 $u(x,t)=T(t)y(x)$, 分离变量即得 $-y''=\lambda x^2y$. 密度在 $x=0$ 处为零, 不满足第 1 章的严格正性要求. 不过 $1/p,q,r\in L^1(0,1)$, 且 $p,r$ 几乎处处为正, 按可积系数的定义原问题仍是正则的.

若改取 $r(x)=x^{2\alpha}$, $\alpha>-1$, 则 $s(0)=0$ 时 $F(s)=x(s)^{\alpha/2}$, 故

$$
s=\frac{x^{\alpha+1}}{\alpha+1},\qquad
Q(s)=\frac{\alpha(\alpha+2)}{4(\alpha+1)^2}\frac1{s^2};
\tag{2.14}
$$

其中 $\alpha=1$ 给出 $Q=3/(16s^2)$. 若写成 $-z''+Vz=\lambda z$, 则 $V=-Q$.

#### 变密度弦的端点

$\alpha>-1$ 保证 Liouville 长度有限, 而 $r$ 在 $x=0$ 附近可积要求 $2\alpha>-1$. 即使这两个条件都成立, 变换后的势也未必有界. 例如 $\alpha=1$ 时 $V=-3/(16s^2)$. [[正交多项式与Krein-Sobolev系#13.6.2 同一个逆平方项对应哪一种能量|第 13 章]]将比较同一逆平方项在弦与径向问题中对应的两种能量.

#### 与 Bessel 函数的联系

Bessel 方程

$$
u''+\frac1t u'+\left(1-\frac{\nu^2}{t^2}\right)u=0
\tag{2.15}
$$

在变换 $u=t^{-1/2}v$ 下化为

$$
v''+\left[1+\frac{1/4-\nu^2}{t^2}\right]v=0.
\tag{2.16}
$$

对 $\lambda>0$, 取 $\nu=1/4$, $t=\sqrt{\lambda}s$, 则 $z(s)=v(t)$ 满足本例的标准形. 由 $y=z/F$ 和 $\sqrt{t}/\sqrt{x}=(\sqrt\lambda/2)^{1/2}\sqrt{x}$, 将常数因子并入系数, 得原方程的通解

$$
y(x)=\sqrt{x}\bigl(AJ_{1/4}(t)+BJ_{-1/4}(t)\bigr),\qquad t=\frac{\sqrt{\lambda}}2x^2.
\tag{2.17}
$$

两支的区别可从首项看出. 对 $\mu=\pm1/4$, 将 $u=t^\mu\sum_{j\ge0}a_jt^{2j}$ 代入 Bessel 方程, 得 $4j(j+\mu)a_j=-a_{j-1}$ ($j\ge1$). 由比值判别法知级数对一切 $t>0$ 收敛, 非零首项系数 $a_0$ 只决定解的倍数.

于是 $J_\mu(t)$ 的首项是 $t^\mu$ 的非零倍数. 乘回 $\sqrt{x}$ 后, 两支分别以 $x$ 和常数为首项, 故线性无关且都有界. 若要求 $y(0)=0$, 就只剩 $J_{1/4}$ 这一支, 右端条件再决定允许的 $\lambda$.

> [!example] 例 2.2. Legendre 方程: 球面调和与 Legendre 多项式
> 取 $p=1-x^2$, $q=0$, $r=1$, $x\in(-1,1)$. 在这个局部例子中把积分常数选为 $s(0)=0$, 则
>
> $$
> s=\arcsin x,\qquad
> 	F(s)=\sqrt{\cos s},\qquad
> 	Q(s)=\frac12+\frac14\tan^2s.
> \tag{2.18}
> $$
>
> 故 $z''+[\lambda+\tfrac12+\tfrac14\tan^2s]z=0$, $-\pi/2<s<\pi/2$. 奇异端点 $x=\pm1$ 对应 $s=\pm\pi/2$.

#### Legendre 方程的物理意义

对不依赖方位角的轴对称解, 在球坐标中分离 Laplace 方程的变量, 得到关于极角 $\vartheta$ 的方程

$$
\frac1{\sin\vartheta}\frac{d}{d\vartheta}
\left(\sin\vartheta\frac{dY}{d\vartheta}\right)+\lambda Y=0.
\tag{2.19}
$$

令 $x=\cos\vartheta$, $Y(\vartheta)=y(x)$, 则 $\sin\vartheta\,dY/d\vartheta=-(1-x^2)y'(x)$, 故 $-((1-x^2)y')'=\lambda y$. 在两极取零通量条件, 即要求 $(1-x^2)y'$ 在两端趋于零, 得到 $\lambda=n(n+1)$, $Y(\vartheta)=P_n(\cos\vartheta)$, $n=0,1,\dots$. 这里 $n$ 是多项式次数, 常数 $P_0$ 对应零特征值. 这些轴对称球谐函数出现在静电场与引力场的多极展开以及氢原子的角向问题中.

#### Legendre 方程的端点

$p=1-x^2$ 在两端为零, $1/p$ 不可积, 且换元后 $Q$ 发散. 第 7 章的正则谱定理不直接适用. 第 13 章先用多项式逼近证明[[正交多项式与Krein-Sobolev系#^poly-legendre|Legendre 多项式的完备性]], 再由[[正交多项式与Krein-Sobolev系#^legendre-zero-flux|零通量条件]]确定算子域和全部特征值. 更一般的扩张问题见[[现代左定理论的阅读入口#^modern-entry|第 17 章]].

#### 与其他特殊函数的联系

在 $(-1,1)$ 上按权 $(1-x)^\alpha(1+x)^\beta$ ($\alpha,\beta>-1$) 将单项式依次正交化, 适当归一化即得 Jacobi 多项式. 取 $\alpha=\beta=0$ 就是 Legendre 情形. 高维球面上相应的角向问题给出 Gegenbauer 多项式. 与这些正交多项式不同, Bessel 函数一般不是多项式.

> [!note] 注 2.1. 两个例子的共同结构
> 变密度弦的两支解在左端都有界, 仍须指定边界条件. Legendre 方程则用两端的零通量选出多项式解. 选定端点条件之后, 还要另证特征函数的完备性.
>
> [[边界相容多项式与稳定基#^eq-integrated-polynomials|第 18 章]]反过来用归一化的 Legendre 多项式 $L_n$ 构造满足边界条件的函数. 对 $n\ge2$, 令 $u_n(x)=\int_{-1}^x(x-t)L_n(t)\,dt$, 则 $u_n'(x)=\int_{-1}^xL_n(t)\,dt$. 所以 $u_n''=L_n$, 且 $u_n(-1)=u_n'(-1)=0$. 因 $L_n(t)$ 在 $[-1,1]$ 上与 $1$ 和 $1-t$ 正交, 还得到 $u_n(1)=u_n'(1)=0$.

> [!note] 注 2.2. 物理动机: 圆膜, 悬挂链与 Bessel 零点
> 对边缘固定, 半径为 $R_0$ 的圆膜, 设 $u_{tt}=v^2\Delta u$, $v$ 为波速. 取角频率 $\omega$, 方位角方向取 $m$ 阶谐波 ($m=0,1,\dots$). 以 $r$ 表示半径, 径向方程为
>
> $$
> -(rR')'+\frac{m^2}{r}R=\lambda rR,\qquad \lambda=\omega^2/v^2.
> $$
>
> 对 $\lambda>0$, 圆心处取有界解 $R(r)=J_m(\sqrt\lambda r)$, 边缘处要求 $J_m(\sqrt\lambda R_0)=0$. 实分离模态的节线可有同心圆和直径, 最低频率对应 $J_0$ 的第一个正零点. 圆柱热传导与圆波导中也出现同一径向方程.
>
> 对上端固定的均匀悬挂链, 从自由下端向上量 $x$, 线密度为 $\rho$, 则张力为 $\rho gx$. 方程 $-(xy')'=\lambda y$ 中 $\lambda=\omega^2/g$. 下端有界的解正比于 $J_0(2\sqrt{\lambda x})$, 故上端零位移条件也用 $J_0$ 的第一个正零点确定基频.

## 2.2 Prüfer 变换: 把二阶方程变成一阶相位方程

> [!note] 注 2.3. 物理动机: 无限深势阱与弦的谐波
> 取适当单位, 宽度为 $L$ 的无限深势阱满足 $-\psi''=E\psi$, $\psi(0)=\psi(L)=0$. 能级 $E_n=(n\pi/L)^2$ 对应 $\psi_n(x)=\sin(n\pi x/L)$. 它在 $(0,L)$ 内有 $n-1$ 个零点. 怎样在没有显式解时也数出这些零点?
>
> 两端固定的均匀弦有同样的模态, 波速为 $v$ 时频率为 $f_n=nv/(2L)$. 两端开口的理想管中, 声压的振动也具有这样的谐波列.

### 2.2.1 极坐标表示

回到 $s\in[0,c]$ 上的标准形. 本节取 $\lambda\in\mathbb R$, $Q$ 为实值函数. 除特别说明外, $Q$ 连续. 函数上的撇号表示对 $s$ 求导. 用 $\alpha,\beta\in[0,\pi)$ 表示变换后的边界角, 即第 9 章的 $\alpha',\beta'$. 考虑

$$
z''+\bigl[\lambda+Q(s)\bigr]z=0.
\tag{2.20}
$$

> [!note] 定义 2.1. Prüfer 振幅与连续相位
> 设 $\varphi(s,\lambda)$ 是非零实解. 引入极坐标
>
> $$
> \begin{cases}
> 		\varphi(s,\lambda)=\rho(s,\lambda)\sin\theta(s,\lambda),\\[2mm]
> 		\varphi'(s,\lambda)=\rho(s,\lambda)\cos\theta(s,\lambda),
> 	\end{cases}
> \tag{2.21}
> $$
>
> 其中 $\rho>0$. 由初值唯一性, 向量 $(\varphi',\varphi)$ 处处非零. 选定起始角后沿区间连续取它的辐角 $\theta$. 当 $\varphi'\ne0$ 时,
>
> $$
> \theta(s,\lambda)\equiv\arctan\frac{\varphi(s,\lambda)}{\varphi'(s,\lambda)}\pmod{\pi}.
> \tag{2.22}
> $$
>
> 在 $\varphi'=0$ 处向量指向竖直方向, 连续辐角仍有定义.

![[fig_prufer.svg|300]]

**图 2.1.** Prüfer 变换: 横坐标为 $\varphi'$, 纵坐标为 $\varphi$.

> [!note] 命题 2.1. Prüfer 相位方程
> 在上述极坐标表示下, $\theta$ 满足一阶方程
>
> $$
> \theta'=\cos^2\theta+\bigl[\lambda+Q(s)\bigr]\sin^2\theta.
> \tag{2.23}
> $$

^prufer-phase

**证明.** 令 $(X,Y)=\rho(\cos\theta,\sin\theta)$. 在非零向量附近可以选取光滑的局部辐角. 对两分量求导, 作差消去 $\rho'$, 得 $XY'-YX'=\rho^2\theta'$. 取 $X=\varphi'$, $Y=\varphi$, 即

$$
\theta'=\frac{\varphi'^2-\varphi\varphi''}{\varphi'^2+\varphi^2}.
\tag{2.24}
$$

因为 $\varphi''=-[\lambda+Q]\varphi$, 且 $\varphi'^2+\varphi^2=\rho^2$, 所以

$$
\theta'
	=\frac{\rho^2\cos^2\theta+\bigl[\lambda+Q\bigr]\rho^2\sin^2\theta}{\rho^2}
	=\cos^2\theta+\bigl[\lambda+Q\bigr]\sin^2\theta.
\tag{2.25}
$$

导数公式的分母始终为正, 因此也适用于 $\varphi'=0$ 的点. $\square$

### 2.2.2 边界条件变成角度方程

分离条件规定的是一条过原点的直线, 所以只确定相位模 $\pi$ 的值. 若左端条件为

$$
\varphi(0)\cos\alpha-\varphi'(0)\sin\alpha=0,
\tag{2.26}
$$

代入极坐标, 约去 $\rho(0,\lambda)>0$, 在 $s=0$ 处有

$$
\sin\theta\cos\alpha-\cos\theta\sin\alpha=0
\quad\Longleftrightarrow\quad
\sin(\theta-\alpha)=0,
\tag{2.27}
$$

即

$$
\theta(0,\lambda)=\alpha+j\pi,\qquad j\in\mathbb Z.
\tag{2.28}
$$

取初值 $\varphi(0,\lambda)=\sin\alpha$, $\varphi'(0,\lambda)=\cos\alpha$, 并选 $\theta(0,\lambda)=\alpha$. 满足左端条件的非零解都是这个解的非零倍数. 同理, 右端条件等价于

$$
\theta(c,\lambda)=\beta+k\pi,\qquad k\in\mathbb Z.
\tag{2.29}
$$

因此只需改变 $\lambda$, 看右端相位何时到达这些水平.

### 2.2.3 相位的参数单调性与特征值的存在性

> [!note] 定理 2.2. 相位单调性
> 设 $Q$ 连续有界, $\theta(s,\lambda)$ 由与参数无关的初值 $\theta(0,\lambda)=\alpha$ 确定. 则对每个固定的 $s\in(0,c]$, $\theta(s,\lambda)$ 关于 $\lambda$ 严格递增.

^prufer-parameter

**证明.** 相位方程的右端关于相位和参数连续可微, 在任意有界的参数区间上, 右端及这两个偏导数一致有界. 由常微分方程解对参数的可微依赖, 可对[[#^prufer-phase|相位方程]]求参数导数. 记 $D=\partial_\lambda\theta$, 则

$$
D'=bD+\sin^2\theta,\qquad
	b(s,\lambda)=[\lambda+Q(s)-1]\sin(2\theta(s,\lambda)).
\tag{2.30}
$$

初始角固定, 故 $D(0,\lambda)=0$. 乘以积分因子 $\exp(-\int_0^s b(u,\lambda)\,du)$ 并积分得

$$
D(s,\lambda)=\int_0^s
	\exp\!\left(\int_t^s b(u,\lambda)\,du\right)\sin^2\theta(t,\lambda)\,dt>0.
\tag{2.31}
$$

事实上, 指数因子恒正. 若积分为零, 则 $\sin\theta$ 在 $[0,s]$ 上恒为零, 连续的 $\theta$ 只能为常数, 与相位方程给出的 $\theta'=1$ 矛盾. $\square$

记右端相位为

$$
w(\lambda):=\theta(c,\lambda).
\tag{2.32}
$$

单调性保证每个水平至多到达一次. 要使所有充分高的水平都能达到, 还须证明 $w$ 向上无界.

> [!note] 引理 2.1. 相位增长下界
> 设 $Q\in L^1(0,c)$, $\theta(0,\lambda)=\alpha$. 则存在只依赖于 $\alpha,c$ 的常数 $C$, 使得对 $\lambda>0$,
>
> $$
> \theta(c,\lambda)
> 	\ge c\sqrt{\lambda}-C
> 	-\frac{1}{\sqrt{\lambda}}\int_0^c|Q(s)|\,ds.
> \tag{2.33}
> $$
>
> 特别地, 当 $\lambda\to+\infty$ 时, $\theta(c,\lambda)\to+\infty$.

^prufer-growth

**证明.** 对可积的 $Q$, 用积分方程确定相位. 相位方程的右端及其对 $\theta$ 的偏导数的绝对值都不超过 $g=1+|\lambda|+|Q|$. 固定 $\lambda$, 将区间分成有限段, 使 $g$ 在每段的积分小于 $1/2$. 从每段的左端初值出发, 逐次代入积分方程. 由中值定理, 相邻两次迭代之差的最大值每步至少减半. 故迭代一致收敛, 极限满足积分方程, 从而绝对连续. 对两个解之差用同一估计即得唯一性. 逐段接续即可. 以下求导几乎处处成立.

令 $\kappa=\sqrt\lambda$. 为使 $Q=0$ 时的角速度等于 $\kappa$, 将纵坐标缩放为原来的 $\kappa$ 倍. 取 $(\cos\theta,\kappa\sin\theta)$ 的连续辐角 $\phi$, 使 $|\phi(0,\lambda)-\alpha|<\pi/2$. 两方向的内积为 $\cos^2\theta+\kappa\sin^2\theta>0$, 故由连续性, 始终有 $|\phi-\theta|<\pi/2$. 该向量绝对连续且与原点的距离至少为 $\min(1,\kappa)$, 从而局部取光滑辐角可知 $\phi$ 绝对连续. 由[[#^prufer-phase|辐角求导公式]],

$$
\phi'=\frac{\kappa\theta'}{\cos^2\theta+\kappa^2\sin^2\theta},\qquad
\sin^2\phi=\frac{\kappa^2\sin^2\theta}{\cos^2\theta+\kappa^2\sin^2\theta}.
\tag{2.34}
$$

^scaled-angle

将 $\theta'=\cos^2\theta+\kappa^2\sin^2\theta+Q\sin^2\theta$ 代入, 得

$$
\phi'=\sqrt{\lambda}+\frac{Q}{\sqrt{\lambda}}\sin^2\phi.
\tag{2.35}
$$

积分并用 $Q\sin^2\phi\ge-|Q|$, 得

$$
\phi(c,\lambda)\ge\phi(0,\lambda)+c\sqrt{\lambda}
-\frac{1}{\sqrt{\lambda}}\int_0^c|Q(s)|\,ds.
\tag{2.36}
$$

由 $\phi(0,\lambda)>\alpha-\pi/2$ 和 $\theta(c,\lambda)>\phi(c,\lambda)-\pi/2$, 可取 $C=|\alpha|+\pi$. $\square$

> [!note] 定理 2.3. 特征值存在性
> 设 $Q\in C[0,c]$. 则 $w(\lambda)=\theta(c,\lambda)$ 连续且严格递增, 并在 $\lambda\to+\infty$ 时趋于 $+\infty$. 因此对每个充分大的整数 $k$, 方程
>
> $$
> w(\lambda)=\beta+k\pi
> \tag{2.37}
> $$
>
> 恰有一个解, 可记为 $\lambda^{(k)}$. 这些解随相位整数 $k$ 增大而趋于 $+\infty$.

**证明.** 由[[#^prufer-parameter|相位单调性]]及其证明, $w$ 连续且严格递增. 由[[#^prufer-growth|相位增长下界]], 只要 $\beta+k\pi>w(0)$, 介值定理便给出唯一的正解. 若这些解有共同上界 $B$, 就有 $\beta+k\pi\le w(B)$, 与 $k$ 可以任意大矛盾. 解随 $k$ 严格递增, 故趋于正无穷. $\square$

水平 $\beta+k\pi=w(0)$ 对应零特征值, 更低的水平若能达到, 则对应负特征值. 例如在标准形中, 若 $Q=0$ 且两端取 Neumann 条件, $\alpha=\beta=\pi/2$, 常数解的相位恒为 $\pi/2$, 此时 $k=0$ 对应 $\lambda_1=0$. 可见相位整数 $k$ 未必等于从 $1$ 开始的谱序号.

> [!note] 推论 2.2. 结点计数
> 若 $\lambda+Q(s)>0$ 在 $[0,c]$ 上成立, 则 $\theta(s,\lambda)$ 关于 $s$ 严格递增. 若又有 $\theta(0,\lambda)=0$, $\theta(c,\lambda)=k\pi$, $k$ 为正整数, 则相应特征函数在 $(0,c)$ 内恰有 $k-1$ 个零点.

**证明.** 当 $\lambda+Q>0$ 时, $\theta'=\cos^2\theta+(\lambda+Q)\sin^2\theta>0$, 故 $\theta$ 严格递增. $\varphi=0$ 等价于 $\theta\in\pi\mathbb Z$. 在开区间内, 相位恰好经过 $\pi,2\pi,\dots,(k-1)\pi$ 各一次, 故有 $k-1$ 个零点. $\square$

> [!example] 例 2.3. 相位在竖直方向仍有定义
> 取 $Q=-1$, $\lambda=1$. 解 $\varphi\equiv1$ 对应 $\theta\equiv\pi/2$. 比值 $\varphi/\varphi'$ 无处有定义, 但向量 $(\varphi',\varphi)=(0,1)$ 始终向上, 相位方程也给出 $\theta'=0$. 这说的是相位不随 $s$ 改变. 若固定左端角而增大 $\lambda$, 右端相位仍严格增大.

即使 $\lambda+Q$ 变号, 在 $\theta=k\pi$ 处仍有 $\theta'=1$. 给定两端相位后, 要数内部零点, 只需知道相位在这些水平上的穿越方向.

[[完备性与Fourier收敛#^dirichlet-oscillation|第 7 章的振荡定理]]直接在原变量中取 $(pu',u)$ 的辐角, 只需 $p\in C^1$, $q,r$ 连续且 $p,r>0$. 两端取 Dirichlet 条件时, 从左端角 $0$ 出发, 第 $n$ 个特征值对应右端角 $n\pi$, 包括可能的负特征值和零特征值. [[特征值渐近与Weyl公式#^moving-end-phase-index|第 9 章]]进一步证明: 固定左端条件后, 右端取 Dirichlet 条件 ($\beta=0$) 时 $k=n$, 取 Robin 条件 ($0<\beta<\pi$) 时 $k=n-1$.

## 2.3 习题

##### 习题 2.1

[[#习题 2.1 的解答|查看解答]]

**[基础]** 当 $p=r=1$, $q=0$ 时, 计算 Liouville 变换中的 $s$ 与 $c$, 并验证标准形就是原方程.

##### 习题 2.2

[[#习题 2.2 的解答|查看解答]]

**[基础]** 在 $0<x<1$ 上取 $p=1$, $r=x^2$, 令 $s(0)=0$, 求 $s(x)$.

##### 习题 2.3

[[#习题 2.3 的解答|查看解答]]

**[主线]** 设 $\tau=s'(x)$, $F(s)=f(x(s))$. 利用 $A=f'/\tau$ 证明 $A'/(f\tau)=F''/F$.

##### 习题 2.4

[[#习题 2.4 的解答|查看解答]]

**[主线]** 沿用[[#习题 2.2|习题 2.2]]的换元, 取 $q=0$, 计算 $F(s)$ 与 $Q(s)$, 并写出标准形.

##### 习题 2.5

[[#习题 2.5 的解答|查看解答]]

**[拓展]** 对 Legendre 方程 $-((1-x^2)y')'=\lambda y$, $x\in(-1,1)$, 取 $s(0)=0$, 计算 $s(x)$, $F(s)$ 和 $Q(s)$, 并说明为什么变换后的势在 $s=\pm\pi/2$ 发散.

##### 习题 2.6

[[#习题 2.6 的解答|查看解答]]

**[主线]** 由 $\varphi=\rho\sin\theta$, $\varphi'=\rho\cos\theta$ 推导 $\theta'=\cos^2\theta+[\lambda+Q(s)]\sin^2\theta$.

##### 习题 2.7

[[#习题 2.7 的解答|查看解答]]

**[主线]** 对非零实解, 证明边界条件 $z(c)\cos\beta-z'(c)\sin\beta=0$ 等价于 $\theta(c)=\beta+k\pi$, $k\in\mathbb Z$.

##### 习题 2.8

[[#习题 2.8 的解答|查看解答]]

**[主线]** 对 $Q\equiv0$, $[0,c]=[0,\pi]$, 取两端 Dirichlet 条件及 $\theta(0,\lambda)=0$. 对 $\lambda>0$ 写出连续相位 $\theta(s,\lambda)$, 求首个特征值, 并说明 $\lambda\le0$ 被排除.

##### 习题 2.9

[[#习题 2.9 的解答|查看解答]]

**[拓展]** 设 $\lambda>0$, $Q\in C[0,c]$, $\theta(0,\lambda)=\alpha$ 固定. 取 $(\cos\theta,\sqrt{\lambda}\sin\theta)$ 的连续辐角 $\phi$, 使 $|\phi(0)-\alpha|<\pi/2$. 验证 $\phi'=\sqrt{\lambda}+(Q/\sqrt{\lambda})\sin^2\phi$, 并用它证明当 $\lambda\to+\infty$ 时 $\theta(c,\lambda)\to+\infty$.

本节各题均可跳转到本页末的[[#习题解答|习题解答]].

### 习题提示

[[#习题 2.3|2.3]] 对 $F(s(x))=f(x)$ 求导, 注意自变量的变化.

[[#习题 2.4|2.4]] 由 $x=\sqrt{2s}$ 写出 $F$, 再求 $F''/F$.

[[#习题 2.5|2.5]] 由 $x=\sin s$ 得 $F=\sqrt{\cos s}$, 可先求 $F'/F$.

[[#习题 2.8|2.8]] 取 $\sqrt\lambda\cos(\sqrt\lambda s)+i\sin(\sqrt\lambda s)$ 从零角出发的连续辐角, 再用分部积分检查非正参数.

[[#习题 2.9|2.9]] 用两方向的内积控制 $\phi-\theta$, 再积分估计 $\phi$ 的增量.

## 本章小结

正则情形下, Liouville 变换保持带权内积和边界配对. 零点次序不变, 端点的导数条件却可能改变. 固定左端角后, 右端相位随谱参数严格递增且向上无界, 因而每个充分高的相位水平恰好给出一个特征值. 沿空间变量计数时, 解的零点对应相位穿过整数倍 $\pi$.

## 标准参考与延伸阅读

参阅 [[Zettl参考映射|Zettl]] 第 4.5 节定理 4.5.1–4.5.3 (Prüfer 变换与相位方程), 第 4.6 节 (分离条件下的特征值与结点计数) 及第 3.2 节 (特征值的超越方程).

## 习题解答

#### 习题 2.1 的解答

[[#习题 2.1|返回题目]]

**[基础]** 在 $[a,b]$ 上有 $s=x-a$, $c=b-a$, $F=1$, $Q=0$. 故 $z(s)=y(a+s)$ 满足 $z''+\lambda z=0$, 只是平移了坐标原点.

#### 习题 2.2 的解答

[[#习题 2.2|返回题目]]

**[基础]** 因 $x>0$, 有 $s'(x)=\sqrt{x^2}=x$. 由 $s(0)=0$ 得 $s=\int_0^x t\,dt=x^2/2$, $c=1/2$. 若再改用 $2s=x^2$ 作自变量, 标准形中的谱参数也要变成 $\lambda/4$.

#### 习题 2.3 的解答

[[#习题 2.3|返回题目]]

**[主线]** 对 $F(s(x))=f(x)$ 关于 $x$ 求导, 得 $F'(s(x))\tau(x)=f'(x)$, 即 $F'(s(x))=A(x)$. 再求一次导数, 得 $F''(s(x))\tau(x)=A'(x)$. 因此

$$
\frac{F''(s(x))}{F(s(x))}=\frac{A'(x)}{f(x)\tau(x)}.
$$

#### 习题 2.4 的解答

[[#习题 2.4|返回题目]]

**[主线]** 由 $s=x^2/2$ 得 $x=\sqrt{2s}$, 故 $F(s)=(x^2)^{1/4}=(2s)^{1/4}$. 对 $s$ 求导得

$$
F'(s)=\frac12(2s)^{-3/4},\qquad F''(s)=-\frac34(2s)^{-7/4}.
$$

于是 $Q=-F''/F=\tfrac34(2s)^{-2}=3/(16s^2)$, 标准形为

$$
z''+\left(\lambda+\frac{3}{16s^2}\right)z=0,\qquad 0<s<1/2.
$$

#### 习题 2.5 的解答

[[#习题 2.5|返回题目]]

**[拓展]** 由 $s'(x)=1/\sqrt{1-x^2}$ 和 $s(0)=0$ 得 $s=\arcsin x$, 故 $x=\sin s$. 在 $-\pi/2<s<\pi/2$ 内 $\cos s>0$, 所以 $F(s)=(1-x^2)^{1/4}=\sqrt{\cos s}$. 于是

$$
F'=-\frac{\sin s}{2\sqrt{\cos s}},\qquad
F''=-\frac12\sqrt{\cos s}-\frac{\sin^2s}{4(\cos s)^{3/2}}.
$$

因 $q=0$, 有 $Q(s)=-F''(s)/F(s)=\tfrac12+\tfrac14\tan^2s$. 当 $s\to\pm\pi/2$ 时, $\cos s\to0$ 而 $\sin^2s\to1$, 故 $Q(s)\to+\infty$. 这对应于 $p=1-x^2$ 在 $x=\pm1$ 处退化.

#### 习题 2.6 的解答

[[#习题 2.6|返回题目]]

**[主线]** 令 $X=\varphi'=\rho\cos\theta$, $Y=\varphi=\rho\sin\theta$. 对两式求导, 交叉相减得到 $XY'-YX'=\rho^2\theta'$. 由 $\rho>0$ 及 $\varphi''=-(\lambda+Q)\varphi$ 得

$$
\theta'=\frac{\varphi'^2-\varphi\varphi''}{\varphi'^2+\varphi^2}
=\cos^2\theta+(\lambda+Q)\sin^2\theta.
$$

这里没有除以 $\varphi'$, 所以在竖直方向公式仍成立.

#### 习题 2.7 的解答

[[#习题 2.7|返回题目]]

**[主线]** 由 $z=\rho\sin\theta$, $z'=\rho\cos\theta$ 得

$$
z(c)\cos\beta-z'(c)\sin\beta=\rho(c)\sin(\theta(c)-\beta).
$$

因 $\rho(c)>0$, 左端为零当且仅当 $\theta(c)=\beta+k\pi$, $k\in\mathbb Z$.

#### 习题 2.8 的解答

[[#习题 2.8|返回题目]]

**[主线]** 当 $\lambda>0$ 时, 令 $\kappa=\sqrt\lambda$. 取 $z(s)=\sin(\kappa s)$, 则 $z(0)=0$, $z'(0)>0$. 从零角出发的连续相位为

$$
\theta(s,\lambda)=\operatorname{Arg}_{\mathrm{cont}}
\bigl(\kappa\cos(\kappa s)+i\sin(\kappa s)\bigr),\qquad \theta(0,\lambda)=0.
$$

在 $\cos(\kappa s)=0$ 处须连续取角, 不能只用反正切的主值. 右端条件 $\sin(\kappa\pi)=0$ 要求 $\kappa$ 为正整数, 故正特征值为 $1,4,9,\ldots$.

两端的零值条件还给出 $\lambda\int_0^\pi|z|^2\,ds=\int_0^\pi|z'|^2\,ds\ge0$. 若 $\lambda=0$, 则 $z$ 为常数, 只能恒为零. 因而没有非正特征值, $\lambda_1=1$.

#### 习题 2.9 的解答

[[#习题 2.9|返回题目]]

**[拓展]** 令 $X=\cos\theta$, $Y=\sqrt\lambda\sin\theta$, $S=X^2+Y^2>0$. 由 $XY'-YX'=\sqrt\lambda\,\theta'$ 及 $\theta'=S+Q\sin^2\theta$, 得

$$
\phi'=\frac{\sqrt\lambda\,\theta'}{S}
=\sqrt\lambda+\frac{Q}{\sqrt\lambda}\frac{Y^2}{S}
=\sqrt\lambda+\frac{Q}{\sqrt\lambda}\sin^2\phi.
$$

缩放前后两方向的内积为 $\cos^2\theta+\sqrt\lambda\sin^2\theta>0$, 由连续性, 初值所选的分支始终满足 $|\phi-\theta|<\pi/2$. 对 $\phi'$ 的表达式积分, 再用 $Q\sin^2\phi\ge-|Q|$, 得

$$
\phi(c,\lambda)\ge\phi(0,\lambda)+c\sqrt{\lambda}
-\frac{1}{\sqrt{\lambda}}\int_0^c|Q(s)|\,ds.
$$

又 $\phi(0,\lambda)>\alpha-\pi/2$, $\theta(c,\lambda)>\phi(c,\lambda)-\pi/2$, 故 $\theta(c,\lambda)\to+\infty$ ($\lambda\to+\infty$). 结合[[#^prufer-parameter|相位单调性]], 每个充分高的水平 $\beta+k\pi$ 恰好给出一个特征值.

## 相关链接

- [[特征值渐近与Weyl公式#9.2.2 常势相位的显式解|缩放相位在 Weyl 估计中的应用]]
- [[SL · 正则问题与振荡|返回第 1–3 章]]
- [[正则Sturm-Liouville问题|上一章]]
- [[Sturm比较定理与零点交错|下一章]]
