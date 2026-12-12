---
title: 正交多项式与三类函数系
date: '2026-10-08'
tags:
- SL
- spectral-theory
- sl-lecture
stage_type: lecture
status: audited
lecture_chapter: 13
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\13_polynomials.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
prerequisites:
- '[[边界条件与Krein模型]]'
---

# 第 13 章 正交多项式与三类函数系
> [!info] 阅读位置
> 第 13 章　·　[[SL · 左定空间与完备性|左定空间与完备性]]


> [!abstract] 本章目标
从 Gram--Schmidt 和 Legendre 例子理解正交多项式, 区分本征函数,第一左定正交多项式与边界相容的稀疏多项式.

> [!question] 基本问题
一列多项式为什么可以正交而不是本征函数? 缺少两个次数为什么不立即决定解析完备性?

## 先看 Legendre 的低次例子

> [!example] 例. 正交性依赖内积

在 $L^2(-1,1)$ 中对 $1,x,x^2,x^3$ 逐次正交化, 并采用端点值为 $1$ 的规范化, 得到

$$
P_0=1,\quad P_1=x,\quad
        P_2=\tfrac12(3x^2-1),\quad P_3=\tfrac12(5x^3-3x).
$$

 例如 $x^2$ 在常数方向的投影是 $1/3$, 因为 $\int_{-1}^1x^2=2/3$ 而 $\int_{-1}^1 1=2$. 这里 $P_2$ 与常数正交, 但 $x^2$ 不与常数正交.

> [!note] 定义. 正交多项式序列

设多项式空间 $\mathbb C[x]$ 上给定正定内积. 若 $Q_n$ 次数恰为 $n$, 且 $(Q_n,Q_m)=0$ 对 $n\ne m$ 成立, 则称 $\{Q_n\}_{n\ge0}$ 为该内积下的正交多项式序列. 规定最高次项系数为 $1$ 称为首一规范化. 它与规定 $\|Q_n\|=1$ 的正交规范化不同.

> [!note] 定理. 正交化的存在,唯一性与闭包

任意正定多项式内积都决定唯一的首一正交多项式序列. 每个 $N$ 有 $\operatorname{span}\{Q_0,\ldots,Q_N\}=\operatorname{span}\{1,x,\ldots,x^N\}$. 若多项式在该内积的 Hilbert 空间中稠密, 则此正交序列完备.

**证明.**

取 $Q_0=1$, 递归定义

$$
Q_n=x^n-\sum_{j<n}\frac{(x^n,Q_j)}{(Q_j,Q_j)}Q_j.
$$

 分母因正定性非零. 减去的项次数小于 $n$, 所以 $Q_n$ 首一且非零; 与每个早先 $Q_j$ 的内积由构造为零. 若另一首一 $\widetilde Q_n$ 满足同样正交条件, $Q_n-\widetilde Q_n$ 次数小于 $n$ 且与所有低次多项式正交, 特别与自身正交, 所以等于零. 三角形首项关系给出有限维张成等式, 取并与闭包得到最后一句. $\square$

## Legendre 的特殊之处

> [!note] 命题. 正交化在 Legendre 情形产生微分方程

对 $L^2(-1,1)$ 内积下的第 $n$ 个正交多项式 $P_n$,

