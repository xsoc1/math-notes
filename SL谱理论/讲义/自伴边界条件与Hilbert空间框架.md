---
title: "一维 Sobolev 空间, 算子域与边界形式"
date: '2026-12-28'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- 自伴边界条件
- SL 算子
- Sturm-Liouville 算子
stage_type: lecture
status: self-reviewed
prerequisites:
- '[[特征函数正交性与广义Fourier级数]]'
lecture_chapter: 5
key_results:
  - "[[自伴边界条件与Hilbert空间框架#^sobolev-polynomial-density|高阶迹与多项式逼近]]"
  - "[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|最小与最大算子]]"
---

# 第 5 章 一维 Sobolev 空间, 算子域与边界形式

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 从一维弱导数求出函数和通量的端点迹, 用这些迹确定正则微分算子的伴随域.
>
> **基本问题.** 分部积分时边界项为零, 为什么还不能断定算子自伴?

## 5.1 绝对连续函数与弱导数

要在 $L^2(a,b)$ 中讨论边界条件, 先要从等价类中选出能取端点值的代表. 在有限区间上, 一阶弱导数平方可积就足够了.

> [!note] 定义 5.1. 绝对连续与弱导数

^weak-derivative

函数 $u:[a,b]\to\mathbb C$ 绝对连续, 指对任意 $\varepsilon>0$, 存在 $\delta>0$, 使任意有限个互不相交的区间 $(a_j,b_j)$ 若满足 $\sum_j(b_j-a_j)<\delta$, 则 $\sum_j|u(b_j)-u(a_j)|<\varepsilon$. 记为 $u\in AC[a,b]$. 对 $u,v\in L^1(a,b)$, 用在 $(a,b)$ 内有紧支撑的光滑函数 $\phi$ 作测试. 若

$$
\int_a^bu\phi'\,dx=-\int_a^bv\phi\,dx\quad(\phi\in C_c^\infty(a,b)),
$$

就称 $v$ 为 $u$ 的弱导数, 记作 $u'=v$. 等式中只对测试函数求导, 不要求 $u$ 逐点可导. 定义

