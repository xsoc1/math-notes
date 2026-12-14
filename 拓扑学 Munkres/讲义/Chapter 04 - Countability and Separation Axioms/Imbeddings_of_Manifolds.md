---
title: "§36 流形的嵌入"
date: 2026-07-28
tags: ["topology/munkres/chapter4", "topology/manifolds"]
aliases: ["Imbeddings of Manifolds", "36_Imbeddings_of_Manifolds"]
---

# §36 Imbeddings of Manifolds

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#§36　流形嵌入|分篇查阅 · §36 流形嵌入]]

> [!abstract] 核心问题
> 紧流形能否作为某个 $\mathbb{R}^N$ 的子空间（即嵌入到 Euclid 空间）？先用 Urysohn 引理构造有限单位分解，再用它把各张卡上的坐标连续地拼起来。

## 36.1 流形的定义

> [!note] **定义 36.1（m-维流形 / m-Manifold）**
> 空间 $X$ 称为 **m-维流形 (m-manifold)**，若 $X$ 是 Hausdorff 的、第二可数的，且每点 $x \in X$ 有一个邻域同胚于 $\mathbb{R}^m$（或同胚于 $\mathbb{R}^m$ 中的开集）。

>[!important] Munkres 对流形附带了第二可数条件（保证仿紧性和可度量化）。有些教材仅要求 Hausdorff + 局部 Euclid。

> [!example] **例 36.1**
> - $\mathbb{R}^m$ 本身是 $m$-流形。
> - $m$-球面 $S^m = \{x \in \mathbb{R}^{m+1} \mid \|x\| = 1\}$ 是紧 $m$-流形。
> - $m$-环面 $T^m = S^1 \times \cdots \times S^1$ 是紧 $m$-流形。
> - 实射影空间 $\mathbb{R}P^m$ 是紧 $m$-流形。
> - 流形的开子空间仍是同维流形（把坐标卡限制到开子空间即可，如 $\mathbb{R}^m \setminus \{0\}$）。

## 36.2 单位分解 (Partition of Unity)

坐标只在卡内有定义。若直接在卡外补零，卡边界附近的坐标可能很大，乘一个只在边界取零的函数也未必够。例如在正半轴，$x$ 与 $1/x$ 的乘积恒为一，无法在零处连续补零。

> [!note] 定义 36.2（支集与有限单位分解）
> 函数 $\phi:X\to\mathbb R$ 的支集为 $\operatorname{supp}\phi=\overline{\{x:\phi(x)\ne0\}}$。有限开覆盖 $(U_i)_{i=1}^n$ 的从属单位分解是一族连续函数 $\phi_i:X\to[0,1]$，使 $\operatorname{supp}\phi_i\subseteq U_i$ 且 $\sum_i\phi_i=1$。

