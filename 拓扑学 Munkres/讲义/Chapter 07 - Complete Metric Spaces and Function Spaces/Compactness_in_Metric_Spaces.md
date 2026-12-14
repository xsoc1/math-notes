---
title: "§45 度量空间中的紧致性"
date: 2026-07-28
tags: ["topology/munkres/chapter7", "topology/compactness-metric"]
aliases: ["Compactness in Metric Spaces"]
---

# §45 Compactness in Metric Spaces

> [!abstract] 核心问题 · 原书第 213–218 页
> 实轴上的闭有界集紧，为什么在连续函数空间里还要检查等度连续？有限个小球要同时覆盖整族函数，每个球要求函数在所有输入处都接近。

## 45.1 全有界与完备

> [!note] 定义与定理 45.1
> 若每个 $\varepsilon>0$ 都有有限多个半径为 $\varepsilon$ 的开球覆盖 $X$，就称 $(X,d)$ 全有界（原书称完全有界）。度量空间紧当且仅当它完备且全有界。

^theorem-44-1

**证明：** 紧时，球覆盖可缩为有限子覆盖，基本列有收敛子列，因而全列收敛。反向给定序列，按半径 $2^{-j}$ 逐轮用[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/全有界空间与有限球覆盖#^top-total|全有界性]]取有限球覆盖。每轮选一个球，保留上一轮剩下的下标中落在该球内的无穷多个下标。逐轮选出严格递增的下标，则所得子列从第 $j$ 项起两两距离小于 $2^{1-j}$。由完备性它收敛，再用度量空间中列紧与紧等价。详见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧度量空间的完备性与全有界性判据#^top-totcompact|定理 45.1]]。 $\square$ ^use-top-lecture45-total

> [!example] 有界、全有界与完备
> 实轴改用 $\min\{1,|x-y|\}$ 后有界且完备，但整数两两相距一，故不全有界。通常距离下的 $(-1,1)$ 则全有界而不完备，加上两个端点才得到紧区间。

## 45.2 等度连续与函数的有限网

> [!note] 等度连续
> 设 $X$ 是拓扑空间，$(Y,d)$ 为度量空间。设 $\mathcal F\subseteq C(X,Y)$。若对每个 $a\in X$ 和每个 $\varepsilon>0$，都有开邻域 $U\ni a$，使所有 $f\in\mathcal F$、所有 $x\in U$ 都满足 $d(f(x),f(a))<\varepsilon$，则称 $\mathcal F$ 等度连续。

重点是先选 $U$ 再选 $f$。若 $X$ 还是非空紧度量空间，则可对误差 $\varepsilon/2$ 的共同开邻域覆盖用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/开覆盖的 Lebesgue 数引理#^top-lebesgue|Lebesgue 数引理]]，让相距足够近的两点落进同一邻域，从而得到与基点无关的半径。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的等度连续性#^top-equi|等度连续的两种表述]]。 ^use-top-lecture45-lebesgue

> [!note] 回顾 · Lebesgue 数引理
> 非空紧度量空间的每个开覆盖都有一个数 $r>0$，使每个直径小于 $r$ 的子集都包含在某个覆盖成员内。把它用在上述覆盖，相距小于 $r$ 的两点必落入同一个共同邻域。

^theorem-44-2

**引理 45.2：从有限网得到等度连续。** 不要求 $X$ 紧。若全族在一致度量下全有界，先取精度 $\delta=\min\{1/2,\varepsilon/3\}$ 的有限网。在 $a$ 附近同时控制各网函数的变化小于 $\delta$。给定 $f$，用同一个网函数在 $a,x$ 处各逼近一次，三个误差之和小于 $\varepsilon$。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/一致全有界的连续函数族等度连续#^top-netequi|引理 45.2 的证明]]。 ^use-top-lecture45-netequi

**引理 45.3：由等度连续构造有限网。** 这次要求 $X,Y$ 都紧。对 $\delta=\varepsilon/4$，从共同邻域中选出有限子覆盖，再把 $Y$ 用直径小于 $\delta$ 的有限多个开集覆盖。按每个中心点的函数值落在哪个开集中分类，每种实际出现的组合只选一个代表。对同一组合中的两个函数，先在覆盖当前点的邻域中心比较，再移回来，误差上确界至多 $3\delta$。这给出[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧空间之间等度连续族的有限网#^top-equinet|两种度量下的有限网]]。 ^use-top-lecture45-equinet

## 45.3 经典 Ascoli 定理

> [!note] 定理 45.4 · 经典 Ascoli 定理
> 若 $X$ 紧，$\mathbb R^k$ 取欧氏度量或平方度量，则 $\mathcal F\subseteq C(X,\mathbb R^k)$ 在一致拓扑下有紧闭包，当且仅当它等度连续且点态有界，即每个 $a$ 处的值集 $\mathcal F_a$ 有界。

**证明：** 闭包 $G$ 紧时，它在上确界度量下全有界，故有界，特别地点态有界；引理 45.2 给出等度连续。反过来，若原族满足两个条件，以一致逼近在两个输入处各估计一次，等度连续性就传给 $G$；误差小于一的逼近也把[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的点态有界性#^top-pointbound|点态有界性]]传给 $G$。 ^use-top-lecture45-pointbound

取精度为一的等度邻域的有限子覆盖。只须把有限个中心处的点值界取最大再加一，便有一个闭球容纳所有 $g(X)$，$g\in G$。该球紧，故引理 45.3 使 $G$ 全有界。又 $G$ 是完备函数空间的闭集，故完备。定理 45.1 给出紧性。见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏值函数族的经典 Ascoli 定理#^top-classic|定理 45.4 的四步证明]]。 $\square$ ^use-top-lecture45-classic

因此函数族本身紧当且仅当它在上确界度量下闭、有界，且等度连续。这里不能用截断后的距离检验有界性，否则所有函数族都自动有界。详见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏值紧函数族的闭有界与等度连续判据#^top-classiccompact|推论 45.5]]。 ^use-top-lecture45-classiccompact

## 45.4 一致收敛子列

在 $[0,1]$ 上，常函数 $f_n\equiv1/n$ 等度连续且一致有界，但零函数不在该族中。[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/区间上的 Arzelà–Ascoli 子列判据#^top-arzela|区间上的 Arzelà–Ascoli 子列判据]]允许子列极限在族外。若要极限留在原族，则须再查闭性。 ^use-top-lecture45-arzela

另一个对照是 $f_n(t)=t^n$。它们一致有界，但在 $1$ 的任意邻域内固定一点 $t<1$，有 $1-t^n\to1$，所以在 $1$ 处不等度连续。下一节用这个例子说明点态收敛也不能保住连续性。

## 45.5 习题解析

> [!info] 旧讲义题号
> 下列题号、题面和解答沿用旧稿，题号不作原书定位。这里的 44.x 是旧讲义的题签，不对应新增 §44 的 Peano 曲线。

> [!question] **习题 44.1**
> 证明全有界空间的子空间全有界。证明完备度量空间的闭子空间完备。
**证明**：直接由定义验证。$\square$

> [!question] **习题 44.2**
> 证明 $\mathbb{R}^n$ 中，有界闭集紧 $\iff$ 它是全有界且完备（Heine-Borel 的另一证法）。
**证明**：$\mathbb{R}^n$ 完备，有界 $\Rightarrow$ 全有界，闭 $\Rightarrow$ 完备子空间。$\square$

> [!question] **习题 44.3-44.4**
> 关于 Lebesgue 数的应用（一致连续性的证明等）。$\square$

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/A_Space_Filling_Curve|§44 充满空间的曲线]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Function_Spaces|§46 点态收敛和紧致收敛]]
- 分篇：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#§45　度量空间中的紧致性|§45 分篇目录]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|Chapter 7 Overview]]
