---
title: "紧 Hausdorff 空间的可度量化判据"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 34
sequence: 430
focus: "在紧 Hausdorff 空间中，第二可数性与可度量化等价。"
---

# 04.30　紧 Hausdorff 空间的可度量化判据

> [!important] 定理 04.30
> 紧 Hausdorff 空间可度量化当且仅当第二可数。

^top-compactmet

## 1. 证明

**证明：** 紧空间 Lindelöf，若可度量化则由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的三种可数性等价#^top-metcount|度量空间的三种可数性等价]]得第二可数。反向由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^top-comnormal|紧 Hausdorff 空间正规]]得正则，再用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^top-urymet|Urysohn 度量化定理]]。 $\square$ ^use-top-compactmet-arg

## 2. 几何与结构意义

在紧度量空间中，对趋于零的每个给定尺度都可以取有限网。这些有限网共同给出一组可数基，而反向蕴含来自度量化定理。

## 3. 例题

> [!example] 讲解题 · 可数个闭区间的积是否可度量化？

**解：** 可数个闭区间的积紧且由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/可数积的两条可数性公理#^top-countprod|可数积的两条可数性公理]]第二可数，故可度量化。 ^use-top-compactmet-example

## 4. 反例与边界

不可数多个两点离散空间的积紧 Hausdorff，但在零点连第一可数性都没有。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/紧流形的统一欧氏嵌入维数#^use-top-manlowembed-6|紧流形的统一欧氏嵌入维数 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-compactmet|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/The_Urysohn_Metrization_Theorem#34.4 推论|原讲义 · §34]]
