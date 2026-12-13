---
title: "仿紧 Hausdorff 空间的单位分解"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 40
sequence: 612
focus: "先确保每点有人负责，再按原覆盖的编号归并。"
---

# 06.12　仿紧 Hausdorff 空间的单位分解

> [!important] 定理 06.12
> 仿紧 Hausdorff 空间的每个开覆盖都有从属于它的单位分解。

^top-parapart

## 1. 证明

### 1.1 安排支集

**证明：** 对开覆盖 $(U_i)$ 用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|仿紧 Hausdorff 空间正规]]两次，先得局部有限开族 $(V_j)$ 覆盖，$\overline V_j\subseteq U_{i(j)}$，再得局部有限 $(W_k)$ 覆盖，$\overline W_k\subseteq V_{j(k)}$。按 $j(k)=j$ 合并 $\overline W_k$ 得闭集 $F_j\subseteq V_j$，闭性由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族与闭包交换#^top-lf|局部有限族的闭包公式]]。用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性的闭邻域缩小判据#^top-shrink|邻域缩小判据]]在中间插入闭包含于 $V_j$ 的开集，再用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理与连续分离]]取连续 $g_j:X\to[0,1]$ 在 $F_j$ 为一，在该开集外为零。 ^use-top-parapart-arg

### 1.2 按原指标归一化

支集包含于 $V_j$，故 $g=\sum_j g_j$ 局部为有限和，连续且至少为一。令 $\phi_i=\sum_{i(j)=i}g_j/g$。每个支集包含于相应支集的局部有限闭并，因而落在 $U_i$ 内，合并后仍局部有限。总和为一。 $\square$

## 2. 几何与结构意义

先在局部有限的加细上构造权函数，再把属于同一个原覆盖成员的函数相加，就得到按原覆盖编号的单位分解。

## 3. 例题

> [!example] 讲解题 · 哪些度量空间的覆盖可以分配连续权重？

**解：** 度量空间由 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^top-stone|Stone 仿紧性定理]]满足条件，故任意开覆盖都能这样分配权重。 ^use-top-parapart-example

## 4. 反例与边界

只用开覆盖成员上的正函数而不管边界，会使零延拓在那里跳跃，支集从属是必要的控制。

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-parapart|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity#40.2 存在性定理|原讲义 · §40]]
