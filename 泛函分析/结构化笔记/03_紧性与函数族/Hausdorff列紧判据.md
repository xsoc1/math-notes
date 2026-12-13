---
title: "Hausdorff列紧判据"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-03
note_type: theorem
source_section: "§1.3"
reference: "原书定理 1.3.7"
book_page: 15
exercise_range: "1.3.1"
focus: "用逐层选取的无限下标集构造基本子列"
---

# 03.04　Hausdorff列紧判据

> [!important] 原书定理 1.3.7 · 第 15 页
> 设 $A\subset X$，其中 $X$ 为度量空间。若 $A$ [[列紧与自列紧#^fa-03-01|列紧]]，则 $A$ [[完全有界#^fa-03-03|完全有界]]。若 $X$ 完备，$A$ 完全有界也推出 $A$ 列紧；此处所得极限属于 $X$，未必属于 $A$。

^fa-03-04

## 1. 用逐层选取的无限下标集构造基本子列

**证明：** 若某个 $\varepsilon>0$ 对应的有限网不存在，任选 $x_1\in A$。取到 $x_1,\ldots,x_n$ 后，由这些点还不是网，可在 $A$ 内所有 $B(x_i,\varepsilon)$ 之外再取 $x_{n+1}$。所得点列任何两项的距离都不小于 $\varepsilon$，任一子列都不是[[基本列#^fa-01-05|基本列]]，与列紧性矛盾。 ^proof-contradiction

反之，任取 $x_n\in A$，令 $I_0=\mathbb N$。第 $k$ 步用半径 $2^{-k}$ 的[[有限网#^fa-03-02|有限网]]覆盖 $A$，其中至少有一球容纳了下标属于 $I_{k-1}$ 的无穷多项。记这些下标的集合为 $I_k$。 ^proof

从 $I_k$ 中依次取 $n_k>n_{k-1}$，约定 $n_0=0$。当 $i,j\ge k$ 时，$n_i,n_j\in I_k$，故 $d(x_{n_i},x_{n_j})<2^{1-k}$。这就构造出了基本子列。到这一步才由 $X$ 的[[完备空间#^fa-01-06|完备性]]得出子列收敛。 $\square$ ^proof-convergence

## 2. 几何意义

用半径逐次减小的有限网反复筛选，每次保留落在同一个小球内的无穷多项，便能选出一条基本子列。

## 3. 例题与解答

一列 $x_n\to x$ 的全体项完全有界吗？

**解：** 尾部都距 $x$ 小于 $\varepsilon/2$，选一项覆盖尾部，再加有限个首项。

> [!warning] 反例与条件辨析
> $\mathbb Q\cap[0,1]$ 在自身中各尺度有有理网，但趋于 $\sqrt2/2$ 的有理列没有在其中收敛的子列。

**对应习题**　[[泛函分析讲义上册习题册#1.3.1|1.3.1]]

> [!abstract] 哪些笔记用到了本条
> [[度量紧性的等价刻画#^proof|度量紧性的等价刻画]] · [[Arzelà–Ascoli定理#^proof-continuity|Arzelà–Ascoli定理]] · [[Schauder不动点定理#^proof|Schauder不动点定理]] · [[列紧集的凸包#^use-convex-net|列紧集的凸包]]

---

[[紧性与函数族导读#^fa-idx-03-04|03 · 紧性与函数族 · 返回本条]]
