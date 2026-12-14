---
title: "Chapter 3 - Connectedness and Compactness"
date: 2026-07-08
tags:
  - topology/munkres/chapter3
  - topology/connectedness
  - topology/compactness
  - navigation
---

# Chapter 3: Connectedness and Compactness

[[拓扑学 · 连通、紧致与分离|返回连通、紧致与分离]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读|第 3 章分篇导读]] · [[拓扑学 Munkres/配套习题/第3章附加习题：网|附加习题 · 网]]

深入剖析点集拓扑中最重要的两个拓扑不变量：**连通性**（[[Chapter 03 - Connectedness and Compactness/Connected_Spaces|§23 连通空间]]、[[Chapter 03 - Connectedness and Compactness/Connected_Subspaces_of_R|§24 实直线上的连通子集与介值定理]]、[[Chapter 03 - Connectedness and Compactness/Components_and_Local_Connectedness|§25 连通分支、道路连通与局部连通]]）与**紧致性**（[[Chapter 03 - Connectedness and Compactness/Compact_Spaces|§26 紧致空间与管状引理]]、[[Chapter 03 - Connectedness and Compactness/Compact_Subspaces_of_R|§27 Heine-Borel 定理与 Lebesgue 数引理]]、[[Chapter 03 - Connectedness and Compactness/Limit_Point_Compactness|§28 极限点紧致性与序列紧致性]]、[[Chapter 03 - Connectedness and Compactness/Local_Compactness|§29 局部紧致性与 Alexandroff 单点紧化]]）。 ^chapter-guide

本章研究拓扑空间两个最重要的全局性质：连通性和紧致性。这两者都是拓扑不变性质（同胚保持），且在分析和几何中有深远应用。

## 逻辑依赖关系

```mermaid
graph TD
    A["[§23 连通空间]"] --> B["[§24 实直线的连通子集]"]
    A --> C["[§25 连通分支与局部连通性]"]
    D["[§26 紧空间]"] --> E["[§27 实直线的紧子集]"]
    D --> F["[§28 极限点紧致性]"]
    D --> G["[§29 局部紧致性]"]
    E --> F
    E --> G
```

## 各节概览

| 节 | 标题 | 核心内容 |
|----|------|----------|
| §23 | [[Connected_Spaces\|连通空间]] | 连通性定义、分离、连续像保连通、连通集的并 |
| §24 | [[Connected_Subspaces_of_R\|实直线的连通子集]] | R 的连通子集=区间、介值定理 |
| §25 | [[Components_and_Local_Connectedness\|连通分支与局部连通性]] | 连通分支、道路连通、局部连通性 |
| §26 | [[Compact_Spaces\|紧空间]] | 开覆盖定义、闭子集紧、Hausdorff 中紧子集闭、连续像保紧、有限积紧 |
| §27 | [[Compact_Subspaces_of_R\|实直线的紧子集]] | 全序集的闭区间、Heine–Borel 定理、极值、Lebesgue 数、无孤立点与不可数性 |
| §28 | [[Limit_Point_Compactness\|极限点紧致性]] | 极限点紧、列紧、三者关系 |
| §29 | [[Local_Compactness\|局部紧致性]] | 单点扩张、紧闭包邻域与开子空间刻画 |

## 核心定理索引

- [[Connected_Spaces#^thm-23-5|定理 23.5]] — 连通集的连续像是连通集
- [[Connected_Subspaces_of_R#^thm-24-1|定理 24.1]] — R 的连通子集 = 区间
- [[Connected_Subspaces_of_R#^thm-24-3|定理 24.3]] — 介值定理
- [[Compact_Spaces#^thm-26-2|定理 26.2]] — 紧空间的闭子集紧
- [[Compact_Spaces#^thm-26-3|定理 26.3]] — Hausdorff 空间中紧子集闭
- [[Compact_Spaces#^thm-26-5|定理 26.5]] — 紧集的连续像是紧集
- [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Spaces#^thm-26-6|定理 26.7]] — 紧集的有限积紧（Tychonoff 有限情形）
- [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Spaces#^thm-26-7|引理 26.8]] — 管引理
- [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/有上确界性质的全序集中的闭区间紧性#^top-ordcompact|定理 27.1]] — 具有上确界性质的全序集中，每个闭区间紧
- [[Compact_Subspaces_of_R#^thm-27-3|定理 27.3]] — Heine-Borel：R^n 中子集紧 ⇔ 有界闭
- [[Compact_Subspaces_of_R#^thm-27-4|定理 27.4]] — 极值定理
- [[Local_Compactness#^thm-29-1|定理 29.1]] — 添一点得到紧 Hausdorff 空间的充要条件与唯一性
- [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的紧闭包邻域判据#^top-localsmall|定理 29.2]] — 局部紧性的紧闭包邻域判据
