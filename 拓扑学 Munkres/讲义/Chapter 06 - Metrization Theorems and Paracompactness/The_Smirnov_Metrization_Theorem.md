---
title: "§42 Smirnov 度量化定理"
date: 2026-12-14
tags: ["topology/munkres/chapter6", "topology/local-metrizability"]
aliases: ["The Smirnov Metrization Theorem", "The_Smirnov_Metrization_Theorem"]
---

# §42 The Smirnov Metrization Theorem

> [!abstract] 核心问题
> 各片上的距离未必在重叠处相等。怎样只利用这些局部距离产生的开球，构造一个全空间的基？

## 42.1 局部可度量化

> [!note] 定义（第 202 页）
> 若每个点都有在子空间拓扑下可度量化的邻域，则称空间局部可度量化。

取邻域内部，把度量限制到其中即可换成开邻域。因此[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部可度量化空间#^top-localmetr|局部可度量化]]等价于存在可度量化开覆盖。例如拓扑流形的每张坐标卡都可从欧氏空间拉回距离。两张卡在交上给出的数值可能不同，却诱导同一个子空间拓扑。 ^use-top-lecture42-local

## 42.2 在所有局部度量中同时选尺度

> [!note] 定理 42.1（Smirnov，第 202–203 页）
> 空间可度量化，当且仅当它是仿紧的 Hausdorff 空间，且局部可度量化。

**证明：** 相容度量直接给出 Hausdorff 性与局部度量，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^top-stone|定理 41.4]]还得仿紧性。反之，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|定理 41.1]]，空间已正规，因而正则。为用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^top-nagata|定理 40.3]]，只须构造可数局部有限基。 ^use-top-lecture42-forward

第一次用仿紧性，将可度量化开覆盖加细为局部有限开覆盖 $\mathcal C$。给每个 $C\in\mathcal C$ 选相容度量 $d_C$。对每个正整数 $m$，用各片中半径为 $1/m$ 的全部开球覆盖 $X$。球在所在开片中开，所以也在 $X$ 中开。第二次用仿紧性，逐个 $m$ 取局部有限开覆盖加细 $\mathcal D_m$。

关键是验证 $\bigcup_m\mathcal D_m$ 为基。给定开集 $U$ 和 $x\in U$，列出含 $x$ 的全部开片 $C_1,\ldots,C_k$，这一步靠第一次加细使名单有限。取 $\varepsilon_i>0$ 使 $B_{C_i}(x,\varepsilon_i)\subseteq U\cap C_i$。先取 $2/m<\min_i\varepsilon_i$，再选 $\mathcal D_m$ 中含 $x$ 的任一项 $D$。

它所从属的球 $B_C(y,1/m)$ 必含 $x$，故 $C=C_i$ 对某个 $i$ 成立。任取 $z\in D$，就在同一个 $d_{C_i}$ 中有

$$
d_{C_i}(x,z)\le d_{C_i}(x,y)+d_{C_i}(y,z)<2/m<\varepsilon_i.
$$

所以 $x\in D\subseteq U$。这样得到了可数局部有限基，结论成立。$\square$ 参见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^top-smirnov|定理 42.1 的两次加细]]。 ^use-top-lecture42-scale

## 42.3 两个条件为何分开写

双原点实轴局部可度量化且仿紧，但两个原点无法用不交开集分离，故没有相容度量。构造和开覆盖检验见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^top-smirnov|定理 42.1 的边界例]]。 ^use-top-lecture42-origins

另一方面，$S_\Omega$ 带序拓扑。由[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/第一不可数序数的有界性#^top-omega|最小不可数良序集的初段性质]]，对每个 $x$ 可取 $b>x$，开初段 $(-\infty,b)$ 就是 $x$ 的一个可数邻域；初段是序凸的，故[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/序凸子集的两种拓扑#^top-otsub|子空间拓扑就是序拓扑]]，故端点在初段内的开射线的有限交（含空交）组成可数基。它是[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/良序空间的正规性#^top-wellnormal|良序空间]]，故正规，特别地正则，按 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^top-urymet|Urysohn 度量化定理]]可度量化。然而整个空间[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/最小不可数良序集的极限点紧性#^top-ordinalcompact|极限点紧但不紧]]，按[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^top-equiv|度量空间中三种紧性的等价性]]不可度量化。它是 Hausdorff 空间，所以所缺的是仿紧性。 ^use-top-lecture42-ordinal

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity|§41 单位分解]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|第 7 章　完备度量空间与函数空间]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6 Overview]]
