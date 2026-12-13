---
title: "Hausdorff 空间的有限集闭性"
tags: [math/topology, munkres/structured/ch02]
note_type: 定理
chapter: 2
section: 17
sequence: 232
focus: "排除有限多个点只花有限次交。"
---

# 02.32　Hausdorff 空间的有限集闭性

> [!important] 定理 02.32
> 在 Hausdorff 空间中，有限子集都闭。

^top-finclosed

## 1. 证明

**证明：** 固定 $x$，每个 $y\ne x$ 由 [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 分离公理#^top-haus|Hausdorff 性]]有避开 $x$ 的开邻域，故单点补开。再用[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/闭集的交与有限并#^top-closedops|闭集的运算法则]]取有限并。 $\square$ ^use-top-finclosed-arg

## 2. 几何与结构意义

对每个需要排除的点各选一个邻域。只需排除有限多个点时，这些邻域的交仍是邻域。

## 3. 例题

> [!example] 讲解题 · 怎样避开实轴上三个指定的点？

**解：** 实轴剔除三点后仍开，每个余点可取到三点距离之最小值的一半作为半径。

## 4. 反例与边界

逆命题不真，无限集的有限补拓扑使所有有限集闭却不 Hausdorff。

> [!info] 在哪些地方用到 · 3
> 本课程：[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/单点闭与 T1 公理#^use-top-t1-arg|单点闭与 T1 公理 · 推导]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/分离公理的蕴含链#^use-top-hier-arg|分离公理的蕴含链 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^use-top-comnormal-arg|紧 Hausdorff 空间正规 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-finclosed|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/Closed_Sets_and_Limit_Points#17.4 Hausdorff 空间与 $T_1$ 公理|原讲义 · §17]]
