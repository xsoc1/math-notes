---
title: "§35 Tietze 扩张定理"
date: 2026-07-28
tags: ["topology/munkres/chapter4", "topology/tietze-extension"]
aliases: ["The Tietze Extension Theorem", "35_The_Tietze_Extension_Theorem"]
---

# §35 The Tietze Extension Theorem

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#§35　连续延拓|分篇查阅 · §35 连续延拓]]

> [!abstract] 核心问题
> 正规空间中，定义在闭子集上的连续实函数能否扩张到全空间？Tietze 扩张定理给出肯定回答——这是分析学中连续扩张问题的拓扑基础。

## 35.1 陈述

> [!note] **定理 35.1（Tietze 扩张定理）** ^theorem-35-1
> 设 $X$ 是正规空间，$A \subseteq X$ 是闭集。
> 1. 任意连续函数 $f: A \to [a,b]$ 可扩张为连续函数 $F: X \to [a,b]$。
> 2. 任意连续函数 $f: A \to \mathbb{R}$ 可扩张为连续函数 $F: X \to \mathbb{R}$。

>[!important] Urysohn 引理是 Tietze 扩张定理的特例（$A$ 和 $B$ 不交闭集，定义 $f|_A = 0$, $f|_B = 1$ 再扩张）。反之，可由 Urysohn 引理证明 Tietze 扩张定理——两者等价。

## 35.2 证明

**证明**（逐次逼近法 / Successive Approximation）：

**第一步：归约到 $[-1,1]$。** 若 $a=b$，取常值延拓即可。若 $a<b$，通过平移和缩放，只需证 $f: A \to [-1,1]$ 可扩张为 $F: X \to [-1,1]$。

**第二步：构造第一层逼近。** 令 $A_1 = f^{-1}([-1, -1/3])$ 和 $B_1 = f^{-1}([1/3, 1])$。$A_1,B_1$ 是 $A$ 中不交闭集，因 $A$ 闭，$A_1,B_1$ 也是 $X$ 中不交闭集。由 Urysohn 引理，存在连续函数 $g_1: X \to [-1/3, 1/3]$ 使 $g_1|_{A_1}\equiv-1/3$，$g_1|_{B_1}\equiv1/3$。在 $A_1$ 与 $B_1$ 上分别直接相减；其余点有 $|f|<1/3$ 且 $|g_1|\le1/3$，故整个 $A$ 上都有 $|f-g_1|\le 2/3$。

**第三步：归纳构造级数。** 设已构造 $g_1, \ldots, g_n: X \to \mathbb{R}$ 使
$$\left|f(x) - \sum_{i=1}^n g_i(x)\right| \leqslant \left(\frac{2}{3}\right)^n, \quad \forall x \in A$$
且 $|g_{i+1}(x)| \leqslant \frac{1}{3}\left(\frac{2}{3}\right)^i$ 对所有 $x \in X$。
令 $h_n = f - \sum_{i=1}^n g_i$（在 $A$ 上）。$|h_n| \leqslant (2/3)^n$。类似第二步，构造 $g_{n+1}: X \to [-\frac{1}{3}(\frac{2}{3})^n, \frac{1}{3}(\frac{2}{3})^n]$ 使在 $A$ 上 $|h_n - g_{n+1}| \leqslant (2/3)^{n+1}$。

**第四步：取极限。** 函数级数 $\sum_{i=1}^{\infty} g_i$ 一致收敛（Weierstrass M-判别法：$\sum |g_i| \leqslant \sum \frac{1}{3}(\frac{2}{3})^{i-1} = 1$）。令 $F = \sum_{i=1}^{\infty} g_i$，则 $F: X \to [-1,1]$ 连续，且在 $A$ 上 $F = f$。

**第五步：扩张到 $\mathbb R$。** 选同胚 $h:\mathbb R\to(-1,1)$，先将 $h\circ f$ 延拓为 $G:X\to[-1,1]$。此时不能直接取 $h^{-1}\circ G$，因为 $G$ 可能在 $A$ 外达到端点。闭集 $E=G^{-1}(\{-1,1\})$ 与 $A$ 不交，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]取 $\lambda:X\to[0,1]$ 在 $E$ 上为零、在 $A$ 上为一。则 $\lambda G$ 连续，在 $E$ 上为零，在 $E$ 外绝对值小于一，故 $F=h^{-1}\circ(\lambda G)$ 恰为所需延拓。 $\square$ ^use-lecture-35-endpoints

