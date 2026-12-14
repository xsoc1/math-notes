---
title: "正规空间的闭 Gδ 集与零点集"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 35
sequence: 432
focus: "每个外点只需被其中一项检测出来。"
---

# 04.32　正规空间的闭 Gδ 集与零点集

> [!important] 定理 04.32
> 正规空间的闭集 $F$ 是连续实函数零集当且仅当它是 $G_\delta$ 集，即可数个开集的交。这是原书 §33 习题 4（第 163 页）的零点集表述：若 $F=f^{-1}(0)$，则 $\min\{1,|f|\}$ 在 $F$ 上为零，在 $F$ 外严格为正，且取值于 $[0,1]$。

^top-zero

## 1. 证明

**证明：** 零集为 $\bigcap_{n\ge1}\{|f|<1/n\}$。反之写 $F=\bigcap_{n\ge1}U_n$，各 $U_n$ 为开集，用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理与连续分离]]取 $f_n:X\to[0,1]$ 在 $F$ 上为零、在 $U_n$ 外为一。级数 $\sum_{n\ge1}2^{-n}f_n$ 在第 $N$ 项后的余项至多 $2^{-N}$，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/一致极限保持连续性#^top-uniflim|一致极限定理]]连续；各项非负且在 $F$ 上为零，而每个 $x\notin F$ 都在某个 $U_n$ 外，故和函数在该点的值至少为 $2^{-n}$。 $\square$ ^use-top-zero-arg

## 2. 几何与结构意义

要使函数的零点集恰好等于给定的闭集，只需让闭集外的每个点至少使级数中的一个非负项严格为正。

## 3. 例题

> [!example] 讲解题 · 度量空间中怎样写出任一闭集的零点函数？

**解：** 度量空间非空闭集可直接用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的闭集距离与正规性#^top-metnormal|闭集距离的性质]]中的距离函数，空集用常数一。 ^use-top-zero-example

## 4. 反例与边界

在闭序区间 $[0,\omega_1]$ 中，给定末点的任意邻域列 $(V_n)$，逐项取尾段 $(\alpha_n,\omega_1]\subseteq V_n$。由[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/第一不可数序数的有界性#^top-omega|可数序数集的有界性]]知 $\alpha=\sup_n\alpha_n<\omega_1$，故 $\alpha+1$ 仍小于 $\omega_1$ 且属于所有 $V_n$。所以闭单点集 $\{\omega_1\}$ 不是 $G_\delta$ 集，因而不是零集。 ^use-top-zero-limit

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^use-top-nagata-arg-2|Nagata–Smirnov 度量化定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数局部有限基推出正规性与闭集的 Gδ 表示#^use-top-basenormal-zero|可数局部有限基推出正规性与闭集的 Gδ 表示 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-zero|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/The_Tietze_Extension_Theorem#35.3 推论与应用|原讲义 · §35]]
