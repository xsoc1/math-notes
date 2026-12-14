---
title: "Stone 仿紧性定理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 41
sequence: 614
focus: "把早期已经稳妥覆盖的部分从后续层中扣去。"
---

# 06.14　Stone 仿紧性定理

> [!important] 定理 06.14
> 每个度量空间仿紧。因而每个可度量化空间都仿紧（原书 §41 定理 41.4）。

^top-stone

## 1. 证明

### 1.1 原书证明

**证明：** 度量空间的单点闭，把包含于给定邻域的开球半径减半，闭包仍在原邻域内，故空间[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则]]。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|引理 39.2]]，任一开覆盖都有可数局部有限的开覆盖加细。因此 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Michael 的仿紧性加细引理#^top-michael|Michael 引理]]的条件（i）成立，由（iv）知空间[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧]]。$\square$ ^use-top-stone-michael

### 1.2 直接构造递增闭集

**证明：** 给定开覆盖，按[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|分层离散加细引理]]取逐层离散开加细，令 $W_n$ 为前 $n$ 层的并。取 $P_n=\{x:d(x,X\setminus W_n)\ge 1/n\}$，空补时取全集，并置 $P_0=\varnothing$。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的闭集距离与正规性#^top-metnormal|闭集距离的性质]]知 $P_n$ 闭，且因 $W_n$ 递增、$1/n$ 递减而递增。对任意 $x$，取 $m$ 和 $\delta>0$ 使 $B(x,\delta)\subseteq W_m$。选 $n\ge m$ 使 $1/n<\delta/2$，则 $B(x,\delta/2)\subseteq P_n$，因为此球中每点到 $X\setminus W_n$ 的距离至少为 $\delta/2$（补集为空时包含关系直接成立）。故这些闭集的内部覆盖全空间。 ^use-top-stone-arg

### 1.3 删去早已覆盖的部分

在第 $n$ 层各成员中删去 $P_{n-1}$，仍开。若 $x$ 首次在第 $n$ 层被覆盖，则 $x\notin W_{n-1}$（置 $W_0=\varnothing$），因 $P_{n-1}\subseteq W_{n-1}$，该点仍被覆盖。若点在 $\operatorname{Int}P_m$ 中，该邻域避开所有 $n>m$ 的新成员，前有限层局部有限，故所得加细局部有限。 $\square$

## 2. 几何与结构意义

在逐层构造加细时，把已有邻域完全覆盖的部分从后续各层中去掉，使每个点附近只与有限多个层相交。

## 3. 例题

> [!example] 讲解题 · 无限维赋范空间是否仿紧？

**解：** 无限维赋范空间也仿紧，直接取范数距离即可，不需要闭球紧。

再看实数列全体 $\mathbb R^\omega$。积拓扑由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/可数积的加权度量#^top-prodmetric|可数积的加权度量]]给出；也可用泛函分析中的[[泛函分析/结构化笔记/01_度量空间及其完备化/全体数列的乘积度量#^fa-01-15|数列空间的乘积度量]]，因为这两个度量下收敛都等价于逐坐标收敛，而度量空间有可数球邻域基，两种拓扑间的恒等映射由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/第一可数空间的序列连续性判据#^top-seqcont|序列连续性判据]]双向连续。[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/一致度量与一致拓扑#^top-uniform|一致拓扑]]由另一度量给出，故这两种拓扑下空间均仿紧。 ^use-top-stone-sequences

## 4. 反例与边界

不能直接把可数个离散层的并称为局部有限族，正倒数单点族在零处就是反例。

> [!info] 在哪些地方用到 · 4
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^use-top-paraprod-example|仿紧性的闭遗传与紧因子乘积 · 算例]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^use-top-parapart-example|仿紧 Hausdorff 空间的单位分解 · 算例]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族上的连续正函数控制#^use-top-smallpositive-example|局部有限族上的连续正函数控制 · 算例]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^use-top-smirnov-necessity|Smirnov 局部度量化定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-stone|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#41.4 两类仿紧空间|原讲义 · §41]]
