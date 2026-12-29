---
title: "特征值渐近与 Weyl 公式"
date: '2026-12-29'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- Weyl 公式
- 特征值渐近
- 特征值计数
stage_type: lecture
status: self-reviewed
prerequisites:
- '[[特征值的变分刻画与单调性]]'
lecture_chapter: 9
optional_reading:
  - "[[特征值渐近与Weyl公式#^transformed-bracket|9.2.4 注 9.3 固定端点条件后的夹逼]]"
  - "[[特征值渐近与Weyl公式#^motion-of-zeros|9.8.4 移动端点与追踪零点]]"
key_results:
  - "[[特征值渐近与Weyl公式#^phase-comparison|共同初角的相位比较]]"
  - "[[特征值渐近与Weyl公式#^adjacent-nodes|相邻振型的零点交错]]"
  - "[[特征值渐近与Weyl公式#^flux-weyl|Weyl 主项与零点分布]]"
  - "[[特征值渐近与Weyl公式#^nodal-spacing|位置和间距的误差]]"
  - "[[特征值渐近与Weyl公式#^integrable-schrodinger|可积势的 Weyl 公式]]"
  - "[[特征值渐近与Weyl公式#^eq-phase-integral|可积势的相位界]]"
  - "[[特征值渐近与Weyl公式#^integrable-cut|用有限分点确定低频谱空间]]"
  - "[[特征值渐近与Weyl公式#^fig-nodal-string|中点测量]]"
  - "[[特征值渐近与Weyl公式#^flux-phase-branches|首个相位水平]]"
  - "[[特征值渐近与Weyl公式#^one-end-interlacing|单端严格交错]]"
  - "[[特征值渐近与Weyl公式#^flat-crossing|通量与普通导数]]"
  - "[[特征值渐近与Weyl公式#^separated-oscillation|可积系数的振荡定理]]"
---

# 第 9 章 特征值渐近与 Weyl 公式

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 先在标准形下估计相位余项, 再用型域的余维控制接口造成的计数差. 在可积系数下, 用通量相位给特征值和零点编号, 由同一估计求出两种分布.
>
> **基本问题.** 固定弦的若干内点, 特征值不超过给定阈值的模态会少多少个? 高频振型的零点按什么长度分布?

> [!note] 注 9.1. 物理动机: 圆膜振动与听音辨鼓

固定圆膜的边缘, 取波速为 $1$. 角频率为 $\omega$ 的振型满足 Helmholtz 方程 $-\Delta u=\lambda u$, 其中 $\lambda=\omega^2$. 分离变量后, 径向方程化为 Bessel 方程, 允许的正频率由 Bessel 函数的正零点决定. Kac 的听音辨鼓问题问的是: 由频率谱能否唯一确定鼓面的形状?

