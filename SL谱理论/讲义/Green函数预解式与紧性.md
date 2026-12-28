---
title: "Green 函数, 紧预解式与自伴性"
date: '2026-12-28'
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
status: self-reviewed
lecture_chapter: 6
key_results:
  - "[[Green函数预解式与紧性#^nonreal-resolvent|非实满射点与预解估计]]"
---

# 第 6 章 Green 函数, 紧预解式与自伴性

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 先在型域中用 Riesz 表示求解, 再从左右解直接构造同一个紧预解算子.
>
> **基本问题.** 型域中没有规定 Robin 导数条件, 解为什么仍满足它? 在 Green 核中, 哪一项产生了给定的右端?

沿用[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数]]与[[自伴边界条件与Hilbert空间框架#^boundary-dictionary|分离边界条件]]. 在 $H=L^2_r(a,b)$ 中取[[自伴边界条件与Hilbert空间框架#^operator-domain|算子]] $Au=r^{-1}Lu$, $Lu=-(pu')'+qu$. 给定 $f\in H$ 和实参数 $\zeta$, 求 $u\in D(A)$ 使

$$
(A-\zeta I)u=f,\qquad\text{即}\qquad -(pu')'+(q-\zeta r)u=rf.
$$

[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|边界配对]]回答哪些域使算子自伴, 却没有写出给定 $f$ 时的解. 若关心解的能量, 可先在型域中求它; 若关心源点 $t$ 对位置 $x$ 的影响, 可直接拼接两个齐次解. 下面不预先使用自伴性.

## 6.1 由型域的紧嵌入求预解算子

> [!note] 定义 6.1. 预解集与谱

^resolvent-set

设 $A$ 是闭稠定算子. 若 $A-zI:D(A)\to H$ 是双射且其逆作为 $H\to H$ 的算子有界, 就称 $z$ 为预解点. 全体预解点组成预解集 $\rho(A)$, 其补集 $\sigma(A)=\mathbb C\setminus\rho(A)$ 称为谱. 记预解算子 $R_z=(A-zI)^{-1}$. 若某个 $R_z$ 紧, 就说 $A$ 有紧预解式. 此时所有预解算子都紧, 见[[#习题 6.5|习题 6.5]].

固定实数 $\zeta<-C_0$, 其中 $C_0$ 来自[[自伴边界条件与Hilbert空间框架#^form-lower|型的下界估计]]. 对 $u\in D(A)$, 由[[自伴边界条件与Hilbert空间框架#^operator-form|能量恒等式]],

$$
((A-\zeta I)u,u)_r=\mathfrak q[u]-\zeta\|u\|_r^2
\ge(-C_0-\zeta)\|u\|_r^2.
$$

所以齐次问题只有零解. 对非齐次问题, 若解存在, 由 Cauchy–Schwarz 不等式还有 $\|u\|_r\le\|f\|_r/(-C_0-\zeta)$.

先将方程与 $v\in V$ 作内积. 由 [[自伴边界条件与Hilbert空间框架#^operator-form|(5.9)]], 所求的 $u$ 满足

$$
\mathfrak a_\zeta(u,v)=(f,v)_r\quad(v\in V),\qquad
\mathfrak a_\zeta=\mathfrak a-\zeta(\cdot,\cdot)_r.
$$

若只要求 $u\in V$ 且上式成立, 就称 $u$ 为弱解. 这里的 $V$ 是[[自伴边界条件与Hilbert空间框架#^sl-domains|型域]], 可以在 Robin 端点自由选取测试函数的值.

> [!note] 命题 6.1. 型域嵌入与预解算子的分解

^form-resolvent

设 $\zeta<-C_0$. 包含映射 $J:(V,\mathfrak a_\zeta)\to H$, $Jv=v$, 是值域稠密的紧嵌入. 对每个 $f\in H$, 唯一弱解为 $J^*f$. 它属于 $D(A)$, 且

$$
\zeta\in\rho(A),\qquad R_\zeta=JJ^*,\qquad
(R_\zeta f,f)_r=\mathfrak a_\zeta(J^*f,J^*f).
$$

因而 $R_\zeta$ 紧且自伴, 对每个 $f\ne0$ 都有 $(R_\zeta f,f)_r>0$.

**证明.**

### (i) 在型域中求解.

^weak-solution-by-adjoint

由[[自伴边界条件与Hilbert空间框架#^shifted-form|平移型的估计]], $V$ 在 $\mathfrak a_\zeta$ 下完备, 且型范数与 $H^1$ 范数等价. 由[[自伴边界条件与Hilbert空间框架#^sobolev-compact|一维紧嵌入]]知 $J$ 紧, 而 $JV$ 含有 $C_c^\infty(a,b)$, 故在 $H$ 中稠密.

固定 $f\in H$. 对 $V$ 上的有界线性泛函 $v\mapsto(Jv,f)_r$ 用[[特征函数正交性与广义Fourier级数#^riesz-representation|Riesz 表示定理]], 得唯一的 $u=J^*f\in V$ 使

$$
\mathfrak a_\zeta(v,u)=(Jv,f)_r\quad(v\in V).
$$

取共轭即得弱方程 $\mathfrak a_\zeta(u,v)=(f,Jv)_r$. 弱解也可由极小性质刻画: $V$ 上的泛函

$$
v\longmapsto \mathfrak a_\zeta(v,v)-2\operatorname{Re}(f,Jv)_r
$$

只在 $u$ 处取得最小值, 因为它在 $v$ 处的值减去在 $u$ 处的值恰为 $\mathfrak a_\zeta(v-u,v-u)$.

### (ii) 从弱方程恢复导数与边界条件.

^weak-boundary-recovery

先取 $v=\bar\phi$, $\phi\in C_c^\infty(a,b)$. 所有边界项都消失, 剩下

$$
\int_a^b pu'\phi'\,dx=\int_a^b\bigl(rf-(q-\zeta r)u\bigr)\phi\,dx.
$$

由[[自伴边界条件与Hilbert空间框架#^weak-derivative|弱导数的定义]], $(pu')'=(q-\zeta r)u-rf\in L^2$. 已知 $pu'\in L^2$, 故 $pu'\in H^1$. 乘以 $1/p\in C^1$ 得 $u'\in H^1$, 即 $u\in H^2$. 至此只知道 $Lu-\zeta ru=rf$, 尚未检验 Robin 条件.

再让 $v$ 遍历 $V$. 对 $\int pu'\overline{v'}$ 用[[自伴边界条件与Hilbert空间框架#^sobolev-ibp|分部积分公式]], 消去内部积分后得到

$$
\bigl(h_au(a)-p(a)u'(a)\bigr)\overline{v(a)}
+\bigl(h_bu(b)+p(b)u'(b)\bigr)\overline{v(b)}=0.
$$

Dirichlet 端点的项省去, 该端条件已由 $u\in V$ 保证. 在每个 Robin 端点, 选取仿射函数 $v$ 使它在该端为 $1$, 另一端为 $0$. 这就给出[[自伴边界条件与Hilbert空间框架#^robin-convention|该端的通量条件]]. 因此 $u\in D(A)$ 且 $(A-\zeta I)u=f$.

### (iii) 把解看作原空间中的向量.

^form-two-sided-inverse

$J$ 把弱解送回 $H$, 故 $(A-\zeta I)JJ^*=I$. 由单射性, 对 $w\in D(A)$ 又有 $JJ^*(A-\zeta I)w=w$. 因 $J$ 紧且 $(JJ^*)^*=JJ^*$, 双侧逆紧且自伴. 又有

$$
(JJ^*f,f)_r=\|J^*f\|_{\mathfrak a_\zeta}^2,\qquad
\ker J^*=(JV)^\perp=\{0\}.
$$

这就给出了严格正性. 进一步, 把 $Au=f+\zeta u$ 代入[[自伴边界条件与Hilbert空间框架#^graph-h2|图范数估计]], 再用本节开头对 $\|u\|_r$ 的估计, 得

$$
\|u\|_{H^2}\le C\bigl(\|f\|_r+(1+|\zeta|)\|u\|_r\bigr)\le C_\zeta\|f\|_r.
$$

其中 $C_\zeta$ 与 $f$ 无关. $\square$

在 $V$ 中, 由双侧逆的性质知 $\operatorname{ran}J^*=D(A)$. 其型正交补为 $\ker J=\{0\}$, 故 $D(A)$ 在 $V$ 中稠密. 若有 Robin 端点, 这与[[自伴边界条件与Hilbert空间框架#^zero-trace-closure|紧支撑函数的逼近]]不同. 例如在[[自伴边界条件与Hilbert空间框架#^mixed-domain-example|混合模型]]中, 直线 $x$ 可由 $D(A)$ 中的函数按型范数逼近, 却不能由紧支撑函数逼近, 因为后者在右端的零值会保留下来.

## 6.2 Green 核及其测度约定

要算出点源的响应, 从两端分别解齐次方程. 取满足左端条件的非零实解 $\varphi$ 和满足右端条件的非零实解 $\psi$, 它们都满足齐次方程

$$
-(py')'+(q-\zeta r)y=0.
$$

在相应端点给定初值 $(y,py')$: Dirichlet 端点取 $(0,1)$, 左 Robin 端点取 $(1,h_a)$, 右 Robin 端点取 $(1,-h_b)$. 以 $(y,py')$ 为未知量的一阶系统系数连续, 故这些初值分别确定唯一的解. 由 $y'=(py')/p$ 可知两解都在 $C^2[a,b]$ 中.

> [!note] 引理 6.1. 加权 Wronskian

^green-wronskian

令 $W=\varphi\psi'-\varphi'\psi$, 则加权 Wronskian $W_p=W_p(\varphi,\psi)=pW$ 是非零常数.

**证明.**

将方程写成 $(py')'=(q-\zeta r)y$. 因而

$$
(pW)'=\varphi(p\psi')'-(p\varphi')'\psi
=\varphi(q-\zeta r)\psi-(q-\zeta r)\varphi\psi=0.
$$

若 $W_p=0$, 在同一点取两解的数据 $(y,py')$, 所得两个向量线性相关. 由初值唯一性, 两解互为常数倍. 于是 $\varphi$ 同时满足两端条件, 与齐次问题只有零解矛盾. $\square$

固定 $t\in(a,b)$. 两段解要在 $t$ 处连续, 而通量的右极限减去左极限须为 $-1$, 才能在 $-(py')'$ 中产生单位点源. 因此先将左右解分别乘以 $\psi(t),\varphi(t)$ 以接合函数值. 此时通量跳量恰为[[#^green-wronskian|常数]] $W_p$, 再乘以 $-1/W_p$ 即可.

> [!note] 定义 6.2. Green 核

固定源点 $t$, 在它左边用 $\varphi$, 右边用 $\psi$. 对 $a\le x,t\le b$, 定义

$$
\begin{gathered}
G_\zeta(x,t)=-\frac1{W_p}\\
\begin{cases}
\varphi(x)\psi(t),&x\le t,\\
\varphi(t)\psi(x),&t\le x.
\end{cases}
\end{gathered}
\tag{6.1}
$$

^green-formula

以下简记 $G=G_\zeta$. 定义积分算子 $T:H\to H$,

$$
(Tf)(x)=\int_a^bG_\zeta(x,t)f(t)r(t)\,dt.
\tag{6.2}
$$

^green-resolvent

方程右端是 $rf$, 所以积分使用 $d\mu(t)=r(t)\,dt$. 因 $\mu([a,b])<\infty$, 有 $\int|f|\,d\mu\le\mu([a,b])^{1/2}\|f\|_r$. 因而核的有界性保证积分存在且 $Tf\in H$.

> [!note] 定理 6.1. 点源响应的三个条件

^green-source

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

在 $x=t$ 处两段的函数值同为 $-\varphi(t)\psi(t)/W_p$, 故 $G$ 连续. 交换 $x,t$ 不改核值. 左右两段分别是 $\varphi,\psi$ 的常数倍, 故满足齐次方程和各自的端点条件. 由 $W_p=pW$, 导数跳量为

$$
-\frac{\varphi(t)\psi'(t)-\varphi'(t)\psi(t)}{W_p}=-\frac1{p(t)}.
$$

把测试积分拆成 $[a,t]$ 和 $[t,b]$ 两段, 分别将 $\eta'$ 上的导数移到 $pG_x$ 上. 两段内部的积分由齐次方程消去, 外端项因 $\eta$ 有紧支撑而为零. 在 $t$ 处, 左段贡献上端项, 右段贡献下端项, 所以剩下的是

$$
p(t)\bigl(G_x(t-,t)-G_x(t+,t)\bigr)\eta(t)=\eta(t).
$$

这里取左极限减右极限, 与 [[#^green-jump|(6.3)]] 的跳量相反. $\square$

对内点 $t$, 截面 $G_\zeta(\cdot,t)$ 连续且分段 $C^1$, 在 Dirichlet 端点为零, 所以属于 $V$. 但由 [[#^green-jump|(6.3)]], 它不属于 $H^2$. 点源不能由 $H$ 中的函数表示: 取在 $t$ 处为 $1$, 值在 $[0,1]$ 内且支撑缩到 $t$ 的[[自伴边界条件与Hilbert空间框架#^smooth-cutoff|光滑截断函数]], 它们的 $H$ 范数趋于零, 点值却不变.

对 $v\in V$, 由 $G_\zeta$ 为实值, 可把上面的分段积分用于 $v$. 两个外端项恰与[[自伴边界条件与Hilbert空间框架#^sl-form|型中的边界项]]抵消, 得

$$
\mathfrak a_\zeta\bigl(v,G_\zeta(\cdot,t)\bigr)=v(t).
$$

这把[[特征函数正交性与广义Fourier级数#^energy-point-kernel|原点的表示公式]]推广到一般内点. [[特征值的变分刻画与单调性#^green-evaluation|点值表示引理]]还将处理端点.

![[fig_green.svg|460]]
**图 6.1.** $-u''$ 的 Dirichlet Green 核截面: 函数连续, 导数在点源处有负跳量.

^fig-green-kernel

> [!note] 定理 6.2. 逆算子的存在性与正则性

^green-inverse

$T$ 是 $A-\zeta I:D(A)\to H$ 的双侧逆, 并且 $T:H\to H^2(a,b)$ 有界.

**证明.**

给定 $f\in H$, 令 $F=rf$, 则 $\|F\|_2\le\sqrt{\max r}\,\|f\|_r$. 为验证 $y=Tf$ 属于算子域, 将 [[#^green-resolvent|(6.2)]] 在 $t=x$ 处分开:

$$
\begin{gathered}
y(x)=-\frac1{W_p}\bigl[\psi(x)\int_a^x\varphi(t)F(t)\,dt\\
+\varphi(x)\int_x^b\psi(t)F(t)\,dt\bigr].
\end{gathered}
$$

两个变限积分都是绝对连续函数. 在方括号内逐项求导, 由积分上限和下限产生的两项 $\psi(x)\varphi(x)F(x)$ 和 $-\varphi(x)\psi(x)F(x)$ 几乎处处抵消, 故

$$
\begin{gathered}
y'(x)=-\frac1{W_p}\bigl[\psi'(x)\int_a^x\varphi F\\
+\varphi'(x)\int_x^b\psi F\bigr].
\end{gathered}
$$

右边仍绝对连续. 对变限积分用 Cauchy–Schwarz 不等式, 得 $\|y\|_\infty+\|y'\|_\infty\le C\|f\|_r$, 其中 $C$ 只依赖于区间, 系数, 边界条件和 $\zeta$.

再对 $py'$ 求导时, 两个变限积分贡献的项不再抵消. 此时 $F(x)$ 的系数为 $-p(\psi'\varphi-\varphi'\psi)/W_p=-1$. 其余项用齐次方程化简, 得

$$
(py')'=(q-\zeta r)y-F.
$$

于是 $y''=p^{-1}((q-\zeta r)y-F-p'y')\in L^2$, 且 $\|y\|_{H^2}\le C\|f\|_r$. 在 $x=a$ 处, 第一段积分为零, 故 $(y,py')$ 是 $(\varphi,p\varphi')$ 的倍数; 在 $x=b$ 处, 第二段积分为零, 数据则是 $(\psi,p\psi')$ 的倍数. 因此 $y\in D(A)$ 且 $(A-\zeta I)Tf=f$.

反过来, 对 $u\in D(A)$, 差 $u-T(A-\zeta I)u$ 属于 $D(A)$ 且满足齐次方程. 由单射性, $T(A-\zeta I)u=u$. $\square$

因此 [[#^green-resolvent|(6.2)]] 给出的 $T$ 也是 $R_\zeta$. 取[[自伴边界条件与Hilbert空间框架#^weak-primitive|连续代表]]后, 对每个 $x\in[a,b]$ 都有

$$
(J^*f)(x)=\int_a^bG_\zeta(x,t)f(t)r(t)\,dt.
$$

## 6.3 从积分公式看对称性与紧性

> [!note] 引理 6.2. 连续核给出的紧算子

^continuous-kernel

设 $\mu$ 是紧区间 $[a,b]$ 上的有限正 Borel 测度, $K\in C([a,b]^2;\mathbb C)$. 则积分算子

$$
\begin{gathered}
T_K\colon L^2(\mu)\to L^2(\mu),\\
(T_Kf)(x)=\int_{[a,b]} K(x,t)f(t)\,d\mu(t)
\end{gathered}
$$

是有限秩算子的算子范数极限, 因而是紧算子.

**证明.**

由 Cauchy–Schwarz 不等式, $\|f\|_{L^1(\mu)}\le\mu([a,b])^{1/2}\|f\|_{L^2(\mu)}$. 因而积分绝对收敛, 且由 $K$ 的一致连续性知 $T_Kf$ 连续.

对每个 $m\ge1$, 把 $[a,b]$ 分成有限个互不相交且长度不超过 $1/m$ 的子区间 $J_j$, 在每段取一点 $\xi_j$. 当 $x\in J_j$ 时, 令 $K_m(x,t)=K(\xi_j,t)$. 这样 $T_{K_m}f$ 在每段上都是常数, 故 $T_{K_m}$ 有限秩. 由上面的估计和一致连续性,

$$
\|T_K-T_{K_m}\|\le\mu([a,b])\|K-K_m\|_\infty\longrightarrow0.
$$

故 $T_K$ 紧. $\square$

> [!note] 定理 6.3. 实预解算子的对称性, 正性与紧性

^resolvent-compact-positive

当 $\zeta<-C_0$ 时, $T=R_\zeta$ 是 $H$ 上的紧自伴算子. 它有界且单射, 并且对每个 $f\ne0$ 有 $(Tf,f)_r>0$.

**证明.**

$G$ 在 $[a,b]^2$ 上连续, $d\mu=r\,dx$ 是有限正测度, 故由[[#^continuous-kernel|引理 6.2]]知 $T$ 紧. 又 $G$ 有界, $f,g\in H\subset L^1(d\mu)$, 在 $(Tf,g)_r$ 中可由 Fubini 定理交换积分次序. 用 $G(x,t)=\overline{G(t,x)}$ 得 $(Tf,g)_r=(f,Tg)_r$, 故 $T=T^*$. 若 $f\ne0$, 由[[#^green-inverse|逆算子公式]]知 $u=Tf\ne0$. 于是

$$
(Tf,f)_r=(u,(A-\zeta I)u)_r
=\mathfrak q[u]-\zeta\|u\|_r^2\ge(-C_0-\zeta)\|u\|_r^2>0.
$$

$\square$

> [!note] 注 6.1. 同一积分算子的两种核表示

^kernel-measure

若写成 $(Tf)(x)=\int K(x,t)f(t)\,dt$, 则 $K(x,t)=G(x,t)r(t)$, 一般并不对称. 把内积中的权也计入, 就有 $r(x)K(x,t)=r(t)\overline{K(t,x)}$. 换用等距映射 $U:L^2_r\to L^2$, $Uf=\sqrt r\,f$, 则 $UTU^{-1}$ 在普通 $L^2$ 中的核为 $\sqrt{r(x)r(t)}G(x,t)$, 是实对称的. 它的平方积分就是带权 Hilbert–Schmidt 积分 $\iint |G(x,t)|^2r(x)r(t)\,dx\,dt<\infty$.

## 6.4 从满射性判定自伴

先在复 Hilbert 空间 $H$ 中考虑一般的稠定线性算子 $A$. 对每个 $z\in\mathbb C$, 有

$$
\begin{gathered}
\bigl(\operatorname{ran}(A-zI)\bigr)^\perp\\
=\ker(A^*-\bar z I).
\end{gathered}
\tag{6.4}
$$

^eq-range-orthogonal

事实上, $w$ 与值域正交恰指对一切 $v\in D(A)$ 有 $(Av,w)=z(v,w)=(v,\bar z w)$. 由[[自伴边界条件与Hilbert空间框架#^adjoint-operator|伴随的定义 5.5]], 这等价于 $w\in D(A^*)$ 且 $A^*w=\bar z w$.

> [!note] 定理 6.4. 实满射点判据

^real-surjectivity

设 $A$ 稠定且对称. 若对某实数 $\zeta$, $\operatorname{ran}(A-\zeta I)=H$, 则 $A=A^*$.

**证明.**

由对称性 $A\subseteq A^*$. 对 $g\in D(A^*)$, 由满射性取 $u\in D(A)$ 使 $(A-\zeta I)u=(A^*-\zeta I)g$. 因 $\bar\zeta=\zeta$, 由式 [[#^eq-range-orthogonal|(6.4)]] 得

$$
\begin{gathered}
g-u\in\ker(A^*-\zeta I)\\
=\bigl(\operatorname{ran}(A-\zeta I)\bigr)^\perp=\{0\}.
\end{gathered}
$$

因而 $g=u\in D(A)$, 即 $A^*\subseteq A$. $\square$

> [!note] 引理 6.3. 自伴算子的闭性与闭值域

^selfadjoint-closed

设 $A$ 自伴. 则 $A$ 闭. 对 $z\in\mathbb C$, 若存在 $d>0$ 使 $\|(A-zI)u\|\ge d\|u\|$ 对所有 $u\in D(A)$ 成立, 则 $\operatorname{ran}(A-zI)$ 闭.

**证明.**

设 $u_j\in D(A)$, $u_j\to u$, $Au_j\to w$. 对每个 $v\in D(A)$,

$$
\begin{gathered}
(Av,u)=\lim_j(Av,u_j)\\
=\lim_j(v,Au_j)=(v,w).
\end{gathered}
$$

故 $u\in D(A^*)$ 且 $A^*u=w$. 由 $A=A^*$ 得 $u\in D(A)$ 且 $Au=w$, 即 $A$ 闭.

若 $(A-zI)u_j\to f$, 将下界用于 $u_j-u_k$ 知 $(u_j)$ 是 Cauchy 列. 记其极限为 $u$, 则 $Au_j\to f+zu$. 由闭性, $u\in D(A)$ 且 $(A-zI)u=f$. $\square$

在[[特征值渐近与Weyl公式#^integrable-ivp|可积系数问题]]中, 我们将先构造非实参数下的解, 再[[特征值渐近与Weyl公式#^nonreal-range|从满射性推出定义域的稠密性]].

> [!note] 引理 6.4. 一对共轭的非实满射点与预解估计

^nonreal-resolvent

设 $A\colon D(A)\subseteq H\to H$ 线性, 对 $u,v\in D(A)$ 有 $(Au,v)=(u,Av)$. 不预设 $D(A)$ 稠密.

(i) 若 $A-iI$ 和 $A+iI$ 都映满 $H$, 则 $D(A)$ 在 $H$ 中稠密, 且 $A$ 自伴.

(ii) 若 $A$ 自伴, 则对每个 $z\in\mathbb C\setminus\mathbb R$, 有 $z\in\rho(A)$ 且 $\|(A-zI)^{-1}\|\le1/|\operatorname{Im}z|$.

**证明.**

(i) 若 $h\perp D(A)$, 写成 $h=(A-iI)u$, $u\in D(A)$. 因 $(Au,u)$ 为实数, 有 $0=\operatorname{Im}(h,u)=-\|u\|^2$, 所以 $u=0$, $h=0$. 这就证明了 $D(A)$ 稠密. 现在由所给等式得 $A\subseteq A^*$.

给定 $g\in D(A^*)$, 用 $A-iI$ 的满射性取 $u\in D(A)$ 使 $(A-iI)u=(A^*-iI)g$. 再用式 [[#^eq-range-orthogonal|(6.4)]] 和 $A+iI$ 的满射性, 得

$$
\begin{gathered}
g-u\in\ker(A^*-iI)\\
=\bigl(\operatorname{ran}(A+iI)\bigr)^\perp=\{0\}.
\end{gathered}
$$

故 $g=u\in D(A)$, 即 $A=A^*$.

(ii) 设 $A=A^*$, $z\notin\mathbb R$. 对 $u\in D(A)$, 有

$$
\begin{gathered}
|\operatorname{Im}z|\,\|u\|^2\\
=\bigl|\operatorname{Im}((A-zI)u,u)\bigr|\\
\le\|(A-zI)u\|\,\|u\|.
\end{gathered}
$$

所以 $\|(A-zI)u\|\ge|\operatorname{Im}z|\,\|u\|$, 从而 $A-zI$ 单射, 且由[[#^selfadjoint-closed|引理 6.3]]知值域闭. 对 $\bar z$ 用同一估计得 $\ker(A-\bar z I)=\{0\}$. 由式 [[#^eq-range-orthogonal|(6.4)]], $\operatorname{ran}(A-zI)$ 又稠密, 故等于 $H$. 取 $u=(A-zI)^{-1}f$ 代回下界即得逆的范数估计. $\square$

> [!note] 推论 6.1. 正则分离问题自伴

^sl-self-adjoint

[[自伴边界条件与Hilbert空间框架#^operator-domain|正则分离问题的算子 (5.6)]] $A$ 自伴, 且当 $\zeta<-C_0$ 时预解算子 $R_\zeta$ 紧.

**证明.**

由[[自伴边界条件与Hilbert空间框架#^boundary-energy|能量恒等式 (定理 5.3)]]知稠定算子 $A$ 对称. [[#^form-resolvent|型域分解]]或[[#^green-inverse|Green 公式]]都给出满射性, 故可用[[#^real-surjectivity|实满射点判据]]. 紧性来自 $J$ 的紧性或[[#^continuous-kernel|连续核的有限秩逼近]]. $\square$

> [!note] 命题 6.2. 周期与反周期问题的紧预解式

^coupled-resolvent

[[自伴边界条件与Hilbert空间框架#^periodic-domains|周期和反周期算子]]也自伴且有紧预解式.

**证明.**

固定 $\sigma\in\{1,-1\}$, 取实数 $\zeta$ 低于相应的型下界. 在[[#^form-resolvent|变分法]]中, 改用闭子空间 $V_\sigma$ 和不带边界项的型. 此时 $J$ 仍紧, 值域仍含测试函数. 恢复 $u\in H^2$ 后, 分部积分给出

$$
\bigl(\bar\sigma p(b)u'(b)-p(a)u'(a)\bigr)\overline{v(a)}=0
\qquad(v\in V_\sigma).
$$

用仿射函数使 $v(a)=1$, $v(b)=\sigma$, 即得 $p(b)u'(b)=\sigma p(a)u'(a)$. 于是 $R_\zeta=JJ^*$ 仍成立.

若从常微分方程出发, 则用一个初值向量同时匹配两端的数据. 令 $Y=(y,py')^{\mathsf T}$, 则 $(A-\zeta I)y=f$ 的微分方程写成

$$
Y'=\begin{pmatrix}0&1/p\\q-\zeta r&0\end{pmatrix}Y+\binom0{-rf}.
$$

取满足 $\Phi(a)=I$ 的齐次基本解矩阵 $\Phi$. 记初值为 $c=Y(a)$, 变常数公式给出

$$
Y(x)=\Phi(x)\bigl(c+d(x)\bigr),\qquad
d(x)=\int_a^x\Phi(t)^{-1}\binom{0}{-r(t)f(t)}\,dt.
$$

边界条件 $Y(b)=\sigma Y(a)$ 化为 $(\Phi(b)-\sigma I)c=-\Phi(b)d(b)$. 若系数矩阵有非零核, 就有非零齐次解同时满足两端条件, 与型下界矛盾. 故 $c$ 唯一确定.

由于 $\Phi,\Phi^{-1}$ 在闭区间上有界, $d$ 绝对连续且 $\|d\|_\infty\le C\|f\|_r$. 再用固定矩阵 $(\Phi(b)-\sigma I)^{-1}$, 得 $|c|+\|Y\|_\infty\le C\|f\|_r$. 由 $Y$ 的第二分量为 $py'$ 和 $(py')'=(q-\zeta r)y-rf$, 得 $\|y\|_{H^2}\le C\|f\|_r$.

这给出满射性, 再由[[自伴边界条件与Hilbert空间框架#^sobolev-compact|紧嵌入]]知逆算子紧. 自伴性已由[[自伴边界条件与Hilbert空间框架#^periodic-domains|两端配对相消及边界空间的维数]]给出. $\square$

**三种方法各需要什么?** 用[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|边界配对]]判定自伴域时, 先要证明最小算子与最大算子互为伴随, 且 $D(S_{\min})=\ker\gamma_{\partial}$. 再用最大域上的 Lagrange 恒等式和迹映射的满射性, 就能把分离或耦合条件下的自伴性归结为 $E=E^\omega$. [[#^green-formula|左右解的乘积公式]]利用了每端各有一条独立条件; 周期条件下, 要改为同时匹配两端. [[#^form-resolvent|型域分解]]中改变的是 $V$ 或端点能量, 求弱解的步骤不变.

在高维, 只要平移后的 Hermitian 型使 $V$ 成为 Hilbert 空间, $J:V\to H$ 是连续稠密嵌入, 同样可用 $J^*f$ 求弱解. 要把 $JJ^*$ 认作指定算子的预解算子, 须证明弱方程与该算子域上的方程等价. 要从分解推出紧性, 还须验证 $J$ 紧; 连续积分核的存在也须另证.

## 6.5 三个可直接验算的核

> [!example] 例 6.1. Dirichlet 核与均匀分布的源

^dirichlet-kernel

在 $[0,1]$ 上解 $-y''=f$, $y(0)=y(1)=0$. 取 $\zeta=0$, 齐次方程的仿射解在两端为零, 因而恒为零. 选 $\varphi(x)=x$, $\psi(x)=1-x$, 则 $W_p=-1$, 由 [[#^green-formula|(6.1)]] 得

$$
G_0(x,t)=\begin{cases}x(1-t),&x\le t,\\t(1-x),&t\le x.\end{cases}
$$

固定 $t\in(0,1)$, 截面 $G_0(\cdot,t)$ 给出单个点源的响应. 若 $f=1$, 将这些响应对 $t$ 积分, 得 $y(x)=\int_0^1G_0(x,t)\,dt=x(1-x)/2$. 可见取 $\zeta<-C_0$ 只是保证齐次问题只有零解的一种方法. 在这个例子中, $\zeta=0$ 也可用.

> [!example] 例 6.2. Neumann 问题必须处理零模态

^neumann-kernel

对 $-y''$ 在 $[0,1]$ 的 Neumann 问题, 常数在核中, 因而 $A^{-1}$ 不存在. 对 $A+\kappa^2I$, $\kappa>0$, 取

$$
\begin{gathered}
\varphi(x)=\cosh(\kappa x),\\
\psi(x)=\cosh(\kappa(1-x)),\\
W_p=-\kappa\sinh\kappa.
\end{gathered}
$$

因此

$$
G_{-\kappa^2}(x,t)=\frac{\cosh(\kappa\min\{x,t\})\cosh(\kappa(1-\max\{x,t\}))}{\kappa\sinh\kappa}.
$$

对常数输入 $f=1$, 解为 $1/\kappa^2$, 所以 $\int_0^1G_{-\kappa^2}(x,t)\,dt=1/\kappa^2$.

> [!example] 例 6.3. 原点取值与混合边界条件

^origin-green

对 $[-1,1]$ 上的 $-y''$, 左端 $y'(-1)=y(-1)$, 右端 $y'(1)=0$. 取 $\zeta=0$, 左右解为 $\varphi(x)=2+x$, $\psi(x)=1$, 所以 $W_p=-1$. 用 [[#^green-formula|(6.1)]] 得

$$
G_0(x,t)=2+\min\{x,t\},\qquad G_0(x,0)=2+\min\{x,0\}.
$$

因此[[特征函数正交性与广义Fourier级数#^energy-point-kernel|原点取值的表示元 (命题 4.2)]]正是这个核在 $t=0$ 的截面, 它的导数跳量是 $-1$. 任意内点 $t$ 的情形可与[[特征函数正交性与广义Fourier级数#习题 4.6|习题 4.6]] 中的直接计算对照.

## 6.6 习题

##### 习题 6.1

[[#习题 6.1 的解答|查看解答]]

**[主线]** 在 $[0,1]$ 上取 $p(x)=1+x$, $q=0$, $r=1$, 两端取 Dirichlet 条件. 求 $-((1+x)u')'=f$ 的 Green 核. 对 $0<t<1$, 分别求在 $x=t$ 处核的一阶导数跳量和通量跳量. 若误将导数跳量取为 $-1$, 点源的强度将是多少?

##### 习题 6.2

[[#习题 6.2 的解答|查看解答]]

**[基础]** 对 $-y''=f$, $y(0)=0$, $y'(1)+y(1)=0$, 构造零参数的 Green 核, 并求 $f=1$ 的解.

##### 习题 6.3

[[#习题 6.3 的解答|查看解答]]

**[主线]** 取上面的 [[#^dirichlet-kernel|Dirichlet 核]]和 $r(t)=1+t$. 验证 $K(x,t)=G_0(x,t)(1+t)$ 一般不对称, 但 $(Tf)(x)=\int_0^1 K(x,t)f(t)\,dt$ 在 $L^2_r$ 中自伴.

##### 习题 6.4

[[#习题 6.4 的解答|查看解答]]

**[基础]** 设 $\kappa>0$, $n=0,1,\ldots$. 对[[#^neumann-kernel|Neumann 平移核]]求 $\int_0^1G_{-\kappa^2}(x,t)\cos(n\pi t)\,dt$. 当 $\kappa\downarrow0$ 时, 哪些频率的响应有界?

##### 习题 6.5

[[#习题 6.5 的解答|查看解答]]

**[主线]** 若 $z,w\in\rho(A)$, 证明 $R_z-R_w=(z-w)R_zR_w$, 并由此证明只要一个预解算子紧, 所有预解算子都紧.

##### 习题 6.6

[[#习题 6.6 的解答|查看解答]]

**[拓展]** 保持左端条件不变, 把右端 Robin 条件改成 Dirichlet 条件. 取 $\zeta<-C_0$, 其中 $C_0$ 对应原问题. 记两个预解算子分别为 $R_\zeta,R_\zeta^D$. 在原问题的型域 $V$ 中取 $k$ 使 $\mathfrak a_\zeta(v,k)=v(b)$ 对一切 $v\in V$ 成立. 用[[#^form-resolvent|型域分解]]证明

^form-resolvent-ex

$$
(R_\zeta-R_\zeta^D)f=\frac{(f,Jk)_r}{k(b)}\,Jk,
$$

并说明这个差是非负的秩一算子. 在[[#习题 6.2|习题 6.2]]的模型中, 说明为什么可取 $\zeta=0$, 再用两个显式核核对公式.

## 本章小结

取 $\zeta<-C_0$. 在型域中, $J^*f$ 是弱解, 内部测试恢复两阶导数, 端点测试恢复 Robin 条件, 故 $R_\zeta=JJ^*$. 从左右解出发, 通量跳量 $-1$ 使 Green 积分给出同一个逆. 对这个紧自伴逆作谱分解, 就能构造[[完备性与Fourier收敛#^sl-spectral|原问题的本征基]].

## 标准参考与延伸阅读

[[Zettl参考映射#^src-teschl-quantum|Teschl]] [3], §2.4 (预解式), §6.3 (Hilbert–Schmidt 算子), §9.1 (Sturm–Liouville 算子).

## 习题解答

#### 习题 6.1 的解答

[[#习题 6.1|返回题目]]

**[主线]** 令 $h(x)=\log(1+x)$, $L=h(1)$. 左右齐次解可取 $h$ 和 $L-h$, 通量分别为 $1,-1$. 于是加权 Wronskian 为 $-L$. 由[[#^green-formula|两段解的拼接公式]],

$$
G(x,t)=\frac{h(\min\{x,t\})[L-h(\max\{x,t\})]}{L}.
$$

它在两端为零, 在 $x=t$ 连续. 对 $x$ 求导, 右极限减去左极限为 $-h'(t)=-1/(1+t)$. 乘以 $p(t)$ 得通量跳量 $-1$. 若导数跳量改为 $-1$, 则负的通量跳量为 $1+t$, 对应强度为 $1+t$ 的点源.

#### 习题 6.2 的解答

[[#习题 6.2|返回题目]]

**[基础]** 由[[自伴边界条件与Hilbert空间框架#^boundary-dictionary|右端的符号约定]], 取 $\varphi(x)=x$, $\psi(x)=2-x$, 则 $\psi'(1)+\psi(1)=0$, $W_p=W=-2$. 故

$$
G_0(x,t)=\frac12\begin{cases}x(2-t),&x\le t,\\t(2-x),&t\le x.\end{cases}
$$

对 $f=1$, $y=-x^2/2+Cx$, 右端条件给出 $(-1+C)+(-1/2+C)=0$, 所以 $C=3/4$ 且 $y=3x/4-x^2/2$. 用 Green 核直接积分得

$$
y(x)=\frac{2-x}{2}\int_0^xt\,dt+\frac x2\int_x^1(2-t)\,dt
=\frac{3x}{4}-\frac{x^2}{2},
$$

与直接求解所得相同.

#### 习题 6.3 的解答

[[#习题 6.3|返回题目]]

**[主线]** 取 $x=1/4,t=3/4$. 这时 $G_0(x,t)=1/16$, 但 $K(x,t)=7/64$, $K(t,x)=5/64$. 由于 $G_0$ 实对称, 按[[#^kernel-measure|带权对称关系]]有 $r(x)K(x,t)=r(x)r(t)G_0(x,t)=r(t)\overline{K(t,x)}$. 核有界且测度有限, 故 $T$ 有界. 对任意 $f,g\in L^2_r$, 在 $(Tf,g)_r$ 中交换两次积分的次序, 用上式得 $(Tf,g)_r=(f,Tg)_r$. 因 $D(T)=L^2_r$, 所以 $T$ 自伴.

#### 习题 6.4 的解答

[[#习题 6.4|返回题目]]

**[基础]** 记所求积分为 $y_n(x)$. 由[[#^green-inverse|Green 表示]], $-y_n''+\kappa^2 y_n=\cos(n\pi x)$, 且 $y_n'(0)=y_n'(1)=0$. 将余弦函数乘以常数代入, 由解的唯一性得

$$
y_n(x)=\frac{\cos(n\pi x)}{\kappa^2+n^2\pi^2}.
$$

零频率的响应恒为 $1/\kappa^2$. 当 $n\ge1$ 时, $|y_n(x)|\le1/\pi^2$, 故无界性只来自常数模态.

#### 习题 6.5 的解答

[[#习题 6.5|返回题目]]

**[主线]** 对 $f\in H$, 令 $u=R_wf\in D(A)$. 由 $(A-zI)u=f+(w-z)u$, 两边作用 $R_z$ 得 $R_wf=R_zf+(w-z)R_zR_wf$. 移项即得 $R_z-R_w=(z-w)R_zR_w$. 若 $R_w$ 紧, 则 $R_z=(I+(z-w)R_z)R_w$ 是有界算子与紧算子的复合, 故紧.

#### 习题 6.6 的解答

[[#习题 6.6|返回题目]]

**[拓展]** 记 $V_D=\{v\in V:v(b)=0\}$. 由于右端项在 $V_D$ 上消失, 新问题的型正是原来的型在 $V_D$ 上的限制, 因而同一 $\zeta$ 仍可用. 由[[自伴边界条件与Hilbert空间框架#^sobolev-traces|迹的连续性]]与[[自伴边界条件与Hilbert空间框架#^shifted-form|型范数等价性]], 点值 $v(b)$ 有唯一的[[特征函数正交性与广义Fourier级数#^riesz-representation|Riesz 表示元]] $k$. 因 $v(x)=(x-a)/(b-a)$ 属于 $V$ 且 $v(b)=1$, 故 $k\ne0$, $k(b)=\mathfrak a_\zeta(k,k)>0$. 在型内积下 $V_D=k^\perp$.

令 $u=J^*f$, 记新问题的弱解为 $u_D\in V_D$. 两个弱方程相减得 $\mathfrak a_\zeta(u-u_D,v)=0$ 对所有 $v\in V_D$ 成立, 故 $u_D$ 是 $u$ 在 $V_D$ 上的[[特征函数正交性与广义Fourier级数#^orthogonal-projection|正交投影]]. 因而

$$
u-u_D=\frac{\mathfrak a_\zeta(u,k)}{\mathfrak a_\zeta(k,k)}k
=\frac{(f,Jk)_r}{k(b)}k.
$$

由[[#^form-resolvent|型域分解]], 两边作用 $J$ 就得所求公式. 差算子的值域恰为 $\operatorname{span}\{Jk\}$ (取 $f=Jk$), 其二次型为 $|(f,Jk)_r|^2/k(b)\ge0$.

在[[#习题 6.2|习题 6.2]]中, $v(0)=0$ 给出 $\|v\|_2\le\|v'\|_2$ 和 $|v(1)|\le\|v'\|_2$. 因此

$$
\tfrac12\|v\|_{H^1}^2\le\mathfrak a(v,v)=\|v'\|_2^2+|v(1)|^2\le2\|v\|_{H^1}^2.
$$

这在 $V_D$ 上也成立, 故上述弱解与投影论证可直接取 $\zeta=0$. 取 $k(x)=x/2$, 则 $\mathfrak a(v,k)=\tfrac12\int_0^1v'+\tfrac12v(1)=v(1)$. 对 $x\le t$, 用[[#习题 6.2 的解答|混合核]]减去[[#^dirichlet-kernel|Dirichlet 核]]得

$$
\frac{x(2-t)}2-x(1-t)=\frac{xt}2=\frac{k(x)\overline{k(t)}}{k(1)}.
$$

由对称性, $t\le x$ 时也成立. 这正是差算子的核.

## 相关链接

**从边界项到核的展开.** [[正则Sturm-Liouville问题#1.3.2 例子|实谱的初步验证]] · [[特征值的变分刻画与单调性#^green-expansion-trace|预解核的迹]] · [[特征值渐近与Weyl公式#9.6 相邻特征值的比值|可测密度弦的紧逆]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[自伴边界条件与Hilbert空间框架|上一章]]
- [[完备性与Fourier收敛|下一章]]

## 跨主题参照

- [[泛函分析/讲义/03_紧性与函数族/Ascoli定理与紧性判别#3. 典型应用：连续核 Fredholm 积分算子的紧性|Ascoli定理与紧性判别]]. 比较连续核如何产生等度连续族, 以及紧性的函数空间判据.
- [[数学物理方程/讲义/格林函数#4.1 格林函数及其积分表示公式|格林函数]]. 对照高维 Poisson 边值问题中 Green 函数的边界与体积分表示.
