---
title: "Krein 边界条件与移位模型"
date: '2026-12-29'
tags:
- SL
- spectral-theory
- sl-lecture
stage_type: lecture
status: audited
lecture_chapter: 12
prerequisites:
- '[[右定算子与左定空间]]'
---

# 第 12 章 Krein 边界条件与移位模型

> [!info] 阅读位置
> [[SL · 左定空间与完备性|左定空间与完备性]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 从最小域与仿射零解构造未移位的 Krein 实现. 求出移位后的谱和第一左定空间, 比较各非负自伴扩张的移位逆, 区分端点插值与正交投影.
>
> **基本问题.** 若要保留 $-f''=0$ 的全部解, 自伴边界条件还有多少选择? 先移位再求零解会给出同一个域吗?

## 12.1 先看两个仿射模态

^krein-zero-modes

在[[右定算子与左定空间#^legendre-scale|Legendre 模型 (§11.4.2)]]中, 每个多项式都满足端点零通量条件. 若刚度恒为 $1$, 让通量为零就要求两端导数都为零, 连 $x$ 也被排除. 如果想同时留下 $1$ 和 $x$ 这两个零解, 边界条件该怎样改? 在 $L^2(-1,1)$ 中考察 $-f''$. 取 $p=r=1$, $q=0$, 由[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|命题 5.2 中的伴随关系]],

$$
\begin{aligned}
D(S_{\min})&=\{h\in H^2(-1,1):h(\pm1)=h'(\pm1)=0\},\\
S_{\min}^*&=S_{\max},\qquad D(S_{\max})=H^2(-1,1).
\end{aligned}
$$

两个算子都按 $f\mapsto-f^{\prime\prime}$ 作用. 这里的 $H^k$ 是普通 Sobolev 空间, $\|\cdot\|_2$ 表示 $L^2$ 范数. 最大算子的核是 $\mathcal F=\operatorname{span}\{1,x\}$. 最小算子的核却为零: 两端都取零值的仿射函数只能是零函数.

> [!example] 例 12.1. 常数与直线同时满足边界条件

记 $\Delta f=f(1)-f(-1)$. 每条直线 $f(x)=a+bx$ 都满足

$$
f'(-1)=f'(1)=b=\frac{\Delta f}{2}.
$$

给它加上任意 $h\in D(S_{\min})$, 两端的函数值和斜率都不变. 因此 $D(S_{\min})+\mathcal F$ 中每个函数都满足上面的耦合条件.

> [!note] 推论 12.1. 保留全部仿射零解的自伴实现

^krein-direct-sum

$S_{\min}$ 只有一个自伴扩张以 $\mathcal F$ 为核. 它是 $S_{\max}$ 在下列域上的限制:

$$
\begin{gathered}
D(S_{\min})\dotplus \mathcal F
=\{f\in H^2(-1,1):\\
f'(-1)=f'(1)=\Delta f/2\}.
\end{gathered}
$$

这是代数直和, 不要求两部分在 $L^2$ 中正交. 其中的仿射分量由端点插值算子 $P_{\partial}\colon H^1(-1,1)\to\mathcal F$ 给出:

$$
(P_{\partial}f)(x)=\frac{f(1)+f(-1)}2+\frac{\Delta f}2x.
$$

**证明.**

对 $f\in H^2(-1,1)$, 上述条件恰使 $f$ 与 $P_{\partial}f$ 的四个端点迹相同, 即 $f-P_{\partial}f\in D(S_{\min})$. 因 $D(S_{\min})\cap\mathcal F=\{0\}$, 所列的和是直和.

令 $E=\gamma_{\partial}\mathcal F$. 仿射函数的两个端值可独立指定, 所以 $1,x$ 的迹张成二维空间 $E$. 又 $S_{\max}$ 在 $\mathcal F$ 上为零, 故[[自伴边界条件与Hilbert空间框架#^lagrange-boundary|边界配对 (5.8)]]在 $E$ 上恒为零. 由[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|命题 5.2]], $E=E^\omega$, 取 $\gamma_{\partial} f\in E$ 就得到自伴实现, 其核为 $\ker S_{\max}=\mathcal F$. 若对称扩张 $T$ 保留这两个零解, 则 $T\subseteq T^*\subseteq S_{\max}$, 且 $E\subseteq\gamma_{\partial} D(T)\subseteq E^\omega$, 后一包含由对称性得到. 因而 $\gamma_{\partial} D(T)=E$, 域也唯一确定. $\square$

> [!note] 定义 12.1. 移位 Krein 算子

^krein-operator

把[[#^krein-direct-sum|推论 12.1 中的未移位实现]]记为 $A_0$, 称为本区间上的 Krein 算子. 固定 $c>0$, 令 $A_c=A_0+cI$, 即

$$
\begin{gathered}
A_cf=-f''+cf,\\
D(A_c)=\{f\in H^2(-1,1):\\
f'(-1)=f'(1)=\Delta f/2\}.
\end{gathered}
\tag{12.1}
$$

^krein-domain

[[Zettl参考映射#^src-jones-ii|Jones 等]] [14] 记作 $\mathcal{K}_c$. 下标 $c$ 表示移位量, 左定空间的阶数另用 $s$ 表示.

移位不改域, $\ker(A_c-cI)=\ker A_0=\mathcal F$, 而由下文的[[#^krein-energy|能量恒等式 (12.2)]] 知 $\ker A_c=\{0\}$. 若先将 $S_{\min}$ 移位, 再保留其伴随的全部零解, 还会得到同一个域吗? 见[[#^shifted-extension|§12.5.2 末尾的比较]].

## 12.2 同一个区间上的三种实现

^laplace-realizations

在 $L^2(-1,1)$ 中, 同一个微分表达式 $-f''$ 配上不同的边界条件, 就得到不同的算子. 下表中 $T$ 指各列未移位的算子. 算子域由第一行的条件从 $H^2(-1,1)$ 中选出; 末行是能量型的定义域, 也是 $T+cI$ 的第一左定空间.

先解 $Tf=0$. 代入 $f=a+bx$, Dirichlet 条件给出 $a=b=0$, Neumann 条件只要求 $b=0$, Krein 条件则对 $a,b$ 都没有限制. 移位后, 原来核中的非零向量都成为本征值 $c$ 的本征向量. 例如 $x$ 在 Neumann 和 Krein 两列的型域中都出现, 却只在后一列的算子域中出现.

|  | Dirichlet | Neumann | Krein |
|:---|:---|:---|:---|
| 算子域条件 | $f(-1)=f(1)=0$ | $f'(-1)=f'(1)=0$ | $f'(-1)=f'(1)$, $f'(1)=\Delta f/2$ |
| 未移位核 $\ker T$ | $\{0\}$ | $\operatorname{span}\{1\}$ | $\operatorname{span}\{1,x\}$ |
| 未移位型 $\mathfrak t[f]$ | $\displaystyle\int_{-1}^1\vert f'\vert ^2$ | $\displaystyle\int_{-1}^1\vert f'\vert ^2$ | $\displaystyle\int_{-1}^1\vert f'\vert ^2-\frac{\vert \Delta f\vert ^2}{2}$ |
| 型域 | $H_0^1(-1,1)$ | $H^1(-1,1)$ | $H^1(-1,1)$ |

**表 12.1.** 三种边界条件下的核与能量型. 移位后, 型变为 $\mathfrak t[f]+c\|f\|_2^2$, 型域不变.

^krein-realizations

Dirichlet 一列由[[从L2展开到能量空间#^energy-domain-id|式 (10.2) 的正弦展开]]平移缩放得到. 对 Neumann 一列, 同样缩放[[完备性与Fourier收敛#^sine-cosine-bases|余弦基 (例 7.2)]], 得 $h_0=1/\sqrt2$, $h_n(x)=\cos(k_n(x+1))$, $k_n=n\pi/2$ ($n\ge1$). 写 $f_n=(f,h_n)_{L^2}$. 由[[从L2展开到能量空间#^fourier-weighted-pair|第 10 章的一阶余弦范数]], 下式左侧有限当且仅当 $f\in H^1(-1,1)$. 此时对单位正弦基 $s_n(x)=\sin(k_n(x+1))$ 分部积分, 得 $(f',s_n)_{L^2}=-k_nf_n$. 由 Parseval 等式,

$$
c|f_0|^2+\sum_{n\ge1}(c+k_n^2)|f_n|^2
=c\|f\|_2^2+\|f'\|_2^2.
$$

Krein 一列多出的负边界项来自割线斜率, 其型域将在[[#^krein-first-scale|定理 12.2]]中确定.

## 12.3 正性与自伴性来自哪里

> [!note] 引理 12.1. Krein 算子的能量恒等式

若 $f\in D(A_c)$, 则

$$
\begin{gathered}
(A_cf,f)_{L^2}=\int_{-1}^1|f'|^2\,dx\\
-\frac{|\Delta f|^2}{2}+c\int_{-1}^1|f|^2\,dx\\
\ge c\|f\|_2^2.
\end{gathered}
\tag{12.2}
$$

^krein-energy

$A_0$ 的核恰为 $\operatorname{span}\{1,x\}$.

**证明.**

由边界条件, 分部积分产生的边界项为 $-[f'\overline f]_{-1}^1=-\Delta f\overline{\Delta f}/2$. 又 $\Delta f=\int_{-1}^1f'(x)\,dx$, 由 Cauchy–Schwarz 不等式得 $|\Delta f|^2\le2\|f'\|_2^2$, 即得所需下界. 等号成立恰好要求 $f'$ 几乎处处为常数, 即 $f\in\ker A_0=\mathcal F$. $\square$

> [!example] 例 12.2. 负边界项扣除了什么

对任意 $f\in H^1(-1,1)$, 令 $b=\Delta f/2$, 即 $f'$ 的平均值. 展开平方得到

$$
\int_{-1}^1|f'|^2-\frac{|\Delta f|^2}{2}
=\int_{-1}^1|f'-b|^2.
\tag{12.3}
$$

^krein-derivative-variance

这正是把式 [[正则Sturm-Liouville问题#^eq-string-energy|(1.7)]] 用于区间 $[-1,1]$ 上的误差 $f$. 由式 [[#^krein-derivative-variance|(12.3)]], 负边界项扣掉了平均斜率的能量, 剩下的是 $\|(f-P_{\partial}f)'\|_2^2$. 这里先用端值插出直线, 等价于把 $f'$ 正交投影到常数空间来确定斜率. 整个计算不需要 $f'$ 的端点值. 右端为零当且仅当 $f'=b$ 几乎处处成立, 即 $f=a+bx$.

例如 $f=x$ 时, $\|f'\|_2^2=2$ 被边界项全部抵消; $f=x^2$ 时, 平均斜率为零, 导数能量 $8/3$ 全部保留. 加上 $c\|f\|_2^2$ 后, 非零仿射函数的能量也严格为正.

> [!note] 定理 12.1. 自伴性, 可逆性与离散谱

^krein-resolvent

设 $c>0$. 算子 $A_c$ 在 $L^2(-1,1)$ 中稠定且自伴, $A_c\ge cI$. 它有处处定义的紧逆 $A_c^{-1}$, 且

$$
\|A_c^{-1}\|_{L^2\to L^2}=1/c,\qquad \|A_c^{-1}h\|_{H^2}\le C_c\|h\|_2.
$$

$A_c$ 的谱是离散的, 其本征函数可选成 $L^2(-1,1)$ 的一组正交规范基, 对应的本征值按重数排成趋于正无穷的非降序列.

**证明.**

由推论 [[#^krein-direct-sum|12.1]], $A_0$ 稠定且自伴. 实移位 $cI$ 有界自伴, 不改变定义域和伴随域, 故 $A_c$ 仍自伴. 下界由 [[#^krein-energy|(12.2)]] 给出.

由[[右定算子与左定空间#^positive-inverse|引理 11.1]], $A_c^{-1}$ 在整个 $L^2$ 上有界且自伴, 范数至多为 $1/c$. 因常数函数 $1$ 是 $A_c$ 对应于本征值 $c$ 的本征函数, 这个上界取到.

给 $D(A_c)$ 配以 $H^2$ 范数. 由[[自伴边界条件与Hilbert空间框架#^sobolev-polynomial-density|推论 5.1]] ($k=2$), $H^2$ 完备且函数值与导数的端点迹都连续. 故式 [[#^krein-domain|(12.1)]] 选出的是 $H^2$ 的闭子空间, 而 $f\mapsto-f''+cf$ 从这个空间到 $L^2$ 是有界双射. 有界逆定理给出 $\|A_c^{-1}h\|_{H^2}\le C_c\|h\|_2$. 再用[[自伴边界条件与Hilbert空间框架#^sobolev-compact|紧嵌入 (定理 5.2)]] $H^1\hookrightarrow L^2$, 得 $A_c^{-1}$ 在 $L^2$ 上紧.

$A_c^{-1}$ 单射且为正, 故由[[完备性与Fourier收敛#^compact-spectral|紧自伴谱定理 7.1]], $L^2$ 有正交规范基 $(e_j)_{j\ge1}$, 满足 $A_c^{-1}e_j=\eta_je_j$, 其中 $\eta_j>0$ 按重数排成非增序列, $\eta_j\to0$. 于是

$$
\begin{gathered}
e_j=\eta_j^{-1}A_c^{-1}e_j\in D(A_c),\\
A_ce_j=\lambda_je_j,\\
\lambda_j=\eta_j^{-1}\ge c.
\end{gathered}
$$

这样 $A_c$ 已有完备正交规范本征系, 且 $\lambda_j\to+\infty$. 在[[右定算子与左定空间#^leftdef-spectrum|定理 11.2]]中取 $A=A_c$, $s=0$, 得 $\sigma(A_c)=\{\lambda_j:j\ge1\}$. $\square$

## 12.4 显式谱与奇偶分解

> [!note] 命题 12.1. 完整本征函数表

^krein-eigenfunctions

$A_c$ 的一组完备正交本征函数为

$$
\{1,x\}\ \cup\ \{\cos(n\pi x):n\ge1\}
\ \cup\ \{\sin(\mu_nx):n\ge1\},
\tag{12.4}
$$

^krein-spectrum-table

其中对每个 $n\ge1$, $\mu_n$ 是 $\tan\mu=\mu$ 在 $(n\pi,n\pi+\pi/2)$ 内的唯一根. 按重数列出全谱, 前两项对应仿射函数, 以后余弦支与正弦支交替出现:

$$
\lambda_1=\lambda_2=c,\qquad
\lambda_{2n+1}=c+n^2\pi^2,\qquad
\lambda_{2n+2}=c+\mu_n^2\quad(n\ge1).
$$

**证明.**

由 $A_c\ge cI$, 写本征值为 $c+\mu^2$, $\mu\ge0$. 当 $\mu=0$ 时, 方程退化为 $-f''=0$, 恰得两个方向 $1,x$. 当 $\mu>0$ 时, 令 $f(x)=a\cos(\mu x)+b\sin(\mu x)$, 则 $\Delta f/2=b\sin\mu$. 将两端条件相减和相加, 分别得到

$$
a\mu\sin\mu=0,\qquad b(\mu\cos\mu-\sin\mu)=0.
$$

偶部非零时, $\mu=n\pi$ ($n\ge1$) 且 $b=0$. 奇部非零时, $\cos\mu\ne0$, $\tan\mu=\mu$, 此时 $a=0$.

对 $n\ge1$, $\tan\mu-\mu$ 在 $(n\pi,n\pi+\pi/2)$ 上的导数为 $\tan^2\mu>0$, 函数值从 $-n\pi$ 趋向正无穷, 故恰有一根 $\mu_n$. 在 $(0,\pi/2)$ 上该函数从零严格增加, 在每个 $((n-1/2)\pi,n\pi)$ 上 $\tan\mu<0$. 这就列出了全部正根, 且 $n\pi<\mu_n<(n+1)\pi$. 不同本征值的本征函数由自伴性相互正交, $1$ 与 $x$ 也正交. 完备性由[[#^krein-resolvent|紧逆的谱分解]]保证. $\square$

图 [[#^fig-krein-roots|12.1]] 中, 原点也是两条曲线的交点. 直接把 $\mu=0$ 代入 $\sin(\mu x)$ 只得到零函数. 改用 $\sin(\mu x)/\mu$, 令 $\mu\to0$ 就得到奇模态 $x$. 虽然 $\tan\mu-\mu=\mu^3/3+O(\mu^5)$, 特征值 $c$ 的重数却由仿射解空间的维数给出, 等于二.

![[fig_krein_roots.svg|900]]
**图 12.1.** 上图的横轴是频率 $\mu$, 虚线为正切函数的三条渐近线. 下图按 $\lambda=c+\mu^2$ 标出特征值, 方块表示偶支, 圆点表示奇支. 两个符号在 $c$ 处重合, 此特征值的重数为二.

^fig-krein-roots

> [!example] 例 12.3. 重数二不是两个不同的特征值

$1/\sqrt2$ 与 $\sqrt{3/2}\,x$ 是本征值 $c$ 的两个正交规范向量. 按[[特征值渐近与Weyl公式#^counting|计数函数的定义]], $N(c)=2$, 下一项是 $\lambda_3=c+\pi^2$. 这两个方向在[[谱逼近与最优子空间#^two-long-axes|第 19 章的逼近问题]]中给出两条等长的最长半轴. 分离边界条件下的单重性在这里不再成立.

式 [[#^krein-spectrum-table|(12.4)]] 中的 $n$ 是分支下标. 按全谱序号 $j$ 计, 上述频率区间给出 $\lambda_j\asymp j^2$ (固定 $c>0$). [[分数阶门槛与高阶相容多项式#^ch15-modes|第 15 章]]将先把各模态归一化, 再用它们计算谱系数.

## 12.5 第一左定空间为什么没有导数边界条件

> [!note] 定义 12.2. Krein 能量型

^krein-energy-form

在整个 $H^1(-1,1)$ 上定义

$$
\begin{gathered}
q_c(f,g)\\
=\int_{-1}^1(f'\overline{g'}+cf\overline g)\,dx\\
-\frac{\Delta f\overline{\Delta g}}2.
\end{gathered}
\tag{12.5}
$$

^krein-form

由[[自伴边界条件与Hilbert空间框架#^sobolev-traces|迹定理]], $\Delta f,\Delta g$ 均有意义. 对 $s\ge0$, 记 $\mathcal H_c^s=D(A_c^{s/2})$, 相应的内积和范数分别记为 $(\cdot,\cdot)_{s,c}$ 和 $\|\cdot\|_{s,c}$.

> [!note] 定理 12.2. 第一左定空间与普通 $H^1$

^krein-first-scale

$q_c$ 是 $H^1(-1,1)$ 上的内积, 其范数与普通 $H^1$ 范数等价, 且

$$
\mathcal H_c^1=H^1(-1,1),\qquad
(f,g)_{1,c}=q_c(f,g).
$$

这个空间不要求 $f'(-1)$ 或 $f'(1)$ 存在.

**证明.**

由 [[#^krein-derivative-variance|(12.3)]], $c\|f\|_2^2\le q_c(f,f)\le\|f'\|_2^2+c\|f\|_2^2$. 要反过来控制 $\|f'\|_2$, 还得估计被扣掉的平均斜率. 取[[#^krein-direct-sum|端点插值 (推论 12.1)]] $\ell=P_{\partial}f=a+bx$, 令 $h=f-\ell\in H_0^1(-1,1)$. 因 $b=\Delta f/2$, $h'=f'-b$, 有

$$
q_c(f,f)=\|h'\|_2^2+c\|f\|_2^2.
$$

由 $h(x)=\int_{-1}^x h'(t)\,dt$ 得 $\|h\|_2\le2\|h'\|_2$. 又 $\int_{-1}^1x\ell(x)\,dx=2b/3$ 且 $\int_{-1}^1 h'=0$, 故

$$
\begin{gathered}
|b|\le\sqrt{3/2}(\|f\|_2+\|h\|_2),\\
\|f'\|_2^2=2|b|^2+\|h'\|_2^2.
\end{gathered}
$$

代入 $\|h'\|_2^2\le q_c(f,f)$ 和 $\|f\|_2^2\le q_c(f,f)/c$, 得 $\|f\|_{H^1}^2\le C_c q_c(f,f)$. 故两种范数等价, $H^1$ 在 $q_c$ 下也完备.

要得到与[[特征值的变分刻画与单调性#^form-parseval|定理 8.1]]相应的型展开, 须重新处理耦合边界项. 取 $A_c$ 的 $L^2$ 完备正交规范本征系 $(e_j)_{j\ge1}$, 对应本征值为 $\lambda_j$. 对 $f\in H^1$ 分部积分时, 只用 $e_j$ 的边界条件:

$$
\begin{gathered}
[f\overline{e_j'}]_{-1}^1=\tfrac12\Delta f\overline{\Delta e_j},\\
q_c(f,e_j)=(f,A_ce_j)_{L^2}=\lambda_j(f,e_j)_{L^2}.
\end{gathered}
$$

第一式中的边界贡献恰与 [[#^krein-form|(12.5)]] 中的边界项抵消. 由第二式, $e_j/\sqrt{\lambda_j}$ 在 $q_c$ 下正交规范. 若 $f$ 与它们全都 $q_c$ 正交, 则 $f$ 与全部 $e_j$ 都 $L^2$ 正交, 所以 $f=0$. 由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|正交补判据]], 这组向量在 $H^1$ 中完备. Parseval 等式给出

$$
q_c(f,f)=\sum_j\lambda_j|(f,e_j)_{L^2}|^2.
$$

反之, 若 $f\in L^2$ 使右边有限, 将此式用于本征部分和之差, 可知部分和在 $q_c$ 范数下是 Cauchy 列, 从而收敛到某个 $H^1$ 函数. 由 $H^1\hookrightarrow L^2$ 的连续性, 该极限就是 $f$. 这证明了空间等式; 内积等式由极化得到. $\square$

> [!note] 注 12.1. 型域与算子域

$\mathcal H_c^1=H^1$ 中两端函数值可任取, 而 $\mathcal H_c^2=D(A_c)$ 中的函数还要满足两条导数边界条件. 当 $c=0$ 时, $q_0(f,f)^{1/2}$ 只是半范数, 它在整个仿射函数空间上为零.

### 12.5.1 从能量配对恢复两条边界条件

^krein-form-recovery

> [!note] 定义 12.3. Krein 边界残差

^krein-residual

把两端的导数与割线斜率之差按先右后左的次序排成一列, 得到线性映射 $\mathcal B\colon H^2(-1,1)\to\mathbb C^2$,

$$
\mathcal Bf=\binom{\mathcal B_+f}{\mathcal B_-f}
=\binom{f'(1)-\Delta f/2}{f'(-1)-\Delta f/2}.
$$

由[[自伴边界条件与Hilbert空间框架#^sobolev-polynomial-density|推论 5.1]] ($k=2$), $\mathcal B$ 连续. 式 [[#^krein-domain|(12.1)]] 中的算子域就是 $\ker\mathcal B$.

固定 $f\in H^1$. 与[[从L2展开到能量空间#^energy-representation|正弦模型 (推论 10.1)]]一样, $f\in D(A_c)$ 当且仅当存在 $w\in L^2$ 使 $q_c(f,g)=(w,g)_{L^2}$ 对所有 $g\in H^1$ 成立. 这里的测试空间没有零端值限制, 所以还能从配对中恢复端点斜率.

事实上, 若存在这样的 $w$, 先取 $g\in C_c^\infty(-1,1)$, 得 $f''=cf-w\in L^2$ (弱导数), 故 $f\in H^2$. 现在对任意 $g\in H^1$ 分部积分:

$$
\begin{gathered}
q_c(f,g)-(-f''+cf,g)_{L^2}\\
=(\mathcal B_+f)\overline{g(1)}-(\mathcal B_-f)\overline{g(-1)}.
\end{gathered}
$$

左边为零. 只取仿射测试函数已可独立指定两个端值, 所以 $\mathcal Bf=0$. 反之若 $f\in D(A_c)$, 同一公式给出 $q_c(f,g)=(A_cf,g)_{L^2}$.

### 12.5.2 同一最小算子的非负自伴扩张怎样比较

^krein-extension-order

[[#^krein-realizations|表 12.1]] 中的三个未移位算子 $T$ 有不同的定义域. 固定 $c>0$ 和 $h\in L^2(-1,1)$, 对各列分别解 $(T+cI)f=h$, 就可以比较 $(f,h)_{L^2}$. 若允许 $T$ 取 $S_{\min}$ 的任一非负自伴扩张, 表中的哪两列给出这个内积的最小值和最大值?

比较两个解时, 一个解未必在另一个算子的域中. 若能减去一个零解使余项落在公共的最小域中, 就有如下配方.

> [!note] 引理 12.2. 由直和分解比较移位逆

^shifted-inverse-gap

设 $K,T$ 是复 Hilbert 空间 $H$ 中同一稠定对称算子 $S$ 的非负自伴扩张, 且 $D(K)=D(S)\dotplus\ker K$. 对 $c>0$ 和 $h\in H$, 写

$$
\begin{gathered}
u=(K+cI)^{-1}h=z+y,\\
v=(T+cI)^{-1}h,
\end{gathered}
$$

其中 $z\in D(S)$, $y\in\ker K$. 则

$$
\begin{gathered}
(u,h)-(v,h)\\
=(T(v-z),v-z)+c\|v-u\|^2\ge0.
\end{gathered}
$$

**证明.**

两个移位逆都由[[右定算子与左定空间#^positive-inverse|引理 11.1]]给出. 因 $z\in D(S)$ 且 $Ky=0$, 有 $Tz=Sz=Kz=Ku=h-cu$. 又 $(Ku,y)=(u,Ky)=0$, 故 $(Tz,z)=(h-cu,u)$. 展开平方并代入 $Tv=h-cv$, 得

$$
\begin{gathered}
(T(v-z),v-z)+c\|v-u\|^2\\
=(h-cv,v)\\
-2\operatorname{Re}(h-cu,v)\\
+(h-cu,u)+c\|v-u\|^2\\
=(u,h)-(v,h).
\end{gathered}
$$

最后一步用了 $(u,h),(v,h)$ 都是实数. 非负性来自 $T\ge0$. $\square$

> [!note] 命题 12.2. 移位逆的两侧界

^krein-inverse-order

在 $L^2(-1,1)$ 中, 记未移位的 Dirichlet 实现为

$$
\begin{gathered}
A_Df=-f'',\\
D(A_D)=H^2(-1,1)\cap H_0^1(-1,1).
\end{gathered}
$$

设 $T$ 是 $S_{\min}$ 的任一非负自伴扩张. 则对每个 $c>0$,

$$
0\le (A_D+cI)^{-1}\le (T+cI)^{-1}\le A_c^{-1}.
$$

这里用的是有界自伴算子的型次序: $X\le Y$ 指对每个 $h\in L^2(-1,1)$ 都有 $(Xh,h)_{L^2}\le(Yh,h)_{L^2}$.

最小值和最大值分别由 $A_D$ 和 $A_0$ 取到. 固定 $c>0$, 对所有 $h$ 同时达到同一端界的扩张唯一.

**证明.**

#### (i) 从能量型的闭包得到 Dirichlet 实现.

^krein-friedrichs

对 $f,g\in D(S_{\min})$, 分部积分得

$$
\begin{gathered}
(S_{\min}f,g)_{L^2}=(f',g')_{L^2},\\
\|f\|_2^2+(S_{\min}f,f)_{L^2}=\|f\|_{H^1}^2.
\end{gathered}
$$

型范数就是普通 $H^1$ 范数. 由 $C_c^\infty(-1,1)\subset D(S_{\min})\subset H_0^1$ 和[[自伴边界条件与Hilbert空间框架#^zero-trace-closure|零迹逼近 (命题 5.1)]] 可知, $D(S_{\min})$ 的完备化就是 $H_0^1$. 将 $(f',g')_{L^2}$ 连续延拓到 $H_0^1$, 就得到了这个型的闭包. 此时只保留了两个零端值, 不再要求两端的导数为零.

对 $f\in H_0^1$, 若有 $w\in L^2$ 使 $(f',g')_{L^2}=(w,g)_{L^2}$ 对所有 $g\in H_0^1$ 成立, 用紧支撑光滑函数测试得 $-f''=w$, 故 $f\in H^2\cap H_0^1$. 反之, 对这样的 $f$ 分部积分, 因 $g(\pm1)=0$, 上式对 $w=-f''$ 成立. 因此闭包所对应的算子是 $A_D$. 由定义域可见 $S_{\min}\subseteq A_D$, 由 $(A_Df,f)_{L^2}=\|f'\|_2^2$ 知 $A_D$ 非负, 自伴性则由[[自伴边界条件与Hilbert空间框架#^separated-adjoint|推论 5.2]] 保证.

#### (ii) 把逆算子的二次型写成上确界.

^krein-inverse-square

令 $L=T+cI$. 它自伴且 $L\ge cI$, 故由[[右定算子与左定空间#^positive-inverse|引理 11.1]], $L^{-1}$ 是处处定义的有界自伴算子. 固定 $h\in L^2$, 令 $v=L^{-1}h$. 对每个 $f\in D(T)$, 由 $Lv=h$ 和对称性,

$$
\begin{gathered}
2\operatorname{Re}(h,f)_{L^2}-(Lf,f)_{L^2}\\
=(v,h)_{L^2}-(L(f-v),f-v)_{L^2}.
\end{gathered}
$$

所以左边在 $D(T)$ 上的上确界为 $(v,h)_{L^2}$, 在 $f=v$ 处取到.

#### (iii) 在紧支撑光滑函数上取上确界.

^krein-inverse-lower

每个 $\varphi\in C_c^\infty(-1,1)$ 都属于 $D(S_{\min})$. 在 $f=\varphi$ 处, 上式左边与扩张的选择无关, 都等于

$$
\Phi_h(\varphi)=2\operatorname{Re}(h,\varphi)_{L^2}
-\|\varphi'\|_2^2-c\|\varphi\|_2^2.
$$

对 Dirichlet 实现作同样的配方. 记 $u_D=(A_D+cI)^{-1}h$, 由 $\varphi-u_D\in D(A_D)$ 和分部积分,

$$
\begin{gathered}
(u_D,h)_{L^2}-\Phi_h(\varphi)\\
=\|\varphi'-u_D'\|_2^2+c\|\varphi-u_D\|_2^2.
\end{gathered}
$$

因 $u_D\in H_0^1$, 由 (i) 中的零迹逼近, 可取 $\varphi_j\in C_c^\infty(-1,1)$ 使 $\varphi_j\to u_D$ 于 $H^1$, 右边随之趋于零. 再用 $\Phi_h(0)=0$ 和 (ii), 得

$$
0\le (u_D,h)_{L^2}
=\sup_{\varphi\in C_c^\infty(-1,1)}\Phi_h(\varphi)
\le (v,h)_{L^2}.
$$

#### (iv) 减去端点插值直线得到上界.

^krein-inverse-upper

令 $u=A_c^{-1}h$, $v=(T+cI)^{-1}h$. 由[[#^krein-direct-sum|推论 12.1]],

$$
\begin{gathered}
u=z+y,\\
y=P_{\partial}u\in\ker A_0,\\
z=u-P_{\partial}u\in D(S_{\min}).
\end{gathered}
$$

由式 [[#^krein-energy|(12.2)]] 知 $A_0$ 非负. 在[[#^shifted-inverse-gap|引理 12.2]]中取 $S=S_{\min}$, $K=A_0$, 得 $(v,h)_{L^2}\le(u,h)_{L^2}$.

取 $T=A_D$ 或 $T=A_0$ 就分别达到下界或上界. 若某个 $c>0$ 下对一切 $h$ 都达到同一端的界, 由极化可知两个移位逆相等, 取逆即知扩张相同. 只取一个 $h$ 则不够: 对 $h=(S_{\min}+cI)z$, $z\in D(S_{\min})$, 所有扩张都有 $(T+cI)^{-1}h=z$. $\square$

如 (i) 所示, $A_D$ 是由最小算子的能量型闭包确定的 **Friedrichs 扩张**. 在所有非负自伴扩张中, 对每个正移位都使移位逆最大的称为 **Krein–von Neumann 扩张**, 这里就是 $A_0$.

^extremal-names

#### 两个解的能量距离.

^krein-energy-gap

沿用 (iv) 的 $u,v,z,y$. 移位逆的差还能控制 $u-v$ 的能量. 事实上, 取 $f\in D(T)$, 由[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|命题 5.2]]知 $Tf=-f''$. 令 $w=f-P_{\partial}f$, 则 $Tf=-w''$. 由[[自伴边界条件与Hilbert空间框架#^zero-trace-closure|命题 5.1]]取 $w_j\in C_c^\infty(-1,1)$ 使 $w_j\to w$ 于 $H^1$. 由 $w(\pm1)=0$, 有 $(Tf,w)_{L^2}=\|w'\|_2^2$. 展开 $(T(f-w_j),f-w_j)_{L^2}\ge0$ 得

$$
\begin{gathered}
(Tf,f)_{L^2}\\
\ge 2\operatorname{Re}(Tf,w_j)_{L^2}-\|w_j'\|_2^2\\
\longrightarrow\|w'\|_2^2=q_0(f,f).
\end{gathered}
$$

因 $v\in D(T)$ 且 $z\in D(S_{\min})\subset D(T)$, 可以取 $f=v-z$. 此时 $v-z$ 与 $v-u$ 只差仿射函数 $y$, 式 [[#^krein-derivative-variance|(12.3)]] 给出 $q_0(v-z,v-z)=q_0(v-u,v-u)$. 代入[[#^shifted-inverse-gap|引理 12.2 的配方]], 得 $q_c(u-v,u-v)\le (u,h)_{L^2}-(v,h)_{L^2}$.

#### 先移位再扩张会怎样?

^shifted-extension

固定 $c>0$. 自伴扩张 $B\supseteq S_{\min}+cI$ 满足 $B\ge cI$ 当且仅当 $B=T+cI$, 其中 $T$ 是 $S_{\min}$ 的非负自伴扩张. 因而在这一下界要求下, 对每个 $d>0$, 上述命题取移位量 $c+d$ 就给出

$$
(B+dI)^{-1}\le (A_c+dI)^{-1}.
$$

若只要求 $B\ge0$, 就可以像[[#^krein-zero-modes|§12.1]] 那样保留伴随 $(S_{\min}+cI)^*=S_{\max}+cI$ 的全部零解. 令 $\kappa=\sqrt c$,

$$
\begin{gathered}
N_c=\ker(S_{\max}+cI)\\
=\operatorname{span}\{\cosh(\kappa x),\sinh(\kappa x)\},\\
D(\widetilde A_c)=D(S_{\min})\dotplus N_c,\\
\widetilde A_c f=-f''+cf.
\end{gathered}
$$

例如 $\cosh(\kappa x)$ 两端等值, 右端导数却为 $\kappa\sinh\kappa>0$, 故不属于式 [[#^krein-domain|(12.1)]] 中的 $D(A_c)$.

左端初值唯一确定零解, 故 $\dim\gamma_{\partial} N_c=2$, $N_c\cap D(S_{\min})=\{0\}$. 又 $S_{\max}$ 在 $N_c$ 上等于 $-cI$, 边界配对在 $\gamma_{\partial} N_c$ 上恒为零. 由于 $D(S_{\min})=\ker\gamma_{\partial}$, 上述直和正是 $\gamma_{\partial} N_c$ 的原像. 由[[自伴边界条件与Hilbert空间框架#^min-max-adjoints|命题 5.2]], $\widetilde A_c-cI$ 自伴, 故 $\widetilde A_c$ 自伴. 其核恰为 $N_c$, 所以对 $z\in D(S_{\min})$, $y\in N_c$ 有

$$
(\widetilde A_c(z+y),z+y)_{L^2}
=\|z'\|_2^2+c\|z\|_2^2\ge0.
$$

任取 $S_{\min}+cI$ 的非负自伴扩张 $B$ 和 $d>0$. 因 $D(\widetilde A_c)=D(S_{\min}+cI)\dotplus\ker\widetilde A_c$, 在[[#^shifted-inverse-gap|引理 12.2]]中取 $S=S_{\min}+cI$, $K=\widetilde A_c$, $T=B$, 移位量取 $d$, 得

$$
(B+dI)^{-1}\le(\widetilde A_c+dI)^{-1}.
$$

取 $0\ne y\in N_c$. 由 $A_c+dI=A_{c+d}$ 和[[#^krein-resolvent|定理 12.1]],

$$
\begin{gathered}
((A_c+dI)^{-1}y,y)_{L^2}\\
\le\frac{\|y\|_2^2}{c+d}<\frac{\|y\|_2^2}{d}\\
=((\widetilde A_c+dI)^{-1}y,y)_{L^2}.
\end{gathered}
$$

因此 $S_{\min}+cI$ 的 Krein–von Neumann 扩张是 $\widetilde A_c$, 而不是 $A_c$. 反观 Friedrichs 扩张, 在型值上加 $c\|f\|_2^2$ 只把型范数换成等价范数, 闭型域仍是 $H_0^1$. 由 (i) 的配对公式, 相应算子正是 $A_D+cI$.

## 12.6 在左定空间中重新实现算子

^affine-projections

固定移位 $c>0$. 对 $s\ge0$, 由[[右定算子与左定空间#^leftdef-operator|左定算子的定义 11.2]], $A_c$ 在 $\mathcal H_c^s$ 中的实现为

$$
D(A_{c,s})=\mathcal H_c^{s+2},\qquad A_{c,s}f=A_cf.
$$

事实上, 设 $f=\sum_j f_je_j\in\mathcal H_c^s$. 要使 $A_cf$ 有定义且仍属于这一层, 充要条件是 $\sum_j\lambda_j^s|\lambda_j f_j|^2=\sum_j\lambda_j^{s+2}|f_j|^2<\infty$. 由[[右定算子与左定空间#^leftdef-spectrum|定理 11.2 中的酉等价]], $f\mapsto A_c^{s/2}f$ 将 $A_{c,s}$ 送回 $L^2$ 中的 $A_c$, 故 $A_{c,s}$ 自伴且下界为 $c$.

例如 $s=1$ 时, 要求 $f\in D(A_c)$ 且 $-f''+cf\in H^1$, 由 $f\in H^2$ 知后一条等价于 $f''\in H^1$. 因此

$$
D(A_{c,1})=\mathcal H_c^3=\{f\in H^3(-1,1):f'(-1)=f'(1)=\Delta f/2\}.
$$

比第二层多出一阶弱导数, 没有多出一组边界条件.

到 $s=2$ 时, 除了 $f$ 本身, $A_cf$ 也须满足 Krein 条件. 所以 $D(A_{c,2})=\mathcal H_c^4=D(A_c^2)$, 而非整个 $\mathcal H_c^2$. 由[[分数阶门槛与高阶相容多项式#^ch15-square-domain|平方域判据 (15.1)]], 在普通 $H^4$ 中, 第二组条件可写成 $\mathcal B(f'')=0$.

由[[#^krein-direct-sum|推论 12.1]], 从 $u\in D(A_0)$ 减去端点插值直线 $P_{\partial}u$, 余项就属于最小域. 若要从谱展开中去掉特征值 $c$ 的两个模态, 则须让余项与 $1,x$ 都正交. 这时要减去的是 $\Pi u$, 其中 $\Pi\colon L^2(-1,1)\to\mathcal F$ 是[[特征函数正交性与广义Fourier级数#^projection-affine-example|式 (4.1)]] 中的正交投影.

> [!example] 例 12.4. 同一个多项式的端点插值与正交投影

^two-affine-maps

取 $f(x)=(1-x^2)^2$. 因为 $f(\pm1)=f'(\pm1)=0$, 所以 $f\in\mathcal H_c^2$. 按[[边界相容多项式与稳定基#^affine-second-data|引理 18.1]] 的做法连接两个端点, 得到 $P_{\partial}f=0$. 再算[[高阶左定空间中的构造与删项#^repeat-primitive|§20.2]] 中用到的正交投影. 因为 $f$ 是偶函数, 它在 $x$ 方向的分量为零, 从而

$$
\Pi f=\frac{(f,1)_{L^2}}{(1,1)_{L^2}}\,1
=\frac12\int_{-1}^1(1-2x^2+x^4)\,dx
=1-\frac23+\frac15=\frac8{15}.
$$

改用左定内积会改变投影吗? 对 $g\in\mathcal H_c^s$ 和仿射函数 $v$, 由[[右定算子与左定空间#^eq-leftdef-scale|谱权公式 (11.1)]]和 $A_cv=cv$ 得

$$
(g,v)_{s,c}=c^s(g,v)_{L^2}.
$$

令 $\mathcal Z=\mathcal F^{\perp_{L^2}}$. 在每一层上, 到 $\mathcal F$ 的正交投影仍是 $\Pi$ 在该层的限制, 因而有正交直和

$$
\mathcal H_c^s=\mathcal F\oplus(\mathcal Z\cap\mathcal H_c^s).
$$

对本例, $f-P_{\partial}f$ 的四个端点迹为零, 但平均值为 $8/15$; $f-\Pi f$ 的两个矩为零, 但两端的值均为 $-8/15$.

[[#^two-affine-maps|例 12.4]] 中的多项式也能区分 $\mathcal H_c^2$ 和 $D(A_{c,2})$. 因为 $f''=12x^2-4$, 有 $\Delta(f'')=0$ 而 $f'''(\pm1)=\pm24$. 所以 $f''$ 不满足 Krein 条件, $f\notin D(A_{c,2})$. 反过来把阶数降低, 端点插值和正交投影是否仍然连续?

> [!note] 命题 12.3. 端点插值与正交投影的连续范围

^krein-affine-continuity

对 $s\ge0$, $\Pi$ 在 $\mathcal H_c^s$ 上的算子范数为 $1$. 有限谱和上的 $P_{\partial}$ 能连续延拓为 $\mathcal H_c^s$ 到自身的算子当且仅当 $s>1/2$, 此时仍由连续代表的两个端值给出.

**证明.**

$\Pi$ 是到非零子空间 $\mathcal F$ 的正交投影, 故范数为 $1$. 映射 $v\mapsto(v(-1),v(1))$ 把 $\mathcal F$ 线性双射到 $\mathbb C^2$, 它与其逆在有限维空间上均有界. 因而 $P_{\partial}$ 有界当且仅当两个端点值泛函都有界.

由[[#^krein-spectrum-table|本征函数表 (12.4)]], 归一化的余弦模态在两端的绝对值均为 $1$. 仅这一支就要求 $\sum_{n\ge1}n^{-2s}<\infty$, 即 $s>1/2$, 这是[[右定算子与左定空间#^scale-functional|有界泛函的谱判据 (命题 11.2)]]给出的必要条件.

为证充分性, 只须控制奇模态的归一化因子. 由 $n\pi<\mu_n<(n+1/2)\pi$, 有

$$
\|\sin(\mu_n x)\|_2^2\ge\frac1{\mu_n}\int_{-n\pi}^{n\pi}\sin^2 y\,dy
=\frac{n\pi}{\mu_n}>\frac23.
$$

因此所有归一化模态的上确界范数一致有界. 当 $s>1/2$ 时, 由 $\lambda_j\asymp j^2$ 得 $\sum_j\lambda_j^{-s}\|e_j\|_\infty^2<\infty$. 再用 Cauchy–Schwarz 估计谱尾, 即知每个 $f\in\mathcal H_c^s$ 的谱级数绝对一致收敛, 且 $\|f\|_\infty\le C_{s,c}\|f\|_{s,c}$. 两个端点值都连续, 延拓后的插值仍由连续代表给出. $\square$

## 12.7 习题

本节习题的解答见[[#习题解答|本页末尾]].

##### 习题 12.1

[[#习题 12.1 的解答|查看解答]]

**[基础]** 验证 $x^2\in\mathcal H_c^1$ 但 $x^2\notin\mathcal H_c^2$. 加上仿射函数能否使它进入第二层? 若改加 $t x^4$, 应取什么 $t$?

##### 习题 12.2

[[#习题 12.2 的解答|查看解答]]

**[基础]** 求 $q_c(1,1)$, $q_c(x,x)$ 和 $q_c(1,x)$, 并把 $1,x$ 在第一左定内积下归一化.

##### 习题 12.3

[[#习题 12.3 的解答|查看解答]]

**[主线]** 对 $\tan\mu=\mu$ 的第 $n$ 个正根 $\mu_n$ ($n\ge1$, 见图 [[#^fig-krein-roots|12.1]]), 求 $\|\sin(\mu_n x)\|_2^2$ 和归一化后在 $x=1$ 处的值. 再将 $\sin(tx)$ 按 $L^2$ 范数归一化, 求实参数 $t\downarrow0$ 时的一致极限. 为什么不能直接套用正根处的范数公式?

##### 习题 12.4

[[#习题 12.4 的解答|查看解答]]

**[主线]** 对 $f,g\in D(A_c)$ 展开 $(A_cf,A_cg)_{L^2}$, 写出第二左定内积的导数与边界表达式.

## 本章小结

在最小域中加进两个仿射零解, 就确定了未移位的 Krein 边界条件. 再作正移位, 得到同一域上的 $A_c$. 先移位再取 Krein 扩张则保留双曲函数零解 (另见[[S2 一般左定理论与插值空间#^scale-extension-order|§S2.4.1]]). 由[[#^krein-inverse-order|命题 12.2]], 未移位算子 $S_{\min}$ 的各个非负自伴扩张的移位逆都介于 Dirichlet 和 Krein 两种实现的移位逆之间. 负边界项扣除平均斜率的能量, 移位则给仿射方向正的权重. 第一左定空间允许全部 $H^1$ 函数, 第二左定空间则要求两条斜率条件. 因而在第一层可按[[正交多项式与Krein-Sobolev系#^polynomials-first-scale|命题 13.2]] 正交化全部单项式, 到第二层则须先检验边界相容性. 若只许读出几个点的位移, 两端的耦合又会怎样影响[[谱逼近与最优子空间#^krein-sampling|最优布点]]?

## 标准参考与延伸阅读

[[Zettl参考映射#^src-jones-ii|Jones 等]] [14]第 1–2 节式 (2)–(4), (7)–(10) 给出能量型, 边界条件和谱表; 第 6 节式 (25) 及其后的内积可与习题 [[#习题 12.4|12.4]] 对照. 两个极值扩张的一般结论见[[Zettl参考映射#^src-ash-krein|Ashbaugh 等]] [30]的定理 2.1 和式 (2.13).

## 习题解答

#### 习题 12.1 的解答

[[#习题 12.1|返回题目]]

**[基础]** 令 $f(x)=x^2$. 由[[#^krein-first-scale|型域的刻画]], $f\in H^1=\mathcal H_c^1$. 虽有 $f\in H^2$, 但 $f'(-1)=-2$, $f'(1)=2$, 均不等于 $\Delta f/2=0$. 等价地, 减去端点插值直线 $1$ 后, $x^2-1$ 仍不在最小域中, 由[[#^krein-direct-sum|直和分解]]得 $f\notin\mathcal H_c^2$.

任意仿射函数已经属于 $D(A_c)$, 加上它不会改变两端残差. 改取 $x^2+t x^4$, 两端值相同, 右端导数为 $2+4t$, 左端导数为其相反数. 因而恰在 $t=-1/2$ 时进入第二层.

#### 习题 12.2 的解答

[[#习题 12.2|返回题目]]

**[基础]** 对仿射函数, [[#^krein-form|能量型]]中的导数项与边界项相消, 所以 $q_c$ 等于 $c$ 倍的 $L^2$ 内积. 因此 $q_c(1,1)=2c$, $q_c(x,x)=2c/3$, $q_c(1,x)=0$. 归一化后分别为 $(2c)^{-1/2}$ 与 $\sqrt{3/(2c)}\,x$.

#### 习题 12.3 的解答

[[#习题 12.3|返回题目]]

**[主线]** 直接积分得

$$
\int_{-1}^1\sin^2(\mu_nx)\,dx
=1-\frac{\sin(2\mu_n)}{2\mu_n}.
$$

由 $\sin\mu_n=\mu_n\cos\mu_n$ 得 $\sin(2\mu_n)/(2\mu_n)=\cos^2\mu_n=1/(1+\mu_n^2)$, 故所求范数的平方为 $\mu_n^2/(1+\mu_n^2)=\sin^2\mu_n$. 再看[[#^krein-spectrum-table|谱表]]中 $\mu_n$ 所在的区间, 可知归一化后的奇模态在 $x=1$ 处取值 $(-1)^n$.

当 $t\downarrow0$ 时, $\sin(tx)/t$ 在 $[-1,1]$ 上一致趋于 $x$, 故 $\|\sin(tx)\|_2/t\to\|x\|_2=\sqrt{2/3}$. 归一化后得到的极限是 $\sqrt{3/2}\,x$. 这里 $\|\sin(tx)\|_2^2\sim 2t^2/3$, 而 $t^2/(1+t^2)\sim t^2$. 前面的化简用到了根方程, 而 $(0,\pi/2)$ 内并没有正根.
#### 习题 12.4 的解答

[[#习题 12.4|返回题目]]

**[主线]** 对 $f,g\in D(A_c)$ 展开 $(A_cf,A_cg)_{L^2}$. 两个交叉项分别分部积分, 都给出 $c\int_{-1}^1 f'\overline{g'}\,dx$. 边界项是 $-c[f'\overline g]_{-1}^1$ 和 $-c[f\overline{g'}]_{-1}^1$, 由[[#^krein-domain|Krein 条件]]均等于 $-c\Delta f\overline{\Delta g}/2$. 所以

$$
(f,g)_{2,c}=\int_{-1}^1
(f''\overline{g''}+2cf'\overline{g'}+c^2f\overline g)\,dx
-c\Delta f\overline{\Delta g}.
$$

积分与边界项对普通 $H^2$ 函数也有意义, 第二左定内积的定义域则是 $D(A_c)\times D(A_c)$. 例如 $f=g=x$ 时, 含 $c$ 的一次项相消, 结果为 $2c^2/3$, 与[[#^two-affine-maps|仿射模态的谱权]]一致.

## 相关链接

**同一模型中的正交障碍.** [[第二第三左定空间中的完备性#^shift-down|下降两阶]] · [[约束与删项后的完备性#^green-traces|两个迹的表示元]]

- [[现代左定理论的阅读入口#^rate-modes|由频率区间估计模态导数]]
- [[SL · 左定空间与完备性|返回第 10–16 章]]
- [[右定算子与左定空间|上一章]]
- [[正交多项式与Krein-Sobolev系|下一章]]
