---
title: "§46 点态收敛和紧致收敛"
date: 2026-07-28
tags: ["topology/munkres/chapter7", "topology/function-spaces"]
aliases: ["Function Spaces", "46_Function_Spaces", "Pointwise and Compact Convergence"]
---

# §46 Pointwise and Compact Convergence

> [!abstract] 核心问题 · 原书第 218–224 页
> 除了一次检查有限个点或整个定义域，还可以在每个紧集上分别控制误差。这样的极限仍连续吗？怎样在不选择值域度量的情况下描述同一种拓扑？

## 46.1 点态收敛拓扑

> [!note] 点态拓扑与定理 46.1
> 给集合 $X$ 和拓扑空间 $Y$，以 $S(x,U)=\{f\in Y^X:f(x)\in U\}$ 为子基，$x\in X$，$U$ 在 $Y$ 中开。这就是点态收敛拓扑，也称点开拓扑。序列在此拓扑中收敛恰好是逐点收敛。

**证明：** 取值就是坐标投射，所以[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数空间的点态收敛拓扑#^top-pointwise|点态拓扑]]正是积拓扑。由引理 43.3 立即得到[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/点态拓扑中的函数列收敛判据#^top-pointseq|定理 46.1]]。具体说，一个基本邻域只给出有限个取值条件，可把各点的起始下标取最大值。 $\square$ ^use-top-lecture46-pointwise

> [!example] 原书例 1
> 在 $[0,1]$ 上，$f_n(t)=t^n$ 的点态极限在 $1$ 处为 $1$，在其余点为零。因此它在 $1$ 处不连续。

这说明[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/连续函数集在点态拓扑下未必闭#^top-pointfail|连续函数集在点态拓扑下未必闭]]。要控制边界点附近的整个小区间，可以一次在一个紧集上比较函数。 ^use-top-lecture46-pointfail

## 46.2 紧收敛拓扑

> [!note] 紧收敛拓扑与定理 46.2
> 若 $X$ 是拓扑空间，$(Y,d)$ 为度量空间，在全体映射 $Y^X$ 上，以
> $$
> B_K(f,\varepsilon)=\{g:\sup_{x\in K}d(f(x),g(x))<\varepsilon\}
> $$
> 为基，$K\subseteq X$ 紧，$\varepsilon>0$。所得紧收敛拓扑也称紧致收敛拓扑。$f_n$ 在此拓扑下趋于 $f$，当且仅当对每个紧集 $K$，$f_n|_K$ 一致收敛到 $f|_K$。

若 $h\in B_K(f,\varepsilon)$，可把 $\varepsilon$ 减去 $h$ 与 $f$ 在 $K$ 上的误差上确界，所得正数就是在 $h$ 处可取的半径。两个条件同时出现时取紧集的并、剩余半径的最小值，这验证了[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/全体映射的紧收敛拓扑#^top-compactconv|基的条件]]。收敛意味着最终进入每个这样的球；反向只需对一致误差 $\varepsilon/2$ 选取起始下标，见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛与逐紧集一致收敛#^top-compactseq|定理 46.2]]。 ^use-top-lecture46-compactconv

例如 $f_n(t)=t/n$ 在实轴的每个紧集上都一致趋于零，但 $f_n(n)=1$，故不在实轴上一致趋于零。

## 46.3 紧生成空间与连续极限

> [!note] 紧生成空间
> 若集合 $A\subseteq X$ 只要对每个紧集 $K$ 都有 $A\cap K$ 在 $K$ 中开，就必在 $X$ 中开，则称 $X$ 紧生成。取补集可改用闭集检验。

**引理 46.3。** 局部紧空间和第一可数空间都是[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧生成空间#^top-kgen|紧生成空间]]。前者在点的紧邻域内检验开性；后者对 $x\in\overline B$ 取 $B$ 中的序列趋于 $x$，用该序列连同极限组成的紧集检验闭性。详见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/局部紧或第一可数空间必紧生成#^top-kgentest|两种充分条件的证明]]。 ^use-top-lecture46-kgen

**引理 46.4。** 在紧生成空间上，若 $f$ 在每个紧集上都连续，则 $f$ 连续。因为对每个开集 $V$，有 $f^{-1}(V)\cap K=(f|_K)^{-1}(V)$，故可对 $f^{-1}(V)$ 应用定义。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧生成空间上的连续性检验#^top-kgencont|限制映射的连续性检验]]。 ^use-top-lecture46-kgencont

> [!note] 定理 46.5 与推论 46.6
> 若 $X$ 紧生成、$Y$ 为度量空间，则 $C(X,Y)$ 在 $Y^X$ 的紧收敛拓扑下闭。特别地，连续函数列若在每个紧集上一致收敛到 $f$ 的限制，则 $f$ 连续。

**证明：** 若 $f$ 是闭包点，固定 $K$ 后，在 $B_K(f,1/n)$ 中逐一取连续函数。它们在 $K$ 上一致趋于 $f|_K$，故此限制连续，由引理 46.4 即得 $f$ 连续。这是[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/连续函数集在紧收敛拓扑下的闭性#^top-kclosed|定理 46.5]]。闭集包含其中所有收敛序列的极限，故有[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧生成空间上的紧收敛极限#^top-klimit|推论 46.6]]。注意这里随 $K$ 分别选列，不需要假定函数空间第一可数。 $\square$ ^use-top-lecture46-kclosed

## 46.4 三种拓扑的比较

> [!note] 定理 46.7
> 在 $Y^X$ 上，点态拓扑包含于紧收敛拓扑，紧收敛拓扑又包含于一致拓扑。$X$ 离散时第一个包含为相等，$X$ 紧时第二个包含为相等。

**证明：** 单点集紧，所以紧收敛能控制固定点的取值；一致度量中足够小的球同时控制所有紧集。离散空间的紧集有限；若 $X$ 紧，可直接取 $K=X$。详见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/一致、紧收敛和点态拓扑的比较#^top-convchain|定理 46.7 的邻域比较]]。 $\square$ ^use-top-lecture46-convchain

在实轴上取 $h_n(t)=\max\{0,1-|nt-2|\}$。每个固定点最终取值为零，但最大值 $1$ 出现在 $2/n$，故在 $[0,1]$ 上不一致趋零。配合 $t/n$ 的例子，同一空间内的两个包含都可以是严格的。

## 46.5 紧开拓扑

> [!note] 紧开拓扑与定理 46.8
> 对任意拓扑空间 $X,Y$，在 $C(X,Y)$ 上以 $[K,U]=\{f:f(K)\subseteq U\}$ 为子基，其中 $K$ 紧，$U$ 开。原书也写作 $S(K,U)$。若 $Y$ 是度量空间，这个拓扑与紧收敛拓扑相同。

**证明：** 若 $f(K)\subseteq U$，由紧像可取统一正半径，使该半径内的扰动仍落在 $U$。反过来，用有限多个半径 $\varepsilon/3$ 的开球覆盖 $f(K)$，以对应闭球在 $K$ 中的原像为紧片，在每片上要求 $g$ 落在同心的半径 $\varepsilon/2$ 的开球内。于是 $K$ 上的误差上确界至多为 $5\varepsilon/6$。这就是从[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑与紧集上一致控制#^top-co|紧开子基]]到[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/连续函数空间的紧开拓扑等于紧收敛拓扑#^top-coequal|定理 46.8]]的两个方向。 $\square$ ^use-top-lecture46-co

紧开条件只涉及开集和紧集，故 $C(X,Y)$ 的紧收敛拓扑不依赖于 $Y$ 的相容度量。若 $X$ 紧，一致拓扑也不依赖于它。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛拓扑与相容度量的选择#^top-coindep|推论 46.9]]。 ^use-top-lecture46-coindep

## 46.6 赋值、参数族与同伦

> [!note] 定理 46.10–46.11
> 赋予 $C(X,Y)$ 紧开拓扑。若 $X$ 局部紧 Hausdorff，赋值映射 $e(x,f)=f(x)$ 在 $X\times C(X,Y)$ 上连续。对任意 $X,Y,Z$，连续映射 $f:X\times Z\to Y$ 总诱导连续的 $F:Z\to C(X,Y)$，其中 $F(z)(x)=f(x,z)$。在 $X$ 局部紧 Hausdorff 时，逆向也成立。

**证明：** 若 $f(x)\in V$，在 $X$ 局部紧 Hausdorff 的条件下取紧邻域 $K\subseteq f^{-1}(V)$，则 $\operatorname{Int}K\times[K,V]$ 整个送入 $V$。这证明了[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑下赋值映射的联合连续性#^top-evalmap|赋值的联合连续性]]。因此若 $F$ 连续，$f(x,z)=e(x,F(z))$ 也连续。 ^use-top-lecture46-evalmap

正向则只需对 $f(K\times\{z_0\})\subseteq U$ 应用管引理：在 $K\times Z$ 内得到 $z_0$ 的开邻域 $W$ 使 $f(K\times W)\subseteq U$，即 $F(W)\subseteq[K,U]$。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/二元连续映射与连续参数族#^top-adjoint|定理 46.11 的双向证明]]。 $\square$ ^use-top-lecture46-adjoint

> [!example] 同伦就是一条道路吗？
> 若 $h:X\times[0,1]\to Y$ 连续，$h(x,0)=f(x)$ 且 $h(x,1)=g(x)$，它给出从 $f$ 到 $g$ 的同伦；令 $H(t)=h(\,\cdot\,,t)$ 就得到函数空间中的一条道路。

若 $X$ 局部紧 Hausdorff，[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/同伦与函数空间中的道路#^top-homotopy|道路也能还原成同伦]]。若再要证明两个函数空间本身同胚，则还须检验对应与逆对应作为算子的连续性。补充条目[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑的指数律#^top-exp|紧开拓扑的指数律]]在 $Z$ 也为 Hausdorff 空间的条件下给出证明。 ^use-top-lecture46-homotopy

## 46.7 习题解析

> [!info] 旧讲义题号
> 下列题号、题面和解答沿用旧稿，题号不作原书定位。旧题 45.1 中的稠密性不能由 $T_1$ 条件推出：从连通区间到二点离散空间的连续映射只能是常值映射，指定两个点的值不同就得到与它们不交的点态开集。

> [!question] **习题 45.1**
> 证明点态收敛拓扑中，$C(X,Y)$ 的闭包是 $Y^X$（当 $Y$ 是 T₁ 时，只有连续函数序列的点态极限才属于闭包）。
**证明**：点态收敛拓扑中，连续函数序列的极限不一定连续。$\square$

> [!question] **习题 45.2-45.4**
> 关于紧开拓扑的连续性、赋值映射 $e:C(X,Y)\times X\to Y$（$e(f,x)=f(x)$）的连续性等。$\square$

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Compactness_in_Metric_Spaces|§45 度量空间中的紧致性]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Ascolis_Theorem|§47 Ascoli 定理]]
- 分篇：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#§46　点态收敛和紧致收敛|§46 分篇目录]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|Chapter 7 Overview]]
