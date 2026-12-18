---
title: "Green 函数, 紧预解式与自伴性"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- Green 函数
- 预解式
- 紧预解式
stage_type: lecture
prerequisites:
- '[[自伴边界条件与Hilbert空间框架]]'
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\06_green.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
lecture_chapter: 6
---

# 第 6 章 Green 函数, 紧预解式与自伴性

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 用左右两端的解构造 Green 核, 证明预解算子紧, 再由可解性推出自伴性.
>
> **基本问题.** 点源处的导数为什么要跳跃? 这个跳跃怎样使积分公式给出边值问题的解?

沿用第 5 章的[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数]]与[[自伴边界条件与Hilbert空间框架#^robin-convention|分离边界条件]], 记 $H=L^2_r(a,b)$, $Lu=-(pu')'+qu$, $Au=r^{-1}Lu$ 的定义域见 [[自伴边界条件与Hilbert空间框架#^operator-domain|(5.6)]]. 给定 $f\in H$, 要解 $(A-\zeta I)y=f$, 就要在这两端条件下解 $Ly-\zeta ry=rf$. 右端的因子 $r$ 正是下面积分公式中权的来源.

## 6.1 低于下界的参数与左右解

由[[自伴边界条件与Hilbert空间框架#^form-lower|型的下界估计]]知 $Q[u]\ge-C_0\|u\|_r^2$. 固定实数 $\zeta<-C_0$. 若 $u\in D(A)$ 且 $(A-\zeta I)u=0$, 则由[[自伴边界条件与Hilbert空间框架#^operator-form|能量恒等式]],

$$
0=((A-\zeta I)u,u)_r=Q[u]-\zeta\|u\|_r^2
\ge(-C_0-\zeta)\|u\|_r^2,
$$

所以 $u=0$. 这就证明了单射性. 剩下的问题是, 对每个 $f\in H$ 怎样找到解?

取满足左端条件的非零实解 $\varphi$ 和满足右端条件的非零实解 $\psi$, 它们都满足齐次方程

$$
-(py')'+(q-\zeta r)y=0.
$$

在相应端点给定初值 $(y,py')$: Dirichlet 端点取 $(0,1)$, 左 Robin 端点取 $(1,h_a)$, 右 Robin 端点取 $(1,-h_b)$.

> [!note] 引理 6.1. 加权 Wronskian

令 $W=\varphi\psi'-\varphi'\psi$, 则 $D=pW$ 是非零常数.

**证明.**

将方程写成 $(py')'=(q-\zeta r)y$. 因而

$$
(pW)'=\varphi(p\psi')'-(p\varphi')'\psi
=\varphi(q-\zeta r)\psi-(q-\zeta r)\varphi\psi=0.
$$

若 $D=0$, 在同一点取两解的数据 $(y,py')$, 所得两个向量线性相关. 由初值唯一性, 两解互为常数倍. 于是 $\varphi$ 同时满足两端条件, 与齐次问题只有零解矛盾. $\square$

## 6.2 Green 核及其测度约定

> [!note] 定义 6.1. Green 核

固定源点 $t$, 在它左边用 $\varphi$, 右边用 $\psi$. 对 $a\le x,t\le b$, 定义

$$
G_\zeta(x,t)=-\frac1D
\begin{cases}
\varphi(x)\psi(t),&x\le t,\\
\varphi(t)\psi(x),&t\le x.
\end{cases}
\tag{6.1}
$$

^green-formula

以下简记 $G=G_\zeta$. 定义积分算子 $T:H\to H$,

$$
(Tf)(x)=\int_a^bG_\zeta(x,t)f(t)r(t)\,dt.
\tag{6.2}
$$

^green-resolvent

这里 $d\mu(t)=r(t)\,dt$. 因 $\mu([a,b])<\infty$, 有 $\int|f|\,d\mu\le\mu([a,b])^{1/2}\|f\|_r$. 因而核的有界性保证积分存在且 $Tf\in H$.

> [!note] 定理 6.1. 点源响应的三个条件

$G$ 在 $[a,b]^2$ 上连续, 取实值且 $G(x,t)=G(t,x)$. 对每个 $t\in(a,b)$, 函数 $x\mapsto G(x,t)$ 满足所选的两端条件, 在 $t$ 两侧满足齐次方程, 且导数的右极限减去左极限为

$$
G_x(t+,t)-G_x(t-,t)=-\frac1{p(t)}.
\tag{6.3}
$$

^green-jump

因此 $-\partial_x(p\,\partial_xG)+(q-\zeta r)G=\delta_t$. 这个点源等式是说, 对任意 $\eta\in C_c^\infty(a,b)$, 有

$$
\int_a^b\bigl(p(x)\partial_xG_\zeta(x,t)\eta'(x)
+(q(x)-\zeta r(x))G_\zeta(x,t)\eta(x)\bigr)\,dx=\eta(t).
$$

**证明.**

在 $x=t$ 处两段的函数值同为 $-\varphi(t)\psi(t)/D$, 故 $G$ 连续. 交换 $x,t$ 只会交换两个分支, 故核对称. 对内点 $t$, 左段是 $\varphi$ 的常数倍, 右段是 $\psi$ 的常数倍, 所以各自满足齐次方程和相应的端点条件. 由 $D=pW$, 导数跳量为

$$
-\frac{\varphi(t)\psi'(t)-\varphi'(t)\psi(t)}D=-\frac1{p(t)}.
$$

把测试积分拆成 $[a,t]$ 和 $[t,b]$ 两段, 分别将 $\eta'$ 上的导数移到 $pG_x$ 上. 两段内部的积分由齐次方程消去, 外端项因 $\eta$ 有紧支撑而为零. 在 $t$ 处, 左段贡献上端项, 右段贡献下端项, 所以剩下的是

$$
p(t)\bigl(G_x(t-,t)-G_x(t+,t)\bigr)\eta(t)=\eta(t).
$$

这里正号来自分部积分的端点顺序: 它取的是左极限减去右极限, 恰与 [[#^green-jump|(6.3)]] 的跳量相反. $\square$

![[fig_green.svg|460]]

**图 6.1.** $-u''$ 的 Dirichlet Green 核截面: 函数连续, 导数在点源处有负跳量.

> [!note] 定理 6.2. 逆算子的存在性与正则性

^green-inverse

$T$ 是 $A-\zeta I:D(A)\to H$ 的双侧逆, 并且 $T:H\to H^2(a,b)$ 有界.

**证明.**

给定 $f\in H$, 令 $F=rf$, 则 $\|F\|_2\le\sqrt{\max r}\,\|f\|_r$. 为验证 $y=Tf$ 属于算子域, 将 [[#^green-resolvent|(6.2)]] 在 $t=x$ 处分开:

$$
y(x)=-\frac1D\left[\psi(x)\int_a^x\varphi(t)F(t)\,dt
+\varphi(x)\int_x^b\psi(t)F(t)\,dt\right].
$$

两个变限积分都是绝对连续函数. 在方括号内逐项求导, 由积分上限和下限产生的两项 $\psi(x)\varphi(x)F(x)$ 和 $-\varphi(x)\psi(x)F(x)$ 几乎处处抵消, 故

$$
y'(x)=-\frac1D\left[\psi'(x)\int_a^x\varphi F
+\varphi'(x)\int_x^b\psi F\right].
$$

右边仍绝对连续. 对变限积分用 Cauchy–Schwarz 不等式, 得 $\|y\|_\infty+\|y'\|_\infty\le C\|f\|_r$, 其中 $C$ 只依赖于区间, 系数, 边界条件和 $\zeta$.

再对 $py'$ 求导时, 两个变限积分贡献的项不再抵消. 此时 $F(x)$ 的系数为 $-p(\psi'\varphi-\varphi'\psi)/D=-1$. 其余项用齐次方程化简, 得

$$
(py')'=(q-\zeta r)y-F.
$$

于是 $y''=p^{-1}((q-\zeta r)y-F-p'y')\in L^2$, 且 $\|y\|_{H^2}\le C\|f\|_r$. 在 $x=a$ 处, 第一段积分为零, 故 $(y,py')$ 是 $(\varphi,p\varphi')$ 的倍数; 在 $x=b$ 处, 第二段积分为零, 数据则是 $(\psi,p\psi')$ 的倍数. 因此 $y\in D(A)$ 且 $(A-\zeta I)Tf=f$.

反过来, 对 $u\in D(A)$, 差 $u-T(A-\zeta I)u$ 属于 $D(A)$ 且满足齐次方程. 由单射性, $T(A-\zeta I)u=u$. $\square$

> [!note] 定义 6.2. 预解集与谱

设 $A$ 是闭稠定算子. 若 $A-zI:D(A)\to H$ 是双射且其逆作为 $H\to H$ 的算子有界, 就称 $z$ 为预解点. 全体预解点组成预解集 $\rho(A)$, 其补集 $\sigma(A)=\mathbb C\setminus\rho(A)$ 称为谱. 记预解算子 $R_z=(A-zI)^{-1}$. 上一定理给出 $\zeta\in\rho(A)$ 和 $R_\zeta=T$.

## 6.3 从核的对称性到紧性

> [!note] 定理 6.3. 实预解算子的对称性, 正性与紧性

^resolvent-compact-positive

当 $\zeta<-C_0$ 时, $T=R_\zeta$ 是 $H$ 上的紧自伴算子. 它有界且单射, 并且对每个 $f\ne0$ 有 $(Tf,f)_r>0$.

**证明.**

由于 $G$ 有界且 $f,g\in L^1(d\mu)$, 下列二重积分绝对收敛. 用 Fubini 定理交换次序, 再用 $G(x,t)=\overline{G(t,x)}$, 得

$$
(Tf,g)_r=\int_a^b\!\int_a^bG(x,t)f(t)\overline{g(x)}\,d\mu(t)d\mu(x)
=(f,Tg)_r.
$$

$T$ 有界且定义在整个 $H$ 上, 由[[自伴边界条件与Hilbert空间框架#^adjoint-operator|伴随的定义]]即得 $T=T^*$. 又因为 $(A-\zeta I)T=I$, 所以 $T$ 单射. 若 $f\ne0$, 则 $u=Tf\ne0$. 由 $A$ 的对称性和型下界,

$$
(Tf,f)_r=(u,(A-\zeta I)u)_r
=Q[u]-\zeta\|u\|_r^2\ge(-C_0-\zeta)\|u\|_r^2>0.
$$

这里控制的是 $\|u\|_r=\|Tf\|_r$, 不是 $\|f\|_r$. 由[[#^green-inverse|逆算子的正则性]], $T$ 把 $H$ 的有界列送到 $H^2$ 的有界列, 因而也在 $H^1$ 中有界. 利用[[自伴边界条件与Hilbert空间框架#^sobolev-compact|紧嵌入]], 就能选出在 $H$ 中收敛的子列.

也可以只用核的连续性证明紧性. 将正方形分成小矩形, 在每个小矩形内取一点, 用该点的核值作为这块上的常值. 当网格直径趋于零时, 由一致连续性, 这些阶梯核 $G_m$ 一致收敛到 $G$. 把 [[#^green-resolvent|(6.2)]] 中的核换成 $G_m$ 得 $T_m$. 它的值域包含在有限个区间指示函数张成的空间内, 所以是有限秩算子. 对 $\|f\|_r\le1$, 有 $|\bigl((T-T_m)f\bigr)(x)|\le\|G-G_m\|_\infty\,\mu([a,b])^{1/2}$, 故

$$
\|T-T_m\|=\sup_{\|f\|_r\le1}\|(T-T_m)f\|_r
\le\mu([a,b])\|G-G_m\|_\infty\longrightarrow0.
$$

设 $\|f_n\|_r\le B$. 每个 $(T_mf_n)_n$ 都是有限维空间中的有界列, 有收敛子列. 依次对 $T_1,T_2,\ldots$ 选子列, 再取对角子列 $(f_{n_k})$, 则对每个固定的 $m$, $(T_mf_{n_k})_k$ 都收敛. 由

$$
\|Tf_{n_j}-Tf_{n_k}\|_r
\le 2B\|T-T_m\|+\|T_mf_{n_j}-T_mf_{n_k}\|_r,
$$

先取 $m$ 足够大, 再取 $j,k$ 足够大, 可知 $(Tf_{n_k})$ 是 Cauchy 列. 由 $H$ 完备, 它收敛. $\square$

> [!note] 注 6.1. 同一积分算子的两种核表示

若写成 $(Tf)(x)=\int K(x,t)f(t)\,dt$, 则 $K(x,t)=G(x,t)r(t)$, 一般并不对称. 把内积中的权也计入, 就有 $r(x)K(x,t)=r(t)\overline{K(t,x)}$. 换用等距映射 $U:L^2_r\to L^2$, $Uf=\sqrt r\,f$, 则 $UTU^{-1}$ 在普通 $L^2$ 中的核为 $\sqrt{r(x)r(t)}G(x,t)$, 是实对称的. 它的平方积分就是带权 Hilbert–Schmidt 积分 $\iint |G(x,t)|^2r(x)r(t)\,dx\,dt<\infty$.

## 6.4 一个实满射点足以证明自伴

> [!note] 定理 6.4. 实满射点判据

^real-surjectivity

设 $A$ 稠定且对称. 若对某实数 $\zeta$, $\operatorname{ran}(A-\zeta I)=H$, 则 $A=A^*$.

**证明.**

由对称性知 $A\subset A^*$. 给定 $g\in D(A^*)$, 要证明 $g\in D(A)$, 先利用满射性找 $u\in D(A)$ 使

$$
(A-\zeta I)u=(A^*-\zeta I)g.
$$

令 $w=g-u$. 由于 $A^*u=Au$, 有 $w\in D(A^*)$ 且 $(A^*-\zeta I)w=0$. 对任意 $v\in D(A)$, 由伴随的定义和 $\bar\zeta=\zeta$ 得

$$
((A-\zeta I)v,w)_r=(v,(A^*-\bar\zeta I)w)_r=(v,(A^*-\zeta I)w)_r=0.
$$

再用一次满射性, 知 $w$ 与 $H$ 中每个向量正交, 故 $w=0$. 于是 $g=u\in D(A)$, 得 $D(A^*)\subset D(A)$. $\square$

> [!note] 推论 6.1. 正则分离问题自伴

^sl-self-adjoint

[[自伴边界条件与Hilbert空间框架#^operator-domain|正则分离问题的算子]] $A$ 自伴, 且当 $\zeta<-C_0$ 时预解算子 $R_\zeta$ 紧.

**证明.**

第 5 章已证明 $A$ 稠定且对称. [[#^green-inverse|Green 公式]]给出 $A-\zeta I$ 的满射性, 故可用[[#^real-surjectivity|实满射点判据]]. $R_\zeta$ 的紧性已在上一节证明. $\square$

> [!note] 命题 6.1. 周期与反周期的同一路径

^coupled-resolvent

[[自伴边界条件与Hilbert空间框架#^periodic-domains|第 5 章的周期和反周期算子]]也自伴且有紧预解式.

**证明.**

这时两端条件相互关联, 不能分别选左右解. 固定 $\sigma\in\{1,-1\}$, 取实数 $\zeta$ 低于相应的型下界. 令 $Y=(y,py')^{\mathsf T}$, 则 $(A-\zeta I)y=f$ 的微分方程写成

$$
Y'=\begin{pmatrix}0&1/p\\q-\zeta r&0\end{pmatrix}Y+\binom0{-rf}.
$$

取满足 $\Phi(a)=I$ 的齐次基本解矩阵 $\Phi$. 记初值为 $c=Y(a)$, 变常数公式给出

$$
Y(x)=\Phi(x)\bigl(c+d(x)\bigr),\qquad
d(x)=\int_a^x\Phi(t)^{-1}\binom{0}{-r(t)f(t)}\,dt.
$$

边界条件 $Y(b)=\sigma Y(a)$ 化为 $(\Phi(b)-\sigma I)c=-\Phi(b)d(b)$. 若系数矩阵有非零核, 就有非零齐次解同时满足两端条件, 与型下界矛盾. 故 $c$ 唯一确定.

由于 $\Phi,\Phi^{-1}$ 在闭区间上有界, Cauchy–Schwarz 不等式给出 $\|d\|_\infty\le C\|f\|_r$. 再用固定矩阵 $(\Phi(b)-\sigma I)^{-1}$, 得 $|c|+\|Y\|_\infty\le C\|f\|_r$. 将 $y,y'$ 代回方程, 即得 $\|y\|_{H^2}\le C\|f\|_r$. 因此 $A-\zeta I$ 满射, 而[[自伴边界条件与Hilbert空间框架#^sobolev-compact|紧嵌入]]保证它的逆算子紧. 由于 $C_c^\infty\subset D(A)$ 且两端项相消, $A$ 稠定且对称. 用[[#^real-surjectivity|实满射点判据]]即得自伴性. $\square$

## 6.5 两个可直接验算的核

> [!example] 例 6.1. Dirichlet 核与均匀分布的源

在 $[0,1]$ 上解 $-y''=f$, $y(0)=y(1)=0$. 取 $\zeta=0$, 齐次问题只有零解. 选 $\varphi(x)=x$, $\psi(x)=1-x$, 则 $D=-1$, 由 [[#^green-formula|(6.1)]] 得

$$
G_0(x,t)=\begin{cases}x(1-t),&x\le t,\\t(1-x),&t\le x.\end{cases}
$$

固定 $t\in(0,1)$, 截面 $G_0(\cdot,t)$ 给出单个点源的响应. 若 $f=1$, 将这些响应对 $t$ 积分, 得 $y(x)=\int_0^1G_0(x,t)\,dt=x(1-x)/2$. 可见取 $\zeta<-C_0$ 只是保证齐次问题只有零解的一种方法. 在这个例子中, $\zeta=0$ 也可用.

> [!example] 例 6.2. Neumann 问题必须处理零模态

对 $-y''$ 在 $[0,1]$ 的 Neumann 问题, 常数在核中, 因而 $A^{-1}$ 不存在. 对 $A+\kappa^2I$, $\kappa>0$, 取

$$
\varphi(x)=\cosh(\kappa x),\quad \psi(x)=\cosh(\kappa(1-x)),\quad D=-\kappa\sinh\kappa.
$$

因此

$$
G_{-\kappa^2}(x,t)=\frac{\cosh(\kappa\min\{x,t\})\cosh(\kappa(1-\max\{x,t\}))}{\kappa\sinh\kappa}.
$$

对常数输入 $f=1$, 解为 $1/\kappa^2$, 所以 $\int_0^1G_{-\kappa^2}(x,t)\,dt=1/\kappa^2$.

## 6.6 习题

##### 习题 6.1

[[#习题 6.1 的解答|查看解答]]

**[主线]** 对 $t\in(a,b)$, 由 [[#^green-formula|(6.1)]] 逐项验证连续性, 通量跳量和两端边界条件.

##### 习题 6.2

[[#习题 6.2 的解答|查看解答]]

**[基础]** 对 $-y''=f$, $y(0)=0$, $y'(1)+y(1)=0$, 构造零参数的 Green 核, 并求 $f=1$ 的解.

##### 习题 6.3

[[#习题 6.3 的解答|查看解答]]

**[主线]** 取上面的 Dirichlet 核和 $r(t)=1+t$. 验证 $K(x,t)=G_0(x,t)(1+t)$ 一般不对称, 但 $(Tf)(x)=\int_0^1 K(x,t)f(t)\,dt$ 在 $L^2_r$ 中自伴.

##### 习题 6.4

[[#习题 6.4 的解答|查看解答]]

**[基础]** 推导 Neumann 平移核, 并证明它对 $t$ 的积分为 $1/\kappa^2$.

##### 习题 6.5

[[#习题 6.5 的解答|查看解答]]

**[主线]** 若 $z,w\in\rho(A)$, 证明 $R_z-R_w=(z-w)R_zR_w$, 并由此证明只要一个预解算子紧, 所有预解算子都紧.

## 本章小结

取实参数 $\zeta<-C_0$, 型的下界估计保证齐次问题只有零解. 左右解拼成的 Green 核有通量跳量 $-1$, 积分后恰好得到非齐次方程的解. 由满射性得 $A$ 自伴. 预解算子从 $H$ 到 $H^2$ 有界, 再用 $H^1\hookrightarrow H$ 的紧嵌入, 便知它在 $H$ 上紧. [[完备性与Fourier收敛#^compact-spectral|第 7 章]]将从这个紧自伴算子构造特征基.

## 标准参考与延伸阅读

延伸阅读: [[Zettl参考映射#^src-teschl-quantum|G. Teschl]], *Mathematical Methods in Quantum Mechanics*, 作者在线的 2009 版, §2.4 (预解式), §6.3 (Hilbert–Schmidt 算子), §9.1 (Sturm–Liouville 算子).

## 习题解答

#### 习题 6.1 的解答

[[#习题 6.1|返回题目]]

**[主线]** 在 $x=t$ 处, 左右两段同取值 $-\varphi(t)\psi(t)/D$. 通量的右极限减去左极限为

$$
p(t)\bigl(G_x(t+,t)-G_x(t-,t)\bigr)
=-\frac{p(t)}D\bigl(\varphi(t)\psi'(t)-\varphi'(t)\psi(t)\bigr)=-1.
$$

左端处 $G(\cdot,t)$ 的数据 $(G,pG_x)$ 是 $\varphi$ 对应数据的 $-\psi(t)/D$ 倍, 右端处则是 $\psi$ 对应数据的 $-\varphi(t)/D$ 倍, 故两端条件均成立. 这里 $t$ 是内点; $t=a,b$ 处的取值不影响积分算子.

#### 习题 6.2 的解答

[[#习题 6.2|返回题目]]

**[基础]** 取 $\varphi(x)=x$, $\psi(x)=2-x$, 则 $\psi'(1)+\psi(1)=0$, $D=W=-2$. 故

$$
G_0(x,t)=\frac12\begin{cases}x(2-t),&x\le t,\\t(2-x),&t\le x.\end{cases}
$$

对 $f=1$, $y=-x^2/2+Cx$, 右端条件给出 $(-1+C)+(-1/2+C)=0$, 所以 $C=3/4$ 且 $y=3x/4-x^2/2$. 用 Green 核直接积分得

$$
y(x)=\frac{2-x}{2}\int_0^xt\,dt+\frac x2\int_x^1(2-t)\,dt
=\frac{3x}{4}-\frac{x^2}{2},
$$

两种计算一致.

#### 习题 6.3 的解答

[[#习题 6.3|返回题目]]

**[主线]** 取 $x=1/4,t=3/4$. 这时 $G_0(x,t)=1/16$, 但 $K(x,t)=7/64$, $K(t,x)=5/64$. 由于 $G_0$ 实对称, 有 $r(x)K(x,t)=r(x)r(t)G_0(x,t)=r(t)\overline{K(t,x)}$. 核有界且测度有限, 故 $T$ 有界. 对任意 $f,g\in L^2_r$, 在 $(Tf,g)_r$ 中交换两次积分的次序, 用上式得 $(Tf,g)_r=(f,Tg)_r$. 因 $D(T)=L^2_r$, 所以 $T$ 自伴.

#### 习题 6.4 的解答

[[#习题 6.4|返回题目]]

**[基础]** 取 $\varphi(x)=\cosh(\kappa x)$, $\psi(x)=\cosh(\kappa(1-x))$, 则 $\varphi'(0)=\psi'(1)=0$. 在 $x=0$ 算得 $D=W=-\kappa\sinh\kappa$, 代入[[#^green-formula|左右解公式]]即得所求核. 取 $f=1$, 则 $y(x)=\int_0^1G_{-\kappa^2}(x,t)\,dt$ 满足 $-y''+\kappa^2y=1$ 及两端 Neumann 条件. 常数 $1/\kappa^2$ 也是解. 两解之差 $w$ 满足 $\int_0^1(|w'|^2+\kappa^2|w|^2)\,dx=0$, 所以 $w=0$, 核积分恒为 $1/\kappa^2$.

#### 习题 6.5 的解答

[[#习题 6.5|返回题目]]

**[主线]** 对 $f\in H$, 令 $u=R_wf\in D(A)$. 由 $(A-zI)u=f+(w-z)u$, 两边作用 $R_z$ 得 $R_wf=R_zf+(w-z)R_zR_wf$. 移项即得 $R_z-R_w=(z-w)R_zR_w$. 若 $R_w$ 紧, 则从任一有界列 $(f_n)$ 中可取子列使 $R_wf_{n_k}$ 收敛. 由 $R_z$ 有界, $R_zR_wf_{n_k}$ 也收敛. 代回恒等式知 $R_zf_{n_k}$ 收敛, 故 $R_z$ 紧.

## 相关链接

**从边界项到核的展开.** [[正则Sturm-Liouville问题#1.3.2 例子|实谱的初步验证]] · [[特征值的变分刻画与单调性#^green-expansion-trace|预解核的迹]] · [[特征值渐近与Weyl公式#9.6 相邻特征值的比值|可测密度弦的紧逆]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[自伴边界条件与Hilbert空间框架|上一章]]
- [[完备性与Fourier收敛|下一章]]

## 跨主题参照

- [[泛函分析/讲义/03_紧性与函数族/Ascoli定理与紧性判别#3. 典型应用：连续核 Fredholm 积分算子的紧性|Ascoli定理与紧性判别]]。比较连续核如何产生等度连续族，以及紧性的函数空间判据。
- [[数学物理方程/讲义/格林函数#4.1 格林函数及其积分表示公式|格林函数]]。对照高维 Poisson 边值问题中 Green 函数的边界与体积分表示。
