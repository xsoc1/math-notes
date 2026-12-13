---
title: "Arzelà–Ascoli定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-03
note_type: theorem
source_section: "§1.3"
reference: "原书定理 1.3.15"
book_page: 18
exercise_range: "1.3.5、1.3.6、1.3.9、1.5.6"
focus: "把函数在无穷多个点的误差化成有限次比较"
---

# 03.12　Arzelà–Ascoli定理

> [!important] 原书定理 1.3.15 · 第 18 页
> 设 $K$ 为非空紧度量空间，$C(K)$ 取最大范数，$\mathcal F\subset C(K)$ 为实值或复值连续函数族。则 $\mathcal F$ [[列紧与自列紧#^fa-03-01|列紧]]，即其中每一列都有一致收敛于某个 $f\in C(K)$ 的子列，当且仅当以下两个条件同时成立：
>
> （i）存在 $M<\infty$ 使每个 $f\in\mathcal F$ 都有 $\|f\|_\infty\le M$；
>
> （ii）$\mathcal F$ [[等度连续#^fa-03-11|等度连续]]。
>
> 不要求极限函数属于原来的函数族。

^fa-03-12

## 1. 把函数在无穷多个点的误差化成有限次比较

**证明：** 若函数族为空，则没有需要抽取的序列，两个条件也都满足。以下设函数族非空。

### 1.1　从函数的有限网得到共同的连续尺度

由 [[Hausdorff列紧判据#^fa-03-04|Hausdorff列紧判据]]，列紧的 $\mathcal F$ 完全有界，从而[[完全有界#^fa-03-03|有界]]。任给 $\varepsilon>0$，取函数族的有限 $\varepsilon/3$-网 $g_1,\ldots,g_m$。每个 $g_i$ 由[[紧集上连续映射的性质#^fa-03-09|紧集上连续映射的性质]]一致连续，故可取它们对误差 $\varepsilon/3$ 所用半径的最小值 $\delta>0$。对每个 $f$ 选 $\|f-g_i\|_\infty<\varepsilon/3$ 的 $g_i$。若 $d(s,t)<\delta$，则 ^proof-continuity

$$
\begin{aligned}|f(s)-f(t)|&\le 2\|f-g_i\|_\infty\\&\quad+|g_i(s)-g_i(t)|<\varepsilon.\end{aligned}
$$

### 1.2　从定义域的有限网构造函数的有限网

反过来，按等度连续性对 $\varepsilon/3$ 选取共同的 $\delta$。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧度量空间的完备性与全有界性判据#^top-totcompact|紧性]]取 $K$ 的有限 $\delta$-网 $t_1,\ldots,t_N$。考虑取值映射 ^use-top-totcompact

$$
P(f)=(f(t_1),\ldots,f(t_N)).
$$

由一致有界性，$P(\mathcal F)$ 是有限维有界集，所以可以在最大范数下取有限 $\varepsilon/3$-网。由[[有限网#^fa-03-02|有限网]]可使网点都属于像集，逐个选其原像 $g_i\in\mathcal F$。 ^proof-norm

给定 $f$，先选 $i$ 使 $\|P(f)-P(g_i)\|_\infty<\varepsilon/3$。再对任意 $t$ 选 $t_j$ 使 $d(t,t_j)<\delta$。于是

$$
\begin{aligned}|f(t)-g_i(t)|&\le |f(t)-f(t_j)|\\&\quad+|f(t_j)-g_i(t_j)|\\&\quad+|g_i(t_j)-g_i(t)|<\varepsilon.\end{aligned}
$$

连续函数之差在 $K$ 上能达到最大值，故 $\|f-g_i\|_\infty<\varepsilon$。由此得完全有界性，再由[[连续函数空间的完备性#^fa-03-10|连续函数空间的完备性]]与 [[Hausdorff列紧判据#^fa-03-04|Hausdorff列紧判据]]得列紧性。 $\square$ ^proof

## 2. 几何意义

等度连续性使采样点附近的振幅对整个函数族一致可控。因此，只需比较有限个采样点上的函数值，就能控制一致误差。

## 3. 例题与解答

$Vf(t)=\int_0^t f$ 在 $C[0,1]$ 上把单位球送到哪儿？

**解：** 像函数最大值至多 $1$，且都为 $1$-Lipschitz，故像相对紧。

> [!warning] 反例与条件辨析
> $t^n$ 在 $[0,1]$ 上虽逐点收敛，任一子列的点态极限都不连续，故无一致收敛子列。

**对应习题**　[[泛函分析讲义上册习题册#1.3.5|1.3.5]] · [[泛函分析讲义上册习题册#1.3.6|1.3.6]] · [[泛函分析讲义上册习题册#1.3.9|1.3.9]] · [[泛函分析讲义上册习题册#1.5.6|1.5.6]]

> [!abstract] 哪些笔记用到了本条
> [[紧映射#^example|紧映射]] · [[Schauder不动点定理#^example|Schauder不动点定理]] · [[连续右端的初值问题#^proof|连续右端的初值问题]]

---

[[紧性与函数族导读#^fa-idx-03-12|03 · 紧性与函数族 · 返回本条]]
