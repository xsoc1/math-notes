---
title: "Bing 度量化定理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 38
sequence: 605
focus: "同一尺度的基元素可分批放到互不干扰的层中。"
---

# 06.05　Bing 度量化定理

> [!important] 定理 06.05
> 空间可度量化当且仅当正则且有 $\sigma$ 离散基，即原书 §40 习题 5 中的可数局部离散基。

^top-bing

## 1. 证明

**证明：** 度量空间正则，并由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|分层离散加细引理]]得所需的基。反向，每个离散层在任一点附近至多遇到一项，故该基是 $\sigma$ 局部有限基。结合正则性，应用 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^top-nagata|Nagata–Smirnov 度量化定理]]即得结论。 $\square$ ^use-top-bing-arg

## 2. 几何与结构意义

把基写成可数多个离散族的并。在每一族内，每个点都有一个邻域至多与其中一个成员相交。

## 3. 例题

> [!example] 讲解题 · 离散基可能不可数吗？

**解：** 不可数离散空间的单点族本身就是一个离散层，异点距离取一即给出相容度量。

## 4. 反例与边界

分层离散不要求基可数，上例的每个基都必须含不可数多个单点。

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-bing|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#38.2 Nagata-Smirnov 度量化定理|原讲义 · §38]]
