---
title: "Urysohn 度量化定理"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 34
sequence: 429
focus: "可数基把所需的连续坐标缩到可数个。"
---

# 04.29　Urysohn 度量化定理

> [!important] 定理 04.29
> 正则第二可数空间可度量化。

^top-urymet

## 1. 证明

**证明：** 由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第二可数推出 Lindelöf 性#^top-secondlind|第二可数推出 Lindelöf 性]]、[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则 Lindelöf 空间正规#^top-reglind|正则 Lindelöf 空间的正规性]]得正规。把可数基记为 $B_i$。对每对 $\overline B_i\subseteq B_j$，用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理与连续分离]]取连续函数在前者为一、在 $B_j$ 外为零。给 $x\in U$ 开，先取 $x\in B_j\subseteq U$，再由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]缩小后取 $x\in B_i$ 且 $\overline B_i\subseteq B_j$。于是这可数族满足[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/连续函数族给出的立方体嵌入#^top-cube|立方体嵌入定理]]；添零坐标后用[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/可数积的加权度量#^top-prodmetric|可数积的加权度量]]，将积距离经嵌入拉回即得相容度量。空空间直接成立。 $\square$ ^use-top-urymet-arg

## 2. 几何与结构意义

利用可数基选出可数多个连续函数，使它们足以分离点与闭集。这样，每个点就能用一列实数作为坐标。

## 3. 例题

> [!example] 讲解题 · 第二可数流形为什么可以度量化？

**解：** 第二可数流形局部紧 Hausdorff，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的紧闭包邻域判据#^top-localsmall|紧闭包邻域判据]]得正则，故可度量化。 ^use-top-urymet-example

## 4. 反例与边界

若只要求 $T_1$ 和第二可数，可数无限余有限空间满足二者，却不是 Hausdorff。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间的可度量化判据#^use-top-compactmet-arg|紧 Hausdorff 空间的可度量化判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^use-top-nagata-example|Nagata–Smirnov 度量化定理 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-urymet|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/The_Urysohn_Metrization_Theorem#34.3 Urysohn 度量化定理|原讲义 · §34]]
