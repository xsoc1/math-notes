---
title: "§34 Urysohn 度量化定理"
date: 2026-07-28
tags: ["topology/munkres/chapter4", "topology/metrization"]
aliases: ["The Urysohn Metrization Theorem", "34_The_Urysohn_Metrization_Theorem"]
---

# §34 The Urysohn Metrization Theorem

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#§34　度量化|分篇查阅 · §34 度量化]]

> [!abstract] 核心问题
> 一个拓扑空间何时同胚于某个度量空间（即可度量化）？Urysohn 度量化定理给出最经典的条件：第二可数 + 正则 ⇒ 可度量化。


>[!important] **度量化问题的意义**
> "这个空间上有度量吗？"——这是拓扑学最自然的问题之一。度量空间有极好的性质（第一可数、正规、完全正则等），但许多拓扑空间并非天然带有度量。Urysohn 度量化定理给出了最经典的回答。
>
> **证明策略的直觉**：将抽象空间"编织"进具体的可度量化空间 $[0,1]^\omega$ 中。分三步：
> 1. 利用正则性和第二可数性，构造一族可数多个连续函数，它们能"区分"每个点和每个不含它的闭集。
> 2. 将这些函数打包为一个映射 $F:X\to[0,1]^\omega$。由函数的"区分"性质，$F$ 是单射且是嵌入。
> 3. $[0,1]^\omega$ 可度量化（定理 20.5），子空间保持可度量化，故 $X$ 可度量化。
>
> **条件是否可以放宽？** 可以。Nagata-Smirnov 定理将"第二可数"放宽为"$\sigma$-局部有限基"，Bing 定理放宽为"$\sigma$-离散基"。但 Urysohn 定理因其条件的简洁性和证明的优美性，仍是度量化理论的起点。

## 34.1 度量化问题

> [!note] **定义 34.1（可度量化 / Metrizable）**
> 空间 $X$ 称为 **可度量化的 (metrizable)**，若存在 $X$ 上的度量 $d$，使得 $d$ 诱导的拓扑等于 $X$ 的给定拓扑。

>[!important] 度量空间有很多好性质：第一可数、正规、完全正则等。度量化定理将这些性质"打包"为简洁的拓扑条件。

## 34.2 嵌入到 $[0,1]^\omega$

> [!note] **定理 34.2（嵌入定理 / Embedding Theorem）** ^theorem-34-1
> 设 $X$ 是 T₁ 空间，$\{f_n\}_{n \in \mathbb{N}^+}$ 是一族连续函数 $f_n: X \to [0,1]$，满足：对任意闭集 $A \subseteq X$ 和 $x \notin A$，存在 $n$ 使 $f_n(x) > 0$ 而 $f_n|_A\equiv0$。则映射
> $$F(x) = (f_1(x), f_2(x), \ldots)$$
> 是 $X$ 到 $[0,1]^\omega$ 的嵌入。

**证明**：
- **连续性**：$F$ 到每个坐标 $\pi_n \circ F = f_n$ 连续，故 $F$ 连续（积拓扑的万有性质）。
- **单射**：若 $x \neq y$，取 $A = \{y\}$（单点集闭因为 T₁），由条件存在 $n$ 使 $f_n(x) > 0$ 而 $f_n(y) = 0$，故 $F(x) \neq F(y)$。
- **$F: X \to F(X)$ 是开映射**：只需证 $F$ 将 $X$ 的基开集映为 $F(X)$ 中的开集。设 $U$ 开，$x \in U$。取 $A = X \setminus U$（闭集），由条件存在 $n$ 使 $f_n(x) > 0$，$f_n|_A\equiv0$。令
  $$V = \pi_n^{-1}((0, \infty)) \cap F(X)$$
  则 $F(x) \in V$（因 $f_n(x) > 0$），且对任意 $y \in X$，若 $F(y) \in V$ 则 $f_n(y) > 0$，故 $y \notin A$ 即 $y \in U$。因此 $F(U)$ 在 $F(X)$ 中是开集。更精确地，$F(U)$ 可表示为 $F(X)$ 中开集的并。$\square$

**一般形式。** 上面的证明并未用到指标集可数，也没有用到函数值有界。对任意族实值连续函数，在单点闭的空间中，只要对每个闭集和每个集外点，都有一个函数能在该点取正值、在该闭集上取零，就得到向 $\mathbb R^J$ 的嵌入。若取值都在 $[0,1]$，便得到立方体嵌入，见[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/连续函数族给出的立方体嵌入#^top-cube|原书定理 34.2]]。 ^use-lecture-34-cube

## 34.3 Urysohn 度量化定理

> [!note] **定理 34.1（Urysohn 度量化定理）** ^theorem-34-2
> 每个第二可数的正则空间（等价地，每个第二可数的 T₃ 空间）是可度量化的。

**证明**：设 $X$ 是第二可数的正则空间。

**第一步：构造可数函数族。** 由定理 32.1，$X$ 正规。设 $\{B_n\}$ 是可数基。对每一对满足 $\overline{B_m}\subseteq B_n$ 的基元素，用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]取 $g_{m,n}:X\to[0,1]$，使它在 $\overline{B_m}$ 上为一、在 $X\setminus B_n$ 上为零。 ^use-lecture-34-coordinates

**第二步：验证分离条件。** 对 $x\notin A$、$A$ 闭，先取 $x\in B_n\subseteq X\setminus A$。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]取开集 $W$ 使 $x\in W\subseteq\overline W\subseteq B_n$，再取 $x\in B_m\subseteq W$。于是 $g_{m,n}(x)=1$，且 $g_{m,n}$ 在 $A$ 上为零。 ^use-lecture-34-shrink

