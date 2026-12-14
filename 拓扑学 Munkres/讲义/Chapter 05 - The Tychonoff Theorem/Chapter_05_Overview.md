---
title: "Chapter 5: The Tychonoff Theorem"
date: 2026-07-28
tags: ["topology/munkres/chapter5", navigation]
aliases: ["Chapter 5 Overview", "Ch5_Overview"]
---

# Chapter 5: The Tychonoff Theorem

[[拓扑学 Munkres/讲义/拓扑学 · 连通、紧致与分离|返回连通、紧致与分离]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/拓扑学第5章 · 乘积紧性导读|第 5 章分篇导读]]

[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem|§37 Tychonoff 定理]]保证任意多个紧区间的积仍紧。[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification|§38 Stone–Čech 紧化]]把每个有界连续实函数当作一个坐标，在这个积中取像的闭包。 ^chapter-guide

> [!abstract] 核心问题
> 一个点能否同时满足无限多个闭条件？一族函数能否同时延拓到同一个紧化？

## 章节概览

在 §37，可按原书从极大有限交性质族选点，也可从 Alexander 子基定理转为单坐标覆盖。到了 §38，先用[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification#38.2 同一个开区间的三种边界|圆、闭区间与正弦曲线]]比较延拓条件，再读[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification#38.3 让所有有界连续实函数同时延拓|共同延拓的构造]]。

## 逻辑依赖图

~~~mermaid
graph LR
    A[有限交性质] --> B[任意乘积紧性]
    B --> C[有界实函数的共同延拓]
    D[完全正则与立方体嵌入] --> C
    C --> E[紧 Hausdorff 值映射延拓]
    E --> F[逐点固定原空间的同胚]
~~~

## 相关链接
- 上一章：[[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Chapter_04_Overview|Chapter 4]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6]]