一维弦的对应方程是 $-(py')'+qy=\lambda ry$. 当谱非负时, 角频率不超过 $\omega$ 的模态数是 $N(\omega^2)$. 本章按特征值计数, 包括可能出现的负特征值和零特征值. 我们将看到, 高频计数的首项只取决于 $\int_a^b\sqrt{r/p}\,dx$. 例如固定弦长和张力, 增大密度就会增大这个积分.

## 9.1 设定与 Liouville 标准形

### 9.1.1 正则性假设

> [!note] 定义 9.1. 正则渐近假设 (A)

设 $-\infty<a<b<+\infty$, 实系数 $p,r\in C^2[a,b]$, $q\in C[a,b]$, 且

$$
p(x)>0,\qquad r(x)>0,\qquad x\in[a,b].
\tag{9.1}
$$

^eq-positivity

边界条件取分离型自伴形式

$$
\begin{gathered}
y(a)\cos\alpha-(py')(a)\sin\alpha=0,\\
y(b)\cos\beta-(py')(b)\sin\beta=0,
\end{gathered}
\tag{9.2}
$$

^bc-original

其中 $\alpha,\beta\in[0,\pi)$. 零角表示 Dirichlet 条件. 非零角按[[自伴边界条件与Hilbert空间框架#^boundary-dictionary|原变量的通量约定]]换算: $h_a=\cot\alpha$, $h_b=-\cot\beta$.

在假设 (A) 下, 由[[完备性与Fourier收敛#^sl-spectral|正则 SL 谱定理]], 特征值都是单重实数, 满足 $\lambda_1<\lambda_2<\cdots$ 且 $\lambda_n\to+\infty$. 相应的特征函数系在 $L^2_r(a,b)$ 中完备. 为估计高频分布, 先确定变换后的区间长度.

### 9.1.2 Liouville 标准形与 Liouville 长度

沿用[[Liouville标准形#^liouville-explicit|Liouville 变换]], 令

$$
\begin{gathered}
s(x)=\int_a^x\sqrt{\frac{r(t)}{p(t)}}\,dt,\\
\ell_{\mathrm L}=s(b),\\
z(s)=F(s)y(x(s)),
\end{gathered}
\tag{9.3}
$$

^eq-liouville

其中

$$
F(s)=\bigl(p(x(s))\,r(x(s))\bigr)^{1/4}.
\tag{9.4}
$$

^eq-f

变换后的方程为

$$
\begin{gathered}
z''(s)+\bigl[\lambda+Q(s)\bigr]z(s)=0,\\
Q(s)=-\frac{q(x(s))}{r(x(s))}-\frac{F''(s)}{F(s)}.
\end{gathered}
\tag{9.5}
$$

^eq-stdform

由 [[#^eq-positivity|(9.1)]], $ds/dx=\sqrt{r/p}$ 为正且属于 $C^2[a,b]$. 所以 $s(x)$ 及其逆 $x(s)$ 都是 $C^3$ 函数, $F\in C^2[0,\ell_{\mathrm L}]$ 且处处为正. 因而 $Q\in C[0,\ell_{\mathrm L}]$, 可取

$$
\begin{gathered}
m=\min_{[0,\ell_{\mathrm L}]}Q,\\
M=\max_{[0,\ell_{\mathrm L}]}Q,\\
m\le Q(s)\le M,\quad s\in[0,\ell_{\mathrm L}].
\end{gathered}
\tag{9.6}
$$

^eq-qbounds

> [!note] 注 9.2. 归一化变量

本章采用 $s\in[0,\ell_{\mathrm L}]$. 若另令 $t=s/\ell_{\mathrm L}\in[0,1]$, $w(t)=z(\ell_{\mathrm L} t)$, 则方程变为 $w''+[\ell_{\mathrm L}^2\lambda+\ell_{\mathrm L}^2Q(\ell_{\mathrm L} t)]w=0$. 谱参数和势必须同时缩放.

> [!note] 引理 9.1. 边界条件的变换与酉等价

^liouville-operators

在假设 (A) 下, 记 $A$ 为[[自伴边界条件与Hilbert空间框架#^operator-domain|正则算子]], 取边界条件 [[#^bc-original|(9.2)]]. 映射 $U:L^2_r(a,b)\to L^2(0,\ell_{\mathrm L})$, $(Uy)(s)=F(s)y(x(s))$, 是酉算子. 变换后的两端条件为

$$
\begin{gathered}
z(0)\cos\alpha'-z'(0)\sin\alpha'=0,\\
z(\ell_{\mathrm L})\cos\beta'-z'(\ell_{\mathrm L})\sin\beta'=0.
\end{gathered}
\tag{9.7}
$$

^eq-bc-transformed

其中 $\alpha',\beta'\in[0,\pi)$ 只由原边界角及 $p,r$ 在端点的值与一阶导数决定, 与 $\lambda$ 无关. 原算子与标准形算子的酉等价具体写成

$$
\begin{aligned}
D(UAU^{-1})&=U D(A)=\{z\in H^2(0,\ell_{\mathrm L}):z\text{ 满足上述两端条件}\},\\
UAU^{-1}z&=-z''-Qz.
\end{aligned}
$$

**证明.**

先看环境空间. $s(x)$ 和 $x(s)$ 的导数都有界, 故两个方向的换元都把零测集映成零测集. 由[[Liouville标准形#^liouville-unitary|换元关系]] $F(s(x))^2s'(x)=r(x)$ 得

$$
\|Uy\|_2^2=\int_a^b F(s(x))^2 |y(x)|^2s'(x)\,dx=\|y\|_r^2.
$$

给定 $z\in L^2(0,\ell_{\mathrm L})$, 同一换元表明 $y(x)=z(s(x))/F(s(x))$ 属于 $L^2_r(a,b)$, 且 $Uy=z$. 这就证明了酉性.

再看二阶导数. 用 $\chi:I\to J$ 表示两个方向中任一方向的换元, $I,J$ 为相应的开区间. 有 $\chi\in C^2(\overline I)$, $0<d\le\chi'\le D$. 对 $u\in H^1(J)$, 在[[自伴边界条件与Hilbert空间框架#^weak-primitive|绝对连续代表的积分式]]中换元, 得

$$
u(\chi(t))-u(\chi(t_0))
=\int_{t_0}^t u'(\chi(v))\chi'(v)\,dv.
$$

因 $\|g\circ\chi\|_{L^2(I)}^2\le d^{-1}\|g\|_{L^2(J)}^2$, 取 $g=u,u'$ 便知 $u\circ\chi\in H^1(I)$. 若 $u\in H^2(J)$, 把同一结论用于 $u'$. 由于 $\chi'\in C^1(\overline I)$, 乘积 $(u'\circ\chi)\chi'$ 仍在 $H^1(I)$ 中, 故 $u\circ\chi\in H^2(I)$. 同样由乘积法则, 乘以闭区间上的 $C^2$ 函数保持 $H^2$. 将此分别用于 $U$ 中的换元 $x$ 和乘子 $F$, 以及 $U^{-1}$ 中的换元 $s$ 和乘子 $1/(F\circ s)$, 便知 $U$ 把 $H^2(a,b)$ 双射到 $H^2(0,\ell_{\mathrm L})$.

最后核对端点与算子作用. 任取 $y\in H^2(a,b)$, 令 $z=Uy$. 用[[自伴边界条件与Hilbert空间框架#^sobolev-polynomial-density|函数及其一阶导数的连续代表 (推论 5.1)]]在对应点写出

$$
y(x)=\frac{z(s)}{F(s)},\qquad (py')(x)=F(s)z'(s)-F'(s)z(s).
\tag{9.8}
$$

^eq-9-8

因此在 $e=a,b$, $\sigma=s(e)$ 处,

$$
\begin{pmatrix}y(e)\\[1mm](py')(e)\end{pmatrix}
=\begin{pmatrix}1/F(\sigma)&0\\[1mm]-F'(\sigma)&F(\sigma)\end{pmatrix}
\begin{pmatrix}z(\sigma)\\[1mm]z'(\sigma)\end{pmatrix}.
\tag{9.9}
$$

^eq-9-9

矩阵的行列式为 $1$. 由[[Liouville标准形#^liouville-angles|边界角的变换公式]], [[#^bc-original|(9.2)]] 与 [[#^eq-bc-transformed|(9.7)]] 等价, 这就确定了 $UD(A)$. 对 $y\in D(A)$, 再对通量求导, 几乎处处有 $(py')'=s'(x)(Fz''-F''z)$. 由 $F^2s'=r$ 得

$$
(UAy)(s)=-z''(s)+
\left(\frac{F''(s)}{F(s)}+\frac{q(x(s))}{r(x(s))}\right)z(s)
=-z''(s)-Q(s)z(s).
$$

因此要在新区间上比较特征值, 必须同时带上变换后的边界角. $\square$

## 9.2 Prüfer 相位的一致估计

### 9.2.1 相位方程与左端初值

固定 $\lambda\in\mathbb R$. 对 [[#^eq-stdform|(9.5)]] 满足左端条件的非零实解, 先看向量 $(z'(0),z(0))$. 它在 $(\cos\alpha',\sin\alpha')$ 张成的直线上, 所以它的辐角满足

$$
\begin{gathered}
\theta(0,\lambda)=\alpha'+k\pi,\\
k\in\mathbb Z.
\end{gathered}
\tag{9.10}
$$

^eq-9-10

撇号表示对 $s$ 求导. 振幅 $\rho$ 和连续相位 $\theta$ 来自 $(z',z)$, 而[[完备性与Fourier收敛#^dirichlet-phase-crossing|原变量的相位 (引理 7.1)]]用的是 $(py',y)$. 这里的 $z$ 对应标准形极坐标图中的解 $\varphi$, 缩放后的相位记作 $\vartheta$. 于是

$$
\begin{gathered}
z(s)=\rho(s)\sin\theta(s),\\
z'(s)=\rho(s)\cos\theta(s),\\
\rho(s)>0.
\end{gathered}
\tag{9.11}
$$

^eq-prufer

由[[Liouville标准形#^prufer-phase|标准形的相位方程]],

$$
\begin{gathered}
\theta'(s)=\cos^2\theta(s)\\
+\bigl[\lambda+Q(s)\bigr]\sin^2\theta(s),
\end{gathered}
\tag{9.12}
$$

^eq-phase-eq

将解乘以适当的非零实数, 使 $(z(0),z'(0))=(\sin\alpha',\cos\alpha')$, 并固定初值

$$
\theta(0,\lambda)=\alpha'.
\tag{9.13}
$$

^eq-theta0

这样, [[#^eq-phase-eq|(9.12)]] 和 [[#^eq-theta0|(9.13)]] 就唯一确定了 $\theta(\cdot,\lambda)$. 在假设 (A) 下, $UAU^{-1}$ 的任一特征函数 $z\in H^2$ 都满足 $z''=-(\lambda+Q)z$. 右端连续, 因而 $z$ 是经典解. 取其实部或虚部中的非零者, 经上述归一化就得到同一个左端初值解. 反过来, 这个解若满足[[#^eq-bc-transformed|右端条件]], 就属于 $UD(A)$. 故 $\lambda$ 是特征值当且仅当 $\theta(\ell_{\mathrm L},\lambda)\equiv\beta'\pmod\pi$.

### 9.2.2 缩放相位与积分估计

^phase-scaled

由[[Liouville标准形#^prufer-growth|引理 2.2]]已知当 $\lambda\to+\infty$ 时右端相位趋于无穷. 要估计它转过多少个半圈, 先看 $Q\equiv Q_0$ 的情形. 若 $\kappa=\sqrt{\lambda+Q_0}>0$, 则 $(z'/\kappa,z)$ 的导数是 $\kappa(-z,z'/\kappa)$, 所以这个向量以角速度 $\kappa$ 匀速旋转. 对一般的 $Q$, 仍作同一缩放, 就能把角速度偏离 $\kappa$ 的部分单独积分.

> [!note] 引理 9.2. 缩放相位的积分估计

^scaled-phase

设 $Q\in L^1(0,\ell_{\mathrm L})$ 为实函数, $\lambda\in\mathbb R$. 相位方程 [[#^eq-phase-eq|(9.12)]] 在初值 $\theta(0,\lambda)=\alpha'$ 下有唯一的绝对连续解. 取实常数 $Q_0$ 使 $\kappa=\sqrt{\lambda+Q_0}>0$. 将 $(\cos\theta,\kappa\sin\theta)$ 的连续辐角记作 $\vartheta$, 选取满足 $|\vartheta(0,\lambda)-\alpha'|<\pi/2$ 的分支. 则几乎处处有

$$
\vartheta'=\kappa+\frac{Q-Q_0}{\kappa}\sin^2\vartheta.
$$

记 $C_\theta=|\alpha'|+\pi$. 对一切 $s\in[0,\ell_{\mathrm L}]$ 有

$$
\begin{gathered}
|\theta(s,\lambda)-\kappa s|\le C_\theta\\
+\frac1\kappa\int_0^s |Q(u)-Q_0|\,du.
\end{gathered}
\tag{9.14}
$$

^eq-phase-integral

特别地, 若 $Q\equiv Q_0$, 则

$$
\begin{gathered}
\vartheta'(s)=\kappa,\\
\vartheta(s,\lambda)=\vartheta(0,\lambda)+\kappa s,
\end{gathered}
\tag{9.15}
$$

^eq-const-phase

因而对所有 $\kappa>0$ 都有

$$
|\theta(s,\lambda)-\kappa s|\le C_\theta.
\tag{9.16}
$$

^eq-const-bound

**证明.**

这里允许 $Q$ 仅可积. 固定 $\lambda$, 相位方程的右端及其对 $\theta$ 的偏导都由 $g=1+|\lambda|+|Q|$ 控制. 分成有限个满足 $\int_I g<1/2$ 的小区间 $I$. 在 $C(\overline I)$ 中, 将右端从该段左端积分再加上初值, 所得映射的 Lipschitz 常数至多为 $\int_I g$. 逐段接续唯一的绝对连续不动点即得解.

若从标准形的解出发, 缩放相位 $\vartheta$ 就是 $(z'/\kappa,z)$ 的辐角, 因为这个向量等于 $(\rho/\kappa)(\cos\theta,\kappa\sin\theta)$. 记

$$
\begin{gathered}
X=\cos\theta,\qquad Y=\kappa\sin\theta,\\
S=X^2+Y^2\\
\ge\min\{1,\kappa^2\}>0.
\end{gathered}
\tag{9.17}
$$

^eq-9-16

于是对一般的 $Q$,

$$
\theta'=S+(Q-Q_0)\sin^2\theta.
\tag{9.18}
$$

^eq-9-17

向量 $(X,Y)$ 绝对连续且远离原点, 在局部取光滑辐角并接续, 得到绝对连续的辐角. 由 $XY'-YX'=\kappa\theta'$, 几乎处处有

^eq-9-18

$$
\begin{gathered}
\vartheta'=\frac{\kappa\theta'}{S},\\
\sin^2\vartheta=\frac{\kappa^2\sin^2\theta}{S}.
\end{gathered}
\tag{9.19}
$$

^scaled-angle

分母 $S$ 恒正, 所以公式也适用于竖直方向 $X=0$. 代入 $\theta'$ 即得 $\vartheta$ 的微分方程, 常势时积分便得 [[#^eq-const-phase|(9.15)]].

还须控制两条连续相位相差多少. 因为两方向的内积 $\cos^2\theta+\kappa\sin^2\theta$ 恒正, 初始辐角恰有一个取值满足 $|\vartheta(0,\lambda)-\alpha'|<\pi/2$. 由连续性, 这个分支始终满足

$$
\begin{gathered}
|\vartheta(s)-\theta(s)|<\pi/2\\
(0\le s\le\ell_{\mathrm L}).
\end{gathered}
\tag{9.20}
$$

^eq-9-19

因此只需估计缩放相位的增量. 积分得

$$
\begin{gathered}
\vartheta(s)-\vartheta(0)-\kappa s\\
=\frac1\kappa\int_0^s (Q(u)-Q_0)\sin^2\vartheta(u)\,du.
\end{gathered}
$$

用 $|\vartheta(0)|\le|\alpha'|+\pi/2$ 和 $|\theta(s)-\vartheta(s)|<\pi/2$ 即得 [[#^eq-phase-integral|(9.14)]]. 常势 $Q\equiv Q_0$ 时积分为零, 便有 [[#^eq-const-bound|(9.16)]]. $\square$

### 9.2.3 右端相位的一致估计

^phase-uniform

对任意实函数 $Q\in L^1(0,\ell_{\mathrm L})$ 和 $\lambda>0$, 在 [[#^eq-phase-integral|(9.14)]] 中取 $Q_0=0$, 即 $\kappa=\sqrt\lambda$, 得

$$
\begin{gathered}
|\theta(s,\lambda)-s\sqrt\lambda|\\
\le C_\theta+\frac1{\sqrt\lambda}\int_0^s |Q(u)|\,du\\
(0\le s\le\ell_{\mathrm L}).
\end{gathered}
$$

特别地, 当 $\lambda\ge1$ 时,

$$
\begin{gathered}
\bigl|\theta(\ell_{\mathrm L},\lambda)-\ell_{\mathrm L}\sqrt\lambda\bigr| \le C_1,\\
C_1:=C_\theta+\|Q\|_{L^1(0,\ell_{\mathrm L})}.
\end{gathered}
\tag{9.21}
$$

^eq-main-estimate

在假设 (A) 下, 由 [[#^eq-qbounds|(9.6)]] 有 $\|Q\|_{L^1(0,\ell_{\mathrm L})}\le\ell_{\mathrm L}\max\{|m|,|M|\}$, 常势时取等号. 当 $\lambda\to+\infty$ 时, 缩放相位的增量 $\vartheta(s)-\vartheta(0)$ 与 $s\sqrt\lambda$ 之差一致趋于零. 换回 $\theta$ 后, 即使 $\alpha'=0$, 右端误差也未必趋于零, 见习题 [[#习题 9.1|9.1]].

这里的可积性指标准形中的 $Q$ 可积. 若只知原方程的 $1/p,q,r$ 可积, [[#^eq-stdform|(9.5)]] 中的 $F''$ 未必存在. 在假设 (A) 下, 可直接转到[[#^phase-count|下一节的计数命题]]. 当 $p=r=1$ 且 $q$ 只可积时, 换元只须平移区间, 但参数单调性要另证. 下面的比较引理将给出这一步, 见推论 [[#^integrable-schrodinger|9.5]].

### 9.2.4 比较同一初角下的两个相位

^phase-comparison

在标准形中改变势, 或在原方程中改变谱参数, 都只会改变 $\sin^2\theta$ 前的系数. 先把这两种比较写成同一个估计.

> [!note] 引理 9.3. 相位比较

^potential-comparison

在有限区间 $[a,b]$ 上, 设 $P,W_1,W_2$ 实可积, $P>0$, $W_1\le W_2$ 几乎处处成立. 若两个绝对连续的相位满足

$$
\begin{gathered}
\theta_j'=P\cos^2\theta_j+W_j\sin^2\theta_j,\\
\theta_j(a)=\alpha,\quad j=1,2,
\end{gathered}
\tag{9.22}
$$

^eq-two-phase

则对 $a\le x\le b$ 有

$$
\begin{gathered}
0\le\theta_2(x)-\theta_1(x)\\
\le e^{\|W_2-P\|_{L^1(a,b)}}\\
\cdot\int_a^x(W_2-W_1)\,dt.
\end{gathered}
\tag{9.23}
$$

^eq-phase-cmp

若 $x>a$ 且 $W_1<W_2$ 在 $(a,x)$ 上几乎处处成立, 则左侧不等式严格.

**证明.**

把式 [[#^eq-two-phase|(9.22)]] 的右端写成 $P+(W_j-P)\sin^2\theta_j$. 令 $w=\theta_2-\theta_1$, 对 $\sin^2(\theta_1+tw)$ 关于 $t$ 积分其导数, 可得

$$
\begin{aligned}
w'&=Bw+(W_2-W_1)\sin^2\theta_1,\\
B&=(W_2-P)\int_0^1\sin\bigl(2(\theta_1+tw)\bigr)\,dt.
\end{aligned}
$$

这里没有除以 $w$, 所以两角重合时也适用. 因 $|B|\le|W_2-P|\in L^1$, 积分因子 $\exp(-\int_a^x B)$ 绝对连续. 对它与 $w$ 的乘积求导再积分, 用 $w(a)=0$ 得

$$
\begin{gathered}
w(x)=\int_a^x\exp\!\left(\int_t^x B(u)\,du\right)\\
\cdot\bigl(W_2(t)-W_1(t)\bigr)\sin^2\theta_1(t)\,dt.
\end{gathered}
$$

估计指数因子即得 [[#^eq-phase-cmp|(9.23)]]. 在严格比较的假设下, 若 $w(x)=0$, 则 $\sin\theta_1$ 在 $(a,x)$ 上几乎处处为零. 由连续性, $\theta_1$ 在 $[a,x]$ 上恒为某个整数倍的 $\pi$. 但相位方程给出 $\theta_1(x)-\theta_1(a)=\int_a^x P>0$, 矛盾. $\square$

> [!note] 注 9.3. * 固定端点条件后的特征值夹逼

^transformed-bracket

在假设 (A) 下固定 $p,r$ 和两端条件. 在 $[0,\ell_{\mathrm L}]$ 上取 $P=1$, $W_j=\lambda+Q_j$, 初角为 $\alpha^\prime$. 增大原势 $q$ 时, [[#^eq-stdform|(9.5)]] 中的 $Q$ 减小, 故由 [[#^eq-phase-cmp|(9.23)]], 同一 $\lambda$ 对应的右端相位不增. 此时算子中的势 $-Q$ 增大, 特征值不减. 记 $\tau_n$ 为 $-z''$ 在 $[0,\ell_{\mathrm L}]$ 上配以[[#^eq-bc-transformed|变换后的两端条件]]的第 $n$ 个特征值. 由 $-M\le -Q\le -m$ 和[[特征值的变分刻画与单调性#^type-monotone|型序比较 (定理 8.4)]],

$$
\tau_n-M\le\lambda_n\le\tau_n-m\qquad(n\ge1).
$$

事实上, 三个型的端点项完全相同. 对同一个试探函数, 势从零变成 $-Q$ 时, 商增加了 $-\int_0^{\ell_{\mathrm L}} Q|z|^2\,ds/\int_0^{\ell_{\mathrm L}} |z|^2\,ds$, 而常势 $-M,-m$ 分别使整列特征值平移 $-M,-m$. 特别地, 两端 Dirichlet 时 $\tau_n=(n\pi/\ell_{\mathrm L})^2$, 误差对所有 $n$ 都有界. 换成其他条件后, 即使 $Q=0$, $\tau_n$ 也未必与 $(n\pi/\ell_{\mathrm L})^2$ 只差一个有界量.
## 9.3 计数函数与相位的对应

> [!note] 定义 9.2. 计数函数

对正则 SL 问题定义计数函数

$$
\begin{gathered}
N(\lambda)=\#\{n\ge1:\ \lambda_n\le\lambda\},\\
\lambda\in\mathbb R.
\end{gathered}
\tag{9.24}
$$

^counting

谱排序从 $n=1$ 开始, 并按重数计数. 在本章的分离边界条件下谱单重, 所以 $N(\lambda_n)=n$. 对重特征值, $N$ 在该点一次计入整个特征空间的维数; 此时 $N(\lambda_n)$ 等于该重特征值最后一次出现的序号, 未必等于 $n$.

等价地, $N(\lambda)=\dim\operatorname{ran}\Pi_{(-\infty,\lambda]}$, 其中 $\Pi$ 是[[完备性与Fourier收敛#^sl-projection|谱投影]]. 在阈值处取闭端点, 就不会截断一个重特征值的特征空间.

> [!note] 命题 9.1. 计数函数与右端相位的对应

^phase-count

设全部特征值均单重, 可排成 $\lambda_1<\lambda_2<\cdots\to+\infty$. 设右端相位 $\theta(\ell_{\mathrm L},\lambda)$ 关于 $\lambda\in\mathbb R$ 连续且严格递增. 对某个固定的 $\beta'$, $\lambda$ 是特征值当且仅当 $\theta(\ell_{\mathrm L},\lambda)\equiv\beta'\pmod\pi$. 则存在常数 $C_2$, 使得对一切 $\lambda\ge\lambda_1$ 有

$$
\begin{gathered}
\Bigl|\,N(\lambda)-\frac{\theta(\ell_{\mathrm L},\lambda)-\beta'}{\pi}\,\Bigr|\\
\le C_2.
\end{gathered}
\tag{9.25}
$$

^eq-n-theta

在假设 (A) 下, 上述条件都成立.

**证明.**

从最低特征值起, 右端相位每达到一个新的水平

$$
\begin{gathered}
\theta(\ell_{\mathrm L},\lambda)=\beta'+k\pi,\\
k\in\mathbb Z,
\end{gathered}
\tag{9.26}
$$

^eq-eig-cond

就计入一个特征值. 令 $X(\lambda)=(\theta(\ell_{\mathrm L},\lambda)-\beta')/\pi$, $k_1=X(\lambda_1)\in\mathbb Z$. 对 $\lambda\ge\lambda_1$, 由连续性和严格单调性, $X$ 把 $[\lambda_1,\lambda]$ 一一映到 $[k_1,X(\lambda)]$ 上. 由单重性,

$$
\begin{gathered}
N(\lambda)\\
=\#\{k\in\mathbb Z:k_1\le k\le X(\lambda)\}\\
=\lfloor X(\lambda)\rfloor-k_1+1.
\end{gathered}
\tag{9.27}
$$

^eq-9-33

若 $X(\lambda)$ 是整数, 阈值处的特征值也已计入. 由 $0\le X(\lambda)-\lfloor X(\lambda)\rfloor<1$, 取 $C_2=|1-k_1|+1$ 即得 [[#^eq-n-theta|(9.25)]].

在假设 (A) 下, 谱的排列和单重性由[[完备性与Fourier收敛#^sl-spectral|正则 SL 谱定理 7.2]]保证. 计数用的是初值 $\alpha'$ 固定的 $\theta$, 而非初值一般随 $\lambda$ 改变的缩放相位 $\vartheta$. 因 $Q$ 连续, 由[[Liouville标准形#^prufer-parameter|相位单调性定理 2.2]], 右端相位连续且严格递增. 又由 [[#^eq-bc-transformed|(9.7)]], 右端条件等价于 $\sin(\theta(\ell_{\mathrm L},\lambda)-\beta')=0$, 即 [[#^eq-eig-cond|(9.26)]]. $\square$

## 9.4 Weyl 渐近公式

### 9.4.1 计数函数形式

> [!note] 定理 9.1. Weyl 渐近 (计数函数形式)

在假设 (A) 下, 按 [[#^counting|(9.24)]] 从 $n=1$ 起计数, 有

$$
\begin{gathered}
N(\lambda)=\frac{\ell_{\mathrm L}}{\pi}\sqrt{\lambda}+O(1)\\
(\lambda\to+\infty),
\end{gathered}
\tag{9.28}
$$

^eq-weyl-count

特别地

$$
\begin{gathered}
N(\lambda)\\
\sim\frac{1}{\pi}\sqrt{\lambda}\int_a^b\sqrt{\frac{r(x)}{p(x)}}\,dx.
\end{gathered}
\tag{9.29}
$$

^eq-weyl-count2

**证明.**

由 [[#^eq-main-estimate|(9.21)]], $\theta(\ell_{\mathrm L},\lambda)=\ell_{\mathrm L}\sqrt\lambda+O(1)$. 代入 [[#^eq-n-theta|(9.25)]], 将固定偏移 $-\beta'/\pi$ 并入有界余项, 就得到 [[#^eq-weyl-count|(9.28)]]. 再由 [[#^eq-liouville|(9.3)]] 中 $\ell_{\mathrm L}$ 的定义得到 [[#^eq-weyl-count2|(9.29)]]. $\square$

> [!note] 注 9.4. Liouville 长度

称 $\ell_{\mathrm L}=\int_a^b\sqrt{r/p}\,dx$ 为 Liouville 长度, 在弦振动中可看作等效弦长. 由 [[#^eq-weyl-count|(9.28)]], 计数函数的首项只由 $\ell_{\mathrm L}$ 决定, 与势 $q$ 及边界条件的类型无关. 固定阈值下的计数却可能随边界条件改变.

### 9.4.2 特征值形式

> [!note] 定理 9.2. Weyl 渐近 (特征值形式)

在假设 (A) 下, 从 $n=1$ 起排列的特征值满足

$$
\begin{gathered}
\lambda_n=\Bigl(\frac{n\pi}{\ell_{\mathrm L}}\Bigr)^2\bigl(1+o(1)\bigr)\\
=\frac{n^2\pi^2}{\bigl(\int_a^b\sqrt{r/p}dx\bigr)^2}\!\bigl(1+o(1)\bigr),\\
n\to\infty.
\end{gathered}
\tag{9.30}
$$

^eq-weyl-eig

更精确地, 由 $N(\lambda)=A\sqrt{\lambda}+O(1)$ 得

$$
\begin{gathered}
\lambda_n=\Bigl(\frac{n}{A}\Bigr)^2+O(n),\\
A=\frac{\ell_{\mathrm L}}{\pi}.
\end{gathered}
\tag{9.31}
$$

^eq-weyl-eig2

**证明.**

由[[完备性与Fourier收敛#^sl-spectral|正则 SL 谱定理]], 分离问题的特征值单重且严格递增, 故

$$
\begin{gathered}
N(\lambda_n)=n,\\
n=1,2,3,\dots
\end{gathered}
\tag{9.32}
$$

^eq-n-lambda-n

当 $n$ 充分大时, $\lambda_n>0$, 可以取平方根. 由 [[#^eq-weyl-count|(9.28)]] 得

$$
\begin{gathered}
n=A\sqrt{\lambda_n}+O(1),\\
A=\frac{\ell_{\mathrm L}}{\pi},
\end{gathered}
\tag{9.33}
$$

^eq-9-39

所以 $\sqrt{\lambda_n}=n/A+O(1)=n\pi/\ell_{\mathrm L}+O(1)$. 平方时, 交叉项是 $O(n)$, 余项的平方是 $O(1)$, 因而

$$
\begin{gathered}
\lambda_n=\Bigl(\frac{n\pi}{\ell_{\mathrm L}}\Bigr)^2+O(n)\\
=\Bigl(\frac nA\Bigr)^2+O(n),
\end{gathered}
\tag{9.34}
$$

^eq-9-40

即 [[#^eq-weyl-eig2|(9.31)]]. 再除以主项, 相对误差是 $O(1/n)$, 从而得到 [[#^eq-weyl-eig|(9.30)]]. $\square$

> [!note] 推论 9.1. 两种形式的等价

设 $\lambda_1<\lambda_2<\cdots$ 是严格递增且趋于无穷大的正数列, $A>0$. 则

$$
\begin{gathered}
N(\lambda)\sim A\sqrt\lambda\quad(\lambda\to+\infty)\\
\Longleftrightarrow\\
\lambda_n\sim\Bigl(\frac nA\Bigr)^2\quad(n\to\infty).
\end{gathered}
\tag{9.35}
$$

^eq-equivalence

**证明.**

若 $N(\lambda)\sim A\sqrt\lambda$, 取 $\lambda=\lambda_n$, 由 $N(\lambda_n)=n$ 得 $n\sim A\sqrt{\lambda_n}$, 即 $\lambda_n\sim(n/A)^2$.

反之, 若 $\lambda_n\sim(n/A)^2$, 对每个 $\lambda\ge\lambda_1$ 取 $n=N(\lambda)$. 由 $\lambda_n\le\lambda<\lambda_{n+1}$ 得

$$
\begin{gathered}
\frac{n}{\sqrt{\lambda_{n+1}}}\le\frac{N(\lambda)}{\sqrt\lambda}\\
=\frac{n}{\sqrt\lambda}\le\frac{n}{\sqrt{\lambda_n}},
\end{gathered}
\tag{9.36}
$$

^eq-9-42

当 $\lambda\to+\infty$ 时 $n\to\infty$. 左端为 $\frac{n}{n+1}\frac{n+1}{\sqrt{\lambda_{n+1}}}$, 与右端一样趋于 $A$. 这就证明了 [[#^eq-equivalence|(9.35)]] 的反向推论. $\square$

### 9.4.3 常系数对照

> [!example] 例 9.1. 常系数问题

在 $[0,L]$ 上取 $p\equiv p_0>0$, $r\equiv r_0>0$, $q\equiv q_0$, 三种边界条件下都从 $n=1$ 起编号. Liouville 长度为

$$
\ell_{\mathrm L}=\int_0^L\sqrt{\frac{r_0}{p_0}}\,dx=L\sqrt{\frac{r_0}{p_0}}.
\tag{9.37}
$$

^eq-9-43

方程化为 $-y''=\dfrac{\lambda r_0-q_0}{p_0}y$. Dirichlet 问题 $y(0)=y(L)=0$ 的特征值为

$$
\begin{gathered}
\lambda_n=\frac{q_0}{r_0}+\frac{p_0}{r_0}\Bigl(\frac{n\pi}{L}\Bigr)^2,\\
n\ge1;
\end{gathered}
\tag{9.38}
$$

^eq-9-44

Neumann 问题 $y'(0)=y'(L)=0$ 的特征值为

$$
\begin{gathered}
\lambda_n=\frac{q_0}{r_0}+\frac{p_0}{r_0}\Bigl(\frac{(n-1)\pi}{L}\Bigr)^2,\\
n\ge1.
\end{gathered}
\tag{9.39}
$$

^eq-9-45

左端 Dirichlet, 右端 Neumann, 即 $y(0)=y'(L)=0$ 时则有

$$
\lambda_n=\frac{q_0}{r_0}+\frac{p_0}{r_0}
\Bigl(\frac{(n-\tfrac12)\pi}{L}\Bigr)^2,\qquad n\ge1.
$$

三者的主项都是

$$
\frac{p_0}{r_0}\frac{n^2\pi^2}{L^2}=\Bigl(\frac{n\pi}{\ell_{\mathrm L}}\Bigr)^2,
\tag{9.40}
$$

^eq-9-46

但减去这一主项后, 三种边界条件给出的余项分别为

$$
\begin{aligned}
\text{Dirichlet}:&\quad q_0/r_0,\\
\text{Neumann}:&\quad q_0/r_0+(-2n+1)\pi^2/\ell_{\mathrm L}^2,\\
\text{混合条件}:&\quad q_0/r_0+(-n+1/4)\pi^2/\ell_{\mathrm L}^2.
\end{aligned}
$$

这与[[#^transformed-bracket|固定端点条件时的夹逼]]相符: 常势只贡献同一个常数, 边界条件却可能引入与 $n$ 成正比的项. 因此 [[#^eq-weyl-eig2|(9.31)]] 中的 $O(n)$ 一般不能换成 $O(1)$.

> [!example] 例 9.2. $p=r=1$, $q=0$ 的两种边界条件

在 $[0,L]$ 上取 $p=r=1$, $q=0$. Neumann 谱多出常数模态 $\lambda_1^N=0$, 其余 $\lambda_{n+1}^N=\lambda_n^D$. 用自然频率 $k\ge0$ 编号时, $\lambda_{k+1}^N=(k\pi/L)^2$.

对 $\lambda\ge0$, 直接计数得

$$
N_D(\lambda)=\left\lfloor L\sqrt\lambda/\pi\right\rfloor,\qquad
N_N(\lambda)=1+\left\lfloor L\sqrt\lambda/\pi\right\rfloor.
$$

多出的这一项包含在 Weyl 公式的 $O(1)$ 余项中.

## 9.5 Dirichlet 与 Neumann 的比较

### 9.5.1 计数级别的比较

> [!note] 推论 9.2. Dirichlet 与 Neumann 的计数比较

设 $p,q,r$ 满足假设 (A) 中的正则性条件, $N_D,N_N$ 分别是两端 Dirichlet 和两端 Neumann 问题的计数函数. 当 $\lambda\to+\infty$ 时,

$$
\begin{gathered}
N_D(\lambda)=\frac{\ell_{\mathrm L}}{\pi}\sqrt\lambda+O(1),\\
N_N(\lambda)=\frac{\ell_{\mathrm L}}{\pi}\sqrt\lambda+O(1),
\end{gathered}
\tag{9.41}
$$

^eq-dn

从而

$$
N_D(\lambda)-N_N(\lambda)=O(1).
\tag{9.42}
$$

^eq-dn-diff

**证明.**

两种条件下假设 (A) 都成立, 且有相同的 Liouville 长度 $\ell_{\mathrm L}$ 和相同的 $Q$, 只有端点角 $\alpha',\beta'$ 不同. 分别应用 [[#^eq-weyl-count|(9.28)]] 得到 [[#^eq-dn|(9.41)]]. 相减即得 [[#^eq-dn-diff|(9.42)]]. $\square$

> [!note] 推论 9.3. 型域约束与阈值计数

^form-count-constraint

设两个问题在同一 $H$ 中都有[[特征值的变分刻画与单调性#^form-parseval|型域的本征展开]], 特征值按重数排列且趋于 $+\infty$. 设 $E$ 是第一个问题的型域, 第二个问题的型域 $E_0$ 是 $E$ 中余维为 $d<\infty$ 的闭子空间. 若 $E_0$ 上的型是 $E$ 上的型 $\mathfrak a$ 的限制, 则

$$
\lambda_n(E)\le\lambda_n(E_0)\le\lambda_{n+d}(E),\qquad
0\le N_E(\lambda)-N_{E_0}(\lambda)\le d
$$

对每个 $n\ge1$ 和每个 $\lambda\in\mathbb R$ 成立.

**证明.**

记 $\mathfrak q[u]=\mathfrak a(u,u)$. 固定 $\lambda$. 计数 $N_E(\lambda)$ 恰好是使

$$
\mathfrak q[u]-\lambda\|u\|_H^2\le0\qquad(u\in L)
$$

成立的线性子空间 $L\subset E$ 的最大维数. 事实上, [[完备性与Fourier收敛#^sl-projection|谱投影]] $\Pi_{(-\infty,\lambda]}$ 的值域符合要求. 若维数更大, 就有非零向量与这个值域正交. 它的展开中只剩特征值严格大于 $\lambda$ 的项, 故上式左端严格为正. 上式允许等号, 才能计入阈值处的模态.

把试探空间限于 $E_0$ 不会增加最大维数. 反过来, 取上面的谱投影值域与 $E_0$ 的交, 至多损失 $d$ 维, 不等式仍成立. 这就证明了计数差的界. 分别在 $\lambda=\lambda_n(E_0)$ 和 $\lambda=\lambda_{n+d}(E)$ 处应用它, 得到两侧的特征值比较. $\square$

> [!note] 注 9.5. 由型域余维得到的比较

由[[自伴边界条件与Hilbert空间框架#^sobolev-traces|端点迹的连续性]]及仿射插值, $u\mapsto(u(a),u(b))$ 将 $H^1(a,b)$ 映满 $\mathbb C^2$, 核为 $H_0^1(a,b)$. 两端 Dirichlet 的型就是 Neumann 型在这个核上的限制. 由[[#^form-count-constraint|余维与计数差的关系]],

$$
\begin{gathered}
\lambda_n^N\le\lambda_n^D\le\lambda_{n+2}^N,\\
0\le N_N(\lambda)-N_D(\lambda)\le2.
\end{gathered}
$$

从[[特征值的变分刻画与单调性#^courant-fischer|极小极大原理 (定理 8.2)]]看, 任一 $(n+2)$ 维 Neumann 试探空间与零迹空间的交至少有 $n$ 维, 在交中取 $n$ 维子空间不会增大商的最大值. 单凭这两个约束只能得到偏移量 $2$. 若每次只改一端, 还可以用[[#^one-end-interlacing|单端交错定理]]确定两个计数恰好相差一项的区间.

### 9.5.2 Neumann 的零特征值与一般分离边界

当 $p=r=1$, $q=0$ 时, Neumann 问题在 $\lambda=0$ 处比 Dirichlet 问题多计一个常数模态. 此时 $F$ 为常数, 所以左端 Neumann 条件给出 $\theta(0,\lambda)=\pi/2$.

一般情形下, 由 $py'=Fz'-F'z$ 可知, 原来的 Neumann 条件变成 $z'=(F'/F)z$. 只有当相应端点的 $F'$ 为零时, 它才仍是 Neumann 条件. 对任意固定的分离自伴边界条件, 先按 [[#^eq-bc-transformed|(9.7)]] 求出两端的角. 左端角影响 [[#^eq-main-estimate|(9.21)]] 中的常数 $C_1$, 右端角决定 [[#^eq-eig-cond|(9.26)]] 中的相位水平. 两者对计数都只贡献有界偏移, 不改变 Weyl 主项.

## 9.6 相邻特征值的比值

> [!note] 定理 9.3. 比值极限与下确界

在假设 (A) 下, 存在 $n_0\ge1$ 使 $\lambda_n>0$ 对一切 $n\ge n_0$ 成立, 并且

$$
\lim_{n\to\infty}\frac{\lambda_{n+1}}{\lambda_n}=1.
\tag{9.43}
$$

^eq-ratio-limit

因此

$$
\inf_{n\ge n_0}\frac{\lambda_{n+1}}{\lambda_n}=1,
\tag{9.44}
$$

^eq-ratio-inf

且下确界不取到: 对每个 $n\ge n_0$ 都有 $\lambda_{n+1}/\lambda_n>1$.

**证明.**

由 [[#^eq-weyl-eig2|(9.31)]], 令 $A=\ell_{\mathrm L}/\pi$, 可写 $\lambda_n=(n/A)^2(1+\varepsilon_n)$, 其中 $\varepsilon_n=O(1/n)$. 故从某个 $n_0$ 起 $\lambda_n>0$, 且

$$
\begin{gathered}
\frac{\lambda_{n+1}}{\lambda_n}\\
=\Bigl(\frac{n+1}{n}\Bigr)^2\frac{1+\varepsilon_{n+1}}{1+\varepsilon_n}\longrightarrow1,
\end{gathered}
\tag{9.45}
$$

^eq-9-51

即 [[#^eq-ratio-limit|(9.43)]].

由[[完备性与Fourier收敛#^sl-spectral|分离问题的单重性]], $\lambda_{n+1}>\lambda_n$. 对 $n\ge n_0$, 分母为正, 故比值严格大于 $1$. 结合极限即得 [[#^eq-ratio-inf|(9.44)]], 而没有一个比值等于 $1$. $\square$

> [!note] 注 9.6. 同时改变谱序号和密度

^density-ratio

在固定的有限区间 $(a,b)$ 上取 $p=1$, $q=0$, 两端取 Dirichlet 条件. 固定 $0<a_0\le A_0<\infty$, 记 $\mathcal W$ 为几乎处处满足 $a_0\le r\le A_0$ 的全体可测密度 $r$ 组成的集合. 则

$$
\begin{gathered}
\frac{\lambda_{n+1}(r)}{\lambda_n(r)}>1\quad(r\in\mathcal W,\ n\ge1),\\
\inf_{r\in\mathcal W}\inf_{n\ge1}\frac{\lambda_{n+1}(r)}{\lambda_n(r)}=1.
\end{gathered}
$$

任取 $r\in\mathcal W$. 在下文[[#^integrable-regular|命题 9.4]]中取上述系数和边界条件, 得到 $L^2_r$ 中的自伴算子 $Ay=-y''/r$, 其特征值单重且 $\lambda_n(r)\to+\infty$. 因 $r,1/r$ 本质有界, $L^2_r$ 与 $L^2$ 的范数等价. 若 $y\in D(A)$, 则 $y,y'$ 绝对连续, 两端函数值为零, 且 $y''=-rAy\in L^2$. 反之, 若 $y\in H^2\cap H_0^1$, 则由推论 [[自伴边界条件与Hilbert空间框架#^sobolev-polynomial-density|5.1]], $y,y'$ 有绝对连续代表, 又 $-y''/r\in L^2_r$, 故 $y\in D(A)$.

因此特征函数恰是 $H^2\cap H_0^1$ 中使 $-y''=\lambda r y$ 几乎处处成立的非零函数. 密度可以跳跃, 解不必处处二次可微. 由[[自伴边界条件与Hilbert空间框架#^sobolev-ibp|分部积分 (5.2)]],

$$
\lambda\int_a^b r|y|^2\,dx=\int_a^b|y'|^2\,dx>0,
$$

因为两端取零的常函数只能是零函数. 又 $\int_a^b r|y|^2\,dx>0$, 故 $0<\lambda_n(r)<\lambda_{n+1}(r)$, 每个比值都严格大于 $1$.

只取 $r\equiv a_0$, 比值就是 $(1+1/n)^2$, 随 $n\to\infty$ 趋于 $1$. 故联合下确界为 $1$ 而不取到. 固定 $n$ 后再优化密度是另一个问题.

## 9.7 弱正则与退化情形

### 9.7.1 有限个光滑段

> [!note] 命题 9.2. 有限分段的 Weyl 公式

^piecewise-weyl

把 $[a,b]$ 分成有限段, 各段系数均为实值. 在每个开段上, $p,r$ 可延拓为相应闭段上的 $C^2$ 函数且各有正下界, $q$ 可连续延拓到两端. 同一分点处的左右极限可以不同. 要求 $y,py'$ 在各内接口连续, 外端取实分离条件. 则

$$
\begin{gathered}
N(\lambda)=\frac{\sqrt\lambda}{\pi}\int_a^b\sqrt{r/p}\,dx+O(1)\\
(\lambda\to+\infty).
\end{gathered}
$$

**证明.**

在每个接口把区间断开, 分别对断开的两端施加 Dirichlet 或 Neumann 条件. 这给出两个能逐段计数的问题. 要说明它们从两侧夹住原问题, 先把三个型域放在同一个空间中.

设 $a=x_0<x_1<\cdots<x_m=b$, $I_j=(x_{j-1},x_j)$, $H=L_r^2(a,b)$. 在 $\bigoplus_{j=1}^m H^1(I_j)$ 中, 令 $V_N$ 为只满足原来外端 Dirichlet 值约束的子空间. 下标 $N$ 指断开后的内端取 Neumann 条件. 在 $V_N$ 上定义

$$
\begin{gathered}
\mathfrak a(u,v)\\
=\sum_j\int_{I_j}(pu'\overline{v'}+qu\overline v)\,dx\\
+h_a u(a)\overline{v(a)}+h_bu(b)\overline{v(b)},
\end{gathered}
$$

其中只保留 Robin 外端的边界项. 在 $V_N$ 中要求每个接口左右两侧的值相等, 得到 $V$; 再要求这些共同值都为零, 得到 $V_D$. 由[[自伴边界条件与Hilbert空间框架#^sobolev-traces|端点迹的连续性]], 三个空间在分段 $H^1$ 范数下都闭. 它们都包含 $\bigoplus_j C_c^\infty(I_j)$, 因而在 $H$ 中稠密. 在 $V_N$ 的每一段上用[[自伴边界条件与Hilbert空间框架#^shifted-form|型下界引理 5.2]], 记 [[自伴边界条件与Hilbert空间框架#^form-lower|(5.11)]] 中的常数 $C_0$ 为 $C_{0,j}$. 取 $\zeta<-\max_j C_{0,j}$, 将各段的估计相加, 则 $\mathfrak a_\zeta=\mathfrak a-\zeta(\cdot,\cdot)_r$ 在 $V_N$ 及其子空间 $V,V_D$ 上都是内积, 其范数与分段 $H^1$ 范数等价.

对三个空间只需构造一次嵌入. 记 $J:(V_N,\mathfrak a_\zeta)\to H$ 为包含映射. 它单射且紧: 在每段上用[[自伴边界条件与Hilbert空间框架#^sobolev-compact|一维紧嵌入]], 有限次抽取子列即可. 对 $E=V_N,V,V_D$, 令 $P_E$ 为 $V_N$ 中到 $E$ 的 $\mathfrak a_\zeta$ 正交投影, $J_E=J|_E$. 由伴随的定义,

$$
\begin{gathered}
\mathfrak a_\zeta(P_EJ^*h,v)=\mathfrak a_\zeta(J^*h,v)=(h,J_Ev)_r\\
(h\in H,\ v\in E).
\end{gathered}
$$

所以 $J_E^*h=P_EJ^*h$. 仿照[[Green函数预解式与紧性#^form-resolvent|型域分解]], 在固定的移位量 $\zeta$ 下记

$$
R_E=J_EJ_E^*=JP_EJ^*:H\to H.
$$

于是 $R_Eh$ 是弱解 $J_E^*h$ 在 $H$ 中的像. $R_E$ 紧且自伴, 并且

$$
(R_Eh,h)_r=\|J_E^*h\|_{\mathfrak a_\zeta}^2.
$$

若右端为零, 则 $h\perp_r J_E(E)$, 由稠密性得 $h=0$. 因此 $R_E$ 单射, 且 $(\operatorname{ran}R_E)^\perp=\ker R_E=\{0\}$.

在稠密域 $\operatorname{ran}R_E$ 上令 $A_E=R_E^{-1}+\zeta I$. 由 $R_E$ 自伴, 对 $u=R_Eh$, $v=R_Ek$ 有 $(A_Eu,v)_r=(u,A_Ev)_r$. 又 $A_E-\zeta I$ 映满 $H$, 由[[Green函数预解式与紧性#^real-surjectivity|实满射点判据]]知 $A_E$ 自伴, $R_E$ 正是它在 $\zeta$ 处的预解算子. 把 $E$ 中的函数与其在 $H$ 中的像等同, 则

$$
\begin{gathered}
u\in D(A_E),\quad A_Eu=f\\
\Longleftrightarrow u\in E,\quad\mathfrak a(u,v)=(f,v)_r\quad(v\in E).
\end{gathered}
$$

事实上, 两侧都等价于 $u=J_E^*(f-\zeta u)$ 在 $E$ 中成立.

由[[完备性与Fourier收敛#^compact-spectral|紧自伴谱定理 7.1]], $R_E$ 的正交规范本征基 $(e_n)$ 满足 $R_Ee_n=\mu_ne_n$, $\mu_n>0$, $\mu_n\downarrow0$. 于是 $A_Ee_n=\lambda_ne_n$, 其中 $\lambda_n=\zeta+\mu_n^{-1}$. 在上式中取 $u=e_n$, 得

$$
\mathfrak a_\zeta(e_n,v)=(\lambda_n-\zeta)(e_n,v)_r\qquad(v\in E).
$$

故 $e_n/\sqrt{\lambda_n-\zeta}$ 在 $E$ 中正交规范, 且与它们型正交的 $v$ 在 $H$ 中也与所有 $e_n$ 正交, 只能为零. 由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|完备性判据]], 这就得到了 $E$ 的正交规范基. 按这组基展开便得[[特征值的变分刻画与单调性#^form-parseval|型 Parseval 恒等式]], 因而[[特征值的变分刻画与单调性#^courant-fischer|极小极大公式]]和[[#^form-count-constraint|余维计数估计]]都适用.

现在辨认各个算子的边界条件. 对 $u\in D(A_V)$, 在每段内部用紧支撑光滑函数测试, 得 $-(pu')'+qu=rA_Vu$. 于是每段上 $pu'\in H^1$, 再乘以 $1/p$ 得 $u'|_{I_j}\in H^1(I_j)$, 即 $u|_{I_j}\in H^2(I_j)$. 逐段分部积分时, 内接口 $x_j$ 留下

$$
\bigl((pu')(x_j^-)-(pu')(x_j^+)\bigr)\overline{v(x_j)}.
$$

用分段仿射函数可独立指定各个 $v(x_j)$, 故 $pu'$ 在接口处连续. 值的连续性已由 $V$ 保证, 外端则恢复原边界条件. 反过来, 满足这些条件的分段 $H^2$ 函数也满足弱方程, 由表示元的唯一性即属于 $D(A_V)$.

若 $E=V_N$, 接口两侧的测试值能独立选取, 故两侧分别满足 Neumann 条件. 若 $E=V_D$, 这些值都为零, 两侧分别取 Dirichlet 条件. 两种情形的外端条件都不变.

最后数约束. 从 $V_N$ 到 $V$ 要使 $m-1$ 个接口的左右值之差为零, 从 $V$ 到 $V_D$ 要使 $m-1$ 个共同值为零. 两组条件各自独立, 因为分段仿射插值可以任意指定这些差或共同值, 同时令外端值为零. 由[[#^form-count-constraint|余维计数估计]], 对每个实数 $\lambda$,

$$
\begin{gathered}
0\le N_{V_N}(\lambda)-N_V(\lambda)\le m-1,\\
0\le N_V(\lambda)-N_{V_D}(\lambda)\le m-1.
\end{gathered}
$$

两个断开问题都是有限个区间问题的正交直和, 各段特征函数向外补零就构成相应的本征基. 因而计数逐段相加, 重合的特征值按重数计入. 每段都满足假设 (A), 由 [[#^eq-weyl-count|(9.28)]], 两个断开问题的计数首项都是

$$
\frac{\sqrt\lambda}{\pi}\sum_{j=1}^m\int_{I_j}\sqrt{r/p}\,dx
=\frac{\sqrt\lambda}{\pi}\int_a^b\sqrt{r/p}\,dx.
$$

段数固定, 各段的有界余项之和仍有界. 由 $N_{V_D}\le N_V\le N_{V_N}$ 即得结论. $\square$

> [!note] 命题 9.3. 接口约束使预解算子改变多少个方向

^resolvent-cuts

沿用[[#^piecewise-weyl|分段问题]]的记号, 在同一个充分低的实预解点 $\zeta$ 处, $R_{V_N}-R_V$ 和 $R_V-R_{V_D}$ 都是非负算子, 秩都恰为 $m-1$.

**证明.**

对上述两次限制中的任意一次, 记原空间为 $E$, 限制后为 $E_0$. 由于 $E_0\subset E$, $P_E-P_{E_0}$ 是 $V_N$ 中到 $E\cap E_0^\perp$ 的正交投影, 正交性按 $\mathfrak a_\zeta$ 计算. 因此

$$
\begin{gathered}
R_E-R_{E_0}=J(P_E-P_{E_0})J^*,\\
((R_E-R_{E_0})h,h)_r=\|(P_E-P_{E_0})J^*h\|_{\mathfrak a_\zeta}^2.
\end{gathered}
$$

投影的秩为 $m-1$. 乘上 $J^*$ 后会不会少掉某些方向? 因为 $(\operatorname{ran}J^*)^\perp=\ker J=\{0\}$, $J^*H$ 在 $V_N$ 中稠密. 它的投影在 $E\cap E_0^\perp$ 中稠密, 又是有限维子空间, 所以等于整个 $E\cap E_0^\perp$. 最后乘上单射 $J$ 仍保持维数. $\square$

> [!note] 推论 9.4. 固定一个内点后的 Green 核

^one-point-cut

设全区间满足[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数条件 (5.4)]], 两端取实分离条件. 在内点 $t$ 加上 $u(t)=0$, 两段在该点各取 Dirichlet 条件. 记 $\lambda_1$ 为原问题的最低特征值. 若 $\zeta<\lambda_1$, 则新问题的 Green 核为

$$
G_\zeta^D(x,y)=G_\zeta(x,y)-
\frac{G_\zeta(x,t)G_\zeta(t,y)}{G_\zeta(t,t)}.
$$

**证明.**

这次在原型域 $V$ 中直接投影到 $V_D=\{v\in V:v(t)=0\}$. 由[[特征值的变分刻画与单调性#^below-first|移位范数的等价性 (注 8.1)]], $\mathfrak a_\zeta$ 在 $V$ 和闭子空间 $V_D$ 上都给出与 $H^1$ 范数等价的内积范数. 由[[特征值的变分刻画与单调性#^green-evaluation|点值表示 (引理 8.2)]], $V_D$ 正是 $g_t=G_\zeta(\cdot,t)$ 在 $V$ 中的正交补, 且[[特征值的变分刻画与单调性#^point-energy-min|分母严格为正 (推论 8.3)]]. 设原解为 $u=R_\zeta f$. 按[[#^resolvent-cuts|上面的投影方法]], 只需减去沿 $g_t$ 的分量:

$$
u_D=u-\frac{u(t)}{G_\zeta(t,t)}g_t.
$$

事实上, 右边在 $t$ 处为零, 对任意 $v\in V_D$ 仍有 $\mathfrak a_\zeta(u_D,v)=(f,v)_r$. 将 $u(x)$ 和 $u(t)$ 分别写成[[Green函数预解式与紧性#^green-resolvent|带权积分]]就得到所列的核. $\square$

例如在 $[0,1]$ 上取 $p=r=1$, $q=0$, 两端 Dirichlet, 固定中点 $t=1/2$. 因 $\lambda_1=\pi^2$, 可取 $\zeta=0$. 对 $x\le1/2\le y$, 代入[[Green函数预解式与紧性#^dirichlet-kernel|Dirichlet 核 (例 6.1)]]得

$$
\begin{gathered}
G_0^D(x,y)=x(1-y)\\
-\frac{(x/2)((1-y)/2)}{1/4}=0.
\end{gathered}
$$

所以一侧的载荷在另一侧不产生位移. 原谱是 $(n\pi)^2$, 固定中点后的两段各有谱 $(2n\pi)^2$. 阈值为 $\pi^2$ 时, 计数从 $1$ 降到 $0$; 阈值为 $4\pi^2$ 时, 两个计数都是 $2$. 预解算子之差的秩为 $1$, 计数差却不必处处为 $1$. 原来的偶数号模态恰在中点为零, 所以两列谱有公共值.

现在撤去内支点, 改在固定内点 $t$ 测量位移. 在只用读数 $u(t)$ 的方法中, 把刚才减去的那一项 $u(t)G_\zeta(\cdot,t)/G_\zeta(t,t)$ 作为整根弦的近似位移, 能否使能量单位球上的 $L^2_r$ 最坏误差最小? [[#^fig-nodal-string|图 9.1]] 显示了中点测量所丢失的信息. 若可以测量 $M$ 个点的位移, 又该怎样选点? 见[[谱逼近与最优子空间#^nodal-recovery|§19.3 振型的零点与最佳测点]].

![[fig_nodal_string.svg|900]]
**图 9.1.** 两端固定的均匀弦, 只在中点测量 (振幅取 $1$). 左图: 通过三个已知点的折线是 $4G_0(\cdot,1/2)$. 右图: 第二振型取相反的符号, 两次读数都为零.

^fig-nodal-string

### 9.7.2 可积系数下的正则分离问题

^integrable-ivp

在接口处接续的是函数值和通量. 若系数只有可积性, 还能用这两个量构造 Green 核吗? 在有限区间 $(a,b)$ 上设 $p,q,r$ 实值, $p,r>0$ 几乎处处, $1/p,q,r\in L^1(a,b)$. 记通量 (拟导数) $w_u=pu'$, $Y_u=(u,w_u)^{\mathsf T}$. 令 $\tau u=r^{-1}(-w_u'+qu)$. 解的含义是 $Y_u$ 绝对连续, 方程几乎处处成立. 端点数据取自这一代表. 在 $s\in[a,b]$ 给定 $Y_u(s)=\eta$, 方程 $\tau u=zu$ ($z\in\mathbb C$) 等价于

$$
\begin{gathered}
Y_u(x)=\eta+\int_s^x M(t,z)Y_u(t)\,dt,\\
M(t,z)=\begin{pmatrix}0&1/p(t)\\q(t)-zr(t)&0\end{pmatrix}.
\end{gathered}
$$

因 $\|M(\cdot,z)\|$ 可积, 可将 $[a,b]$ 分成有限个闭段, 以 $s$ 为分点或端点, 每段 $I$ 上都有 $\int_I\|M(t,z)\|\,dt<1/2$. 以一端的值为初值, 积分式右端在 $C(I;\mathbb C^2)$ 上是压缩映射. 从 $s$ 向两侧逐段接续唯一的不动点, 得到唯一的绝对连续解向量. 对同一 $z$ 的两解, 双线性的 $W_p(u,v)=u w_v-w_u v$ 不取共轭, 且 $W_p'=u(q-zr)v-(q-zr)uv=0$ 几乎处处, 故为常数.

> [!note] 命题 9.4. 可积系数下的紧预解式

^integrable-regular

在 $H=L^2_r(a,b)$ 中取 $Au=\tau u$, 域由满足下列条件的 $u\in H$ 组成: $u,w_u$ 在 $[a,b]$ 上有绝对连续代表, $\tau u\in H$, 两端各对 $Y_u$ 施加一个实分离条件. 式 [[#^bc-original|(9.2)]] 中的 $(py')(a),(py')(b)$ 在这里指通量 $w_u$ 的绝对连续代表的端点值 $w_u(a),w_u(b)$. 则 $A$ 自伴且有紧预解式. 特征值都是单重实数, 可排成 $\lambda_1<\lambda_2<\cdots\to+\infty$, 相应的归一化本征函数组成 $H$ 的正交规范基.

**证明.**

对 $u,v\in D(A)$, $[u,v]_p=u\overline{w_v}-w_u\bar v$ 的导数为 $r((Au)\bar v-u\overline{Av})$. 两个端值都为零, 故 $(Au,v)_r=(u,Av)_r$. 固定非实 $z$. 分别取满足左、右端条件的非零解 $\varphi,\psi$. 对称关系排除了同时满足两端条件的非零解, 故 $W_p(\varphi,\psi)\ne0$. 把[[Green函数预解式与紧性#^green-formula|Green 核 (6.1)]]与通量合在一起写. 对 $h\in H$ 令

$$
\begin{gathered}
\binom{u(x)}{w(x)}=-\frac1{W_p(\varphi,\psi)}\\
\bigl(Y_\psi(x)\int_a^x\varphi h r\\
+Y_\varphi(x)\int_x^b\psi h r\bigr).
\end{gathered}
\tag{9.46}
$$

^eq-green-state

两解有界, 且 $\int_a^b |h|r<\infty$, 故变限积分绝对连续. 求导时, 变限项合起来是 $-rh(\varphi Y_\psi-\psi Y_\varphi)/W_p(\varphi,\psi)=(0,-rh)^{\mathsf T}$. 因而 $u'=w/p$, $w'=(q-zr)u-rh$. 端点数据分别是 $Y_\varphi(a),Y_\psi(b)$ 的倍数, 所以 $u\in D(A)$ 且 $(A-zI)u=h$.

#### 从满射性到本征基.

^nonreal-range

取 $z=\pm i$, 便知 $A\pm iI$ 都映满 $H$. 结合对称关系, 由[[Green函数预解式与紧性#^nonreal-resolvent|引理 6.4 (i)]] 得 $D(A)$ 稠密且 $A$ 自伴. 对每个非实 $z$, $R_z=(A-zI)^{-1}$ 由 [[#^eq-green-state|(9.46)]] 的第一分量给出. 其核的两段在对角线上取值相同, 故在 $[a,b]^2$ 上连续. 又 $r(t)\,dt$ 是有限正 Borel 测度, 由[[Green函数预解式与紧性#^continuous-kernel|连续核引理 6.2]]知 $R_z$ 紧.

在 $(R_i h,g)_r$ 中代入 $g=(A+iI)R_{-i}g$ 得 $R_i^*=R_{-i}$. 将 $2iI=(A+iI)-(A-iI)$ 左右分别乘以两个预解算子, 得 $R_i-R_{-i}=2iR_iR_{-i}=2iR_{-i}R_i$, 可见两者可交换. 对紧正算子 $R_i^*R_i$ 用[[完备性与Fourier收敛#^compact-spectral|定理 7.1]]. 它的核为零, 每个非零特征空间都有限维且对 $R_i,R_i^*$ 不变. 在其中将正规算子 $R_i$ 酉对角化, 就得到 $A$ 的本征基: 若 $R_i e=\mu e$, $e\ne0$, 则 $\mu\ne0$, $e\in D(A)$ 且 $Ae=(i+\mu^{-1})e$. 由自伴性, 特征值为实数; 左端条件把初值限制在一条直线上, 故各特征值单重.

#### 为什么特征值趋于正无穷?

^integrable-cut

由紧性, $R_i$ 的特征值 $\mu$ 趋于零, 这只说明 $|\lambda|\to\infty$. 要确定方向, 固定 $\Lambda\in\mathbb R$, 令 $g=q-\Lambda r$. 因 $1/p\in L^1$, 由积分的绝对连续性可取有限分点 $a=x_0<\cdots<x_m=b$, 使每一段 $I_j=[x_{j-1},x_j]$ 都满足

$$
\|g\|_{L^1(a,b)}\int_{I_j}\frac{dx}{p(x)}\le\frac12.
$$

若 $u\in D(A)$ 在所有分点取零, 则由 $u'=w_u/p$ 和 $w_u$ 有界, $p|u'|^2=|w_u|^2/p$ 可积. 对 $x\in I_j$, 从左分点积分, 用 Cauchy–Schwarz 不等式得

$$
|u(x)|^2\le\left(\int_{I_j}\frac{dt}{p(t)}\right)\int_{I_j}p|u'|^2\,dt .
$$

乘以 $|g(x)|$ 在各段积分再求和, 得 $\int_a^b |g|\,|u|^2\le\frac12\int_a^b p|u'|^2$. 又 $w_u\bar u$ 绝对连续且在两端为零, 对 $(w_u\bar u)'=w_u'\bar u+p|u'|^2$ 积分, 得

$$
\begin{gathered}
(Au,u)_r-\Lambda\|u\|_r^2\\
=\int_a^b(p|u'|^2+g|u|^2)\,dx\\
\ge\frac12\int_a^b p|u'|^2\,dx.
\end{gathered}
$$

把对应于 $\lambda\le\Lambda$ 的本征函数作有限线性组合, 所得空间记为 $E_\Lambda$. 由正交性, 左边在 $E_\Lambda$ 上非正. 若 $u\in E_\Lambda$ 在所有分点为零, 由上式得 $u'=0$ 几乎处处, 故 $u=0$. 所以取分点值给出从 $E_\Lambda$ 到 $\mathbb C^{m+1}$ 的单射, 即 $\dim E_\Lambda\le m+1$.

任取两两不交的非退化子区间, 它们的示性函数在 $H$ 中正交且非零. 这样的区间可取任意多个, 故本征基有无穷多项. 既然每个实数阈值以下 (含阈值) 都只有有限项, 特征值就可从小到大排成趋于正无穷的序列. $\square$

#### 势只可积时怎样计数?

^schrodinger-count

一般可积系数下, 本征函数未必像[[#^density-ratio|有界密度弦]]的本征函数那样属于 $H^2$. 例如在 $(0,1)$ 上取 $p=r=1$, $q(x)=x^{-1/2}$, 左端 Neumann, 右端 Dirichlet. 每个本征函数 $u$ 都有 $u(0)\ne0$, 否则 $u(0)=u'(0)=0$ 与初值唯一性矛盾. 由连续性, $|u|$ 在原点附近有正下界, 故 $qu\notin L^2$, 从而 $u''=(q-\lambda)u\notin L^2$.

当 $p=r=1$ 时, $(u',u)$ 仍绝对连续. 在相位方程里, 增大谱参数与给 $Q$ 加上同一个增量的效果相同. 因此可以用[[#^potential-comparison|相位比较引理 9.3]]证明参数单调性.

> [!note] 推论 9.5. 可积势 Schrödinger 方程的 Weyl 公式

^integrable-schrodinger

在有限区间 $(a,b)$ 上取 $p=r=1$, $q\in L^1(a,b)$ 为实函数, 两端取任意固定的实分离条件 [[#^bc-original|(9.2)]]. 对 $-u''+qu=\lambda u$, 从最低特征值起按 [[#^counting|(9.24)]] 计数, 则

$$
\begin{aligned}
N(\lambda)&=\frac{b-a}{\pi}\sqrt\lambda+O(1)
&&(\lambda\to+\infty),\\
\lambda_n&=\left(\frac{n\pi}{b-a}\right)^2+O(n)
&&(n\to\infty).
\end{aligned}
$$

**证明.**

令 $s=x-a$, $\ell_{\mathrm L}=b-a$, $Q(s)=-q(a+s)$. 对每个实数 $\lambda$, 取满足 $(u(a),u'(a))=(\sin\alpha,\cos\alpha)$ 的实解, 令 $z(s)=u(a+s)$. 则 $z''=-(\lambda+Q)z$ 几乎处处成立. 由初值唯一性, $(z',z)$ 处处非零, 因而在闭区间上远离原点. 接续局部光滑辐角, 得到从 $\alpha$ 出发的绝对连续相位 $\theta$. 几乎处处有

$$
\theta'=\frac{(z')^2-zz''}{(z')^2+z^2}
=\cos^2\theta+(\lambda+Q)\sin^2\theta.
$$

所以这正是引理 [[#^scaled-phase|9.2]] 中取 $\alpha'=\alpha$ 的相位. 满足左端条件的解都是上述初值解的倍数, 而该解若满足右端条件就属于 $D(A)$. 故 $\lambda$ 是特征值当且仅当 $\theta(\ell_{\mathrm L},\lambda)\equiv\beta\pmod\pi$.

比较两个参数 $\mu<\nu$ 时, 在 [[#^eq-two-phase|(9.22)]] 中取 $P=1$, $W_1=Q+\mu$, $W_2=Q+\nu$. 因 $W_2-W_1=\nu-\mu>0$, 对每个 $0<s\le\ell_{\mathrm L}$, [[#^eq-phase-cmp|(9.23)]] 给出

$$
0<\theta(s,\nu)-\theta(s,\mu)
\le s(\nu-\mu)e^{\|\nu+Q-1\|_{L^1(0,\ell_{\mathrm L})}}.
$$

当 $|\mu|,|\nu|\le M$ 时, 指数不超过 $\|Q-1\|_1+M\ell_{\mathrm L}$. 因此右端相位关于参数局部 Lipschitz 连续且严格递增.

由命题 [[#^integrable-regular|9.4]], 特征值单重且可从最低的一项起排成趋于正无穷的序列. 在[[#^phase-count|计数命题 9.1]]中取 $\beta'=\beta$. 式 [[#^eq-n-theta|(9.25)]] 从 $\lambda_1$ 起计数, 可能出现的负特征值与零特征值都已计入. 只在估计高频时才用 [[#^eq-main-estimate|(9.21)]], 得

$$
\begin{gathered}
N(\lambda)=\frac{\theta(\ell_{\mathrm L},\lambda)-\beta}{\pi}+O(1)\\
=\frac{b-a}{\pi}\sqrt\lambda+O(1).
\end{gathered}
$$

对充分大的 $n$, $\lambda_n>0$. 代入 $N(\lambda_n)=n$ 得 $\sqrt{\lambda_n}=n\pi/(b-a)+O(1)$, 平方即得第二式. $\square$

上面的证明先比较两个参数下的相位, 确定特征值出现的次序, 再估计高频时相位的大小, 求出 Weyl 主项. 对一般可积系数, 直接比较 $(w_u,u)$ 的辐角, 仍能[[#^flux-phase-branches|给全部特征值编号]], 还可以由此[[#^integrable-oscillation|数出本征函数的零点]].

若只假定 $1/p,q,r\in L^1$, [[#^eq-stdform|(9.5)]] 中的 $F''$ 未必存在. [[#^integrable-cut|维数估计]]所用的分点随阈值 $\Lambda$ 而变, 尚未给出计数函数的首项. 若用越来越多的光滑段逼近系数, [[#^piecewise-weyl|命题 9.2]]中的计数误差界又依赖于接口数, 不能直接用于这一极限. [[#^sec-flux-weyl|§9.8.3]] 将保持方程不变, 只把量角度用的尺度逐段换成常数.

若仅假定 $1/p,q,r$ 局部可积, 则在某个有限端点附近三者都可积时称该端点正则, 其余端点称为奇异端点. 例如 $q=0$ 时, $p=1,r=x^2$ 的原点正则, $p=r=x$ 的原点奇异. 奇异端点该加几个条件? [[S1 奇异端点的选解#^weyl-endpoints|专题一 §S1.4]]从局部解回答这个问题.

## 9.8 相位编号、交错与零点分布

^interlacing-moving-zeros

在[[#^phase-count|计数命题 9.1]]中, 第一个特征值对应的整数 $k_1$ 只影响误差常数. 要从第 $n$ 个特征值读出本征函数的零点数, 还得知道第一个特征值对应哪个相位水平. 这一步可以直接在原变量中完成.

沿用[[#^integrable-regular|命题 9.4]]的假设: 在有限区间 $(a,b)$ 上, $p,q,r$ 实值, $p,r>0$ 几乎处处, $1/p,q,r\in L^1(a,b)$. 固定 [[#^bc-original|(9.2)]] 中的左端角 $\alpha\in[0,\pi)$. 在 $[a,t]$ 上取原系数的限制, 其中 $a<t\le b$. 按右端条件把第 $n$ 个特征值分别记为

$$
\begin{aligned}
\delta_n(t)&:\quad y(t)=0,\\
\nu_n(t;h)&:\quad w_y(t)+h y(t)=0,\qquad h\in\mathbb R.
\end{aligned}
$$

通量 $w_y$ 取绝对连续代表. 两列都从最低特征值起按 $n=1,2,\ldots$ 编号, 包括可能的负特征值与零特征值. 这里 $\delta_n$ 只指定右端为 Dirichlet, 左端可以是 Robin.

### 9.8.1 用通量相位确定谱序号

^flux-phase-branches

对每个 $\lambda\in\mathbb R$, 取同一个左端初值, 在整个 $[a,b]$ 上求实解 $u$ 及其通量 $v=w_u$:

$$
\begin{aligned}
u'&=v/p,             & u(a,\lambda)&=\sin\alpha,\\
v'&=(q-\lambda r)u,  & v(a,\lambda)&=\cos\alpha.
\end{aligned}
$$

由[[#^integrable-ivp|初值唯一性]], $(v,u)$ 处处非零. 取它的长度 $\rho$ 和连续辐角 $\Theta$, 即

$$
\begin{gathered}
u=\rho\sin\Theta,\quad  v=\rho\cos\Theta,\\
\rho>0,\quad\Theta(a,\lambda)=\alpha.
\end{gathered}
$$

这是[[完备性与Fourier收敛#^dirichlet-phase-crossing|第 七 章的相位]]在可积系数下的写法. 满足左端条件的解都是这个初值解的倍数. 反过来, 若 $u$ 满足右端条件, 则因 $u$ 有界且 $r$ 可积, $u$ 和 $\tau u=\lambda u$ 都在 $L^2_r(a,t)$ 中, 故 $u$ 是本征函数.

因此右 Dirichlet 谱对应 $\Theta(t,\lambda)\in\pi\mathbb Z$. 右 Robin 条件为 $\cos\Theta+h\sin\Theta=0$, 相应的谱对应 $\Theta(t,\lambda)\in\beta_h+\pi\mathbb Z$, 其中 $\beta_h\in(0,\pi)$ 由 $\cot\beta_h=-h$ 确定.

> [!note] 引理 9.4. 固定左端条件的相位编号

^moving-end-phase-index

固定 $\lambda\in\mathbb R$, 相位 $\Theta(\cdot,\lambda)$ 在 $(a,b]$ 上为正, 每个整数倍的 $\pi$ 至多经过一次, 且只能向上穿越. 固定 $a<t\le b$, 则 $\Theta(t,\cdot)$ 在 $\mathbb R$ 上连续且严格递增. 对所有 $n\ge1$ 和 $h\in\mathbb R$,

$$
\begin{gathered}
\Theta(t,\delta_n(t))=n\pi,\\
\Theta(t,\nu_n(t;h))=(n-1)\pi+\beta_h.
\end{gathered}
$$

**证明.**

#### (i) 在零点处看通量.

^flux-crossing

若 $\Theta(x_0,\lambda)=k\pi$, 则 $u(x_0)=0$, $v(x_0)\ne0$. 由连续性, $v$ 在 $x_0$ 附近保持同一严格符号. 因 $1/p>0$ 几乎处处,

$$
u(x)=\int_{x_0}^x\frac{v(s)}{p(s)}\,ds
$$

在这个邻域内严格单调. 所以 $\tan(\Theta-k\pi)=u/v$ 在 $x_0$ 左侧为负, 右侧为正. 由相位的连续性, 左侧有 $\Theta<k\pi$, 右侧有 $\Theta>k\pi$; 在端点只看区间内的一侧. 若以后又达到这个水平, 则在首次返回点的左侧应有 $\Theta>k\pi$, 矛盾. 特别地, 当 $\alpha=0$ 时相位离开左端立即为正, 当 $\alpha>0$ 时初值已为正, 此后都不能达到零.

#### (ii) 在同一点比较两个参数.

^flux-parameter

在闭区间上, 绝对连续向量 $(v,u)$ 远离原点. 逐段接续局部光滑辐角可知 $\Theta$ 绝对连续, 且几乎处处有

$$
\begin{gathered}
\Theta'=\frac{vu'-uv'}{u^2+v^2}\\
=\frac1p\cos^2\Theta+(\lambda r-q)\sin^2\Theta.
\end{gathered}
$$

取 $\mu<\nu$, 令 $D(x)=\Theta(x,\nu)-\Theta(x,\mu)$. 对这两个相位, 在[[#^potential-comparison|相位比较引理 9.3]]中取

$$
\begin{gathered}
P=1/p,\\
W_1=\mu r-q,\qquad W_2=\nu r-q.
\end{gathered}
$$

三者可积, 且 $W_2-W_1=(\nu-\mu)r>0$ 几乎处处成立. 因而对每个 $x>a$,

$$
\begin{gathered}
0<D(x)\\
\le(\nu-\mu)\|r\|_1\exp\!\bigl(\|\nu r-q-1/p\|_1\bigr).
\end{gathered}
$$

在任意紧的参数区间上, 这还给出了与 $x$ 无关的 Lipschitz 常数.

固定 $x>a$ 时, $\lambda\mapsto\Theta(x,\lambda)$ 严格递增. 沿 $x$ 则可一路下降. 取 $p=r=1$, $q=0$, 左端为 Neumann. 当 $\lambda=-1$ 时, $u=\cosh(x-a)$, $v=\sinh(x-a)$. 因 $\cot\Theta=v/u=\tanh(x-a)$ 严格递增, $\Theta$ 从 $\pi/2$ 开始严格递减. 若选 $\Theta(b,-1)<\beta_h<\pi/2$ (此时 $h=-\cot\beta_h<0$), 相位就会向下穿过这个 Robin 水平. 此解处处为正, 相位从未经过整数倍的 $\pi$.

#### (iii) 给两列谱找一个共同的下界.

^flux-energy

固定 $t,h$. 本步和下一步的范数都取在 $(a,t)$ 上. 若 $\alpha\ne0$, 记 $h_a=\cot\alpha$; 若 $\alpha=0$, 则要求 $f(a)=0$ 并省去下文含 $h_a$ 的项. 对 $[a,t]$ 上绝对连续且 $E(f)=\int_a^t p|f'|^2\,dx<\infty$ 的函数, 记

$$
\begin{gathered}
\mathfrak q_h[f]=E(f)+\int_a^t q|f|^2\,dx\\
+h_a|f(a)|^2+h|f(t)|^2.
\end{gathered}
$$

这里不对通量施加条件. 令 $K=\|q\|_1+|h_a|+|h|$, 取 $\varepsilon>0$ 使 $K\varepsilon<1$. 由 $1/p$ 可积, 将 $[a,t]$ 分成有限个非退化小段 $I$, 使 $\int_I 1/p\le\varepsilon/2$. 对 $x,y\in I$, 由 Cauchy–Schwarz 不等式,

$$
\begin{gathered}
|f(x)|^2\le 2|f(y)|^2\\
+2\left(\int_I\frac{ds}{p(s)}\right)\int_I p|f'|^2\,ds\\
\le 2|f(y)|^2+\varepsilon E(f).
\end{gathered}
$$

对 $y$ 按 $r(y)\,dy$ 在 $I$ 上取平均. 各段的质量都为正, 故 $m=\min_I\int_I r>0$. 于是

$$
\begin{aligned}
\|f\|_\infty^2&\le\varepsilon E(f)+\frac2m\|f\|_r^2,\\
\mathfrak q_h[f]&\ge E(f)-K\|f\|_\infty^2
\\
&\ge -C\|f\|_r^2,\qquad C=2K/m.
\end{aligned}
$$

对左端初值解, $p|u'|^2=v^2/p$ 可积, 因为 $v$ 连续有界. 对绝对连续乘积 $uv$ 求导, 得 $(uv)'=p|u'|^2+(q-\lambda r)u^2$ 几乎处处成立. 左端项 $u(a)v(a)$ 在左 Dirichlet 条件下为零, 在左 Robin 条件下为 $h_a u(a)^2$. 因此积分得

$$
\mathfrak q_h[u]-\lambda\|u\|_r^2=u(t)\bigl(v(t)+hu(t)\bigr).
$$

两种右端条件都使右边为零, 故两列特征值都不小于 $-C$.

#### (iv) 确定第一个相位水平.

^flux-first-level

取 $\mu<-C$. 若 $u(\cdot,\mu)$ 在 $\xi\in(a,t]$ 为零, 将它在 $[a,\xi]$ 上的限制向右补零到 $t$, 得到 $f$. 接合处的值相同, 故 $f$ 绝对连续, 且 $E(f)<\infty$. 这就能用 (iii) 的下界, 不要求补零后的函数属于算子域. 把 $(uv)'$ 只积到 $\xi$, 由 $u(\xi,\mu)=f(t)=0$ 得

$$
\mathfrak q_h[f]=\mu\|f\|_r^2.
$$

若 $f$ 恒为零, 则在 $[a,\xi]$ 上由 $u'=v/p$ 和 $v$ 连续可知 $v$ 也恒为零, 与初值矛盾. 故 $\|f\|_r>0$, 上式与 $\mu<-C$ 矛盾.

所以左端初值解在 $(a,t]$ 无零点. 相位从 $\alpha\in[0,\pi)$ 出发, 由 (i) 得 $0<\Theta(t,\mu)<\pi$. 再对未截断的解用 (iii) 的恒等式, 得

$$
\begin{gathered}
0<\mathfrak q_h[u]-\mu\|u\|_r^2\\
=u(t,\mu)^2\bigl(\cot\Theta(t,\mu)-\cot\beta_h\bigr).
\end{gathered}
$$

因余切在 $(0,\pi)$ 上严格递减, 有 $\Theta(t,\mu)<\beta_h$.

由[[#^integrable-regular|命题 9.4]], $[a,t]$ 上的右 Dirichlet 谱有无穷多项. 相应的终相位是互异的正整数倍 $\pi$, 故无上界. 由 (ii) 的连续性和严格单调性, 从 $\mu$ 起增大参数, 终相位依次经过

$$
\beta_h,\quad \pi,\quad \pi+\beta_h,\quad 2\pi,\quad 2\pi+\beta_h,\quad\ldots,
$$

每个水平恰好一次. 由于 $\mu$ 以下没有特征值, 两列的编号都已确定. $\square$

在假设 (A) 下, 把这个编号应用到 [[#^eq-stdform|(9.5)]], 取 $p=r=1$, 势为 $-Q$, 左端角为 $\alpha'$, 就能读出 [[#^eq-eig-cond|(9.26)]] 中的 $k$. 右端为 Dirichlet 时 $\beta'=0$, 第 $n$ 个水平对应 $k=n$; 右端为 Robin 时 $0<\beta'<\pi$, 对应 $k=n-1$. 求 Weyl 主项时, 这一个序号的差别只产生有界的计数偏移.

### 9.8.2 可积系数下的交错与振荡

^integrable-oscillation

> [!note] 定理 9.4. 固定左端条件时的特征值交错

^one-end-interlacing

对每个 $a<t\le b$, 每个实数 $h$ 和每个 $n\ge1$, 有

$$
\nu_n(t;h)<\delta_n(t)<\nu_{n+1}(t;h).
$$

若 $h_1<h_2$, 还有

$$
\nu_n(t;h_1)<\nu_n(t;h_2)<\delta_n(t)<\nu_{n+1}(t;h_1).
$$

**证明.**

右端条件改变时, 左端初值解不变. 由[[#^moving-end-phase-index|相位编号引理]], 只须比较同一个严格递增函数 $\Theta(t,\cdot)$ 的取值. 因 $0<\beta_h<\pi$, 有

$$
(n-1)\pi+\beta_h<n\pi<n\pi+\beta_h.
$$

这就得到第一组不等式. 又因 $h=-\cot\beta_h$ 随 $\beta_h$ 严格递增, $h_1<h_2$ 时有 $\beta_{h_1}<\beta_{h_2}$. 所以 $\nu_n(t;h_1)<\nu_n(t;h_2)$, 再用第一组不等式即得第二组. $\square$

固定 $t$, 按[[#^counting|不超过阈值的计数约定]], 将右 Dirichlet 谱和右 Robin 谱的计数函数分别记为 $N_\delta,N_h$. 由相位编号, 对每个 $\lambda\in\mathbb R$,

$$
\begin{gathered}
N_\delta(\lambda)=\left\lfloor\frac{\Theta(t,\lambda)}{\pi}\right\rfloor,\\
N_h(\lambda)=1+\left\lfloor\frac{\Theta(t,\lambda)-\beta_h}{\pi}\right\rfloor.
\end{gathered}
$$

当 $\lambda$ 处在某个 $[\nu_n(t;h),\delta_n(t))$ 中时, $N_h-N_\delta=1$, 其余各处为零. 左端点已计入 $\nu_n$, 到右端点又计入了 $\delta_n$, 两个计数重新相等. 同理, $h_1<h_2$ 时, $N_{h_1}-N_{h_2}$ 在各个 $[\nu_n(t;h_1),\nu_n(t;h_2))$ 上为 $1$, 其余各处为零.

在[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数条件 (5.4)]]下, 还可从型域看出为什么计数至多差一项. 在右 Robin 型域中加上 $f(t)=0$, 由端点迹的连续性及仿射函数 $(x-a)/(t-a)$ 可知, 所得子空间闭且余维为一. 在其上, [[自伴边界条件与Hilbert空间框架#^sl-form|(5.7)]] 中的 $h|f(t)|^2$ 消失. 由[[#^form-count-constraint|型域约束与计数的关系]]得 $\nu_n(t;h)\le\delta_n(t)\le\nu_{n+1}(t;h)$; 相应的预解算子之差见[[Green函数预解式与紧性#习题 6.6|习题 6.6]].

为什么[[#^one-point-cut|推论 9.4]]后的例子中, 固定中点前后的两列谱却有公共值? 固定中点后, 两段在该点的通量无须相等, 而原来在中点取零的振型仍满足新增的约束. 若只改变右端条件, 两个问题仍在整个区间上解同一个方程. 在同一个谱参数下, 左端条件使两个非零解成比例. 同一个解若满足两种不同的右端条件, 就有 $u(t)=v(t)=0$, 与初值唯一性矛盾.

若只改变左端条件, 同时反射区间和三个系数. 在反射 $x\mapsto a+t-x$ 下通量变号, 左端条件 $w_y(a)=h_a y(a)$ 就变成参数为 $h_a$ 的右 Robin 条件, 因而也有上述交错关系. 若两端一起改变, 又可能有公共值, 如均匀弦上的 $\lambda_{n+1}^N=\lambda_n^D$.

> [!note] 推论 9.6. 实分离条件下的振荡定理

^separated-oscillation

在有限区间 $(a,b)$ 上设 $p,r>0$ 几乎处处, $1/p,q,r\in L^1(a,b)$ 均为实函数. 按[[#^integrable-regular|命题 9.4]]在两端各取一个实分离条件. 将全部特征值从最低的一项起排为 $\lambda_1<\lambda_2<\cdots$. 则 $\lambda_n$ 的每个非零实本征函数在 $(a,b)$ 内恰有 $n-1$ 个零点, 在这些零点处通量非零且函数变号.

**证明.**

只须数 $u(\cdot,\lambda_n)$ 的零点. 在[[#^moving-end-phase-index|相位编号引理]]中取 $t=b$. 右端为 Dirichlet 时终相位为 $n\pi$, 右端为 Robin 时终相位为 $(n-1)\pi+\beta_h$. 因而

$$
(n-1)\pi<\Theta(b,\lambda_n)\le n\pi.
$$

相位从 $\alpha\in[0,\pi)$ 出发, 由连续性, 在开区间内必经过 $j\pi$ $(1\le j\le n-1)$. 由[[#^flux-crossing|零点处的单向穿越]], 每个水平只经过一次, 且在离开左端后相位始终为正. 若在内部达到 $n\pi$, 此后就始终大于 $n\pi$, 与终相位矛盾. 所以恰有这 $n-1$ 个内部零点, 每次穿越时通量非零且 $u$ 变号. $\square$

#### 变号时普通导数可以为零.

^flat-crossing

在 $[-1,1]$ 上取 $q=0$, $r=1$, $p(x)=1/(2|x|)$ ($x\ne0$), $p(0)=1$. 此时 $1/p=2|x|$ 几乎处处. 取 $u(x)=x|x|$, 则 $u'(x)=2|x|$, $pu'=1$ 几乎处处. 所以通量的绝对连续代表是 $w_u\equiv1$, 特别是 $w_u(0)=1$, 而 $u'(0)=0$. 由 $w_u'=0$ 及

$$
w_u(-1)=-u(-1),\qquad w_u(1)=u(1),
$$

知 $u$ 是两端 Robin 参数都为 $-1$ 时特征值 $0$ 的本征函数. 它只在原点有一个零点, 由振荡定理得 $\lambda_2=0$, 因而 $\lambda_1<0$. 在原点两侧展开方程得 $u''-u'/x=0$, 系数 $-1/x$ 不能连续延拓到原点, 因而[[Sturm比较定理与零点交错#^ode-simple-zero|零点简单性引理 3.1]]在这里不适用.

[[Sturm比较定理与零点交错#^sturm-separation|第 三 章的 Sturm 分离定理]]比较同一方程的两个线性无关实解的零点. 在[[#^one-end-interlacing|定理 9.4]]中, 改变一个端点条件, 交错的是两列特征值. 现在两端条件都不变, 看同一列谱中相邻两个振型的零点怎样排列.

> [!note] 推论 9.7. 相邻本征函数的零点严格交错

^adjacent-nodes

在[[#^separated-oscillation|推论 9.6]]的假设下, 固定两端的实分离条件. 将 $\lambda_n$ 的非零实本征函数在 $(a,b)$ 内的零点从左到右记为 $x_{n,1},\ldots,x_{n,n-1}$. 当 $n\ge2$ 时,

$$
x_{n+1,j}<x_{n,j}<x_{n+1,j+1},\qquad 1\le j<n.
$$

也就是说, 第 $n$ 个本征函数的内部零点把 $(a,b)$ 分成 $n$ 个开区间, 每个区间内恰有第 $n+1$ 个本征函数的一个零点. 这句话对 $n=1$ 也成立.

**证明.**

当 $n\ge2$ 时, 先从左端数. 第 $n$ 个本征函数是 $u(\cdot,\lambda_n)$ 的非零常数倍. 固定 $1\le j<n$, 在 $x_{n,j}$ 处比较两个参数, 由[[#^moving-end-phase-index|相位编号引理]]得

$$
\Theta(x_{n,j},\lambda_{n+1})>\Theta(x_{n,j},\lambda_n)=j\pi.
$$

初角 $\alpha<\pi$, 故 $\Theta(\cdot,\lambda_{n+1})$ 在到达 $x_{n,j}$ 以前已经过 $j\pi$. 由整数倍 $\pi$ [[#^flux-crossing|的单向穿越]], 经过这个水平的点正是 $x_{n+1,j}$. 这里用的是相位关于谱参数的严格单调性, 不要求相位沿 $x$ 单调.

再从右端数. 令 $R(x)=a+b-x$, $\widetilde p=p\circ R$, $\widetilde q=q\circ R$, $\widetilde r=r\circ R$. 对反射后的解 $\widetilde u=u\circ R$, 通量为 $\widetilde v=-v\circ R$, 故

$$
\widetilde u'=\frac{\widetilde v}{\widetilde p},\qquad
\widetilde v'=(\widetilde q-\lambda\widetilde r)\widetilde u
$$

几乎处处成立. 两端条件互换: Dirichlet 条件仍为 Dirichlet 条件, 右端的 $v(b)=-h_bu(b)$ 变为左端的 $\widetilde v(a)=h_b\widetilde u(a)$, 左端的 Robin 条件同理. 反射两次回到原问题, 故谱和编号不变. $x_{n,j}$ 从右数是第 $n-j$ 个零点, 在第 $n+1$ 个振型中从右数第 $n-j$ 个零点是 $x_{n+1,j+1}$. 对反射后的问题用刚证的不等式, 得

$$
R(x_{n+1,j+1})<R(x_{n,j}).
$$

因 $R$ 严格递减, 便得另一半不等式. 由此 $x_{n+1,1}$ 和 $x_{n+1,n}$ 分别落在最左和最右的开区间内, 其余各区间内也恰有一个零点. 当 $n=1$ 时, 两个振型的内部零点数分别为 $0$ 和 $1$. $\square$

### 9.8.3 可积系数的等效弦长与零点分布

^sec-flux-weyl

> [!note] 定理 9.5. 可积系数的 Weyl 公式与零点分布

^flux-weyl

在有限区间 $(a,b)$ 上设 $p,q,r$ 实值, $p,r>0$ 几乎处处, $1/p,q,r\in L^1(a,b)$. 对 $-(pu')'+qu=\lambda ru$ 取固定的实分离条件 [[#^bc-original|(9.2)]], 通量取绝对连续代表. 令

$$
s(x)=\int_a^x\sqrt{\frac{r(t)}{p(t)}}\,dt,\qquad \ell_{\mathrm L}=s(b).
$$

按 [[#^counting|(9.24)]] 从最低特征值起计数, 则

$$
\begin{aligned}
N(\lambda)&=\frac{\ell_{\mathrm L}}{\pi}\sqrt\lambda+o(\sqrt\lambda)
&&(\lambda\to+\infty),\\
\lambda_n&=\left(\frac{n\pi}{\ell_{\mathrm L}}\right)^2\bigl(1+o(1)\bigr)
&&(n\to\infty).
\end{aligned}
$$

将内部零点按[[#^adjacent-nodes|推论 9.7]]编号, 则

$$
\max_{1\le j<n}\left|\frac{s(x_{n,j})}{\ell_{\mathrm L}}-\frac jn\right|
\longrightarrow0\qquad(n\to\infty).
$$

**证明.**

由 Cauchy–Schwarz 不等式, $\ell_{\mathrm L}\le\|r\|_1^{1/2}\|1/p\|_1^{1/2}<\infty$. 被积函数几乎处处为正, 故 $s$ 绝对连续且严格递增, $\ell_{\mathrm L}>0$. 在 [[#^eq-liouville|(9.3)]] 中只用这个长度变量, 不必对 [[#^eq-f|(9.4)]] 中的 $F$ 求导. 要同时估计所有零点的位置, 就要把相位从 $a$ 一直估计到任意的 $x$, 而不只估计到 $b$.

#### (i) 在每一段上缩放相位.

^flux-weyl-scale

取 $\lambda=\kappa^2$, $\kappa>0$. 沿用左端初值解 $u$, 通量 $v$ [[#^flux-phase-branches|和相位]] $\Theta$, 暂略去参数 $\kappa^2$. 将 $[a,b]$ 分成 $m$ 段, 令阶梯函数 $h$ 在各开段上分别等于正常数 $h_1,\ldots,h_m$. 这里 $h$ 只用来缩放相位, 右端 Robin 参数另记作 $h_b$. 在第 $k$ 个闭段上取

$$
\vartheta_k=\arg(v+i\kappa h_k u).
$$

与[[#^scaled-phase|缩放相位引理]]一样, 比较 $(v,u)$ 与 $(v,\kappa h_k u)$ 的方向. 两向量的内积 $v^2+\kappa h_k u^2$ 恒正, 故在该段左端恰有一个辐角与 $\Theta$ 相差小于 $\pi/2$. 向量 $(v,\kappa h_k u)$ 绝对连续且远离原点, 故接续所得的辐角绝对连续, 且在全段上仍有 $|\vartheta_k-\Theta|<\pi/2$. 在公共分点上, 两段各用本段的缩放因子, 不要求两个辐角相等. 若在分点处 $u=0$ 或 $v=0$, 两侧的辐角都等于该点的 $\Theta$.

由 $u'=v/p$, $v'=(q-\kappa^2 r)u$, 在该段上几乎处处有

$$
\begin{gathered}
\frac{\vartheta_k'}{\kappa}
=\frac{h_k(vu'-uv')}{v^2+\kappa^2 h_k^2u^2}\\
=\frac{h_k}{p}\cos^2\vartheta_k
+\frac r{h_k}\sin^2\vartheta_k\\
-\frac q{\kappa^2 h_k}\sin^2\vartheta_k.
\end{gathered}
$$

前两项之和是 $h_k/p$ 和 $r/h_k$ 的加权平均. 这两个正数的几何平均正是 $s'=\sqrt{r/p}$, 也在这两个数之间. 因而

$$
\left|\frac{\vartheta_k'}{\kappa}-s'\right|
\le\left|\frac{h_k}{p}-\frac r{h_k}\right|+\frac{|q|}{\kappa^2 h_k}.
$$

从 $a$ 到 $x$ 逐段积分, 最后一段只积到 $x$. 每段把 $\vartheta_k$ 的增量换成 $\Theta$ 的增量, 两端合计误差小于 $\pi$. 相加时 $\Theta$ 在分点处的值相消. 记 $E(h)$ 为下式中的积分 (对任意正可测函数都有意义), $h_*$ 为各段取值的最小值:

$$
E(h)=\int_a^b\left|\frac hp-\frac rh\right|\,dx,\qquad h_*=\min_{1\le k\le m}h_k.
$$

由 $\Theta(a,\kappa^2)=\alpha$, 得

$$
\begin{gathered}
\sup_{a\le x\le b}\left|\frac{\Theta(x,\kappa^2)}{\kappa}-s(x)\right|\\
\le E(h)+\frac{\alpha+m\pi}{\kappa}+\frac{\|q\|_1}{\kappa^2h_*}.
\end{gathered}
$$

#### (ii) 怎样选取阶梯函数?

^flux-weyl-steps

要使 $h/p=r/h$, 应取 $g=\sqrt{pr}$. 但 $g$ 未必可积, 也未必有正下界. 先取 $M>1$, 把 $g$ 夹在 $1/M$ 和 $M$ 之间, 记

$$
g_M=\min\{M,\max\{1/M,g\}\}.
$$

在 $g>M$ 处, $r/M-M/p$ 非负且不超过 $r/M$; 在 $g<1/M$ 处, $1/(Mp)-Mr$ 非负且不超过 $1/(Mp)$. 在 $1/M\le g\le M$ 处, $g_M/p=r/g_M$. 因而

$$
E(g_M)\le\frac{\|r\|_1+\|1/p\|_1}{M}.
$$

再取有限测度 $d\mu=(1/p+r)\,dx$. 若 $1/M\le h\le M$, 则

$$
\begin{gathered}
E(h)\le E(g_M)\\
+\int_a^b |h-g_M|\left(\frac1p+\frac r{h g_M}\right)dx\\
\le E(g_M)+M^2\|h-g_M\|_{L^1(\mu)}.
\end{gathered}
$$

固定 $M$ 后, 可用有限个区间上的阶梯函数在 $L^1(\mu)$ 中任意逼近 $g_M$. 事实上, 先将它的值域分成小段, 得到一致逼近它的简单函数. 对简单函数中的每个可测集 $A$, 由 Lebesgue 测度的正则性, 可取紧集 $K$ 和开集 $G$, 使 $K\subseteq A\subseteq G\subseteq(a,b)$ 且 $G\setminus K$ 的长度任意小. 用含在 $G$ 中的有限个开区间盖住 $K$, 以它们的并代替 $A$, 则对称差包含在 $G\setminus K$ 中. 由积分的绝对连续性, 对称差的 $\mu$ 测度也可任意小, 这就是两个示性函数的 $L^1(\mu)$ 距离. 汇集所有区间的端点作分点, 就得到阶梯函数. 再将它的值夹在 $1/M$ 和 $M$ 之间, 误差不会增大.

所以给定 $\varepsilon>0$, 可先选 $M$ 使 $E(g_M)<\varepsilon/2$, 再选 $h$ 使 $M^2\|h-g_M\|_{L^1(\mu)}<\varepsilon/2$. 固定这个 $h$ 让 $\kappa\to\infty$, 此时段数 $m$ 和正下界 $h_*$ 都与 $\kappa$ 无关, 故 (i) 中一致误差的上极限不超过 $E(h)<\varepsilon$. 由 $\varepsilon$ 的任意性,

$$
\frac{\Theta(x,\kappa^2)}{\kappa}\longrightarrow s(x)
\qquad\text{在 }[a,b]\text{ 上一致成立}.
$$

#### (iii) 在右端数特征值, 在区间内数零点.

^flux-weyl-count

计数仍用初角固定为 $\alpha$ 的 $\Theta$. 由[[#^moving-end-phase-index|相位编号引理]], 第 $n$ 个右端水平是 $(n-1)\pi+\gamma$, 其中

$$
\gamma=
\begin{cases}
\pi,&\beta=0\quad\text{(Dirichlet)},\\
\beta,&0<\beta<\pi\quad\text{(Robin)}.
\end{cases}
$$

因 $\Theta(b,\lambda)>0$ 且随 $\lambda$ 严格递增, 对每个实数 $\lambda$ 都有

$$
\begin{gathered}
N(\lambda)=\left\lfloor\frac{\Theta(b,\lambda)-\gamma}{\pi}\right\rfloor+1,\\
\left|N(\lambda)-\frac{\Theta(b,\lambda)}{\pi}\right|<1.
\end{gathered}
$$

低于第一个水平时计数为零, 恰到某一水平时已计入该项, 负特征值与零特征值也在此列. 在 (ii) 中取 $x=b$, 即得计数公式的主项.

由[[#^integrable-regular|命题 9.4]], $\lambda_n\to+\infty$ 且各项单重. 对充分大的 $n$ 令 $\kappa_n=\sqrt{\lambda_n}$. 由 $N(\lambda_n)=n$ 得 $n/\kappa_n\to\ell_{\mathrm L}/\pi$, 取倒数再平方即得特征值公式. 又 $\Theta(x_{n,j},\lambda_n)=j\pi$, 在 $s(x_{n,j})/\ell_{\mathrm L}$ 和 $j/n$ 之间插入 $j\pi/(\kappa_n\ell_{\mathrm L})$, 用 $j/n\le1$ 得

$$
\begin{gathered}
\max_{1\le j<n}\left|\frac{s(x_{n,j})}{\ell_{\mathrm L}}-\frac jn\right|\\
\le\frac1{\ell_{\mathrm L}}\sup_{a\le x\le b}
\left|s(x)-\frac{\Theta(x,\lambda_n)}{\kappa_n}\right|\\
+\left|\frac{n\pi}{\kappa_n\ell_{\mathrm L}}-1\right|.
\end{gathered}
$$

右边两项都趋于零, 这里允许 $j$ 随 $n$ 改变. $\square$

#### 能看出一个零点间距内的偏差吗?

^nodal-spacing

在 $(0,L)$ 上取 $p=r=1$, $q=0$, 左端 Neumann, 右端 Dirichlet. 此时 $s(x)=x$, $\ell_{\mathrm L}=L$. 第 $n$ 个振型为 $\cos((n-\tfrac12)\pi x/L)$, 故

$$
\begin{gathered}
\frac{x_{n,j}}L=\frac{j-1/2}{n-1/2},\\
\frac{j}{n}-\frac{x_{n,j}}L=\frac{n-j}{2n(n-1/2)}\\
(1\le j<n).
\end{gathered}
$$

差值对 $j$ 一致趋于零. 但取 $j=1$, 当 $n\ge3$ 时, 把 $L/n-x_{n,1}$ 除以 $x_{n,2}-x_{n,1}=L/(n-1/2)$, 所得 $(n-1)/(2n)$ 却趋于 $1/2$. 这就说明了为什么定理估计的是位置的绝对误差, 而非相对于零点间距的误差.

要使 $E(h)$ 趋于零, 所需的段数 $m$ 可能趋于无穷, 因而上述估计没有给出有界的计数余项. 在[[#^eq-positivity|假设 (A)]]下, [[#^eq-weyl-count|(9.28)]] 和 [[#^eq-weyl-eig2|(9.31)]] 还分别给出 $O(1)$ 和 $O(n)$ 的余项. [[#^piecewise-weyl|有限个光滑段]]和[[#^integrable-schrodinger|可积势的 Schrödinger 方程]]的计数余项也都是 $O(1)$.

零点按等效弦长分布, 按原来的长度却未必均匀. 回到$u(x)=x|x|$ 的[[#^flat-crossing|例子]]. 此时 $r=1$, $1/p=2|x|$ 几乎处处, 故对 $0\le x\le1$ 有

$$
\frac{s(x)}{\ell_{\mathrm L}}=\frac{1+x^{3/2}}2.
$$

若 $1\le j_n<n$ 且 $j_n/n\to3/4$, 则 $s(x_{n,j_n})/\ell_{\mathrm L}\to3/4$. 因 $s(0)/\ell_{\mathrm L}=1/2$, 对充分大的 $n$ 有 $x_{n,j_n}>0$. 代入上式得 $x_{n,j_n}\to2^{-2/3}$, 而区间 $[-1,1]$ 上从左端量起的四分之三处是 $x=1/2$.

### 9.8.4 * 移动端点与追踪零点

^motion-of-zeros

$x|x|$ 的[[#^flat-crossing|例子]]中, 零点处的普通导数为零, 不能用它作分母求零点的速度. 本小节回到[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数条件 (5.4)]]: $p\in C^1[a,b]$, $q,r\in C[a,b]$ 均为实函数, $p,r>0$ 处处成立. 此时 $v=pu'$ 逐点成立. 固定左端条件, 让右端点 $t$ 移动. 反过来, 固定谱参数 $\lambda$, 端点移到哪里时 $\lambda$ 恰是第 $n$ 个特征值?

> [!note] 定理 9.6. 移动 Dirichlet 端点与零点速度

^moving-dirichlet-zero-speed

设系数满足 [[自伴边界条件与Hilbert空间框架#^regular-coefficients|(5.4)]], 固定左端条件. 对每个 $n\ge1$, $t\mapsto\delta_n(t)$ 在 $(a,b]$ 上连续且严格递减. 对 $a<t<b$, 记 $u_n(x)=u(x,\delta_n(t))$, 则

$$
\delta_n'(t)=-\frac{p(t)u_n'(t)^2}{\displaystyle\int_a^t r(s)u_n(s)^2\,ds}<0.
$$

从左至右给 $u(\cdot,\lambda)$ 在 $(a,b]$ 中的零点编号, 不计 $a$ 而计入 $b$. 第 $n$ 个零点 $x_n(\lambda)$ 存在当且仅当 $\lambda\ge\delta_n(b)$. 函数 $x_n:[\delta_n(b),\infty)\to(a,b]$ 是 $\delta_n$ 的反函数. 当 $\lambda>\delta_n(b)$ 时, 记 $x=x_n(\lambda)$, 则

$$
x_n'(\lambda)=-\frac{\displaystyle\int_a^x r(s)u(s,\lambda)^2\,ds}
{p(x)u'(x,\lambda)^2}<0.
$$

**证明.**

现在 $p\in C^1$, $q,r$ 连续, 左端初值 $(\sin\alpha,\cos\alpha)$ 与 $\lambda$ 无关. 由[[完备性与Fourier收敛#^dirichlet-phase-crossing|谱参数变分引理 7.1]]及其局部辐角的构造, $\Theta$ 关于 $(x,\lambda)$ 连续可微, 且

$$
\begin{gathered}
\Theta_\lambda(x,\lambda)\\
=\frac{\displaystyle\int_a^x r(s)u(s,\lambda)^2\,ds}{u(x,\lambda)^2+v(x,\lambda)^2}>0\\
(x>a),\\
\Theta_x\big|_{u=0}=\frac1p.
\end{gathered}
$$

由[[#^moving-end-phase-index|相位编号引理]], $\delta_n(t)$ 是 $\Theta(t,\lambda)=n\pi$ 的唯一解. 因 $\Theta_\lambda>0$, 隐函数定理给出内部的连续可微性. 在 $t=b$ 处, 任取 $\varepsilon>0$, 参数 $\delta_n(b)\pm\varepsilon$ 对应的两个相位分居 $n\pi$ 两侧. 由连续性, 当 $t$ 充分靠近 $b$ 时仍然如此, 这就给出左连续性.

沿 $\Theta(t,\delta_n(t))=n\pi$ 求导. 因 $u_n(t)=0$, 有 $\Theta_x=1/p(t)$, 代入 $\Theta_\lambda$ 的积分式得

$$
\delta_n'(t)=-\frac{\Theta_x}{\Theta_\lambda}
=-\frac{1}{p(t)}\frac{v(t,\delta_n(t))^2}{\displaystyle\int_a^t r(s)u_n(s)^2\,ds}.
$$

因 $v(t,\delta_n(t))=p(t)u_n'(t)\ne0$, 这正是所求的严格负导数. 结合左连续性即得整个区间上的严格递减.

现在固定 $\lambda$. 由整数倍 $\pi$ 处的[[#^flux-crossing|单向穿越]], $(a,b]$ 中有第 $n$ 个零点当且仅当 $\Theta(b,\lambda)\ge n\pi$, 亦即 $\lambda\ge\delta_n(b)$. 在这个范围内,

$$
\begin{gathered}
x_n(\lambda)=t\\
\Longleftrightarrow \Theta(t,\lambda)=n\pi\\
\Longleftrightarrow \delta_n(t)=\lambda.
\end{gathered}
$$

等号 $\lambda=\delta_n(b)$ 对应 $x_n=b$, 此时开区间内恰有 $n-1$ 个零点. 左端也取 Dirichlet 条件时, 这就回到[[完备性与Fourier收敛#^dirichlet-oscillation|Dirichlet 振荡定理 7.3]]. 若 $\lambda>\delta_n(b)$, 则 $x_n(\lambda)<b$, 由反函数定理, 对 $\delta_n(x_n(\lambda))=\lambda$ 求导得 $x_n'(\lambda)=1/\delta_n'(x_n(\lambda))$. $\square$

特别地, 两端均取 Dirichlet 条件时, 对任意两个非退化闭区间 $I\subsetneq J\subset[a,b]$, 同一序号的特征值满足 $\lambda_n^D(J)<\lambda_n^D(I)$. 先向右扩张, 再向左扩张; 后一步作反射 $x\mapsto -x$, 同时反射三个系数, 就化为移动右端的情形. 两步中至少一步移动了端点, 故总比较严格.

> [!example] 例 9.3. 常系数弦上的两个互逆函数

^constant-string-zero-speed

对 $n\ge1$, 记 $\gamma_n=(n-\tfrac12)\pi$. 取 $a=0$, $p=r=1$, $q=0$, 左端 Neumann. 当 $\lambda>0$ 时, $u(x,\lambda)=\cos(\sqrt\lambda x)$. 对 $\lambda\ge\gamma_n^2/b^2$ 和 $0<t\le b$, 分别有

$$
\begin{gathered}
x_n(\lambda)=\frac{\gamma_n}{\sqrt\lambda},\\
\delta_n(t)=\frac{\gamma_n^2}{t^2},\\
\nu_n(t;0)=\frac{(n-1)^2\pi^2}{t^2}.
\end{gathered}
$$

取 $0<t<b$. 在 $\lambda=\delta_n(t)$ 处, $\int_0^t u^2\,dx=t/2$, $u'(t)^2=\gamma_n^2/t^2$. 代入[[#^moving-dirichlet-zero-speed|端点与零点的速度公式]], 分别得 $-2\gamma_n^2/t^3$ 和 $-t^3/(2\gamma_n^2)$, 正好互为倒数. 右端改成 Neumann 后最低特征值恒为零, 严格下降已经失效.

> [!example] 例 9.4. 移动 Neumann 端点时最低特征值可以上升

^neumann-growing-interval

仍取 $a=0$, $p=r=1$, 两端 Neumann, 改取 $q(x)=x$. 记 $\nu(t)=\nu_1(t;0)$. 由[[#^moving-end-phase-index|相位编号引理]], $\Theta(t,\nu(t))=\pi/2$. 此处 $v(t)=0$, $u(t)\ne0$, 故 $\Theta_x=-v'/u=\nu(t)-t$. 在 $0<t<b$ 处由隐函数求导得

$$
\nu'(t)=\frac{t-\nu(t)}{\Theta_\lambda(t,\nu(t))}.
$$

以常数 $1$ 作试探函数, 由[[特征值的变分刻画与单调性#^courant-fischer|最低特征值的变分刻画]]得 $\nu(t)\le t^{-1}\int_0^t x\,dx=t/2<t$, 所以 $\nu'(t)>0$. 在移动的 Dirichlet 端点, 零点处的相位速度固定为 $1/p$; 在 Neumann 端点, 势与谱参数的大小关系会改变这个符号.

> [!note] 注 9.7. 下一章的问题

Weyl 公式告诉我们 $\lambda_n$ 随 $n$ 怎样增长. [[特征值的变分刻画与单调性#^eq-form-parseval|型展开 (8.2)]]又把能量写成带谱权的平方和. 从[[从L2展开到能量空间#^energy-domain-id|能量域的刻画 (10.2)]]出发, 可以问: 若要连同导数一起逼近, Fourier 系数需要怎样衰减, [[从L2展开到能量空间#^fourier-boundary-errors|端点条件对 Fourier 截断 (§10.4)]]又有什么影响?

## 9.9 习题

##### 习题 9.1

[[#习题 9.1 的解答|查看解答]]

**[主线]** 在 $[0,\pi]$ 上取 $Q\equiv -1$, $\theta(0,\lambda)=0$. 先取 $Q_0=0$, 求 [[#^eq-main-estimate|(9.21)]] 在 $\lambda\ge1$ 时给出的常数 $C_1$. 再取 $Q_0=-1$, 说明 [[#^eq-const-bound|(9.16)]] 适用于哪些 $\lambda$, 并求其中的 $C_\theta$. 当 $\lambda\ge2$ 时, 记 $\kappa=\sqrt{\lambda-1}$. 求 $\max_{0\le s\le\pi}|\theta(s,\lambda)-\kappa s|$ 的精确值及其在 $\lambda\to+\infty$ 时的极限. 右端误差 $\theta(\pi,\lambda)-\pi\sqrt\lambda$ 是否趋于零?

##### 习题 9.2

[[#习题 9.2 的解答|查看解答]]

**[主线]** 设实特征值按重数从 $n=1$ 排列, $\lambda_1\le\lambda_2\le\cdots\to+\infty$. 允许有限重数, 不预设重数有共同上界. 按 [[#^counting|(9.24)]] 计数. 证明对 $A>0$, 仍有 $N(\lambda)\sim A\sqrt\lambda$ 当且仅当 $\lambda_n\sim(n/A)^2$.

##### 习题 9.3

[[#习题 9.3 的解答|查看解答]]

**[基础]** 在 $[0,1]$ 上取 $p=1$, $r=(1+x)^2$, $q=0$, 两端取 Dirichlet 条件. 计算 Liouville 长度 $\ell_{\mathrm L}$ 和 $\lambda_n$ 的 Weyl 主项.

##### 习题 9.4

[[#习题 9.4 的解答|查看解答]]

**[主线]** 在 $(0,2\pi)$ 上对 $-y''$ 分别取 Neumann 条件和周期条件. 按重数排序, 从哪个 $n$ 起相邻比值 $\lambda_{n+1}/\lambda_n$ 有定义? 分别求其极限和下确界. 下确界能否取到?

##### 习题 9.5

[[#习题 9.5 的解答|查看解答]]

**[拓展]** 在 $[0,L]$ 上取 $p=1$, $q=0$, 密度 $r$ 为只有有限个跳点的分段常数函数, $0<a\le r\le A$. 取两端 Dirichlet 条件, 令 $\vartheta(0)=0$. 对 $\lambda>0$, 用缩放 Prüfer 相位 $y=\rho\sin\vartheta$, $y'=\sqrt{\lambda r}\,\rho\cos\vartheta$ 证明

$$
N(\lambda)=\frac{\sqrt\lambda}{\pi}\int_0^L\sqrt r\,dx+O(1).
$$

##### 习题 9.6

[[#习题 9.6 的解答|查看解答]]

**[拓展]** 在假设 (A) 下, 在两端 Neumann 问题与两端 Dirichlet 问题之间插入左 Dirichlet 右 Neumann 问题. 证明每次只加一个端点约束, 计数至多减少 $1$. 用维数论证推出 $\lambda_n^N\le\lambda_n^D\le\lambda_{n+2}^N$ ($n\ge1$).

##### 习题 9.7

[[#习题 9.7 的解答|查看解答]]

**[主线]** 在 $[0,t]$ 上考察两端取 Dirichlet 条件的方程 $-u''-4u=\lambda u$. 在最低特征值过零处, 求它对 $t$ 的导数, 再求满足左端条件的非零解的第一个正零点对 $\lambda$ 的导数.

各题的解答见[[#习题解答|本章末尾]].

### 习题提示

[[#习题 9.1|9.1]] 求最大值时令 $t=\kappa s$, 用向量 $(\kappa\cos t,\sin t)$ 算 $\tan(t-\theta)$. 在右端试取 $\kappa=j+1/4$, $j=1,2,\ldots$, 再估计 $\sqrt\lambda-\kappa$.

[[#习题 9.2|9.2]] 固定 $0<\varepsilon<1$. 当 $\lambda_n>0$ 时, 比较 $(1-\varepsilon)\lambda_n$ 与 $\lambda_n$ 两处的计数. 反向仍取 $n=N(\lambda)$.

[[#习题 9.3|9.3]] $\ell_{\mathrm L}=\int_0^1(1+x)\,dx=3/2$.

[[#习题 9.4|9.4]] 先剔除分母为零的比值, 再检查重特征值.

[[#习题 9.5|9.5]] 在密度为 $r_j$ 的段内取 $(y'/\sqrt{\lambda r_j},y)$ 的辐角, 则 $\vartheta'=\sqrt{\lambda r_j}$, 在跳点处比较两侧的象限, 选取使 $|\Delta\vartheta|<\pi/2$ 的相位分支. 对各段求和, 再与连续的[[#^moving-end-phase-index|通量相位]]比较.

[[#习题 9.6|9.6]] 先固定左端值, 再固定右端值. 每一步只损失一个维数.

[[#习题 9.7|9.7]] 直接解常系数方程, 将首个正零点写成 $\lambda$ 的函数. 可与[[#^moving-dirichlet-zero-speed|移动端点公式]]对照.

## 本章小结

在假设 (A) 下, 谱参数增大时, 右端相位每经过一个边界水平就计入一个特征值. 测量缩放相位的总增量, 得 $N(\lambda)=\ell_{\mathrm L}\sqrt\lambda/\pi+O(1)$, $\lambda_n=(n\pi/\ell_{\mathrm L})^2+O(n)$. 对 $p=r=1$, 这两个余项只要求[[#^integrable-schrodinger|实势可积]]. 单重性使相邻正特征值之比从大于 $1$ 的一侧趋于 $1$, 周期条件下则可以取到 $1$ (习题 [[#习题 9.4|9.4]]).

把 $m$ 段按函数值接合, 再固定接口为零, 每步增加 $m-1$ 个约束, 计数差至多 $m-1$. 换成[[#^integrable-regular|一般可积系数]], 只在各段上缩放角度, 就能用同一个一致估计求出[[#^flux-weyl|计数主项和零点分布]].

固定位置比较谱参数, 得到[[#^one-end-interlacing|单端条件改变时的谱交错]]和[[#^adjacent-nodes|相邻振型的零点交错]]. 沿区间看, 通量保证相位向上穿越整数倍 $\pi$, 由此数出[[#^separated-oscillation|每个振型的零点]]. [[#^flat-crossing|普通导数可以为零]], 求[[#^moving-dirichlet-zero-speed|零点的速度]]时则回到 [[自伴边界条件与Hilbert空间框架#^regular-coefficients|(5.4)]].

若只给 $M$ 个点值, 能达到任选 $M$ 个方向的精度吗? 从[[谱逼近与最优子空间#^kolmogorov-width|宽度的定义 19.1]]转到[[谱逼近与最优子空间#^nodal-recovery|第 19.3 节]], 比较正则 Dirichlet 弦的两种逼近. [[谱逼近与最优子空间#习题 19.6|习题 19.6]]还将比较单个模态和等效弦长对密度的响应.

## 标准参考与延伸阅读

- [[Zettl参考映射#^src-zettl|Zettl]] [1] 第 4.3 节: $1/p,q,r\in L^1$ 的正则问题, $p,r>0$ 几乎处处时有 $\lambda_n/n^2\to(\pi/\ell_{\mathrm L})^2$. 第 4.5, 4.6, 4.8 节分别讨论相位比较、零点计数和边界条件改变时的特征值比较.
- 有限谱例子见[[Zettl参考映射#^src-zettl|Zettl]] [1] 第 3.7 节, 奇异端点与自伴扩张见第 7, 10 章. 可积系数的初值问题和预解核分别可对照[[Zettl参考映射#^src-egnt-weyl|Eckhardt 等]] [28]的定理 2.2, 2.6 和定理 7.3.

## 习题解答

#### 习题 9.1 的解答

[[#习题 9.1|返回题目]]

**[主线]** 这里 $\alpha'=0$, $\ell_{\mathrm L}=\pi$, 故 $C_\theta=\pi$. 取 $Q_0=0$ 时, 缩放所用的频率是 $\sqrt\lambda$. 由 [[#^eq-phase-integral|(9.14)]], 对 $\lambda\ge1$ 有

$$
|\theta(\pi,\lambda)-\pi\sqrt\lambda|
\le\pi+\frac{\pi}{\sqrt\lambda}\le 2\pi.
$$

这就是 [[#^eq-main-estimate|(9.21)]] 给出的 $C_1=2\pi$.

取 $Q_0=-1$ 时, 频率是 $\kappa=\sqrt{\lambda-1}$, 只要 $\lambda>1$ 就可用 [[#^eq-const-bound|(9.16)]]. 以下取 $\lambda\ge2$, 使 $\kappa\ge1$. 令 $t=\kappa s$, 则初值解是 $z(s)=\sin t/\kappa$. 因 $(z',z)=(\cos t,\sin t/\kappa)$, $\theta$ 是 $(\kappa\cos t,\sin t)$ 从零角出发的连续辐角. 由[[#^eq-const-phase|常势相位公式 (9.15)]], $\vartheta=t$, $|t-\theta|<\pi/2$. 用上述向量与 $(\cos t,\sin t)$ 的行列式和内积得

$$
|\tan(t-\theta)|=\frac{(\kappa-1)|\sin t\cos t|}{\kappa\cos^2t+\sin^2t}
\le \frac{\kappa-1}{2\sqrt\kappa}.
$$

这里 $\kappa\cos^2t+\sin^2t\ge2\sqrt\kappa\,|\sin t\cos t|$, 取 $t=\arctan\sqrt\kappa\in[0,\kappa\pi]$ 就有等号. 因此

$$
\begin{gathered}
\max_{0\le s\le\pi}|\theta(s,\lambda)-\kappa s|\\
=\arctan\frac{\kappa-1}{2\sqrt\kappa}\\
\longrightarrow\frac{\pi}{2}\qquad(\lambda\to+\infty).
\end{gathered}
$$

所以当 $\lambda\ge2$ 时, $|\theta(s,\lambda)-\kappa s|$ 的最佳统一上界是 $\pi/2$. 换回频率 $\sqrt\lambda$ 时还要计入两者之差

$$
\sqrt\lambda-\kappa=\frac1{\sqrt\lambda+\kappa}\longrightarrow0.
$$

故在 $\lambda\ge2$ 时, $|\theta(\pi,\lambda)-\pi\sqrt\lambda|$ 还可用 $\pi/2+\pi/(\sqrt2+1)$ 控制.

取 $\kappa=j+1/4$, $\lambda=1+\kappa^2$, $j=1,2,\ldots$. 在 $s=\pi$ 处, $t=j\pi+\pi/4$, 故 $\tan\theta=1/\kappa$. 由 $|t-\theta|<\pi/2$ 选定分支, 得 $\theta(\pi,\lambda)=j\pi+\arctan(1/\kappa)$. 所以沿此序列,

$$
\theta(\pi,\lambda)-\pi\sqrt\lambda
=\arctan\frac{1}{\kappa}-\frac{\pi}{4}-\frac{\pi}{\sqrt\lambda+\kappa}
\longrightarrow-\frac{\pi}{4}.
$$

若改取 $\kappa=j$, 则 $\theta(\pi,\lambda)=j\pi$, 右端误差趋于零. 故右端误差没有极限.

#### 习题 9.2 的解答

[[#习题 9.2|返回题目]]

**[主线]** $N(\lambda_n)$ 是 $\lambda_n$ 最后一次出现的序号, 未必等于 $n$. 设 $N(\lambda)\sim A\sqrt\lambda$. 固定 $0<\varepsilon<1$, 对充分大的 $n$ 有 $\lambda_n>0$, 从而

$$
N((1-\varepsilon)\lambda_n)<n\le N(\lambda_n).
$$

除以 $\sqrt{\lambda_n}$, 先令 $n\to\infty$, 得

$$
A\sqrt{1-\varepsilon}
\le\liminf_{n\to\infty}\frac{n}{\sqrt{\lambda_n}}
\le\limsup_{n\to\infty}\frac{n}{\sqrt{\lambda_n}}\le A.
$$

再令 $\varepsilon\downarrow0$, 得 $n/\sqrt{\lambda_n}\to A$, 即 $\lambda_n\sim(n/A)^2$.

反之, 设 $\lambda_n\sim(n/A)^2$. 令 $n=N(\lambda)$, 则 $\lambda\to+\infty$ 时 $n\to\infty$. 因阈值处的重数全部计入, 对充分大的 $\lambda$ 有 $0<\lambda_n\le\lambda<\lambda_{n+1}$. 所以

$$
\frac{n}{n+1}\frac{n+1}{\sqrt{\lambda_{n+1}}}
\le\frac{N(\lambda)}{\sqrt\lambda}
\le\frac{n}{\sqrt{\lambda_n}}.
$$

两端都趋于 $A$, 故 $N(\lambda)\sim A\sqrt\lambda$.

#### 习题 9.3 的解答

[[#习题 9.3|返回题目]]

**[基础]** 由 $1+x>0$ 知 $\ell_{\mathrm L}=\int_0^1(1+x)\,dx=3/2$. 由[[#^eq-weyl-count|Weyl 计数公式]]及[[#^eq-weyl-eig|特征值公式]]得

$$
N(\lambda)\sim\frac{3}{2\pi}\sqrt\lambda,\qquad
\lambda_n\sim\left(\frac{2n\pi}{3}\right)^2.
$$

还可用[[#^transformed-bracket|固定边界条件的夹逼]]检查误差. 由 $s=x+x^2/2$ 得 $F(s)=(1+2s)^{1/4}$, 故 $Q=-F''/F=3/[4(1+2s)^2]$. 在 $0\le s\le3/2$ 上, $3/64\le Q\le3/4$. 两端变换后仍为 Dirichlet 条件, 因此

$$
-\frac34\le\lambda_n-\left(\frac{2n\pi}{3}\right)^2\le-\frac3{64}.
$$

#### 习题 9.4 的解答

[[#习题 9.4|返回题目]]

**[主线]** 两种边界条件下都有 $\lambda_1=0$, 故均从 $n=2$ 起比较. Neumann 谱为 $\lambda_n=(n-1)^2/4$, 比值为 $n^2/(n-1)^2>1$, 趋于 $1$ 而不取到 $1$. 周期问题的每个正整数频率 $k$ 对应 $\cos kx,\sin kx$, 故 $\lambda_{2k}=\lambda_{2k+1}=k^2$ ($k\ge1$). 偶数位置的比值为 $1$, 奇数位置的比值为 $(k+1)^2/k^2$. 极限和下确界仍为 $1$, 但下确界已取到.

#### 习题 9.5 的解答

[[#习题 9.5|返回题目]]

**[拓展]** 取满足 $y(0)=0$, $y'(0)=1$ 的解. 设内跳点为 $x_1<\cdots<x_m$, 第 $j$ 段密度为 $r_j$. 对 $\lambda>0$, 记 $\kappa_j=\sqrt{\lambda r_j}$. 题中的 $\rho,\vartheta$ 是 $(y'/\kappa_j,y)$ 的长度与辐角. 此向量与 $(y',\kappa_j y)$ 同向. 由 $y''=-\kappa_j^2y$ 和[[#^scaled-angle|缩放相位的求导公式 (9.19)]]得 $\vartheta'=\kappa_j$.

令 $\Theta$ 为向量 $(y',y)$ 的连续辐角, 取 $\Theta(0)=0$. 每段都选取与 $\Theta$ 相差小于 $\pi/2$ 的 $\vartheta$, 于是 $\vartheta(0)=0$. 接口处 $y,y'$ 连续, 正缩放不改变象限, 故跳量 $\Delta\vartheta_j=\vartheta(x_j+)-\vartheta(x_j-)$ 满足 $|\Delta\vartheta_j|<\pi/2$; 若向量在坐标轴上, 跳量为零. 两端均取内侧极限, 特别是 $\vartheta(L)=\vartheta(L-)$. 逐段积分得

$$
\begin{gathered}
\vartheta(L,\lambda)=\sqrt\lambda\int_0^L\sqrt r\,dx\\
+\sum_{j=1}^m\Delta\vartheta_j,\\

\left|\sum_{j=1}^m\Delta\vartheta_j\right|\le m\pi/2.
\end{gathered}
$$

计数要用连续相位 $\Theta$, 它在第 $j$ 段满足 $\Theta'=\cos^2\Theta+\lambda r_j\sin^2\Theta$. 在紧的 $\lambda$ 区间上, 各段右端及其对相位和参数的偏导连续有界. 故从零出发的相位也一致有界. 逐段用[[Liouville标准形#^ode-parameter-dependence|参数变分引理 2.1]], 上一段的终值是下一段的 $C^1$ 初值, 因而 $D=\partial_\lambda\Theta$ 在接口连续. 各段上

$$
D'=(\lambda r_j-1)\sin(2\Theta)D+r_j\sin^2\Theta.
$$

$D(0)=0$, 源项非负且在首段内不恒为零. 逐段用正的积分因子得 $D(L)>0$. 当 $\lambda=0$ 时 $y=x$, $\Theta(L,0)=\arctan L\in(0,\pi/2)$. 能量恒等式排除非正特征值, 逐段初值唯一性保证单重性. 所以每到达一个正整数倍的 $\pi$ 就计入一个 Dirichlet 特征值.

正缩放保持象限, $\Theta$ 与 $\vartheta$ 在同一个区间 $[k\pi,(k+1)\pi)$ 内, 到达整数倍 $\pi$ 时也同时到达. 因此

$$
\begin{gathered}
N(\lambda)=\left\lfloor\frac{\Theta(L,\lambda)}{\pi}\right\rfloor\\
=\left\lfloor\frac{\vartheta(L,\lambda)}{\pi}\right\rfloor\\
=\frac{\sqrt\lambda}{\pi}\int_0^L\sqrt r\,dx+O(1).
\end{gathered}
$$

#### 习题 9.6 的解答

[[#习题 9.6|返回题目]]

**[拓展]** 三个型域依次为 $H^1$, $\{u\in H^1:u(a)=0\}$ 和 $H_0^1$. 后一个是前一个的余维一子空间, 因为每次新加的端点取值都是非零连续泛函. 各型是同一型的限制, 由[[#^form-count-constraint|余维估计]], 每步计数至多减少 $1$. 记相邻两步的谱为 $\mu_n,\nu_n$. 前一步的前 $n+1$ 个本征函数所张成的空间与后一个型域相交, 交空间的维数至少为 $n$. 在交空间上 Rayleigh 商不超过 $\mu_{n+1}$, 用[[特征值的变分刻画与单调性#^courant-fischer|极小极大公式]]得 $\mu_n\le\nu_n\le\mu_{n+1}$. 连用两次就得到题中的 $n+2$.

#### 习题 9.7 的解答

[[#习题 9.7|返回题目]]

**[主线]** 由 $\delta_1(t)=\pi^2/t^2-4$ 知过零点是 $t=\pi/2$, 故 $\delta_1'(\pi/2)=-2\pi^2/(\pi/2)^3=-16/\pi$. 延拓左端初值解, 对 $\lambda>-4$ 有 $x_1(\lambda)=\pi/\sqrt{\lambda+4}$, 所以 $x_1'(0)=-\pi/16$. 两者互为倒数, 与[[#^moving-dirichlet-zero-speed|移动端点公式]]一致.

## 相关链接

**两种走向.** [[S1 奇异端点的选解|＊ 专题一：奇异端点的选解]] · [[从L2展开到能量空间|第 10 章：从能量到算子幂]]

**相位与计数.** [[正则Sturm-Liouville问题#1.3.1 方程与边界条件|原边界条件]] · [[Sturm比较定理与零点交错#^sturm-comparison|比较定理]] · [[边界条件与Krein模型#^krein-spectrum-table|重数与计数函数]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[特征值的变分刻画与单调性|上一章]]
- [[S1 奇异端点的选解#^bessel-legendre-endpoints|专题一]] · [[从L2展开到能量空间|下一章]]
