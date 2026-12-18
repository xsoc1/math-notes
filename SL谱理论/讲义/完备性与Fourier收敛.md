---
title: "紧自伴谱定理与特征函数完备性"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- SL 完备性
- 特征函数完备性
- Fourier 收敛
stage_type: lecture
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\07_completeness.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
prerequisites:
- '[[Green函数预解式与紧性]]'
lecture_chapter: 7
---

# 第 7 章 紧自伴谱定理与特征函数完备性

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 用紧自伴谱定理证明正则 SL 特征函数系完备, 由谱序号确定零点数, 再比较几种展开的收敛方式.
>
> **基本问题.** 逐个选取特征向量后, 怎样判断是否还有与它们都正交的非零向量?

由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|第 4 章的完备性判据]], 只要证明所选特征向量的正交补为零. 对[[Green函数预解式与紧性#^resolvent-compact-positive|第 6 章的预解算子]] $T=(A-\zeta I)^{-1}$, 紧性和自伴性使我们能把这个正交补确定为 $\ker T$, 单射性再给出 $\ker T=\{0\}$.

## 7.1 自伴算子范数与极值特征向量

> [!note] 定义 7.1. 有界算子的范数

设 $T:H\to H$ 是有界线性算子. 它的范数为 $\|T\|=\sup_{\|u\|=1}\|Tu\|$. 若 $H=\{0\}$, 本定义和下一引理中的上确界均约定为零. 因 $T$ 定义在整个空间上, 它自伴等价于 $(Tu,v)=(u,Tv)$ 对所有 $u,v\in H$ 成立.

> [!note] 引理 7.1. 自伴算子的范数由二次型决定

若 $T$ 有界且自伴, 则

$$
\|T\|=\sup_{\|u\|=1}|(Tu,u)|.
\tag{7.1}
$$

^selfadjoint-norm

**证明.**

当 $H=\{0\}$ 时两边均为零. 以下设 $H\ne\{0\}$. 记右端为 $M$, 由 Cauchy–Schwarz 不等式有 $M\le\|T\|$. 反过来, 要从二次型估计 $\|Tu\|$, 对满足 $Tu\ne0$ 的单位向量 $u$ 取 $v=Tu/\|Tu\|$. 这时 $(Tu,v)=\|Tu\|$ 为实数, $(Tv,u)=\overline{(Tu,v)}$, 故

$$
4\|Tu\|=(T(u+v),u+v)-(T(u-v),u-v).
$$

用 $|(Tx,x)|\le M\|x\|^2$ 及平行四边形恒等式, 得 $4\|Tu\|\le M(\|u+v\|^2+\|u-v\|^2)=4M$. 对 $Tu=0$ 不等式也成立, 取上确界即得结论. $\square$

> [!note] 引理 7.2. 非零紧自伴算子有极值特征向量

若 $T\ne0$ 紧且自伴, 则存在单位向量 $e$ 和实数 $\mu$ 使 $Te=\mu e$, $|\mu|=\|T\|$.

**证明.**

记 $M=\|T\|>0$. 由 [[#^selfadjoint-norm|(7.1)]], 可取单位向量 $u_k$ 使 $|(Tu_k,u_k)|\to M$. 这些内积是实数. 取同号子列, 选定 $s\in\{1,-1\}$ 使 $S=sT$ 满足 $(Su_k,u_k)\to M$. 为从像列回到原列, 估计 $Su_k-Mu_k$:

$$
\begin{aligned}
\|Su_k-Mu_k\|^2
&=\|Su_k\|^2-2M(Su_k,u_k)+M^2\\
&\le2M\bigl(M-(Su_k,u_k)\bigr)\longrightarrow0.
\end{aligned}
$$

由紧性, 取子列使 $Su_k$ 收敛. 沿这条子列, $Mu_k$ 有相同的极限. 因 $M>0$, $u_k$ 收敛到某个单位向量 $e$. 由 $S$ 连续, $Se=Me$, 即 $Te=sMe$. $\square$

## 7.2 完整的紧自伴谱定理

> [!note] 定理 7.1. 紧自伴谱分解

^compact-spectral

设 $T$ 是 Hilbert 空间 $H$ 上的紧自伴算子. 则存在有限或可数个正交规范特征向量 $e_n$, 对应非零实特征值 $\mu_n$, 满足

$$
H=\ker T\oplus\overline{\operatorname{span}\{e_n\}},\qquad
Tf=\sum_n\mu_n(f,e_n)e_n.
\tag{7.2}
$$

^compact-decomposition

无穷情形可按 $|\mu_1|\ge|\mu_2|\ge\cdots>0$ 排列, 且 $\mu_n\to0$. 每个非零特征值的重数有限. 如果 $\ker T=\{0\}$, 则这些 $e_n$ 是 $H$ 的完备正交规范基.

**证明.**

先在整个空间中选取特征向量, 此后每次只在已选向量的正交补中寻找. 关键是估计 $T$ 限制在这个正交补上的范数.

若 $Te=\mu e$ 且 $e\ne0$, 则 $\mu\|e\|^2=(Te,e)$ 为实数, 故 $\mu$ 实. 若另有 $Tf=\nu f$, 则 $\mu(e,f)=(Te,f)=(e,Tf)=\bar\nu(e,f)$. 因此不同特征值的特征向量正交.

令 $H_0=H$. 若 $T=0$, 则 $H=\ker T$, 展开式中的和为空. 否则由上一引理选单位特征向量 $e_1$, 使 $|\mu_1|=\|T\|$.

选定 $e_1,\ldots,e_N$ 后, 令 $H_N=\operatorname{span}\{e_1,\ldots,e_N\}^\perp$. 对 $f\in H_N$ 和 $j\le N$, 有 $(Tf,e_j)=(f,Te_j)=0$, 所以 $T$ 将 $H_N$ 映入自身. 因 $H_N$ 闭, 像列的收敛子列在 $H_N$ 中仍收敛. 限制算子仍紧, 也仍满足自伴恒等式. 若它为零就停止; 否则在 $H_N$ 内选单位特征向量 $e_{N+1}$, 使

$$
|\mu_{N+1}|=\|T|_{H_N}\|\le\|T|_{H_{N-1}}\|=|\mu_N|.
$$

若过程无限, 则 $\mu_n\to0$. 否则有 $\varepsilon>0$ 和无限多个指标满足 $|\mu_n|\ge\varepsilon$. 从中任选不同的 $n,m$, 有

$$
\|Te_n-Te_m\|^2=|\mu_n|^2+|\mu_m|^2\ge2\varepsilon^2\quad(n\ne m),
$$

所以对应的像列没有收敛子列, 与紧性矛盾. 同理, 若某个非零特征值的特征空间无限维, 可在其中逐次正交化, 得到无限个正交的单位向量. 它们的像也没有收敛子列, 故非零特征值的重数有限.

令 $M=\overline{\operatorname{span}\{e_n\}}$. 若 $f\in M^\perp$, 则 $f$ 属于每个 $H_N$. 在无限过程中, 对每个 $N$ 都有

$$
\|Tf\|\le\|T|_{H_N}\|\|f\|=|\mu_{N+1}|\|f\|.
$$

令 $N\to\infty$ 即得 $Tf=0$. 若过程有限, 停止条件也给出 $Tf=0$. 反过来, 若 $Tf=0$, 则 $\mu_n(f,e_n)=(f,Te_n)=(Tf,e_n)=0$. 因 $\mu_n\ne0$, $f$ 与全部 $e_n$ 正交. 这就证明了 $M^\perp=\ker T$.

由[[特征函数正交性与广义Fourier级数#^orthogonal-projection|投影定理]], $f=P_Mf+g$, 其中 $g\in\ker T$. 由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|正交级数的收敛性]], $P_Mf=\sum_n(f,e_n)e_n$. 对部分和作用 $T$ 再取极限, 便得 [[#^compact-decomposition|(7.2)]]. 若 $Tf=\mu f$ 且 $\mu\ne0$, 比较分量可知 $g=0$, 且只有 $\mu_n=\mu$ 的项可以非零. 因此每个非零特征值的特征空间都已列全. $\square$

> [!example] 例 7.1. 紧性与零空间各有作用

在 $\ell^2$ 中, $T(x_1,x_2,\ldots)=(x_1,x_2/2,x_3/3,\ldots)$ 是有限截断的算子范数极限, 因而紧, 标准基就是特征基. 若把第一个输出坐标改成零, 非零特征值对应的特征向量的闭线性包就成了 $e_1^\perp$, 还须补上 $\ker T=\operatorname{span}\{e_1\}$. 反过来, 恒等算子自伴且单射, 却因 $\|e_n-e_m\|=\sqrt2$ ($n\ne m$) 而不紧.

## 7.3 SL 完备性, 谱与算子域

> [!note] 定理 7.2. 正则 SL 谱定理

^sl-spectral

对第 5–6 章的正则分离问题, 周期问题或反周期问题, $A$ 在 $H=L^2_r(a,b)$ 中有完备正交规范特征函数系 $(e_n)_{n\ge1}$. 特征值按重数排列为

$$
\lambda_1\le\lambda_2\le\cdots,\qquad\lambda_n\longrightarrow+\infty.
\tag{7.3}
$$

^sl-spectrum

分离情形各不等号严格. 对每个 $f\in H$, 令 $c_n=(f,e_n)_r$, 则

$$
f=\sum_{n=1}^\infty c_ne_n\quad\text{于 }H,\qquad
\|f\|_r^2=\sum_{n=1}^\infty|c_n|^2.
$$

算子域与 $A$ 在其上的作用为

$$
D(A)=\left\{f\in H:\sum_{n=1}^\infty\lambda_n^2|c_n|^2<\infty\right\},
\qquad Af=\sum_{n=1}^\infty\lambda_nc_ne_n.
\tag{7.4}
$$

^spectral-domain

**证明.**

取实数 $\zeta$ 低于相应的型下界. 无论是[[Green函数预解式与紧性#^sl-self-adjoint|分离条件]]还是[[Green函数预解式与紧性#^coupled-resolvent|周期或反周期条件]], $T=(A-\zeta I)^{-1}$ 都紧且单射. 对 $u=Tf$, $v=Tg$, 由 $A$ 对称和 $\zeta$ 实,

$$
(Tf,g)_r=(u,(A-\zeta I)v)_r=((A-\zeta I)u,v)_r=(f,Tg)_r.
$$

故 $T$ 自伴. 取 $g=f\ne0$, 型下界又给出 $(Tf,f)_r=Q[u]-\zeta\|u\|_r^2>0$.

应用[[#^compact-spectral|紧自伴谱定理]]. 因 $\ker T=\{0\}$, 所选的 $e_n$ 构成 $H$ 的正交规范基. 又因 $H$ 无限维, 基向量有无穷多个. 相应的特征值 $\mu_n=(Te_n,e_n)_r$ 都为正, 依次排成 $\mu_n\downarrow0$.

由 $e_n=\mu_n^{-1}Te_n$ 可知 $e_n\in D(A)$. 对 $Te_n=\mu_ne_n$ 两边作用 $A-\zeta I$, 得

$$
Ae_n=(\zeta+\mu_n^{-1})e_n.
$$

反过来, 若 $Ae=\lambda e$ 且 $e\ne0$, 则 $\lambda\ne\zeta$ 且 $Te=(\lambda-\zeta)^{-1}e$. 因而两个算子的相应特征空间相同, $\lambda_n=\zeta+1/\mu_n$ 给出 [[#^sl-spectrum|(7.3)]] 的排序. 这里 $H^2$ 特征函数是经典解: $e,e'$ 连续, 而 $e''=((q-\lambda r)e-p'e')/p$ 也有连续代表. 所以分离情形可用[[特征函数正交性与广义Fourier级数#^sl-simple-separated|第 4 章的单重性]]. 展开式和 Parseval 恒等式由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|正交规范基的性质]]得到.

若 $f\in D(A)$, 则 $(Af,e_n)_r=(f,Ae_n)_r=\lambda_nc_n$, 这里用到了 $\lambda_n$ 为实数. 对 $Af$ 用 Parseval 恒等式, 即得 [[#^spectral-domain|(7.4)]] 中的必要条件和作用公式.

反过来, 设 $\sum_n\lambda_n^2|c_n|^2<\infty$. 有限和 $f_N=\sum_{n=1}^Nc_ne_n$ 属于 $D(A)$ 且在 $H$ 中收敛到 $f$. 同时 $Af_N=\sum_{n=1}^N\lambda_nc_ne_n$ 在 $H$ 中是 Cauchy 列, 记极限为 $g$. 由[[自伴边界条件与Hilbert空间框架#^elliptic-closed|算子的闭性]], $f\in D(A)$ 且 $Af=g$. $\square$

> [!note] 推论 7.1. 没有遗漏的连续谱

$\sigma(A)=\{\lambda_n:n\ge1\}$. 对不等于任何特征值的 $z\in\mathbb C$,

$$
R_zf=\sum_{n=1}^\infty\frac{c_n}{\lambda_n-z}e_n.
\tag{7.5}
$$

^spectral-resolvent

**证明.**

固定 $z\notin\{\lambda_n\}$. 由 $\lambda_n\to+\infty$, 有 $d=\inf_n|\lambda_n-z|>0$. 记 [[#^spectral-resolvent|(7.5)]] 右端为 $u$. 由 Parseval 恒等式, $\|u\|_r\le d^{-1}\|f\|_r$. 又因为 $|\lambda_n/(\lambda_n-z)|\le1+|z|/d$, 由 [[#^spectral-domain|(7.4)]] 知 $u\in D(A)$. 逐项相乘得到 $(A-zI)u=f$, 且每个系数都由 $f$ 唯一确定. 因此 $z\in\rho(A)$. 反之, 每个 $\lambda_n$ 都使 $A-\lambda_n I$ 有非零核. $\square$

取 $z=\zeta<\lambda_1$, 用 [[#^spectral-resolvent|(7.5)]] 的前 $N$ 项逼近 $R_\zeta f$. 对 $\|f\|_r\le1$, 由 Parseval 恒等式, 误差的平方不超过 $(\lambda_{N+1}-\zeta)^{-2}\sum_{n>N}|c_n|^2$. 取 $f=e_{N+1}$ 即知最大的 $L^2_r$ 误差恰为 $1/(\lambda_{N+1}-\zeta)$. [[谱逼近与最优子空间#^spectral-width|第 19 章]]将用同样的尾和估计, 在左定空间中比较不同的逼近子空间.

> [!example] 例 7.2. 正弦基与含常数的余弦基

^sine-cosine-bases

取 $p=r=1,q=0$, 令 $\ell=b-a$. Dirichlet 条件下,

$$
e_n(x)=\sqrt{2/\ell}\sin\frac{n\pi(x-a)}\ell,\qquad
\lambda_n=(n\pi/\ell)^2,\quad n\ge1.
$$

Neumann 条件下, 零频率给出 $e_1(x)=\ell^{-1/2}$, $\lambda_1=0$. 对其余频率有

$$
e_{k+1}(x)=\sqrt{2/\ell}\cos\frac{k\pi(x-a)}\ell,\qquad
\lambda_{k+1}=(k\pi/\ell)^2,\quad k\ge1.
$$

事实上, 能量非负排除了负特征值. 当 $\lambda=0$ 时, 解为仿射函数, Dirichlet 条件只允许零解, Neumann 条件留下常数. 当 $\lambda>0$ 时, 左端条件分别选出正弦和余弦, 右端条件都给出 $\sin(\sqrt\lambda\,\ell)=0$. 直接积分即可归一化. 由[[#^sl-spectral|正则 SL 谱定理]], 两组函数各自构成 $L^2$ 的正交规范基. 若删去 Neumann 的常数模态, 余下的函数只在零均值子空间中完备.

![[fig_spectrum.svg|490]]

**图 7.1.** 正则分离问题的谱示意. 图中间距仅为示意, 增长速度将在第 9 章讨论.

## 7.4 从谱序号到 Dirichlet 零点数

在[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数条件]]下, 两端取 Dirichlet 条件. 我们要证明第 $n$ 个实本征函数在开区间内恰有 $n-1$ 个零点. [[Liouville标准形#^prufer-phase|第 2 章的相位方程]]把零点对应到整数倍 $\pi$, [[Sturm比较定理与零点交错#3.1.1 零点的简单性|第 3 章]]说明零点简单且有限. 现在还需确定从最低特征值开始的谱序号与右端相位的对应关系.

对每个 $\lambda\in\mathbb R$, 取同一组初值确定实解

$$
-(pu')'+qu=\lambda ru,\qquad u(a,\lambda)=0,\quad p(a)u'(a,\lambda)=1.
\tag{7.6}
$$

^dirichlet-shooting

写 $v=pu'$, 则 $u'=v/p$, $v'=(q-\lambda r)u$. 由初值唯一性, 向量 $(v,u)$ 处处非零. 令

$$
u=R\sin\theta,\qquad v=R\cos\theta,\qquad
R=(u^2+v^2)^{1/2}>0,\quad\theta(a,\lambda)=0,
$$

沿区间连续选取辐角 $\theta$. 与第 2 章不同, 这里直接以原变量的通量 $pu'$ 作水平坐标, 不必对 $p,q,r$ 作 Liouville 变换.

> [!note] 引理 7.3. 相位穿越与参数单调性

^dirichlet-phase-crossing

上述相位满足

$$
\partial_x\theta
=\frac1p\cos^2\theta+(\lambda r-q)\sin^2\theta,
\tag{7.7}
$$

^dirichlet-phase-x

$$
\partial_\lambda\theta(x,\lambda)
=\frac{\displaystyle\int_a^x r(t)u(t,\lambda)^2\,dt}
{u(x,\lambda)^2+v(x,\lambda)^2}>0\qquad(x>a).
\tag{7.8}
$$

^dirichlet-phase-lambda

在 $\theta=k\pi$ 处总有 $\partial_x\theta=1/p>0$. 因而整数倍 $\pi$ 只能由下向上穿过, 每个整数倍至多穿过一次; 对固定 $x>a$, 相位则随 $\lambda$ 严格递增.

**证明.**

以下先说明为什么能对参数求导, 再计算两个导数. 对 $x$ 的导数决定零点处的穿越方向, 对 $\lambda$ 的导数则比较固定位置上的相位.

令 $Y=(u,v)^{\mathsf T}$, $Y_0=(0,1)^{\mathsf T}$. 初值问题等价于积分方程

$$
Y(x,\lambda)=Y_0+\int_a^x M_\lambda(t)Y(t,\lambda)\,dt,
\qquad M_\lambda=\begin{pmatrix}0&p^{-1}\\q-\lambda r&0\end{pmatrix}.
$$

逐次代入右端得到迭代积分级数. 在任意有界的参数区间上, 可取与 $t,\lambda$ 无关的常数 $C\ge1$, 同时控制 $\|M_\lambda(t)\|$ 和 $\|\partial_\lambda M_\lambda(t)\|$. 记 $\ell=b-a$. 第 $k$ 重积分的积分域体积为 $(x-a)^k/k!$, 而 $\|Y_0\|=1$, 故这一项的范数不超过 $(C\ell)^k/k!$. 对 $\lambda$ 求导可落在 $k$ 个矩阵中的任意一个上, 故导数的范数不超过 $k(C\ell)^k/k!$.

这两个级数都一致收敛. 原级数的和满足积分方程, 由唯一性就是 $Y$. 逐项求导可知 $Y$ 对 $\lambda$ 连续可微. 记 $U=\partial_\lambda u$, $V=\partial_\lambda v$, 对积分方程求导得

$$
U'=V/p,\qquad V'=(q-\lambda r)U-ru,\qquad U(a)=V(a)=0.
$$

每个非零向量附近都能选光滑的局部辐角. 固定 $\lambda_0$, 将 $[a,b]$ 分成有限段, 使每段的向量 $(v,u)$ 都落在一个可取辐角的邻域内. 由连续性, $\lambda$ 充分靠近 $\lambda_0$ 时仍可用同一分段和邻域. 从左端初值 $0$ 开始逐段接续, 在接点处两支之差是 $2\pi$ 的整数倍, 随 $\lambda$ 连续, 因而局部不变. 所以连续选取的角度也可对 $\lambda$ 求导. 由极坐标公式,

$$
\partial_x\theta=\frac{vu'-uv'}{u^2+v^2},\qquad
\partial_\lambda\theta=\frac{vU-uV}{u^2+v^2}.
$$

第一个式子给出 [[#^dirichlet-phase-x|(7.7)]]. 第二个式子的分子满足

$$
\begin{aligned}
(vU-uV)'&=(q-\lambda r)uU+vV/p-vV/p-u\bigl((q-\lambda r)U-ru\bigr)\\
&=ru^2,\qquad (vU-uV)(a)=0,
\end{aligned}
$$

积分就得到 [[#^dirichlet-phase-lambda|(7.8)]]. 因 $u'(a)=1/p(a)>0$, $u$ 在 $a$ 的右邻域内为正, 故对每个 $x>a$, 分子都为正.

若 $\theta(x_0)=k\pi$, 则 [[#^dirichlet-phase-x|(7.7)]] 给出 $\theta'(x_0)=1/p(x_0)>0$. 在 $x_0$ 附近, 左侧相位小于 $k\pi$, 右侧大于 $k\pi$; 在端点只看区间内的一侧. 若以后再次达到该水平, 则在首次返回之前相位应大于 $k\pi$, 与返回点左侧的情形矛盾. 这些穿越就是 $u$ 的零点, 由[[Sturm比较定理与零点交错#3.1.1 零点的简单性|零点的孤立性]]知它们在闭区间上只有有限个. $\square$

两个零点之间 $\partial_x\theta$ 可以为负. 一旦知道右端相位, 数零点只用到整数倍 $\pi$ 处的单向穿越. 要把右端相位同谱序号配对, 用的则是 $\partial_\lambda\theta(b,\lambda)>0$.

> [!note] 定理 7.3. 正则 Dirichlet 振荡定理

^dirichlet-oscillation

设 $p\in C^1[a,b]$, $p>0$, $q,r\in C[a,b]$ 为实函数且 $r>0$. 对

$$
-(pe')'+qe=\lambda re,\qquad e(a)=e(b)=0,
$$

将全部特征值按 $\lambda_1<\lambda_2<\cdots$ 排列. 则 $\lambda_n$ 的每个非零实本征函数在 $(a,b)$ 内恰有 $n-1$ 个零点.

**证明.**

### (i) 从最低谱值以下开始计数.

^oscillation-start-below-spectrum

如[[#^sl-spectral|正则 SL 谱定理]]的证明所示, $H^2$ 特征函数满足 $e''=((q-\lambda r)e-p'e')/p$, 因而是经典解. 由于特征值和系数均为实数, 实部和虚部也满足同一方程及边界条件, 且不同时恒为零. 因此每个特征值都有非零实特征函数. 取

$$
\lambda_*<\min_{[a,b]}\frac qr.
$$

此时 $q-\lambda_*r>0$. 由 [[#^dirichlet-shooting|(7.6)]], $u$ 在 $a$ 的右邻域内为正. 从 $a$ 出发, 只要 $u>0$, 就有 $v'>0$, $v\ge1$, 进而 $u'=v/p>0$. 若 $u$ 有第一个返回零点, 就与这段区间上的递增性矛盾. 因而在 $(a,b]$ 上 $u,v$ 都为正, 连续相位始终在 $(0,\pi/2)$ 内. 特别地,

$$
0<\theta(b,\lambda_*)<\pi/2.
$$

另一方面, 对任一 Dirichlet 特征值 $\lambda$ 及相应的实特征函数 $e$, 由[[自伴边界条件与Hilbert空间框架#^operator-form|能量恒等式]]得

$$
\lambda\int_a^b r e^2\,dx
=\int_a^b\bigl(p(e')^2+qe^2\bigr)\,dx
\ge\left(\min_{[a,b]}\frac qr\right)\int_a^b r e^2\,dx,
$$

故 $\lambda_*<\lambda_1$. 这个起点的选法也适用于 $\lambda_1\le0$ 的情形.

### (ii) 相邻谱值对应相邻整数.

^oscillation-adjacent-phases

非零实 Dirichlet 特征函数在 $a$ 处的导数不为零, 乘以适当实常数后就具有 [[#^dirichlet-shooting|(7.6)]] 的初值. 反过来, 这个初值问题的解非零, 只要在 $b$ 处也为零就是特征函数. 因而

$$
\lambda\text{ 是特征值}\quad\Longleftrightarrow\quad
u(b,\lambda)=0\quad\Longleftrightarrow\quad
\theta(b,\lambda)\in\pi\mathbb Z.
$$

由 [[#^sl-spectrum|(7.3)]] 及分离条件下的单重性, 全部特征值已排成严格递增的序列. 因 $\theta(b,\lambda_*)>0$ 且右端相位随 $\lambda$ 严格递增, 可写 $\theta(b,\lambda_n)=m_n\pi$, 其中 $m_n$ 是严格递增的正整数.

若 $m_1>1$, 由连续性, $(\lambda_*,\lambda_1)$ 中就有一个参数使右端相位为 $\pi$, 与 $\lambda_1$ 最小矛盾. 若 $m_{n+1}>m_n+1$, 同理在 $(\lambda_n,\lambda_{n+1})$ 内会有一个特征值对应相位 $(m_n+1)\pi$, 与两者相邻矛盾. 所以

$$
\theta(b,\lambda_n)=n\pi\qquad(n\ge1).
\tag{7.9}
$$

^dirichlet-phase-index

### (iii) 只数开区间内的穿越.

^oscillation-interior-crossings

固定 $\lambda_n$. 相位从 $0$ 出发, 在 $b$ 到达 $n\pi$. 对每个整数 $1\le j\le n-1$, 连续性保证内部至少有一点相位为 $j\pi$, 而[[#^dirichlet-phase-crossing|相位穿越引理]]保证至多有一点. 相位离开 $0$ 后不能再回到 $0$, 也不能在 $b$ 之前就达到 $n\pi$, 否则同一水平会出现两次. 因此内部没有其他整数倍 $\pi$ 的穿越. 当 $n=1$ 时, 中间的水平一个也没有. 综上, $u(\cdot,\lambda_n)$ 恰有 $n-1$ 个内部零点, 它的任一非零实倍数也一样. $\square$

> [!example] 例 7.3. 负特征值与零特征值也按同一次序计数

在 $[0,\pi]$ 上取 $p=r=1$, $q=-4$ 及两端 Dirichlet 条件. 则 $\lambda_n=n^2-4$, 可取特征函数 $\sin(nx)$. 第一特征值为 $-3$, 对应的特征函数没有内部零点; 第二特征值为 $0$, 对应的特征函数有一个内部零点. 谱序号从最低特征值算起, 经过零时不重新编号. 本例中 $Q=4$, 仍有 $\lambda_n+Q=n^2>0$. 上面的振荡定理则不要求第 2 章用过的这一正性条件.

## 7.5 范数收敛, 端点与一致收敛

> [!note] 定义 7.2. 三种收敛

$S_N\to f$ 于 $L^2_r$ 指 $\int_a^b r|S_N-f|^2\,dx\to0$. 选定 $[a,b]$ 上的代表后, 逐点收敛指对每个 $x$ 都有 $S_N(x)\to f(x)$, 一致收敛指 $\sup_{x\in[a,b]}|S_N(x)-f(x)|\to0$. $L^2_r$ 等价类本身不指定端点值.

> [!note] 定理 7.4. 算子域上的一致收敛

若 $f\in D(A)$, 则 $S_N=\sum_{n=1}^N(f,e_n)_re_n$ 在 $H^2$ 中收敛到 $f$. 因而 $S_N,S_N'$ 在 $[a,b]$ 上分别一致收敛到连续代表 $f,f'$.

**证明.**

由 [[#^spectral-domain|(7.4)]] 和 Parseval 恒等式,

$$
\|f-S_N\|_A^2=\|f-S_N\|_r^2+\|A(f-S_N)\|_r^2
=\sum_{n>N}(1+\lambda_n^2)|c_n|^2\longrightarrow0.
$$

由[[自伴边界条件与Hilbert空间框架#^graph-h2|图范数估计]], $S_N\to f$ 于 $H^2$. 所以 $f-S_N$ 和 $f'-S_N'$ 都在 $H^1$ 中趋于零. 分别用[[自伴边界条件与Hilbert空间框架#^sobolev-compact|一维连续嵌入]]即得一致收敛. $\square$

> [!note] 注 7.1. 较弱假设下的逐点展开另需证明

对一般逐段光滑的函数, 仅由特征函数系在 $L^2_r$ 中完备还不能推出逐点展开. 要研究逐点收敛, 一种办法是另行估计谱投影核. 对型域中的函数, [[特征值的变分刻画与单调性#^form-parseval|第 8 章]]将证明部分和在 $H^1$ 中收敛, 并由[[特征值的变分刻画与单调性#^form-absolute|推论 8.1]] 得到函数级数绝对且一致收敛. 这里导数只保证在 $L^2$ 中收敛.

> [!example] 例 7.4. 常数的正弦展开与端点

代入[[特征函数正交性与广义Fourier级数#^sine-coefficients|第 4 章算出的常数函数的正弦系数]], 由完备性和 Parseval 恒等式得

$$
1=\frac4\pi\sum_{k=0}^\infty\frac{\sin((2k+1)x)}{2k+1}
\quad\text{于 }L^2(0,\pi),\qquad
\sum_{k=0}^\infty\frac1{(2k+1)^2}=\frac{\pi^2}{8}.
$$

所有部分和在两端都为零. 若在闭区间上一致收敛, 则极限连续且在两端为零. 但这个极限在 $L^2$ 中又等于 $1$, 由连续性必在整个闭区间上恒为 $1$, 矛盾.

> [!example] 例 7.5. 线性函数与平方倒数和

在 $(0,\pi)$ 上取 $f(x)=x$. 分部积分得 $b_n=\frac2\pi\int_0^\pi x\sin(nx)\,dx=2(-1)^{n+1}/n$. 因 $\|\sin(nx)\|_2^2=\pi/2$, 由 Parseval 恒等式得

$$
\frac{\pi^3}3=\frac\pi2\sum_{n=1}^\infty\frac4{n^2},\qquad
\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}{6}.
$$

这个证明只用 $L^2$ 展开. 若进一步要在指定点代入 Fourier 级数, 则需证明相应的点态收敛; Parseval 在这里提供的是范数等式.

## 7.6 习题

##### 习题 7.1

[[#习题 7.1 的解答|查看解答]]

**[基础]** 对 $T:\ell^2\to\ell^2$, $(Tx)_n=x_n/n$, 证明紧性并求 $\ker T$ 与全部非零特征值.

##### 习题 7.2

[[#习题 7.2 的解答|查看解答]]

**[主线]** 若 $T$ 紧且自伴, 证明对任意 $\varepsilon>0$, 模长至少为 $\varepsilon$ 的特征值对应的特征空间总维数有限.

##### 习题 7.3

[[#习题 7.3 的解答|查看解答]]

**[主线]** 对 $f(x)=x(\pi-x)$ 的 Dirichlet 正弦展开, 用[[特征函数正交性与广义Fourier级数#习题 4.5 的解答|习题 4.5 解答中的系数]]和 Parseval 恒等式求 $\sum_{n\ge1}n^{-6}$.

##### 习题 7.4

[[#习题 7.4 的解答|查看解答]]

**[主线]** 设 $f\in D(A)$. 由 [[#^spectral-domain|(7.4)]] 证明部分和 $f_N$ 在图范数下收敛到 $f$, 并解释为什么仅知 $f\in L^2_r$ 时不能逐项应用 $A$.

##### 习题 7.5

[[#习题 7.5 的解答|查看解答]]

**[拓展]** 若 $f\in C^2[0,\pi]$, $f(0)=f(\pi)=0$, 证明正弦系数满足 $|b_n|\le C/n^2$, 并据此证明正弦级数绝对且一致收敛到 $f$.

##### 习题 7.6

[[#习题 7.6 的解答|查看解答]]

**[主线]** 在 $(0,\pi)$ 上研究

$$
-u''-\alpha u=\lambda u,\qquad u(0)=u(\pi)=0,\qquad \alpha\in\mathbb R.
$$

求全部特征值, 从最低特征值开始编号, 并确定负特征值与零特征值的个数. 结合[[#7.4 从谱序号到 Dirichlet 零点数|第 7.4 节]], 解释为什么改变 $\alpha$ 不影响第 $n$ 个本征函数的内部零点数.

## 本章小结

对紧自伴算子 $T$, 逐次选取模最大的非零特征值所对应的单位特征向量, 剩下的正交补恰为 $\ker T$. 预解算子单射, 所以正则 SL 特征函数在 $L^2_r$ 中完备. 对 Dirichlet 问题, 右端相位随参数严格递增, 第 $n$ 个特征值对应 $n\pi$, 由单向穿越得到 $n-1$ 个内部零点. 对 $f\in D(A)$, 特征函数部分和 $S_N$ 及其导数 $S_N'$ 分别一致收敛到 $f$ 和 $f'$.

## 标准参考与延伸阅读

紧算子谱理论见 [[Zettl参考映射#^src-teschl-quantum|Teschl 的量子力学教材]] (2009 版) §6.2; 振荡定理见其[[Zettl参考映射#^src-teschl-ode|常微分方程教材]] §5.5, 定理 5.17 (由 $E_0$ 编号). 两书的版本见 [[Zettl参考映射#主要参考文献与经典著作|主要参考书]].

## 习题解答

#### 习题 7.1 的解答

[[#习题 7.1|返回题目]]

**[基础]** 令 $T_N$ 只保留前 $N$ 个输出坐标. 由 $\|(T-T_N)x\|^2=\sum_{n>N}|x_n|^2/n^2\le\|x\|^2/(N+1)^2$, 且取 $x=e_{N+1}$ 时达到等号, 得 $\|T-T_N\|=1/(N+1)$. 因此 $T$ 是有限秩算子的范数极限, 故紧. $Tx=0$ 逐坐标给出 $x=0$. 若 $Tx=\mu x$ 且 $x_k\ne0$, 则 $\mu=1/k$, 其余坐标只能为零. 反过来 $Te_k=e_k/k$, 故全部非零特征值是 $1/k$ ($k\ge1$), 相应特征空间是 $\operatorname{span}\{e_k\}$.

#### 习题 7.2 的解答

[[#习题 7.2|返回题目]]

**[主线]** 若总维数无限, 可选无限个正交的单位特征向量 $e_j$, 对应 $|\mu_j|\ge\varepsilon$. 同一特征空间内用正交化选取, 不同特征空间由自伴性自动正交. 当 $j\ne k$ 时, $\|Te_j-Te_k\|^2=|\mu_j|^2+|\mu_k|^2\ge2\varepsilon^2$, 所以像列没有收敛子列, 与紧性矛盾.

#### 习题 7.3 的解答

[[#习题 7.3|返回题目]]

**[主线]** 由[[特征函数正交性与广义Fourier级数#习题 4.5 的解答|习题 4.5 的解答]], 奇数项 $b_n=8/(\pi n^3)$, 偶数项为零. 又 $c_n=\sqrt{\pi/2}\,b_n$, $\int_0^\pi x^2(\pi-x)^2\,dx=\pi^5/30$. 由 Parseval 恒等式得

$$
\frac{\pi^5}{30}=\frac\pi2\frac{64}{\pi^2}\sum_{\substack{n\ge1\\ n\text{ 为奇数}}}\frac1{n^6},\qquad
\sum_{\substack{n\ge1\\ n\text{ 为奇数}}}\frac1{n^6}=\frac{\pi^6}{960}.
$$

设 $S=\sum_{n\ge1}n^{-6}$, 偶数项之和为 $2^{-6}S$, 所以 $(1-2^{-6})S=\pi^6/960$, 即 $S=\pi^6/945$.

#### 习题 7.4 的解答

[[#习题 7.4|返回题目]]

**[主线]** 对 $f\in D(A)$,

$$
\|f-f_N\|_A^2=\sum_{n>N}(1+\lambda_n^2)|c_n|^2\longrightarrow0.
$$

若只知 $f\in H$, 则 $\sum_n|c_n|^2<\infty$, 但乘上权 $\lambda_n^2$ 后未必仍收敛. 例如 $[0,\pi]$ 上 $-u''$ 的 Dirichlet 问题取 $c_n=1/n$, 则 $f=\sum_n c_ne_n\in L^2$, 而 $\lambda_n=n^2$ 给出 $\sum_n\lambda_n^2|c_n|^2=\sum_n n^2=\infty$. 逐项作用 $A$ 所得级数不在 $L^2$ 中收敛.

#### 习题 7.5 的解答

[[#习题 7.5|返回题目]]

**[拓展]** 两次分部积分, 利用 $f$ 在两端为零及正弦在两端为零, 得

$$
b_n=-\frac2{\pi n^2}\int_0^\pi f''(x)\sin(nx)\,dx,
\qquad |b_n|\le\frac{2\|f''\|_{L^1}}{\pi n^2}.
$$

Weierstrass 一致收敛判别法给出绝对一致收敛到某连续 $g$. 完备性又给出 $L^2$ 收敛到 $f$, 故 $g=f$ 几乎处处. 两者连续, 所以在闭区间上处处相等.

#### 习题 7.6 的解答

[[#习题 7.6|返回题目]]

**[主线]** 把方程写成 $-u''=(\lambda+\alpha)u$, 乘以 $\bar u$ 分部积分得 $\int_0^\pi|u'|^2\,dx=(\lambda+\alpha)\int_0^\pi|u|^2\,dx$. 非零解要求 $\lambda+\alpha>0$: 若小于零则与上式矛盾, 若等于零则 $u$ 为常数且两端为零. 令 $\mu=\sqrt{\lambda+\alpha}>0$, 左端条件给出 $u=C\sin(\mu x)$, 右端条件给出 $\mu=1,2,\ldots$. 因此全部特征值和一组相应的特征函数为

$$
\lambda_n=n^2-\alpha,\qquad u_n(x)=\sin(nx),\qquad n\ge1.
$$

这已经是从最低特征值开始的严格递增排序. $\lambda_n<0$ 等价于 $n^2<\alpha$.

若 $\alpha\le0$, 没有负特征值或零特征值. 若 $\alpha=m^2$, $m\ge1$ 为整数, 则有 $m-1$ 个负特征值, 且只有 $\lambda_m=0$. 若 $m^2<\alpha<(m+1)^2$, $m\ge0$ 为整数, 则有 $m$ 个负特征值, 没有零特征值. 特别地, $0<\alpha<1$ 时全部特征值仍为正.

与 $\alpha=0$ 相比, 全部特征值都平移了 $-\alpha$, 次序和本征函数不变. $u_n$ 的内部零点恰为 $j\pi/n$, $1\le j\le n-1$, 始终有 $n-1$ 个, 与[[#^dirichlet-oscillation|第 7.4 节的振荡定理]]一致; 经过零值时不重新编号.

## 相关链接

**谱排序的用途.** [[正则Sturm-Liouville问题#1.3.2 例子|常系数的精确谱]] · [[特征值渐近与Weyl公式#^counting|按重数计数]] · [[边界条件与Krein模型#^krein-spectrum-table|仿射模态的重数]]

**怎样换一组完备系.** [[从L2展开到能量空间#^energy-domain-id|能量范数下的展开]] · [[右定算子与左定空间#^scale-properties|加权后的本征系]] · [[正交多项式与Krein-Sobolev系#^poly-legendre|由正弦基证明多项式稠密]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[Green函数预解式与紧性|上一章]]
- [[特征值的变分刻画与单调性|下一章]]

## 跨主题参照

- [[数学物理方程/讲义/初边值问题的分离变量法#4. Fourier 正弦系数：函数空间中的正交投影|初边值问题的分离变量法]]。看特征函数坐标如何在热方程中产生逐模指数衰减。
