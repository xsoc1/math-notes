---
title: "§47 Ascoli 定理"
date: 2026-07-28
tags: ["topology/munkres/chapter7", "topology/ascoli"]
aliases: ["Ascoli's Theorem", "47_Ascolis_Theorem"]
---

# §47 Ascoli's Theorem

> [!abstract] 核心问题 · 原书第 224–226 页
> 当定义域不紧，或值域不再是欧氏空间，怎样刻画一个连续函数族是否包含在紧子空间里？先在全体映射上取点态闭包，再把这个闭包放回连续函数空间。

## 47.1 等度连续性与一般 Ascoli 定理

设 $X$ 为拓扑空间，$(Y,d)$ 为度量空间，$\mathcal F\subseteq C(X,Y)$。在 $a\in X$ 处等度连续，指给定误差 $\varepsilon>0$，存在一个邻域 $U\ni a$，对所有 $f\in\mathcal F$ 和所有 $x\in U$ 都有 $d(f(x),f(a))<\varepsilon$。这个[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的等度连续性#^top-equi|共同邻域]]可以随 $a$ 改变。 ^use-top-lecture47-equi

> [!note] 定理 47.1 · Ascoli 定理
> 赋予 $C(X,Y)$ 紧收敛拓扑。
>
> （a）对任意 $X$，若 $\mathcal F$ 等度连续，且每个点值集 $\mathcal F_a=\{f(a):f\in\mathcal F\}$ 在 $Y$ 中有紧闭包，则 $\mathcal F$ 包含在 $C(X,Y)$ 的一个紧子空间中。
>
> （b）若 $X$ 局部紧 Hausdorff，则逆命题也成立。

### 47.1.1 从点值闭包得到一个紧子空间

**证明：** 在全体映射 $Y^X$ 中取 $\mathcal F$ 的点态闭包 $G$。各 $K_a=\overline{\mathcal F_a}$ 紧，由[[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 定理]]，$\prod_aK_a$ 在积拓扑下紧。这个积在 Hausdorff 空间 $Y^X$ 中闭，包含 $\mathcal F$，故也包含 $G$。于是 $G$ 在点态拓扑下紧。 ^use-top-lecture47-tych

现在只需说明 $G$ 的成员都连续，且在 $G$ 上点态拓扑和紧收敛拓扑一致。这两件事都由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/等度连续族的点态闭包与紧收敛#^top-equilift|等度连续族的点态闭包引理]]给出。第一件只要求同时逼近 $a,x$ 两个点的值，把原族在 $a$ 处的共同振幅界传给闭包。第二件对任给紧集 $K$ 取共同邻域的有限子覆盖，中心为 $a_i$。若 $g,h\in G$ 在这些中心相差小于 $\varepsilon/4$，邻域也按精度 $\varepsilon/4$ 选取，那么对落在第 $i$ 个邻域内的 $x$， ^use-top-lecture47-equilift

$$
d(g(x),h(x))\le d(g(x),g(a_i))+d(g(a_i),h(a_i))+d(h(a_i),h(x))<3\varepsilon/4.
$$

故在 $K$ 上的误差上确界小于 $\varepsilon$。这就把点态紧的 $G$ 变成了所求的紧子空间。这里没有对整个 $X$ 取有限子覆盖。

### 47.1.2 从紧子空间反推两个条件

若 $\mathcal F\subseteq H$ 且 $H$ 紧，固定点 $a$ 处的取值连续，所以 $H_a$ 紧且闭，$\overline{\mathcal F_a}\subseteq H_a$ 也紧。这一步不要求局部紧性。

若 $X$ 局部紧 Hausdorff，在 $a$ 处取紧邻域 $A$。限制到 $A$ 的映射在紧收敛拓扑下连续，因为 $A$ 中的紧集在 $X$ 中仍紧。故 $H$ 的限制族紧，而 $A$ 紧使紧收敛就是一致收敛。限制族全有界，由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/一致全有界的连续函数族等度连续#^top-netequi|引理 45.2]]在 $a$ 处等度连续。再把所得相对邻域与 $A$ 的内部相交，就得到 $X$ 中的共同邻域。两方向的完整证明见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛拓扑下的一般 Ascoli 定理#^top-genascoli|一般 Ascoli 定理]]。 $\square$ ^use-top-lecture47-netequi

## 47.2 紧 Hausdorff 特例

> [!note] 紧 Hausdorff 定义域的情形
> 若 $X$ 紧 Hausdorff，则 $\mathcal F$ 在紧开拓扑下有紧闭包，当且仅当它等度连续，且每个点值集在 $Y$ 中有紧闭包。

^theorem-46-1

此时可取 $A=X$，也可以直接给整个函数族取有限网，见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^top-ascoli|紧 Hausdorff 特例的独立证明]]。若 $Y=\mathbb R^k$，点值闭包紧等价于点态有界，回到 §45。一般度量空间中，点态有界不够：在单点定义域上取值于无限离散空间，异点距离为一，所有函数等度连续且点态有界，却两两相距一。 ^use-top-lecture47-ascoli

> [!example] 为什么要改用紧收敛？
> 在实轴上令 $f_n(t)=t/n$。这些函数有共同的 Lipschitz 常数 $1$，各点值集闭包紧。它们在每个紧集上一致趋零，但在整个实轴上不一致趋零。

在紧区间上的实值情形，[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/区间上的 Arzelà–Ascoli 子列判据#^top-arzela|Arzelà–Ascoli 子列判据]]给出一致收敛子列。若要从一列满足共同 Hölder 估计的函数中得到这种子列，还应检查它们在某个固定点处的值是否有界；由共同估计和区间有界性可将这一界推广到整段区间。 ^use-top-lecture47-arzela

## 47.3 习题解析

> [!info] 旧讲义题号
> 下列题号、题面和解答沿用旧稿，题号不作原书定位。以下沿用旧题签 46.x。前文讨论的相对紧性与函数族本身紧之间相差闭性条件。

> [!question] **习题 46.1**
> 证明有限函数族总是等度连续的。
**证明**：对有限族 $\{f_1,\ldots,f_n\}$ 和 $\varepsilon>0$，取各 $f_i$ 的邻域之交（有限交仍为开邻域）。$\square$

> [!question] **习题 46.2**
> 给出等度连续但不一致有界的函数族例子（在非紧定义域上）。
**解**：$X=\mathbb{R}$，$\mathcal{F}=\{f_n(x)=x+n\}$。每点 $x$ 处 $|f_n(x)-f_n(y)|=|x-y|$ 等度连续，但 $\{f_n(0)\}$ 无界。$\square$

> [!question] **习题 46.3-46.5**
> 关于 Ascoli 定理在 $C(X,\mathbb{R}^n)$ 中的推广、等度连续与一致等度连续的关系等。$\square$

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Function_Spaces|§46 点态收敛和紧致收敛]]
- 下一章：[[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Chapter_08_Overview|Chapter 8]]
- 分篇：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#§47　Ascoli 定理|§47 分篇目录]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|Chapter 7 Overview]]

## 跨主题参照

- [[泛函分析/讲义/03_紧性与函数族/Ascoli定理与紧性判别#2. Ascoli-Arzelà 定理|Ascoli定理与紧性判别]]。对照紧度量空间上一致范数的序列判据及积分算子应用。
