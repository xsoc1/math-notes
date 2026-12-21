---
title: "开覆盖的 Lebesgue 数引理"
tags: [math/topology, munkres/structured/ch03]
note_type: 定理
chapter: 3
section: 27
sequence: 334.2
source_section: "§27 引理 27.5 · 第 134 页；§28 定理 28.2 的证明"
focus: "覆盖不必由球组成，却给出统一可用的分辨率。"
---

# 03.34b　开覆盖的 Lebesgue 数引理

> [!important] 引理 03.34b · 原书引理 27.5 与列紧版本
> 非空紧度量空间或非空列紧度量空间的每个开覆盖都有 $\delta>0$，使每个直径小于 $\delta$ 的子集落在某个覆盖成员中。

^top-lebesgue

## 1. 证明

**证明：** 紧时给各点选 $r_x>0$ 使两倍半径球落在某成员内，取原半径球的有限子覆盖，令 $\delta$ 为其最小半径。非空小集取一点落在某球，三角不等式使全集落入双倍球。列紧时若失败，选直径小于 $1/n$ 的坏集 $A_n$ 和 $x_n\in A_n$。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/列紧空间#^top-seqcompact|列紧性]]抽子列趋于 $x$，取覆盖成员内的 $x$ 心球，子列点进入半径一半且相应直径小于另一半后，整集落入球中，矛盾。空子集可放入任一成员。 $\square$ ^use-top-lebesgue-arg

**原书的距离函数证法（紧情形）：** 若覆盖含 $X$，任取正数即可。否则选有限子覆盖 $U_1,\ldots,U_n$，各 $C_i=X\setminus U_i$ 非空。由%%依据%%[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/点到非空集合的距离#^top-distset|点到集合的距离]]，$g(x)=n^{-1}\sum_{i=1}^n d(x,C_i)$ 连续；每点至少在一个 $U_i$ 中，故至少一项为正。用%%依据%%[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧集上连续实函数取得极值#^top-extreme|紧空间的极值定理]]取 $\delta=\min_X g>0$。给非空 $A$ 满足 $\operatorname{diam}A<\delta$，固定 $x\in A$，必有 $i$ 使 $d(x,C_i)\ge g(x)\ge\delta$。于是 $A\subseteq B(x,\delta)\subseteq U_i$。 $\square$ ^use-top-lebesgue-distance

## 2. 几何与结构意义

Lebesgue 数给出一个对整个覆盖都适用的正尺度。直径小于这个数的非空子集必完全包含在某个覆盖成员中。

## 3. 例题

> [!example] 讲解题 · 用两段相交区间覆盖闭单位区间，能取多大的数？

**解：** $[0,1]$ 由 $[0,2/3),(1/3,1]$ 覆盖，可取 $1/3$，因为同时漏出两成员的点对相距至少此数。

## 4. 反例与边界

在 $(0,1]$ 上取 $(1/n,1]$，每个 $(0,\delta/2)\cap(0,1]$ 都很小却不落在任何单项内。

> [!info]- 在哪些地方用到 · 6
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧度量空间上的一致连续性#^use-top-heine-arg|紧度量空间上的一致连续性 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^use-top-equiv-arg|度量空间的三种紧性 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的等度连续性#^use-top-equi-arg|函数族的等度连续性 · 推导]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/紧度量空间的乘积维数上界#^use-top-dimprod-arg|紧度量空间的乘积维数上界 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/实轴紧子集与闭区间的覆盖维数#^use-top-dimline-6|实轴紧子集与闭区间的覆盖维数 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/欧氏空间紧子集的覆盖维数上界#^use-top-dimeucompact-16|欧氏空间紧子集的覆盖维数上界 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#^idx-lebesgue|第 3 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Subspaces_of_R#27.3 一致连续性|原讲义 · §27]]
