---
title: "Gδ 集与 Fσ 集"
tags: [math/topology, munkres/structured/ch06]
note_type: 定义
chapter: 6
section: 40
sequence: 606
focus: "可数交条件怎样转成一列可检验的开邻域？"
---

# 06.06　Gδ 集与 Fσ 集

> [!note] 定义 06.06 · 原书 §40，第 192、195 页
> 若 $A=\bigcap_{n\ge1}U_n$，各 $U_n$ 在 $X$ 中开，就称 $A$ 为 $G_\delta$ 集。若 $B=\bigcup_{n\ge1}F_n$，各 $F_n$ 在 $X$ 中闭，则称 $B$ 为 $F_\sigma$ 集。

^top-gdelta

## 1. 判定与推导

取补得 $X\setminus A=\bigcup_{n\ge1}(X\setminus U_n)$，故 $A$ 为 $G_\delta$ 集当且仅当其补为 $F_\sigma$ 集。将 $U_n$ 换成 $\bigcap_{k\le n}U_k$，总交不变，且开集列递减。

若 $X$ 为度量空间，非空闭集 $F$ 满足 $F=\bigcap_{n\ge1}\{x:d(x,F)<1/n\}$，因为%%依据%%[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的闭集距离与正规性#^top-metnormal|闭集的距离函数]]连续，且在每个外点严格为正。空集本身是开集，重复取交即可。 ^use-top-gdelta-distance

## 2. 几何与结构意义

零点条件可以分解成任意精度的开条件：连续实函数的零点集等于所有 $\{|f|<1/n\}$ 的交。

## 3. 例题

> [!example] 讲解题 · 第一可数 Hausdorff 空间的每个单点都是 $G_\delta$ 集吗？

**解：** 是。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第一可数性与邻域基#^top-first|第一可数性]]取点 $x$ 的可数开邻域基 $(U_n)$。对 $y\ne x$，由 [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 分离公理#^top-haus|Hausdorff 性]]有避开 $y$ 的 $x$ 的邻域，它包含某个 $U_n$。因此 $\bigcap_nU_n=\{x\}$。 ^use-top-gdelta-point

## 4. 反例与边界

闭集未必是 $G_\delta$ 集。在带序拓扑的 $[0,\omega_1]$ 中，末点的每个开邻域都含一个尾段 $(\alpha,\omega_1]$。对可数多个这样的起点，由[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/第一不可数序数的有界性#^top-omega|可数序数集的有界性]]可取一个严格大于所有起点而仍小于 $\omega_1$ 的序数。所以这些邻域的交不可能只有末点。 ^use-top-gdelta-ordinal

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数局部有限基推出正规性与闭集的 Gδ 表示#^use-top-basenormal-cover|可数局部有限基推出正规性与闭集的 Gδ 表示 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-gdelta|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#40.1 闭集的开集表示|原讲义 · §40]]
