---
title: "Chapter 6: Metrization Theorems and Paracompactness"
date: 2026-07-28
tags:
  - topology/munkres/chapter6
  - navigation
aliases:
  - "Chapter 6 Overview"
  - "Ch6_Overview"
---

# Chapter 6: Metrization Theorems and Paracompactness

[[拓扑学 Munkres/讲义/拓扑学 · 度量化、函数空间与纲|返回度量化、函数空间与纲]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读|第 6 章分篇导读]]

从[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Local_Finiteness|§39 局部有限性]]出发，[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems|§40 Nagata–Smirnov 度量化定理]]用分层基刻画可度量化性。[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness|§41 仿紧性]]及续篇[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity|单位分解]]处理任意开覆盖，[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/The_Smirnov_Metrization_Theorem|§42 Smirnov 度量化定理]]再把各片的度量化条件合成整体判据。 ^chapter-guide

> [!abstract] 核心问题
> 可数基可以放宽到什么程度？局部距离不一致时，怎样确定一个全局的相容度量？

## 章节概览

- **从基构造距离。** [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Local_Finiteness#39.3 度量开覆盖的分层加细|每个尺度中的离散层]]给出必要性；[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#40.2 从分层基到相容度量|以递减权重控制高层坐标]]给出充分性。
- **从覆盖构造函数。** [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#41.3 加细的四种形式|Michael 引理]]给出两类仿紧空间；[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity#41.6 按原指标收缩开覆盖|按原指标收缩]]使权函数的支集不越出原成员。
- **从局部度量回到基。** [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/The_Smirnov_Metrization_Theorem#42.2 在所有局部度量中同时选尺度|两次开覆盖加细]]分别控制含一点的开片数和每层球覆盖的局部有限性。

原书 §41 分为前后两篇。三份旧讲义中的习题仍沿用原讲义编号，分别见 [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#38.4 习题解析|旧号 38]]、[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#39.3 习题解析|旧号 39]]、[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity#40.4 习题解析|旧号 40]]。

## 相关链接

- 上一章：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/Chapter_05_Overview|Chapter 5]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|Chapter 7]]