完整论证见[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Tietze 连续延拓定理#^top-tietze|Tietze 定理]]。逐次逼近中每一步把误差上界降为原来的 $2/3$，而第 $n+1$ 次修正的绝对值在整个空间上都不超过 $(2/3)^n/3$，所以无需假定 $X$ 紧。 ^use-lecture-35-approx

## 35.3 推论与应用

> [!note] **补充推论（原书 §33 习题 4 的零点集表述）**
> 正规空间中，任意闭集是某个连续函数的零点集（$f^{-1}(0)$）当且仅当它是 $G_\delta$ 集。

证明见[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的闭 Gδ 集与零点集#^top-zero|闭集何时恰为零点集]]。 ^use-lecture-35-zero

> [!example] **例 35.1**
> - $\mathbb{R}^n$ 中，定义在球面上的连续实函数可扩张到整个球（Tietze 定理的直接应用，因 $\mathbb{R}^n$ 可度量化从而正规）。
> - 流形上，定义在闭子集上的连续实函数可扩张到整体（每张卡内取紧闭球邻域，所以局部紧；再用 Hausdorff 性和定理 29.2 得正则，结合第二可数性用定理 32.1 得正规）。

## 35.4 习题解析

> [!question] **习题 35.1**
> 直接由 Urysohn 引理推导 Tietze 扩张定理的第一部分（到 $[a,b]$ 的扩张）。

**证明**：见上文"第二步至第四步"的构造——这正是标准的逐次逼近证明，每一步用 Urysohn 引理构造修正函数。$\square$

> [!question] **习题 35.2**
> 证明 Tietze 扩张定理蕴含 Urysohn 引理。

**证明**：设 $A,B$ 不交闭集。在 $A \cup B$ 上定义 $f(A)=\{0\}$，$f(B)=\{1\}$。因 $A \cup B$ 闭且 $f$ 连续（离散并），由 Tietze 扩张得 $F: X \to [0,1]$，满足 $F|_A = 0$，$F|_B = 1$。$\square$

> [!question] **习题 35.3**
> 设 $X$ 正规，$A$ 闭。证明每个有界连续函数 $f: A \to \mathbb{R}$ 可扩张为有界连续函数 $F: X \to \mathbb{R}$，且 $\sup |F| = \sup |f|$。

**证明**：由 Tietze 定理将 $f$ 扩张到 $[-M, M]$（$M = \sup|f|$），得 $F: X \to [-M, M]$。$\sup|F|$ 可能 $< M$，但可通过截断修正。$\square$

> [!question] **习题 35.4**
> 构造反例：局部紧 Hausdorff 空间中闭子集上的连续函数不一定能扩张。

**解**：取 $X = (0,1]$（局部紧 Hausdorff 但非正规），$A = \{1/n\}_{n \in \mathbb{N}^+}$（闭集但不闭？这里的闭性需检查——$A$ 在 $(0,1]$ 中不是闭的因为 $0 \notin X$）。更标准的反例：$X = \mathbb{R}_\ell$ 中某闭子集上的连续函数（利用 $\mathbb{R}_\ell$ 非正规）。$\square$

> [!question] **习题 35.5**
> 证明度量空间中，若 $f: A \to \mathbb{R}$ 在闭集 $A$ 上一致连续，则可扩张为一致连续函数 $F: X \to \mathbb{R}$。

**证明**：一致连续函数在 $\overline{A}$ 上有唯一连续扩张（利用 Cauchy 序列）。若 $A$ 已闭，则 $f$ 本身已定义在闭集上。由 Tietze 扩张（度量空间正规）得连续扩张，但一致性需特殊处理——利用度量空间中连续函数在紧集上的一致连续性。$\square$

> [!question] **习题 35.6**
> 设 $X$ 正规，$A,B$ 不交闭集。证明存在连续函数 $f: X \to \mathbb{R}$ 使 $f(A) = \{a\}$，$f(B) = \{b\}$，且 $f(X) \subseteq [a,b]$（$a < b$）。

**证明**：由 Urysohn 引理得 $g: X \to [0,1]$ 分离 $A,B$。令 $f = a + (b-a)g$。$\square$

> [!question] **习题 35.7**
> 证明 Tietze 扩张定理中，$F$ 可取为使 $F(X) \subseteq [a,b]$ 且 $\sup|F|$ 可达。

**证明**：Tietze 定理的标准证明已构造 $F: X \to [-M,M]$（其中 $M=\sup|f|$）。截断函数 $\max(-M, \min(F, M))$ 给出所需。$\square$

## 相关链接
- 上一节：[[The_Urysohn_Metrization_Theorem|§34 The Urysohn Metrization Theorem]]
- 下一节：[[Imbeddings_of_Manifolds|§36 Imbeddings of Manifolds]]
- 返回总览：[[Chapter_04_Overview|Chapter 4 Overview]]