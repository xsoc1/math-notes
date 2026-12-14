---
title: "§37 Tychonoff 定理"
date: 2026-07-28
tags: ["topology/munkres/chapter5", "topology/tychonoff"]
aliases: ["The Tychonoff Theorem", "37_The_Tychonoff_Theorem"]
---

# §37 The Tychonoff Theorem

> [!abstract] 核心问题
> 任意多个紧空间可以逐坐标选点，但为什么独立选出的坐标能同时满足积空间中的闭条件？原书先扩大有有限交性质的集族，再选点。另一条路线是先把开覆盖化为只限制一个坐标的柱集覆盖。

两条证明都用积拓扑。它的基本开集只限制有限多个坐标；改成箱拓扑，即使每个因子只有两个点，结论也可能失效。

## 37.1 陈述

> [!note] 定理 37.3（Tychonoff）
> 对任意指标集 $J$，若每个 $X_\alpha$ 都紧，则 $\prod_{\alpha\in J} X_\alpha$ 在积拓扑下紧。

^theorem-37-1

这里不要求各因子 Hausdorff。下面两种证明都见 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 任意乘积紧性定理]]。 ^use-top-lecture37-statement

## 37.2 Alexander 子基定理

> [!note] 补充定理（Alexander）
> 若由子基 $\mathcal S$ 的成员组成的每个开覆盖都有有限子覆盖，则空间紧。

^theorem-37-2

