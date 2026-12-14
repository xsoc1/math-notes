---
title: "§49 一个无处可微函数"
date: 2026-12-14
tags: ["topology/munkres/chapter8", "topology/baire"]
aliases: ["A Nowhere Differentiable Function", "49_A_Nowhere_Differentiable_Function"]
---

# §49 A Nowhere Differentiable Function

> [!abstract] 核心问题
> 若只许在一条连续曲线上下很窄的带内改动，能否消除它在每一点的可微性？原书第 231–235 页先在一个尺度上使所有点的割线都很陡，再用 Baire 定理同时满足可数多个尺度的要求。

> [!note] 定理 49.1 · 一致逼近
> 对任意连续函数 $u:[0,1]\to\mathbb R$ 和 $\varepsilon>0$，存在连续函数 $g:[0,1]\to\mathbb R$，使 $\|u-g\|_\infty<\varepsilon$ 且 $g$ 无处可微。在端点考察相应的单侧导数。

## 49.1 一把尺量遍整个区间

**证明：** 记 $I=[0,1]$。在 $C(I,\mathbb R)$ 中用一致范数控制函数值。因连续函数在紧区间上有界，这里采用未截断的[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/有界函数空间的上确界度量#^top-supmetric|上确界度量]] $\rho(f,g)=\max_{x\in I}|f(x)-g(x)|$。要破坏导数的存在，不能只让一条割线变陡，而要在趋于零的步长中看见无界的差商。 ^use-top-lecture49-6

> [!note] 共同步长下的差商
> 固定 $0<h\le1/2$。对 $x\in I$，把能在区间内取到的左右绝对差商中的最大值记作 $\Delta f(x,h)$。令
>
> $$
> \Delta_h f=\inf_{x\in I}\Delta f(x,h),\qquad
> U_n=\{f:\exists\,0<h\le1/n,\ \Delta_h f>n\},\quad n\ge2.
> $$

步长对所有点相同，方向则可以因点而异。$h\le1/2$ 保证至少有一个方向可用，端点也不例外。条件中的下确界为差商留下统一的余量。

> [!example] 原书例 1 · 一个尺度还不够
> 抛物线 $f(x)=4ax(1-x)$ 在 $h=1/4$ 时满足 $\Delta_h f=a$（$a>0$），因为两侧可用时较大绝对差商为 $4a(|1-2x|+h)$，靠近端点时朝内的差商也足够大。故 $a>4$ 时它属于 $U_4$，却处处可微。

原书图 49.1 的折线给出另一种情形：底边为一、高为 $a/2$ 的等腰三角形两腰的斜率绝对值为 $a$；换成两个等宽、各高 $a/4$ 的小三角形，最大高度减半，斜率绝对值不变。取步长分别不超过 $1/4$ 和 $1/8$，从每点出发至少能沿某一斜边走完这个步长。见[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/同一步长下的差商下界#^top-bigquot|共同步长的定义与抛物线计算]]。 ^use-top-lecture49-10

## 49.2 大差商条件为何开而稠密

**开性。** 若 $M=\Delta_h f>n$，将 $f$ 换成 $g$，一条割线两端的高度差至多改变 $2\|g-f\|_\infty$。在同一步长下取最大值和下确界，得

$$
\Delta_h g\ge M-\frac{2\|g-f\|_\infty}{h}.
$$

所以以 $f$ 为心、半径 $h(M-n)/4$ 的开球仍包含在 $U_n$ 内。

**稠密性。** 给定任意 $f$ 和容差 $\eta>0$，先取 $\alpha>n$。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧度量空间上的一致连续性#^top-heine|紧区间上的一致连续性]]，可将区间有限分段，使每段上 $f$ 的振幅小于 $\eta/4$。每段先走水平线，再在靠近右端处接向右端点。若两端函数值不同，缩短最后一小段就能使其斜率绝对值大于 $\alpha$。若相同，整段走水平线。所得折线 $g_1$ 与 $f$ 的一致距离至多为 $\eta/4$。 ^use-top-lecture49-15

将每段长为 $L$ 的水平线换成 $q$ 个等宽的三角齿，每齿先以斜率 $\alpha$ 上升，再以 $-\alpha$ 回落。取 $q$ 使峰高 $\alpha L/(2q)<\eta/2$。新折线 $g$ 仍在 $f$ 的 $\eta$ 邻域内，每条直线段的斜率绝对值都至少为 $\alpha$。

现在才选 $h$，使它不超过 $1/n$ 和最短一段水平投影长度的一半。每点朝所在段较远的一端走 $h$ 都不会越过折点，故 $\Delta_h g\ge\alpha>n$。这就证明了[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/大差商条件的开性与稠密性#^top-quotdense|大差商条件的开性与稠密性]]。 ^use-top-lecture49-17

## 49.3 从共同步长到无处可微

区间 $I$ 紧，故由[[泛函分析/结构化笔记/03_紧性与函数族/连续函数空间的完备性#^fa-03-10|连续函数空间的完备性]]，$C(I,\mathbb R)$ 在一致范数下完备。应用[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备度量空间的 Baire 纲定理#^top-bairecomplete|Baire 纲定理]]和[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的开集判据#^top-baire|开集判据]]，$\bigcap_{n\ge2}U_n$ 在该空间中稠密。于是在 $B(u,\varepsilon)$ 内可取一个同时属于所有 $U_n$ 的 $g$。 ^use-top-lecture49-19

对每个 $n$ 选上述步长 $h_n$。有 $h_n\to0$，而每个 $x$ 都满足 $\Delta g(x,h_n)>n$。若 $g$ 在某点有有限导数，这些绝对差商的最大值应趋于导数的绝对值，矛盾。于是得到[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/无处可微连续函数的一致逼近#^top-nowdiff|定理 49.1]]。$\square$ ^use-top-lecture49-20

**另一种量词顺序。** [[泛函分析/结构化笔记/09_Baire纲与基本定理/处处不可微函数的纲#^fa-09-04|泛函分析的证明]]从“存在一点，在它附近所有差商都有界”出发，说明相应的坏函数集是第一纲的。要排除某一层坏函数，只要对每点各找一次违反界的步长；本节则给所有点找同一个步长。两种方法都用到振幅小而斜率大的锯齿。 ^use-top-lecture49-21

## 相关链接

- [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-bigquot|分篇 · §49]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Chapter_08_Overview|第 8 章总览]]
- [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces|上一节 · §48 Baire 空间]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Dimension_Theory|下一节 · §50 维数论导引]]
