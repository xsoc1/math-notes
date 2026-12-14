---
title: "无孤立点的非空紧 Hausdorff 空间不可数"
tags: [math/topology, munkres/structured/ch03]
note_type: 定理
chapter: 3
section: 27
sequence: 336.2
focus: "逐次避开给定序列的项，让紧性在所有闭包中留下一个点。"
source_section: "§27 · 定理 27.7、推论 27.8 · 第 135 页"
---

# 03.36b　无孤立点的非空紧 Hausdorff 空间不可数

> [!important] 定理 03.36b · 定理 27.7、推论 27.8 · 第 135 页
> 非空紧 Hausdorff 空间 $X$ 若没有孤立点，则 $X$ 不可数。特别地，实轴中每个非退化闭区间 $[a,b]$（$a<b$）都不可数。

^top-uncsegment

## 1. 证明

**证明：** 给定任意序列 $(x_n)_{n\ge1}$，置 $V_0=X$。若已得非空开集 $V_{n-1}$，因无[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/孤立点与子空间中的孤立性#^top-isolated|孤立点]]，可取 $y_n\in V_{n-1}$ 且 $y_n\ne x_n$。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 分离公理#^top-haus|Hausdorff 性]]取分别含 $y_n,x_n$ 的不交开集 $G_n,H_n$。令 $V_n=V_{n-1}\cap G_n$，则 $V_n$ 非空且开，且 $\overline V_n\subseteq X\setminus H_n$，因而连闭包也不含 $x_n$。 ^use-top-uncsegment-arg

闭集 $\overline V_n$ 递减且非空，由紧空间的[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|有限交性质判据]]，有 $x\in\bigcap_{n\ge1}\overline V_n$。则每个 $n$ 都有 $x\ne x_n$，故任何序列都列不尽 $X$。因 $X$ 非空，可数时总能列成序列（有限时允许重复），故 $X$ 不可数。 ^use-top-uncsegment-arg-2

当 $a<b$ 时，$[a,b]$ 由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/实数闭区间的紧性#^top-segment|实数闭区间紧性]]紧，并由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/序空间、子空间与二元积的分离性#^top-hausher|序空间及子空间的分离性]]知为 Hausdorff 空间；端点处的半区间邻域也含别的点，故无孤立点。 $\square$ ^use-top-uncsegment-arg-3

## 2. 几何与结构意义

只要求后一开集包含于前一开集。取闭包后仍然递减；每一步特意留下一个与新开集不交的邻域，保证被排除的点不在闭包中重新出现。

## 3. 例题

> [!example] 讲解题 · 若非空紧 Hausdorff 空间可数，它必有孤立点吗？每个点都孤立吗？

**解：** 逆否命题保证至少有一个。例如 $\{0\}\cup\{1/n:n\ge1\}$ 由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧子空间的环境开覆盖判据#^top-ambcover|环境开覆盖判据]]知紧：含零的一项已覆盖整个尾部，零却不孤立。 ^use-top-uncsegment-example

## 4. 反例与边界

退化闭区间 $[a,a]$ 只有一个孤立点。去掉紧性，可数空间 $\mathbb Q$ 是无孤立点的 Hausdorff 空间。去掉 Hausdorff 性，可数无限集取有限补拓扑，没有孤立点且紧：任一非空开集只漏有限个点。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/有序单位正方形的连通性与道路分支#^use-top-ordersquare-arg-2|有序单位正方形的连通性与道路分支 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#^idx-uncsegment|第 3 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Subspaces_of_R#27.3 一致连续性|原讲义 · §27]]