$$
-\bigl((1-x^2)P_n'\bigr)'=n(n+1)P_n.
$$

^poly-legendre

 它们在 $L^2(-1,1)$ 中完备.

**证明.**

令 $\mathcal Lp=-((1-x^2)p')'$. 它保持次数不超过 $n$ 的多项式空间, 且 $\mathcal L(x^n)=n(n+1)x^n-n(n-1)x^{n-2}$. 边界系数 $1-x^2$ 在两端为零, 因而对任意多项式 $p,q$, $(\mathcal Lp,q)=(p,\mathcal Lq)$. 于是 $R=\mathcal LP_n-n(n+1)P_n$ 的次数小于 $n$; 对任意次数小于 $n$ 的 $q$, 有 $(R,q)=(P_n,\mathcal Lq)-n(n+1)(P_n,q)=0$. 取 $q=R$ 得 $R=0$.

由第 7 章的余弦完备性及线性换元, $\varphi_0=1/\sqrt2$ 与 $\varphi_n(x)=\cos(n\pi(x+1)/2)$, $n\ge1$, 在 $L^2(-1,1)$ 中构成完备正交规范系. 对每个固定的 $n$, 余弦函数的 Taylor 部分和是在 $[-1,1]$ 上一致收敛于 $\varphi_n$ 的多项式. 又 $\|g\|_{L^2(-1,1)}\le\sqrt2\|g\|_\infty$, 故每个 $\varphi_n$ 都属于多项式在 $L^2$ 中的闭包. 该闭包包含一个完备系, 因而等于整个 $L^2(-1,1)$. 前一定理遂证明 Legendre 正交序列完备. $\square$

> [!note] 注. 这里出现了奇异端点

式 (13.1) 的 $p(x)=1-x^2$ 在端点为零, 不满足前面正则 SL 理论中闭区间上 $p>0$ 的假设. 本节证明的是多项式恒等式和 $L^2$ 完备性. 要把微分表达式实现为自伴算子, 仍须给出定义域; 不能凭这个计算把奇异端点的一般理论视为已经证明.

## 第一左定空间中的 Krein--Sobolev 多项式

回到第 12 章的 $A_c$, $c>0$. 其第一左定内积是 $q_c$, 定义在全部 $H^1(-1,1)$ 上.

> [!note] 命题. 普通多项式在第一左定空间中稠密

$\mathbb C[x]$ 在 $\mathcal H_c^1=H^1(-1,1)$ 中稠密. 因而在 $q_c$ 下正交化 $1,x,x^2,\ldots$ 得到一个完备正交多项式序列.

**证明.**

给定 $f\in H^1$, 由 $L^2$ 多项式稠密性选多项式 $r_m\to f'$ 于 $L^2$. 令 $R_m(x)=f(-1)+\int_{-1}^xr_m(t)\,dt$, 则 $R_m$ 是多项式, $\|(R_m-f)'\|_{L^2}\to0$. Cauchy--Schwarz 还给出 $\sup_x|R_m(x)-f(x)|\le\sqrt2\|r_m-f'\|_{L^2}$. 故 $R_m\to f$ 于普通 $H^1$ 范数, 再用第 12 章的范数等价. $\square$

> [!example] 例. 正交多项式不必满足算子边界条件

$q_c(f,1)=c\int f$, 而 $q_c(f,x)=c\int xf$, 因为 $\int f'=\Delta f$ 恰好消去与 $x$ 的边界项. 因此上述正交化的前四个多项式, 按端点值规范化后, 仍可取

$$
K_0=1,\quad K_1=x,\quad
        K_2=\tfrac12(3x^2-1),\quad K_3=\tfrac12(5x^3-3x).
$$

 但 $K_2'(1)=3$, $K_2'(-1)=-3$, 而 $\Delta K_2=0$. 故 $K_2\notin D(A_c)$, 虽然 $K_2\in\mathcal H_c^1$. $K_2$ 可以是第一左定正交族的一员, 却不能是 $A_c$ 的本征函数.

Jones--Littlejohn--Quintero Roba 的 2025 年论文第 4 节用 $K_n$ 表示这个第一左定正交族, 采用 $K_n(1)=1$ 的规范化; 其定理 3 给出完备性, 定理 5 给出显式公式. 首一版本与该文的 $K_n$ 只相差非零常数, 由正交化唯一性可知. 本章不使用该文的零点定理或高次显式系数作为后续证明前提.

## 第二左定域中的原稀疏族

> [!note] 定义. 边界相容稀疏多项式

令 $I=\{0,1,4,5,6,\ldots\}$, 定义

$$
\begin{aligned}
        &p_0(x)=1,\qquad p_1(x)=x,\\
        &p_{2n}(x)=x^{2n}-\frac{n}{n-1}x^{2n-2},\qquad n\ge2,\\
        &p_{2n+1}(x)=x^{2n+1}-\frac{n}{n-1}x^{2n-1},\qquad n\ge2.
        \end{aligned}
$$

^poly-sparse-family

 这里 "稀疏" 指次数集合缺少 $2,3$, 且每个高次成员仅有两个非零单项式. 后面三章始终研究这一指定族, 不把它改名为 $K_n$.

> [!note] 定理. 稀疏族的代数含义

^poly-degree-basis

每个 $p_j$ 都属于 $D(A_c)=\mathcal H_c^2$. $D(A_c)$ 中不存在次数恰为 $2$ 或 $3$ 的多项式. $\{p_j:j\in I\}$ 是 $D(A_c)\cap\mathbb C[x]$ 的代数基: 该子空间的每个多项式都唯一表示为它们的有限线性组合.

**证明.**

仿射情形已知. 偶次成员两端函数值相同, 且 $p_{2n}'(1)=2n-\frac n{n-1}(2n-2)=0$, 在 $-1$ 也为零. 奇次成员则满足

$$
p_{2n+1}'(1)=p_{2n+1}'(-1)
        =-\frac1{n-1}=p_{2n+1}(1)=\Delta p_{2n+1}/2.
$$

 所以它们满足 Krein 边界条件.

若 $q=ax^3+bx^2+dx+e$ 满足条件, 则 $q'(1)-\Delta q/2=2a+2b=0$, $q'(-1)-\Delta q/2=2a-2b=0$. 于是 $a=b=0$, 剩下仿射函数, 也同时排除了二次情形. 对任意次数 $m\ge4$ 的边界相容多项式, 减去其首项系数乘以 $p_m$, 余式仍满足边界条件且次数降低. 归纳降到仿射情形即得张成. 不同 $p_j$ 的最高次数不同, 逐次比较最高次项便得线性无关. $\square$

> [!example] 例. 合格不等于正交

$p_4=x^4-2x^2$, 而

$$
q_c(p_4,1)=c\int_{-1}^1p_4=-\frac{14c}{15}\ne0.
$$

 所以原稀疏族不是第一左定正交族. 它在第二左定空间中也不正交: $(p_4,1)_{2,c}=(A_cp_4,A_c1)_{L^2}=-14c^2/15$.

2025 年论文第 6 节, 第 9--10 页, 在讨论第二左定空间时提出 (13.2) 这一族, 并把它的解析稠密性作为问题. 原文的第二左定空间写成 $H^2[-1,1]$, 本讲义写成 $\mathcal H_c^2$, 以免与不带边界条件的普通 $H^2(-1,1)$ 混淆. 第 14--16 章给出书末所列未刊研究证明的教学重编, 不把该文的问题状态直接当作当前结论.

## 三种问题须分别回答

本征函数满足 $A_cf=\lambda f$, 包括第 12 章的仿射与三角函数. $K_n$ 是在第一左定内积中正交化得到的全次数多项式, 其身份由内积和正交性决定. $p_j$ 则是满足第二左定边界条件的代数基, 起初不带正交性. 若要在 $\mathcal H_c^2$ 中对 $p_j$ 正交化, 还须证明其有限张成稠密, 才能称得到的正交系为完备系. 缺失次数只说明它不张满全部 $\mathbb C[x]$; 它是否在指定函数空间中稠密, 是另一个包含范数信息的问题.

## 13.6 Bessel 与 Legendre 方程在奇异端点怎样选解

^bessel-legendre-endpoints

在径向 Bessel 方程的原点和 Legendre 方程的两端, 可以遇到这样的情形: 在同一端点附近, 两个线性无关的解都平方可积, 但只有一个方向具有有限能量. 要看出被排除的解对边界条件有什么影响, 先看一个在[[#^poly-legendre|Legendre 多项式方程]]中没有出现的解.

> [!example] 例 13.4. 常数解旁边的对数解

^legendre-log-pair

取 $\lambda=0$, 则 $-((1-x^2)y')'=0$ 的通解是 $a+bH(x)$, 其中

$$
H(x)=\int_0^x\frac{dt}{1-t^2}
=\frac12\log\frac{1+x}{1-x}.
$$

在任一端点附近, 以 $d$ 表示到该端点的距离, $|H|$ 至多按 $1+|\log d|$ 的常数倍增长. 换元 $s=e^{-t}$ 可知 $\int_0^1|\log s|^2\,ds=\int_0^\infty t^2e^{-t}\,dt<\infty$, 故 $H\in L^2(-1,1)$. 然而

$$
(1-x^2)H'(x)=1,\qquad
\int_{-1}^1(1-x^2)|H'|^2\,dx=\int_{-1}^1\frac{dx}{1-x^2}=\infty.
$$

所以对这族解, 有限能量等价于 $b=0$, 也等价于通量 $(1-x^2)y'$ 在端点趋于零.

对实系数微分表达式 $Ly=-(py')'+qy$, 称 $py'$ 为通量, 记

$$
[u,v]_p(x)=u(x)\overline{p(x)v'(x)}-p(x)u'(x)\overline{v(x)}.
$$

在内部闭区间 $[\alpha,\beta]$ 上, 设 $u,v,pu',pv'$ 绝对连续, $q$ 可积, 则 [[自伴边界条件与Hilbert空间框架#^lagrange-boundary|分部积分所得的边界形式]]为

$$
\int_\alpha^\beta\bigl((Lu)\bar v-u\overline{Lv}\bigr)\,dx
=[u,v]_p(\beta)-[u,v]_p(\alpha).
$$

上例中 $[1,H]_p=1$ 在每一点都成立. 虽然两端相减为零, 单独看任一端的贡献却不是零. 要在奇异端点使用这个公式, 应从内部取极限, 不能先把 $p$ 换成它的端点值.

### 13.6.1 径向 Bessel 方程的两个局部解

以 $x$ 表示半径, 考虑

$$
-(xy')'+\frac{\nu^2}{x}y=\lambda xy,\qquad 0<x<1,\quad \nu\ge0.
\tag{13.3}
$$

^eq-radial-bessel-model

这里 $p=r=x$, $q=\nu^2/x$, 因而 $1/p$ 在原点不可积. 固定实参数 $\lambda$, 只考察 $0<x<\varepsilon$ 上的解. 平方可积与能量有限分别指下面两个积分有限:

$$
\int_0^\varepsilon x|y|^2\,dx,\qquad
\int_0^\varepsilon\left(x|y'|^2+\frac{\nu^2}{x}|y|^2\right)dx.
$$

第二个积分保留了势能项. 两个积分中的权重不同, 因而对原点附近的增长有不同的容许范围.

> [!note] 定理 13.3. Bessel 方程的平方可积门槛和有限能量解

^bessel-energy-branches

对每个固定的实数 $\lambda$, 方程 [[#^eq-radial-bessel-model|(13.3)]] 在原点附近有一对实解 $u,v$, 满足 $[u,v]_p=1$ 且

$$
u(x)\sim x^\nu,\qquad
v(x)\sim
\begin{cases}
-\dfrac{1}{2\nu}x^{-\nu},&\nu>0,\\[2mm]
\log x,&\nu=0.
\end{cases}
$$

这里 $\sim$ 指 $x\downarrow0$ 时两边的比趋于 $1$. 当 $0\le\nu<1$ 时所有解都在 $L^2((0,\varepsilon),x\,dx)$ 中; 当 $\nu\ge1$ 时只有 $u$ 的倍数在其中. 对所有 $\nu\ge0$, 有限能量解恰为 $u$ 的倍数.

**证明：**

先造出较小的一支. 将方程乘以 $-x$ 后得到 $x^2y''+xy'+(\lambda x^2-\nu^2)y=0$. 其中 $x^2y''+xy'-\nu^2y$ 作用在 $x^\gamma$ 上给出 $(\gamma^2-\nu^2)x^\gamma$. 从 $\gamma=\nu$ 出发, 余下的 $\lambda x^2$ 每次使指数增加 $2$, 所以取

$$
u(x)=x^\nu\sum_{j=0}^\infty a_jx^{2j},\qquad
a_0=1,\qquad a_j=-\frac{\lambda a_{j-1}}{4j(j+\nu)}\quad(j\ge1).
$$

由 $|a_j|\le(|\lambda|/4)^j/(j!)^2$, 幂级数收敛半径为无穷大, 可以在 $x>0$ 逐项求导代入, 递推式恰好消去每一项. 特别地,

$$
u=x^\nu(1+O(x^2)),\qquad xu'=x^\nu(\nu+O(x^2)).
\tag{13.4}
$$

^eq-bessel-small-branch

再把第二支写成 $v=uI$. 要让 $x(uv'-u'v)=1$, 只需 $xu^2I'=1$. 缩小 $\varepsilon$ 使 $u$ 在 $(0,\varepsilon]$ 上无零点, 取

$$
I(x)=\int_\varepsilon^x\frac{dt}{t u(t)^2}.
$$

把 $uI$ 代入方程, 扣掉 $I$ 乘以 $u$ 的方程, 剩下 $-(xu^2I')'/u=0$. 因此 $v$ 确是解, 且两解在任一内点的初值向量线性无关. 由该内点的初值唯一性, 它们张成全部局部解.

若 $\nu>0$, 被积函数与 $t^{-1-2\nu}$ 之比趋于 $1$. 两个从 $x$ 到 $\varepsilon$ 的积分都趋于无穷大, 对其比用一次洛必达法则, 得 $I(x)\sim-x^{-2\nu}/(2\nu)$. 若 $\nu=0$, 被积函数是 $1/t+O(t)$, 因而 $I(x)=\log x+O(1)$. 乘回 $u$ 得到 $v$ 的主项. 估计导数时直接用 $xv'=xu'I+1/u$, 得

$$
xv'\sim\tfrac12 x^{-\nu}\quad(\nu>0),\qquad
xv'\longrightarrow1\quad(\nu=0).
$$

现在逐项检验积分. $x|u|^2$ 可积; 若 $\nu>0$, $u$ 的能量密度为 $O(x^{2\nu-1})$, 若 $\nu=0$, 则由 $u'=O(x)$ 得能量密度为 $O(x^3)$. 当 $\nu>0$ 时, $x|v|^2\sim x^{1-2\nu}/(4\nu^2)$, 正好在 $\nu<1$ 时可积, $\nu=1$ 时为对数发散. 当 $\nu=0$ 时, $x(\log x)^2$ 可积. 可是 $x|v'|^2=|xv'|^2/x$ 在两种情形下都不可积. 由于 $u/v\to0$ 且 $u'/v'\to0$, 任何含非零 $v$ 分量的解都有同样的可积性判定. $\square$

对同一 $\lambda$ 的两解 $y=au+bv$, $z=cu+dv$, 由边界形式对第一变量线性, 对第二变量共轭线性, 得

$$
[y,z]_p=a\bar d-b\bar c,\qquad [u,y]_p=\bar b.
$$

尤其在 $0\le\nu<1$ 时, 仅要求平方可积仍允许非零的边界形式. 要求 $[u,y]_p$ 在原点趋于零就选出了有限能量方向. 即使两个解的参数 $\lambda$ 不同, 只要都取有限能量支, 由[[#^eq-bessel-small-branch|这一支及其通量的估计]], $\nu>0$ 时边界形式为 $O(x^{2\nu})$, $\nu=0$ 时为 $O(x^2)$, 同样趋于零.

### 13.6.2 同一个逆平方项对应哪一种能量

在任意内部闭区间上应用[[Liouville标准形#^liouville-explicit|第 2 章的 Liouville 换元]], 径向方程取 $z(x)=\sqrt{x}\,y(x)$ 后变为

$$
-z''+\frac{\nu^2-1/4}{x^2}z=\lambda z,\qquad
\int_0^1|z|^2\,dx=\int_0^1x|y|^2\,dx.
$$

积分等式直接来自换元, 但导数的能量不能照此去掉权重.

> [!example] 例 13.5. 半阶方程的两列频率

^bessel-half-order

令 $\nu=1/2$, $k=\sqrt{\lambda}>0$, 右端取 $y(1)=0$. 此时 $z=A\sin kx+B\cos kx$, 两个方向都平方可积. 回到 $y=z/\sqrt x$, 正弦支的主项为 $k\sqrt x$, 余弦支的主项为 $1/\sqrt x$. 由[[#^bessel-energy-branches|有限能量判据]], 必须取 $B=0$. 代入右端条件并略去非零常数因子, 得

$$
y(x)=\frac{\sin(n\pi x)}{\sqrt{x}},\qquad k=n\pi,\quad n=1,2,\ldots.
$$

若改用 $z'(0)=0$ 选解, 则 $A=0$, 右端给出 $k=(n-\tfrac12)\pi$, $n\ge1$. 这列解虽有 $\int_0^1|z'|^2\,dx<\infty$, 原径向能量却发散. 差别可以直接在 $0<a<1$ 上看出:

$$
\int_a^1\left(x|y'|^2+\frac{|y|^2}{4x}\right)dx
=\int_a^1|z'|^2\,dx-\left[\frac{|z|^2}{2x}\right]_a^1.
$$

确实, 展开 $|z'-z/(2x)|^2$ 再加上 $|z|^2/(4x^2)$, 交叉项和两个含 $|z|^2$ 的项合成 $-(|z|^2/(2x))'$. 当 $z(0)\ne0$ 时, 下端贡献 $|z(a)|^2/(2a)$ 趋于无穷大.

再看第 2 章的变密度弦 $-y''=\lambda x^2y$. 取 $s=x^2/2$, $z=\sqrt{x}\,y$, 写成 $-z''+Vz=\lambda z$ 时有 $V=-3/(16s^2)$, 正好对应径向方程的 $\nu=1/4$. 只取 $\lambda=0$ 就能看清两种原问题的差别. 弦的两个解 $1,x$ 都有有限的 $\int_0^1|y'|^2\,dx$, 换元后分别为 $(2s)^{1/4},(2s)^{3/4}$. 在以 $s$ 为半径的 Bessel 问题中, 把这两支除以 $\sqrt s$ 才是径向位移, 分别正比于 $s^{-1/4},s^{1/4}$, 只有后一支具有有限径向能量. 所以对原弦选出后一支须另给条件, 例如 $y(0)=0$.

### 13.6.3 Legendre 方程两端的通量和对数系数

回到 $p(x)=1-x^2$ 和 $\mathcal Ly=-(py')'$. 这次把方程右边放宽为任意 $L^2$ 函数, 以便同时处理本征方程和算子定义域.

> [!note] 定义 13.3. Legendre 微分表达式的最大域

^legendre-maximal

记 $\mathcal D_{\max}$ 为所有满足下列条件的 $y\in L^2(-1,1)$ 组成的集合: $y$ 和 $w_y=py'$ 在 $(-1,1)$ 的每个紧子区间上都有绝对连续代表, 且 $\mathcal Ly=-w_y'\in L^2(-1,1)$. 这里不预先规定 $y$ 在端点有极限.

> [!note] 命题 13.3. 端点通量就是对数解的系数

^legendre-flux-traces

对 $y\in\mathcal D_{\max}$ 及 $\xi\in\{-1,1\}$, 令 $d=|x-\xi|$. 存在唯一的数 $a_\xi(y),b_\xi(y)$, 使 $x\to\xi$ 时

$$
\begin{aligned}
w_y(x)&=b_\xi(y)+O(\sqrt d),\\
y(x)&=a_\xi(y)+b_\xi(y)H(x)+O(\sqrt d),
\end{aligned}
\tag{13.5}
$$

^eq-legendre-trace-expansion

其中 $H$ 是[[#^legendre-log-pair|零参数的对数解]]. 在这一端附近, $y$ 有界, $\int p|y'|^2\,dx$ 有限, $b_\xi(y)=0$ 三者等价. 对 $y,z\in\mathcal D_{\max}$, 有

$$
\lim_{x\to\xi}[y,z]_p(x)
=a_\xi(y)\overline{b_\xi(z)}-b_\xi(y)\overline{a_\xi(z)}.
$$

**证明：**

设 $g=\mathcal Ly$. 因 $g\in L^2(-1,1)\subset L^1(-1,1)$, 由 $w_y(x)=w_y(0)-\int_0^xg(t)\,dt$ 可知两端极限存在, 记为 $b_\xi(y)$. Cauchy--Schwarz 给出

$$
|w_y(x)-b_\xi(y)|\le \sqrt d\,\|g\|_{L^2}.
$$

若直接除以 $p=d(2-d)$, 常数项将出现不可积的 $1/d$. 先减去恰有这一通量的解 $b_\xi(y)H$, 对 $0<d<1$ 得

$$
|(y-b_\xi(y)H)'(x)|
=\frac{|w_y(x)-b_\xi(y)|}{p(x)}
\le\frac{\|g\|_{L^2}}{\sqrt d}.
$$

右端到端点的积分为 $2\sqrt d\,\|g\|_{L^2}$, 故差函数有有限极限 $a_\xi(y)$, 余项也满足所述估计. 先取通量极限再取差函数极限, 说明两个系数都唯一.

若 $b_\xi(y)=0$, 则 $y$ 有有限极限, 且 $p|y'|^2=|w_y|^2/p\le\|g\|_{L^2}^2$. 若 $b_\xi(y)\ne0$, 则 $H$ 的发散使 $y$ 无界, 而 $|w_y|$ 在端点附近有正下界, 能量积分也因 $1/p$ 不可积而发散. 最后把 [[#^eq-legendre-trace-expansion|(13.5)]] 代入 $y\overline{w_z}-w_y\bar z$. 含 $H$ 的两个主项因 $H$ 实值而抵消, 余项至多为 $O(\sqrt d(1+|\log d|))$, 趋于零, 即得边界公式. $\square$

> [!example] 例 13.6. 参数为二时排除哪一个解

^legendre-degree-one-pair

$\lambda=2$ 时, 除了 $P_1=x$, 还有 $v=xH-1$. 的确, $pv'=pH+x$, 故 $(pv')'=-2xH+2=-2v$. 两解在 $x=0$ 处的值分别为 $0,-1$, 且 $P_1'(0)=1$, 所以它们线性无关. 二者都平方可积, 但 $pv'$ 在左右两端的极限分别为 $-1,1$. 于是 $Ax+Bv$ 在任一端有有限能量都要求 $B=0$. 保留下来的 $P_1$ 在两端的普通导数都等于 $1$. 零通量在这里并不要求普通导数为零.

### 13.6.4 零通量选出的 Legendre 算子

现在可以用本章已经证明的多项式完备性, 确定零通量条件下的整个算子域. 关键是反过来问: 给定 $g\in L^2(-1,1)$, 何时能解 $-(py')'=g$ 并让两端通量同时为零?

> [!note] 定理 13.4. Legendre 零通量实现与谱系数域

^legendre-zero-flux

在 $L^2(-1,1)$ 中定义

$$
D(T)=\{y\in\mathcal D_{\max}:b_{-1}(y)=b_1(y)=0\},\qquad Ty=\mathcal Ly.
$$

则 $T$ 是非负自伴算子. 记 $E_n=P_n/\|P_n\|_{L^2}$, $\mu_n=n(n+1)$, $y_n=(y,E_n)_{L^2}$, 其中 $n\ge0$ 是次数. 则

$$
D(T)=\left\{y\in L^2(-1,1):\sum_{n=0}^\infty\mu_n^2|y_n|^2<\infty\right\},
\qquad Ty=\sum_{n=0}^\infty\mu_n y_nE_n.
\tag{13.6}
$$

^eq-legendre-diagonal-domain

**证明：**

先在内部闭区间上分部积分, 再让两端分别趋于 $-1,1$. 对 $y,z\in D(T)$, 积分中的 $(Ty)\bar z$ 与 $y\overline{Tz}$ 都可积, 由[[#^legendre-flux-traces|端点公式]]知两端的边界形式各自趋于零, 故 $T$ 对称. 所有多项式都在 $D(T)$ 中, 而本章证明了 $E_n$ 构成完备正交规范系, 所以 $D(T)$ 稠密. 由[[#^poly-legendre|多项式恒等式]], $TE_n=\mu_n E_n$. 用 $E_n$ 测试即得

$$
(Ty,E_n)_{L^2}=(y,TE_n)_{L^2}=\mu_n y_n.
$$

这给出了作用公式, Parseval 等式给出加权平方和有限.

为了证明反向包含, 先解上面的非齐次方程. 若 $Ty=g$, 积分得 $\int_{-1}^1g=0$. 反过来, 对任意零均值的 $g\in L^2(-1,1)$, 令

$$
w(x)=-\int_{-1}^xg(t)\,dt=\int_x^1g(t)\,dt,\qquad
v(x)=C+\int_0^x\frac{w(t)}{1-t^2}\,dt.
$$

分别使用 $w$ 的两种写法, 得 $|w(x)|\le\sqrt{1-|x|}\,\|g\|_{L^2}$. 因此 $|w|/p\le\|g\|_{L^2}/\sqrt{1-|x|}$ 可积, $v$ 有界且属于 $L^2$. 又 $pv'=w$ 在两端极限为零, $-w'=g$, 故 $v\in D(T)$ 且 $Tv=g$. 常数 $C$ 可任意调节 $v$ 的平均值.

现在设 $y$ 满足 [[#^eq-legendre-diagonal-domain|(13.6)]] 右边的求和条件. 取 $g=\sum_{n\ge1}\mu_n y_n E_n$, 这是 $L^2$ 中的收敛级数, 且 $g$ 与常数 $E_0$ 正交. 用刚才的积分构造 $v$, 选 $C$ 使 $v_0=y_0$. 对每个 $n\ge1$, 已证的正向公式给出 $\mu_n v_n=(g,E_n)_{L^2}=\mu_n y_n$. 因 $\mu_n>0$, 得 $v_n=y_n$. 完备性推出 $v=y$, 反向包含得证.

由作用公式, $(Ty,y)_{L^2}=\sum_n\mu_n|y_n|^2\ge0$. 若 $z\in D(T^*)$, $T^*z=h$, 则在[[自伴边界条件与Hilbert空间框架#^adjoint-operator|伴随恒等式]]中取 $E_n$ 得 $(TE_n,z)_{L^2}=(E_n,h)_{L^2}$. 取共轭即得 $h_n=\mu_n z_n$. 由于 $h\in L^2$, 已证的域等式给出 $z\in D(T)$ 且 $Tz=h$. 结合对称性得到 $T=T^*$. $\square$

于是两端都取有限能量的非零平方可积 Legendre 解只能是某个 $P_n$ 的倍数: 这样的解满足 $\mathcal Ly=\lambda y\in L^2$, 由[[#^legendre-flux-traces|通量判据]]属于 $D(T)$, 再由 $(\mu_n-\lambda)y_n=0$ 和完备性即得结论. 若 $z\notin\{\mu_n:n\ge0\}$, 因 $\mu_n\to\infty$, 数列 $1/(\mu_n-z)$ 和 $\mu_n/(\mu_n-z)$ 均有界. 将输入的第 $n$ 个系数除以 $\mu_n-z$, 就得到取值于 $D(T)$ 的有界预解算子. 因此没有别的谱点. 按全谱从 $1$ 开始的编号, $\lambda_{n+1}=n(n+1)$, 包括常数方向的零特征值. 这一步用到了整个区间上的完备系. 对径向 Bessel 方程, 前面的局部计算决定了原点取哪一支, 右端条件仍须另行施加.

## 习题

本节习题解答见本页末的习题解答.

##### 习题 13.1

**[基础]** 在 $L^2(-1,1)$ 中计算次数为 $2,3$ 的首一正交多项式, 并验证它们满足对应的 Legendre 方程.

##### 习题 13.2

**[主线]** 在第一左定内积中直接验证 $K_2$ 与 $1,x$ 正交, 并判断它是否属于 $\mathcal H_c^2$.

##### 习题 13.3

**[主线]** 求所有次数不超过 $5$ 且满足 Krein 边界条件的多项式空间的维数与一组基.

##### 习题 13.4

**[主线]** 证明若非零多项式 $p$ 满足 $-p''+cp=\lambda p$, 则 $\lambda=c$ 且 $p$ 仿射. 解释这对 $K_n$ 的意义.

##### 习题 13.5

[[#习题 13.5 的解答|查看解答]]

**[拓展]** 设 $T$ 为本章的 Legendre 零通量实现. 比较 $Ty=1$ 和 $Ty=x$ 的可解性. 对可解的一式写出零均值解.

## 本章小结

正交性由内积决定, 本征性由算子及其域决定, 稠密性由目标空间及其范数决定. Legendre 多项式同时具有正交性与本征性; 对一般 Sobolev 正交多项式, 这两种性质须分别检验. 对奇异端点, 平方可积有时还选不出唯一的局部方向; 还要检验能量或通量. Krein 的本征函数,$K_n$ 和稀疏 $p_j$ 是后续阅读中必须分开的三类对象.

## 标准参考与延伸阅读

Jones--Littlejohn--Quintero Roba, *Krein--Sobolev Orthogonal Polynomials II*, Axioms 14 (2025), 115: 第 4 节定义与定理 3, 第 5 节定理 5, 第 6 节第 9--10 页的第二左定域与稀疏族. Legendre 的奇异算子域可进一步读 Fischbacher 等, arXiv:2408.01514v1, 第 1 节式 (1.11)--(1.14); 本章由零通量条件直接证明谱系数域的刻画.

## 习题解答

#### 习题 13.1 的解答

**[基础]** 从常数与 $x$ 投影得到 $Q_2=x^2-1/3$, $Q_3=x^3-3x/5$. 计算 $-((1-x^2)Q_2')'=6x^2-2=6Q_2$, $-((1-x^2)Q_3')'=12x^3-36x/5=12Q_3$.

#### 习题 13.2 的解答

**[主线]** $q_c(K_2,1)=c\int K_2=0$. $K_2$ 为偶函数而 $x$ 为奇函数, 导数积分,函数积分与边界项均为零, 故 $q_c(K_2,x)=0$. 但其两端导数为 $-3,3$, 不等于 $\Delta K_2/2=0$, 所以不属于第二左定域.

#### 习题 13.3 的解答

**[主线]** 由边界域的代数基定理, 基可以取 $1,x,x^4-2x^2,x^5-2x^3$, 维数为 $4$. 逐次消去最高次项会把任意合格多项式归约到该基, 而不同最高次数保证线性无关.

#### 习题 13.4 的解答

**[主线]** 比较最高次项得 $\lambda=c$; 方程于是成为 $p''=0$, 所以 $p$ 仿射. 因此次数 $n\ge2$ 的 $K_n$ 不可能满足这个本征方程, 无论是否另行检查边界条件.

#### 习题 13.5 的解答

[[#习题 13.5|返回题目]]

**[拓展]** 常数在核中, 由自伴性 $(Ty,1)_2=0$, 故 $Ty=1$ 无解. 因 $Tx=2x$, $y=x/2$ 是 $Ty=x$ 的零均值解. 由[[#^legendre-zero-flux|谱系数域]]知核只有常数方向, 所以这个解唯一.

## 相关链接

使用本章结论：[[特征值渐近与Weyl公式|第 9 章]] · [[边界相容多项式与稳定基|第 18 章]] · [[高阶左定空间中的构造与删项|第 20 章]]

- [[现代左定理论的阅读入口#^rate-modes|由次数判定修正多项式属于哪个初段]]
- [[SL · 左定空间与完备性|返回第 10–16 章]]　·　[[SL谱理论讲义总览#理论范围与阅读边界|返回选读路线]]
- [[边界条件与Krein模型|上一章]]
- [[第二第三左定空间中的完备性|下一章]]
