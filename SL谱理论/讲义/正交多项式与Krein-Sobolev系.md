---
title: "正交多项式与三类函数系"
date: '2026-12-19'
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
> [[SL · 左定空间与完备性|左定空间与完备性]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 以 Legendre 多项式为例, 说明正交化保留哪些性质. 在 Krein 模型中区分本征系, 第一左定正交多项式和满足算子边界条件的稀疏族.
>
> **基本问题.** 正交多项式一定是本征函数吗? 缺少两个次数, 还能在给定的范数下稠密吗?

## 13.1 先看 Legendre 的低次例子

> [!example] 例 13.1. 从首一规范化到右端点归一化

在 $L^2(-1,1)$ 中对 $1,x,x^2,x^3$ 作 Gram–Schmidt 正交化, 再把每个多项式在右端点的值调为 $1$, 得到

$$
P_0=1,\quad P_1=x,\quad
P_2=\tfrac12(3x^2-1),\quad P_3=\tfrac12(5x^3-3x).
$$

例如 $x^2$ 与 $x$ 正交, 在常数方向上的投影是 $\tfrac12\int_{-1}^1 x^2\,dx=1/3$. 减去投影得到首项系数为 $1$ 的 $x^2-1/3$. 它在 $1$ 处取值 $2/3$, 再乘以 $3/2$ 才得到 $P_2$.

> [!note] 定义 13.1. 正交多项式序列

设多项式空间 $\mathbb C[x]$ 上给定正定内积. 若 $Q_n$ 次数恰为 $n$, 且 $(Q_n,Q_m)=0$ 对 $n\ne m$ 成立, 则称 $\{Q_n\}_{n\ge0}$ 为该内积下的正交多项式序列. 规定最高次项系数为 $1$ 称为首一规范化; 将各项除以各自的范数则得到正交规范系.

> [!note] 定理 13.1. 正交化的存在, 唯一性与闭包

任意正定多项式内积都决定唯一的首一正交多项式序列. 对每个 $N\ge0$, 有

$$
\operatorname{span}\{Q_0,\ldots,Q_N\}=\operatorname{span}\{1,x,\ldots,x^N\}.
$$

若此内积来自某个以多项式为稠密子空间的 Hilbert 空间, 则该正交序列在其中完备.

**证明.**

取 $Q_0=1$, 递归定义

$$
Q_n=x^n-\sum_{j<n}\frac{(x^n,Q_j)}{(Q_j,Q_j)}Q_j.
$$

减去的各项次数都小于 $n$, 所以 $Q_n$ 首一且非零, 下一步的分母也就不为零. 由构造, $Q_n$ 与每个先前的 $Q_j$ 正交. 又因首项依次为 $1,x,\ldots,x^N$, 逐次消去最高次项便得所述张成等式.

若 $\widetilde Q_n$ 也是首一正交多项式, 则 $Q_n-\widetilde Q_n$ 的次数小于 $n$, 且与每个低次多项式正交. 它与自身正交, 故为零. 对张成等式两边取并再取闭包, 即得完备性. $\square$

## 13.2 Legendre 的特殊之处

> [!note] 命题 13.1. 正交化在 Legendre 情形产生微分方程

在 $L^2(-1,1)$ 中, 取右端点归一化 $P_n(1)=1$ 的 $n$ 次正交多项式 $P_n$. 对 $n\ge0$, 有

$$
-\bigl((1-x^2)P_n'\bigr)'=n(n+1)P_n.
\tag{13.1}
$$

^poly-legendre

它们在 $L^2(-1,1)$ 中完备.

**证明.**

先说明这个归一化总能做到. 若 $n\ge1$ 且首一正交多项式 $Q_n$ 在 $1$ 处为零, 写 $Q_n=(x-1)r$, 则 $(Q_n,r)=\int_{-1}^1(x-1)|r(x)|^2\,dx<0$. 但 $\deg r=n-1$, 正交性要求 $(Q_n,r)=0$, 矛盾. 故可取 $P_n=Q_n/Q_n(1)$, 而 $P_0=1$.

令 $\mathcal Lp=-((1-x^2)p')'$. 直接计算得 $\mathcal L1=0$, $\mathcal Lx=2x$, 且对 $n\ge2$, $\mathcal L(x^n)=n(n+1)x^n-n(n-1)x^{n-2}$. 所以 $\mathcal L$ 不提高次数, $R=\mathcal LP_n-n(n+1)P_n$ 的最高次项相消. 又因 $1-x^2$ 在两端为零, 分部积分给出 $(\mathcal Lp,q)=(p,\mathcal Lq)$. 对次数小于 $n$ 的 $q$, 有 $(R,q)=(P_n,\mathcal Lq)-n(n+1)(P_n,q)=0$. 若 $R\ne0$, 即可取 $q=R$ 得到矛盾.

由[[完备性与Fourier收敛#^sine-cosine-bases|第 7 章的余弦完备性]], $\varphi_0=1/\sqrt2$ 与 $\varphi_n(x)=\cos(n\pi(x+1)/2)$ ($n\ge1$) 构成 $L^2(-1,1)$ 的正交规范基. 固定 $n$, $\varphi_n$ 的 Taylor 多项式在 $[-1,1]$ 上一致收敛到 $\varphi_n$. 由 $\|g\|_{L^2}\le\sqrt2\|g\|_\infty$, 多项式在 $L^2$ 中的闭包包含每个 $\varphi_n$, 因而是整个 $L^2$. 由前一定理, 首一正交序列完备. 逐项作非零缩放不改变线性包, 故 $\{P_n\}$ 也完备. $\square$

> [!note] 注 13.1. 这里出现了奇异端点

式 [[#^poly-legendre|(13.1)]] 中 $p(x)=1-x^2$ 在两端为零, 不满足正则问题的 $p>0$ 假设. 对多项式, $pP_n'$ 在两端自然为零; 对一般的解却未必如此. [[#^bessel-legendre-endpoints|本章最后一个专题]]将从端点通量确定相应的自伴算子域.

## 13.3 第一左定空间中的 Krein–Sobolev 多项式

现在回到第 12 章的 $A_c$, $c>0$. 由[[边界条件与Krein模型#^krein-first-scale|型域定理]], 第一左定内积 $q_c$ 定义在整个 $H^1(-1,1)$ 上.

> [!note] 命题 13.2. 普通多项式在第一左定空间中稠密

^polynomials-first-scale

$\mathbb C[x]$ 在 $\mathcal H_c^1=H^1(-1,1)$ 中稠密. 因而在 $q_c$ 下正交化 $1,x,x^2,\ldots$ 得到一个完备正交多项式序列.

**证明.**

要同时逼近 $f\in H^1$ 和它的导数, 先由上节的稠密性选多项式 $r_m\to f'$ 于 $L^2$. 令 $R_m(x)=f(-1)+\int_{-1}^xr_m(t)\,dt$. 则 $R_m$ 是多项式, $(R_m-f)'=r_m-f'$. 因为 $R_m-f$ 在左端为零, Cauchy–Schwarz 不等式给出 $\sup_x|R_m(x)-f(x)|\le\sqrt2\|r_m-f'\|_{L^2}$. 故 $R_m\to f$ 于 $H^1$, 由范数等价也在 $\mathcal H_c^1$ 中收敛到 $f$. 正交化保留每个有限初段的线性包, 因此所得序列完备. $\square$

**等价范数下, 原点取值还由同一个函数表示吗?** [[特征函数正交性与广义Fourier级数#^energy-point-kernel|第 4 章的能量空间]] $V_E$ 与 $\mathcal H_c^1$ 都以 $H^1(-1,1)$ 为底空间. 前者用左端值和导数计量长度. 由端点迹估计和

$$
\|u\|_{L^2}\le\sqrt2\,|u(-1)|+2\|u'\|_{L^2}
$$

可知 $\|\cdot\|_E$ 与 $H^1$ 范数等价, 因而也与 $\|\cdot\|_{1,c}$ 等价. 所以不带常数项的多项式在两个空间中有相同的闭包 $\{u:u(0)=0\}$.

在 $V_E$ 中, 点值的表示向量是 $k(x)=2+\min\{x,0\}$. 在 $\mathcal H_c^1$ 中用 $u(x)=x$ 试一试. 由于 $\Delta k=1$, 导数项与边界项抵消, 得

$$
q_c(x,k)=c\int_{-1}^1xk(x)\,dx=\frac c3,\qquad u(0)=0.
$$

这说明 $k$ 已不垂直于同一个闭子空间. [[约束与删项后的完备性#^krein-evaluation|第 16 章]]将用 Green 函数求出新的表示向量和最佳逼近误差.

> [!example] 例 13.2. 正交多项式不必满足算子边界条件

由[[边界条件与Krein模型#^krein-form|能量型公式]], $q_c(f,1)=c\int_{-1}^1 f$, $q_c(f,x)=c\int_{-1}^1 xf$. 第二式中 $\int_{-1}^1 f'=\Delta f$ 恰与边界项抵消. 因此 $P_2,P_3$ 在 $q_c$ 下仍与 $1,x$ 正交; 又因一偶一奇, 它们彼此也正交. 按 $K_j(1)=1$ 归一化, 前四项仍为

$$
K_0=1,\quad K_1=x,\quad
K_2=\tfrac12(3x^2-1),\quad K_3=\tfrac12(5x^3-3x).
$$

但 $K_2'(1)=3$, $K_2'(-1)=-3$, 而 $\Delta K_2=0$. 所以 $K_2\in\mathcal H_c^1$ 却不属于 $D(A_c)$, 更不是 $A_c$ 的本征函数.

Jones–Littlejohn–Quintero Roba 的 2025 年论文第 4 节用 $K_n$ 表示这一族, 取 $K_n(1)=1$. 第 4 节定理 3 给出完备性, 第 5 节定理 5 给出显式公式. 由首一正交化的唯一性, 同一内积下的首一版本与 $K_n$ 逐项只差一个非零常数. 这里的稠密性证明只用到导数的多项式逼近和范数等价.

## 13.4 第二左定域中的原稀疏族

> [!note] 定义 13.2. 边界相容稀疏多项式

沿用 $c>0$, 记次数集合 $\mathcal D=\{0,1,4,5,6,\ldots\}$. 定义

$$
\begin{aligned}
&p_0(x)=1,\qquad p_1(x)=x,\\
&p_{2n}(x)=x^{2n}-\frac{n}{n-1}x^{2n-2},\qquad n\ge2,\\
&p_{2n+1}(x)=x^{2n+1}-\frac{n}{n-1}x^{2n-1},\qquad n\ge2.
\end{aligned}
\tag{13.2}
$$

^poly-sparse-family

这里的稀疏性有两层含义: 次数集合缺少 $2,3$, 而且每个次数不低于 $4$ 的成员只含两个单项式. 与 $K_n$ 不同, $p_j$ 按边界条件构造, 没有经过正交化.

> [!note] 定理 13.2. 稀疏族的代数含义

^poly-degree-basis

每个 $p_j$ 都属于 $D(A_c)=\mathcal H_c^2$, 其中不存在次数恰为 $2$ 或 $3$ 的多项式. 族 $\{p_j:j\in\mathcal D\}$ 是 $\mathcal P_K:=D(A_c)\cap\mathbb C[x]$ 的代数基: $\mathcal P_K$ 中的每个多项式都唯一表示为它们的有限线性组合.

**证明.**

$1,x$ 满足[[边界条件与Krein模型#^krein-domain|Krein 边界条件]]. 对 $n\ge2$, 偶次成员两端函数值相同, $p_{2n}'(1)=2n-\frac n{n-1}(2n-2)=0$, 在 $-1$ 处导数也为零. 奇次成员则满足

$$
p_{2n+1}'(1)=p_{2n+1}'(-1)
=-\frac1{n-1}=p_{2n+1}(1)=\Delta p_{2n+1}/2.
$$

故所有 $p_j$ 都满足边界条件.

若 $q=ax^3+bx^2+dx+e$ 满足条件, 则 $q'(1)-\Delta q/2=2a+2b=0$, $q'(-1)-\Delta q/2=2a-2b=0$. 于是 $a=b=0$, $q$ 只能是仿射函数.

对 $\mathcal P_K$ 中次数 $m\ge4$ 的多项式, 减去其首项系数乘以 $p_m$. 差仍满足边界条件, 若非零则次数降低. 重复这一步, 直到余式次数不超过 $3$ 或为零, 即可用 $1,x$ 表示余式. 这就证明了张成性. 不同 $p_j$ 的最高次数不同, 逐次比较最高次项便得线性无关. $\square$

> [!example] 例 13.3. 满足边界条件不保证正交

取 $p_4=x^4-2x^2$. 由 $A_c1=c$ 和 $p_4'(1)=p_4'(-1)=0$, 有

$$
\begin{aligned}
q_c(p_4,1)&=c\int_{-1}^1p_4(x)\,dx=-\frac{14c}{15},\\
(p_4,1)_{2,c}&=(A_cp_4,A_c1)_{L^2}=c^2\int_{-1}^1p_4(x)\,dx=-\frac{14c^2}{15}.
\end{aligned}
$$

因此 $p_4$ 与 $p_0$ 在这两种内积下都不正交.

$p_4$ 满足 Krein 条件, 但 $p_4''=12x^2-4$ 是二次多项式, 不满足条件. 因此 $A_cp_4=cp_4-p_4''$ 不属于 $D(A_c)$, 即 $p_4\notin\mathcal H_c^4$. 从第二层到第四层, 究竟在哪一阶失去这个多项式? [[分数阶门槛与高阶相容多项式#^ch15-threshold|第 15 章]]将由谱系数判定.

Jones 等人的论文第 6 节 (第 9–10 页) 提出式 [[#^poly-sparse-family|(13.2)]] 中的族, 并问它在第二左定空间中是否稠密. 该文式 (25) 中的 $H_2[-1,1]$ 即本讲义的 $\mathcal H_c^2$, 不同于普通的 $H^2(-1,1)$. 第 14–16 章关于稠密性, 分数阶门槛和删项的论证, 来自书末所列未刊研究文稿的教学重编.

## 13.5 三种问题须分别回答

[[边界条件与Krein模型#^krein-spectrum-table|Krein 本征系]]给出算子幂的谱坐标, 由它检验一个函数属于哪一层. 在第一层, [[#^polynomials-first-scale|对全部单项式作正交化]]得到完备正交系 $\{K_n\}$. 在第二层, $x^2,x^3$ 都不满足边界条件. 这里要考察的是 $p_j$ 张成的 $\mathcal P_K$ 在 $\|\cdot\|_{2,c}$ 下的闭包.

在 $\mathcal H_c^2$ 中按次数对 $p_j$ 逐项正交化, 每一步都能进行, 因为各项的次数互异. 对任意 $M\ge1$, 正交化前后的前 $M$ 项张成同一个空间, 所以新族完备当且仅当 $\mathcal P_K$ 稠密. 一旦证明了[[第二第三左定空间中的完备性#14.4 第二左定空间的完整证明|第 14 章的稠密性定理]], 新族归一化后就是第二左定空间的正交规范基.

原族的坐标性质却不同. 由[[约束与删项后的完备性#^cofinite-two-traces|第 16 章的删项判据]], 在第二层删去 $p_4$ 后其余各项仍张成稠密子空间. [[现代左定理论的阅读入口#^delete-p-four|第 17 章]]由此证明原族既不是 Schauder 基, 也不是 Riesz 基. [[边界相容多项式与稳定基#^integrated-basis|第 18 章]]则取次数不低于 $2$ 的正交规范 Legendre 多项式作二阶导数, 积分两次, 再补上 $1,x$. 这样仍保留各步的逼近空间, 新坐标的稳定性则由范数的双边估计保证.

## 13.6 Bessel 与 Legendre 方程在奇异端点怎样选解

^bessel-legendre-endpoints

Legendre 多项式为何对应一个特定的自伴实现? 在奇异端点附近, 两个线性无关的解可能都平方可积, 而只有一个方向具有有限能量. 先看[[#^poly-legendre|Legendre 方程]]的一个非多项式解, 再与径向 Bessel 方程比较.

> [!example] 例 13.4. 常数解旁边的对数解

^legendre-log-pair

取 $\lambda=0$, 则 $-((1-x^2)y')'=0$ 的通解是 $a+bH(x)$, 其中

$$
H(x)=\int_0^x\frac{dt}{1-t^2}
=\frac12\log\frac{1+x}{1-x}.
$$

记 $d$ 为到所考察端点的距离, 则 $H=O(1+|\log d|)$. 令 $s=e^{-t}$, 得 $\int_0^1|\log s|^2\,ds=\int_0^\infty t^2e^{-t}\,dt<\infty$, 所以 $H\in L^2(-1,1)$. 然而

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

上例中 $[1,H]_p=1$ 恒成立. 两端的贡献相减为零, 但在任何一端, 边界形式都不为零. 因此要从区间内部取极限: 即使 $p$ 趋于零, 乘积 $py'$ 也可能趋于非零常数.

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

**证明.**

先构造有限能量的候选解. 将方程乘以 $-x$ 得 $x^2y''+xy'+(\lambda x^2-\nu^2)y=0$. 把 $y=x^\gamma$ 代入 $x^2y''+xy'-\nu^2y$, 得 $(\gamma^2-\nu^2)x^\gamma$. 取 $\gamma=\nu$ 消去最低次项. 因为 $\lambda x^2y$ 使指数增加 $2$, 取

$$
u(x)=x^\nu\sum_{j=0}^\infty a_jx^{2j},\qquad
a_0=1,\qquad a_j=-\frac{\lambda a_{j-1}}{4j(j+\nu)}\quad(j\ge1).
$$

这里分母来自 $(\nu+2j)^2-\nu^2=4j(j+\nu)$, 所以递推式恰好消去 $x^{\nu+2j}$ 的系数. 又 $|a_j|\le(|\lambda|/4)^j/(j!)^2$, 幂级数的收敛半径为无穷大, 在 $x>0$ 可以逐项求导. 特别地,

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

若 $\nu>0$, 被积函数与 $t^{-1-2\nu}$ 之比趋于 $1$. 二者从 $x$ 到 $\varepsilon$ 的积分都趋于正无穷. 对两积分之比用洛必达法则, 得 $-I(x)\sim x^{-2\nu}/(2\nu)$. 若 $\nu=0$, 被积函数为 $1/t+O(t)$, 故 $I(x)=\log x+O(1)$. 乘回 $u$ 得到 $v$ 的主项. 对导数则用恒等式 $xv'=xu'I+1/u$. 当 $\nu>0$ 时, 右端两项分别与 $-x^{-\nu}/2$ 和 $x^{-\nu}$ 等价; 当 $\nu=0$ 时, 第一项为 $O(x^2|\log x|)$. 于是

$$
xv'\sim\tfrac12 x^{-\nu}\quad(\nu>0),\qquad
xv'\longrightarrow1\quad(\nu=0).
$$

现在检验两个积分. $x|u|^2$ 可积. 若 $\nu>0$, $u$ 的能量密度为 $O(x^{2\nu-1})$; 若 $\nu=0$, 由 $u'=O(x)$ 得能量密度为 $O(x^3)$. 两者都可积.

若 $\nu>0$, 则 $x|v|^2\sim x^{1-2\nu}/(4\nu^2)$, 恰在 $\nu<1$ 时可积, 在 $\nu=1$ 时对数发散. 若 $\nu=0$, 则 $x(\log x)^2$ 可积. 但 $x|v'|^2=|xv'|^2/x$ 在两种情形下都不可积. 由于 $u/v\to0$ 且 $u'/v'\to0$, 在 $au+bv$ 中只要 $b\ne0$, 就无法抵消 $v$ 及其导数的主项. $\square$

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

再看第 2 章的变密度弦 $-y''=\lambda x^2y$. 取 $s=x^2/2$, $z(s)=\sqrt{x}\,y(x)$, 则

$$
-z_{ss}+Vz=\lambda z,\qquad V=-Q=-\frac{3}{16s^2}.
$$

这个逆平方项与 $\nu=1/4$ 时的径向方程相同, 但原问题的能量不同. 取 $\lambda=0$, 弦的两个解 $1,x$ 都有有限的 $\int_0^1|y'|^2\,dx$, 换元后分别为 $(2s)^{1/4},(2s)^{3/4}$. 若以 $s$ 为半径, 还要将这两支除以 $\sqrt s$ 才得到径向位移, 分别正比于 $s^{-1/4},s^{1/4}$. 只有后一支具有有限径向能量. 对原弦, 要选出后一支还须另加条件, 例如 $y(0)=0$.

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

其中 $H$ 是[[#^legendre-log-pair|零参数的对数解]]. 在这一端附近, 下列三件事等价: $y$ 有界, $\int p|y'|^2\,dx$ 有限, $b_\xi(y)=0$. 对 $y,z\in\mathcal D_{\max}$, 有

$$
\lim_{x\to\xi}[y,z]_p(x)
=a_\xi(y)\overline{b_\xi(z)}-b_\xi(y)\overline{a_\xi(z)}.
$$

**证明.**

设 $g=\mathcal Ly$. 因 $g\in L^2(-1,1)\subset L^1(-1,1)$, 由 $w_y(x)=w_y(0)-\int_0^xg(t)\,dt$ 可知两端极限存在, 记为 $b_\xi(y)$. Cauchy–Schwarz 给出

$$
|w_y(x)-b_\xi(y)|\le \sqrt d\,\|g\|_{L^2}.
$$

若 $b_\xi(y)\ne0$, 直接用 $y'=w_y/p$ 会遇到不可积的 $1/d$ 项, 因为 $p=d(2-d)$. 先减去具有相同端点通量的 $b_\xi(y)H$, 利用 $pH'=1$, 对 $0<d<1$ 得

$$
|(y-b_\xi(y)H)'(x)|
=\frac{|w_y(x)-b_\xi(y)|}{p(x)}
\le\frac{\|g\|_{L^2}}{\sqrt d}.
$$

将右端从 $x$ 积到端点, 积分的绝对值为 $2\sqrt d\,\|g\|_{L^2}$. 所以差函数有有限极限 $a_\xi(y)$, 与极限之差为 $O(\sqrt d)$. 先取通量极限, 再取差函数极限, 两个系数就都唯一确定了.

若 $b_\xi(y)=0$, 则 $y$ 有有限极限, 且 $p|y'|^2=|w_y|^2/p\le\|g\|_{L^2}^2$. 若 $b_\xi(y)\ne0$, 则 $H$ 的发散使 $y$ 无界, 而 $|w_y|$ 在端点附近有正下界, 能量积分也因 $1/p$ 不可积而发散.

最后把 [[#^eq-legendre-trace-expansion|(13.5)]] 代入 $y\overline{w_z}-w_y\bar z$. 因 $H$ 实值, 含 $H$ 的两个主项互相抵消; 余项至多为 $O(\sqrt d(1+|\log d|))$, 趋于零, 即得边界公式. $\square$

> [!example] 例 13.6. 参数为二时排除哪一个解

^legendre-degree-one-pair

$\lambda=2$ 时, 除了 $P_1=x$, 还有 $v=xH-1$. 的确, $pv'=pH+x$, 故 $(pv')'=-2xH+2=-2v$. 两解在 $x=0$ 处的值分别为 $0,-1$, 且 $P_1'(0)=1$, 所以它们线性无关. 二者都平方可积, 但 $pv'$ 在左右两端的极限分别为 $-1,1$. 于是 $Ax+Bv$ 在任一端有有限能量都要求 $B=0$. 保留下来的 $P_1$ 在两端的普通导数都等于 $1$. 零通量在这里并不要求普通导数为零.

### 13.6.4 零通量选出的 Legendre 算子

给定 $g\in L^2(-1,1)$, 何时能解 $-(py')'=g$ 并让两端通量同时为零? 这个问题将帮助我们从谱系数条件恢复算子域.

> [!note] 定理 13.4. Legendre 零通量实现与谱系数域

^legendre-zero-flux

在 $L^2(-1,1)$ 中定义

$$
D(T)=\{y\in\mathcal D_{\max}:b_{-1}(y)=b_1(y)=0\},\qquad Ty=\mathcal Ly.
$$

则 $T$ 是非负自伴算子. 本小节按多项式次数 $n\ge0$ 编号, 记 $E_n=P_n/\|P_n\|_{L^2}$, $\mu_n=n(n+1)$, $y_n=(y,E_n)_{L^2}$. 则

$$
\begin{aligned}
D(T)&=\left\{y\in L^2(-1,1):\sum_{n=0}^\infty\mu_n^2|y_n|^2<\infty\right\},\\
Ty&=\sum_{n=0}^\infty\mu_n y_nE_n.
\end{aligned}
\tag{13.6}
$$

^eq-legendre-diagonal-domain

**证明.**

先在内部闭区间上分部积分, 再让两端分别趋于 $-1,1$. 对 $y,z\in D(T)$, 积分中的 $(Ty)\bar z$ 与 $y\overline{Tz}$ 都可积, 由[[#^legendre-flux-traces|端点公式]]知两端的边界形式各自趋于零, 故 $T$ 对称. 所有多项式都在 $D(T)$ 中, 而本章证明了 $E_n$ 构成完备正交规范系, 所以 $D(T)$ 稠密. 由[[#^poly-legendre|多项式恒等式]], $TE_n=\mu_n E_n$. 用 $E_n$ 测试即得

$$
(Ty,E_n)_{L^2}=(y,TE_n)_{L^2}=\mu_n y_n.
$$

这给出了作用公式, Parseval 等式给出加权平方和有限.

为了证明反向包含, 先解非齐次方程. 若 $Ty=g$, 则由两端零通量, $\int_{-1}^1g=w_y(-1)-w_y(1)=0$, 其中端点值取单侧极限. 反过来, 给定零均值的 $g\in L^2(-1,1)$, 令

$$
w(x)=-\int_{-1}^xg(t)\,dt=\int_x^1g(t)\,dt,\qquad
v(x)=C+\int_0^x\frac{w(t)}{1-t^2}\,dt.
$$

靠近左端用第一个积分, 靠近右端用第二个积分, 得 $|w(x)|\le\sqrt{1-|x|}\,\|g\|_{L^2}$. 因 $p(x)=(1-|x|)(1+|x|)$, 有 $|w|/p\le\|g\|_{L^2}/\sqrt{1-|x|}$, 右端可积. 所以 $v$ 有界且属于 $L^2$. 又 $pv'=w$ 在两端的极限为零, $-w'=g$, 故 $v\in D(T)$ 且 $Tv=g$. 常数 $C$ 可用来调节 $v$ 的平均值.

现在设 $y$ 满足 [[#^eq-legendre-diagonal-domain|(13.6)]] 右边的求和条件. 取 $g=\sum_{n\ge1}\mu_n y_n E_n$, 这是 $L^2$ 中的收敛级数, 且 $g$ 与常数 $E_0$ 正交. 用刚才的积分构造 $v$, 选 $C$ 使 $v_0=y_0$. 对每个 $n\ge1$, 已证的正向公式给出 $\mu_n v_n=(g,E_n)_{L^2}=\mu_n y_n$. 因 $\mu_n>0$, 得 $v_n=y_n$. 完备性推出 $v=y$, 反向包含得证.

由作用公式, $(Ty,y)_{L^2}=\sum_n\mu_n|y_n|^2\ge0$. 若 $z\in D(T^*)$, $T^*z=h$, 则在[[自伴边界条件与Hilbert空间框架#^adjoint-operator|伴随恒等式]]中取 $E_n$ 得 $(TE_n,z)_{L^2}=(E_n,h)_{L^2}$. 取共轭即得 $h_n=\mu_n z_n$. 由于 $h\in L^2$, 已证的域等式给出 $z\in D(T)$ 且 $Tz=h$. 结合对称性得到 $T=T^*$. $\square$

设 $y$ 是两端都有有限能量的非零平方可积 Legendre 解. 由 $\mathcal Ly=\lambda y\in L^2$ 和[[#^legendre-flux-traces|通量判据]], $y\in D(T)$. 于是 $(\mu_n-\lambda)y_n=0$ 对每个 $n$ 成立. 因 $y\ne0$, 至少一个系数非零, 故 $\lambda=\mu_n$ 且 $y$ 是相应 $P_n$ 的倍数.

若 $z\notin\{\mu_n:n\ge0\}$, 因 $\mu_n\to\infty$, 数列 $1/(\mu_n-z)$ 和 $\mu_n/(\mu_n-z)$ 均有界. 将输入的第 $n$ 个系数除以 $\mu_n-z$, 前一界保证所得映射在 $L^2$ 上有界, 后一界保证其值属于 $D(T)$. 逐项代入可知它是 $T-zI$ 的逆, 故没有别的谱点. 按全谱序号, $\lambda_{n+1}=n(n+1)$, 包括常数方向的零特征值.

$P_n(1)=1$ 固定的是端点值, 除以 $\|P_n\|_{L^2}$ 才得到单位向量 $E_n$. [[边界相容多项式与稳定基#^legendre-normalization|第 18 章]]把这个单位向量记为 $L_n$, 并算出 $L_n=\sqrt{(2n+1)/2}\,P_n$. 上面的谱结论用了整个区间上的完备系; 径向 Bessel 方程在原点的局部判据还需配上右端条件, 才能确定全区间的谱.

## 13.7 习题

本节习题的解答见[[#习题解答|本页末尾]].

##### 习题 13.1

[[#习题 13.1 的解答|查看解答]]

**[基础]** 在 $L^2(-1,1)$ 中计算次数为 $2,3$ 的首一正交多项式, 并验证它们满足对应的 Legendre 方程.

##### 习题 13.2

[[#习题 13.2 的解答|查看解答]]

**[主线]** 在第一左定内积中直接验证 $K_2$ 与 $1,x$ 正交, 并判断它是否属于 $\mathcal H_c^2$.

##### 习题 13.3

[[#习题 13.3 的解答|查看解答]]

**[主线]** 求所有次数不超过 $5$ 且满足 Krein 边界条件的多项式空间的维数与一组基.

##### 习题 13.4

[[#习题 13.4 的解答|查看解答]]

**[主线]** 证明若非零多项式 $p$ 满足 $-p''+cp=\lambda p$, 则 $\lambda=c$ 且 $p$ 仿射. 解释这对 $K_n$ 的意义.

##### 习题 13.5

[[#习题 13.5 的解答|查看解答]]

**[拓展]** 设 $T$ 为本章的 Legendre 零通量实现. 比较 $Ty=1$ 和 $Ty=x$ 的可解性. 对可解的一式写出零均值解.

## 本章小结

正交性取决于内积, 本征性还取决于算子的作用和定义域. Legendre 多项式是零通量实现的本征函数. 在 Krein 模型中, $K_n$ 来自第一左定内积的正交化, $p_j$ 则是边界相容多项式空间的代数基. 下一章将分别证明原族的线性包在 $\mathcal H_c^2$ 和 $\mathcal H_c^3$ 中稠密.

## 标准参考与延伸阅读

[[Zettl参考映射#^src-jones-ii|Jones–Littlejohn–Quintero Roba]], *Krein–Sobolev Orthogonal Polynomials II*, Axioms 14 (2025), 115: 第 4 节定义 2 与定理 3, 第 5 节定理 5, 第 6 节第 9–10 页的第二左定空间与稀疏族. [[Zettl参考映射#^src-fg-hl|Fischbacher 等]], arXiv:2408.01514v1, 第 1 节式 (1.11)–(1.14) 讨论移位后的 Legendre 算子及其左定域. 该文的 $A_{\mathrm{Leg}}$ 是本章的 $T+I$, 算子域仍为 $D(T)$.

## 习题解答

#### 习题 13.1 的解答

[[#习题 13.1|返回题目]]

**[基础]** 由奇偶性, 只须从 $x^2$ 中减去常数投影, 从 $x^3$ 中减去在 $x$ 方向的投影. 两个投影系数分别是 $(2/3)/2=1/3$ 与 $(2/5)/(2/3)=3/5$. 故 $Q_2=x^2-1/3$, $Q_3=x^3-3x/5$. 直接求导得

$$
\begin{aligned}
-((1-x^2)Q_2')'&=6x^2-2=6Q_2,\\
-((1-x^2)Q_3')'&=12x^3-36x/5=12Q_3.
\end{aligned}
$$

#### 习题 13.2 的解答

[[#习题 13.2|返回题目]]

**[主线]** 由 $K_2=(3x^2-1)/2$, 有 $q_c(K_2,1)=c\int_{-1}^1 K_2=0$. $K_2'$ 和 $xK_2$ 都是奇函数, 且 $\Delta K_2=0$, 故 $q_c(K_2,x)=0$. 但 $K_2'(\pm1)=\pm3$ 不等于 $\Delta K_2/2$, 所以 $K_2\notin\mathcal H_c^2$.

#### 习题 13.3 的解答

[[#习题 13.3|返回题目]]

**[主线]** 由[[#^poly-degree-basis|稀疏族的代数基定理]], 只需保留次数不超过 $5$ 的成员: $1,x,x^4-2x^2,x^5-2x^3$. 它们次数互异, 更高次成员的首项也无法彼此抵消, 故这四项构成一组基, 维数为 $4$.

#### 习题 13.4 的解答

[[#习题 13.4|返回题目]]

**[主线]** 比较最高次项得 $\lambda=c$, 于是 $p''=0$, 故 $p$ 仿射. 反过来, $K_0=1$ 和 $K_1=x$ 都满足边界条件, 是本征值 $c$ 的本征函数. $n\ge2$ 时, $K_n$ 已不满足微分方程.

#### 习题 13.5 的解答

[[#习题 13.5|返回题目]]

**[拓展]** 因 $T1=0$, 对 $y\in D(T)$ 有 $(Ty,1)_{L^2}=(y,T1)_{L^2}=0$, 故 $Ty=1$ 无解. 由 $Tx=2x$ 得 $Ty=x$ 有零均值解 $y=x/2$. 由[[#^legendre-zero-flux|谱系数域的刻画]], 核只有常数方向, 所以零均值解唯一.

## 相关链接

**两处应用.** [[特征值渐近与Weyl公式#9.7 弱正则与退化情形|奇异端点与正则渐近假设]] · [[高阶左定空间中的构造与删项#^integer-riesz|用次数判断积分基的有限初段]]

- [[现代左定理论的阅读入口#^rate-modes|由次数判定修正多项式属于哪个初段]]
- [[SL · 左定空间与完备性|返回第 10–16 章]]
- [[边界条件与Krein模型|上一章]]
- [[第二第三左定空间中的完备性|下一章]]
