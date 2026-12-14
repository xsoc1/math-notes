---
title: "正则 Lindelöf 空间正规"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 32
sequence: 420
focus: "给冲突排序，每步只需删掉有限个闭集。"
---

# 04.20　正则 Lindelöf 空间正规

> [!important] 定理 04.20
> 正则且 Lindelöf 的空间正规。

^top-reglind

## 1. 证明

**证明：** 给不交非空闭集 $A,B$，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]逐点取闭包避开对方的开邻域，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/可数性公理对子空间的遗传#^top-countsub|可数性公理对子空间的遗传]]选可数覆盖 $U_n,V_n$，有限时重复。令 $U'_n=U_n\setminus\bigcup_{i\le n}\overline V_i$，$V'_n$ 对称定义。它们开，仍分别盖住 $A,B$。若 $i\le n$ 则 $U'_n$ 避开 $V'_i$，否则 $V'_i$ 避开 $U'_n$，故两族的并不交。空集情形直接取空和全集。 $\square$ ^use-top-reglind-arg

## 2. 几何与结构意义

把两边的可数开覆盖分别排成序列。处理每一项时，只需删去另一边有限多个先前选取的闭包，余下的集合仍开。

## 3. 例题

> [!example] 讲解题 · 正则第二可数空间是否正规？

**解：** 正则第二可数空间由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第二可数推出 Lindelöf 性#^top-secondlind|第二可数推出 Lindelöf 性]]立即正规。 ^use-top-reglind-example

## 4. 反例与边界

仅 Lindelöf 不够，可数无限集的有限补拓扑 Lindelöf 而不能分离两单点。

> [!info] 在哪些地方用到 · 3
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Sorgenfrey 直线正规而平方不正规#^use-top-sorg-arg|Sorgenfrey 直线正规而平方不正规 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^use-top-urymet-arg|Urysohn 度量化定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数局部有限基推出正规性与闭集的 Gδ 表示#^use-top-basenormal-separate|可数局部有限基推出正规性与闭集的 Gδ 表示 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-reglind|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Normal_Spaces#32.2 正规空间的来源|原讲义 · §32]]
