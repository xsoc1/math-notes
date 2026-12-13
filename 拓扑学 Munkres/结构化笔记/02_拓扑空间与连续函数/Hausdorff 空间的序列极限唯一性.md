---
title: "Hausdorff 空间的序列极限唯一性"
tags: [math/topology, munkres/structured/ch02]
note_type: 定理
chapter: 2
section: 17
sequence: 235
focus: "两条尾部必重叠。"
---

# 02.35　Hausdorff 空间的序列极限唯一性

> [!important] 定理 02.35
> 若点 $x$ 的每个邻域都含序列 $(x_n)$ 的一个尾部，称 $x_n\to x$。在 Hausdorff 空间中极限至多一个。

^top-unique

## 1. 证明

**证明：** 若有两异极限，用 [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 分离公理#^top-haus|Hausdorff 性]]选不交开邻域。两者都含序列的尾部，取两个起始下标的较大者便矛盾。 $\square$ ^use-top-unique-arg

## 2. 几何与结构意义

若同一序列趋于两个不同的点，它最终就会同时落在这两个点的互不相交的邻域中。这与邻域不相交矛盾。

## 3. 例题

> [!example] 讲解题 · 正整数倒数在实轴中有几个极限？

**解：** 在实轴若 $x_n=1/n$，对每个正半径最终入零点的球，故唯一极限是零。

## 4. 反例与边界

有限补拓扑下的互异序列最终避开任意有限集，因而收敛到每一点。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/列紧空间#^use-top-seqcompact-limit|列紧空间 · 边界]]

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-unique|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/Closed_Sets_and_Limit_Points#17.4 Hausdorff 空间与 $T_1$ 公理|原讲义 · §17]]