**第三步：拉回度量。** 把这族函数排成序列，不足时补常零函数。由定理 34.2 得到嵌入 $F:X\to[0,1]^\omega$。将[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/可数积的加权度量#^top-prodmetric|可数积的加权度量]]沿 $F$ 拉回，得到相容度量。 ^use-lecture-34-pullback

具体地，若所选函数按序记为 $f_n$，则相容度量为
$$
d(x,y)=\sup_{n\ge1}\frac{|f_n(x)-f_n(y)|}{n}.
$$
这里的分母控制了尾项。也可把 $1/n$ 吸收到函数里：用前有限个坐标的连续性控制前段，其余差值至多 $1/n$，因此按一致度量也连续。 $\square$ ^use-lecture-34-metric

## 34.4 推论

> [!note] **补充推论（紧 Hausdorff 空间）**
> 紧 Hausdorff 空间可度量化 $\iff$ 它是第二可数的。

**证明：** 紧 Hausdorff 空间正规，因而正则；加上第二可数性可用定理 34.1。反过来，紧度量空间是 Lindelöf 空间，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的三种可数性等价#^top-metcount|度量空间的三种可数性等价]]知第二可数。 $\square$ ^use-lecture-34-compact

> [!note] 定理 34.3（完全正则性）
> $X$ 完全正则当且仅当它同胚于某个立方体 $[0,1]^J$ 的子空间。

**证明：** 正向把所有连续区间值函数作为指标，用定理 34.2；反向用区间完全正则以及定理 33.2。见[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/完全正则空间的立方体刻画#^top-comregcube|完全正则空间的立方体刻画]]。这里 $J$ 可以不可数，不能由此直接推出可度量化。 $\square$ ^use-lecture-34-comreg

## 34.5 习题解析

> [!question] **习题 34.1**
> 举例说明正则性条件在 Urysohn 度量化定理中不可省略。

**解**：$\mathbb{R}_K$ 拓扑（$K=\{1/n\}$，基为 $(a,b)$ 和 $(a,b) \setminus K$）是第二可数、Hausdorff，但非正则：$K$ 是闭集，$0 \notin K$，但 $0$ 的任意邻域与 $K$ 的任意邻域均相交。故 $\mathbb{R}_K$ 不可度量化。$\square$

> [!question] **习题 34.2**
> 证明可度量化空间的子空间可度量化。

**证明**：若 $d$ 是 $X$ 上的度量，则 $d|_{Y \times Y}$ 是 $Y$ 上诱导子空间拓扑的度量。$\square$

> [!question] **习题 34.3**
> 证明可度量化空间的可数积可度量化。

**证明**：设 $(X_n, d_n)$ 为度量空间。定义 $D(x,y) = \sum_{n=1}^{\infty} \frac{\min(d_n(x_n, y_n), 1)}{2^n}$。$D$ 是积空间上的度量且诱导积拓扑（类似于定理 21.4 的证明）。$\square$

> [!question] **习题 34.4**
> 证明局部紧 Hausdorff 空间可度量化 $\iff$ 它是第二可数的。

**证明**：（⇒）局部紧 Hausdorff 空间若可度量化，则它是局部紧度量空间。局部可度量空间的第一可数性结合局部紧性……实际上，局部紧度量空间不一定第二可数（如不可数离散空间）。但局部紧 + 第二可数 ⇒ 可度量化（定理 34.2，因为局部紧 Hausdorff ⇒ 正则）。
（⇐）若 $X$ 局部紧 Hausdorff 且第二可数，则 $X$ 正则（习题 32.3），由 Urysohn 度量化定理可度量化。$\square$

> [!question] **习题 34.5**
> 证明 $[0,1]^\omega$（积拓扑）不是局部紧的。

**证明**：若 $[0,1]^\omega$ 局部紧，则某点有紧邻域 $C$。$C$ 包含形如 $\prod U_n$（仅有限个 $U_n \neq [0,1]$）的基开集，此基开集的闭包 $\prod \overline{U}_n$（由 Tychonoff 定理紧）。但其闭包包含坐标全为 $[0,1]$ 的"大"乘积，在积拓扑下非紧——矛盾。实际上，无穷维积空间中"箱"的闭包是闭箱（紧），但无限乘积的整体非紧。更简单的论证：$[0,1]^\omega$ 中每个基开集的闭包非紧（习题 29.4），故非局部紧。$\square$

> [!question] **习题 34.6**
> 设 $X$ 紧 Hausdorff。证明 $X$ 可度量化 $\iff$ 对角映射 $X \to X \times X$ 的原像具有可数基。

**证明**：（较难，利用 $C(X)$ 的可分性和 Stone-Weierstrass 定理）。$\square$

> [!question] **习题 34.7**
> 证明：若 $X$ 是 $T_1$ 空间且有一个函数族 $\{f_n\}$ 如定理 34.1 所述，则 $X$ 可度量化。

**证明**：定理 34.1 给出嵌入 $F: X \hookrightarrow [0,1]^\omega$。$[0,1]^\omega$ 可度量化，子空间可度量化，故 $X$ 同胚于可度量化空间的子空间，从而可度量化。$\square$

## 相关链接
- 上一节：[[The_Urysohn_Lemma|§33 The Urysohn Lemma]]
- 下一节：[[The_Tietze_Extension_Theorem|§35 The Tietze Extension Theorem]]
- 返回总览：[[Chapter_04_Overview|Chapter 4 Overview]]