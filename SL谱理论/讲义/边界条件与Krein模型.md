---
title: "Krein 边界条件与移位模型"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
stage_type: lecture
status: audited
lecture_chapter: 12
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\12_krein.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
prerequisites:
- '[[右定算子与左定空间]]'
---

# 第 12 章 Krein 边界条件与移位模型

> [!info] 阅读位置
> [[SL · 左定空间与完备性|左定空间与完备性]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 在耦合边界条件下证明移位 Krein 算子的正性与自伴性, 求出本征系, 用普通 Sobolev 空间描述第一左定空间.
>
> **基本问题.** 负的边界项抵消了哪一部分能量? 为什么加上正移位就能得到内积?

## 12.1 先看两个仿射模态

> [!example] 例 12.1. 常数与直线同时满足边界条件

在 $[-1,1]$ 上, $f(x)=a+bx$ 满足

$$
f'(-1)=f'(1)=b=\frac{f(1)-f(-1)}2.
$$

若要求两端的导数等于连接两端点的割线斜率, 则 $-f''=0$ 的解 $1,x$ 都满足条件. 若改用 Dirichlet 条件, 则只剩零解.

> [!note] 定义 12.1. 移位 Krein 算子

固定 $c>0$, 记 $\Delta f=f(1)-f(-1)$. 在 $L^2(-1,1)$ 中定义

$$
A_cf=-f''+cf,\qquad
D(A_c)=\{f\in H^2(-1,1):f'(-1)=f'(1)=\Delta f/2\}.
\tag{12.1}
$$

^krein-domain

这里 $H^2$ 是普通 Sobolev 空间. 两端的条件通过 $\Delta f$ 联系起来, 称为耦合边界条件. 先用这些条件确定未移位算子 $A_0f=-f''$, 再取 $A_c=A_0+cI$, 定义域不变. $A_c$ 也记作 $K_c$. 这里下标 $c$ 表示移位量, 左定空间的阶数另用 $s$ 表示. 本章用 $\|\cdot\|_2$ 表示 $L^2$ 范数.

## 12.2 同一个区间上的三种实现

在 $L^2(-1,1)$ 中, 同一个微分表达式 $-f''$ 配上不同的边界条件, 就得到不同的算子. 下表中 $T$ 指各列未移位的算子. 算子域由第一行的条件从 $H^2(-1,1)$ 中选出; 末行是能量型的定义域, 也是 $T+cI$ 的第一左定空间.

先解 $Tf=0$. 代入 $f=a+bx$, Dirichlet 条件给出 $a=b=0$, Neumann 条件只要求 $b=0$, Krein 条件则对 $a,b$ 都没有限制. 移位后, 原来核中的非零向量都成为本征值 $c$ 的本征向量.

|  | Dirichlet | Neumann | Krein |
|:---|:---|:---|:---|
| 算子域条件 | $f(-1)=f(1)=0$ | $f'(-1)=f'(1)=0$ | $f'(-1)=f'(1)$, $f'(1)=\Delta f/2$ |
| 未移位核 $\ker T$ | $\{0\}$ | $\operatorname{span}\{1\}$ | $\operatorname{span}\{1,x\}$ |
| 未移位型 $\mathfrak t[f]$ | $\displaystyle\int_{-1}^1\vert f'\vert ^2$ | $\displaystyle\int_{-1}^1\vert f'\vert ^2$ | $\displaystyle\int_{-1}^1\vert f'\vert ^2-\frac{\vert \Delta f\vert ^2}{2}$ |
| 型域 | $H_0^1(-1,1)$ | $H^1(-1,1)$ | $H^1(-1,1)$ |

**表 12.1.** 三种边界条件下的核与能量型. 移位后, 型变为 $\mathfrak t[f]+c\|f\|_2^2$, 型域不变.

Dirichlet 一列由[[从L2展开到能量空间#^energy-domain-id|第 10 章的正弦展开]]平移缩放得到. 对 Neumann 一列, 取[[完备性与Fourier收敛#^sine-cosine-bases|含常数的余弦基]] $h_0=1/\sqrt2$, $h_n(x)=\cos(k_n(x+1))$, $k_n=n\pi/2$ ($n\ge1$). 记 $f_n=(f,h_n)_{L^2}$, $s_n(x)=\sin(k_n(x+1))$. 因 $s_n(\pm1)=0$, 对 $f\in H^1$ 分部积分得 $(f',s_n)_{L^2}=-k_nf_n$. 由 Parseval 等式,

$$
c|f_0|^2+\sum_{n\ge1}(c+k_n^2)|f_n|^2
=c\|f\|_2^2+\|f'\|_2^2.
$$

反过来, 若左边有限, 对余弦部分和之差用此式, 可知部分和在 $H^1$ 中是 Cauchy 列. 它们在 $L^2$ 中的极限是 $f$, 故 $f\in H^1$. Krein 一列的能量多了一个负的边界项, 下面从这一项算起.

## 12.3 正性与自伴性来自哪里

> [!note] 引理 12.1. Krein 算子的能量恒等式

若 $f\in D(A_c)$, 则

$$
(A_cf,f)_{L^2}=\int_{-1}^1|f'|^2\,dx
-\frac{|\Delta f|^2}{2}+c\int_{-1}^1|f|^2\,dx
\ge c\|f\|_{L^2}^2.
\tag{12.2}
$$

^krein-energy

$A_0$ 的核恰为 $\operatorname{span}\{1,x\}$.

**证明.**

由边界条件, 分部积分产生的边界项为 $-[f'\overline f]_{-1}^1=-\Delta f\overline{\Delta f}/2$. 又 $\Delta f=\int_{-1}^1f'(x)\,dx$, 由 Cauchy–Schwarz 不等式得 $|\Delta f|^2\le2\|f'\|_2^2$, 即得所需下界. 若 $A_0f=0$, 则弱意义下 $f''=0$, 所以 $f$ 是仿射函数; 反过来, 所有仿射函数都满足边界条件. $\square$

> [!example] 例 12.2. 负边界项扣除了什么

对任意 $f\in H^1(-1,1)$, 令 $b=\Delta f/2$, 即 $f'$ 的平均值. 展开平方得到

$$
\int_{-1}^1|f'|^2-\frac{|\Delta f|^2}{2}
=\int_{-1}^1|f'-b|^2.
\tag{12.3}
$$

^krein-derivative-variance

负的边界项恰好扣除了平均斜率的能量. 右端为零当且仅当 $f'=b$ 几乎处处成立, 即 $f=a+bx$. 这一计算只用了 $f$ 的端点值, 不要求 $f'$ 有端点值.

例如 $f=x$ 时, $\|f'\|_2^2=2$ 被边界项全部抵消; $f=x^2$ 时, 平均斜率为零, 导数能量 $8/3$ 全部保留. 加上 $c\|f\|_2^2$ 后, 非零仿射函数的能量也严格为正.

> [!note] 定理 12.1. 自伴性, 可逆性与离散谱

^krein-resolvent

$A_c$ 在 $L^2(-1,1)$ 中稠密定义且自伴, $A_c\ge cI$. 逆算子 $A_c^{-1}$ 处处定义, 有界且紧. $A_c$ 的谱是离散的, 其本征函数构成完备系.

**证明.**

$C_c^\infty(-1,1)\subset D(A_c)$ 保证定义域稠密. 对 $f,g\in D(A_c)$, Green 边界形式为

$$
[-f'\overline g+f\overline{g'}]_{-1}^1
=-\tfrac12\Delta f\overline{\Delta g}
+\tfrac12\Delta f\overline{\Delta g}=0,
$$

所以 $A_c$ 对称.

给定 $h\in L^2$, 先解 $-f''+cf=h$. 记 $\kappa=\sqrt c$. 由变参数公式可取特解

$$
F(x)=-\int_{-1}^x\frac{\sinh(\kappa(x-t))}{\kappa}h(t)\,dt.
$$

核及其一阶导数有界, 故 $F,F'$ 有界. 再求导得 $F''=cF-h\in L^2$, 所以 $F\in H^2$. 通解为 $F(x)+a\cosh(\kappa x)+b\sinh(\kappa x)$. 令 $f'(\pm1)-\Delta f/2=0$, 得到关于 $a,b$ 的两个线性方程. 若系数矩阵不可逆, 齐次问题就有非零解, 与 [[#^krein-energy|(12.2)]] 矛盾. 因而解存在且唯一.

由 $c\|f\|_2^2\le(h,f)_{L^2}\le\|h\|_2\|f\|_2$, 逆算子 $B=A_c^{-1}$ 满足 $\|B\|\le1/c$. 将 $f=Bh$, $g=Bk$ 代入 $A_c$ 的对称性等式得 $(Bh,k)=(h,Bk)$, 故 $B$ 自伴.

回到 $A_c$ 本身. 由对称性已有 $A_c\subset A_c^*$. 若 $v\in D(A_c^*)$ 且 $A_c^*v=w$, 对任意 $h\in L^2$ 取 $f=Bh$, 则 $(h,v)=(Bh,w)=(h,Bw)$. 故 $v=Bw\in D(A_c)$, 从而 $A_c=A_c^*$.

还要证明 $B$ 紧. 对 $f=Bh$, 由 $f''=cf-h$ 得 $\|f''\|_2\le2\|h\|_2$. 写 $f=a+bx+R$, 其中 $R(0)=R'(0)=0$, $R''=f''$. 从 $0$ 积分两次得 $\|R\|_{H^2}\le C\|f''\|_2$, 又 $2|a|^2+2|b|^2/3=\|f-R\|_2^2$. 因此 $B\colon L^2\to H^2$ 有界, 再用[[自伴边界条件与Hilbert空间框架#^sobolev-compact|紧嵌入]] $H^1\hookrightarrow L^2$ 即得紧性.

$B$ 单射, 由[[完备性与Fourier收敛#^compact-spectral|紧自伴谱定理]]可取完备正交规范本征系. 若 $Be=\eta e$, 则 $\eta\ne0$, $e=\eta^{-1}Be\in D(A_c)$, $A_ce=\eta^{-1}e$. 由 $A_c\ge cI$ 知 $\eta>0$. 因 $B$ 的本征值趋于零, 其倒数趋于正无穷. 故[[右定算子与左定空间#^leftdef-spectrum|第 11 章的谱刻画]]适用于 $A_c$, 这些倒数就是它的全部谱点. $\square$

## 12.4 显式谱与奇偶分解

> [!note] 命题 12.1. 完整本征函数表

$A_c$ 的一组完备正交本征函数为

$$
\{1,x\}\ \cup\ \{\cos(n\pi x):n\ge1\}
\ \cup\ \{\sin(\mu_nx):n\ge1\},
\tag{12.4}
$$

^krein-spectrum-table

其中 $\mu_n$ 是 $\tan\mu=\mu$ 在 $(n\pi,n\pi+\pi/2)$ 内的唯一根. 按重数列出全谱, 前两项对应仿射函数, 以后余弦支与正弦支交替出现:

$$
\lambda_1=\lambda_2=c,\qquad
\lambda_{2n+1}=c+n^2\pi^2,\qquad
\lambda_{2n+2}=c+\mu_n^2\quad(n\ge1).
$$

**证明.**

由 $A_c\ge cI$, 写本征值为 $c+k^2$, $k\ge0$. 当 $k=0$ 时恰得仿射函数. 设 $k>0$, 则 $f(x)=a\cos kx+b\sin kx$, $\Delta f/2=b\sin k$. 将两个端点的条件相减和相加, 分别得到

$$
ak\sin k=0,\qquad b(k\cos k-\sin k)=0.
$$

偶部非零时, $k=n\pi$ 且 $b=0$. 奇部非零时, $\cos k\ne0$, $\tan k=k$, 此时 $a=0$.

对 $n\ge1$, $\tan k-k$ 在 $(n\pi,n\pi+\pi/2)$ 上的导数为 $\tan^2 k>0$, 函数值从 $-n\pi$ 趋向正无穷, 故恰有一根. 在 $(0,\pi/2)$ 上该函数从零严格增加; 其余半周期内 $\tan k<0$, 故无遗漏. 由 $n\pi<\mu_n<(n+1)\pi$ 得上述排序. 不同本征值的本征函数由自伴性相互正交, $1$ 与 $x$ 也正交. 完备性由[[#^krein-resolvent|前一定理]]保证. $\square$

> [!example] 例 12.3. 重数二不是两个不同的特征值

$1/\sqrt2$ 与 $\sqrt{3/2}\,x$ 是本征值 $c$ 的两个正交规范向量. 按[[特征值渐近与Weyl公式#^counting|计数函数的定义]], $N(c)=2$, 下一项是 $\lambda_3=c+\pi^2$. 这两个方向在[[谱逼近与最优子空间#^two-long-axes|第 19 章的逼近问题]]中给出两条等长的最长半轴. 分离边界条件下的单重性在这里不再成立.

式 [[#^krein-spectrum-table|(12.4)]] 中的 $n$ 是分支下标. 按全谱序号 $j$ 计, 上述频率区间给出 $\lambda_j\asymp j^2$ (固定 $c>0$). [[分数阶门槛与高阶相容多项式#^ch15-modes|第 15 章]]将先把各模态归一化, 再用它们计算谱系数.

## 12.5 第一左定空间为什么没有导数边界条件

> [!note] 定义 12.2. Krein 能量型

在整个 $H^1(-1,1)$ 上定义

$$
q_c(f,g)=\int_{-1}^1(f'\overline{g'}+cf\overline g)\,dx
-\frac{\Delta f\overline{\Delta g}}2.
\tag{12.5}
$$

^krein-form

由[[自伴边界条件与Hilbert空间框架#^sobolev-traces|迹定理]], $\Delta f,\Delta g$ 均有意义. 记 $\mathcal H_c^s=D(A_c^{s/2})$, 相应的内积和范数分别记为 $(\cdot,\cdot)_{s,c}$ 和 $\|\cdot\|_{s,c}$.

> [!note] 定理 12.2. 第一左定空间与普通 $H^1$

^krein-first-scale

$q_c$ 是 $H^1(-1,1)$ 上的内积, 其范数与普通 $H^1$ 范数等价, 且

$$
\mathcal H_c^1=H^1(-1,1),\qquad
(f,g)_{1,c}=q_c(f,g).
$$

这个空间不要求 $f'(-1)$ 或 $f'(1)$ 存在.

**证明.**

由 [[#^krein-derivative-variance|(12.3)]], $c\|f\|_2^2\le q_c(f,f)\le\|f'\|_2^2+c\|f\|_2^2$. 要反过来控制 $\|f'\|_2$, 还得估计被扣掉的平均斜率. 设 $\ell=a+bx$ 是连接 $f$ 两端点的直线, $h=f-\ell\in H_0^1(-1,1)$. 因 $b=\Delta f/2$, $h'=f'-b$, 有

$$
q_c(f,f)=\|h'\|_{L^2}^2+c\|f\|_{L^2}^2.
$$

由 $h(x)=\int_{-1}^x h'(t)\,dt$ 得 $\|h\|_2\le2\|h'\|_2$. 又 $\int_{-1}^1x\ell(x)\,dx=2b/3$ 且 $\int_{-1}^1 h'=0$, 故

$$
|b|\le\sqrt{3/2}(\|f\|_{L^2}+\|h\|_{L^2}),\qquad
\|f'\|_{L^2}^2=2|b|^2+\|h'\|_{L^2}^2.
$$

代入 $\|h'\|_2^2\le q_c(f,f)$ 和 $\|f\|_2^2\le q_c(f,f)/c$, 得 $\|f\|_{H^1}^2\le C_c q_c(f,f)$. 故两种范数等价, $H^1$ 在 $q_c$ 下也完备.

取 $A_c$ 的 $L^2$ 完备正交规范本征系 $e_j$, 对应本征值为 $\lambda_j$. 对 $f\in H^1$ 分部积分时, 只用 $e_j$ 的边界条件:

$$
[f\overline{e_j'}]_{-1}^1=\tfrac12\Delta f\overline{\Delta e_j},\qquad
q_c(f,e_j)=(f,A_ce_j)_{L^2}=\lambda_j(f,e_j)_{L^2}.
$$

第一式中的边界贡献恰与 [[#^krein-form|(12.5)]] 中的边界项抵消. 由第二式, $e_j/\sqrt{\lambda_j}$ 在 $q_c$ 下正交规范. 若 $f$ 与它们全都 $q_c$ 正交, 则 $f$ 与全部 $e_j$ 都 $L^2$ 正交, 所以 $f=0$. 由[[特征函数正交性与广义Fourier级数#^orthogonal-completeness|正交补判据]], 这组向量在 $H^1$ 中完备. Parseval 等式给出

$$
q_c(f,f)=\sum_j\lambda_j|(f,e_j)_{L^2}|^2.
$$

反之, 若 $f\in L^2$ 使右边有限, 将此式用于本征部分和之差, 可知部分和在 $q_c$ 范数下是 Cauchy 列, 从而收敛到某个 $H^1$ 函数. 由 $H^1\hookrightarrow L^2$ 的连续性, 该极限就是 $f$. 这证明了空间等式; 内积等式由极化得到. $\square$

> [!note] 注 12.1. 型域与算子域

$\mathcal H_c^1=H^1$ 中两端函数值可任取, 而 $\mathcal H_c^2=D(A_c)$ 中的函数还要满足两条导数边界条件. 当 $c=0$ 时, $q_0(f,f)^{1/2}$ 只是半范数, 它在整个仿射函数空间上为零.

## 12.6 在左定空间中重新实现算子

固定移位 $c>0$. 对 $s\ge0$, 由[[右定算子与左定空间#^leftdef-operator|左定算子的定义]], $A_c$ 在 $\mathcal H_c^s$ 中的实现为

$$
D(A_{c,s})=\mathcal H_c^{s+2},\qquad A_{c,s}f=A_cf.
$$

事实上, 设 $f=\sum_j f_je_j\in\mathcal H_c^s$. 要使 $A_cf$ 有定义且仍属于这一层, 充要条件是 $\sum_j\lambda_j^s|\lambda_j f_j|^2=\sum_j\lambda_j^{s+2}|f_j|^2<\infty$. 由[[右定算子与左定空间#^leftdef-spectrum|第 11 章的酉等价]], $f\mapsto A_c^{s/2}f$ 将 $A_{c,s}$ 送回 $L^2$ 中的 $A_c$, 故 $A_{c,s}$ 自伴且下界为 $c$.

例如 $s=2$ 时, 除了 $f$ 本身, $A_cf$ 也须满足 Krein 条件. 所以 $D(A_{c,2})=\mathcal H_c^4=D(A_c^2)$, 而非整个 $\mathcal H_c^2$. [[分数阶门槛与高阶相容多项式#^ch15-square-domain|第 15 章的平方域判据]]将把第二组条件写成对 $f''$ 的要求.

> [!example] 例 12.4. 同一个多项式的端点插值与正交投影

^two-affine-maps

取 $f(x)=(1-x^2)^2$. 因为 $f(\pm1)=f'(\pm1)=0$, 所以 $f\in\mathcal H_c^2$.
[[边界相容多项式与稳定基#^affine-second-data|第 18 章]]用一条直线连接两个端点, 得到零函数.
[[高阶左定空间中的构造与删项#^repeat-primitive|第 20 章]]则要求减去仿射函数后, 余项与 $1,x$ 都正交. 记这一正交投影为 $\Pi$. 因为 $f$ 为偶函数, 它在 $x$ 方向的分量为零, 从而

$$
\Pi f=\frac{(f,1)_{L^2}}{(1,1)_{L^2}}\,1
=\frac12\int_{-1}^1(1-2x^2+x^4)\,dx
=1-\frac23+\frac15=\frac8{15}.
$$

改用左定内积会改变投影吗? 对 $g\in\mathcal H_c^s$ 和仿射函数 $v$, 由[[右定算子与左定空间#^eq-leftdef-scale|谱权公式]]和 $A_cv=cv$ 得

$$
(g,v)_{s,c}=c^s(g,v)_{L^2}.
$$

所以各阶的正交投影仍是 $\Pi$. 插值与投影的区别在于前者匹配端点值, 后者匹配两个矩.

## 12.7 习题

本节习题的解答见[[#习题解答|本页末尾]].

##### 习题 12.1

[[#习题 12.1 的解答|查看解答]]

**[基础]** 直接验证 $x^2\in\mathcal H_c^1$ 但 $x^2\notin\mathcal H_c^2$.

##### 习题 12.2

[[#习题 12.2 的解答|查看解答]]

**[基础]** 求 $q_c(1,1)$, $q_c(x,x)$ 和 $q_c(1,x)$, 并把 $1,x$ 在第一左定内积下归一化.

##### 习题 12.3

[[#习题 12.3 的解答|查看解答]]

**[主线]** 证明 $\|\sin(\mu_nx)\|_{L^2(-1,1)}^2=\mu_n^2/(1+\mu_n^2)$.

##### 习题 12.4

[[#习题 12.4 的解答|查看解答]]

**[主线]** 对 $f,g\in D(A_c)$ 展开 $(A_cf,A_cg)_{L^2}$, 写出第二左定内积的导数与边界表达式.

## 本章小结

未移位的能量只度量导数对平均斜率的偏离. 正移位使两个仿射模态都有正的能量. 在第一左定空间中可以对全部多项式作正交化; 在第二左定空间中, 首先要选出满足 Krein 边界条件的多项式.

## 标准参考与延伸阅读

[[Zettl参考映射#^src-jones-ii|Jones–Littlejohn–Quintero Roba]], *Krein–Sobolev Orthogonal Polynomials II*, Axioms 14 (2025), 115, 第 1–3 节, 特别是式 (2)–(4), (7)–(10). 文中的 $\mathcal K_c$ 即本章的 $A_c$. 自伴性, 逆算子的紧性和型域的刻画均在本章直接证明.

## 习题解答

#### 习题 12.1 的解答

[[#习题 12.1|返回题目]]

**[基础]** 令 $f(x)=x^2$. 由[[#^krein-first-scale|型域的刻画]], $f\in H^1=\mathcal H_c^1$. 虽有 $f\in H^2$, 但 $f'(-1)=-2$, $f'(1)=2$, 均不等于 $\Delta f/2=0$, 故 $f\notin\mathcal H_c^2$.

#### 习题 12.2 的解答

[[#习题 12.2|返回题目]]

**[基础]** 对仿射函数, 导数项与边界项相消, 所以 $q_c$ 等于 $c$ 倍的 $L^2$ 内积. 因此 $q_c(1,1)=2c$, $q_c(x,x)=2c/3$, $q_c(1,x)=0$. 归一化后分别为 $(2c)^{-1/2}$ 与 $\sqrt{3/(2c)}\,x$.

#### 习题 12.3 的解答

[[#习题 12.3|返回题目]]

**[主线]** 直接积分得

$$
\int_{-1}^1\sin^2(\mu_nx)\,dx
=1-\frac{\sin(2\mu_n)}{2\mu_n}.
$$

由 $\sin\mu_n=\mu_n\cos\mu_n$ 得 $\sin(2\mu_n)/(2\mu_n)=\cos^2\mu_n=1/(1+\mu_n^2)$, 故所求范数的平方为 $\mu_n^2/(1+\mu_n^2)=\sin^2\mu_n$. 再看 $\mu_n$ 所在的区间, 可知归一化后的奇模态在 $x=1$ 处取值 $(-1)^n$.

#### 习题 12.4 的解答

[[#习题 12.4|返回题目]]

**[主线]** 对 $f,g\in D(A_c)$ 展开 $(A_cf,A_cg)_{L^2}$. 两个交叉项分别分部积分, 都给出 $c\int_{-1}^1 f'\overline{g'}\,dx$. 边界项是 $-c[f'\overline g]_{-1}^1$ 和 $-c[f\overline{g'}]_{-1}^1$, 由[[#^krein-domain|Krein 条件]]均等于 $-c\Delta f\overline{\Delta g}/2$. 所以

$$
(f,g)_{2,c}=\int_{-1}^1
(f''\overline{g''}+2cf'\overline{g'}+c^2f\overline g)\,dx
-c\Delta f\overline{\Delta g}.
$$

右端对普通 $H^2$ 函数也有意义, 第二左定内积的定义域则是 $D(A_c)\times D(A_c)$.

## 相关链接

**同一模型中的正交障碍.** [[第二第三左定空间中的完备性#^shift-down|下降两阶]] · [[约束与删项后的完备性#^green-traces|两个迹的表示元]]

- [[现代左定理论的阅读入口#^rate-modes|由频率区间估计模态导数]]
- [[SL · 左定空间与完备性|返回第 10–16 章]]
- [[右定算子与左定空间|上一章]]
- [[正交多项式与Krein-Sobolev系|下一章]]
