---
title: "Stone 仿紧性定理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 39
sequence: 609
focus: "把早期已经稳妥覆盖的部分从后续层中扣去。"
---

# 06.09　Stone 仿紧性定理

> [!important] 定理 06.09
> 每个度量空间仿紧。因而每个可度量化空间都仿紧（原书 §41 定理 41.4）。

^top-stone

## 1. 证明

### 1.1 选递增闭集

**证明：** 给定开覆盖，按[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|分层离散加细引理]]取逐层离散开加细，令 $W_n$ 为前 $n$ 层的并。取 $P_n=\{x:d(x,X\setminus W_n)\ge 1/n\}$，空补时取全集，并置 $P_0=\varnothing$。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的闭集距离与正规性#^top-metnormal|闭集距离的性质]]知 $P_n$ 闭，且因 $W_n$ 递增、$1/n$ 递减而递增。对任意 $x$，取 $m$ 和 $\delta>0$ 使 $B(x,\delta)\subseteq W_m$。选 $n\ge m$ 使 $1/n<\delta/2$，则 $B(x,\delta/2)\subseteq P_n$，因为此球中每点到 $X\setminus W_n$ 的距离至少为 $\delta/2$（补集为空时包含关系直接成立）。故这些闭集的内部覆盖全空间。 ^use-top-stone-arg

### 1.2 删去早已覆盖的部分

在第 $n$ 层各成员中删去 $P_{n-1}$，仍开。若 $x$ 首次在第 $n$ 层被覆盖，则 $x\notin W_{n-1}$（置 $W_0=\varnothing$），因 $P_{n-1}\subseteq W_{n-1}$，该点仍被覆盖。若点在 $\operatorname{Int}P_m$ 中，该邻域避开所有 $n>m$ 的新成员，前有限层局部有限，故所得加细局部有限。 $\square$

## 2. 几何与结构意义

在逐层构造加细时，把已有邻域完全覆盖的部分从后续各层中去掉，使每个点附近只与有限多个层相交。

## 3. 例题

> [!example] 讲解题 · 无限维赋范空间是否仿紧？

**解：** 无限维赋范空间也仿紧，直接取范数距离即可，不需要闭球紧。

## 4. 反例与边界

不能直接把可数个离散层的并称为局部有限族，正倒数单点族在零处就是反例。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^use-top-paraprod-example|仿紧性的闭遗传与紧因子乘积 · 算例]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^use-top-parapart-example|仿紧 Hausdorff 空间的单位分解 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-stone|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#39.2 基本性质|原讲义 · §39]]
