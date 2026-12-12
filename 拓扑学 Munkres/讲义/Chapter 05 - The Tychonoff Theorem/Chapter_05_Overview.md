---
title: "Chapter 5: The Tychonoff Theorem"
date: 2026-07-28
tags: ["topology/munkres/chapter5", navigation]
aliases: ["Chapter 5 Overview", "Ch5_Overview"]
---

# Chapter 5: The Tychonoff Theorem

[[拓扑学 · 连通、紧致与分离|返回连通、紧致与分离]]

借助有限交性质（FIP）、Zorn 引理与 Alexander 子基定理，完整证明任意族紧致空间的积空间仍紧致的 [[Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem|§37 Tychonoff 定理]]（原书第 5 章还包括 §38 Stone-Čech 紧化）。 ^chapter-guide

> [!abstract] 核心问题
> 紧空间的任意乘积是否仍是紧的？Tychonoff 定理给出肯定回答——这是点集拓扑学中最深刻、最常用的定理之一，与选择公理等价。

## 章节概览

本章篇幅虽短（仅一节），但 Tychonoff 定理的证明（经由 Alexander 子基定理）是拓扑学中最优美的论证之一。

## 逻辑依赖图

```mermaid
graph TD
    A["§26 紧性"] --> B["§37 Tychonoff 定理"]
    C["子基与基（§13）"] --> B
    D["Alexander 子基定理"] --> B
    B --> E["选择公理"]
```

## 相关链接
- 上一章：[[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Chapter_04_Overview|Chapter 4]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6]]