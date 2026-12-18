---
title: "Hilbert 空间中的正交几何"
date: '2026-12-19'
tags:
- SL
- spectral-theory
- sl-lecture
aliases:
- SL 特征函数正交性
- 广义 Fourier 级数
stage_type: lecture
latex_source: F:\LaTeX\SL_Spectral_Theory_Lecture\chapters\04_fourier.tex
latex_master: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.tex
latex_pdf: F:\LaTeX\SL_Spectral_Theory_Lecture\SL_Spectral_Theory_Lecture_Notes.pdf
status: audited
prerequisites:
- '[[Sturm比较定理与零点交错]]'
lecture_chapter: 4
---

# 第 4 章 Hilbert 空间中的正交几何

> [!info] 阅读位置
> [[SL · 正交展开与谱理论|正交展开与谱理论]] · [[#习题解答|本章解答]]　·　[[SL谱理论讲义总览#章节逻辑与阅读路线|返回选读路线]]

> [!abstract] 本章目标
> 用正交投影求最佳逼近, 从逼近误差看 Fourier 系数能否确定原函数.
>
> **基本问题.** 互相正交的函数何时足以表示所有函数?

在平面上, 从一点向直线作垂线, 垂足就是直线上离它最近的点. 把向量换成函数, 把点积换成积分, 仍可以用正交性求最近的函数. 但若要用无穷多个方向展开一个函数, 就有两个问题: 部分和有极限吗? 极限一定是原函数吗? 全书约定内积对第一变量线性, 对第二变量共轭线性.

## 4.1 从内积到 Hilbert 空间

> [!note] 定义 4.1. 完备性与 Hilbert 空间

内积空间 $H$ 的范数为 $\|u\|=(u,u)^{1/2}$. 若每个 Cauchy 列都在 $H$ 中有范数极限, 就称 $H$ 完备, 也称它为 Hilbert 空间. 若 $m_n\in M$ 且 $m_n\to m$ 于 $H$ 总能推出 $m\in M$, 就称子空间 $M$ 是闭的. 记 $M$ 的正交补为

$$
M^\perp=\{v\in H:(v,m)=0\text{ 对所有 }m\in M\}.
$$

当 $v\ne0$ 时, 在 $\|u-tv\|^2\ge0$ 中取 $t=(u,v)/\|v\|^2$, 得到 Cauchy–Schwarz 不等式 $|(u,v)|\le\|u\|\|v\|$. 当 $v=0$ 时两边都是零. 由此可见内积对范数极限连续, 因而 $M^\perp$ 总是闭的. 展开平方还得到平行四边形恒等式

$$
\|u+v\|^2+\|u-v\|^2=2\|u\|^2+2\|v\|^2.
$$

> [!note] 定理 4.1. 带权平方可积空间的完备性

设 $r\in C[a,b]$, $r>0$. 将几乎处处相等的可测函数视为同一元素, 则

$$
L^2_r(a,b)=\left\{f:\int_a^b r|f|^2\,dx<\infty\right\},
\qquad (f,g)_r=\int_a^b rf\bar g\,dx
$$

是 Hilbert 空间. 若 $r_-=\min r$, $r_+=\max r$, 则

$$
r_-\|f\|_2^2\le\|f\|_r^2\le r_+\|f\|_2^2.
$$

**证明.**

先证普通 $L^2$ 完备. 为了从 Cauchy 列 $(f_n)$ 构造极限函数, 选取子列使相邻两项之差 $g_k=f_{n_{k+1}}-f_{n_k}$ 满足 $\|g_k\|_2\le2^{-k}$.

取各项的可测代表, 令 $S_N=\sum_{k=1}^N|g_k|$. 由三角不等式, $\|S_N\|_2\le\sum_{k=1}^N2^{-k}\le1$. 对 $S_N^2$ 用单调收敛定理, 得 $\sum_k|g_k|\in L^2$. 因而 $f=f_{n_1}+\sum_k g_k$ 几乎处处有定义且属于 $L^2$. 将 Fatou 引理用于有限尾和的模平方, 得

$$
\|f-f_{n_m}\|_2\le\liminf_{N\to\infty}\left\|\sum_{k=m}^N g_k\right\|_2
\le\sum_{k=m}^\infty2^{-k}\longrightarrow0.
$$

原列是 Cauchy 列, 所以也收敛到 $f$. 映射 $U:L^2_r\to L^2$, $Uf=\sqrt r\,f$ 保持范数, 逆映射是 $g\mapsto g/\sqrt r$. 因而 $L^2_r$ 也完备. 将 $r_-\le r\le r_+$ 乘以 $|f|^2$ 再积分, 即得范数比较. $\square$

> [!example] 例 4.1. 缺少完备性会发生什么

在平方可和序列空间 $\ell^2$ 中, $\|x\|^2=\sum_{n\ge1}|x_n|^2$. 记 $c_{00}$ 为其中只有有限个非零项的序列组成的子空间. 向量 $(1,1/2,\ldots,1/N,0,\ldots)$ 随 $N$ 增大构成 Cauchy 列. 它在 $\ell^2$ 中的极限是 $(1/n)_{n\ge1}$, 不在 $c_{00}$ 中. 因此 $c_{00}$ 不完备.

## 4.2 投影定理与 Riesz 表示

> [!note] 定理 4.2. 到闭子空间的正交投影

^orthogonal-projection

设 $M$ 是 Hilbert 空间 $H$ 的闭子空间. 对每个 $f\in H$, 存在唯一 $m\in M$ 使

$$
\|f-m\|=\inf_{v\in M}\|f-v\|.
$$

它由 $f-m\in M^\perp$ 唯一刻画. 记 $m=P_Mf$, 则 $H=M\oplus M^\perp$, 且 $\|P_Mf\|\le\|f\|$.

**证明.**

记下确界为 $d$, 取 $m_k\in M$ 使 $\|f-m_k\|\to d$. 两个近似点的中点仍在 $M$ 中, 因而到 $f$ 的距离不小于 $d$. 对 $f-m_j,f-m_k$ 用平行四边形恒等式, 得

$$
\begin{aligned}
0\le\|m_j-m_k\|^2
&=2\|f-m_j\|^2+2\|f-m_k\|^2-4\left\|f-\frac{m_j+m_k}{2}\right\|^2\\
&\le 2\|f-m_j\|^2+2\|f-m_k\|^2-4d^2\longrightarrow0.
\end{aligned}
$$

所以 $(m_k)$ 是 Cauchy 列. 由 $H$ 完备且 $M$ 闭, 有 $m_k\to m\in M$, 从而 $\|f-m\|=d$.

对任意 $v\in M$, 实变量函数 $t\mapsto\|f-m-tv\|^2$ 在 $t=0$ 处取最小值. 在这里求导得 $-2\operatorname{Re}(f-m,v)=0$. 再以 $iv$ 代 $v$, 由 $(f-m,iv)=-i(f-m,v)$ 得虚部也为零. 反过来, 若 $f-m\perp M$, 则

$$
\|f-v\|^2=\|f-m\|^2+\|m-v\|^2\quad(v\in M),
$$

这就证明了最小性与唯一性. 取 $v=0$ 得 $\|m\|\le\|f\|$. 每个 $f$ 都唯一分解为 $m+(f-m)\in M\oplus M^\perp$. 将两个向量的分解作线性组合, 两部分仍分别属于 $M$ 和 $M^\perp$, 由唯一性知 $P_M$ 线性. $\square$

![[fig_projection.svg|400]]

**图 4.1.** 闭子空间上的最佳逼近由正交投影实现.

> [!note] 定义 4.2. 有界线性泛函

若存在 $C\ge0$ 使线性映射 $\ell:H\to\mathbb C$ 对所有 $f$ 满足 $|\ell(f)|\le C\|f\|$, 就称 $\ell$ 为有界线性泛函, 最小的 $C$ 记作 $\|\ell\|$. 此估计用于差 $f-g$ 就得到连续性. 反之, 若 $\ell$ 在零点连续, 可取 $\delta>0$ 使 $\|u\|\le\delta$ 时 $|\ell(u)|\le1$. 对 $f\ne0$ 取 $u=\delta f/\|f\|$, 就得 $|\ell(f)|\le\|f\|/\delta$.

> [!note] 定理 4.3. Riesz 表示定理

^riesz-representation

在 Hilbert 空间 $H$ 上, 每个有界线性泛函 $\ell$ 都唯一地写成 $\ell(f)=(f,g)$, 其中 $g\in H$, 且 $\|\ell\|=\|g\|$.

**证明.**

若 $\ell=0$, 取 $g=0$. 否则 $M=\ker\ell$ 是闭真子空间. 取 $\ell(z)\ne0$ 的向量 $z$, 用[[#^orthogonal-projection|正交投影]]去掉它在 $M$ 中的分量, 再令 $e=(z-P_Mz)/\|z-P_Mz\|$. 则 $e\perp M$, $\ell(e)\ne0$.

对任意 $f$, 有 $f-\ell(f)e/\ell(e)\in M$. 与 $e$ 作内积得 $(f,e)=\ell(f)/\ell(e)$. 由于第二变量共轭线性, $\ell(f)=\ell(e)(f,e)=(f,\overline{\ell(e)}e)$, 故取 $g=\overline{\ell(e)}e$.

两个表示向量之差与一切 $f$ 正交, 因而为零. Cauchy–Schwarz 不等式给出 $\|\ell\|\le\|g\|$; 当 $g\ne0$ 时, 取 $f=g/\|g\|$ 即达等号. $\square$

> [!example] 例 4.2. 把函数当作向量: 一个完整的投影计算

在 $H=L^2(-1,1)$ 中取 $M=\operatorname{span}\{1,x\}$. 这里 $1$ 和 $x$ 是两个函数向量, 而 $a+bx$ 是它们的线性组合. 由

$$
(1,x)=0,\qquad \|1\|_2^2=2,\qquad \|x\|_2^2=\frac23,
$$

得 $\|a+bx\|_2^2=2|a|^2+2|b|^2/3$. 因此 $M$ 中每个 Cauchy 列的两个坐标各自收敛, 极限函数仍在 $M$ 中. 要使误差与这两个方向都正交, 只需解方程 $(f-a-bx,1)=(f-a-bx,x)=0$, 得

$$
P_Mf=\ell_0(f)\,1+\ell_1(f)\,x,\qquad
\ell_0(f)=\frac12\int_{-1}^1 f(x)\,dx,\quad
\ell_1(f)=\frac32\int_{-1}^1xf(x)\,dx.
\tag{4.1}
$$

^projection-affine-example

坐标 $\ell_j(f)$ 是数, 取坐标的映射 $\ell_j$ 是线性泛函, 而它的 Riesz 表示向量又是函数:

$$
\ell_0(f)=(f,g_0),\quad g_0=\frac12,\qquad
\ell_1(f)=(f,g_1),\quad g_1=\frac32x.
$$

Cauchy–Schwarz 给出有界性. 取 $f=g_j/\|g_j\|_2$ 达到等号, 所以 $\|\ell_0\|=1/\sqrt2$, $\|\ell_1\|=\sqrt{3/2}$.

取 $f(x)=x^2$. 由 $\int_{-1}^1x^2\,dx=2/3$ 和 $\int_{-1}^1x^3\,dx=0$ 得 $P_Mf=1/3$. 最佳逼近误差的平方为

$$
\left\|x^2-\frac13\right\|_2^2
=\frac25-\frac49+\frac29=\frac8{45}.
$$

对任意复数 $a,b$, 正交分解进一步给出

$$
\|x^2-a-bx\|_2^2
=\frac8{45}+2\left|a-\frac13\right|^2+\frac23|b|^2.
$$

因此最优系数唯一, 但最小误差仍为正.

对一般的 $f$, 余项 $h=f-P_Mf$ 与 $1,x$ 正交, 即 $\int_{-1}^1h(x)\,dx=\int_{-1}^1xh(x)\,dx=0$. [[边界相容多项式与稳定基#^affine-second-data|第 18 章]]将从左端出发对 $h$ 积分两次, 用这两个矩确定所得函数在右端的函数值和导数值; [[高阶左定空间中的构造与删项#^repeat-primitive|第 20 章]]则在每次二重积分后减去仿射投影, 使这两个矩重新为零.

## 4.3 正交系, 基与 Fourier 系数

> [!note] 定义 4.3. 正交规范系与完备正交规范基

若 Hilbert 空间 $H$ 中的一列向量满足 $(e_n,e_m)=\delta_{nm}$, 就称 $(e_n)_{n\ge1}$ 为正交规范系. 若其有限线性组合在 $H$ 中稠密, 就称它为完备正交规范基. 这里的基允许范数收敛的无穷和, 不要求每个向量都是有限线性组合.

> [!note] 定理 4.4. Bessel 不等式, 最佳逼近与完备性判据

^orthogonal-completeness

设 $(e_n)$ 是正交规范系. 对 $f\in H$, 记 $c_n=(f,e_n)$, $P_Nf=\sum_{n=1}^Nc_ne_n$. 则

$$
\|f-P_Nf\|^2=\|f\|^2-\sum_{n=1}^N|c_n|^2,
\qquad \sum_{n=1}^\infty|c_n|^2\le\|f\|^2.
\tag{4.2}
$$

^fourier-distance

$P_Nf$ 是 $f$ 在 $\operatorname{span}\{e_1,\ldots,e_N\}$ 中的唯一最佳逼近. 下列条件等价:

(i) 正交规范系完备; (ii) 与每个 $e_n$ 都正交的向量只有零向量;

(iii) 对每个 $f$, 有 $P_Nf\to f$; (iv) 对每个 $f$, 有 Parseval 恒等式 $\|f\|^2=\sum_n|c_n|^2$.

**证明.**

当 $m\le N$ 时, $(f-P_Nf,e_m)=c_m-c_m=0$. 所以 $\|f\|^2=\|f-P_Nf\|^2+\sum_{n=1}^N|c_n|^2$. 先移项, 再用误差平方非负并令 $N\to\infty$, 就得到 [[#^fourier-distance|(4.2)]]. 对任意复数 $d_1,\ldots,d_N$, 同一正交性给出

$$
\left\|f-\sum_{n=1}^Nd_ne_n\right\|^2
=\|f-P_Nf\|^2+\sum_{n=1}^N|d_n-c_n|^2.
$$

这证明了最佳逼近. 即使还不知道这个系是否完备, Bessel 不等式也已经保证 $\sum_n|c_n|^2$ 收敛. 当 $K>N$ 时, $\|P_Kf-P_Nf\|^2=\sum_{n=N+1}^K|c_n|^2$, 故 $(P_Nf)$ 是 Cauchy 列, 在 $H$ 中有极限 $g$.

令 $M=\overline{\operatorname{span}\{e_n\}}$. 一方面 $g\in M$; 另一方面, 固定 $m$, 在 $(f-P_Nf,e_m)=0$ 中令 $N\to\infty$, 得 $(f-g,e_m)=0$. 由内积连续性, $f-g\perp M$. 因而 $g=P_Mf$.

由[[#^orthogonal-projection|投影定理]], $M=H$, $M^\perp=\{0\}$ 和对每个 $f$ 都有 $P_Mf=f$ 三者等价. 这就证明了 (i)–(iii) 等价. 再由 [[#^fourier-distance|(4.2)]] 得 (iii) 与 (iv) 等价. 其中 $M=H$ 与 $M^\perp=\{0\}$ 的等价性只用到了闭线性包, 可用于任意一族向量, 不要求它们彼此正交. $\square$

> [!note] 注 4.1. 系数趋零不等于完备

Bessel 不等式总给出 $c_n\to0$, 即使正交规范系并不完备. 这里用的是平方可和性. 经典 Fourier 级数的 Riemann–Lebesgue 引理则适用于 $L^1$ 函数.

> [!example] 例 4.3. 删掉一个方向

在 $\ell^2$ 中, 标准单位向量 $e_1,e_2,\ldots$ 构成完备基, 因为截断误差的平方是收敛级数 $\sum_n|x_n|^2$ 的尾和. 删去 $e_1$ 后仍是正交规范系, 但闭线性包变为 $\{x:x_1=0\}$, 向量 $e_1$ 的全部剩余系数都是零.

## 4.4 SL 正交性是几何的入口

设 $p\in C^1[a,b]$, $p>0$, $q,r\in C[a,b]$ 为实函数且 $r>0$, 配以两端各一个实分离边界条件. 对经典解记 $Lu=-(pu')'+qu$.

> [!note] 定理 4.5. 特征值实性, 单重性与正交性

^sl-simple-separated

每个特征值为实数, 特征空间是一维的. 不同特征值的特征函数在 $L^2_r$ 中正交.

**证明.**

Lagrange 恒等式给出

$$
\int_a^b\bigl((Lu)\bar v-u\overline{Lv}\bigr)\,dx
=\bigl[p(u\overline{v'}-u'\bar v)\bigr]_a^b.
$$

在每个端点, 由于边界条件的系数为实数, $(u,pu')$ 与 $(\bar v,p\overline{v'})$ 满足同一个非平凡的齐次线性方程. 两个向量的行列式为零, 所以边界项逐端消失.

若 $Lu=\lambda ru$, $Lv=\mu rv$, 左边就等于 $(\lambda-\bar\mu)(u,v)_r$. 先取 $v=u\ne0$, 得 $\lambda=\bar\lambda$. 再取 $\lambda\ne\mu$, 便有 $(u,v)_r=0$.

固定 $\lambda$ 后, 左端条件把初值 $(u(a),p(a)u'(a))$ 限制在一维空间内. 由初值唯一性, 同时满足两端条件的解空间至多一维; 当 $\lambda$ 是特征值时, 它恰为一维. $\square$

> [!example] 例 4.4. 正弦系数能告诉我们什么

^sine-coefficients

在 $[0,\pi]$ 上, $e_n(x)=\sqrt{2/\pi}\sin(nx)$ 是 $-u''=\lambda u$ 配两端 Dirichlet 条件的正交规范特征函数. 对 $f=1$, 有

$$
c_n=\sqrt{2/\pi}\,\frac{1-(-1)^n}{n}.
$$

部分和是最佳平方平均逼近, 极限是 $f$ 到正弦系闭线性包的投影. [[完备性与Fourier收敛#^sine-cosine-bases|第 7 章的正弦系完备性]]将说明这个投影就是 $f$, 因而 Parseval 等号成立.

> [!note] 注 4.2. 热方程的模态解释

设 $0\le\lambda_1\le\lambda_2\le\cdots$. 在热方程中, 若初值的第 $n$ 个系数为 $c_n$, 则时刻 $t$ 这一系数为 $c_ne^{-\lambda_nt}$. 若 $j$ 是使 $c_j\ne0$ 的最小指标, 则衰减最慢的因子为 $e^{-\lambda_jt}$; 若 $\lambda_j=0$, 这一模态不衰减. 提出 $e^{-\lambda_1t}$ 后, 其余模态的相对衰减率才是 $\lambda_n-\lambda_1$. 要让这组系数描述任意平方可积初值, 还需证明特征函数系完备.

## 4.5 习题

##### 习题 4.1

[[#习题 4.1 的解答|查看解答]]

**[主线]** 设 $M$ 是 Hilbert 空间 $H$ 的线性子空间. 证明 $M^\perp$ 是闭子空间, 并证明 $(M^\perp)^\perp=\overline M$.

##### 习题 4.2

[[#习题 4.2 的解答|查看解答]]

**[基础]** 在 $L^2_r(a,b)$ 中求 $f$ 到常数子空间的投影, 并写出最佳逼近误差.

##### 习题 4.3

[[#习题 4.3 的解答|查看解答]]

**[主线]** 证明任意正交规范列 $e_n$ 满足 $(f,e_n)\to0$, 但 $e_n$ 自身没有范数收敛子列.

##### 习题 4.4

[[#习题 4.4 的解答|查看解答]]

**[主线]** 对 $\ell(f)=\int_a^bf(x)\,dx$, 在 $L^2_r$ 中求 Riesz 表示向量和泛函范数.

##### 习题 4.5

[[#习题 4.5 的解答|查看解答]]

**[主线]** 求 $f(x)=x(\pi-x)$ 的正弦系数 $b_n=\frac2\pi\int_0^\pi f(x)\sin(nx)\,dx$. 仅用本章的结论和这些系数, 能说明哪些收敛性质?

## 本章小结

对正交规范系, Bessel 不等式与空间的完备性保证 Fourier 部分和收敛, 极限是原向量到闭线性包的投影. 要使每个向量都等于自己的投影, 还须证明正交补为零. 对 SL 特征函数, 第 7 章将通过紧自伴算子的谱分解证明这一点.

## 标准参考与延伸阅读

延伸阅读: [[Zettl参考映射#^src-teschl-quantum|G. Teschl]], *Mathematical Methods in Quantum Mechanics*, 作者在线的 2009 版, §1.2–§1.3 (正交基, 投影与 Riesz 表示).

## 习题解答

#### 习题 4.1 的解答

[[#习题 4.1|返回题目]]

**[主线]** 由内积的线性, $M^\perp$ 是子空间. 若 $x_n\in M^\perp$ 且 $x_n\to x$, 则对每个 $m\in M$ 有 $(x,m)=\lim_n(x_n,m)=0$, 故它闭. 对第二变量取极限又得 $M^\perp=(\overline M)^\perp$. 由[[#^orthogonal-projection|投影定理]], 每个 $x$ 可写成 $m+z$, 其中 $m\in\overline M$, $z\in M^\perp$. 若 $x\in(M^\perp)^\perp$, 则 $0=(x,z)=\|z\|^2$, 故 $x=m\in\overline M$. 反过来, $\overline M$ 中每个向量都与 $M^\perp$ 正交.

#### 习题 4.2 的解答

[[#习题 4.2|返回题目]]

**[基础]** 写 $Pf=c\cdot 1$. 由 $(f-c\cdot 1,1)_r=0$ 确定常数 $c$, 再用勾股恒等式求误差, 得

$$
c=\frac{(f,1)_r}{(1,1)_r}
=\frac{\int_a^b rf\,dx}{\int_a^b r\,dx},\qquad
\|f-Pf\|_r=\left(\|f\|_r^2-\frac{|\int_a^b rf\,dx|^2}{\int_a^br\,dx}\right)^{1/2}.
$$

最佳常数一般是复数; 公式中的绝对值平方不能换成普通平方.

#### 习题 4.3 的解答

[[#习题 4.3|返回题目]]

**[主线]** Bessel 给出 $\sum|(f,e_n)|^2\le\|f\|^2$, 故通项趋零. 但 $n\ne m$ 时 $\|e_n-e_m\|^2=2$, 任意子列都不是 Cauchy 列, 因而无范数收敛子列.

#### 习题 4.4 的解答

[[#习题 4.4|返回题目]]

**[主线]** 因 $r$ 连续且有正下界, $1/r\in L^2_r$. 由 $\ell(f)=\int_a^b f\,dx=(f,1/r)_r$ 和 Cauchy–Schwarz 不等式知 $\ell$ 有界. 所以表示向量为 $g=1/r$, 泛函范数为 $\|\ell\|=\|1/r\|_r=(\int_a^b r^{-1}\,dx)^{1/2}$.

#### 习题 4.5 的解答

[[#习题 4.5|返回题目]]

**[主线]** $f=x(\pi-x)$ 与 $\sin(nx)$ 在两端都为零. 两次分部积分并用 $f''=-2$, 得

$$
\int_0^\pi f\sin(nx)\,dx
=-\frac1{n^2}\int_0^\pi f''\sin(nx)\,dx
=\frac{2(1-(-1)^n)}{n^3}.
$$

所以 $b_n=4(1-(-1)^n)/(\pi n^3)$, 奇数项为 $8/(\pi n^3)$, 偶数项为零. 归一化后 $c_n=\sqrt{\pi/2}\,b_n$, 故 $b_n\sin(nx)=c_ne_n(x)$. 由[[#^orthogonal-completeness|最佳逼近与完备性判据]], 部分和在 $L^2$ 中收敛到 $f$ 在正弦系闭线性包中的投影. 又因 $\sum_n|b_n|<\infty$, 级数绝对且一致收敛到该投影的连续代表. 投影是否就是 $f$, 上述估计尚未回答. [[完备性与Fourier收敛#^sine-cosine-bases|第 7 章的正弦系完备性]]将给出肯定的答案.

## 相关链接

**投影与完备性.** [[正则Sturm-Liouville问题#1.3.2 例子|两端固定的弦]] · [[从L2展开到能量空间#^energy-domain-id|正弦级数的能量域]] · [[边界条件与Krein模型#^krein-first-scale|由正交补识别型域]] · [[第二第三左定空间中的完备性#^sparse-zero-vector|所有矩为零时的结论]]

**表示向量与最佳逼近.** [[特征值的变分刻画与单调性#^green-evaluation|点值与核的对角线]] · [[特征值渐近与Weyl公式#9.7.1 有限个光滑段|分段问题中的表示向量]] · [[约束与删项后的完备性#^green-traces|两个迹的表示元]] · [[现代左定理论的阅读入口#^gram-best|非正交坐标下的投影]]

- [[SL · 正交展开与谱理论|返回第 4–9 章]]
- [[Sturm比较定理与零点交错|上一章]]
- [[自伴边界条件与Hilbert空间框架|下一章]]

## 跨主题参照

- [[数学物理方程/讲义/波动方程的分离变量法#1. 空间本征振型的筛选与双初值模态叠加（课件第 2—16 页）|波动方程的分离变量法]]。看同一组空间正交坐标如何分别表示波方程的位移初值和速度初值。
