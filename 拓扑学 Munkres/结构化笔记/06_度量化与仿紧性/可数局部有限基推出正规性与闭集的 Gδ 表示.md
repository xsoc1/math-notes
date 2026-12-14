---
title: "可数局部有限基推出正规性与闭集的 Gδ 表示"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 40
sequence: 607
focus: "如何把可能不可数的逐点缩小，归并为可数多个闭包仍受控的开集？"
---

# 06.07　可数局部有限基推出正规性与闭集的 Gδ 表示

> [!important] 引理 06.07 · 原书 §40 引理 40.1，第 192–193 页
> 设 $X$ 正则且有可数局部有限基。则 $X$ 正规，并且每个闭集都是 $G_\delta$ 集。更具体地，每个开集 $W$ 都能写成 $W=\bigcup_n U_n=\bigcup_n\overline{U_n}$，各 $U_n$ 开。

^top-basenormal

## 1. 证明

### 1.1 按层收集闭包落在开集内的基元素

**证明：** 按[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数层局部有限族与离散族#^top-sigmalf|可数局部有限性]]写基为 $\mathcal B=\bigcup_{n\ge1}\mathcal B_n$。给定开集 $W$，取 $\mathcal C_n=\{B\in\mathcal B_n:\overline B\subseteq W\}$，令 $U_n=\bigcup_{B\in\mathcal C_n}B$。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|局部有限族的闭包引理]]，$\overline{U_n}=\bigcup_{B\in\mathcal C_n}\overline B\subseteq W$。 ^use-top-basenormal-closure

任取 $x\in W$。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]取开集 $V$，使 $x\in V\subseteq\overline V\subseteq W$，再取基元素 $x\in B\subseteq V$。它必在某一层的 $\mathcal C_n$ 中，故 $x\in U_n$。两组并均为 $W$，取补即得每个闭集的[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Gδ 集与 Fσ 集#^top-gdelta|可数开集交表示]]。 ^use-top-basenormal-cover

### 1.2 交叉删去先前的闭包

给定不交闭集 $A,B$，对 $X\setminus B$ 和 $X\setminus A$ 分别作上述构造，得到 $(U_n)$ 和 $(V_n)$。像[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则 Lindelöf 空间正规#^top-reglind|正则 Lindelöf 空间正规性的证明]]那样，令 ^use-top-basenormal-separate

$$
U'_n=U_n\setminus\bigcup_{i\le n}\overline{V_i},\qquad
V'_n=V_n\setminus\bigcup_{i\le n}\overline{U_i}.
$$

每次删去有限个闭集，结果仍开；所删闭包分别避开 $A$ 和 $B$，故两族的并分别包含 $A$ 和 $B$。若 $m\le n$，则 $U'_n$ 避开 $V'_m$；若 $m>n$，则 $V'_m$ 避开 $U'_n$。故两并不交。正则性已包含 $T_1$，所以 $X$ 正规。$\square$

## 2. 几何与结构意义

正则性决定单个基元素能缩到多小，局部有限性允许同一层的元素合并。最后比较的是层号，无须给整组基元素编上自然数号。

## 3. 例题

> [!example] 讲解题 · 怎样把任一基元素 $B$ 写成连续函数的严格正值集？

**解：** 本引理给出正规性和 $X\setminus B$ 的闭 $G_\delta$ 表示。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的闭 Gδ 集与零点集#^top-zero|零点集判据（引理 40.2）]]取连续 $f:X\to[0,1]$ 恰在 $X\setminus B$ 上为零，则 $B=\{f>0\}$。 ^use-top-basenormal-zero

## 4. 反例与边界

可数无限集的余有限拓扑有可数基，单点闭，但两个非空开集总相交，不能分离两个不同的闭单点。因此仅有分层条件推不出正规性。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^use-top-nagata-normal|Nagata–Smirnov 度量化定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-basenormal|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#40.1 闭集的开集表示|原讲义 · §40]]
