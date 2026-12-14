---
title: "§40 Nagata–Smirnov 度量化定理"
date: 2026-07-28
tags:
  - topology/munkres/chapter6
  - topology/metrization
aliases:
  - "Metrization Theorems Continued"
---

# §40 The Nagata–Smirnov Metrization Theorem

> [!abstract] 核心问题
> 不可数离散空间可度量化，却没有可数基。若改为只要求基有可数多层、每层局部有限，怎样把不可数多个连续坐标放进一个距离公式？

## 40.1 闭集的开集表示

> [!note] 定义（第 192 页）
> 可数多个开集的交称为 $G_\delta$ 集。

每个开集本身就是 $G_\delta$ 集。第一可数 Hausdorff 空间的单点是其可数开邻域基的交；而第一不可数序数区间的末点没有这样的表示。在度量空间中，非空闭集 $F$ 恰为各个 $1/n$ 邻域的交。证明和边界见 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Gδ 集与 Fσ 集#^top-gdelta|原书例 1、2 与补集判据]]。 ^use-top-lecture40-examples

> [!note] 引理 40.1（第 192–193 页）
> 正则且有可数局部有限基的空间正规，其中每个闭集都是 $G_\delta$ 集。

**证明：** 对给定开集 $W$，按层收集闭包包含于 $W$ 的基元素，每层取并为 $U_n$。由正则性可先缩小邻域再选基元素，故 $\bigcup_n U_n=W$。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]，每个 $\overline{U_n}$ 也包含于 $W$。取补即得闭集的表示。对两个不交闭集的补分别这样构造，再交叉删去前面各项的闭包即可分离。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数局部有限基推出正规性与闭集的 Gδ 表示#^top-basenormal|引理 40.1 的逐层构造]]。 ^use-top-lecture40-normal

> [!note] 引理 40.2（第 193 页）
> 若 $X$ 正规且 $F$ 是闭 $G_\delta$ 集，则存在连续 $f:X\to[0,1]$ 恰在 $F$ 上为零。

**证明：** 写 $F=\bigcap_n U_n$。对每个 $n$，用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]在 $F$ 与 $X\setminus U_n$ 上分别指定值零和一，得到 $f_n:X\to[0,1]$。取 $f=\sum_{n\ge1}2^{-n}f_n$，第 $N$ 项后的余项一致地不超过 $2^{-N}$，故和连续。每个外点至少有一项为正。$\square$ 见[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的闭 Gδ 集与零点集#^top-zero|闭集与零点集的等价刻画]]。 ^use-top-lecture40-zero

## 40.2 从分层基到相容度量

> [!note] 定理 40.3（Nagata–Smirnov，第 193–195 页）
> $X$ 可度量化当且仅当 $X$ 正则且有可数局部有限基。这里正则包含 $T_1$。

^theorem-38-1

**证明：** 已有度量时，单点闭且开球可缩小至闭包仍在原球内，故空间正则。对每个 $m\ge1$ 的半径 $1/m$ 球覆盖应用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|引理 39.2]]。所有加细合并后仍只有可数多层，且第 $m$ 批每项直径至多 $2/m$。任给 $x$ 及其球邻域 $B(x,r)$，取 $2/m<r$，该批中任何含 $x$ 的项都落在球内，故得到基。 ^use-top-lecture40-necessary

反过来，将基写为 $\bigcup_{n\ge1}\mathcal B_n$。对 $B\in\mathcal B_n$，由引理 40.1、40.2 对闭集 $X\setminus B$ 构造零点函数，再除以 $n$，得连续 $f_{n,B}:X\to[0,1/n]$，恰在 $B$ 中为正。非空空间上定义

$$
d(x,y)=\sup_{n\ge1,\ B\in\mathcal B_n}|f_{n,B}(x)-f_{n,B}(y)|.
$$

任取 $x\ne y$，由 $T_1$ 和基的性质，可选 $B$ 满足 $x\in B\subseteq X\setminus\{y\}$。与此 $B$ 对应的坐标在 $x$ 为正而在 $y$ 为零，故 $d(x,y)>0$。各项非负、对称、在对角线上为零，且各自满足三角不等式，取上确界后仍然如此。给定误差 $\varepsilon$，先使尾层上界小于 $\varepsilon/2$。前面有限层中，每层在 $x$ 附近只有有限个坐标可能非零，在共同邻域内使这些坐标的变化都小于 $\varepsilon/2$，便有 $d(x,y)<\varepsilon$。反之，若 $x\in B\in\mathcal B_n$，则半径 $f_{n,B}(x)$ 的球落在 $B$ 内。两种拓扑一致。空空间的情形直接成立。$\square$ 参见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^top-nagata|定理 40.3 的完整证明]]，其中将权重 $1/n$ 换成 $2^{-n}$。 ^use-top-lecture40-sufficient

## 40.3 可数基与可数局部离散基

可数基可以每层放一项，故正则第二可数空间满足定理 40.3，恢复 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^top-urymet|Urysohn 度量化定理]]。反之不成立：不可数离散空间的单点基只有一层，却不能再缩成可数基。 ^use-top-lecture40-countable

> [!note] Bing 度量化定理（原书 §40 习题 5）
> $X$ 可度量化当且仅当它正则且有可数局部离散基。这里对每一层、每一点，都有一个邻域至多与该层的一项相交。

**证明：** §39 构造出的每层已经局部离散；反过来局部离散蕴含局部有限，故充分性由定理 40.3 得到。$\square$ 见 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Bing 度量化定理#^top-bing|Bing 度量化定理]]。 ^use-top-lecture40-bing

以下保留原讲义习题编号。局部有限性见 [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Local_Finiteness|§39]]，Nagata–Smirnov 与 Bing 度量化定理见原书 §40。

## 38.4 习题解析

> [!question] **习题 38.1**
> 证明局部有限族的闭包的并等于各闭包之并。

**证明**：设 $\mathcal{A}=\{A_\alpha\}$ 局部有限。$\bigcup\overline{A}_\alpha\subseteq\overline{\bigcup A_\alpha}$ 总成立。反之，若 $x\in\overline{\bigcup A_\alpha}$，取邻域 $U$ 仅与 $A_{\alpha_1},\ldots,A_{\alpha_n}$ 相交。则 $x\in\overline{A_{\alpha_1}\cup\cdots\cup A_{\alpha_n}}=\bigcup_{i=1}^n\overline{A}_{\alpha_i}$。$\square$

> [!question] **习题 38.2**
> 证明 $\sigma$-局部有限基的每个成员可选取为"小"的。

**证明**：若 $\mathcal{B}$ 是 $\sigma$-局部有限基，则对任意 $\varepsilon>0$，$\{B\in\mathcal{B}\mid\operatorname{diam}(B)<\varepsilon\}$ 仍是基（在度量空间中）。$\square$

> [!question] **习题 38.3-38.5**
> 关于 Nagata-Smirnov 和 Bing 定理的各种推论及应用。详见 Munkres 原书 §38 习题。$\square$

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Local_Finiteness|§39 局部有限性]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness|§41 仿紧性]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6 Overview]]
