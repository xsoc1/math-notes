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
> 先在型域中用 Riesz 表示求解, 再从左右解直接构造同一个紧预解算子.
>
> **基本问题.** 型域中没有规定 Robin 导数条件, 解为什么仍满足它? 在 Green 核中, 哪一项产生了给定的右端?

沿用第 5 章的[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数]]与[[自伴边界条件与Hilbert空间框架#^robin-convention|分离边界条件]]. 在 $H=L^2_r(a,b)$ 中取[[自伴边界条件与Hilbert空间框架#^operator-domain|算子]] $Au=r^{-1}Lu$, $Lu=-(pu')'+qu$. 给定 $f\in H$ 和实参数 $\zeta$, 求 $u\in D(A)$ 使

$$
(A-\zeta I)u=f,\qquad\text{即}\qquad -(pu')'+(q-\zeta r)u=rf.
$$

[[自伴边界条件与Hilbert空间框架#^separated-adjoint|边界配对]]已经确定了自伴域. 下面从能量估计出发, 分别用变分法和 Green 核构造解. 两种构造都不以自伴性为前提.

## 6.1 由型域的紧嵌入求预解算子

> [!note] 定义 6.1. 预解集与谱

^resolvent-set

设 $A$ 是闭稠定算子. 若 $A-zI:D(A)\to H$ 是双射且其逆作为 $H\to H$ 的算子有界, 就称 $z$ 为预解点. 全体预解点组成预解集 $\rho(A)$, 其补集 $\sigma(A)=\mathbb C\setminus\rho(A)$ 称为谱. 记预解算子 $R_z=(A-zI)^{-1}$. 若某个 $R_z$ 紧, 就说 $A$ 有紧预解式. 此时所有预解算子都紧, 见[[#习题 6.5|习题 6.5]].

固定实数 $\zeta<-C_0$, 其中 $C_0$ 来自[[自伴边界条件与Hilbert空间框架#^form-lower|型的下界估计]]. 对 $u\in D(A)$, 由[[自伴边界条件与Hilbert空间框架#^operator-form|能量恒等式]],

$$
((A-\zeta I)u,u)_r=Q[u]-\zeta\|u\|_r^2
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

$J^*:H\to V$ 给出弱解, $J$ 把它送回 $H$. 上一步证明了 $(A-\zeta I)JJ^*f=f$. 对 $w\in D(A)$, 取 $f=(A-\zeta I)w$, 由齐次问题的唯一性得 $JJ^*(A-\zeta I)w=w$. 于是 $JJ^*$ 是有界双侧逆. 由于 $J$ 紧, $J^*$ 有界且 $(JJ^*)^*=JJ^*$, 这个逆紧且自伴. 又有

$$
(JJ^*f,f)_r=\|J^*f\|_{\mathfrak a_\zeta}^2,\qquad
\ker J^*=(JV)^\perp=\{0\}.
$$

这就给出了严格正性. 进一步, 把 $Au=f+\zeta u$ 代入[[自伴边界条件与Hilbert空间框架#^graph-h2|图范数估计]], 再用本节开头对 $\|u\|_r$ 的估计, 得

$$
\|u\|_{H^2}\le C\bigl(\|f\|_r+(1+|\zeta|)\|u\|_r\bigr)\le C_\zeta\|f\|_r.
$$

其中 $C_\zeta$ 与 $f$ 无关. $\square$

将 $D(A)$ 看成 $V$ 的子空间, 由双侧逆的两条等式知 $\operatorname{ran}J^*=D(A)$. 它在型内积下的正交补是 $\ker J=\{0\}$, 故 $D(A)$ 在 $V$ 中稠密. 若有 Robin 端点, 这与[[自伴边界条件与Hilbert空间框架#^zero-trace-closure|紧支撑函数的逼近]]不同. 例如在[[自伴边界条件与Hilbert空间框架#^mixed-domain-example|混合模型]]中, 直线 $x$ 可由 $D(A)$ 中的函数按型范数逼近, 却不能由紧支撑函数逼近, 因为后者在右端的零值会保留下来.

## 6.2 Green 核及其测度约定

现在只用齐次问题的唯一性和常微分方程的初值理论, 直接构造双侧逆. 这一次还要算出每个源点的响应. 取满足左端条件的非零实解 $\varphi$ 和满足右端条件的非零实解 $\psi$, 它们都满足齐次方程

$$
-(py')'+(q-\zeta r)y=0.
$$

在相应端点给定初值 $(y,py')$: Dirichlet 端点取 $(0,1)$, 左 Robin 端点取 $(1,h_a)$, 右 Robin 端点取 $(1,-h_b)$. 以 $(y,py')$ 为未知量的一阶系统系数连续, 故这些初值分别确定唯一的解. 由 $y'=(py')/p$ 可知两解都在 $C^2[a,b]$ 中.

> [!note] 引理 6.1. 加权 Wronskian

^green-wronskian

令 $W=\varphi\psi'-\varphi'\psi$, 则 $D=pW$ 是非零常数.

**证明.**

将方程写成 $(py')'=(q-\zeta r)y$. 因而

$$
(pW)'=\varphi(p\psi')'-(p\varphi')'\psi
=\varphi(q-\zeta r)\psi-(q-\zeta r)\varphi\psi=0.
$$

若 $D=0$, 在同一点取两解的数据 $(y,py')$, 所得两个向量线性相关. 由初值唯一性, 两解互为常数倍. 于是 $\varphi$ 同时满足两端条件, 与齐次问题只有零解矛盾. $\square$

固定 $t\in(a,b)$. 两段解要在 $t$ 处连续, 而通量的右极限减去左极限须为 $-1$, 才能在 $-(py')'$ 中产生单位点源. 因此先将左右解分别乘以 $\psi(t),\varphi(t)$ 以接合函数值. 此时通量跳量恰为[[#^green-wronskian|常数]] $D$, 再乘以 $-1/D$ 即可.

> [!note] 定义 6.2. Green 核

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

在 $x=t$ 处两段的函数值同为 $-\varphi(t)\psi(t)/D$, 故 $G$ 连续. 交换 $x,t$ 只会交换两个分支, 故核对称. 对内点 $t$, 左段是 $\varphi$ 的常数倍, 右段是 $\psi$ 的常数倍, 所以各自满足齐次方程和相应的端点条件. 由 $D=pW$, 导数跳量为

$$
-\frac{\varphi(t)\psi'(t)-\varphi'(t)\psi(t)}D=-\frac1{p(t)}.
$$

把测试积分拆成 $[a,t]$ 和 $[t,b]$ 两段, 分别将 $\eta'$ 上的导数移到 $pG_x$ 上. 两段内部的积分由齐次方程消去, 外端项因 $\eta$ 有紧支撑而为零. 在 $t$ 处, 左段贡献上端项, 右段贡献下端项, 所以剩下的是

$$
p(t)\bigl(G_x(t-,t)-G_x(t+,t)\bigr)\eta(t)=\eta(t).
$$

这里正号来自分部积分的端点顺序: 它取的是左极限减去右极限, 恰与 [[#^green-jump|(6.3)]] 的跳量相反. $\square$

取 $t\in(a,b)$. 截面 $G_\zeta(\cdot,t)$ 连续且分段 $C^1$, 在 Dirichlet 端点为零, 所以属于 $V$. 但由 [[#^green-jump|(6.3)]], 它不属于 $H^2$. 点源不能由 $H$ 中的函数表示: 取在 $t$ 处为 $1$, 值在 $[0,1]$ 内且支撑缩到 $t$ 的光滑测试函数, 它们的 $H$ 范数趋于零, 点值却不变.

对 $v\in V$, 由 $G_\zeta$ 为实值, 可把上面的分段积分用于 $v$. 两个外端项恰与[[自伴边界条件与Hilbert空间框架#^sl-form|型中的边界项]]抵消, 得

$$
\mathfrak a_\zeta\bigl(v,G_\zeta(\cdot,t)\bigr)=v(t).
$$

这就是[[特征函数正交性与广义Fourier级数#^energy-point-kernel|第 4 章的点值表示]]在一般内点的形式. [[特征值的变分刻画与单调性#^green-evaluation|第 8 章]]将把端点也包括进来.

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

因此 [[#^green-resolvent|(6.2)]] 给出的 $T$ 也是 $R_\zeta$. 两种构造在 $H$ 中给出同一个解, 取[[自伴边界条件与Hilbert空间框架#^weak-primitive|连续代表]]后, 对每个 $x\in[a,b]$ 都有

$$
(J^*f)(x)=\int_a^bG_\zeta(x,t)f(t)r(t)\,dt.
$$

## 6.3 从积分公式看对称性与紧性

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

也可以直接看出连续核为什么给出紧算子. 把 $[a,b]$ 分成小区间, 在每个乘积小矩形中取一点, 用该点的核值代替矩形上的 $G$. 所得阶梯核 $G_m$ 对应的算子 $T_m$ 的值域包含在分段常数空间中. 令最大步长趋于零, 由一致连续性及 Cauchy–Schwarz 不等式,

$$
\|T-T_m\|\le\mu([a,b])\|G-G_m\|_\infty\longrightarrow0.
$$

故 $T$ 是有限秩算子的算子范数极限. $\square$

> [!note] 注 6.1. 同一积分算子的两种核表示

^kernel-measure

若写成 $(Tf)(x)=\int K(x,t)f(t)\,dt$, 则 $K(x,t)=G(x,t)r(t)$, 一般并不对称. 把内积中的权也计入, 就有 $r(x)K(x,t)=r(t)\overline{K(t,x)}$. 换用等距映射 $U:L^2_r\to L^2$, $Uf=\sqrt r\,f$, 则 $UTU^{-1}$ 在普通 $L^2$ 中的核为 $\sqrt{r(x)r(t)}G(x,t)$, 是实对称的. 它的平方积分就是带权 Hilbert–Schmidt 积分 $\iint |G(x,t)|^2r(x)r(t)\,dx\,dt<\infty$.

## 6.4 一个实满射点足以证明自伴

> [!note] 定理 6.4. 实满射点判据

^real-surjectivity

设 $A$ 稠定且对称. 若对某实数 $\zeta$, $\operatorname{ran}(A-\zeta I)=H$, 则 $A=A^*$.

**证明.**

对任意 $z\in\mathbb C$, 由[[自伴边界条件与Hilbert空间框架#^adjoint-operator|伴随的定义]]有

$$
\bigl(\operatorname{ran}(A-zI)\bigr)^\perp=\ker(A^*-\bar z I).
$$

事实上, $w$ 属于左边恰好是说 $(Av,w)=(v,\bar z w)$ 对每个 $v\in D(A)$ 成立.

由对称性知 $A\subseteq A^*$. 给定 $g\in D(A^*)$, 利用满射性找 $u\in D(A)$ 使

$$
(A-\zeta I)u=(A^*-\zeta I)g.
$$

于是 $g-u\in\ker(A^*-\zeta I)$. 因为 $\zeta$ 是实数, 这正是 $\operatorname{ran}(A-\zeta I)$ 的正交补, 故 $g-u=0$. 这样 $g=u\in D(A)$, 即得反向包含. $\square$

> [!note] 推论 6.1. 正则分离问题自伴

^sl-self-adjoint

[[自伴边界条件与Hilbert空间框架#^operator-domain|正则分离问题的算子]] $A$ 自伴, 且当 $\zeta<-C_0$ 时预解算子 $R_\zeta$ 紧.

**证明.**

由[[自伴边界条件与Hilbert空间框架#^boundary-energy|能量恒等式]], 稠定算子 $A$ 对称. [[#^form-resolvent|型域分解]]和[[#^green-inverse|Green 积分公式]]任取其一, 都给出 $A-\zeta I$ 的满射性. 由[[#^real-surjectivity|实满射点判据]]得自伴性. 紧性分别来自 $J$ 的紧性或[[#^resolvent-compact-positive|连续核的有限秩逼近]]. $\square$

> [!note] 命题 6.2. 周期与反周期问题的紧预解式

^coupled-resolvent

[[自伴边界条件与Hilbert空间框架#^periodic-domains|第 5 章的周期和反周期算子]]也自伴且有紧预解式.

**证明.**

固定 $\sigma\in\{1,-1\}$, 取实数 $\zeta$ 低于相应的型下界. 在[[#^form-resolvent|变分法]]中, 只须改用 $V_\sigma$ 和不带边界项的型. 恢复 $u\in H^2$ 后, 分部积分给出

$$
\bigl(\bar\sigma p(b)u'(b)-p(a)u'(a)\bigr)\overline{v(a)}=0
\qquad(v\in V_\sigma).
$$

用仿射函数使 $v(a)=1$, $v(b)=\sigma$, 即得 $p(b)u'(b)=\sigma p(a)u'(a)$. 其余论证不变.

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

因此 $A-\zeta I$ 满射, 而[[自伴边界条件与Hilbert空间框架#^sobolev-compact|紧嵌入]]保证它的逆算子紧. 由于 $C_c^\infty\subset D(A)$ 且两端项相消, $A$ 稠定且对称. 用[[#^real-surjectivity|实满射点判据]]即得自伴性. $\square$

## 6.5 三个可直接验算的核

> [!example] 例 6.1. Dirichlet 核与均匀分布的源

^dirichlet-kernel

在 $[0,1]$ 上解 $-y''=f$, $y(0)=y(1)=0$. 取 $\zeta=0$, 齐次方程的仿射解在两端为零, 因而恒为零. 选 $\varphi(x)=x$, $\psi(x)=1-x$, 则 $D=-1$, 由 [[#^green-formula|(6.1)]] 得

$$
G_0(x,t)=\begin{cases}x(1-t),&x\le t,\\t(1-x),&t\le x.\end{cases}
$$

固定 $t\in(0,1)$, 截面 $G_0(\cdot,t)$ 给出单个点源的响应. 若 $f=1$, 将这些响应对 $t$ 积分, 得 $y(x)=\int_0^1G_0(x,t)\,dt=x(1-x)/2$. 可见取 $\zeta<-C_0$ 只是保证齐次问题只有零解的一种方法. 在这个例子中, $\zeta=0$ 也可用.

> [!example] 例 6.2. Neumann 问题必须处理零模态

^neumann-kernel

对 $-y''$ 在 $[0,1]$ 的 Neumann 问题, 常数在核中, 因而 $A^{-1}$ 不存在. 对 $A+\kappa^2I$, $\kappa>0$, 取

$$
\varphi(x)=\cosh(\kappa x),\quad \psi(x)=\cosh(\kappa(1-x)),\quad D=-\kappa\sinh\kappa.
$$

因此

$$
G_{-\kappa^2}(x,t)=\frac{\cosh(\kappa\min\{x,t\})\cosh(\kappa(1-\max\{x,t\}))}{\kappa\sinh\kappa}.
$$

对常数输入 $f=1$, 解为 $1/\kappa^2$, 所以 $\int_0^1G_{-\kappa^2}(x,t)\,dt=1/\kappa^2$.

> [!example] 例 6.3. 原点取值与混合边界条件

^origin-green

对 $[-1,1]$ 上的 $-y''$, 左端 $y'(-1)=y(-1)$, 右端 $y'(1)=0$. 取 $\zeta=0$, 左右解为 $\varphi(x)=2+x$, $\psi(x)=1$, 所以 $D=-1$. 用 [[#^green-formula|(6.1)]] 得

$$
G_0(x,t)=2+\min\{x,t\},\qquad G_0(x,0)=2+\min\{x,0\}.
$$

因此[[特征函数正交性与广义Fourier级数#^energy-point-kernel|第 4 章原点取值的表示元]]正是这个核在 $t=0$ 的截面, 它的导数跳量是 $-1$. 任意内点 $t$ 的情形可与[[特征函数正交性与广义Fourier级数#习题 4.6 的解答|能量内积下的直接计算]]对照.

## 6.6 习题

##### 习题 6.1

[[#习题 6.1 的解答|查看解答]]

**[主线]** 对 $t\in(a,b)$, 由 [[#^green-formula|(6.1)]] 逐项验证连续性, 通量跳量和两端边界条件.

##### 习题 6.2

[[#习题 6.2 的解答|查看解答]]

**[基础]** 对 $-y''=f$, $y(0)=0$, $y'(1)+y(1)=0$, 构造零参数的 Green 核, 并求 $f=1$ 的解.

##### 习题 6.3

[[#习题 6.3 的解答|查看解答]]

**[主线]** 取上面的 [[#^dirichlet-kernel|Dirichlet 核]]和 $r(t)=1+t$. 验证 $K(x,t)=G_0(x,t)(1+t)$ 一般不对称, 但 $(Tf)(x)=\int_0^1 K(x,t)f(t)\,dt$ 在 $L^2_r$ 中自伴.

##### 习题 6.4

[[#习题 6.4 的解答|查看解答]]

**[基础]** 推导 [[#^neumann-kernel|Neumann 平移核]], 并证明它对 $t$ 的积分为 $1/\kappa^2$.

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

取 $\zeta<-C_0$. 在型域中, $J^*f$ 是弱解, 内部测试恢复两阶导数, 端点测试恢复 Robin 条件, 故 $R_\zeta=JJ^*$. 从左右解出发, 通量跳量 $-1$ 使 Green 积分给出同一个逆. 两条路线都给出一个实满射点和紧自伴的预解算子. [[完备性与Fourier收敛#^compact-spectral|第 7 章]]将用它构造本征基.

## 标准参考与延伸阅读

延伸阅读: [[Zettl参考映射#^src-teschl-quantum|G. Teschl]], *Mathematical Methods in Quantum Mechanics*, 作者在线的 2009 版, §2.4 (预解式), §6.3 (Hilbert–Schmidt 算子), §9.1 (Sturm–Liouville 算子).

## 习题解答

#### 习题 6.1 的解答

[[#习题 6.1|返回题目]]

**[主线]** 由 [[#^green-formula|(6.1)]], 在 $x=t$ 处, 左右两段同取值 $-\varphi(t)\psi(t)/D$. 通量的右极限减去左极限为

$$
p(t)\bigl(G_x(t+,t)-G_x(t-,t)\bigr)
=-\frac{p(t)}D\bigl(\varphi(t)\psi'(t)-\varphi'(t)\psi(t)\bigr)=-1.
$$

左端处 $G(\cdot,t)$ 的数据 $(G,pG_x)$ 是 $\varphi$ 对应数据的 $-\psi(t)/D$ 倍, 右端处则是 $\psi$ 对应数据的 $-\varphi(t)/D$ 倍, 故两端条件均成立. 这里 $t$ 是内点; $t=a,b$ 处的取值不影响积分算子.

#### 习题 6.2 的解答

[[#习题 6.2|返回题目]]

**[基础]** 由[[自伴边界条件与Hilbert空间框架#^robin-convention|右端的符号约定]], 取 $\varphi(x)=x$, $\psi(x)=2-x$, 则 $\psi'(1)+\psi(1)=0$, $D=W=-2$. 故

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

**[主线]** 取 $x=1/4,t=3/4$. 这时 $G_0(x,t)=1/16$, 但 $K(x,t)=7/64$, $K(t,x)=5/64$. 由于 $G_0$ 实对称, 按[[#^kernel-measure|带权对称关系]]有 $r(x)K(x,t)=r(x)r(t)G_0(x,t)=r(t)\overline{K(t,x)}$. 核有界且测度有限, 故 $T$ 有界. 对任意 $f,g\in L^2_r$, 在 $(Tf,g)_r$ 中交换两次积分的次序, 用上式得 $(Tf,g)_r=(f,Tg)_r$. 因 $D(T)=L^2_r$, 所以 $T$ 自伴.

#### 习题 6.4 的解答

[[#习题 6.4|返回题目]]

**[基础]** 取 $\varphi(x)=\cosh(\kappa x)$, $\psi(x)=\cosh(\kappa(1-x))$, 则 $\varphi'(0)=\psi'(1)=0$. 在 $x=0$ 算得 $D=W=-\kappa\sinh\kappa$, 代入[[#^green-formula|左右解公式]]即得所求核. 取 $f=1$, 则 $y(x)=\int_0^1G_{-\kappa^2}(x,t)\,dt$ 满足 $-y''+\kappa^2y=1$ 及两端 Neumann 条件. 常数 $1/\kappa^2$ 也是解. 两解之差 $w$ 满足 $\int_0^1(|w'|^2+\kappa^2|w|^2)\,dx=0$, 所以 $w=0$, 核积分恒为 $1/\kappa^2$.

#### 习题 6.5 的解答

[[#习题 6.5|返回题目]]

**[主线]** 对 $f\in H$, 令 $u=R_wf\in D(A)$. 由 $(A-zI)u=f+(w-z)u$, 两边作用 $R_z$ 得 $R_wf=R_zf+(w-z)R_zR_wf$. 移项即得 $R_z-R_w=(z-w)R_zR_w$. 若 $R_w$ 紧, 则 $R_z=(I+(z-w)R_z)R_w$ 是有界算子与紧算子的复合, 故紧.

#### 习题 6.6 的解答

[[#习题 6.6|返回题目]]

**[拓展]** 记 $V_D=\{v\in V:v(b)=0\}$. 由于右端项在 $V_D$ 上消失, 新问题的型正是原来的型在 $V_D$ 上的限制, 因而同一 $\zeta$ 仍可用. 由[[自伴边界条件与Hilbert空间框架#^sobolev-traces|迹的连续性]]与[[自伴边界条件与Hilbert空间框架#^shifted-form|型范数等价性]], 点值 $v(b)$ 有唯一的[[特征函数正交性与广义Fourier级数#^riesz-representation|表示元]] $k$. 因 $v(x)=(x-a)/(b-a)$ 属于 $V$ 且 $v(b)=1$, 故 $k\ne0$, $k(b)=\mathfrak a_\zeta(k,k)>0$. 在型内积下 $V_D=k^\perp$.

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
