---
title: "欧氏空间的 Heine–Borel 定理"
tags: [math/topology, munkres/structured/ch03]
note_type: 定理
chapter: 3
section: 27
sequence: 333
focus: "有限维时一个大方箱就能提供紧的外壳。"
---

# 03.33　欧氏空间的 Heine–Borel 定理

> [!important] 定理 03.33
> $\mathbb R^n$ 的子集紧当且仅当闭且有界。

^top-hb

## 1. 证明

**证明：** 紧集由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|紧集与外点的分离性]]闭；以原点为心的正整数半径开球覆盖它，有限子覆盖给出统一半径。反向把有界集装入 $[-M,M]^n$，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/欧氏拓扑与有限积拓扑#^top-eu|欧氏拓扑与有限积拓扑的一致性]]、[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的有限积#^top-finprod|紧空间的有限积]]与[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/实数闭区间的紧性#^top-segment|闭区间紧性]]方箱紧，再用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的闭子集紧#^top-closedcompact|紧空间的闭子集定理]]。 $\square$ ^use-top-hb-arg

## 2. 几何与结构意义

欧氏空间中的有界集可以放进有限个闭区间的乘积中。若该集合还闭，它就是紧空间的闭子集。

## 3. 例题

> [!example] 讲解题 · 单位球面紧吗？

**解：** 单位球面是范数取一的闭集且有界，所以紧。

## 4. 反例与边界

无限离散度量空间本身闭且有界，却没有有限的单点子覆盖。

> [!info]- 在哪些地方用到 · 10
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧集上连续实函数取得极值#^use-top-extreme-arg|紧集上连续实函数取得极值 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑流形与坐标卡#^use-top-manifold-arg|拓扑流形与坐标卡 · 推导]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/区间上的 Arzelà–Ascoli 子列判据#^use-top-arzela-arg|区间上的 Arzelà–Ascoli 子列判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的开闭子空间遗传#^use-top-locinherit-example|局部紧性的开闭子空间遗传 · 算例]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^use-top-smirnov-origins|Smirnov 局部度量化定理 · 边界]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏空间的两种完备度量#^use-top-eucomplete-hb|欧氏空间的两种完备度量 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏值函数族的经典 Ascoli 定理#^use-top-classic-pointbound|欧氏值函数族的经典 Ascoli 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/全体映射的紧收敛拓扑#^use-top-compactconv-hb|全体映射的紧收敛拓扑 · 算例]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛拓扑下的一般 Ascoli 定理#^use-top-genascoli-tight-cf|紧收敛拓扑下的一般 Ascoli 定理 · 算例]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/紧流形的覆盖维数上界#^use-top-dimman-6|紧流形的覆盖维数上界 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#^idx-hb|第 3 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Subspaces_of_R#27.1 Heine-Borel 定理|原讲义 · §27]]