每个卡外点都有开邻域使对应权函数恒为零，见[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/实函数的支集与局部消失#^top-support|支集与局部消失]]。有限族自动局部有限，因此这也符合后面[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/从属于开覆盖的单位分解#^top-partition|一般单位分解的定义]]。 ^use-lecture-36-support

> [!note] **定理 36.1（有限单位分解的存在性）** ^theorem-36-1
> 设 $\{U_1, \ldots, U_n\}$ 是正规空间 $X$ 的有限开覆盖。则存在连续函数 $\phi_i: X \to [0,1]$（$i = 1, \ldots, n$）满足：
> 1. $\operatorname{supp}(\phi_i) \subseteq U_i$（支集包含于 $U_i$）；
> 2. $\sum_{i=1}^n \phi_i(x) = 1$ 对所有 $x \in X$。

**证明：** 先把覆盖缩小为仍覆盖 $X$ 的开集 $V_i$，满足 $\overline V_i\subseteq U_i$。第 $i$ 步保住其余当前成员盖不到的闭集：
$$
X\setminus\left(\bigcup_{j<i}V_j\cup\bigcup_{j>i}U_j\right)
\subseteq V_i\subseteq\overline V_i\subseteq U_i.
$$
这是[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的有限开覆盖收缩#^top-shrinkcover|有限开覆盖收缩引理]]。再对覆盖 $(V_i)$ 做一次，得开覆盖 $(W_i)$ 且 $\overline W_i\subseteq V_i$。 ^use-lecture-36-shrink

用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]取 $g_i:X\to[0,1]$ 在 $\overline W_i$ 上为一，在 $X\setminus V_i$ 上为零。则 $\operatorname{supp}g_i\subseteq\overline V_i\subseteq U_i$。由于 $W_i$ 覆盖，每点至少有一项为一，故 $\sum_jg_j\ge1$。取 $\phi_i=g_i/\sum_jg_j$，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/连续实函数的四则运算#^top-realops|四则运算法则]]知它连续，非零集不变且各项总和为一。 $\square$ ^use-lecture-36-normalize

例如用 $(-\infty,1)$ 与 $(0,\infty)$ 覆盖实轴，可让第一项在 $1/3$ 左侧恒为一，在 $2/3$ 右侧恒为零，中间线性下降，另一项取其补。两个支集的端点都严格留在相应开集内。

## 36.3 紧流形的嵌入

> [!note] **定理 36.2（紧流形可嵌入 $\mathbb{R}^N$）** ^theorem-36-2
> 每个紧 $m$-流形可嵌入到 $\mathbb{R}^N$（对某个正整数 $N$）。

**证明：** 空流形可直接嵌入实轴。否则由紧性选有限张[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑流形与坐标卡#^top-manifold|坐标卡]] $h_i:U_i\to\mathbb R^m$ 覆盖 $X$，$i=1,\ldots,k$。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^top-comnormal|紧 Hausdorff 空间正规]]，可用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的有限单位分解#^top-finitepart|定理 36.1]]取从属单位分解 $(\lambda_i)$。 ^use-lecture-36-atlas

定义 $H_i:X\to\mathbb R^m$：在 $U_i$ 上取 $\lambda_i h_i$，在 $X\setminus\operatorname{supp}\lambda_i$ 上取零。两开集覆盖 $X$，且两式在交集上一致，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/连续映射的复合、限制与局部性#^top-rules|连续性的局部性]]得 $H_i$ 连续。 ^use-lecture-36-local

现在令
$$
F(x)=\bigl(\lambda_1(x),H_1(x),\ldots,\lambda_k(x),H_k(x)\bigr)\in\mathbb R^{k(m+1)}.
$$
各分量都连续，所以 $F$ 连续。若 $F(x)=F(y)$，因为权重和为一，可取 $i$ 使 $\lambda_i(x)=\lambda_i(y)>0$。于是 $x,y$ 都在 $U_i$ 中，且用共同的正权重除 $H_i(x)=H_i(y)$ 得 $h_i(x)=h_i(y)$，故 $x=y$。 ^use-lecture-36-inject

把目标限制到像后，用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间到 Hausdorff 空间的连续双射#^top-compactbij|紧空间到 Hausdorff 空间的连续双射定理]]即得嵌入。 $\square$ ^use-lecture-36-homeo

权重作为坐标保存，才能从加权坐标除回去。[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧流形的有限维欧氏嵌入#^top-manembed|这个构造]]给的是维数上界，例如用两张一维坐标卡把圆周嵌入 $\mathbb R^4$，而圆周本来就能放在平面里。 ^use-lecture-36-dimension

## 36.4 习题解析

> [!question] **习题 36.1**
> 证明每个流形是局部紧的。

**证明**：每点有邻域同胚于 $\mathbb{R}^m$，而 $\mathbb{R}^m$ 是局部紧的。同胚保持局部紧性。$\square$

> [!question] **习题 36.2**
> 证明每个流形是正则的（从而完全正则、正规）。

**证明**：流形局部紧 Hausdorff $\Rightarrow$ 正则（习题 32.3）。第二可数 + 正则 $\Rightarrow$ 正规（定理 32.6）。$\square$

> [!question] **习题 36.3**
> 证明每个紧流形可度量化。

**证明**：紧流形是第二可数（由定义）+ Hausdorff $\Rightarrow$ 正规 $\Rightarrow$ 正则。第二可数 + 正则 $\Rightarrow$ 可度量化（Urysohn 度量化定理）。$\square$

> [!question] **习题 36.4**
> 证明紧流形的有限积仍是紧流形。

**证明**：两个 $m_1$-流形和 $m_2$-流形的积是 $(m_1+m_2)$-流形：每点取坐标卡之积。紧性由 Tychonoff 定理，第二可数性由可数积保持。$\square$

> [!question] **习题 36.5**
> 证明 $S^1$ 不是单点集，但 $S^1$ 可嵌入 $\mathbb{R}^2$。推广至 $S^n$ 嵌入 $\mathbb{R}^{n+1}$。

**证明**：$S^n$ 作为 $\mathbb{R}^{n+1}$ 的子空间天然嵌入。这是流形嵌入的最简单情形——球面不需"扭曲"就已经是 Euclid 空间的子集。$\square$

> [!question] **习题 36.6**
> 证明流形是道路连通的当且仅当它是连通的。

**证明**：流形是局部道路连通的（每点有同胚于 $\mathbb{R}^m$ 的邻域），连通 + 局部道路连通 $\iff$ 道路连通（定理 25.5）。$\square$

## 相关链接

- 上一节：[[The_Tietze_Extension_Theorem|§35 The Tietze Extension Theorem]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem|§37 The Tychonoff Theorem]]
- 返回总览：[[Chapter_04_Overview|Chapter 4 Overview]]