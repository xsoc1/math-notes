---
title: "下限拓扑与 K 拓扑不可比"
tags: [math/topology, munkres/structured/ch02]
note_type: 定理
chapter: 2
section: 13
sequence: 208.2
focus: "只看零点附近就能分辨三个拓扑。"
source_section: "§13 · 引理 13.4 · 第 63 页"
---

# 02.08b　下限拓扑与 K 拓扑不可比

> [!important] 引理 02.08b · 引理 13.4 · 第 63 页
> 实轴的下限拓扑与 $K$ 拓扑都严格细于通常拓扑，但彼此不可比。

^top-lowcompare

## 1. 证明

**证明：** 由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/实轴的下限拓扑与 K 拓扑#^top-lowk|两种拓扑的基]]，普通开区间 $(a,b)$ 是 $K$ 拓扑的基元素；它在每个 $x\in(a,b)$ 处又含 $[x,b)$。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑粗细的基比较法#^top-finer|基比较法]]两种拓扑都比通常拓扑细。集合 $[0,1)$ 在下限拓扑中开，但 $K$ 拓扑的任一零邻域都含负数，故它在 $K$ 拓扑中不开。集合 $(-1,1)\setminus K$ 在 $K$ 拓扑中开，但下限拓扑的每个零邻域都含某个 $1/n$，故它在下限拓扑中不开。两集合也都不是通常开集，因而两处包含都是严格的。 $\square$ ^use-top-lowcompare-arg

## 2. 几何与结构意义

两个拓扑即使有同一个较粗的拓扑，也可能在同一点提供完全不同的邻域。

## 3. 例题

> [!example] 讲解题 · 从 $\mathbb R_K$ 到 $\mathbb R_\ell$ 的恒等映射及其逆映射，哪个连续？

**解：** 都不连续。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑的粗细与可比性#^top-refinement|拓扑粗细与恒等映射的关系]]，每一方向的连续性都需要一个此处不成立的包含关系。 ^use-top-lowcompare-example

## 4. 反例与边界

若在第二种构造中把 $K$ 换成有限集，则它在通常拓扑中闭，挖去这些点的开区间仍开，得到的正是通常拓扑。

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-lowcompare|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/Basis_for_a_Topology#13.4 实直线与欧氏空间上的常见拓扑基|原讲义 · §13]]
