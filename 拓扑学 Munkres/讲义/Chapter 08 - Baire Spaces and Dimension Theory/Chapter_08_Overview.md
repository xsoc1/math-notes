---
title: "Chapter 8: Baire Spaces and Dimension Theory"
date: 2026-07-28
tags: ["topology/munkres/chapter8", navigation]
aliases: ["Chapter 8 Overview"]
---

# Chapter 8: Baire Spaces and Dimension Theory

[[拓扑学 Munkres/讲义/拓扑学 · 度量化、函数空间与纲|返回度量化、函数空间与纲]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读|第 8 章分篇导读]] · [[拓扑学 Munkres/配套习题/第8章附加习题：局部欧氏空间|附加习题 · 局部欧氏空间]]

在 [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces|§48 Baire 空间]] 中把可数个稠密开条件合在一起。[[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/A_Nowhere_Differentiable_Function|§49 一个无处可微函数]] 用它让每点的差商沿一列步长无界，[[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Dimension_Theory|§50 维数论导引]] 则用它把紧可度量化空间的不同点全部分开。 ^chapter-guide

## 阅读路线

- 想看逐点收敛还保留多少连续性，从 [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.3 应用|定理 48.5]] 开始。
- 想比较两种折线逼近，从 [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/A_Nowhere_Differentiable_Function#49.2 大差商条件为何开而稠密|锯齿的高度和斜率]] 读到本节末的泛函分析证明。
- 想知道为什么目标维数是 $2m+1$，先看 [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Dimension_Theory#二、从有限线性图到一般位置|两条边的四个顶点]]，再看 [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Dimension_Theory#三、小纤维与嵌入定理|两组重心坐标]]。

## 证明关系

```mermaid
flowchart TD
  A["48.2 Baire 纲定理"] --> B["49.1 无处可微逼近"]
  A --> C["50.5 嵌入定理"]
  D["50.4 一般位置扰动"] --> C
  E["覆盖重数与单位分解"] --> C
  F["50.3 有限闭并"] --> H["50.7 紧流形的维数上界"]
  G["50.6 欧氏紧子集上界"] --> H
  H --> I["50.8 紧流形的嵌入"]
  C --> I
  C --> J["50.9 有限维判据"]
  G --> J
```

## 相关链接

- [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|上一章 · 完备度量空间与函数空间]]
