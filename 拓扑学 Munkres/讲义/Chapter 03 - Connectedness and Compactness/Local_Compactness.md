---
title: "§29 局部紧致性"
date: 2026-07-08
tags:
  - topology/munkres/chapter3
  - topology/compactness
  - topology/local-compactness
aliases:
  - "Local Compactness"
  - "29_Local_Compactness"
---

# §29 Local Compactness

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#§29　局部紧性|分篇查阅 · §29 局部紧性]]

> [!abstract] 核心问题
> 如何让空间在"局部"层面是紧的？如何通过添加一个点将局部紧 Hausdorff 空间紧化？

## 29.1 局部紧致性

> [!note] **定义 29.1（局部紧 / Locally Compact）**
> $X$ 称为 **局部紧的 (locally compact)**，若对每个 $x \in X$，存在 $X$ 的紧子集 $C$ 使得 $x \in \operatorname{Int}(C)$（即 $C$ 包含 $x$ 的一个邻域）。

> [!note] 定理 29.2（第 142 页）
> 在 Hausdorff 空间中，$x$ 有一个紧邻域，当且仅当对每个开邻域 $U\ni x$ 都能选开集 $V$ 使 $x\in V\subseteq\overline V\subseteq U$ 且 $\overline V$ 紧。

**证明：** 从一个紧邻域 $K$ 出发，$K\setminus U$ 紧且不含 $x$。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|引理 26.4]]，取不交开集 $G,H$ 分别包含 $x$ 和 $K\setminus U$。取 $V=G\cap\operatorname{Int}K$，由于 $K$ 闭，$\overline V\subseteq K\setminus H\subseteq U$，且是 $K$ 的闭子集，因而紧。反向取 $U=X$ 即可。这个[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的紧闭包邻域判据#^top-localsmall|点态证明]]只用到 $x$ 有紧邻域。 $\square$ ^use-lecture-29-shrink

**推论 29.3。** 局部紧空间的闭子空间仍局部紧，只要把原紧邻域与闭子空间相交。若环境还是 Hausdorff 空间，则开子空间也局部紧：把上述 $U$ 取为该开子空间，用 $\overline V$ 作紧邻域。见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的开闭子空间遗传#^top-locinherit|开闭子空间的两种证法]]。 ^use-lecture-29-inherit

> [!example] **例 29.1**
> - $\mathbb{R}^n$ 局部紧（每个点有紧邻域：闭球）；
> - $\mathbb{Q}$ 不局部紧（任何区间包含无理极限点，闭包不是紧的）；
> - 任意紧空间是局部紧的；
> - 有上确界性质的全序集取序拓扑后局部紧：用两侧的点作端点（若本身是端点，就用该点），得到包含一个开邻域的紧闭区间；
> - $\mathbb{R}^\omega$（积拓扑）不局部紧（任何基开集 $\prod U_n$ 中只有有限个 $U_n \neq \mathbb{R}$，其闭包 $\prod \overline{U}_n$ 不是紧的——因无限积中紧需每个因子紧，但 $\overline{U}_n = \mathbb{R}$ 对几乎所有 $n$）。

## 29.2 单点紧化

> [!note] **定理 29.1（单点扩张）** ^thm-29-1
> $X$ 是局部紧 Hausdorff 空间，当且仅当能只加一个点 $\infty$ 得到紧 Hausdorff 空间 $Y$，其中 $X$ 保持原子空间拓扑。这样的 $Y$ 在固定 $X$ 的同胚下唯一。

**证明：** 局部紧且 Hausdorff 时，取原开集和所有 $Y\setminus K$（$K\subseteq X$ 紧）作开集。开覆盖中先选含新点的一项，余下的紧集只需有限项。用原点的紧邻域的内部与该紧邻域在 $Y$ 中的补，就能分离原点和新点。反向在 $Y$ 中分离 $x$ 与 $\infty$，新点开邻域的补给出 $x$ 的紧邻域。因含新点的开集的补恰为 $X$ 中的紧集，拓扑唯一。见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/单点紧化与无穷远邻域#^top-one|开集公理、必要性与唯一性的完整证明]]。 $\square$ ^use-lecture-29-extension

**何时称为紧化？** 还须 $X$ 在 $Y$ 中稠密。若 $X$ 已紧，新点孤立；若 $X$ 非紧，任何一个紧集都盖不住 $X$，故每个新点邻域都遇到 $X$。此时称 $Y$ 为单点紧化。

**推论 29.4。** $X$ 局部紧且 Hausdorff，当且仅当它同胚于紧 Hausdorff 空间的某个开子空间。正向注意 $X$ 是新点的开补集，反向用推论 29.3。见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧 Hausdorff 空间的开子空间刻画#^top-opencompact|开子空间刻画]]。 ^use-lecture-29-open

> [!example] **例 29.2**
> - $n\ge1$ 时，$S^n$ 是 $\mathbb{R}^n$ 的单点紧化：$S^n \cong \mathbb{R}^n \cup \{\infty\}$（通过球极投影）。
> - $\mathbb{N}$ 的单点紧化同胚于 $\{0\} \cup \{\frac{1}{n} \mid n \in \mathbb{N}^+\}$（收敛序列及其极限）。

## 29.3 习题解析

> [!question] **习题 29.1**
> 证明有理数集 $\mathbb{Q}$ 不是局部紧的。

**证明**：取 $0 \in \mathbb{Q}$。假设存在紧集 $C \subseteq \mathbb{Q}$ 和 $\mathbb{Q}$ 中开集 $U$ 满足 $0 \in U \subseteq C$。$U$ 包含 $(-\varepsilon, \varepsilon) \cap \mathbb{Q}$。取无理数 $r \in (-\varepsilon, \varepsilon)$。存在 $\mathbb{Q}$ 中序列 $(q_n) \subseteq U$ 使 $q_n \to r$。在 $\mathbb{Q}$ 中 $(q_n)$ 无收敛子列（极限 $r$ 不在 $\mathbb{Q}$ 中），故 $C$ 不列紧。但 $\mathbb{Q}$ 可度量化，从而 $C$ 不紧，矛盾。$\square$

> [!question] **习题 29.2**
> 证明局部紧 Hausdorff 空间的开子集是局部紧的。

**证明**：设 $U \subseteq X$ 开，$x \in U$。由 $X$ 局部紧，存在 $X$ 中紧集 $C$ 和 $X$ 中开集 $V$ 满足 $x \in V \subseteq C$。则 $U \cap V$ 在 $U$ 中开，$U \cap C$ 在 $X$ 中是闭的（因 Hausdorff 中紧集闭）……需要更细致：$U \cap C$ 作为 $C$ 的闭子集是紧的（定理 26.2）。而 $x \in U \cap V \subseteq U \cap C$，且 $U \cap V$ 在 $U$ 中开。$\square$

> [!question] **习题 29.3**
> 证明局部紧 Hausdorff 空间的闭子集是局部紧的。

**证明**：设 $F \subseteq X$ 闭，$x \in F$。由 $X$ 局部紧 Hausdorff，存在 $X$ 中紧集 $C$ 和开集 $U$ 满足 $x \in U \subseteq C$。则 $F \cap C$ 是紧集（$C$ 紧，$F \cap C$ 在 $C$ 中闭），且 $x \in F \cap U \subseteq F \cap C$。$F \cap U$ 是 $F$ 中 $x$ 的邻域。$\square$

> [!question] **习题 29.4**
> 证明 $\mathbb{R}^\omega$（积拓扑）中任何一个基开集 $\prod U_n$（除有限个外 $U_n = \mathbb{R}$）的闭包不是紧的。

**证明**：$\overline{\prod U_n} = \prod \overline{U}_n$。对几乎所有的 $n$，$\overline{U}_n = \overline{\mathbb{R}} = \mathbb{R}$，不紧。在积拓扑下，若乘积紧则每个因子紧。$\mathbb{R}$ 不紧，故乘积不紧。$\square$

> [!question] **习题 29.5**
> 设 $X$ 局部紧 Hausdorff。证明 $X$ 的每个紧子集是闭集（已由定理 26.3 给出，但需要 $X$ Hausdorff 即可）。

**证明**：Hausdorff 空间中紧子集闭——定理 26.3 已证。$\square$

> [!question] **习题 29.7**
> 设 $X$ 局部紧 Hausdorff。证明 $X$ 有一个由闭包为紧的开集构成的基。

**证明**：对每个 $x \in X$ 和开邻域 $U \ni x$，取开集 $V$ 满足 $x \in V \subseteq \overline{V} \subseteq U$ 且 $\overline{V}$ 紧。所有这样的 $V$ 构成所需之基。这恰是局部紧 Hausdorff 空间的标准特征。$\square$

> [!question] **习题 29.9**
> 设 $f: X \to Y$ 是局部紧 Hausdorff 空间之间的连续满射，且 $f$ 是**真映射 (proper)**（紧集的原像紧）。证明 $Y$ 局部紧。

**证明**：取 $y \in Y$。因 $f$ 满，存在 $x \in f^{-1}(\{y\})$。由 $X$ 局部紧，$x$ 有紧邻域 $C$。$f(C)$ 紧（定理 26.5），且 $y \in f(\operatorname{Int}(C)) \subseteq \operatorname{Int}(f(C))$（因 $f$ 开？不一定）。需要真映射的条件。$\square$

## 相关链接

- 上一节：[[Limit_Point_Compactness|§28 Limit Point Compactness]]
- 下一章：[[Chapter_04_Overview|Chapter 4: Countability and Separation Axioms]]
- 返回总览：[[Chapter_03_Overview|Chapter 3 Overview]]

## 跨主题参照

- [[高等概率论/结构化笔记/01_上册_测度论基础/局部紧空间上的测度与Riesz表示#11.1.1 局部紧性与紧支撑函数|局部紧空间上的测度与Riesz表示]]。看局部紧 Hausdorff 假设如何进入紧支撑函数与 Radon 测度的理论。
