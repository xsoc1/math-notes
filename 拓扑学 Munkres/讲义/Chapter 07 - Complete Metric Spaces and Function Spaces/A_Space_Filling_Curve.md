---
title: "§44 充满空间的曲线"
date: 2026-12-14
tags: ["topology/munkres/chapter7", "topology/space-filling-curve"]
aliases: ["A Space-Filling Curve", "A_Space_Filling_Curve", "Peano 曲线"]
---

# §44 A Space-Filling Curve

> [!abstract] 核心问题 · 原书第 210–212 页
> 怎样把一条折线一次次折得更密，同时让整条折线在上确界距离下收敛？每轮把一段路分给四个小方形，端点保留，活动范围缩小一半。

## 44.1 三角形道路的四等分替换

> [!note] 定理 44.1 · Peano 曲线
> 记 $I=[0,1]$。存在连续映射 $f:I\to I^2$，使 $f(I)=I^2$。

**证明：** 从方形一条边的一个端点出发，先直线走到中心，再走到该边的另一端点，两段各占一半时间。原书称它为三角形道路。取第一条道路 $f_0$ 的端点为左下角和右下角。

按照原书图 44.1–44.3，把参数区间四等分，在以下四个小方形里各走一条三角形道路：

| 时间 | 方形 | 起点 | 经过的中心 | 终点 |
| --- | --- | --- | --- | --- |
| $[0,1/4]$ | 左下 | $(0,0)$ | $(1/4,1/4)$ | $(0,1/2)$ |
| $[1/4,1/2]$ | 左上 | $(0,1/2)$ | $(1/4,3/4)$ | $(1/2,1/2)$ |
| $[1/2,3/4]$ | 右上 | $(1/2,1/2)$ | $(3/4,3/4)$ | $(1,1/2)$ |
| $[3/4,1]$ | 右下 | $(1,1/2)$ | $(3/4,1/4)$ | $(1,0)$ |

这样得到 $f_1$。表中每行起点和终点都是所在小方形的相邻顶点，因此只要将整个表格对应的图形缩小、转向并按需要翻转，就可以在每个小方形内重复操作。每轮只改每段的内部，保留首尾，公共端点始终相合，故由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/闭覆盖上的粘合引理#^top-paste|粘合引理]]各轮都连续。 ^use-top-lecture44-paste

第二轮有 $16$ 段，第三轮有 $64$ 段（图 44.4–44.5）。一般地，$f_n$ 把参数等分成 $4^n$ 段，分配给边长 $2^{-n}$ 的全部小方形，每段经过相应方形的中心。

## 44.2 从一致极限到满射

用平方度量 $d(x,y)=\max_i|x_i-y_i|$。对每个时刻 $t$，$f_n(t)$ 与 $f_{n+1}(t)$ 还在同一个第 $n$ 轮方形里。于是对上确界度量 $\rho$ 和 $m>n$，

$$
\rho(f_n,f_{n+1})\le2^{-n},\qquad
\rho(f_n,f_m)\le\sum_{j=n}^{m-1}2^{-j}<2^{1-n}.
$$

$I^2$ 是完备平面的闭子集，$I$ 紧。因此由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/连续函数集与有界函数集的一致闭性#^top-unifclosed|定理 43.6]]和[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/有界函数空间的上确界度量#^top-supmetric|两度量的小球相同]]，$C(I,I^2)$ 在 $\rho$ 下完备，得到连续极限 $f$。 ^use-top-lecture44-unifclosed

给 $x\in I^2$ 和 $\varepsilon>0$，取 $N$ 使 $\rho(f_N,f)<\varepsilon/2$、$2^{-N}<\varepsilon/2$。第 $N$ 轮经过含 $x$ 的小方形的中心，记该时刻为 $t_N$，便有 $d(x,f(t_N))\le2^{-N}+\rho(f_N,f)<\varepsilon$。这说明像稠密。因为 $I$ 紧，$f(I)$ 是 Hausdorff 空间中的紧集，因而闭，遂有 $f(I)=I^2$。完整构造见[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/充满正方形的 Peano 曲线#^top-peano|定理 44.1 的分步证明]]。 $\square$ ^use-top-lecture44-peano

> [!example] 为什么不能在某一轮就停下？
> 每一轮仍只有有限条线段，一条不与其中任何线段重合的水平截线与它们至多相交有限次。极限的满射性靠的是可以任意逼近每个目标点，再用像的闭性取得目标点。

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Complete_Metric_Spaces|§43 完备度量空间]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Compactness_in_Metric_Spaces|§45 度量空间中的紧致性]]
- 分篇：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#§44　充满空间的曲线|§44 分篇目录]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Chapter_07_Overview|Chapter 7 Overview]]
