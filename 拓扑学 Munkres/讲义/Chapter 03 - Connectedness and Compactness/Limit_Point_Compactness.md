---
title: "§28 极限点紧致性"
date: 2026-07-08
tags:
  - topology/munkres/chapter3
  - topology/compactness
  - topology/limit-point-compactness
aliases:
  - "Limit Point Compactness"
  - "28_Limit_Point_Compactness"
---

# §28 Limit Point Compactness

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#§28　极限点紧性|分篇查阅 · §28 极限点紧性]]

> [!abstract] 核心问题
> 紧致性有三种常见的"变体"——极限点紧、列紧。它们之间是什么关系？在什么条件下等价？

## 28.1 三种紧致性

> [!note] **定义 28.1（极限点紧 / Limit Point Compact）**
> $X$ 称为 **极限点紧的 (limit point compact)**，若 $X$ 的每个无限子集有极限点。

> [!note] **定义 28.2（列紧 / Sequentially Compact）**
> $X$ 称为 **列紧的 (sequentially compact)**，若 $X$ 中每个序列有收敛子列。

> [!note] **定理 28.1**
> 紧 $\implies$ 极限点紧。

**证明：** 若 $A\subseteq X$ 没有聚点，则 $A$ 闭，且每个 $a\in A$ 有开邻域只在 $a$ 处与 $A$ 相交。用这些邻域和 $X\setminus A$ 覆盖 $X$，由紧性选有限项，便知 $A$ 有限。见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间必极限点紧#^top-compactlimit|紧性与极限点]]。 $\square$ ^use-lecture-28-limit

> [!example] 原书例 1、例 2：极限点紧不推出紧
> 让 $\mathbb N$ 离散，$Y=\{0,1\}$ 取平凡拓扑。在 $\mathbb N\times Y$ 中，每个非空子集只要含 $(n,i)$，就以 $(n,1-i)$ 为聚点，因为后者的每个邻域都含前者。但按第一坐标分片的开覆盖无有限子覆盖。

若还要求 Hausdorff 性，改用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/最小不可数良序集的极限点紧性#^top-ordinalcompact|最小不可数良序集]]：每个可数集都落在某个紧初段中，全部开初段却没有有限子覆盖。 ^use-lecture-28-ordinal

> [!note] **定理 28.2（度量空间中的等价）** 
> 对度量空间 $(X, d)$，以下等价：
> 1. $X$ 紧；
> 2. $X$ 极限点紧；
> 3. $X$ 列紧。

**证明：** 第一项推出第二项已证。若极限点紧，序列值域有限时有常值子列；否则取值域的聚点 $x$。度量空间满足 $T_1$，故[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/聚点邻域中的无穷多点#^top-accinf|聚点的每个邻域含无穷多个不同的值]]，可在 $B(x,1/k)$ 内依次选下标严格递增的项，得到收敛子列。 ^use-lecture-28-subsequence

反过来设空间列紧。若某个正半径的球不能有限覆盖，就能逐次避开已取点的同半径开球，得到点距一致有正下界的序列，矛盾。非空时，任取开覆盖，用下文的列紧版本求得 Lebesgue 数 $\delta$，再选有限个半径 $\delta/3$ 的球覆盖。每球直径至多 $2\delta/3$，可换成原覆盖中含它的一项。空空间直接紧。见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^top-equiv|三种紧性的等价证明]]。 $\square$ ^use-lecture-28-equivalence

## 28.2 Lebesgue 数引理

**列紧版本。** 上述证明不能预先假设紧性。若非空列紧度量空间的某个开覆盖没有 Lebesgue 数，就有直径小于 $1/n$ 的集合 $A_n$ 不落在任何单个成员内。取 $x_n\in A_n$，抽出 $x_{n_k}\to x$。某覆盖成员包含 $B(x,r)$。当 $d(x_{n_k},x)<r/2$ 且 $1/n_k<r/2$ 时，三角不等式给出 $A_{n_k}\subseteq B(x,r)$，矛盾。这样证明[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/开覆盖的 Lebesgue 数引理#^top-lebesgue|引理 27.5 的列紧版本]]不依赖已知的紧性。 $\square$ ^use-lecture-28-lebesgue

## 28.3 习题解析

> [!question] **习题 28.1**
> 给出一个极限点紧但不紧的空间的例子。

**解**：取 $\mathbb{Z}_+$ 上赋予拓扑 $\mathcal{T} = \{\varnothing\} \cup \{U \subseteq \mathbb{Z}_+ \mid 1 \in U\}$（即包含 $1$ 的集合都是开集，再加上空集）。$\{\{1, n\}\}_{n \geqslant 2}$ 是开覆盖但无有限子覆盖（任何有限子族只覆盖有限个点），故不紧。

极限点紧：任意无限子集 $A \subseteq \mathbb{Z}_+$，$1$ 是 $A$ 的极限点——因包含 $1$ 的任意开集都包含 $A$ 中几乎所有元。$\square$

> [!question] **习题 28.2**
> 证明列紧的度量空间必为紧空间。

**证明**：设 $X$ 列紧。先证完全有界：若否，存在 $\varepsilon > 0$ 和序列 $(x_n)$ 使 $d(x_n, x_m) \geqslant \varepsilon$（对所有 $n \neq m$）。该序列无 Cauchy 子列，尤其无收敛子列，矛盾。

再证完备：Cauchy 列有子列收敛，则整体收敛（同习题 26.7）。

完备 + 完全有界 $\iff$ 紧（习题 27.5）。$\square$

> [!question] **习题 28.3**
> 设 $X$ 极限点紧，$f: X \to Y$ 连续。$f(X)$ 是否必为极限点紧？

**证明**：不成立。反例：设 $X = \mathbb{Z}_+$ 使用习题 28.1 中的拓扑，$Y$ 为可数无穷离散空间，$f$ 为恒等映射。$X$ 极限点紧，但 $f(X) = Y$ 的无限子集（如所有偶数）无极限点（离散空间中无极限点）。$\square$

> [!question] **习题 28.4**
> 证明：若 $X$ 是 $T_1$ 空间（单点集闭）且极限点紧，则每个开覆盖有**可数**子覆盖（即 $X$ 是 Lindelöf 的，弱于紧）。

**证明**：用反证法配合极限点紧性，构造不可数开覆盖的可数子覆盖。$\square$

> [!question] **习题 28.6**
> 设 $X$ 列紧，$A \subseteq X$ 闭。证明 $A$ 列紧。

**证明**：$A$ 中任意序列 $(a_n)$ 视为 $X$ 中序列，有收敛子列 $a_{n_k} \to x \in X$。因 $A$ 闭，$x \in A$，故 $a_{n_k}$ 在 $A$ 中收敛。$\square$

## 相关链接

- 上一节：[[Compact_Subspaces_of_R|§27 Compact Subspaces of the Real Line]]
- 下一节：[[Local_Compactness|§29 Local Compactness]]
- 返回总览：[[Chapter_03_Overview|Chapter 3 Overview]]
