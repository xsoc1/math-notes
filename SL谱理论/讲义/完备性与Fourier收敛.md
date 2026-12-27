---
title: "紧自伴谱定理与特征函数完备性"
date: '2026-12-27'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- SL 完备性
- 特征函数完备性
- Fourier 收敛
stage_type: lecture
status: self-reviewed
prerequisites:
- '[[Green函数预解式与紧性]]'
lecture_chapter: 7
optional_reading:
  - "[[完备性与Fourier收敛#^compact-review|7.1–7.2 紧自伴谱定理的证明]]"
---

# 第 7 章 紧自伴谱定理与特征函数完备性

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 从一个实预解算子的谱分解读出正则 SL 算子的谱和定义域, 估计预解展开的误差, 再把 Dirichlet 谱序号同零点数对应起来.
>
> **基本问题.** 在特征值附近解 $(A-zI)u=f$ 时, 哪些模态会被放大? 截断级数后, 函数和方程的误差是否一起变小?

先看[[Green函数预解式与紧性#^neumann-kernel|例 6.2]]中的 Neumann 问题 $-u''+\varepsilon u=1$, $\varepsilon>0$. 解 $u=1/\varepsilon$ 随 $\varepsilon\downarrow0$ 发散. 若将右端换成平均值为零的函数, 解还会这样增长吗? 关键在于分出常数模态.

主线从[[#^sl-spectral|定理 7.2]]读起. 取 $\zeta$ 低于型下界, 由[[Green函数预解式与紧性#^resolvent-compact-positive|定理 6.3]], 分离问题的 $T=(A-\zeta I)^{-1}$ 紧, 自伴且单射. 由[[#^compact-spectral|定理 7.1]], 非零特征值的各个特征空间的公共正交补为 $\ker T=\{0\}$. 前两节选读, 也给出谱截断的误差.

## 7.1 * 自伴算子范数与极值特征向量

^compact-review

> [!note] 引理 7.1. 自伴算子的范数由二次型决定

^quadratic-norm

设 $T$ 是 Hilbert 空间 $H$ 上的有界自伴算子. 则

$$
\|T\|=\sup_{\|u\|=1}|(Tu,u)|.
\tag{7.1}
$$

^selfadjoint-norm

当 $H=\{0\}$ 时约定右端为零.

**证明.**

记右端为 $M$, 则 $M\le\|T\|$. 对 $Tu\ne0$ 的单位向量 $u$, 取 $v=Tu/\|Tu\|$. 由自伴性,

$$
\begin{aligned}
4\|Tu\|&=(T(u+v),u+v)\\
&\quad-(T(u-v),u-v)\\
&\le M(\|u+v\|^2+\|u-v\|^2)\\
&=4M.
\end{aligned}
$$

故 $\|T\|\le M$. $\square$

> [!note] 引理 7.2. 非零紧自伴算子有极值特征向量

^extreme-eigenvector

若 $T\ne0$ 紧且自伴, 则存在单位向量 $e$ 和实数 $\mu$ 使 $Te=\mu e$, $|\mu|=\|T\|$.

**证明.**

由式 [[#^selfadjoint-norm|(7.1)]] 及 $(Tu,u)$ 的实性, 可取单位向量列, 必要时取子列, 使 $(Tu_j,u_j)\to\mu$, $|\mu|=\|T\|$. 于是

$$
\|Tu_j-\mu u_j\|^2\le 2\mu^2-2\mu(Tu_j,u_j)\longrightarrow0.
$$

紧性使 $Tu_j$ 有收敛子列. 因 $\mu\ne0$, 相应的 $u_j$ 收敛到单位向量 $e$, 且 $Te=\mu e$. $\square$

## 7.2 * 紧自伴谱分解与截断误差

^compact-truncation

> [!note] 定理 7.1. 紧自伴谱分解

^compact-spectral

设 $T$ 是 Hilbert 空间 $H$ 上的紧自伴算子. 则有有限或可数无穷的正交规范系 $(e_n)$ (允许空系), 满足 $Te_n=\mu_ne_n$, $\mu_n\in\mathbb R\setminus\{0\}$, 且

$$
\begin{gathered}
H=\ker T\oplus\overline{\operatorname{span}\{e_n\}},\\
Tf=\sum_n\mu_n(f,e_n)e_n\;(f\in H).
\end{gathered}
\tag{7.2}
$$

^compact-decomposition

每个非零特征值的重数有限. 将它们按重数列出, 使 $s_n=|\mu_n|$ 不增; 若只有有限项, 则在 $(s_n)$ 末尾补零. 令 $P_N$ 为到前 $N$ 个向量的线性包的正交投影 (不足 $N$ 个时全取, $P_0=0$). 则

$$
\|T-TP_N\|=s_{N+1}\longrightarrow0.
$$

**证明.**

从 $P_0=0$ 开始. 选出前 $N$ 个向量后, 由 $(Tf,e_j)=(f,Te_j)$ 知 $H_N=(I-P_N)H$ 对 $T$ 不变. 限制 $T|_{H_N}$ 仍紧且自伴. 若它为零, 则 $TP_N=T$, 过程终止. 否则用[[#^extreme-eigenvector|引理 7.2]]取单位特征向量 $e_{N+1}\in H_N$, 使

$$
|\mu_{N+1}|=\|T|_{H_N}\|=\|T-TP_N\|.
$$

这里 $I-P_N$ 把单位球映满 $H_N$ 的单位球. 因 $H_N$ 逐步缩小, $s_n$ 不增. 若 $s_n\downarrow s>0$, 则 $j\ne k$ 时 $\|Te_j-Te_k\|^2=s_j^2+s_k^2\ge2s^2$, 与紧性矛盾.

故 $TP_N\to T$ 于算子范数, 得到 $Tf$ 的展开. 若 $f\perp e_n$ 对所有 $n$ 成立, 则 $Tf=0$; 反之, $Tf=0$ 给出 $\mu_n(f,e_n)=(Tf,e_n)=0$. 由[[特征函数正交性与广义Fourier级数#^orthogonal-projection|定理 4.2]]得式 [[#^compact-decomposition|(7.2)]] 的正交分解. 若 $Tf=\mu f$, $\mu\ne0$, 则 $f=\mu^{-1}Tf$ 属于上述闭线性包. 由 $(\mu-\mu_n)(f,e_n)=0$ 知展开中只剩 $\mu_n=\mu$ 的有限项. $\square$

> [!example] 例 7.1. 两个模相同的特征值

^affine-sign-truncation

在式 [[特征函数正交性与广义Fourier级数#^projection-affine-example|(4.1)]] 中改一个符号, 令 $Tf=\ell_0(f)\,1-\ell_1(f)x$. 则 $T1=1$, $Tx=-x$, $\ker T=\operatorname{span}\{1,x\}^\perp$. $T$ 是两个正交投影之差, 有限秩且自伴. 只留一项时误差仍为 $1$; 两项全取时误差为零, 尽管 $1,x$ 在 $L^2(-1,1)$ 中并不完备.

把截断用在预解算子上, 哪个被舍去的模态决定误差? [[#^spectral-pole|命题 7.1]]还将处理非实的预解点.

### 7.2.1 自检: 紧性与特征值的重数

^compact-exercises

##### 习题 7.1

[[#习题 7.1 的解答|查看解答]]

**[基础]** 在 $\ell^2$ 上定义两个对角算子 $T,S$:

$$
\begin{gathered}
(Tx)_n=\frac{x_n}{n},\\
(Sx)_{2n-1}=\frac{x_{2n-1}}{n},\\
(Sx)_{2n}=x_{2n}\\
(n\ge1).
\end{gathered}
$$

证明 $T$ 紧, 求 $\ker T$ 与 $\sigma(T)$, 并写出全部特征值及相应的特征空间. 把 $T$ 换成 $S$, 核与谱是否改变? 比较特征值 $1$ 的重数, 判断 $S$ 是否紧.

## 7.3 SL 完备性, 谱与算子域

> [!note] 定理 7.2. 正则 SL 谱定理

^sl-spectral

对[[Green函数预解式与紧性#^sl-self-adjoint|正则分离问题]]及[[Green函数预解式与紧性#^coupled-resolvent|周期或反周期问题]], $A$ 在 $H=L^2_r(a,b)$ 中有完备正交规范特征函数系 $(e_n)_{n\ge1}$. 特征值按重数排列为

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
\begin{gathered}
D(A)=\bigl\{f\in H:\\
\sum_{n=1}^\infty\lambda_n^2|c_n|^2<\infty\bigr\},\\
Af=\sum_{n=1}^\infty\lambda_nc_ne_n.
\end{gathered}
\tag{7.4}
$$

^spectral-domain

**证明.**

取实数 $\zeta$ 低于相应的型下界. 无论是[[Green函数预解式与紧性#^sl-self-adjoint|分离条件]]还是[[Green函数预解式与紧性#^coupled-resolvent|周期或反周期条件]], $T=(A-\zeta I)^{-1}$ 都紧且单射. 对 $u=Tf$, $v=Tg$, 由 $A$ 对称和 $\zeta$ 实,

$$
(Tf,g)_r=(u,(A-\zeta I)v)_r=((A-\zeta I)u,v)_r=(f,Tg)_r.
$$

故 $T$ 自伴. 取 $g=f\ne0$, 型下界又给出 $(Tf,f)_r=\mathfrak q[u]-\zeta\|u\|_r^2>0$.

由[[#^compact-spectral|紧自伴谱定理]], 残留的正交补是 $\ker T=\{0\}$. 按[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|完备性判据]], 所得的 $e_n$ 构成 $H$ 的正交规范基. 又因 $H$ 无限维, 基向量有无穷多个. 相应的特征值 $\mu_n=(Te_n,e_n)_r$ 都为正, 依次排成 $\mu_n\downarrow0$.

由 $e_n=\mu_n^{-1}Te_n$ 可知 $e_n\in D(A)$. 对 $Te_n=\mu_ne_n$ 两边作用 $A-\zeta I$, 得

$$
Ae_n=(\zeta+\mu_n^{-1})e_n.
$$

反过来, 若 $Ae=\lambda e$ 且 $e\ne0$, 则 $\lambda\ne\zeta$ 且 $Te=(\lambda-\zeta)^{-1}e$. 因而两个算子的相应特征空间相同, $\lambda_n=\zeta+1/\mu_n$ 给出 [[#^sl-spectrum|(7.3)]] 的排序. 这里 $H^2$ 特征函数是经典解: $e,e'$ 连续, 而 $e''=((q-\lambda r)e-p'e')/p$ 也有连续代表. 所以分离情形可用[[特征函数正交性与广义Fourier级数#^sl-simple-separated|单重性定理]]. 展开式和 Parseval 恒等式由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|正交规范基的性质]]得到.

若 $f\in D(A)$, 则 $(Af,e_n)_r=(f,Ae_n)_r=\lambda_nc_n$, 这里用到了 $\lambda_n$ 为实数. 对 $Af$ 用 Parseval 恒等式, 即得 [[#^spectral-domain|(7.4)]] 中的必要条件和作用公式.

反过来, 设 $\sum_n\lambda_n^2|c_n|^2<\infty$. 有限和 $f_N=\sum_{n=1}^Nc_ne_n$ 属于 $D(A)$ 且在 $H$ 中收敛到 $f$. 同时 $Af_N=\sum_{n=1}^N\lambda_nc_ne_n$ 在 $H$ 中是 Cauchy 列, 记极限为 $g$. 由[[自伴边界条件与Hilbert空间框架#^elliptic-closed|算子的闭性]], $f\in D(A)$ 且 $Af=g$. $\square$

> [!note] 推论 7.1. 预解集与预解算子的范数

^resolvent-distance

$\sigma(A)=\{\lambda_n:n\ge1\}$. 对不等于任何特征值的 $z\in\mathbb C$,

$$
R_zf=\sum_{n=1}^\infty\frac{c_n}{\lambda_n-z}e_n.
\tag{7.5}
$$

^spectral-resolvent

并且 $\|R_z\|_{H\to H}=1/\operatorname{dist}(z,\sigma(A))$.

**证明.**

固定 $z\notin\{\lambda_n\}$. 因 $\lambda_n\to+\infty$, 有 $d=\min_n|\lambda_n-z|>0$. 记 [[#^spectral-resolvent|(7.5)]] 右端为 $u$. 由 Parseval 恒等式, $\|u\|_r\le d^{-1}\|f\|_r$. 又因 $|\lambda_n/(\lambda_n-z)|\le1+|z|/d$, 由 [[#^spectral-domain|(7.4)]] 知 $u\in D(A)$. 逐项相乘得到 $(A-zI)u=f$, 且每个系数都由 $f$ 唯一确定. 因此 $z\in\rho(A)$. 反之, 每个 $\lambda_n$ 都使 $A-\lambda_n I$ 有非零核. 在达到最小距离的指标 $j$ 取 $f=e_j$, 上面的范数估计就取等号. $\square$

这里要分清两个谱. 由 [[#^spectral-resolvent|(7.5)]], $R_z$ 的对角元趋于零, 故

$$
\sigma(R_z)=\{0\}\cup\{(\lambda_n-z)^{-1}:n\ge1\}.
$$

事实上, 在这个闭集之外, 到所有对角元的距离有正下界, 逐项求逆就得到有界逆. 零不是 $R_z$ 的特征值, 却是谱点: 若有有界逆, 就与 $\|R_ze_n\|_r\to0$ 矛盾. $R_z$ 的值域 $D(A)$ 稠密, 却不等于 $H$, 否则由有界逆定理又会得到有界逆.

> [!note] 定义 7.1. 谱投影与按项截断

^sl-projection

对 $\Delta\subset\mathbb R$, 记 $\Pi_\Delta$ 为到特征值落在 $\Delta$ 中的全部特征函数的闭线性包的正交投影. 另记 $P_N$ 为只取前 $N$ 项的投影, $P_0=0$. 即

$$
\Pi_\Delta f=\sum_{\lambda_n\in\Delta}c_ne_n,\qquad
P_Nf=\sum_{n=1}^N c_ne_n.
$$

$\Pi_\Delta$ 保留或去掉整个特征空间, 不依赖于其中的基. 若 $\lambda_N<\lambda_{N+1}$, 则 $P_N=\Pi_{(-\infty,\lambda_N]}$. 若在重特征值中间截断, $P_N$ 就依赖于所选的基.

对每个 $f\in H$, 有 $P_Nf\to f$ 于 $H$, 即 $P_N$ 强收敛到 $I$. 但 $I-P_N$ 是非零正交投影, 所以 $\|I-P_N\|=1$. 若先解方程再截断, 情形就不同了.

> [!note] 命题 7.1. 预解展开的截断误差与谱投影

^spectral-pole

取 $z\in\rho(A)$, 令 $\delta_N(z)=\min_{n>N}|\lambda_n-z|$. 则

$$
\|(I-P_N)R_z\|_{H\to H}=\frac1{\delta_N(z)}\longrightarrow0.
$$

对任一特征值 $\lambda$, 设 $\gamma=\min_{\lambda_n\ne\lambda}|\lambda_n-\lambda|$. 当 $0<|z-\lambda|<\gamma$ 时,

$$
\|(\lambda-z)R_z-\Pi_{\{\lambda\}}\|_{H\to H}
\le\frac{|z-\lambda|}{\gamma-|z-\lambda|}.
$$

**证明.**

对角算子的范数是对角元模的上确界: 用 Parseval 恒等式得上界, 在各个 $e_n$ 上测试得下界. 由 [[#^spectral-resolvent|(7.5)]], 第一式只需在 $n>N$ 上取最大值. 第二式中, $\lambda$ 的整个特征空间上的分量恰好抵消, 其余分量的乘子为 $(\lambda-z)/(\lambda_n-z)$, 分母的模至少为 $\gamma-|z-\lambda|$. $\square$

第二式说明, 让 $z$ 从实轴上或复平面内趋近 $\lambda$, 都有 $(\lambda-z)R_z\to\Pi_{\{\lambda\}}$ 于算子范数. 这里的符号来自 $R_z=(A-zI)^{-1}$.

第一式中若 $z=\zeta<\lambda_1$, 最坏误差是 $1/(\lambda_{N+1}-\zeta)$, 由 $f=e_{N+1}$ 取到. [[谱逼近与最优子空间#^spectral-width|谱宽度定理 19.1]]还将比较同维数的不同试探空间. 对一般的 $z$, 最靠近它的被舍去的特征值未必是第 $N+1$ 个.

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

例如在 $(0,\pi)$ 上取 Dirichlet 条件, 只保留第一项. 若 $z=9+i\varepsilon$, $\varepsilon>0$, 离 $z$ 最近的是第三个特征值 $9$. 由[[#^spectral-pole|截断误差公式]], 最大误差为 $1/\varepsilon$, 由 $f=e_3$ 而非 $e_2$ 取到.

再回到开头的 Neumann 问题. 记 $m=\ell^{-1}\int_a^b f(x)\,dx$, 则 $\Pi_{\{0\}}f=m$ (常数函数). 由 [[#^spectral-resolvent|(7.5)]],

$$
R_{-\varepsilon}f=\frac m\varepsilon+R_{-\varepsilon}(f-m),\qquad
\|R_{-\varepsilon}(f-m)\|_2\le\frac{\|f-m\|_2}{(\pi/\ell)^2+\varepsilon}.
$$

所以解保持有界当且仅当 $m=0$. 此时令 $\varepsilon\downarrow0$, 在各个非零模态上把乘子换成 $1/\lambda_n$ 的误差至多为 $\varepsilon/\lambda_2^2$. 由 [[#^spectral-domain|(7.4)]], 极限是 $-u''=f$ 的唯一零均值 Neumann 解. 若 $m\ne0$, 对方程积分就知道零参数下无解.

![[fig_spectrum.svg|490]]

**图 7.1.** 正则分离问题的谱示意. 图中间距仅为示意. 在[[特征值渐近与Weyl公式#^eq-positivity|第 9 章的假设 (A)]]下, 特征值的增长速度由[[特征值渐近与Weyl公式#^eq-weyl-count|Weyl 公式]]给出.

## 7.4 从谱序号到 Dirichlet 零点数

在[[自伴边界条件与Hilbert空间框架#^regular-coefficients|正则系数条件]]下, 两端取 Dirichlet 条件. 由[[Sturm比较定理与零点交错#3.1.1 零点的简单性|零点的简单性和孤立性]], 非零实解在闭区间内只有有限个零点. 要证明第 $n$ 个实本征函数恰有 $n-1$ 个内部零点, 还须把右端相位同从最低特征值起算的谱序号对应起来.

对每个 $\lambda\in\mathbb R$, 取同一组初值确定实解

$$
-(pu')'+qu=\lambda ru,\qquad u(a,\lambda)=0,\quad p(a)u'(a,\lambda)=1.
\tag{7.6}
$$

^dirichlet-shooting

写 $v=pu'$, 则 $u'=v/p$, $v'=(q-\lambda r)u$. 由初值唯一性, 向量 $(v,u)$ 处处非零. 令

$$
u=\rho\sin\theta,\qquad v=\rho\cos\theta,\qquad
\rho=(u^2+v^2)^{1/2}>0,\quad\theta(a,\lambda)=0,
$$

沿区间连续选取辐角 $\theta$. 推导[[Liouville标准形#^prufer-phase|标准形的相位方程]]时, 横纵坐标取 $(\varphi',\varphi)$, 撇号表示对 $s$ 求导. 这里用原变量 $x$, 取 $(pu',u)$ 为横纵坐标, 振幅 $\rho$ 是这个向量的长度. 不必先作 Liouville 变换.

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

写成一阶系统

$$
Y' = M(x,\lambda)Y,\qquad Y=\binom{u}{v},\qquad
M(x,\lambda)=\begin{pmatrix}0&p^{-1}\\q-\lambda r&0\end{pmatrix}.
$$

在任意紧的 $\lambda$ 区间上, $M,\partial_\lambda M$ 连续有界, 初值 $(0,1)^{\mathsf T}$ 固定, 故 $\|Y(x)\|\le e^{(b-a)\sup\|M\|}$. 由[[Liouville标准形#^ode-parameter-dependence|参数变分引理 2.1]], $Y$ 关于 $\lambda$ 连续可微. 记 $U=\partial_\lambda u$, $V=\partial_\lambda v$, 则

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

右端相位还给出谱展开所需的归一化因子. 记 $u_n=u(\cdot,\lambda_n)$ 为[[#^dirichlet-shooting|初值固定的解]], $v_n=pu_n'$. 在 [[#^dirichlet-phase-lambda|(7.8)]] 中取 $x=b$, 因 $u_n(b)=0$ 而 $v_n(b)\ne0$, 得

$$
\|u_n\|_r^2=v_n(b)^2\,\partial_\lambda\theta(b,\lambda_n).
$$

所以右端相位的值确定谱序号, 它对参数的导数与端点通量一起确定单位本征函数 $e_n=u_n/\|u_n\|_r$. 在[[谱逼近与最优子空间#^nodal-recovery|第 19 章的能量球恢复问题]]中, 第 $M+1$ 个振型的 $M$ 个内部零点还将给出最佳测点.

> [!example] 例 7.3. 负特征值与零特征值也按同一次序计数

在 $[0,\pi]$ 上取 $p=r=1$, $q=-4$ 和两端 Dirichlet 条件, 则 $\lambda_n=n^2-4$, 可取本征函数 $\sin(nx)$. $\lambda_1=-3$ 时无内部零点, $\lambda_2=0$ 时恰有一个. 排序从最低特征值开始, 经过零时不重新编号. 本例有 $\lambda_n+Q=n^2>0$, 而上面的振荡定理并不要求这一正性条件.

若实值有限和在 $C^1[a,b]$ 中收敛到实本征函数, 且每个有限和都满足两端零值条件, [[Sturm比较定理与零点交错#习题 3.2|简单零点的稳定性 (习题 3.2)]] 保证内部零点数最终相同.

这里的实值条件不可省略. 例如 $\sin(2x)+i k^{-1}\sin x$ 在 $C^1[0,\pi]$ 中趋于 $\sin(2x)$, 两端也都为零, 但虚部在开区间内恒正, 因而没有内部零点. 回到实正弦展开, 哪种范数能同时控制函数和一阶导数的一致收敛? [[右定算子与左定空间#习题 11.6|习题 11.6]] 用正弦展开给出临界阶的反例.

## 7.5 范数收敛, 端点与一致收敛

> [!note] 定义 7.2. 部分和的积分核

^projection-kernel

对[[#^sl-projection|按项截断]]所得的部分和 $S_N=P_Nf$, 记

$$
K_N(x,t)=\sum_{n=1}^N e_n(x)\overline{e_n(t)},\qquad
S_N(x)=\int_a^b K_N(x,t)f(t)r(t)\,dt.
$$

这里 $S_N$ 取连续代表, 而 $f\in H$ 本身只确定到几乎处处相等.

$S_N\to f$ 于 $H$ 时, 在一个固定内点 $x$ 处, 连数列 $(S_N(x))$ 有界也未必能保证. 事实上, 泛函 $f\mapsto S_N(x)$ 在 $H$ 中的[[特征函数正交性与广义Fourier级数#^riesz-representation|表示向量]]是 $K_N(\cdot,x)$, 所以

$$
\sup_{\|f\|_r\le1}|S_N(x)|^2
=\|K_N(\cdot,x)\|_r^2
=\sum_{n=1}^N|e_n(x)|^2=K_N(x,x).
$$

在 $(0,\pi)$ 的[[#^sine-cosine-bases|正弦基]]下取 $x=\pi/2$, 每个奇数项贡献 $2/\pi$, 偶数项为零. 泛函范数无界, 故由一致有界原理, 存在同一个 $f\in L^2$ 使 $\sup_N|S_N(\pi/2)|=\infty$. 改动 $f$ 在该点的值也无济于事.

同一计算还说明一个点值约束在闭包中会怎样变化. 记 $x_0=\pi/2$, $D$ 为有限正弦和构成的空间. 对每个 $N\ge1$,

$$
v_N=\frac{K_N(\cdot,x_0)}{K_N(x_0,x_0)}\in D,\qquad
v_N(x_0)=1,\qquad \|v_N\|_2^2=\frac1{K_N(x_0,x_0)}\to0.
$$

故 $u\mapsto u(x_0)$ 在 $D$ 上关于 $L^2$ 范数无界. 由[[特征函数正交性与广义Fourier级数#^kernel-dichotomy|单泛函闭包定理]], 满足 $u(x_0)=0$ 的有限正弦和仍在 $L^2$ 中稠密. [[特征值的变分刻画与单调性#^projection-point-error|命题 8.1]] 将在能量单位球上重新计算同一点的误差.

> [!note] 定理 7.4. 算子域上的一致收敛

^sl-graph-convergence

若 $f\in D(A)$, 则 $S_N=\sum_{n=1}^N(f,e_n)_re_n$ 在 $H^2$ 中收敛到 $f$. 因而 $S_N,S_N'$ 在 $[a,b]$ 上分别一致收敛到连续代表 $f,f'$.

**证明.**

由 [[#^spectral-domain|(7.4)]] 和 Parseval 恒等式,

$$
\|f-S_N\|_A^2=\|f-S_N\|_r^2+\|A(f-S_N)\|_r^2
=\sum_{n>N}(1+\lambda_n^2)|c_n|^2\longrightarrow0.
$$

由[[自伴边界条件与Hilbert空间框架#^graph-h2|图范数估计]], $S_N\to f$ 于 $H^2$. 所以 $f-S_N$ 和 $f'-S_N'$ 都在 $H^1$ 中趋于零. 分别用[[自伴边界条件与Hilbert空间框架#^sobolev-compact|一维连续嵌入]]即得一致收敛. $\square$

固定 $z\in\rho(A)$. 将这个定理用于 $u=R_zf$, 对每个固定的 $f\in H$, $P_Nu$ 在图范数下收敛到 $u$. 若要求对所有 $\|f\|_r\le1$ 一致, 则由 [[#^spectral-domain|(7.4)]] 和 [[#^spectral-resolvent|(7.5)]] 得

$$
\sup_{\|f\|_r\le1}\|u-P_Nu\|_A
=\sup_{n>N}\frac{\sqrt{1+\lambda_n^2}}{|\lambda_n-z|}\longrightarrow1.
$$

这里用 Parseval 恒等式求上界, 再依次取 $f=e_n$ 求下界. 原因也可从方程看出: $(A-zI)P_Nu=P_Nf$, 故残量是 $(I-P_N)f$. 对 $f=e_{N+1}$, 截断误差在 $H$ 中只有 $1/|\lambda_{N+1}-z|$, 残量的范数却始终等于 $1$.

> [!note] 注 7.1. 较弱假设下的逐点展开另需证明

即使 $f$ 逐段光滑, 单靠 $L^2_r$ 完备性也推不出逐点展开. 若 $f$ 属于型域, 则由[[特征值的变分刻画与单调性#^form-parseval|型 Parseval 恒等式]]得 $H^1$ 收敛, 进而有[[特征值的变分刻画与单调性#^form-absolute|函数级数的绝对一致收敛]]. 导数级数只保证在 $L^2$ 中收敛.

> [!example] 例 7.4. 常数的正弦展开与端点

代入[[特征函数正交性与广义Fourier级数#^sine-coefficients|常数函数的正弦系数]], 由完备性和 Parseval 恒等式得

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

习题 [[#习题 7.2|7.2]] 的最优秩问题可与引理 [[谱逼近与最优子空间#^approx-width|19.1]] 对读.

##### 习题 7.2

[[#习题 7.2 的解答|查看解答]]

**[主线]** 设 $T$ 是 Hilbert 空间 $H$ 上的紧自伴算子, $\varepsilon>0$. 用有界线性算子 $R:H\to H$ 逼近 $T$. 证明: 要使 $\|T-R\|<\varepsilon$, $R$ 的最小秩等于 $T$ 在 $|\lambda|\ge\varepsilon$ 范围内的特征值个数 (按重数计). 若改为 $\|T-R\|\le\varepsilon$ 呢? 取 $H=\ell^2$, $(Tx)_n=x_n/n$ ($n\ge1$), 算出这两个最小秩. 反过来, 给定非负整数 $M$, 对任一紧自伴算子 $T$ 求 $\operatorname{rank}R\le M$ 时的最小误差.

##### 习题 7.3

[[#习题 7.3 的解答|查看解答]]

**[主线]** 已知[[特征函数正交性与广义Fourier级数#习题 4.5|习题 4.5]]中 $f(x)=x(\pi-x)$ 的正弦系数为

$$
\begin{gathered}
b_n=\frac2\pi\int_0^\pi f(x)\sin(nx)\,dx\\
=\frac{4(1-(-1)^n)}{\pi n^3},\qquad n\ge1.
\end{gathered}
$$

用 Parseval 恒等式求 $\sum_{n\ge1}n^{-6}$.

##### 习题 7.4

[[#习题 7.4 的解答|查看解答]]

**[主线]** 在 $(0,\pi)$ 上取 Dirichlet 算子 $A=-d^2/dx^2$, $e_n=\sqrt{2/\pi}\sin nx$. 令 $f_N=\sum_{n=1}^N n^{-5/2}e_n$. 证明 $f_N$ 在 $C^1[0,\pi]$ 中收敛. 估计 $\|Af_N\|_2$ 的增长阶, 判断极限是否属于 $D(A)$. 将指数 $5/2$ 换成 $p>2$ 时, 哪些 $p$ 能给出图范数收敛?

##### 习题 7.5

[[#习题 7.5 的解答|查看解答]]

**[拓展]** 若 $f\in C^2[0,\pi]$, $f(0)=f(\pi)=0$, 证明正弦系数满足 $|b_n|\le C/n^2$, 并据此证明正弦级数绝对且一致收敛到 $f$.

##### 习题 7.6

[[#习题 7.6 的解答|查看解答]]

**[主线]** 在 $(0,\pi)$ 上研究 $-u''-\alpha u=\lambda u$, $u(0)=u(\pi)=0$, $\alpha\in\mathbb R$. 求全部特征值, 从最低特征值开始编号, 并确定负特征值与零特征值的个数. 结合[[#^dirichlet-oscillation|第 7.4 节]], 解释为什么改变 $\alpha$ 不影响第 $n$ 个本征函数的内部零点数.

## 本章小结

由紧自伴预解算子的单射性得到本征系的完备性. 预解展开按算子范数收敛, 方程残量却只对每个固定的右端趋于零. 一般 $L^2_r$ 函数的展开可在内点发散, 而 $f\in D(A)$ 的展开连同一阶导数都一致收敛.

从最低特征值数起, Dirichlet 问题在 $\lambda_n$ 处的右端相位是 $n\pi$, 第 $n$ 个实本征函数有 $n-1$ 个内部零点. 一般实分离条件见推论 [[特征值渐近与Weyl公式#^separated-oscillation|9.5]].

## 标准参考与延伸阅读

紧算子谱理论见 [[Zettl参考映射#^src-teschl-quantum|Teschl 的量子力学教材]] (2009 版) §6.2; 振荡定理见其[[Zettl参考映射#^src-teschl-ode|常微分方程教材]] §5.5, 定理 5.17 (由 $E_0$ 编号). 两书的版本见 [[Zettl参考映射#主要参考文献与经典著作|主要参考书]].

## 习题解答

#### 习题 7.1 的解答

[[#习题 7.1|返回题目]]

**[基础]** 记 $(e_n)$ 为 $\ell^2$ 的标准正交规范基. 两个算子的对角元都在 $(0,1]$ 中, 故它们有界且自伴, $\ker T=\ker S=\{0\}$. 令 $T_N$ 只保留 $T$ 的前 $N$ 个输出坐标. 由

$$
\|(T-T_N)x\|^2=\sum_{n>N}\frac{|x_n|^2}{n^2}\le\frac{\|x\|^2}{(N+1)^2},
$$

且取 $x=e_{N+1}$ 时达到等号, 得 $\|T-T_N\|=1/(N+1)$. 因此 $T$ 是有限秩算子的范数极限, 故紧.

若 $Tx=\mu x$ 且 $x_k\ne0$, 则 $\mu=1/k$, 其余坐标只能为零. 反过来 $Te_k=e_k/k$, 故全部非零特征值是 $1/k$ ($k\ge1$), 相应特征空间是 $\operatorname{span}\{e_k\}$. 又 $Se_{2k-1}=e_{2k-1}/k$. 由于谱是闭集, 两个算子的谱都包含 $F=\{0\}\cup\{1/k:k=1,2,\ldots\}$. 若 $z\in\mathbb C\setminus F$, 则 $T-zI$ 和 $S-zI$ 的对角元的模都不小于 $\operatorname{dist}(z,F)>0$, 逐坐标求逆得到有界逆. 故 $\sigma(T)=\sigma(S)=F$, 但 $0$ 对两者都不是特征值.

特征值 $1$ 对 $T$ 是单重的, 对 $S$ 的特征空间却由 $e_1$ 和全部 $e_{2k}$ ($k\ge1$) 的闭线性包给出. 特别地, $Se_{2k}=e_{2k}$. 这些像两两相距 $\sqrt{2}$, 没有收敛子列, 故 $S$ 不紧.

#### 习题 7.2 的解答

[[#习题 7.2|返回题目]]

**[主线]** 先固定秩的上界 $M$. 由[[#^compact-spectral|紧自伴谱定理 7.1]], 可取 $(\ker T)^\perp$ 的正交规范基 $(e_j)$, 使 $Te_j=\mu_je_j$, $s_j=|\mu_j|$ 不增. 若只有有限项, 则在 $(s_j)$ 末尾补零. 令 $P_M$ 为到前 $M$ 个基向量的线性包的正交投影 (不足 $M$ 个时全取, $P_0=0$). 则 $TP_M$ 的秩至多为 $M$, 余项中各乘子的模都不超过 $s_{M+1}$, 由 Parseval 恒等式得 $\|T-TP_M\|\le s_{M+1}$. 若 $s_{M+1}=0$, 则 $TP_M=T$. 否则对任一秩至多为 $M$ 的 $R$, 它在 $\operatorname{span}\{e_1,\ldots,e_{M+1}\}$ 上的限制必有非零核. 在核中取单位向量 $u$, 则

$$
\begin{gathered}
\|(T-R)u\|^2=\|Tu\|^2\\
=\sum_{j=1}^{M+1}s_j^2|(u,e_j)|^2\ge s_{M+1}^2.
\end{gathered}
$$

故最小误差恰为 $s_{M+1}$, 即[[谱逼近与最优子空间#^approx-number|定义 19.2]]中的 $a_{M+1}(T)$.

因 $s_j\downarrow0$, 使 $s_{M+1}<\varepsilon$ 的最小 $M$ 是满足 $s_j\ge\varepsilon$ 的指标个数; 要求 $s_{M+1}\le\varepsilon$ 则只计 $s_j>\varepsilon$ 的项.

对 $\ell^2$ 上的 $(Tx)_n=x_n/n$, 对角元为实数, 截断到前 $M$ 项的误差为 $\sup_{j>M}1/j=1/(M+1)\to0$, 故 $T$ 紧且自伴. 此时 $s_j=1/j$, 两个最小秩分别为 $\lfloor1/\varepsilon\rfloor$ 和 $\lceil1/\varepsilon\rceil-1$. 特别地, 当 $\varepsilon=1/k$ ($k$ 为正整数) 时, 两者分别为 $k$ 和 $k-1$.

#### 习题 7.3 的解答

[[#习题 7.3|返回题目]]

**[主线]** 由题给公式, 奇数项 $b_n=8/(\pi n^3)$, 偶数项为零. 对[[#^sine-cosine-bases|例 7.2]]中的正交规范基 $e_n(x)=\sqrt{2/\pi}\sin(nx)$, 有 $c_n=(f,e_n)=\sqrt{\pi/2}\,b_n$. 由 $\int_0^\pi x^2(\pi-x)^2\,dx=\pi^5/30$ 和 Parseval 恒等式得

$$
\frac{\pi^5}{30}=\frac\pi2\frac{64}{\pi^2}\sum_{\substack{n\ge1\\ n\text{ 为奇数}}}\frac1{n^6},\qquad
\sum_{\substack{n\ge1\\ n\text{ 为奇数}}}\frac1{n^6}=\frac{\pi^6}{960}.
$$

设 $S=\sum_{n\ge1}n^{-6}$, 偶数项之和为 $2^{-6}S$, 所以 $(1-2^{-6})S=\pi^6/960$, 即 $S=\pi^6/945$.

#### 习题 7.4 的解答

[[#习题 7.4|返回题目]]

**[主线]** 当 $p>2$ 时, 函数项和导数项的上确界范数分别不超过 $\sqrt{2/\pi}\,n^{-p}$ 和 $\sqrt{2/\pi}\,n^{1-p}$. 两列上界均可求和, 故部分和在 $C^1$ 中收敛. 但

$$
\|Af_N\|_2^2=\sum_{n=1}^N n^{4-2p}.
$$

当 $p=5/2$ 时, 右边为 $\log N+O(1)$, 故 $\|Af_N\|_2\sim\sqrt{\log N}$. 由[[#^spectral-domain|谱系数域判据]], 极限不属于 $D(A)$. 一般地, 图范数收敛当且仅当 $4-2p<-1$, 即 $p>5/2$. 边界值和一阶导数都一致收敛, 仍不足以保证二阶导数在 $L^2$ 中收敛.

#### 习题 7.5 的解答

[[#习题 7.5|返回题目]]

**[拓展]** 两次分部积分, 利用 $f$ 在两端为零及正弦在两端为零, 得

$$
b_n=-\frac2{\pi n^2}\int_0^\pi f''(x)\sin(nx)\,dx,
\qquad |b_n|\le\frac{2\|f''\|_{L^1}}{\pi n^2}.
$$

Weierstrass 一致收敛判别法给出绝对一致收敛到某连续 $g$. [[#^sine-cosine-bases|正弦基的完备性]]又给出 $L^2$ 收敛到 $f$, 故 $g=f$ 几乎处处. 两者连续, 所以在闭区间上处处相等.

#### 习题 7.6 的解答

[[#习题 7.6|返回题目]]

**[主线]** 把方程写成 $-u''=(\lambda+\alpha)u$, 乘以 $\bar u$ 分部积分得 $\int_0^\pi|u'|^2\,dx=(\lambda+\alpha)\int_0^\pi|u|^2\,dx$. 非零解要求 $\lambda+\alpha>0$: 若小于零则与上式矛盾, 若等于零则 $u$ 为常数且两端为零. 令 $\mu=\sqrt{\lambda+\alpha}>0$, 左端条件给出 $u=C\sin(\mu x)$, 右端条件给出 $\mu=1,2,\ldots$. 因此全部特征值和一组相应的特征函数为

$$
\lambda_n=n^2-\alpha,\qquad u_n(x)=\sin(nx),\qquad n\ge1.
$$

这已经是从最低特征值开始的严格递增排序. $\lambda_n<0$ 等价于 $n^2<\alpha$.

若 $\alpha\le0$, 没有负特征值或零特征值. 若 $\alpha=m^2$, $m\ge1$ 为整数, 则有 $m-1$ 个负特征值, 且只有 $\lambda_m=0$. 若 $m^2<\alpha<(m+1)^2$, $m\ge0$ 为整数, 则有 $m$ 个负特征值, 没有零特征值. 特别地, $0<\alpha<1$ 时全部特征值仍为正.

与 $\alpha=0$ 相比, 全部特征值都平移了 $-\alpha$, 次序和本征函数不变. $u_n$ 的内部零点恰为 $j\pi/n$, $1\le j\le n-1$, 始终有 $n-1$ 个, 与[[#^dirichlet-oscillation|Dirichlet 振荡定理]]一致; 经过零值时不重新编号.

## 相关链接

**谱排序的用途.** [[正则Sturm-Liouville问题#1.3.2 例子|常系数的精确谱]] · [[特征值渐近与Weyl公式#^counting|按重数计数]] · [[边界条件与Krein模型#^krein-spectrum-table|仿射模态的重数]]

**怎样换一组完备系.** [[从L2展开到能量空间#^energy-domain-id|能量范数下的展开]] · [[右定算子与左定空间#^scale-properties|加权后的本征系]] · [[正交多项式与Krein-Sobolev系#^poly-legendre|由正弦基证明多项式稠密]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[Green函数预解式与紧性|上一章]]
- [[特征值的变分刻画与单调性|下一章]]

## 跨主题参照

- [[数学物理方程/讲义/初边值问题的分离变量法#4. Fourier 正弦系数：函数空间中的正交投影|初边值问题的分离变量法]]。看特征函数坐标如何在热方程中产生逐模指数衰减。