$$
\begin{gathered}
H^1(a,b)=\{u\in L^2:u'\in L^2\},\\
H^2(a,b)=\{u\in H^1:u'\in H^1\}.
\end{gathered}
$$

更一般地, 设 $J$ 是开区间, $u,v\in L^1_{\mathrm{loc}}(J)$, 即在每个内部紧区间上都可积. 对整数 $k\ge1$, 若

^local-weak-derivatives

$$
\int_J v\phi=(-1)^k\int_J u\phi^{(k)}
\qquad(\phi\in C_c^\infty(J)),
$$

则称 $v$ 为 $u$ 在 $J$ 上的 $k$ 阶弱导数, 记 $u^{(k)}=v$. 约定 $u^{(0)}=u$. 当 $u^{(j)}\in L^2(J)$ 对 $0\le j\le k$ 都成立时, 称 $u\in H^k(J)$. 各阶均取范数

$$
\|u\|_{H^k}=\left(\sum_{j=0}^k\|u^{(j)}\|_2^2\right)^{1/2}.
$$

由实变函数中的积分基本定理, $u\in AC[a,b]$ 当且仅当存在 $g\in L^1$ 使 $u(x)=u(a)+\int_a^x g(t)\,dt$. 此时 $u$ 几乎处处可导且导数等于 $g$.

**光滑台阶与截断.**

^smooth-cutoff

为在子区间上作测试, 令

$$
\begin{gathered}
d(t)=\begin{cases}e^{-1/t},&t>0,\\0,&t\le0,\end{cases}\\
\chi(t)=\frac{d(t)}{d(t)+d(1-t)}.
\end{gathered}
$$

在 $t>0$ 上, $d$ 的各阶导数都是 $e^{-1/t}$ 乘以 $1/t$ 的多项式, 在 $0$ 处右极限全为零. 故 $d$ 光滑. 因分母恒正, $\chi$ 也光滑, $0\le\chi\le1$, 且 $\chi$ 在 $t\le0$ 时为零, 在 $t\ge1$ 时为一. 若 $a<\alpha<\beta<b$, $0<2\varepsilon<\beta-\alpha$, 则

$$
\chi_\varepsilon(x)=\chi\left(\frac{x-\alpha}{\varepsilon}\right)
\chi\left(\frac{\beta-x}{\varepsilon}\right)
$$

支撑在 $[\alpha,\beta]$, 在 $[\alpha+\varepsilon,\beta-\varepsilon]$ 上等于 $1$. 若要[[约束与删项后的完备性#^zero-trace-cutoff|截去原点邻域]], 取 $\eta(t)=\chi(|t|-1)$. 它在 $|t|\le1$ 上恒为零, 故在原点也光滑; 在 $|t|\ge2$ 上恒为一. 缩放后 $\eta_\delta(x)=\eta(x/\delta)$ 满足 $\|\eta_\delta^{(j)}\|_\infty=\delta^{-j}\|\eta^{(j)}\|_\infty$ $(\delta>0)$.

> [!note] 引理 5.1. 一维弱导数的积分表示

^weak-primitive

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
\begin{gathered}
\int_a^b U(x)\phi'(x)\,dx\\
=\int_a^b v(t)\!\int_t^b\phi'(x)\,dx\,dt\\
=-\int_a^b v(t)\phi(t)\,dt.
\end{gathered}
$$

可见 $w=u-U$ 的弱导数为零. 要证 $w$ 为常数, 先看哪些测试函数能写成另一个测试函数的导数.

若 $\eta\in C_c^\infty(a,b)$ 且 $\int_a^b\eta=0$, 则 $\phi(x)=\int_a^x\eta$ 在两端附近都为零, 故 $\phi\in C_c^\infty(a,b)$, $\int w\eta=\int w\phi'=0$. 把上面的 $\chi_\varepsilon$ 除以其积分, 得 $\rho\in C_c^\infty(a,b)$, $\int\rho=1$. 对一般的测试函数 $\eta$, 函数 $\eta-(\int\eta)\rho$ 的积分为零, 因而

$$
\int w\eta=c\int\eta,\qquad c=\int w\rho.
$$

若 $h\in L^1_{\rm loc}(a,b)$ 对所有测试函数满足 $\int h\eta=0$, 代入[[#^smooth-cutoff|上述截断]] $\chi_\varepsilon$, 由控制收敛定理得 $\int_\alpha^\beta h=0$. 因内部区间任意, $h$ 的积分原函数为常数, 故 $h=0$ 几乎处处成立. 取 $h=w-c$ 即得所求表示; 取两个弱导数之差, 还得到弱导数的唯一性.

反过来, 上述换序计算表明 $c+U$ 的弱导数是 $v$. 两个连续代表几乎处处相等就处处相等. 最后对 $u(x)-u(y)=\int_y^xu'$ 用 Cauchy–Schwarz 不等式, 即得 [[#^sobolev-holder|(5.1)]]. $\square$

上述测试同样保证各阶弱导数在几乎处处意义下唯一. 若 $u^{(j-1)},u^{(j)}$ 都存在, 用 $\phi^\prime$ 测试前者得 $\int_Ju^{(j-1)}\phi^\prime=-\int_Ju^{(j)}\phi$. 反过来, 逐次用一阶定义也得到因子 $(-1)^k$.

> [!note] 定理 5.1. 一阶 Sobolev 空间的完备性, 迹与分部积分

^sobolev-traces

在有限区间 $(a,b)$ 上, $H^1(a,b)$ 是 Hilbert 空间. 取连续代表后, $u\mapsto u(a),u\mapsto u(b)$ 是 $H^1$ 上的有界线性泛函, 称为端点迹. 对 $u,v\in H^1$, 有

$$
\begin{gathered}
\int_a^b u'\bar v\,dx+\int_a^bu\overline{v'}\,dx\\
=u(b)\overline{v(b)}-u(a)\overline{v(a)}.
\end{gathered}
\tag{5.2}
$$

^sobolev-ibp

对任意 $0<\delta\le b-a$, 有

$$
\begin{gathered}
|u(a)|^2+|u(b)|^2\\
\le\frac4\delta\|u\|_2^2+4\delta\|u'\|_2^2.
\end{gathered}
\tag{5.3}
$$

^trace-epsilon

**证明.**

内积取函数和一阶导数的 $L^2$ 内积之和. 若 $(u_n)$ 在 $H^1$ 中是 Cauchy 列, 由 $L^2$ 的完备性, 有 $u_n\to u$, $u_n'\to g$ 于 $L^2$. 对固定的测试函数 $\phi$, 在 $\int u_n\phi'=-\int u_n'\phi$ 中取极限得 $u'=g$, 故 $u_n\to u$ 于 $H^1$.

对 $u,v\in H^1$, 由[[#^weak-primitive|积分表示]]知 $u\bar v$ 绝对连续, 导数为 $u'\bar v+u\overline{v'}\in L^1$. 积分即得 [[#^sobolev-ibp|(5.2)]]. 对 $x\in[a,a+\delta]$, 由 [[#^sobolev-holder|(5.1)]] 得 $|u(a)|^2\le2|u(x)|^2+2\delta\|u'\|_2^2$. 在此区间上对 $x$ 取平均, 再加上右端同样的估计, 即得 [[#^trace-epsilon|(5.3)]]. $\square$

> [!note] 推论 5.1. 高阶端点迹与多项式逼近

^sobolev-polynomial-density

设 $(a,b)$ 是有限区间, $\ell=b-a$. 对整数 $k\ge2$, $H^k(a,b)$ 是 Hilbert 空间, 每个 $u\in H^k(a,b)$ 都有唯一的 $C^{k-1}[a,b]$ 代表. 对 $0\le j<k$, $u^{(j)}$ 绝对连续, 且 $u\mapsto u^{(j)}(a),u\mapsto u^{(j)}(b)$ 都是有界线性泛函.

对每个正整数 $k$, $\mathbb C[x]$ 在 $H^k(a,b)$ 中稠密. 具体地, 给定 $u\in H^k(a,b)$ 和次数至多为 $d$ 的多项式 $h$ ($d\ge0$), 可取次数至多为 $d+k$ 的多项式 $p$, 使 $p^{(k)}=h$, $p^{(j)}(a)=u^{(j)}(a)$ $(0\le j<k)$, 且

$$
\|p-u\|_{H^k}\le\left(\sum_{m=0}^k\ell^{2m}\right)^{1/2}\|h-u^{(k)}\|_2.
$$

**证明.**

从 $H^1$ 的完备性出发作归纳. 对 $k\ge2$, 由相邻两阶弱导数的关系,

$$
H^k=\{u\in H^1:u'\in H^{k-1}\}.
$$

若 $(u_n)$ 在 $H^k$ 中是 Cauchy 列, 则 $u_n\to u$ 于 $H^1$, 由归纳假设又有 $u_n'\to v$ 于 $H^{k-1}$. 比较 $u_n'$ 在 $L^2$ 中的极限得 $v=u'$, 故 $u\in H^k$ 且 $u_n\to u$ 于 $H^k$. 内积仍取各阶导数的 $L^2$ 内积之和.

对 $0\le j<k$, 将[[#^weak-primitive|积分表示]]用于 $u^{(j)}\in H^1$, 得 $u^{(j)}(x)=u^{(j)}(a)+\int_a^x u^{(j+1)}(t)\,dt$. 从 $j=k-1$ 逐阶往下, 便得到 $u$ 的 $C^{k-1}$ 代表. 对各 $u^{(j)}$ 用 [[#^trace-epsilon|(5.3)]] 即得端点迹的连续性.

以下取任意正整数 $k$. 左端初值决定低次项, 最高阶导数决定积分项. 令

$$
\begin{gathered}
p(x)=\sum_{j=0}^{k-1}\frac{u^{(j)}(a)}{j!}(x-a)^j\\
+\int_a^x\frac{(x-t)^{k-1}}{(k-1)!}h(t)\,dt.
\end{gathered}
$$

积分项是从 $a$ 起对 $h$ 积分 $k$ 次所得的多项式, 在 $a$ 处的 $0$ 至 $k-1$ 阶导数全为零. 故 $p$ 满足所给初值, $p^{(k)}=h$, 且 $\deg p\le d+k$. 令 $w=p-u$. 对 $0\le j<k$, 由 $w^{(j)}(a)=0$ 和 [[#^sobolev-holder|(5.1)]],

$$
\|w^{(j)}\|_2\le\sqrt\ell\,\|w^{(j)}\|_\infty
\le\ell\|w^{(j+1)}\|_2.
$$

从 $w^{(k)}=h-u^{(k)}$ 逐阶往下估计, 平方求和即得所述界. 由[[特征函数正交性与广义Fourier级数#^l2-point-loss|命题 4.1]], 可取多项式 $h_n\to u^{(k)}$ 于 $L^2(a,b)$, 相应的 $p_n$ 就在 $H^k(a,b)$ 中趋于 $u$. $\square$

以下均取上述代表. 若 $m\in C^1[a,b]$, $v\in H^1$, 则 $mv$ 绝对连续且 $(mv)'=m'v+mv'\in L^2$. 因而乘以 $m$ 保持 $H^1$. 对正的 $p\in C^1[a,b]$, 这一点可分别用于 $p$ 和 $1/p$.

> [!example] 例 5.1. 点值的表示元有尖点

由[[#^weak-primitive|积分表示]], 能量空间 $V_E$ 作为函数集就是 $H^1(-1,1)$. 由[[#^trace-epsilon|迹估计]]可知 $\|u\|_E^2=|u(-1)|^2+\|u'\|_2^2\le C\|u\|_{H^1}^2$. 反向用 $\|u\|_\infty\le|u(-1)|+\sqrt2\,\|u'\|_2$ 即可, 故两种范数等价.

在能量内积下, [[特征函数正交性与广义Fourier级数#^energy-point-kernel|原点取值的表示元]]是 $k(x)=2+\min\{x,0\}$, $-1\le x\le1$. 由 $k(x)=1+\int_{-1}^x\mathbf1_{(-1,0)}(t)\,dt$ 知 $k\in H^1$. 它的弱导数在原点两侧分别为 $1$ 和 $0$, 没有连续代表, 故 $k\notin H^2$. 同样的区别也见于[[#习题 5.1|习题 5.1]]中的 $|x|$.

## 5.2 紧嵌入与闭的边界约束

> [!note] 定理 5.2. 一维能量空间的紧性

^sobolev-compact

设 $r\in C[a,b]$, $r>0$. 在 $H^1(a,b)\hookrightarrow C[a,b]\hookrightarrow L^2_r(a,b)$ 中, 第一个映射取连续代表, 连续且紧; 第二个映射连续. 因而 $H^1\hookrightarrow L^2_r$ 紧.

**证明.**

记 $\ell=b-a$. 至少有一点 $y$ 满足 $|u(y)|^2\le\|u\|_2^2/\ell$, 否则积分即得矛盾. 由 [[#^sobolev-holder|(5.1)]],

$$
\|u\|_\infty\le\ell^{-1/2}\|u\|_2+\ell^{1/2}\|u'\|_2.
$$

取最大步长为 $h$ 的网格, 令 $P_hu$ 为通过各节点值的分段线性插值. 在每段上, $P_hu(x)$ 是两端函数值的凸组合, 故再用 [[#^sobolev-holder|(5.1)]] 得

$$
\|u-P_hu\|_\infty\le h^{1/2}\|u'\|_2.
$$

因此取连续代表的映射是有限秩算子 $P_h:H^1\to C[a,b]$ 的算子范数极限, 从而紧. 再用 $\|u\|_r\le(\int_a^b r)^{1/2}\|u\|_\infty$ 即得后一结论. $\square$

> [!note] 定义 5.2. 零迹空间

^zero-trace-spaces

在 $(a,b)$ 上记

$$
H_0^1=\{u\in H^1:u(a)=u(b)=0\},\qquad
H_0^2=\{u\in H^2:u,u'\in H_0^1\}.
$$

由[[#^sobolev-traces|定理 5.1]] 和[[#^sobolev-polynomial-density|推论 5.1]] 知所用的端点迹都连续, 故这两个空间分别在 $H^1,H^2$ 中闭. $H_0^2$ 要求四个迹都为零, 比 $H^2\cap H_0^1$ 多了两个导数条件.

> [!note] 命题 5.1. 零迹与光滑逼近

^zero-trace-closure

对 $k=1,2$, $C_c^\infty(a,b)$ 在 $H^k(a,b)$ 中的闭包恰为 $H_0^k(a,b)$.

**证明.**

闭包包含在零迹空间中. 反过来, 设 $u\in H_0^1$. 从左端积分可以恢复 $u$, 但要在右端也回到零, 就须保留 $\int_a^bu'=0$.

以内部区间的阶梯函数在 $L^2$ 中逼近 $u'$, 再用[[#^smooth-cutoff|光滑截断]]逼近各段指示函数, 得 $\psi_n\in C_c^\infty(a,b)$, $\psi_n\to u'$ 于 $L^2$. 固定 $\rho\in C_c^\infty(a,b)$ 使 $\int_a^b\rho=1$, 令

$$
g_n=\psi_n-\Bigl(\int_a^b\psi_n\Bigr)\rho,\qquad
u_n(x)=\int_a^xg_n(t)\,dt.
$$

这是[[特征函数正交性与广义Fourier级数#^kernel-dichotomy|修正单个线性条件]]的做法. 积分泛函在 $L^2$ 上连续, 所以 $\int_a^b\psi_n\to0$, 仍有 $g_n\to u'$ 于 $L^2$. 而 $\int_a^bg_n=0$ 使 $u_n$ 在两端附近都为零, 所以 $u_n\in C_c^\infty(a,b)$. 由

$$
\|u_n-u\|_2\le(b-a)\|g_n-u'\|_2,\qquad u_n'=g_n,
$$

得 $u_n\to u$ 于 $H^1$.

若 $u\in H_0^2$, 则 $u'\in H_0^1$. 用刚证的结论选取 $\psi_n\to u'$ 于 $H^1$. 同一个修正仍使 $g_n\to u'$ 于 $H^1$, 再积分就得到 $u_n\to u$ 于 $H^2$. $\square$

## 5.3 精确的正则算子与边界形式

沿用[[正则Sturm-Liouville问题#^regular-separated|正则分离问题]], 在有限区间 $[a,b]$ 上固定实系数

$$
p\in C^1[a,b],\quad p>0,\qquad q,r\in C[a,b],\quad r>0.
\tag{5.4}
$$

^regular-coefficients

**从边界角到 Robin 参数.**

^boundary-dictionary

记 $w=pu'$. 按[[正则Sturm-Liouville问题#^flux-angles|通量角的约定]], 两端都由 $u\cos\gamma-w\sin\gamma=0$ 取角 $\gamma\in[0,\pi)$. 因而 $(\cos\alpha,\sin\alpha)$ 与 $(K,L)$ 成比例, $(\cos\beta,\sin\beta)$ 则与 $(M,-N)$ 成比例. 两端分别换算:

$$
\begin{aligned}
Ku(a)-Lw(a)=0,\quad L\ne0&:\quad h_a=K/L=\cot\alpha,\\
Mu(b)+Nw(b)=0,\quad N\ne0&:\quad h_b=M/N=-\cot\beta.
\end{aligned}
$$

$L=0$ 即 $\alpha=0$, $N=0$ 即 $\beta=0$. 零角给出 Dirichlet 条件, 该端不设 $h$, 下文的型中也省去该端的边界项; $h=0$ 则对应角 $\pi/2$, 即 Neumann 条件. 综上,

$$
\begin{gathered}
u(a)=0\ \text{或}\\
p(a)u'(a)=h_au(a),\\
u(b)=0\ \text{或}\\
p(b)u'(b)=-h_bu(b).
\end{gathered}
\tag{5.5}
$$

^robin-convention

右端的负号来自外法向: 两端向外通量分别为 $-w(a),w(b)$, Robin 条件统一写成 $\text{向外通量}+hu=0$. 若另有 $p,r\in C^2[a,b]$, [[Liouville标准形#^liouville-angles|Liouville 变换后的角]] $\alpha',\beta'$ 描述的是 $(z,z_s)$. 由 $u=z/F$, $w=Fz_s-F_s z$ 得非零角处 $\cot\gamma'=F_s/F+\cot\gamma/F^2$, 其中 $F(s(x))=(p(x)r(x))^{1/4}$, 各项取对应端点的值.

> [!note] 定义 5.3. 算子域与型域

^sl-domains

记 $Lu=-(pu')'+qu$. 在 $H=L^2_r(a,b)$ 中, 按 [[#^robin-convention|(5.5)]] 选定两端条件后, 定义

$$
\begin{gathered}
Au=r^{-1}Lu,\\
D(A)=\{u\in H^2(a,b):\\
u\text{ 满足所选的两端条件}\}.
\end{gathered}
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

这是 Hermitian 型, 即它对第一变量线性且 $\mathfrak a(v,u)=\overline{\mathfrak a(u,v)}$. 记 $\mathfrak q[u]=\mathfrak a(u,u)$.

由[[#^sobolev-traces|迹定理]], $V$ 在 $H^1$ 中闭. 由于 $0<\min r\le r\le\max r$, $H$ 与普通 $L^2$ 的范数等价. 又 $C_c^\infty(a,b)\subset D(A)\subset V$, 所以 $D(A)$ 和 $V$ 都在 $H$ 中稠密. 在 $V$ 的 $H^1$ 范数下则不同: 只要有一个 Robin 端点, [[#^zero-trace-closure|测试函数的闭包]] $H_0^1$ 就是 $V$ 的真子空间, 因为可取仿射函数在该端为 $1$, 另一端为 $0$.

> [!note] 定理 5.3. 边界形式与能量恒等式

^boundary-energy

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

$D(A)\subset V\subset H$. 在 $H$ 中没有端点迹, 在 $V$ 中可取端点值, 到 $H^2$ 才能对每个函数检验导数条件. 下表各函数都在 $H$ 中.

| 函数 $u$               | $u\in V$ | $u\in D(A)$ |  $Au$  |
|:-----------------------|:--------:|:-----------:|:------:|
| $\mathbf1_{(1/2,1)}$   |    否    |     否      | 未定义 |
| $1$                    |    否    |     否      | 未定义 |
| $x$                    |    是    |     否      | 未定义 |
| $w(x)=1-(1-x)^{3/4}$   |    是    |     否      | 未定义 |
| $\phi(x)=x-\frac23x^2$ |    是    |     是      | $4/3$  |

阶跃函数没有连续代表, 不属于 $H^1$; 常数 $1$ 虽光滑, 却不满足左端零值. 对 $x$, 两端所需的迹都存在, 但右端残差为 $1+1=2$. 对 $w$, 有 $w(0)=0$ 且

$$
w'(x)=\frac34(1-x)^{-1/4},\qquad
\int_0^1|w'|^2\,dx=\frac98<\infty.
$$

故 $w\in V$. 但 $w'$ 在右端发散, 没有连续代表, 所以 $w'\notin H^1$, $w\notin H^2$. 最后, $\phi(0)=0$, $\phi'(1)=-1/3$, $\phi(1)=1/3$, 右端条件恰好成立, 故 $\phi\in D(A)$ 且 $A\phi=4/3$.

[[#^sl-form|能量型]]只需要一阶导数和函数的端点值:

$$
\begin{gathered}
\mathfrak a(u,v)=\int_0^1u'\overline{v'}\,dx+u(1)\overline{v(1)},\\
\mathfrak q[u]=\int_0^1|u'|^2\,dx+|u(1)|^2\quad(u,v\in V).
\end{gathered}
$$

例如 $\mathfrak q[x]=2$, 而对 $\phi$ 可同时从两边计算

$$
\mathfrak q[\phi]=\frac7{27}+\frac19=\frac{10}{27}
=(A\phi,\phi)=\frac43\int_0^1\left(x-\frac23x^2\right)\,dx.
$$

对直线 $x$ 虽有 $-x''=0$, 却不能写 $Ax=0$. 事实上 $\mathfrak a(x,v)=2\overline{v(1)}$ 对每个 $v\in V$ 成立. 只拿紧支撑函数作测试, 就看不到这项右端残差.

> [!example] 例 5.3. 弹性端点的能量

取 $p=r=1,q=0$, 区间 $[0,1]$, 两端 Robin. 则

$$
\mathfrak q[u]=\int_0^1|u'|^2\,dx+h_a|u(0)|^2+h_b|u(1)|^2.
$$

当 $h_a,h_b\ge0$ 时, 型非负, 端点项是弹性势能. 若 $h_a+h_b<0$, 取 $u=1$ 即有 $\mathfrak q[1]<0$. 波动方程的守恒能量须包含端点项; 自伴性本身并不保证正性.

## 5.4 下界, 图范数与闭算子

> [!note] 引理 5.2. 带边界能量的下界

^shifted-form

存在 $c_0>0,C_0\ge0$, 对所有 $u\in V$ 有

$$
\mathfrak q[u]\ge c_0\|u'\|_2^2-C_0\|u\|_r^2.
\tag{5.11}
$$

^form-lower

若 $\zeta<-C_0$, 则 $\mathfrak a_\zeta(u,v)=\mathfrak a(u,v)-\zeta(u,v)_r$ 是 $V$ 上的内积, 其范数与 $H^1$ 范数等价. 因而 $(V,\mathfrak a_\zeta)$ 是 Hilbert 空间.

**证明.**

令 $p_-=\min p$, $r_-=\min r$. 取 $h_-$ 为负 Robin 参数绝对值的最大值, 没有负参数时取 $h_-=0$. 由[[#^trace-epsilon|迹估计]], 对 $0<\delta\le b-a$ 有

$$
\mathfrak q[u]\ge(p_- -4h_-\delta)\|u'\|_2^2
-\bigl(\|q\|_\infty+4h_-/\delta\bigr)\|u\|_2^2.
$$

先取 $\delta$ 使 $4h_-\delta\le p_-/2$, 再用 $\|u\|_2^2\le r_-^{-1}\|u\|_r^2$, 即得 [[#^form-lower|(5.11)]], 其中可取 $c_0=p_-/2$, $C_0=(\|q\|_\infty+4h_-/\delta)/r_-$. 若 $\zeta<-C_0$, 则

$$
\mathfrak a_\zeta(u,u)\ge c_0\|u'\|_2^2+(-C_0-\zeta)\|u\|_r^2.
$$

两项系数均为正. 反向估计由系数有界和迹连续性给出. 所以平移后的型范数与 $H^1$ 范数等价, 而 $V$ 是 $H^1$ 的闭子空间, 故完备. $\square$

> [!note] 定义 5.4. 闭算子与图范数

^graph-norm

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

若 $u_n\to u$, $Au_n\to f$ 于 $H$, 将左侧估计用于 $u_n-u_m$, 可知 $(u_n)$ 在 $H^2$ 中是 Cauchy 列. 由[[#^sobolev-polynomial-density|推论 5.1]], 该列在 $H^2$ 中有极限, 且函数值和导数的端点迹都收敛. 这个极限只能是 $u$, 故 $u$ 满足两端条件, 即 $u\in D(A)$. 右侧估计又给出 $Au=f$. $\square$

## 5.5 由边界配对求伴随域

> [!note] 定义 5.5. 伴随算子

^adjoint-operator

设 $A:D(A)\subset H\to H$ 稠定. 对 $v\in H$, 要求 $u\mapsto(Au,v)_r$ 在 $D(A)$ 上关于 $H$ 范数有界, 它就能唯一连续延拓到 $H$. 按[[特征函数正交性与广义Fourier级数#^riesz-representation|Riesz 表示定理]], 这给出如下定义:

$$
D(A^*)=\{v\in H:\exists w\in H,\ (Au,v)_r=(u,w)_r\ \text{对一切 }u\in D(A)\}.
$$

对这样的 $v$, 定义 $A^*v=w$. 若 $D(A)\subseteq D(A^*)$ 且 $A^*u=Au$ 对所有 $u\in D(A)$ 成立, 就称 $A$ 对称, 记作 $A\subseteq A^*$. 若两个定义域也相等, 就称 $A$ 自伴.

对于稠定的对称算子 $S$, 若 $A$ 自伴且 $S\subseteq A$, 即 $D(S)\subseteq D(A)$ 且两者在 $D(S)$ 上的作用相同, 就称 $A$ 是 $S$ 的自伴扩张.

若算子从一个 Hilbert 空间映入另一个, 伴随的定义只需把两边的内积放回各自的空间. 对引理 [[特征函数正交性与广义Fourier级数#^constraint-combinations|4.1]] 的 $T:D\subset H\to\mathbb C^m$, 有

^adjoint-combinations

$$
\begin{gathered}
D(T^*)=\mathcal C_T,\qquad T^*a=g_a,\\
(\ker T)^\perp=T^*D(T^*).
\end{gathered}
$$

前两式就是该引理中 $(Tf,a)_{\mathbb C^m}=(f,g_a)_H$ 的含义, 第三式来自它的结论. 这里不要求 $T$ 有界或满射.

[[#^lagrange-boundary|Lagrange 恒等式]]只比较 $H^2$ 中的函数. 要用它反求伴随域, 须从伴随的定义先证 $v\in H^2$, 再看哪些边界数据能使配对恒为零. 这两步都在[[#^regular-coefficients|正则区间]]上进行.

> [!note] 定义 5.6. 最小算子, 最大算子与边界数据

^regular-min-max

在 $H=L^2_r(a,b)$ 中, 令 $S_0u=r^{-1}Lu$, $D(S_0)=C_c^\infty(a,b)$. 将 $S_0$ 的图在 $H\oplus H$ 中取闭包. 由于闭包仍包含在[[#^elliptic-closed|闭算子]] $A$ 的图中, 它仍是算子的图. 所得最小算子 $S_{\min}$ 包含在 $S_0$ 的每个闭扩张中. 最大算子 $S_{\max}u=r^{-1}Lu$ 的域为整个 $H^2(a,b)$, 不加边界条件.

对 $u\in H^2$ 和 $e=a,b$ 记 $\gamma_e u=(u(e),(pu')(e))$, 合记 $\gamma_{\partial} u=(\gamma_a u,\gamma_b u)$. 对 $\mathbb C^2$ 中的两对数据置

^endpoint-data

$$
[(z_1,w_1),(z_2,w_2)]=z_1\overline{w_2}-w_1\overline{z_2}.
$$

令 $\omega(X,Y)=[X_b,Y_b]-[X_a,Y_a]$, 其中 $X=(X_a,X_b)$, $Y=(Y_a,Y_b)$ 属于 $\mathbb C^2\oplus\mathbb C^2$. 对子空间 $E\subseteq\mathbb C^4$, 记

$$
E^\omega=\{Y:\omega(X,Y)=0\ (X\in E)\},\qquad
S_E=S_{\max}\big|_{\{u\in H^2:\gamma_{\partial} u\in E\}}.
$$

若 $u\in H$, $u,pu'$ 在开区间内局部绝对连续且 $r^{-1}Lu=f\in H$, 则 $(pu')'=qu-rf\in L^2$. 从任一内点积分, 得 $pu'$ 在闭区间上有绝对连续代表且属于 $H^1$. 乘以 $1/p\in C^1$ 得 $u'\in H^1$, 再积分便知 $u\in H^2$. 反之, $u\in H^2$ 时 $pu'\in H^1$, 上述条件都满足.

> [!note] 命题 5.2. 正则区间上的最小与最大算子互为伴随

^min-max-adjoints

在 [[#^regular-coefficients|(5.4)]] 下,

$$
D(S_{\min})=H_0^2=\ker\gamma_{\partial},\qquad
S_0^*=S_{\min}^*=S_{\max},\qquad S_{\max}^*=S_{\min}.
$$

每个满足 $S_{\min}\subseteq S\subseteq S_{\max}$ 的算子都可唯一写成 $S_E$, 且

$$
S_E^*=S_{E^\omega}.
$$

因此 $S_E$ 自伴当且仅当 $\dim E=2$ 且 $\omega(X,Y)=0$ 对所有 $X,Y\in E$ 成立.

**证明.**

### (i) 取测试函数的图闭包.

^regular-core

在任何一个固定的[[#^operator-domain|分离域]] $D(A)$ 上, [[#^graph-h2|图范数]]与 $H^2$ 范数等价. 又 $A$ 闭, 故 $D(S_{\min})$ 就是测试函数在 $D(A)$ 中按图范数, 也即按 $H^2$ 范数所得的闭包. 由[[#^zero-trace-closure|零迹逼近]], 所得的域正是 $H_0^2$. 因 $p(a),p(b)>0$, 这也就是 $\ker\gamma_{\partial}$.

对固定的 $v,f\in H$, 若 $(S_0u,v)_r=(u,f)_r$ 在测试函数上成立, 沿图收敛取极限, 等式就对 $S_{\min}$ 及其域中的所有 $u$ 成立. 反过来只需限制到测试函数, 故 $S_0^*=S_{\min}^*$.

### (ii) 由伴随恒等式恢复两阶导数.

^regular-adjoint-domain

若 $u\in H_0^2$, $v\in H^2$, 则 [[#^lagrange-boundary|(5.8)]] 的右端为零, 故 $S_{\max}\subseteq S_{\min}^*$. 反过来, 设 $S_{\min}^*v=f$. 令 $\mathcal D_p:H^2\to L^2$, $\mathcal D_p u=(pu')'$, 并记 $g=qv-rf\in L^2$. 消去权后, 伴随恒等式变为

$$
(\mathcal D_p u,v)_2=(u,g)_2\qquad(u\in H_0^2),
$$

其中 $(\cdot,\cdot)_2$ 是不带权的内积. 此时还不能对 $v$ 分部积分.

为求 $\mathcal D_p(H_0^2)$, 对任意 $h\in L^2$ 先解 $\mathcal D_p y=h$, 取左端的值和通量为零. 记 $s(x)=\int_a^x p(t)^{-1}\,dt$. 两次积分得

$$
(F_p h)(x)=\int_a^x\frac1{p(t)}\int_a^t h(y)\,dy\,dt
=\int_a^x\bigl(s(x)-s(y)\bigr)h(y)\,dy.
$$

这就定义了 $F_p:L^2\to H^2$, 因为 $p(x)(F_p h)'(x)=\int_a^x h(t)\,dt$ 属于 $H^1$. 右端通量为 $\int_a^b h$, 右端函数值为 $s(b)\int_a^b h-\int_a^b sh$. 因而 $F_p h\in H_0^2$ 当且仅当 $h\perp_2 1,s$. 又每个 $u\in H_0^2$ 均有 $u=F_p(\mathcal D_p u)$, 所以

$$
\mathcal D_p(H_0^2)=\operatorname{span}\{1,s\}^{\perp_2}.
$$

现在可对 $F_p g\in H^2$ 分部积分, 得 $(\mathcal D_p u,F_p g)_2=(u,g)_2$. 相减知 $v-F_p g$ 正交于 $\mathcal D_p(H_0^2)$. 有限维空间 $\operatorname{span}\{1,s\}$ 是闭的, 由[[特征函数正交性与广义Fourier级数#^orthogonal-projection|正交投影定理]]给出的二重正交补公式, 得

$$
v=F_p g+c_1+c_2s\in H^2,\qquad \mathcal D_p v=g.
$$

这里 $s'=1/p\in C^1$ 就足以保证 $s\in H^2$, 且 $\mathcal D_p 1=\mathcal D_p s=0$. 由 $\mathcal D_p v=qv-rf$ 得 $S_{\max}v=f$.

### (iii) 在四个迹上求伴随.

^regular-boundary-adjoint

映射 $\gamma_{\partial}:H^2\to\mathbb C^4$ 满射. 事实上, 次数至多三的多项式若在两端的值和导数全为零, 就有两个二重零点, 只能是零多项式. 由维数知这四个数据可任意指定, 导数换成通量也一样. 对上述中间算子 $S$, 令 $E=\gamma_{\partial} D(S)$. 凡 $\gamma_{\partial} u\in E$, 都有 $w\in D(S)$ 使 $\gamma_{\partial} u=\gamma_{\partial} w$, 从而 $u-w\in\ker\gamma_{\partial}\subseteq D(S)$. 故 $S=S_E$, 满射性又保证 $E$ 唯一.

将 $S_E$ 的伴随恒等式限制到 $D(S_{\min})$, 得 $S_E^*\subseteq S_{\min}^*=S_{\max}$. 对 $v\in H^2$, 由[[#^lagrange-boundary|边界形式]],

$$
(S_Eu,v)_r-(u,S_{\max}v)_r
=\omega(\gamma_{\partial} u,\gamma_{\partial} v)\qquad(u\in D(S_E)).
$$

右端对一切这样的 $u$ 为零恰好等价于 $\gamma_{\partial} v\in E^\omega$. 故 $S_E^*=S_{E^\omega}$. 让 $X$ 逐一取四个坐标向量, $\omega(X,Y)$ 就逐一给出 $Y$ 各坐标的共轭或其相反数. 故配对非退化, $\dim E^\omega=4-\dim E$. 取 $E=\mathbb C^4$ 得 $S_{\max}^*=S_{\min}$. 一般地, $E=E^\omega$ 等价于 $E\subseteq E^\omega$ 且 $\dim E=2$, 即所述判据. $\square$

在 $[-1,1]$ 上取 $p=1$, 此时 $s(x)=x+1$. 上面[[#^regular-adjoint-domain|两次积分的计算]]给出

$$
\{u'':u\in H_0^2(-1,1)\}=\operatorname{span}\{1,x\}^{\perp_2}.
$$

这正是[[特征函数正交性与广义Fourier级数#^projection-affine-example|减去仿射投影]]后所有余项组成的空间. [[边界相容多项式与稳定基#^affine-second-data|二重积分构造]]将用这两个消失的矩重建满足 Krein 条件的函数.

$\omega$ 对第一变量线性, 对第二变量共轭线性, 且 $\omega(Y,X)=-\overline{\omega(X,Y)}$. 这种非退化的斜 Hermitian 形式使 $\mathbb C^4$ 成为 Hermitian 辛空间. 例如取 $X_a=0$, $X_b=(1,i)$, 则 $\omega(X,X)=-2i$; 它并非复双线性的交替形式.

配对在 $E$ 上恒为零等价于 $E\subseteq E^\omega$, 即 $S_E$ 对称. 要使伴随域不多出边界数据, 还须 $E=E^\omega$. 这样的 $E$ 称为 Lagrangian 子空间, 自伴域正是它在迹映射下的原像. 事实上, 任一自伴扩张 $S$ 都满足 $S_{\min}\subseteq S=S^*\subseteq S_{\min}^*=S_{\max}$. 取 $E=\{0\}$ 虽消去全部边界项, 伴随域却是整个 $H^2$.

^lagrangian-subspace

> [!note] 推论 5.2. 分离的自伴边界条件

^separated-adjoint

若两端独立选取边界数据, 即 $E=E_a\oplus E_b$, 则 $S_E$ 自伴当且仅当每端各取 [[#^robin-convention|(5.5)]] 中的一个条件.

**证明.**

若自伴, 固定一端 $e$, 令另一端的数据为零, 可知配对在 $E_e$ 上恒为零. 因此 $E_e$ 不可能是整个 $\mathbb C^2$. 两端维数之和为 $2$, 故每端各是一条复直线. 设生成向量为 $(z,w)\ne0$. 条件 $z\bar w-w\bar z=0$ 在 $z=0$ 时给出 Dirichlet 直线; 在 $z\ne0$ 时等价于 $w/z$ 为实数. 后一情形的斜率在左端记为 $h_a$, 在右端记为 $-h_b$. 反过来, 这些直线上的配对都为零, 直和为二维, 故由[[#^min-max-adjoints|伴随域判据]]知算子自伴. $\square$

> [!example] 例 5.4. 周期与反周期是耦合条件

^periodic-domains

取 $\sigma=1$ 或 $-1$. 在 $H^2$ 中施加 $u(b)=\sigma u(a)$ 和 $p(b)u'(b)=\sigma p(a)u'(a)$, 分别得到周期和反周期问题. 型域为 $V_\sigma=\{u\in H^1:u(b)=\sigma u(a)\}$. 此时 $E=\{(X,\sigma X):X\in\mathbb C^2\}$ 是二维的, $\sigma\bar\sigma=1$ 使配对中的两端项相消, 所以这两个算子也自伴. 对 $u\in D(S_E),v\in V_\sigma$ 分部积分时, 两端项同样相消, 型中只剩积分项. 上述下界和图范数估计仍成立.

例如 $[0,\pi]$ 上的 $-u''$ 在周期条件下的特征值为 $0,4,4,16,16,\ldots$, 反周期条件下为 $1,1,9,9,\ldots$. 正频率 $k$ 分别满足 $e^{ik\pi}=1$ 或 $-1$, 每个频率都给出正弦和余弦两个方向. 因而[[特征函数正交性与广义Fourier级数#^sl-simple-separated|分离条件下的单重性]]不适用于这里.

[[边界条件与Krein模型#^krein-domain|Krein 条件]]也允许两个独立的边界数据, 但可自由指定的是两端的函数值. [[Green函数预解式与紧性#^sl-self-adjoint|下一章]]将用可解性判定自伴.

## 5.6 习题

##### 习题 5.1

[[#习题 5.1 的解答|查看解答]]

**[基础]** 令 $u(x)=|x|$, $-1\le x\le1$. 求 $u$ 的弱导数, 并从定义验证 $u\in H^1$ 而 $u\notin H^2$.

##### 习题 5.2

[[#习题 5.2 的解答|查看解答]]

**[主线]** 设 $0<\varepsilon<(b-a)/2$. 将[[#^trace-epsilon|迹估计]]的右端改为 $\varepsilon\|u'\|_2^2+C_\varepsilon\|u\|_2^2$. 求最佳常数 $C_\varepsilon$ 在 $\varepsilon\downarrow0$ 时的阶. 提示: 在 $[a,a+2\varepsilon]$ 上取线性函数, 再延拓为零.

##### 习题 5.3

[[#习题 5.3 的解答|查看解答]]

**[主线]** 将[[#^mixed-domain-example|混合模型]]的右端条件改为 $u'(1)+hu(1)=0$, $h\in\mathbb R$. 写出 $A_h=-d^2/dx^2$ 的域、型域和二次型. 何时 $x\in D(A_h)$? 求使 $\mathfrak q_h[u]\ge0$ 对所有 $u\in V$ 成立的 $h$. 提示: 用 $u(1)=\int_0^1u'$ 估计, 以 $u=x$ 检验.

##### 习题 5.4

[[#习题 5.4 的解答|查看解答]]

**[主线]** 若 $u\in V$ 且存在 $f\in L^2_r$ 使 $\mathfrak a(u,v)=(f,v)_r$ 对所有 $v\in V$ 成立, 证明 $u\in D(A)$ 且 $Au=f$.

##### 习题 5.5

[[#习题 5.5 的解答|查看解答]]

**[拓展]** 对[[#^periodic-domains|上一例]]中 $-u''$ 的周期和反周期问题, 证明没有负特征值, 并分别判断 $0$ 是否为特征值. 若是, 求其重数.

## 本章小结

在分离问题中, Dirichlet 条件直接限制型域, Robin 参数进入端点能量. 最小域要求四迹为零, 最大域是整个 $H^2$. 正则自伴域则是 Lagrangian 子空间在迹映射下的原像.

## 标准参考与延伸阅读

[[Zettl参考映射#^src-teschl-quantum|Teschl]] [3], §2.2–§2.3 (伴随、闭算子与二次型), §2.7 (绝对连续函数).

## 习题解答

#### 习题 5.1 的解答

[[#习题 5.1|返回题目]]

**[基础]** 对 $\phi\in C_c^\infty(-1,1)$ 在 $(-1,0)$ 和 $(0,1)$ 分段积分,

$$
\int_{-1}^1|x|\phi'(x)\,dx
=\int_{-1}^0\phi(x)\,dx-\int_0^1\phi(x)\,dx
=-\int_{-1}^1\operatorname{sgn}(x)\phi(x)\,dx.
$$

$|x|$ 与其弱导数 $\operatorname{sgn}x$ 都平方可积, 故 $|x|\in H^1$. 若 $|x|\in H^2$, 由[[#^weak-primitive|积分表示]], $\operatorname{sgn}x\in H^1$ 应有连续代表, 但这样的代表在 $(-1,0)$ 必恒为 $-1$, 在 $(0,1)$ 必恒为 $1$, 不可能在零点连续.

#### 习题 5.2 的解答

[[#习题 5.2|返回题目]]

**[主线]** 在[[#^trace-epsilon|迹估计]]中取 $\delta=\varepsilon/4$, 得 $C_\varepsilon=16/\varepsilon$ 可用. 反过来, 令 $u$ 在 $[a,a+2\varepsilon]$ 上从 $1$ 线性降至 $0$, 在其余部分恒为零. 此时

$$
|u(a)|^2+|u(b)|^2=1,\qquad
\|u'\|_2^2=\frac1{2\varepsilon},\qquad
\|u\|_2^2=\frac{2\varepsilon}3.
$$

代入得 $1\le1/2+2\varepsilon C_\varepsilon/3$, 即 $C_\varepsilon\ge3/(4\varepsilon)$. 故最佳常数与 $1/\varepsilon$ 同阶.

#### 习题 5.3 的解答

[[#习题 5.3|返回题目]]

**[主线]** 左端仍取 Dirichlet 条件. 右端按[[#^boundary-dictionary|通量约定]]取 $h_b=h$, 只在算子域中限制导数:

$$
\begin{aligned}
D(A_h)&=\{u\in H^2(0,1):u(0)=0,\ u'(1)+hu(1)=0\},\\
V&=\{u\in H^1(0,1):u(0)=0\}.
\end{aligned}
$$

故 $x\in D(A_h)$ 当且仅当 $1+h=0$. 对任意 $u\in V$, 由 $u(1)=\int_0^1 u'\,dx$ 可得

$$
\mathfrak q_h[u]=\int_0^1|u'|^2\,dx+h|u(1)|^2
=\int_0^1|u'-u(1)|^2\,dx+(1+h)|u(1)|^2.
$$

所以 $h\ge-1$ 时型非负. 若 $h<-1$, 取 $u=x\in V$ 就有 $\mathfrak q_h[x]=1+h<0$. 故充要条件是 $h\ge-1$.

#### 习题 5.4 的解答

[[#习题 5.4|返回题目]]

**[主线]** 对 $v\in D(A)$, 由 [[#^operator-form|(5.9)]] 和题设,

$$
(Av,u)_r=\mathfrak a(v,u)=\overline{\mathfrak a(u,v)}=(v,f)_r.
$$

故 $u\in D(A^*)$, $A^*u=f$. 由[[#^separated-adjoint|分离条件下的自伴性]], $u\in D(A)$ 且 $Au=f$.

也可直接用内部测试得 $(pu')'=qu-rf\in L^2$, 于是 $u'=p^{-1}(pu')\in H^1$. 分部积分后, 在每个 Robin 端点分别用取值为 $1$ 而另一端取值为 $0$ 的仿射函数作测试, 便得到相应的通量条件. 详见[[Green函数预解式与紧性#^weak-boundary-recovery|从弱方程恢复边界条件]]的计算, 该步只用弱方程, 可取 $\zeta=0$.

#### 习题 5.5 的解答

[[#习题 5.5|返回题目]]

**[拓展]** 设 $u\ne0$ 满足 $-u''=\lambda u$ 且 $u(\pi)=\sigma u(0)$, $u'(\pi)=\sigma u'(0)$, $\sigma=\pm1$. 因 $\sigma\bar\sigma=1$, [[#^periodic-domains|两端的边界项]]相消, 得 $\lambda\|u\|_2^2=\|u'\|_2^2\ge0$, 无负特征值. 若 $\lambda=0$, 则 $u'=0$ 几乎处处, 所以 $u$ 常数. 周期条件允许任意常数, 零特征空间一维; 反周期要求常数等于其相反数, 只有零函数, 故零不是特征值.

## 相关链接

**不同的边界条件.** [[正则Sturm-Liouville问题#1.3.1 方程与边界条件|分离条件]] · [[特征值渐近与Weyl公式#9.5 Dirichlet 与 Neumann 的比较|Dirichlet 与 Neumann 比较]] · [[边界条件与Krein模型#^krein-domain|耦合条件]]

**导数与端点.** [[从L2展开到能量空间#^eq-energy-integer-domain|迭代边界条件]] · [[S1 奇异端点的选解#^legendre-flux-traces|退化端点的通量]]

- [[完备性与Fourier收敛#7.5 范数收敛, 端点与一致收敛|算子域上的一致收敛]]
- [[特征值的变分刻画与单调性#^form-absolute|型域上的绝对一致收敛]]
- [[Green函数预解式与紧性#^selfadjoint-closed|由伴随定义证明闭性]]
- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[特征函数正交性与广义Fourier级数|上一章]]
- [[Green函数预解式与紧性|下一章]]
