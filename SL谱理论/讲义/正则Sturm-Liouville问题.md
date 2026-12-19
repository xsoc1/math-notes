---
title: "从物理问题到正则 SL 问题"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- 正则 SL 问题
- SL 边值问题
stage_type: lecture
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\01_physics_to_sl.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
prerequisites: []
lecture_chapter: 1
---

# 第 1 章 从物理问题到正则 SL 问题

> [!info] 阅读位置
> [[SL · 正则问题与振荡|正则问题与振荡]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 从简支压杆的弯矩平衡推导屈曲方程, 引出正则 SL 问题与分离型边界条件.
>
> **基本问题.** 直杆在任何压力下都是平衡解. 在什么压力下还会出现弯曲的平衡解?

## 1.1 引言

在有限区间 $[a,b]$ 上, 给二阶线性微分方程

$$
-\frac{d}{dx}\left(p(x)\frac{dy}{dx}\right)+q(x)y=\lambda r(x)y
\tag{1.1}
$$

配上齐次边界条件, 哪些 $\lambda$ 能使它有非零解? 这是 Sturm–Liouville (SL) 理论的基本问题. 压杆屈曲, 弦振动和热传导中的谱参数可以分别表示载荷, 角频率的平方和衰减率. 一维定态 Schrödinger 方程与经典正交多项式的微分方程也有这种形式.

取最简单的情形 $p=r=1$, $q=0$. 在 $[0,L]$ 上解 $-y''=0$, 得 $y=a+bx$. 两端取 Dirichlet 条件时只剩零解, 两端取 Neumann 条件时却留下所有常数. 微分表达式相同, 核已经不同.

一般地, 在带权空间 $L^2_r(a,b)$ 中, 令

$$
Ly=-(py')'+qy,\qquad Ay=r^{-1}Ly.
$$

这样选择环境空间, 是因为 $(Ay,v)_r=\int_a^b(Ly)\bar v\,dx$. 分部积分后出现的边界项将决定哪些定义域能使 $A$ 自伴. 从这个角度看, 求解一个谱问题要做两件事: 先由模型确定系数和边界条件, 再把它们实现为 Hilbert 空间中的算子.

在本章的压杆模型中, 两端支承选出临界载荷. [[Liouville标准形#^liouville-explicit|第 2 章]]将变系数方程化为 $z''+[\lambda+Q(s)]z=0$, 用 Prüfer 相位读出右端条件; [[Sturm比较定理与零点交错#^sturm-separation|第 3 章]]比较零点. 由此得到的本征函数为什么能展开任意 $L^2_r$ 函数? 这个问题要用到[[完备性与Fourier收敛#^sl-spectral|第 7 章的谱分解]].

## 1.2 从杆的弯曲问题出发

### 1.2.1 问题描述

设均匀细杆长为 $l$, 以未变形的轴线为 $x$ 轴, 记向上的横向位移为 $y(x)$. 杆的两端简支, 即不许横向移动, 但允许转动, 支座不传递弯矩. 两端沿原轴线各受大小为 $P$ 的压力, 杆上没有横向分布载荷.

![[fig_beam.svg|490]]

**图 1.1.** 简支压杆的第一阶屈曲模态.

### 1.2.2 小挠度近似与曲率

挠曲线的曲率 $\kappa$ 是非负量. 以 $\rho$ 表示曲率半径, 则

$$
\kappa=\frac{1}{\rho}=\frac{|y''|}{\bigl(1+(y')^2\bigr)^{3/2}}.
\tag{1.2}
$$

弯矩还要区分弯曲方向. 约定 $y''<0$ 时有向曲率 $\kappa_{\mathrm b}$ 为正. 在小斜率 $|y'|\ll1$ 下, 分母近似为 $1$, 因而

$$
\kappa_{\mathrm b}=-\frac{y''}{\bigl(1+(y')^2\bigr)^{3/2}}\approx-y'',
\qquad \kappa=|\kappa_{\mathrm b}|\approx |y''|.
\tag{1.3}
$$

### 1.2.3 Euler–Bernoulli 梁的应变, 应力与弯矩

Euler–Bernoulli 梁弯曲时, 各横截面仍为平面并垂直于弯曲后的轴线. 先单看弯曲引起的伸缩. 从中性层沿截面向上量有向距离 $\eta$, 它不同于挠度 $y(x)$. 当 $\kappa_{\mathrm b}>0$ 时, 取圆心角为 $\Delta\gamma$ 的微段. 中性层长为 $\rho\Delta\gamma$, 距中性层 $\eta$ 的纤维长为 $(\rho+\eta)\Delta\gamma$, 故

$$
\varepsilon_{\mathrm b}=\frac{(\rho+\eta)\Delta\gamma-\rho\Delta\gamma}{\rho\Delta\gamma}
=\frac{\eta}{\rho}=\eta\kappa_{\mathrm b}.
\tag{1.4}
$$

反向弯曲时上侧受压, 末式仍成立. 由胡克定律, 弯曲正应力为

$$
\sigma_{\mathrm b}=E\varepsilon_{\mathrm b}=E\eta\kappa_{\mathrm b},
\tag{1.5}
$$

其中 $E$ 是杨氏模量. 取过截面形心的中性轴为矩轴. 在左段的右截面上, 上侧受拉产生顺时针弯矩, 约定为正. 面积元 $dA$ 上的力 $dF=\sigma_{\mathrm b}\,dA$ 贡献弯矩

$$
dM=\eta\,dF=\eta\sigma_{\mathrm b}\,dA.
\tag{1.6}
$$

轴向压力产生的均匀正应力对形心轴的合矩为零, 因为 $\int_A\eta\,dA=0$. 因此截面总弯矩为

$$
M=\int_A\eta\,\sigma_{\mathrm b}\,dA=E\kappa_{\mathrm b}\int_A\eta^2\,dA.
\tag{1.7}
$$

记截面对中性轴的惯性矩为

$$
I=\int_A\eta^2\,dA,
\tag{1.8}
$$

便得到弯矩与曲率的关系

$$
M=EI\kappa_{\mathrm b}.
\tag{1.9}
$$

在线性化的小挠度模型中, 它写成

$$
-EI\,y''=M.
\tag{1.10}
$$

### 1.2.4 受压杆的平衡方程

在 $x$ 处截开杆, 对左段取截面形心为矩心. 左端压力沿原轴线, 对截面形心的力矩为 $-P y(x)$. 力矩平衡给出 $M(x)=P y(x)$, 于是

$$
-EI\,y''=Py.
\tag{1.11}
$$

对常数 $EI>0$ 和压力 $P\ge0$, 取非负波数 $k$, 令

$$
k^2=\frac{P}{EI}.
\tag{1.12}
$$

平衡方程化为

$$
y''+k^2y=0.
\tag{1.13}
$$

两端简支给出

$$
y(0)=0,\qquad y(l)=0.
\tag{1.14}
$$

两端的弯矩由 $M=Py$ 自动为零. 当 $k=0$ 时, 满足两端条件的仿射函数只有零函数. 当 $k>0$ 时, 左端条件给出 $y(x)=A\sin(kx)$, 要使 $A\ne0$, 右端就要求 $\sin(kl)=0$. 故以 $\lambda=k^2$ 为谱参数时,

$$
\lambda_n=\left(\frac{n\pi}{l}\right)^2,\qquad
P_n=EI\lambda_n,\qquad n=1,2,\dots.
\tag{1.15}
$$

这里 $P_n$ 才是对应的临界压力, 挠曲线的形状由 $\sin(n\pi x/l)$ 给出.

> [!note] 注 1.1. 物理动机: 屈曲与临界载荷
> 对常刚度的简支杆, 从四阶平衡方程 $EIy''''+Py''=0$ 出发也能得到同一结果. 积分两次得 $EIy''+Py=C_0+C_1x$. 两端的位移与弯矩都为零, 即 $y(0)=y(l)=y''(0)=y''(l)=0$, 故右边的仿射函数两端为零, 只能恒为零. 当 $0\le P<P_1$ 时只有直杆平衡解. 在 $P_1=\pi^2EI/l^2$ 处首次出现非零挠度解, 这就是线性模型给出的屈曲临界载荷.

### 1.2.5 从常系数到变系数: SL 问题

若抗弯刚度随位置改变, 同一力矩平衡给出 $-y''=P(EI)^{-1}y$, 刚度的倒数成了载荷的权. 对变张力的弦, 张力则出现在导数项中 (见[[#习题 1.4|习题 1.4]]). 两种情形都可以写成

$$
-(py')'+qy=\lambda ry.
\tag{1.16}
$$

等价地, $(py')'+(\lambda r-q)y=0$. 特别地, $p=r=1$ 时有 $y''+(\lambda-q)y=0$. 与[[Liouville标准形#^liouville-explicit|第 2 章的标准形]] $z''+[\lambda+Q(s)]z=0$ 对照, 此时 $s=x-a$, $Q(s)=-q(x(s))$.

## 1.3 正则 Sturm–Liouville 问题

### 1.3.1 方程与边界条件

> [!note] 定义 1.1. 正则 SL 问题
> 在有限区间 $[a,b]$ 上给定实系数 $p\in C^1[a,b]$, $q,r\in C[a,b]$, 且 $p,r$ 在闭区间上处处为正. 给定实数 $K,L,M,N$. **正则 Sturm–Liouville 问题**是求 $\lambda\in\mathbb C$ 与非零经典解 $y\in C^2[a,b]$, 使得
>
> $$
> -\bigl(p(x)y'(x)\bigr)'+q(x)y(x)=\lambda r(x)y(x),
> \qquad x\in(a,b),
> \tag{1.17}
> $$
>
> 且在两端满足**分离型边界条件** (Separated Boundary Conditions):
>
> $$
> K y(a)-L y'(a)=0,\qquad M y(b)+N y'(b)=0,
> \tag{1.18}
> $$
>
> 其中每个端点的两个系数不同时为零, 即
>
> $$
> K^2+L^2>0,\qquad M^2+N^2>0.
> \tag{1.19}
> $$
>
> 使上述问题有非零解的 $\lambda$ 称为**特征值** (Eigenvalue), 对应的非零解 $y$ 称为**特征函数** (Eigenfunction, 或本征函数).

^regular-separated

> [!note] 注 1.2. 分离条件的角度表示
> 分别将两个端点的系数归一化. 令
>
> $$
> \cos\alpha=\frac{K}{\sqrt{K^2+L^2}},\qquad
> \sin\alpha=\frac{L}{\sqrt{K^2+L^2}},
> \tag{1.20}
> $$
>
> 以及
>
> $$
> \cos\beta=\frac{M}{\sqrt{M^2+N^2}},\qquad
> \sin\beta=-\frac{N}{\sqrt{M^2+N^2}},
> \tag{1.21}
> $$
>
> 则边界条件等价于
>
> $$
> y(a)\cos\alpha-y'(a)\sin\alpha=0,
> \qquad
> y(b)\cos\beta-y'(b)\sin\beta=0.
> \tag{1.22}
> $$
> 同一端点的两个系数同时变号不改变条件, 故边界角只需确定到模 $\pi$. 例如可取 $\alpha,\beta\in[0,\pi)$, 也可取 $\alpha\in[0,\pi)$, $\beta\in(0,\pi]$. 若改用通量 $py'$ 代替 $y'$, 须将上式中导数的系数分别除以 $p(a)$ 和 $p(b)$. 将所得的两对系数重新归一化, 即得[[特征值渐近与Weyl公式#^bc-original|第 9 章按通量定义的边界角]]. 换到新变量时, [[Liouville标准形#2.2.2 边界条件变成角度方程|相位的端点条件]]也要相应改变.

> [!note] 注 1.3. 物理动机: 边界条件的含义
> 以小振幅弦振动为例, $p$ 是张力, $py'$ 表示张力的横向分量.
> - **固定端** (Dirichlet): $y=0$, 端点位移为零. 在热传导中这对应给定零温度.
> - **自由端** (Neumann): $py'=0$, 即 $y'=0$. 在热传导中这对应绝热端.
> - **弹性支撑** (Robin): 若两端各接一根弹簧, 两端的外法向相反, 故[[自伴边界条件与Hilbert空间框架#^robin-convention|边界条件]]为 $(py')(a)=h_a y(a)$, $(py')(b)=-h_b y(b)$, 其中 $h_a,h_b$ 为弹簧刚度.
> - **周期条件**: $y(a)=y(b)$, $(py')(a)=(py')(b)$ 把两端连在一起, 不属于分离条件. 只有当 $p(a)=p(b)$ 时, 通量相等才可等价地写成 $y'(a)=y'(b)$.
>
> 振动方程中, 正特征值 $\lambda$ 对应角频率 $\sqrt\lambda$, 零特征值对应零频率. [[特征函数正交性与广义Fourier级数#^sl-simple-separated|特征值实性与不同特征值的模态正交性]]来自分部积分. 对于有唯一静态响应的保守弦, 交换施力点和测量点不改变位移响应, 这就是[[Green函数预解式与紧性#^green-formula|Green 核的对称性]]所表达的互易性 (Reciprocity).

### 1.3.2 例子

> [!example] 例 1.1. Dirichlet 问题
> 取 $[0,l]$, $p=r=1$, $q=0$, 两端都令位移为零:
>
> $$
> -y''=\lambda y,\qquad y(0)=y(l)=0.
> \tag{1.23}
> $$
>
> 分部积分得 $\lambda\int_0^l |y|^2\,dx=\int_0^l |y'|^2\,dx$. 若右边为零, 则 $y$ 是常数, 两端为零迫使 $y\equiv0$. 故 $\lambda>0$, 由[[#1.2.4 受压杆的平衡方程|压杆的计算]]知
>
> $$
> \lambda_n=\left(\frac{n\pi}{l}\right)^2,\qquad n=1,2,\dots,
> \tag{1.24}
> $$
>
> 相应的特征函数可取
>
> $$
> y_n(x)=\sin\frac{n\pi x}{l}.
> \tag{1.25}
> $$
>
> 用积化和差公式积分可知, 这些函数在 $[0,l]$ 上关于权 $1$ 两两正交.

> [!example] 例 1.2. 自由端的零模态
> 在 $[0,\pi]$ 上取 Neumann 条件:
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
> 自然频率 $k$ 从 $0$ 起, 谱序号 $n=k+1$ 从 $1$ 起. 两个例子中的微分表达式相同, 不同的是端点是否允许非零常数解.

> [!note] 定理 1.1. 实分离条件下的经典特征值为实数
> 在本章的[[#^regular-separated|正则假设]]与实分离边界条件下, 每个特征值 $\lambda$ 都是实数.

**证明.** 将方程乘以 $\overline y$ 后分部积分, 得

$$
\lambda\int_a^b r|y|^2\,dx
	=\int_a^b(p|y'|^2+q|y|^2)\,dx-[py'\overline y]_a^b.
$$

每个端点或者 $y=0$, 或者 $y'=hy$ 且 $h$ 为实数. 因而 $py'\overline y$ 或为零, 或为 $ph|y|^2$, 右边为实数. 由 $r>0$ 和 $y\not\equiv0$ 知左边的积分严格为正, 所以 $\lambda$ 为实数. $\square$

实性不保证非负性. 例如在自由端的例子中把 $q=0$ 改成 $q=-1$, 常数特征函数的特征值就从 $0$ 变为 $-1$.

## 1.4 习题

##### 习题 1.1

[[#习题 1.1 的解答|查看解答]]

**[基础]** 设 $k\ge0$. 证明简支压杆问题 $y''+k^2y=0$, $y(0)=y(l)=0$ 有非零解当且仅当 $k=n\pi/l$ ($n=1,2,\ldots$), 并写出对应的挠曲线形状.

##### 习题 1.2

[[#习题 1.2 的解答|查看解答]]

**[基础]** 用截面惯性矩的量纲说明 $EIy''$ 与弯矩同量纲.

##### 习题 1.3

[[#习题 1.3 的解答|查看解答]]

**[基础]** 写出精确曲率公式, 并说明小挠度近似何时失效.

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

简支条件从所有压力中选出允许非零挠度的临界载荷. 对同一个 $-y''$, 两端固定时最低特征值为正, 两端自由时则有常数零模态. 对一般正则 SL 方程, 实分离条件使分部积分的边界项为实数, 从而保证特征值为实数.

## 标准参考与延伸阅读

- [[Zettl参考映射#^src-zettl|A. Zettl]], *Sturm–Liouville Theory*, AMS, 2005, Ch. 1 §1.2–§1.5, Ch. 2 §2.2–§2.5: 一阶系统与标量方程解的存在唯一性, 端点延拓, 对数据的连续与可微依赖.
- A. Zettl, Ch. 3 §3.1, Ch. 4 §4.1: 正则 SL 问题与边界条件的标准框架. 本书[[自伴边界条件与Hilbert空间框架#^lagrange-boundary|第 5 章]]讨论边界形式, [[Green函数预解式与紧性#^sl-self-adjoint|第 6 章]]证明自伴性.
- 各章与 Zettl 专著的对应关系见[[Zettl参考映射|参考文献与 Zettl 章节对照]].

## 习题解答

#### 习题 1.1 的解答

[[#习题 1.1|返回题目]]

**[基础]** 当 $k=0$ 时, $y$ 是仿射函数, 两端为零便恒为零. 当 $k>0$ 时, 通解为

$$
y(x)=A\sin(kx)+B\cos(kx).
$$

由 $y(0)=0$ 得 $B=0$, 由 $y(l)=0$ 得 $A\sin(kl)=0$. 故有非零解当且仅当 $k=n\pi/l$, $n=1,2,\ldots$. 对应的挠曲线为 $y_n(x)=A\sin(n\pi x/l)$, $A\ne0$.

#### 习题 1.2 的解答

[[#习题 1.2|返回题目]]

**[基础]** $I=\int_A\eta^2\,dA$ 中的 $\eta^2$ 与 $dA$ 都有面积量纲, 故 $I$ 的量纲是 $[\text{长度}]^4$. $E$ 的量纲是 $[\text{力}]/[\text{长度}]^2$, $y''$ 的量纲是 $[\text{长度}]^{-1}$. 相乘得到 $[\text{力}]\cdot[\text{长度}]$, 与弯矩相同.

#### 习题 1.3 的解答

[[#习题 1.3|返回题目]]

**[基础]** 精确曲率为

$$
\kappa=\frac{|y''|}{(1+(y')^2)^{3/2}}.
$$

近似 $\kappa\approx|y''|$ 依赖于 $|y'|\ll1$. 例如在 $|y'|=1$ 处, 分母已是 $2\sqrt2$. 即使挠度小, 若斜率不小, 也不能一般地把分母换成 $1$.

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

在其余物理参数不变时, 均匀压杆的临界压力 $P_n=EI\lambda_n$ 也按 $L^{-2}$ 缩放, 而均匀弦的角频率与 $\sqrt{\lambda_n}$ 成正比, 按 $L^{-1}$ 缩放.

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
\int_0^\pi\cos(mx)\cos(nx)\,dx
=\frac12\int_0^\pi\bigl[\cos((m-n)x)+\cos((m+n)x)\bigr]\,dx=0,
$$

因为 $m-n$ 和 $m+n$ 都是非零整数.

#### 习题 1.7 的解答

[[#习题 1.7|返回题目]]

**[主线]** 在 $x=a$ 处, 向量 $(u(a),(pu')(a))$ 与 $(v(a),(pv')(a))$ 都满足 $K\xi_1-L\xi_2=0$. 因 $(K,L)\ne(0,0)$, 其解空间是一维的, 故两向量线性相关, 即

$$
[u,v](a)=u(a)(pv')(a)-(pu')(a)v(a)=0.
$$

同理, 在 $x=b$ 处用 $M\xi_1+N\xi_2=0$ 得

$$
[u,v](b)=u(b)(pv')(b)-(pu')(b)v(b)=0.
$$

两式相减即得 $[u,v](b)-[u,v](a)=0$.

实系数的边界条件对 $\bar v$ 也成立. 将 $v$ 换成 $\bar v$, 就得到[[自伴边界条件与Hilbert空间框架#^lagrange-boundary|第 5 章的边界形式]]在每一端都为零. [[Green函数预解式与紧性#6.4 一个实满射点足以证明自伴|第 6 章]]再用实满射点判据证明自伴性.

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
