---
title: "Chapter 4: Countability and Separation Axioms"
date: 2026-07-28
tags:
  - topology/munkres/chapter4
  - navigation
aliases:
  - "Chapter 4 Overview"
  - "Ch4_Overview"
---

# Chapter 4: Countability and Separation Axioms

[[拓扑学 · 连通、紧致与分离|返回连通、紧致与分离]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读|第 4 章分篇导读]] · [[拓扑学 Munkres/配套习题/第4章附加习题：基本内容复习|附加习题 · 基本内容复习]]

探讨第一可数、第二可数、可分与 Lindelöf 等可数性公理（[[Chapter 04 - Countability and Separation Axioms/Countability_Axioms|§30]]），系统梳理 $T_1$、Hausdorff ($T_2$)、正则 ($T_3$) 与正规 ($T_4$) 分离公理体系（[[Chapter 04 - Countability and Separation Axioms/Separation_Axioms|§31]]–[[Chapter 04 - Countability and Separation Axioms/Normal_Spaces|§32]]），并给出分析与几何中极具威力的四大经典定理：[[Chapter 04 - Countability and Separation Axioms/The_Urysohn_Lemma|§33 Urysohn 引理]]、[[Chapter 04 - Countability and Separation Axioms/The_Urysohn_Metrization_Theorem|§34 Urysohn 度量化定理]]、[[Chapter 04 - Countability and Separation Axioms/The_Tietze_Extension_Theorem|§35 Tietze 扩张定理]]以及 [[Chapter 04 - Countability and Separation Axioms/Imbeddings_of_Manifolds|§36 紧流形的欧氏嵌入定理]]。 ^chapter-guide

> [!abstract] 核心问题
> 在拓扑空间上附加"可数性条件"和"分离性条件"后，可以得到哪些更强的结论？这些条件如何用于度量化定理的证明？

## 章节概览

本章是点集拓扑学的核心章节之一，引入两类最重要的拓扑附加条件：

- **可数性公理**（§30）：第一可数、第二可数、可分、Lindelöf
- **分离性公理**（§31）：T₀, T₁, T₂ (Hausdorff), T₃ (正则), T₃½ (完全正则), T₄ (正规)
- **正规空间**（§32）：正规空间的来源；良序空间的乘积可不正规
- **Urysohn 引理**（§33）：正规空间中不相交闭集可由连续函数分离
- **Urysohn 度量化定理**（§34）：第二可数的正则空间可度量化；完全正则空间可嵌入立方体
- **Tietze 扩张定理**（§35）：正规空间上闭子集上的连续函数可扩张到全空间
- **流形的嵌入**（§36）：紧流形可嵌入到 $\mathbb R^N$，用有限单位分解在坐标卡之外连续补零

## 逻辑依赖图

```mermaid
graph TD
    A["§30 可数性公理"] --> D["§34 Urysohn 度量化定理"]
    B["§31 分离性公理"] --> C["§32 正规空间"]
    C --> E["§33 Urysohn 引理"]
    E --> D
    E --> F["§35 Tietze 扩张定理"]
    C --> G["§36 有限单位分解与流形嵌入"]
    E --> G
```

## 章节笔记列表

| 节号 | 标题 | 文件 |
|------|------|------|
| §30 | The Countability Axioms | [[Countability_Axioms\|§30]] |
| §31 | The Separation Axioms | [[Separation_Axioms\|§31]] |
| §32 | Normal Spaces | [[Normal_Spaces\|§32]] |
| §33 | The Urysohn Lemma | [[The_Urysohn_Lemma\|§33]] |
| §34 | The Urysohn Metrization Theorem | [[The_Urysohn_Metrization_Theorem\|§34]] |
| §35 | The Tietze Extension Theorem | [[The_Tietze_Extension_Theorem\|§35]] |
| §36 | Imbeddings of Manifolds | [[Imbeddings_of_Manifolds\|§36]] |

## 相关链接

- 上一章：[[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Chapter_03_Overview|Chapter 3: Connectedness and Compactness]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/Chapter_05_Overview|Chapter 5: The Tychonoff Theorem]]
