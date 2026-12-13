---
title: "Kuratowski 闭包性质"
tags: [math/topology, munkres/structured/ch02]
note_type: 定理
chapter: 2
section: 17
sequence: 227
focus: "有限并不会创造额外的逼近点。"
---

# 02.27　Kuratowski 闭包性质

> [!important] 定理 02.27
> 对拓扑空间中的子集 $A,B$ 有：
> （i）$\overline{\varnothing} = \varnothing$；
> （ii）$A \subseteq \overline{A}$；
> （iii）$\overline{A \cup B} = \overline{A} \cup \overline{B}$；
> （iv）$\overline{\overline{A}} = \overline{A}$（幂等性）。

^top-kura

## 1. 证明

**证明：** 空集闭，闭包包含原集且自身闭，故再取闭包不变。并的闭包包含两闭包；反向用[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/闭集的交与有限并#^top-closedops|闭集的运算法则]]知两闭包之并是含原并的闭集。 $\square$ ^use-top-kura-arg

## 2. 几何与结构意义

若一点既不在第一个集合的闭包中，也不在第二个集合的闭包中，取两个相应邻域的交就能同时避开这两个集合。

## 3. 例题

> [!example] 讲解题 · 两个相邻开区间之并的闭包如何计算？

**解：** $(0,1)\cup(1,2)$ 的闭包是两个闭区间的并 $[0,2]$。

## 4. 反例与边界

单点 $\{1/n\}$ 的并在取闭包后多出零，任意并公式失效。

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-kura|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/Closed_Sets_and_Limit_Points#17.2 集合的闭包与内部|原讲义 · §17]]
