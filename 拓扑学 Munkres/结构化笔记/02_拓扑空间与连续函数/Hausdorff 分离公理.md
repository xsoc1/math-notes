---
title: "Hausdorff 分离公理"
tags: [math/topology, munkres/structured/ch02]
note_type: 定义
chapter: 2
section: 17
sequence: 231
focus: "两个不同的点必须各有一个开邻域，且这两个邻域不相交。"
---

# 02.31　Hausdorff 分离公理

> [!note] 定义 02.31
> 空间 $X$ 为 Hausdorff（$T_2$）是指任意两异点分别有不交的开邻域。

^top-haus

## 1. 判定与推导

在%%依据%%[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/二元积拓扑与开矩形#^top-prod|开矩形基]]中，这等价于对角线闭：非对角点附近存在避开对角线的开矩形，恰表示两个窗口不交。 ^use-top-haus-arg

## 2. 几何与结构意义

对任意两个不同的点，要同时选出分别含有它们的两个开集，并且要求这两个开集没有公共点。

## 3. 例题

> [!example] 讲解题 · 怎样在度量空间内分离两异点？

**解：** 度量空间两点距离为 $r>0$ 时，各取半径 $r/3$，由三角不等式知球不交。

## 4. 反例与边界

无限集的[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限补与可数补拓扑#^top-cofinite|有限补拓扑]]中任何两个非空开集都相交。 ^use-top-haus-limit

> [!info]- 在哪些地方用到 · 8
> 本课程：[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 空间的有限集闭性#^use-top-finclosed-arg|Hausdorff 空间的有限集闭性 · 证明]] · [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 空间的序列极限唯一性#^use-top-unique-arg|Hausdorff 空间的序列极限唯一性 · 证明]] · [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/任意积的 Hausdorff 性#^use-top-hausall-arg|任意积的 Hausdorff 性 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^use-top-compactclosed-arg|Hausdorff 空间中的紧集闭 · 证明]] · [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/按连续满射的纤维取商#^use-top-qfibres-arg-2|按连续满射的纤维取商 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/无孤立点的非空紧 Hausdorff 空间不可数#^use-top-uncsegment-arg|无孤立点的非空紧 Hausdorff 空间不可数 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/稠密子空间上连续延拓的唯一性#^use-top-denseext-separate|稠密子空间上连续延拓的唯一性 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Gδ 集与 Fσ 集#^use-top-gdelta-point|Gδ 集与 Fσ 集 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-haus|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/Closed_Sets_and_Limit_Points#17.4 Hausdorff 空间与 $T_1$ 公理|原讲义 · §17]]
