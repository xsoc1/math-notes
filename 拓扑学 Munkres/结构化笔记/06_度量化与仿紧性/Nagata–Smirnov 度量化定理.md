---
title: "Nagata–Smirnov 度量化定理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 40
sequence: 608
focus: "层内靠局部有限性控制，层间靠递减权重控制。"
---

# 06.08　Nagata–Smirnov 度量化定理

> [!important] 定理 06.08
> 空间可度量化当且仅当正则且具有 $\sigma$ 局部有限基。这里正则包含 $T_1$ 条件。（原书 §40 定理 40.3）

^top-nagata

## 1. 证明

### 1.1 由分层基得到正规性

**证明：** 度量空间中单点闭，且任意开球都包含半径减半的同心开球的闭包，故有[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]。再由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|分层离散加细引理]]得到 $\sigma$ 离散基，每层离散自然局部有限。 ^use-top-nagata-arg

反之，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数局部有限基推出正规性与闭集的 Gδ 表示#^top-basenormal|引理 40.1]]，正则性和可数局部有限基共同保证 $X$ 正规且每个闭集是 $G_\delta$ 集。写基为 $\bigcup_{n\ge1}\mathcal B_n$，各层局部有限。 ^use-top-nagata-normal

### 1.2 用连续坐标定义距离

对每个 $B\in\mathcal B_n$，其补是闭 $G_\delta$ 集。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的闭 Gδ 集与零点集#^top-zero|引理 40.2 的零点集判据]]取连续 $f_{n,B}:X\to[0,1]$ 恰在 $B$ 内为正。 ^use-top-nagata-arg-2

设 $X$ 非空。令 $d(x,y)=\sup_{n\ge1,\ B\in\mathcal B_n}2^{-n}|f_{n,B}(x)-f_{n,B}(y)|$。因单点闭，对 $x\ne y$ 可选基元素 $B$ 含 $x$ 而不含 $y$，故 $d(x,y)>0$。各项非负、对称且满足三角不等式，取上确界后仍然如此，故 $d$ 为度量。这是把各坐标乘以 $2^{-n}$ 后从%%旁引%%[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/一致度量与一致拓扑#^top-uniform|一致度量]]拉回的距离。 ^use-top-nagata-metric

给定 $x\in X$ 和 $\varepsilon>0$，先取 $N$ 使 $2^{-N}<\varepsilon/2$，再在前 $N$ 层各取一个仅与该层有限多个基元素相交的开邻域。对这有限批基元素，用相应函数在 $x$ 处的连续性进一步缩小邻域，使各函数的变化均小于 $\varepsilon/2$。最后把这些邻域取有限交。在交集内，前 $N$ 层未被选中的坐标恒为零，后面各层的加权差均不超过 $2^{-N}$，故上确界至多为 $\varepsilon/2$。因此恒等映射到度量拓扑连续。反之若 $x\in B$，半径 $2^{-n}f_{n,B}(x)$ 的球落在 $B$ 内，故拓扑一致。空空间直接成立。 $\square$

## 2. 几何与结构意义

每一层的局部有限性使同层内只需作有限次比较。再让各层的权重充分迅速地趋于零，就能控制所有较高层的总影响。

## 3. 例题

> [!example] 讲解题 · 第二可数性怎样给出分层局部有限基？

**解：** 将可数基的每个成员单独放在一层，就得到 $\sigma$ 局部有限基。若空间还正则，则可度量化，因而恢复 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^top-urymet|Urysohn 度量化定理]]的结论。 ^use-top-nagata-example

## 4. 反例与边界

可数无限余有限空间有可数基但不正则，因而不可度量化。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Bing 度量化定理#^use-top-bing-arg|Bing 度量化定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^use-top-smirnov-base|Smirnov 局部度量化定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-nagata|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#40.2 从分层基到相容度量|原讲义 · §40]]
