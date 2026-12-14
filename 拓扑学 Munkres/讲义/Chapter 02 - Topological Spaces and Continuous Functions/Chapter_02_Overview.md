---
title: "Chapter 2 - Topological Spaces and Continuous Functions"
date: 2026-07-08
tags:
  - topology/munkres/chapter2
  - math/topology
  - navigation
---

# Chapter 2: Topological Spaces and Continuous Functions

[[拓扑学 · 集合与拓扑空间|返回集合与拓扑空间]] · [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读|第 2 章分篇导读]] · [[拓扑学 Munkres/配套习题/第2章附加习题：拓扑群|附加习题 · 拓扑群]]

建立拓扑空间与开集公理（[[Chapter 02 - Topological Spaces and Continuous Functions/Topological_Spaces|§12]]）、拓扑基与子基（[[Chapter 02 - Topological Spaces and Continuous Functions/Basis_for_a_Topology|§13]]），系统介绍序拓扑（[[Chapter 02 - Topological Spaces and Continuous Functions/The_Order_Topology|§14]]）、有限积拓扑（[[Chapter 02 - Topological Spaces and Continuous Functions/The_Product_Topology_on_XxY|§15]]）、子空间拓扑（[[Chapter 02 - Topological Spaces and Continuous Functions/The_Subspace_Topology|§16]]）、闭集与极限点及 Hausdorff 性质（[[Chapter 02 - Topological Spaces and Continuous Functions/Closed_Sets_and_Limit_Points|§17]]）、连续映射与同胚（[[Chapter 02 - Topological Spaces and Continuous Functions/Continuous_Functions|§18]]）、任意乘积上的积拓扑与箱拓扑对比（[[Chapter 02 - Topological Spaces and Continuous Functions/The_Product_Topology|§19]]）、度量拓扑与函数空间一致收敛度量（[[Chapter 02 - Topological Spaces and Continuous Functions/The_Metric_Topology_I|§20]]–[[Chapter 02 - Topological Spaces and Continuous Functions/The_Metric_Topology_II|§21]]）、连续实函数的四则运算，以及商拓扑与商映射万有性质（[[Chapter 02 - Topological Spaces and Continuous Functions/The_Quotient_Topology|§22]]）。 ^chapter-guide

> [!abstract] 核心问题
> 什么是拓扑空间？如何在不依赖距离度量的前提下公理化地刻画“开集”、“极限”与“连续性”？又如何通过已有的拓扑空间系统地构造新的拓扑空间（子空间、乘积空间、度量空间与商空间）？

## 章节概览

本章建立点集拓扑学的核心概念与公理体系。通过将欧氏空间中开集对“任意并”和“有限交”封闭的性质提炼为拓扑公理，本章构建了描述空间局部与整体几何结构的通用语言，并系统阐述了拓扑学中四大基本空间构造方式（序拓扑、子空间拓扑、乘积拓扑、商拓扑）以及度量拓扑与一般拓扑之间的深刻联系。

## 各节概览

- **[[Topological_Spaces|§12 拓扑空间]]**：拓扑空间的公理化定义（开集族公理）及离散拓扑、平庸拓扑、有限补拓扑等基本算例。
- **[[Basis_for_a_Topology|§13 拓扑基]]**：用较小的“基本开集族”生成整个拓扑的机制、基的判定准则、拓扑粗细比较及子基（Subbasis）。
- **[[The_Order_Topology|§14 序拓扑]]**：由全序关系上的开区间与半开区间自然诱导的序拓扑及其字典序算例。
- **[[The_Product_Topology_on_XxY|§15 笛卡尔积拓扑（有限）]]**：两个拓扑空间的积拓扑定义、因子空间基的乘积以及坐标投射映射的连续性。
- **[[The_Subspace_Topology|§16 子空间拓扑]]**：子集上由母空间开集交运算诱导的相对拓扑及其与序拓扑的相容性分析。
- **[[Closed_Sets_and_Limit_Points|§17 闭集与极限点]]**：闭集公理、闭包与内部的对偶性、极限点刻画以及保证序列极限唯一的 Hausdorff ($T_2$) 分离性质。
- **[[Continuous_Functions|§18 连续函数]]**：连续映射的“开集原像为开集”定义、四种等价刻画、连续映射的复合与限制以及拓扑同胚与嵌入。
- **[[The_Product_Topology|§19 乘积拓扑（一般）]]**：任意族空间上的 Tychonoff 积拓扑与箱拓扑（Box Topology）的本质对比及分量连续性泛性质。
- **[[The_Metric_Topology_I|§20]]–[[The_Metric_Topology_II|§21 度量拓扑]]**：由度量开球诱导的度量拓扑、有界标准度量、函数空间上的一致收敛拓扑以及可数无穷乘积 $\mathbb{R}^\omega$ 的可度量化定理。
- **[[The_Quotient_Topology|§22 商拓扑]]**：由满射或等价关系粘合诱导的商映射与商拓扑，以及商空间诱导出连续映射的万有性质、按纤维取商后的同胚判据。

## 逻辑依赖图

```mermaid
graph TD
    A["§12 拓扑空间"] --> B["§13 拓扑基"]
    A --> C["§16 子空间拓扑"]
    A --> D["§17 闭集与极限点"]
    B --> E["§14 序拓扑"]
    B --> F["§15 有限乘积拓扑"]
    F --> G["§19 一般乘积拓扑"]
    A --> H["§18 连续函数"]
    H --> I["§20-21 度量拓扑"]
    G --> I
    H --> J["§22 商拓扑"]
```

## 相关链接
- 上一章：[[拓扑学 Munkres/讲义/Chapter 01 - Set Theory and Logic/Chapter_01_Overview|Chapter 1]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Chapter_03_Overview|Chapter 3]]
