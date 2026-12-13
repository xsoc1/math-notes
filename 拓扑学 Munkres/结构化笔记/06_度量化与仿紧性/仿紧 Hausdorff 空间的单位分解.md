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
> 仿紧 Hausdorff 空间的每个开覆盖都有从属于它的单位分解（原书 §41 定理 41.7）。

^top-parapart

## 1. 证明

### 1.1 安排支集

**证明：** 对开覆盖 $(U_i)$ 用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|仿紧 Hausdorff 空间正规]]两次，先得局部有限开覆盖 $(V_j)$，$\overline V_j\subseteq U_{i(j)}$，再得局部有限开覆盖 $(W_k)$，$\overline W_k\subseteq V_{j(k)}$。按 $j(k)=j$ 合并 $\overline W_k$ 得 $F_j\subseteq V_j$（无相应项时取空集）。$F_j$ 的闭性由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族与闭包交换#^top-lf|局部有限族的闭包公式]]得到。用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性的闭邻域缩小判据#^top-shrink|邻域缩小判据]]取开集 $O_j$ 使 $F_j\subseteq O_j\subseteq\overline O_j\subseteq V_j$，再用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理与连续分离]]取连续 $g_j:X\to[0,1]$ 在 $F_j$ 为一，在 $O_j$ 外为零。 ^use-top-parapart-arg

### 1.2 按原指标归一化

因 $\operatorname{supp}g_j\subseteq\overline O_j\subseteq V_j$，$g=\sum_j g_j$ 局部为有限和，故连续。各 $F_j$ 覆盖 $X$，故 $g\ge1$。令 $\phi_i=(\sum_{i(j)=i}g_j)/g$，空和为零。则各 $\phi_i$ 连续非负且总和为一。由局部有限性，$\bigcup_{i(j)=i}\operatorname{supp}g_j$ 是闭集，包含 $\operatorname{supp}\phi_i$ 且包含于 $U_i$。每点有邻域仅遇有限个 $V_j$，所以也只遇这些 $j$ 对应的有限多个原指标的支集。 $\square$

## 2. 几何与结构意义

先在局部有限的加细上构造权函数，再把属于同一个原覆盖成员的函数相加，就得到按原覆盖编号的单位分解。

## 3. 例题

> [!example] 讲解题 · 哪些度量空间的覆盖可以分配连续权重？

**解：** 度量空间由 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^top-stone|Stone 仿紧性定理]]满足条件，故任意开覆盖都能这样分配权重。 ^use-top-parapart-example

## 4. 反例与边界

开集上的正函数在边界处补零可能产生跳跃。例如在 $(0,\infty)$ 上取常数一，补零后在零处不连续。改取 $x/(1+x)$，补零后虽连续，支集却为 $[0,\infty)$，仍不包含于原开集。可见零延拓连续并不保证支集从属。

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-parapart|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity#40.2 存在性定理|原讲义 · §40]]
