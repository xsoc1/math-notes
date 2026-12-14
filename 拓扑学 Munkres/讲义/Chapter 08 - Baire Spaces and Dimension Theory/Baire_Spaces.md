---
title: "§48 Baire 空间"
date: 2026-07-28
tags: ["topology/munkres/chapter8", "topology/baire"]
aliases: ["Baire Spaces", "48_Baire_Spaces"]
---

# §48 Baire Spaces

> [!abstract] 核心问题
> 一次能避开一个坏集。要在任意指定的开集内，同时避开一列坏集，还需要什么？原书第 227–231 页分别用紧性和完备性保证选出的点不会丢失。

## 48.1 纲的概念

设 $A\subseteq X$。$A$ 有空内部，等价于每个非空开集都遇到 $X\setminus A$。例如 $\mathbb Q$ 在实轴中有空内部，却又处处稠密。若要从给定开集中取出一小块开集，整块都避开 $A$，需要更强的条件。

> [!note] 定义 · 无处稠密与第一纲
> 若 $\operatorname{Int}_X\overline A=\varnothing$，称 $A$ 在 $X$ 中无处稠密。若 $A$ 是可数个无处稠密集的并，称为第一纲集；否则称为第二纲集。

若 $A$ [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/无处稠密与开集避让#^top-nowhere|无处稠密]]，从非空开集 $W$ 中去掉 $\overline A$ 就剩下所需的非空开集。把各层换成闭包可知，[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/第一纲与第二纲集合#^top-meager|第一纲集]]恰是能用可数个空内部闭集盖住的集合。它可以很稠密，如实轴中的有理数；无处稠密集也可以不可数，如三分 Cantor 集。 ^use-top-lecture48-7

> [!note] 定义 · Baire 空间
> 若任一列空内部闭集的并仍有空内部，则称 $X$ 为 Baire 空间。

这正是说，$X$ 的每个非空开集在 $X$ 中都是第二纲集。离散空间的非空子集都有内点，故满足[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的闭集条件#^top-baireclosed|闭集条件]]。有理数空间却是可数个闭单点的并，在它自身中这些单点都没有内点。 ^use-top-lecture48-9

> [!note] 引理 48.1 · 开集判据
> $X$ 是 Baire 空间，当且仅当任一列稠密开集的交在 $X$ 中稠密。

**证明：** 令 $G_n=X\setminus F_n$，则 $F_n$ 闭且内部为空当且仅当 $G_n$ 开且稠密。同样，把并集取补，$\bigcup_n F_n$ 内部为空正好等价于 $\bigcap_n G_n$ 稠密。这就是[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的开集判据#^top-baire|闭集与开集两种表述的等价性]]。$\square$ ^use-top-lecture48-11

## 48.2 Baire 纲定理

> [!note] 定理 48.2 · Baire 纲定理
> 每个紧 Hausdorff 空间和每个完备度量空间都是 Baire 空间。

^theorem-48-1

**证明：** 给定稠密开集列 $G_n$ 和任意非空开集 $W_0$。逐次在非空开集 $W_{n-1}\cap G_n$ 内选非空开集 $W_n$，使

$$
\overline{W_n}\subseteq W_{n-1}\cap G_n.
$$

在紧 Hausdorff 空间中，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^top-comnormal|正规性]]和[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/分离公理的蕴含链#^top-hier|正则性]]可[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|缩小点的邻域]]得到这样的 $W_n$。递减非空闭集 $\overline{W_n}$ 有[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|有限交性质]]，交非空。更一般地，在局部紧 Hausdorff 空间中，每一步可以取紧闭包，最后只在第一个紧闭包内取交。见[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/局部紧 Hausdorff 空间的 Baire 性#^top-bairelc|紧闭包的选取和证明]]。 ^use-top-lecture48-17

在完备度量空间中取小开球 $W_n$，使其同心闭球仍落在上述交集内，且半径小于 $1/(2n)$。由下面的引理知闭包有公共点。两种情形下，公共点都在 $W_0\cap\bigcap_nG_n$ 中，由引理 48.1 得证。见[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备度量空间的 Baire 纲定理#^top-bairecomplete|完备度量空间的证明]]。$\square$ ^use-top-lecture48-18

> [!note] 引理 48.3 · 缩径闭集套
> 完备度量空间中若非空闭集递减且直径趋零，则它们的交恰有一点。

**证明：** 每个闭集取一点。第 $n$ 项起的尾列在第 $n$ 个闭集内，因而是基本列。其极限由闭性落在每个集合中，两公共点的距离又不超过各个直径，故只能为零。见[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备空间中的缩径闭集套#^top-cantornest|缩径闭集套与条件辨析]]。$\square$ ^use-top-lecture48-20

## 48.3 应用

### 一、逐点收敛还剩下多少连续性

连续函数 $x^n$ 在 $[0,1]$ 上逐点收敛，极限却在 $1$ 处不连续。能否让极限在每一点都不连续？先把 Baire 条件限制到一个任意小的开集上。

> [!note] 引理 48.4 · 开子空间
> Baire 空间的每个开子空间仍是 Baire 空间。

**证明：** 设 $V$ 在 $X$ 中开，$F$ 在 $V$ 中闭且内部为空。若 $\overline F^{\,X}$ 含非空开集，则此开集与 $V$ 的交是 $F$ 内的非空相对开集，矛盾。因此一列这样的闭包在 $X$ 中的并有空内部；又 $V$ 的相对开集在 $X$ 中开，故原来一列相对闭集之并在 $V$ 中也有空内部。见[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 性对开子空间的遗传#^top-baireopen|相对闭包的核对]]。$\square$ ^use-top-lecture48-25

> [!note] 定理 48.5 · 连续点稠密
> 设 $X$ 是 Baire 空间，$Y$ 是度量空间。连续映射 $f_n:X\to Y$ 逐点收敛于 $f$，则 $f$ 的连续点集在 $X$ 中稠密。

**证明：** 固定 $\eta>0$，以 $A_N(\eta)$ 表示所有从第 $N$ 项起任意两项的像距都不超过 $\eta$ 的点。它们是闭集，且由逐点收敛盖住 $X$。限制到任一非空开子空间，由引理 48.4，总有一项在该子空间中有非空内部。故 $U(\eta)=\bigcup_N\operatorname{Int}A_N(\eta)$ 是稠密开集。

由引理 48.1，$\bigcap_{k\ge1}U(1/k)$ 稠密。对交中的点和任意 $\varepsilon>0$，取 $1/k<\varepsilon/3$，则在该点某邻域内有一个共同的 $N$。令尾列的一项趋于极限，得该邻域内 $d(f,f_N)\le1/k$。再用 $f_N$ 的连续性把中间一项的距离控制在 $\varepsilon/3$ 内，三角不等式即给出 $f$ 在该点连续。见[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/连续映射列逐点极限的稠密连续点#^top-bairepoint|定理 48.5 的逐步估计]]。$\square$ ^use-top-lecture48-28

### 二、由局部估计得到全局结论

> [!example] 有理数不是实轴中的 $G_\delta$ 集
> 若 $\mathbb Q=\bigcap_nG_n$，各 $G_n$ 开，则它们都稠密。把所有有理单点的补集也加进来，仍只有可数多个稠密开集，总交却为空，违背实轴的 Baire 性。

**一致有界原理。** 设 $X$ 是 Banach 空间，$Y$ 是赋范空间，连续线性算子族 $\mathcal T\subseteq L(X,Y)$ 非空且逐点有界。闭集 $F_k=\{x:\|Tx\|\le k\text{ 对所有 }T\in\mathcal T\}$ 覆盖 $X$，故某个 $F_k$ 含球 $B(a,r)$。对 $\|u\|\le1$，相减 $a+(r/2)u$ 和 $a$ 的像，得 $\|Tu\|\le4k/r$。这给出[[泛函分析/结构化笔记/09_Baire纲与基本定理/共鸣定理#^fa-09-16|共鸣定理]]中的统一算子范数界。 ^use-top-lecture48-31

**开映射定理。** 若 $X,Y$ 都是 Banach 空间且 $T:X\to Y$ 为连续线性满射，记 $B=B_X(0,1)$。由 $Y=\bigcup_{n\ge1}T(nB)$，某个 $\overline{T(nB)}$ 有内点。作差和缩放先得到 $\overline{T(B)}$ 含原点的一个开球，再在 $X$ 中求和逐次修正误差，才能去掉闭包。见[[泛函分析/结构化笔记/09_Baire纲与基本定理/开映射定理#^fa-09-06|开映射定理的完整证明]]。非平凡核的存在就能使一个点的原像无界，不能由满射性推断原像有界。 ^use-top-lecture48-32

## 48.4 习题解析

> [!question] **习题 48.1**
> 证明 $\mathbb{Q}$（作为 $\mathbb{R}$ 的子空间）不是 Baire 空间。
**证明**：$\mathbb{Q}=\bigcup_{q\in\mathbb{Q}}\{q\}$，每个 $\{q\}$ 无处稠密（因 $\mathbb{Q}$ 无孤立点），故 $\mathbb{Q}$ 本身是第一纲的。Baire 空间中非空开集不能是第一纲的。$\square$

> [!question] **习题 48.2**
> 证明完备度量空间中，可数个稠密开集的交不仅非空而且稠密——等价于标准 Baire 定理论述。
**证明**：定理 48.1 的证明已证任意开集与 $\bigcap U_n$ 相交，故 $\bigcap U_n$ 稠密。$\square$

> [!question] **习题 48.3**
> 证明：若完备度量空间可表为可数个闭集的并，则至少一个闭集内部非空。
**证明**：这是 Baire 定理的对偶形式——取补集得稠密开集交为空，矛盾。$\square$

> [!question] **习题 48.4-48.6**
> 关于 Baire 纲定理在分析中的应用（无处可微连续函数的存在性、一致有界原理的拓扑证明等）。$\square$

## 相关链接

- [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Ascolis_Theorem|上一节 · §47 Ascoli 定理]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-nowhere|分篇 · §48]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/A_Nowhere_Differentiable_Function|下一节 · §49 一个无处可微函数]]
- [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|上一章 · 完备度量空间与函数空间]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Chapter_08_Overview|第 8 章总览]]

## 跨主题参照

- [[泛函分析/讲义/09_Baire纲与基本定理/Baire纲定理#3. Baire 纲定理的完整证明|Baire纲定理]]。沿套球证明进入泛函分析中的基本定理。
