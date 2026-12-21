---
title: "实轴的下限拓扑与 K 拓扑"
tags: [math/topology, munkres/structured/ch02]
note_type: 定义
chapter: 2
section: 13
sequence: 208.1
focus: "一种保留左端点，另一种从开区间中挖去一列点。"
source_section: "§13 · 定义 · 第 62–63 页"
---

# 02.08a　实轴的下限拓扑与 K 拓扑

> [!note] 定义 02.08a · 定义 · 第 62–63 页
> 令 $K=\{1/n:n=1,2,\ldots\}$。实轴上以全部 $[a,b)$（$a<b$）为基的拓扑叫下限拓扑，记所得空间为 $\mathbb R_\ell$；以全部 $(a,b)$ 和 $(a,b)\setminus K$ 为基的拓扑叫 $K$ 拓扑，记所得空间为 $\mathbb R_K$。

^top-lowk

## 1. 判定与推导

两族都覆盖实轴。两个半开区间的非空交仍是左闭右开的区间。第二族中两个元素相交，先交普通开区间，只要有一方删过 $K$，交集也删去 $K$；非空时仍为基元素。因此两族都满足%%依据%%[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑基与基邻域#^top-base|基公理]]。 ^use-top-lowk-arg

## 2. 几何与结构意义

在 $\mathbb R_\ell$ 中，点 $x$ 的邻域可只向右延伸。在 $\mathbb R_K$ 中，零有避开整列 $1/n$ 的邻域，但任一零邻域仍含一些负数。

## 3. 例题

> [!example] 讲解题 · 数列 $1/n$ 分别在哪个空间收敛到零？

**解：** 在下限拓扑中，每个零邻域含 $[0,\varepsilon)$，故包含数列的尾部。在 $K$ 拓扑中，$(-1,1)\setminus K$ 不含其中任何一项，所以不趋于零。

## 4. 反例与边界

$K$ 中点没有删去 $K$ 的基邻域。在这些点，每个基邻域都是普通开区间。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/下限拓扑与 K 拓扑不可比#^use-top-lowcompare-arg|下限拓扑与 K 拓扑不可比 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-lowk|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/Basis_for_a_Topology#13.4 实直线与欧氏空间上的常见拓扑基|原讲义 · §13]]
