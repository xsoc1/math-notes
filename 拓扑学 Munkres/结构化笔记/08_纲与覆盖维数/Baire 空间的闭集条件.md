---
title: "Baire 空间的闭集条件"
tags: [math/topology, munkres/structured/ch08]
note_type: 定义
chapter: 8
section: 48
sequence: 803
focus: "为什么要排除覆盖非空开集，而不只排除覆盖全空间？"
---

# 08.03　Baire 空间的闭集条件

> [!note] 定义 08.03 · §48 · 第 227–228 页
> 若 $X$ 中任一列闭集 $F_n$ 都满足：只要每个 $F_n$ 的内部为空，$\bigcup_n F_n$ 的内部就为空，则称 $X$ 为 Baire 空间。

^top-baireclosed

## 1. 判定与推导

按%%依据%%[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/第一纲与第二纲集合#^top-meager|第一纲的闭集表述]]，这恰好要求每个非空开集在 $X$ 中都是第二纲的。等价地，若可数个闭集的并包含一个非空开集，则至少有一个闭集有非空内部。这里各次取内部都相对于 $X$。 ^use-top-baireclosed-6

## 2. 几何与结构意义

一个闭集有空内部，意味着任一非空开集里都找得到点避开它。Baire 性把逐个避开改为同时避开整列闭集。

## 3. 例题

> [!example] 讲解题 · 给 $\mathbb Q$ 另添一个孤立点，所得拓扑和是否为 Baire 空间？

**解：** 不是。两部分各自开闭，$\mathbb Q$ 仍为非空开集，能用可数个闭且内部为空的有理单点覆盖。整个空间却不能这样覆盖，因为含孤立点的集合已有内点。

## 4. 反例与边界

不可省去闭性：实轴中的有理数和无理数各有空内部，并却是整条实轴。无理数在实轴中稠密，闭包已有非空内部。

> [!info] 在哪些地方用到 · 4
> 本课程：[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的开集判据#^use-top-baire-arg|Baire 空间的开集判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 性对开子空间的遗传#^use-top-baireopen-7|Baire 性对开子空间的遗传 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/连续映射列逐点极限的稠密连续点#^use-top-bairepoint-10|连续映射列逐点极限的稠密连续点 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/有限点组的一般位置扰动#^use-top-perturbpos-7|有限点组的一般位置扰动 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-baireclosed|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.1 纲的概念|讲义 · §48]]
