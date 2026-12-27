---
title: "从物理问题到正则 SL 问题"
date: '2026-12-27'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- 正则 SL 问题
- SL 边值问题
stage_type: lecture
status: audited
prerequisites: []
lecture_chapter: 1
optional_reading:
  - "[[正则Sturm-Liouville问题#^column-model|1.2 压杆的临界载荷]]"
---

# 第 1 章 从物理问题到正则 SL 问题

> [!info] 阅读位置
> [[SL · 正则问题与振荡|正则问题与振荡]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 从弦的振动和压杆的屈曲读出权与边界条件, 看它们怎样决定允许的频率和载荷.
>
> **基本问题.** 固定两端的弦有哪些振型? 若改用多项式逼近弦的位形, 怎样让两端仍然固定?

## 1.1 弦的频率与位形的逼近

设一根弦在 $[a,b]$ 上张紧, 线密度 $r>0$ 连续, 平衡张力 $p>0$ 连续可微. 假定轴向力已平衡, 忽略阻尼, 只考虑小斜率的横向振动 $u(x,t)$. 在线性近似下, 张力的横向分量为 $p u_x$. 若单位长度还受弹性恢复力 $-qu$ ($q\ge0$ 连续), 对任一弦段用牛顿第二定律得

$$
\int_c^d r u_{tt}\,dx=[p u_x]_c^d-\int_c^d qu\,dx,\qquad a\le c<d\le b.
$$

对光滑位移, 由弦段的任意性得 $r u_{tt}=(p u_x)_x-qu$. 取 $u(x,t)=y(x)\cos(\omega t)$, 令 $\lambda=\omega^2$, 便得到 Sturm–Liouville (SL) 方程

$$
-\frac{d}{dx}\left(p(x)\frac{dy}{dx}\right)+q(x)y=\lambda r(x)y.
\tag{1.1}
$$

给定两端的支承方式, 哪些 $\lambda$ 允许非零振型 $y$? 在热传导中, 同样的谱参数可以表示衰减率, 在压杆问题中则可以表示载荷.

**为什么用线密度作权?** 弦的动能为 $\tfrac12\int_a^b r|u_t|^2\,dx$. 先对光滑函数记 $Ly=-(py')'+qy$, $Ay=r^{-1}Ly$. 在 $L^2_r(a,b)$ 中分部积分, 得

$$
(Ay,v)_r=\int_a^b (p y'\overline{v'}+qy\bar v)\,dx-[py'\bar v]_a^b.
\tag{1.2}
$$

这里内积的权恰好消去了 $A$ 中的 $r^{-1}$. 先取 $q=0$. 若两端固定 ($y=0$) 或两端自由 ($py'=0$), 取 $v=y$ 时边界项消失. 对非零振型就有

$$
\lambda=\frac{\int_a^b p|y'|^2\,dx}{\int_a^b r|y|^2\,dx}.
\tag{1.3}
$$

^eq-string-quotient

分子为零恰好要求 $y$ 是常数. 因此两端固定时每个特征值都为正, 两端自由时则容许整根弦平移的零模态. 由[[完备性与Fourier收敛#^sl-spectral|正则 SL 谱定理 7.2]], 任意 $L^2_r$ 位形都可按振型展开. 若不用振型而用多项式, 平方平均误差很小的位形还会在两端固定吗?

^string-correction

**用多项式逼近时怎样保持端点条件?** 设 $f\in C[a,b]$, $f(a)=f(b)=0$. 用多项式 $v$ 逼近 $f$ 时, 可减去连接 $v$ 两个端点的直线. 记 $\tau=(x-a)/(b-a)$, 取

$$
w(x)=v(x)-(1-\tau)v(a)-\tau v(b).
\tag{1.4}
$$

^eq-string-fix

于是 $w(a)=w(b)=0$. 两个端点的误差都不超过 $\|v-f\|_\infty$, 而 $1-\tau,\tau$ 是非负的且和为 $1$, 故

$$
\|w-f\|_\infty\le\|v-f\|_\infty+\max\{|v(a)|,|v(b)|\}\le 2\|v-f\|_\infty.
\tag{1.5}
$$

若只控制平方平均误差, 同一修正却可能破坏收敛. 取 $f=0$, $v_j(x)=\tau^j$ ($j=1,2,\ldots$). 直接积分得

$$
\begin{gathered}
\|v_j\|_2^2=\frac{b-a}{2j+1}\longrightarrow0,\\
w_j(x)=\tau^j-\tau\longrightarrow -\tau\\
\text{于 } L^2(a,b).
\end{gathered}
\tag{1.6}
$$

因为 $v_j(b)=1$, 被减去的直线始终不变. 由 $r$ 的正下界和有限上界, 换成带权 $L^2_r$ 范数, 这两个极限也不变.

**若控制弦的弹性能呢?** 取 $p=1$, $q=0$, 设 $f$ 绝对连续且 $f'\in L^2(a,b)$, 仍有 $f(a)=f(b)=0$. 以下计算也允许 $v$ 是任意绝对连续且 $v'\in L^2(a,b)$ 的函数. 记 $e=v-f$. 式 [[#^eq-string-fix|(1.4)]] 减去的直线斜率恰好是 $e'$ 的平均值:

$$
d=\frac{e(b)-e(a)}{b-a}=\frac1{b-a}\int_a^b e'(x)\,dx .
$$

于是 $(w-f)'=e'-d$ 与常数正交. 勾股等式给出

$$
\begin{gathered}
\|(w-f)'\|_2^2\\
=\|e'\|_2^2-\frac{|e(b)-e(a)|^2}{b-a}.
\end{gathered}
\tag{1.7}
$$

^eq-string-energy

修正只扣去平均斜率的能量. 又因 $(w-f)(a)=0$, 从 $a$ 积分并用 Cauchy–Schwarz 不等式得 $\|w-f\|_\infty\le\sqrt{b-a}\,\|(w-f)'\|_2$. 所以只要 $v'$ 在 $L^2$ 中趋于 $f'$, 修正后的位形就一致趋于 $f$, 导数也在 $L^2$ 中趋于 $f'$. 这正是[[自伴边界条件与Hilbert空间框架#^weak-derivative|定义 5.1]] 中 $H^1$ 范数下的收敛.

同一条直线在后面还会出现. 在 $[-1,1]$ 上, 式 [[边界条件与Krein模型#^krein-derivative-variance|(12.3)]] 用它解释 Krein 能量中的负边界项. 若还知道若干内点的位移, 逐段连接这些点得到的折线能把误差降到多小? 见[[谱逼近与最优子空间#^nodal-sampling|定理 19.3]].

## 1.2 * 压杆的临界载荷

^column-model

### 1.2.1 简支杆的弯曲平衡

设长为 $l$ 的均匀细直杆两端简支, 即端点不能横向移动, 但可以自由转动, 支座不传递弯矩. 两端各受沿原轴线的压力 $P\ge0$, 杆上没有横向分布载荷. 以原轴线为 $x$ 轴, 向上量挠度 $y(x)$. 直杆 $y=0$ 始终平衡. 压力多大时才会出现弯曲的平衡形状?

![[fig_beam.svg|490]]

**图 1.1.** 简支压杆的第一阶屈曲模态.

### 1.2.2 从弯矩到临界载荷

取 $y''<0$ 时有向曲率为正. 在小斜率近似下, Euler–Bernoulli 梁的弯矩与曲率满足

$$
\begin{gathered}
M=EI\kappa_{\mathrm b},\\
\kappa_{\mathrm b}=-\frac{y''}{(1+(y')^2)^{3/2}}\approx-y''.
\end{gathered}
\tag{1.8}
$$

这里 $E$ 为杨氏模量, $I=\int_A\eta^2\,dA$ 为截面惯性矩, $\eta$ 是截面内一点到中性轴的有向距离. 在 $x$ 处截开, 对左段绕截面形心取矩. 取使上侧受拉的内弯矩为正, 由平衡得 $M=Py$. 代入线性近似便有

$$
\begin{gathered}
-EI\,y''=Py,\\
y(0)=y(l)=0 .
\end{gathered}
\tag{1.9}
$$

简支端的弯矩也随端值一同消失. 若 $EI$ 为正常数, 令 $k=\sqrt{P/(EI)}$. 由两端零值条件 (习题 [[#习题 1.1|1.1]]), 非零挠度对应于

$$
\begin{gathered}
\lambda_n=k_n^2=\left(\frac{n\pi}{l}\right)^2,\\
P_n=EI\lambda_n,\\
n=1,2,\ldots .
\end{gathered}
\tag{1.10}
$$

> [!note] 注 1.1. 屈曲与临界载荷

当 $0\le P<P_1$ 时只有直杆平衡解. 在 $P_1=\pi^2EI/l^2$ 处首次出现非零挠度 $A\sin(\pi x/l)$. 线性模型确定了临界载荷和屈曲形状, 没有确定幅值 $A$.

若 $EI$ 随位置改变且始终为正, 力矩平衡仍给出 $M=Py$. 把压杆和弦的方程并列:

$$
\begin{gathered}
-y''=P(EI)^{-1}y,\\
-(py')'+qy=\omega^2 r y .
\end{gathered}
\tag{1.11}
$$

压杆以载荷 $P$ 为谱参数, 刚度的倒数作权. 弦以角频率的平方为谱参数, 线密度作权, 张力则在导数项内.

### 1.2.3 自检: 屈曲载荷与小斜率假设

^column-exercises

##### 习题 1.1

[[#习题 1.1 的解答|查看解答]]

**[基础]** 一根简支杆的中点挠度为零, 能否断定杆仍是直的? 设 $EI$ 为正常数, $k=\sqrt{P/(EI)}$. 从两端的零值条件求出所有容许非零解的 $k$ 和相应的挠曲线. 其中满足 $y(l/2)=0$ 的非零解对应的最小载荷是多少?

##### 习题 1.2

[[#习题 1.2 的解答|查看解答]]

**[基础]** 从截面惯性矩 $I$ 的积分式出发, 验证 $EIy''$ 与弯矩同量纲. 设均匀简支杆的矩形截面沿中性轴宽 $b$, 沿 $\eta$ 方向厚 $h$, 中性轴通过形心. 只考虑在给定平面内的弯曲, 保持 $E$ 不变, 并假定改变尺寸后仍为细杆. 把杆长加倍而不改变截面, 求新旧临界载荷之比. 若要在杆长加倍后维持原临界载荷, 固定宽度时应把厚度增至原来的多少倍? 保持宽厚比不变时呢?

##### 习题 1.3

[[#习题 1.3 的解答|查看解答]]

**[基础]** 设 $y_n(x)=A_n\sin(n\pi x/l)$, $A_n\in\mathbb R$. 写出精确的有向曲率, 并求曲率公式的分母在 $[0,l]$ 上一致趋于 $1$ 的充要条件. 仅有 $|A_n|/l\to0$ 够吗? 取 $A_n=\sqrt{2}\,l/(n\pi)$, 比较 $x_n=l/(4n)$ 处的 $-y_n''$ 与精确曲率.

## 1.3 正则 Sturm–Liouville 问题

### 1.3.1 方程与边界条件

一般 SL 方程允许任意连续实势 $q$. 当 $p=r=1$ 时, 方程为 $y''+(\lambda-q)y=0$. 在[[Liouville标准形#^liouville-explicit|Liouville 标准形]] $z''+[\lambda+Q(s)]z=0$ 中, 此时 $s=x-a$, $Q(s)=-q(x(s))$. 后面将用 Prüfer 相位读出右端条件, 再用[[Sturm比较定理与零点交错#^sturm-separation|分离定理]]比较零点.

> [!note] 定义 1.1. 正则 SL 问题
> 在有限区间 $[a,b]$ 上给定实系数 $p\in C^1[a,b]$, $q,r\in C[a,b]$, 且 $p,r$ 在闭区间上处处为正. 给定实数 $K,L,M,N$ (这里的 $L$ 是边界系数). **正则 Sturm–Liouville 问题**是求 $\lambda\in\mathbb C$ 与非零经典解 $y\in C^2[a,b]$, 使得
>
> $$
> \begin{gathered}
> -\bigl(p(x)y'(x)\bigr)'+q(x)y(x)\\
> =\lambda r(x)y(x),
> \qquad x\in(a,b),
> \end{gathered}
> \tag{1.12}
> $$
>
> 且满足用通量 $py'$ 表示的**分离型边界条件** (Separated Boundary Conditions):
>
> $$
> \begin{gathered}
> K y(a)-L(py')(a)=0,\\
> M y(b)+N(py')(b)=0,
> \end{gathered}
> \tag{1.13}
> $$
>
> 其中每个端点的两个系数不同时为零, 即
>
> $$
> \begin{gathered}
> K^2+L^2>0,\\
> M^2+N^2>0.
> \end{gathered}
> \tag{1.14}
> $$
>
> 使上述问题有非零解的 $\lambda$ 称为**特征值** (Eigenvalue), 对应的非零解 $y$ 称为**特征函数** (Eigenfunction, 或本征函数).

^regular-separated

> [!note] 注 1.2. 分离条件的角度表示
> 把两端都写成 $d_0y-d_1py'=0$, 左端的系数对是 $(K,L)$, 右端是 $(M,-N)$. 同一对系数乘以非零常数不改变条件. 每一对都选取符号使第二分量非负; 若它为零, 则令第一分量为正. 将选好符号的系数仍记为原来的字母. 归一化后得到唯一的 $\alpha,\beta\in[0,\pi)$:
>
> $$
> \begin{gathered}
> \cos\alpha=\frac{K}{\sqrt{K^2+L^2}},\\
> \sin\alpha=\frac{L}{\sqrt{K^2+L^2}},
> \end{gathered}
> \tag{1.15}
> $$
>
> $$
> \begin{gathered}
> \cos\beta=\frac{M}{\sqrt{M^2+N^2}},\\
> \sin\beta=-\frac{N}{\sqrt{M^2+N^2}}.
> \end{gathered}
> \tag{1.16}
> $$
>
> 分离条件就成为
>
> $$
> \begin{gathered}
> y(a)\cos\alpha\!-\!(py')(a)\sin\alpha\!=\!0,\\
> y(b)\cos\beta\!-\!(py')(b)\sin\beta\!=\!0.
> \end{gathered}
> \tag{1.17}
> $$
>
> 在端点 $e=a,b$ 分别取 $\gamma=\alpha,\beta$. 对实解, 这就是要求向量 $((py')(e),y(e))$ 落在 $(\cos\gamma,\sin\gamma)$ 张成的直线上. 当 $\gamma=0$ 时 $y(e)=0$; 否则 $(py')(e)=y(e)\cot\gamma$. [[Liouville标准形#^liouville-angles|换元时要变换这条直线]], 再读出新的角.

^flux-angles

> [!note] 注 1.3. 物理动机: 边界条件的含义
> 固定弦端要求 $y=0$ (Dirichlet), 自由端要求 $py'=0$ (Neumann). 若两个无质量的端点各接一根弹簧, 则弦对左端的横向力为 $(py')(a)$, 对右端为 $-(py')(b)$. 与弹簧的恢复力平衡得到[[自伴边界条件与Hilbert空间框架#^robin-convention|Robin 条件]]
>
> $$
> (py')(a)=h_a y(a),\qquad (py')(b)=-h_b y(b).
> $$
>
> 因此弹簧刚度 $h_a=\cot\alpha$, $h_b=-\cot\beta$. 在一般的实 Robin 条件中, $h_a,h_b$ 也可以取负值. 周期条件 $y(a)=y(b)$, $(py')(a)=(py')(b)$ 把两端连在一起, 不属于分离条件. 只有 $p(a)=p(b)$ 时, 通量相等才等价于 $y'(a)=y'(b)$.
>
> 分部积分还给出[[特征函数正交性与广义Fourier级数#^sl-simple-separated|不同特征值的振型正交]]. 静态问题若可逆, [[Green函数预解式与紧性#^green-formula|Green 核的对称性]]表示交换施力点和测量点后响应不变.

### 1.3.2 例子

> [!example] 例 1.1. Dirichlet 问题
> 取 $[a,b]=[0,l]$, $p=r=1$, $q=0$, 从 $n=1$ 起给特征值编号. 两端都令位移为零:
>
> $$
> \begin{gathered}
> -y''=\lambda y,\\
> y(0)=y(l)=0.
> \end{gathered}
> \tag{1.18}
> $$
>
> 分部积分得 $\lambda\int_0^l |y|^2\,dx=\int_0^l |y'|^2\,dx$. 若右边为零, 则 $y$ 是常数, 两端为零迫使 $y\equiv0$. 故 $\lambda>0$, 左端条件只留下 $\sin(\sqrt\lambda x)$ 的倍数, 右端要求 $\sin(\sqrt\lambda l)=0$. 所以
>
> $$
> \begin{gathered}
> \lambda_n=\left(\frac{n\pi}{l}\right)^2,\\
> n=1,2,\dots,
> \end{gathered}
> \tag{1.19}
> $$
>
> 相应的特征函数可取
>
> $$
> y_n(x)=\sin\frac{n\pi x}{l}.
> \tag{1.20}
> $$
>
> 用积化和差公式积分可知, 这些函数在 $[0,l]$ 上关于权 $1$ 两两正交.

> [!example] 例 1.2. 自由端的零模态
> 在 $[0,\pi]$ 上, 谱序号仍从 $n=1$ 起, 但自由端允许频率 $k=0$. 考察 Neumann 问题:
> $$
> -y''=\lambda y,\qquad y'(0)=y'(\pi)=0.
> $$
> 同样有 $\lambda\int_0^\pi |y|^2\,dx=\int_0^\pi |y'|^2\,dx\ge0$.
> - 当 $\lambda=0$ 时, $y=Ax+B$, 边界条件给出 $A=0$. 这次非零常数也满足条件, 所以第一特征值 $\lambda_1=0$, 对应整根弦一起平移的**零模态**.
> - 当 $\lambda=k^2$, $k>0$ 时, 左端条件只留下 $\cos(kx)$ 的倍数, 右端要求 $\sin(k\pi)=0$.
>
> 连同常数模态, 全部特征值及一组对应的特征函数为
> $$
> \lambda_{k+1}=k^2,\qquad y_{k+1}(x)=\cos(kx),\qquad k=0,1,2,\ldots.
> $$
> 因而频率 $k$ 的谱序号是 $n=k+1$. 两个例子中的微分表达式相同, 不同的是端点是否允许非零常数解.

> [!note] 定理 1.1. 实分离条件下的经典特征值为实数
> 在本章的[[#^regular-separated|正则假设]]与实分离边界条件下, 每个特征值 $\lambda$ 都是实数.

**证明.** 将方程乘以 $\overline y$ 后分部积分, 得

$$
\lambda\int_a^b r|y|^2\,dx
	=\int_a^b(p|y'|^2+q|y|^2)\,dx-[py'\overline y]_a^b.
$$

在角为 $\gamma$ 的端点, 若 $\gamma=0$ 则 $y=0$; 否则 $py'\overline y=|y|^2\cot\gamma$. 因此边界项为实数. 由 $r>0$ 和 $y\not\equiv0$ 知 $\int_a^b r|y|^2\,dx>0$, 故 $\lambda$ 为实数. $\square$

实性不保证非负性. 非零常数满足自由端条件, 代入方程后还须 $q=\lambda r$. 例如取 $q=-r$, 常数模态便对应 $\lambda=-1$.

## 1.4 习题

习题 [[#习题 1.4|1.4]]–[[#习题 1.8|1.8]] 训练弦与分离边界条件. 压杆自检题见[[#^column-exercises|§1.2.3]].

##### 习题 1.4

[[#习题 1.4 的解答|查看解答]]

**[主线]** 一维弹性体的自由振动满足 $r(x)u_{tt}=(p(x)u_x)_x-q(x)u$. 令 $u(x,t)=T(t)y(x)$ 为非零解, 分离变量并推出 SL 特征值问题 $-(py')'+qy=\lambda ry$.

##### 习题 1.5

[[#习题 1.5 的解答|查看解答]]

**[主线]** 设 $L>0$, $y$ 在 $[0,L]$ 上满足 $-y''=\lambda y$. 作尺度变换 $x=Lt$, $Y(t)=y(Lt)$, 证明 $-Y''=\lambda L^2Y$, 并说明 Dirichlet 特征值如何随区间长度缩放.

##### 习题 1.6

[[#习题 1.6 的解答|查看解答]]

**[主线]** 求 Neumann 问题 $-y''=\lambda y$, $y'(0)=y'(\pi)=0$ 的特征值与特征函数, 并验证不同特征值的特征函数正交.

##### 习题 1.7

[[#习题 1.7 的解答|查看解答]]

**[主线]** 设 $u,v$ 在 $[a,b]$ 上满足同一组分离边界条件:

$$
Ky(a)-L(py')(a)=0,\qquad My(b)+N(py')(b)=0,
$$

其中两端的系数对均非零. 记 $[u,v]=u(pv')-(pu')v$, 证明 $[u,v](b)-[u,v](a)=0$.

##### 习题 1.8

[[#习题 1.8 的解答|查看解答]]

**[基础]** 求混合边界问题 $-y''=\lambda y$, $y(0)=0$, $y'(\pi)=0$ 的特征值与特征函数.

本节各题均可跳转到本页末的[[#习题解答|习题解答]].

### 习题提示

[[#习题 1.4|1.4]] 先取 $T(t_0)\ne0$, 再取 $y(x_0)\ne0$, 避免在零点相除.

[[#习题 1.5|1.5]] 计算 $Y''(t)=L^2y''(Lt)$, 再看两端的零值条件.

[[#习题 1.6|1.6]] 先检查常数解, 再求正频率, 用积化和差公式验证正交性.

[[#习题 1.7|1.7]] 在 $x=a$ 处, 两对数据 $(u,pu')$, $(v,pv')$ 落在同一条直线上. 右端同理.

[[#习题 1.8|1.8]] 先用分部积分排除 $\lambda\le0$. 再设 $\lambda=\mu^2$, $\mu>0$, 由左端条件得 $y=A\sin(\mu x)$, 右端要求 $\cos(\mu\pi)=0$.

## 本章小结

线密度给出内积的权, 固定端与自由端的区别在于是否允许平移零模态 ($q=0$). 实分离条件使分部积分的边界项为实数, 从而保证特征值为实数. 减去端点连线不会增大斜率误差, 却可能破坏位移的平方平均收敛. 若重新分配弦的质量, 低频和高频的逼近效果会同向变化吗? 见习题 [[谱逼近与最优子空间#习题 19.6|19.6]].

## 标准参考与延伸阅读

[[Zettl参考映射#^src-zettl|A. Zettl]], *Sturm–Liouville Theory* (2005), Ch. 1 §1.2–§1.5 与 Ch. 2 §2.2–§2.5 讨论初值问题和参数依赖; Ch. 3 §3.1 与 Ch. 4 §4.1 讨论正则问题及边界条件. 本书第 5–6 章再由边界形式说明自伴性.

## 习题解答

#### 习题 1.1 的解答

[[#习题 1.1|返回题目]]

**[基础]** 当 $k=0$ 时, $y$ 是仿射函数, 两端为零便恒为零. 当 $k>0$ 时, 通解为

$$
y(x)=A\sin(kx)+B\cos(kx).
$$

由 $y(0)=0$ 得 $B=0$, 由 $y(l)=0$ 得 $A\sin(kl)=0$. 故有非零解当且仅当 $k=n\pi/l$, $n=1,2,\ldots$. 对应的挠曲线为 $y_n(x)=A\sin(n\pi x/l)$, $A\ne0$.

中点的挠度 $A\sin(n\pi/2)$ 恰在 $n$ 为偶数时为零. 因此中点读数为零并不意味着杆是直的. 满足这一条件的模态中, 第二阶模态的载荷最低, 为 $P_2=4\pi^2EI/l^2=4P_1$.

#### 习题 1.2 的解答

[[#习题 1.2|返回题目]]

**[基础]** $I=\int_A\eta^2\,dA$ 中的 $\eta^2$ 与 $dA$ 都有面积量纲, 故 $I$ 的量纲是 $[\text{长度}]^4$. $E$ 的量纲是 $[\text{力}]/[\text{长度}]^2$, $y''$ 的量纲是 $[\text{长度}]^{-1}$. 相乘得到 $[\text{力}]\cdot[\text{长度}]$, 与弯矩相同.

平行于中性轴的薄条面积为 $b\,d\eta$, 故

$$
I=b\int_{-h/2}^{h/2}\eta^2\,d\eta=\frac{bh^3}{12},\qquad
P_1=\frac{\pi^2 Ebh^3}{12l^2}.
$$

只把杆长加倍, 临界载荷降为原来的 $1/4$. 若同时把厚度增至原来的 $t$ 倍, 宽度不变时载荷比为 $t^3/4$; 保持宽厚比时宽度也增至原来的 $t$ 倍, 载荷比为 $t^4/4$. 令载荷比为 $1$, 两种情形分别得 $t=\sqrt[3]{4}$ 和 $t=\sqrt{2}$.

#### 习题 1.3 的解答

[[#习题 1.3|返回题目]]

**[基础]** 按[[#^column-model|§1.2]]的符号约定, 有向曲率为

$$
\begin{gathered}
\kappa_{\mathrm b,n}
=-\frac{y_n''}{(1+(y_n')^2)^{3/2}}\\
=\frac{(n\pi/l)^2 A_n\sin(n\pi x/l)}
{\bigl(1+(n\pi A_n/l)^2\cos^2(n\pi x/l)\bigr)^{3/2}}.
\end{gathered}
$$

分母不小于 $1$, 在 $x=0$ 达到最大值 $\bigl(1+(n\pi A_n/l)^2\bigr)^{3/2}$. 故分母一致趋于 $1$ 当且仅当 $\|y_n'\|_\infty=n\pi|A_n|/l\to0$.

取 $A_n=\sqrt{2}\,l/(n\pi)$, 则 $|A_n|/l\to0$. 但在 $x_n=l/(4n)$ 处, $n\pi x_n/l=\pi/4$, 故 $y_n'(x_n)=1$, $-y_n''(x_n)=n\pi/l$. 在这里 $-y_n''(x_n)=2\sqrt{2}\,\kappa_{\mathrm b,n}(x_n)$. 可见相对于杆长的挠度虽小, 斜率却未必小.

#### 习题 1.4 的解答

[[#习题 1.4|返回题目]]

**[主线]** 代入 $u(x,t)=T(t)y(x)$ 得

$$
r y T''=\bigl[(p y')'-q y\bigr]T.
$$

在 $y(x)T(t)\ne0$ 处有

$$
\frac{T''(t)}{T(t)}=\frac{(p y')'(x)-q(x)y(x)}{r(x)y(x)}.
$$

左端只依赖 $t$, 右端只依赖 $x$. 取 $T(t_0)\ne0$, 令 $-\lambda=T''(t_0)/T(t_0)$. 把 $t=t_0$ 代入未作除法的等式, 得到在所有 $x$ 上成立的空间方程. 再取 $y(x_0)\ne0$, 代入原等式得到时间方程. 合起来即

$$
-(p y')'+q y=\lambda r y,\qquad T''+\lambda T=0.
$$

若对 $u,u_x$ 施加与时间无关的齐次线性边界条件, 取 $t=t_0$ 即得到 $y$ 的同一组边界条件.

#### 习题 1.5 的解答

[[#习题 1.5|返回题目]]

**[主线]** 由链式法则 $Y'(t)=L y'(Lt)$, 故

$$
-Y''(t)=-L^2y''(Lt)=\lambda L^2y(Lt)=\lambda L^2Y(t).
$$

当 $L>0$ 时换元可逆, 且 $Y(0)=y(0)$, $Y(1)=y(L)$. 故 $\lambda$ 是 $[0,L]$ 上的 Dirichlet 特征值, 当且仅当 $\lambda L^2$ 是 $[0,1]$ 上的 Dirichlet 特征值. 按递增顺序有

$$
\lambda_n([0,L])=L^{-2}\lambda_n([0,1])=\frac{n^2\pi^2}{L^2}.
$$

保持其余物理参数不变, 均匀压杆的临界压力 $P_n=EI\lambda_n$ 按 $L^{-2}$ 缩放. 对 $q=0$ 且 $p,r$ 为正常数的两端固定弦, 角频率 $\omega_n=\sqrt{p/r}\,n\pi/L$ 则按 $L^{-1}$ 缩放.

#### 习题 1.6 的解答

[[#习题 1.6|返回题目]]

**[主线]** 由 Neumann 条件和分部积分, $\lambda\int_0^\pi |y|^2\,dx=\int_0^\pi|y'|^2\,dx\ge0$, 故 $\lambda\ge0$.

- 当 $\lambda=0$ 时, $y=Ax+B$, 边界条件给出 $A=0$, 留下非零常数.
- 当 $\lambda=\mu^2$, $\mu>0$ 时, 写 $y=A\cos(\mu x)+B\sin(\mu x)$. 由 $y'(0)=\mu B=0$ 得 $B=0$, 再由 $y'(\pi)=-\mu A\sin(\mu\pi)=0$ 得 $\mu$ 为正整数.

连同零频率, 可取

$$
\lambda_{k+1}=k^2,\qquad y_{k+1}(x)=\cos(kx),\qquad k=0,1,2,\dots.
$$

对不同的非负整数 $m,n$, 有

$$
\begin{gathered}
\int_0^\pi\cos(mx)\cos(nx)\,dx\\
=\frac12\int_0^\pi\bigl[\cos((m-n)x)\\
+\cos((m+n)x)\bigr]\,dx=0,
\end{gathered}
$$

因为 $m-n$ 和 $m+n$ 都是非零整数.

#### 习题 1.7 的解答

[[#习题 1.7|返回题目]]

**[主线]** 由[[#^regular-separated|分离条件]]及其[[#^flux-angles|角度表示]], 在 $x=a$ 处, 向量 $(u(a),(pu')(a))$ 与 $(v(a),(pv')(a))$ 都满足 $K\xi_1-L\xi_2=0$. 这条直线由 $(\sin\alpha,\cos\alpha)$ 张成, 故两向量线性相关, 即

$$
[u,v](a)=u(a)(pv')(a)-(pu')(a)v(a)=0.
$$

在 $x=b$ 处, $M\xi_1+N\xi_2=0$ 给出由 $(\sin\beta,\cos\beta)$ 张成的直线, 同理得

$$
[u,v](b)=u(b)(pv')(b)-(pu')(b)v(b)=0.
$$

两式相减即得 $[u,v](b)-[u,v](a)=0$.

实系数的边界条件对 $\bar v$ 也成立. 将 $v$ 换成 $\bar v$, 就得到[[自伴边界条件与Hilbert空间框架#^lagrange-boundary|第 5 章的边界形式]]在每一端都为零. [[Green函数预解式与紧性#^sl-self-adjoint|第 6 章]]再用实满射点判据证明自伴性.

#### 习题 1.8 的解答

[[#习题 1.8|返回题目]]

**[基础]** 因 $y(0)=0$ 且 $y'(\pi)=0$, 分部积分的边界项为零, 故 $\lambda\int_0^\pi|y|^2\,dx=\int_0^\pi|y'|^2\,dx$. 若右边为零, 则 $y$ 为常数, 由 $y(0)=0$ 得 $y\equiv0$. 故非零解要求 $\lambda>0$.

设 $\lambda=\mu^2$, $\mu>0$. 由 $y(0)=0$ 得 $y=A\sin(\mu x)$. 于是 $y'(\pi)=0$ 等价于 $\cos(\mu\pi)=0$ ($A\ne0$). 因此可取

$$
\lambda_{k+1}=\left(k+\frac12\right)^2,\qquad
y_{k+1}(x)=\sin\bigl((k+\tfrac12)x\bigr),\qquad k=0,1,2,\ldots.
$$

按谱序号写即 $\lambda_n=(n-\tfrac12)^2$, $n\ge1$.

## 相关链接

- [[SL · 正则问题与振荡|返回第 1–3 章]]
- [[Liouville标准形|下一章]]
