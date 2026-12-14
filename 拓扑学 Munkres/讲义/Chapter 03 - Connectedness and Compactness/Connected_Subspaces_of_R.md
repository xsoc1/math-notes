---
title: "§24 实直线的连通子集"
date: 2026-07-08
tags:
  - topology/munkres/chapter3
  - topology/connectedness
  - topology/real-line
aliases:
  - "Connected Subspaces of the Real Line"
  - "24_Connected_Subspaces_of_R"
---

# §24 Connected Subspaces of the Real Line

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#§24　实轴与道路|分篇查阅 · §24 实轴与道路]]

> [!abstract] 核心问题
> $\mathbb{R}$ 中哪些子集是连通的？答案极其简洁：恰是区间。由此得到微积分中的介值定理。

## 24.1 区间与线性连续统

> [!note] **定义 24.1（区间）**
> 全序集 $L$ 的子集 $Y$ 称为 **凸的 (convex)**（或区间），若对任意 $a < b \in Y$，整个 $[a,b] \subseteq Y$。

> [!note] **定义 24.2（线性连续统）**
> 多于一个元素的全序集 $L$ 称为 **线性连续统 (linear continuum)**，若：
> 1. $L$ 有最小上界性质；
> 2. 对任意 $x < y \in L$，存在 $z$ 使得 $x < z < y$。

>[!important] $\mathbb{R}$ 是线性连续统，有序单位正方形也是。整个 $\mathbb R^2$ 取字典序却不是：$\{0\}\times\mathbb R$ 有上界，但任何上界的第一坐标都为正，还可把这个坐标减半得到更小的上界。

## 24.2 主要定理

> [!note] **定理 24.1（线性连续统的连通子集）** ^thm-24-1
> 若 $L$ 是线性连续统（赋予序拓扑），则 $L$ 连通，且 $L$ 的每个区间（凸子集）连通。反之，$L$ 的连通子集必为区间。

