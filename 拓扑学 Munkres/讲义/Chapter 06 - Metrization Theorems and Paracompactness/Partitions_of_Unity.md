---
title: "§41 仿紧性（续）：单位分解"
date: 2026-07-28
tags: ["topology/munkres/chapter6", "topology/partition-of-unity"]
aliases: ["Partitions of Unity", "40_Partitions_of_Unity"]
---

# §41 Partitions of Unity

> [!abstract] 核心问题
> 如何给任意开覆盖的每个指标分配一个连续权函数，使它只在相应的开集内起作用，全部权函数的和又恒为一？

## 41.5 支集与单位分解

> [!note] 定义（第 199 页）
> 设 $(U_\alpha)_{\alpha\in J}$ 是 $X$ 的加标开覆盖。从属于它的单位分解是一族连续函数 $\phi_\alpha:X\to[0,1]$，满足：
> （i）$\operatorname{supp}\phi_\alpha\subseteq U_\alpha$；
> （ii）支集族按指标局部有限；
> （iii）每个 $x\in X$ 都有 $\sum_\alpha\phi_\alpha(x)=1$。

^theorem-40-1

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/实函数的支集与局部消失#^top-support|支集]]是非零集在整个 $X$ 中的闭包。（ii）保证在每点的某个邻域内，全部权函数中只有有限多个可能非零。因而对连续函数 $g_\alpha:U_\alpha\to\mathbb R$，可将 $\phi_\alpha g_\alpha$ 在片外补零，再对所有指标求和。若 $x\notin U_\alpha$，支集的开补集就是延拓恒为零的一个邻域，这保证了连续性。见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/从属于开覆盖的单位分解#^top-partition|单位分解的判定与拼接公式]]。 ^use-top-lecture41unity-support

> [!example] 实轴上的单位分解
> 取 $U_n=(n-2,n+2)$，$\phi_n(t)=\max(0,1-|t-n|)$，其中 $n\in\mathbb Z$。支集 $[n-1,n+1]$ 包含于 $U_n$。在 $[n,n+1]$ 上只有第 $n,n+1$ 项可能非零，分别为 $n+1-t$ 和 $t-n$。

## 41.6 按原指标收缩开覆盖

> [!note] 引理 41.6（第 200 页）
> 若 $X$ 仿紧且 Hausdorff，则对每个加标开覆盖 $(U_\alpha)$，存在局部有限加标开覆盖 $(V_\alpha)$，使每个 $\overline{V_\alpha}\subseteq U_\alpha$。

**证明：** 在 §36，[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的有限单位分解#^top-finitepart|有限单位分解]]所需的[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的有限开覆盖收缩#^top-shrinkcover|有限开覆盖收缩]]可逐项操作。现在由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|定理 41.1 的闭包加细结论]]，先得到局部有限开覆盖 $(B_k)$，为每个 $k$ 选定一个 $a(k)$ 使 $\overline{B_k}\subseteq U_{a(k)}$。令 $V_\alpha=\bigcup_{a(k)=\alpha}B_k$。由局部有限性，取闭包可逐项进行；每点附近只遇有限个 $B_k$，因而只遇有限个原指标。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的加标收缩引理#^top-parashrink|加标收缩引理]]。 ^use-top-lecture41unity-shrink

## 41.7 连续权函数的构造

> [!note] 定理 41.7（第 200–201 页）
> 仿紧 Hausdorff 空间的每个加标开覆盖都有从属于它的单位分解。

^theorem-40-2

**证明：** 用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的加标收缩引理#^top-parashrink|收缩引理]]两次，得到局部有限的开覆盖 $(V_\alpha),(W_\alpha)$，其中 $\overline{W_\alpha}\subseteq V_\alpha$，$\overline{V_\alpha}\subseteq U_\alpha$。由正规性，用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]选连续 $\psi_\alpha:X\to[0,1]$，在 $\overline{W_\alpha}$ 上为一，在 $X\setminus V_\alpha$ 上为零。第一层收缩保证支集落在 $U_\alpha$ 里。第二层覆盖保证 $\Psi=\sum_\alpha\psi_\alpha\ge1$。由局部有限性 $\Psi$ 连续，故 $\phi_\alpha=\psi_\alpha/\Psi$ 即为所求。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^top-parapart|定理 41.7 的支集与分母检验]]。 ^use-top-lecture41unity-weights

## 41.8 在各集合上给定不同的上界

> [!note] 定理 41.8（第 201 页）
> 设 $X$ 仿紧且 Hausdorff，$\mathcal C$ 为局部有限子集族。给每个 $C$ 指定 $\varepsilon_C>0$，则存在连续 $f:X\to\mathbb R$ 处处为正，并在每个 $C$ 上满足 $f\le\varepsilon_C$。

**证明：** 用只遇有限个 $C$ 的开集覆盖 $X$，取从属的单位分解。对每个支集取与它相交的各 $C$ 对应上界中的最小值 $\delta_\alpha$，若无则取一。于是 $f=\sum_\alpha\delta_\alpha\phi_\alpha$ 是连续正函数。若 $x\in C$，在该点权重非零的每个指标都满足 $\delta_\alpha\le\varepsilon_C$，故加权平均也满足该界。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族上的连续正函数控制#^top-smallpositive|连续正函数的构造与边界]]。 ^use-top-lecture41unity-control

这给出的是连续函数。若要拼接光滑对象还需光滑权函数；要保持微分方程，还要处理对权函数求导产生的项。

以下习题保留原讲义编号。

## 40.4 习题解析

> [!question] **习题 40.1**
> 证明若 $\{\phi_\alpha\}$ 是从属于 $\{U_\alpha\}$ 的单位分解，则 $\{\operatorname{Int}(\operatorname{supp}(\phi_\alpha))\}$ 覆盖 $X$。

**证明**：对 $x\in X$，因 $\sum\phi_\alpha(x)=1>0$，存在 $\alpha$ 使 $\phi_\alpha(x)>0$。故 $x\in\operatorname{supp}(\phi_\alpha)$。由连续性，$x$ 的某邻域上 $\phi_\alpha>0$，故 $x$ 在 $\operatorname{supp}(\phi_\alpha)$ 的内部。$\square$

> [!question] **习题 40.2-40.3**
> 关于单位分解的构造、$C^\infty$ 单位分解的存在性（流形情形）等。详见 Munkres 原书。$\square$

## 相关链接

- 本节前篇：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness|§41 仿紧性]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/The_Smirnov_Metrization_Theorem|§42 Smirnov 度量化定理]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6 Overview]]