**证明：** 假设有开覆盖无有限子覆盖，由 [[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/极大原理与链上界#^top-zorn|Zorn 引理]]把它扩充为仍无有限子覆盖的极大开集族 $\mathcal V$。链的并仍具此性质，因为有限多个成员同属链中某一项。任何包含于 $V\in\mathcal V$ 的开集都在 $\mathcal V$ 内，否则加入后得到有限子覆盖，把新项换回 $V$ 即矛盾。 ^use-top-lecture37-max

若开集 $U,W$ 都不在 $\mathcal V$ 中，则各自加入后都能选出有限子覆盖。合并两次选出的旧项后，余下部分同时落在 $U$ 和 $W$ 内，故 $U\cap W$ 不能属于 $\mathcal V$。归纳可知，若有限交属于 $\mathcal V$，至少有一个交因子属于 $\mathcal V$。

给定任一点，在含它的覆盖成员内取含此点的子基有限交。此交属于 $\mathcal V$ 且不可能是全集。于是有一个子基成员既含此点又属于 $\mathcal V$。这就从 $\mathcal V$ 中找到了一个子基覆盖，按假设可有限选取，矛盾。$\square$ 参见 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Alexander 子基定理#^top-alex|Alexander 子基定理]]。 ^use-top-lecture37-alex

## 37.3 Tychonoff 定理的证明

**证明：** 无因子时积为单点，有空因子时积为空，结论都成立。其余情形，给积空间中的闭集族 $\mathcal A$，假定每个有限子族的交非空。按[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有限交性质族的极大扩充#^top-fipmax|引理 37.1]]将它扩大为具有有限交性质的极大子集族 $\mathcal D$，允许新加入的集合不闭。 ^use-top-lecture37-expand

对每个坐标 $\alpha$，将 $\mathcal D$ 各成员投射到 $X_\alpha$ 后取闭包。每批有限约束都有公共点，投射这个点可知相应的有限批闭包仍有公共点。由因子紧和[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|闭集有限交判据]]，可在每个因子中选 $x_\alpha\in\bigcap_{D\in\mathcal D}\overline{\pi_\alpha(D)}$。 ^use-top-lecture37-factor

令 $x=(x_\alpha)_\alpha$。含 $x$ 的单坐标开柱与每个 $D$ 相交，故由[[拓扑学 Munkres/结构化笔记/05_乘积紧性/极大有限交性质族的相交判据#^top-fiptest|引理 37.2]]，这些开柱和它们的有限交都属于 $\mathcal D$。每个基邻域因此与每个 $A\in\mathcal A$ 相交。各 $A$ 闭，故 $x$ 已在总交中。$\square$ ^use-top-lecture37-test

**再证：** 按 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Alexander 子基定理#^top-alex|Alexander 子基定理]]只看开柱覆盖。若它在每个坐标所用的开集都不能覆盖该因子，用[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/选择公理与选择函数#^top-choice|选择公理]]给每个坐标选一个漏掉的点，所得元组就不在覆盖中。故必有一个因子被相应开集覆盖，紧性给出有限子覆盖，拉回便覆盖整个积。$\square$ 反过来，[[拓扑学 Munkres/结构化笔记/05_乘积紧性/由任意乘积紧性推出选择公理#^top-tychchoice|一般紧空间的任意乘积紧性也推出选择公理]]。 ^use-top-lecture37-second

## 37.4 应用

> [!example] 紧立方体
> 任意 $[0,1]^J$ 都紧且 Hausdorff。下一节把连续函数当作坐标，在这样的空间中取像的闭包。

在 [[泛函分析/结构化笔记/11_共轭空间与弱收敛/Banach–Alaoglu定理#^fa-11-29|Banach–Alaoglu 定理]]中，同样先给每个向量 $x$ 配上半径 $\|x\|$ 的闭圆盘（实情形是闭区间），再在它们的积中要求诸坐标满足线性关系。这些等式都是闭条件，因此给出紧子空间。 ^use-top-lecture37-alaoglu

### 37.4.1 用闭投射刻画紧性

> [!important] 补充命题 · 对照本讲义习题 37.6
> 空间 $X$ 紧，当且仅当对每个拓扑空间 $Y$，投射 $\pi_Y:X\times Y\to Y$，$(x,y)\mapsto y$，都是闭映射。

**证明：** 设 $X$ 紧，$F\subseteq X\times Y$ 闭。若 $y\notin\pi_Y(F)$，则 $X\times\{y\}$ 包含于 $F$ 的补集。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/管引理与紧纤维#^top-tube|管引理]]，有 $y$ 的开邻域 $V$ 使 $X\times V$ 与 $F$ 不交。故 $\pi_Y(F)$ 的补集开。

反之，若 $X$ 不紧，取没有有限子覆盖的开覆盖 $\mathcal U$。令 $D$ 为 $\mathcal U$ 的所有有限子族所成的集合，另取一点 $\infty\notin D$，令 $Y=D\cup\{\infty\}$。令 $D$ 中每一点孤立，规定 $\infty$ 的邻域基为

$$
V_E=\{\infty\}\cup\{H\in D:E\subseteq H\},\qquad E\in D.
$$

因 $V_E\cap V_{E'}=V_{E\cup E'}$，这些集合和各孤立单点构成一组拓扑基。令

$$
F=\bigcup_{H\in D}\left(X\setminus\bigcup H\right)\times\{H\}.
$$

在有限指标 $H$ 上，补集的截面 $\bigcup H$ 是开集。对任意 $(x,\infty)$，选 $x\in U\in\mathcal U$，则 $U\times V_{\{U\}}$ 与 $F$ 不交。故 $F$ 闭。每个有限子族都漏掉某点，因而 $\pi_Y(F)=D$；但每个 $V_E$ 都含有 $E$，所以 $\infty\in\overline D\setminus D$。这就找到一个不闭的投射。$\square$

### 37.4.2 子基判据与立方体嵌入的适用范围

（i）对照旧题 37.4。由[[#37.2 Alexander 子基定理|子基定理]]，对固定的拓扑子基，只检查由子基成员组成的开覆盖就足以判定紧性。因此题中所求的反例不存在。

（ii）对照旧题 37.7。每个紧 Hausdorff 空间都完全正则，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/完全正则空间的立方体刻画#^top-comregcube|立方体嵌入定理]]同胚于立方体的一个闭子空间。将这些嵌入逐坐标取积，像是各坐标闭条件的交，故立方体的紧性可推出这类空间的乘积紧性。一般紧空间未必能这样嵌入：两点不可分空间紧，但它的任意连续实函数都是常数，实函数坐标无法区分这两点。一般情形的证明见本节的极大有限交性质族论证。

## 37.5 习题解析

> [!question] **习题 37.1**
> 证明 $[0,1]^\omega$ 在积拓扑下是紧的。

**证明**：$[0,1]$ 紧（Heine-Borel），由 Tychonoff 定理，可数积 $[0,1]^\omega$ 紧。$\square$

> [!question] **习题 37.2**
> 证明 Tychonoff 定理对箱拓扑不成立——给出紧空间族其箱积不紧。

**解**：$\{0,1\}$（离散，紧）的 $\omega$ 次箱积是离散且不可数，故非紧。具体：取单点集构成的覆盖无可数子覆盖。$\square$

> [!question] **习题 37.3**
> 证明 Alexander 子基定理可直接用于证明 $[0,1]$ 紧（从 $[0,1]$ 的序拓扑子基出发，重证 Heine-Borel）。

**证明**：$[0,1]$ 的序拓扑子基为 $\{[0,b) \mid b \in (0,1]\} \cup \{(a,1] \mid a \in [0,1)\}$。设某覆盖 $\mathcal{U}$ 由此种子基成员构成且无有限子覆盖。令 $c = \sup\{x \in [0,1] \mid [0,x) \text{ 被 } \mathcal{U} \text{ 有限覆盖}\}$。导出 $c$ 被某个成员覆盖并与上确界定义矛盾。$\square$

> [!question] **习题 37.4**
> 举例说明：紧性的定义"每个开覆盖有有限子覆盖"中，将"开集"换为"子基成员"一般不成立——必须通过 Alexander 定理转化为充要条件。

**解**：取 $X = \{0,1\}$ 离散。子基为 $\{\{0\}, \{1\}\}$。$\{\{0\}, \{1\}\}$ 是 $X$ 的由子基成员构成的覆盖且有有限子覆盖（事实上它本身就是有限的），这符合 Alexander 定理的前提。反例需在无限空间中寻找。$\square$

> [!question] **习题 37.5**
> 证明紧 Hausdorff 空间的任意积是紧 Hausdorff 的。

**证明**：Tychonoff 定理 ⇒ 积紧。Hausdorff 性对任意积遗传（定理 31.4）。$\square$

> [!question] **习题 37.6**
> 证明：$X$ 紧 $\iff$ 对任意空间 $Y$，投射 $\pi_Y: X \times Y \to Y$ 是闭映射。

**证明**：（⇒）管引理（定理 26.6）的直接推论——若 $X$ 紧，则 $\pi_Y$ 是闭映射。
（⇐）取 $Y$ 为某特定空间（如 $X$ 的单点紧化），由闭映射性质反推 $X$ 紧。$\square$

> [!question] **习题 37.7**
> 证明 Tychonoff 定理等价于：任意多个 $[0,1]$ 的积是紧的。

**证明**：由 Tychonoff 定理显然。反之，若任意 $[0,1]^J$ 紧，则任意紧 Hausdorff 空间在 $[0,1]^J$ 中的闭子集也紧，从而一般紧空间——通过嵌入到 $[0,1]^{C(X)}$（Stone-Čech 紧化）。$\square$


## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Imbeddings_of_Manifolds|§36 Imbeddings of Manifolds]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification|§38 Stone–Čech 紧化]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/Chapter_05_Overview|Chapter 5 Overview]]