**证明：** 假设某个凸子集有分离，取分居两侧的 $a<b$，并把分离截到 $[a,b]$，记两侧为 $A,B$，其中 $a\in A,b\in B$。令 $c=\sup A$，则 $c\in[a,b]$。若 $c\in A$，则 $c<b$。由开性有 $c<t\le b$ 使 $[c,t)\subseteq A$；序稠密性给出 $c<z<t$，与上界矛盾。若 $c\in B$，则 $c>a$，有 $a\le s<c$ 使 $(s,c]\subseteq B$，故 $s$ 已是 $A$ 的上界，也矛盾。反之，若子集漏掉两点间的 $r$，两条以 $r$ 为界的[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/序中的开射线与闭射线#^top-ray|开射线]]就把它分离。 $\square$ ^use-lecture-24-connected

> [!note] 推论 24.2
> 实轴及其所有区间和射线都连通。

实轴具有上确界性质，且任两异点间有中点，故可用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/线性连续统的连通子集恰为区间#^top-intervalconn|定理 24.1]]。可见实轴的连通子集恰为区间（包括单点，另允许空集）。 ^use-lecture-24-real

> [!note] **定理 24.3（介值定理 / Intermediate Value Theorem）** ^thm-24-3
> 设 $X$ 连通，$Y$ 为取序拓扑的全序集，$f:X\to Y$ 连续。若 $f(a)<r<f(b)$，则某个 $c\in X$ 满足 $f(c)=r$。

**证明：** $f(X)$ 是[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/连通空间的连续像#^top-connimage|连通空间的连续像]]，若漏掉 $r$，两条开射线与像的交就给出分离。这里不要求 $Y$ 本身连通，也不用 $Y$ 有上确界性质。 $\square$ ^use-lecture-24-ivt

## 24.3 道路连通性

> [!note] **定义 24.3（道路 / Path）**
> 空间 $X$ 中的一条**道路 (path)** 是连续映射 $f: [0,1] \to X$。点 $f(0)$ 和 $f(1)$ 分别称为道路的起点和终点。

> [!note] **定义 24.4（道路连通）**
> $X$ 称为 **道路连通的 (path-connected)**，若对任意 $x, y \in X$，存在从 $x$ 到 $y$ 的道路。

> [!note] **命题（道路连通与连通）**
> 道路连通 $\implies$ 连通。

**证明**：假设 $X$ 不连通，存在连续满射 $g: X \to \{0,1\}$。取 $x \in g^{-1}(\{0\}), y \in g^{-1}(\{1\})$。因 $X$ 道路连通，存在道路 $f: [0,1] \to X$ 连接 $x,y$。则 $g \circ f: [0,1] \to \{0,1\}$ 连续，且 $(g \circ f)(0)=0, (g \circ f)(1)=1$。但 $[0,1]$ 连通，矛盾。$\square$

> [!example] 有序单位正方形（原书例 1、例 6）
> 一条连接两条不同竖线的道路，由介值定理必须穿过中间每条竖线的内部。它们在序拓扑中是两两不交的非空开集，原像会给出参数区间中不可数多个两两不交的非空开集。这不可能，因为每个都含有理数。

详见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/有序单位正方形的连通性与道路分支#^top-ordersquare|有序正方形的上确界构造与道路分支]]。另一种障碍是振荡：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/道路连通蕴含连通#^top-pathimplies|拓扑学家的正弦曲线]]在竖段附近上下振荡，不能由一条道路从竖段走进图像。 ^use-lecture-24-counter

## 24.4 习题解析

> [!question] **习题 24.1**
> 证明 $\mathbb{R}$ 的下限拓扑 $\mathbb{R}_\ell$（基为 $[a,b)$）是不连通的。

**证明**：$(-\infty, 0)$ 和 $[0, +\infty)$ 都是 $\mathbb{R}_\ell$ 中的开集（$[0,+\infty) = \bigcup_{n}[0, n)$），二者不交且覆盖 $\mathbb{R}$，给出 $\mathbb{R}_\ell$ 的一个分离。$\square$

> [!question] **习题 24.2**
> 设 $f: S^1 \to \mathbb{R}$ 连续。证明存在 $x \in S^1$ 使得 $f(x) = f(-x)$。

**证明**：定义 $g: S^1 \to \mathbb{R}$ 为 $g(x) = f(x) - f(-x)$。则 $g(-x) = f(-x) - f(x) = -g(x)$。若 $g$ 恒为零则已证。否则存在 $x_0$ 使 $g(x_0) > 0$，则 $g(-x_0) < 0$。由于 $S^1$ 连通，$g(S^1)$ 是连通集（区间），包含正数和负数，故必包含 $0$。存在 $x$ 使 $g(x)=0$，即 $f(x)=f(-x)$。$\square$

> [!question] **习题 24.3（不动点定理的特例）**
> 设 $f: [0,1] \to [0,1]$ 连续。证明存在 $c \in [0,1]$ 使得 $f(c) = c$。

**证明**：定义 $g(x) = f(x) - x$。$g(0) = f(0) \geqslant 0$，$g(1) = f(1) - 1 \leqslant 0$。若 $g(0) = 0$ 或 $g(1) = 0$，已得不动点。否则 $g(0) > 0 > g(1)$，由介值定理，存在 $c \in (0,1)$ 使 $g(c)=0$，即 $f(c)=c$。$\square$

> [!question] **习题 24.4（拓扑学家的正弦曲线）**
> 设 $S = \{(x, \sin(1/x)) \mid 0 < x \leqslant 1\} \subseteq \mathbb{R}^2$。证明 $\overline{S} = S \cup (\{0\} \times [-1,1])$ 连通但不道路连通。

**证明**：$S$ 是 $(0,1]$ 在连续映射 $x \mapsto (x, \sin(1/x))$ 下的像，故 $S$ 连通。由引理 23.3，$\overline{S}$ 连通。

不道路连通：假设存在从 $(0,0)$ 到 $(\frac{1}{\pi}, 0)$ 的道路 $\gamma(t)=(\gamma_1(t), \gamma_2(t))$。由 $\gamma_1$ 的连续性，可取序列 $t_n \to 0^+$ 使 $\gamma_1(t_n) = \frac{1}{(2n+1/2)\pi}$（$\sin = 1$），则 $\gamma_2(t_n) \to 1 \neq 0 = \gamma_2(0)$，与 $\gamma_2$ 连续性矛盾。$\square$

> [!question] **习题 24.6**
> 证明线性连续统在序拓扑下是局部连通的（见 [[Components_and_Local_Connectedness|§25]]）。

**证明**：线性连续统的基由开区间构成，而开区间连通（定理 24.1），故每个点有一组连通的基邻域，从而空间局部连通。$\square$

> [!question] **习题 24.8**
> 设 $X$ 是全序集，赋予序拓扑。若 $X$ 连通，则 $X$ 是线性连续统。

**证明**：
1. 稠密性：假若存在 $a<b$ 之间无其他元。则 $(-\infty, b)$ 和 $(a, +\infty)$ 覆盖 $X$ 且不交（因 $a,b$ 之间无元），矛盾。
2. 最小上界性质：设 $A \subseteq X$ 非空有上界但无最小上界。考虑 $U = \{x \mid x \leqslant a \text{ 对某 } a \in A\}$ 和 $V = \{x \mid x > a \text{ 对所有 } a \in A\}$，这是 $X$ 的一个分离，矛盾。$\square$

> [!question] **习题 24.9**
> 证明 $\mathbb{R}^2$ 中删除可数个点后仍是道路连通的（从而连通）。

**证明**：设 $D \subseteq \mathbb{R}^2$ 可数。对任意 $x,y \notin D$，需构造从 $x$ 到 $y$ 的道路避开 $D$。取不共线的第三点 $z \notin D$（因 $\mathbb{R}^2$ 不可数，可避免 $D$）。由 $x$ 到 $z$、$z$ 到 $y$ 的线段只有可数个可能经过 $D$ 中的点。对于每条线段，可以在 $z$ 附近略微绕开。由于 $D$ 可数而绕行方向有不可数种，总可找到连接 $x$ 和 $y$ 的道路。$\square$

## 相关链接

- 上一节：[[Connected_Spaces|§23 Connected Spaces]]
- 下一节：[[Components_and_Local_Connectedness|§25 Components and Local Connectedness]]
- 返回总览：[[Chapter_03_Overview|Chapter 3 Overview]]
