---
title: "F星空间"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-04
note_type: definition
source_section: "§1.4"
reference: "原书定义 1.4.3"
book_page: 24
exercise_range: ""
focus: "怎样把两列的收敛归结为在零点的估计"
---

# 04.04　F星空间

> [!note] 原书定义 1.4.3 · 第 24 页
> 设 $X$ 是线性空间，$p:X\to[0,\infty)$ 是原书意义下的[[准范数#^fa-04-03|准范数]]。若用 $d(x,y)=p(x-y)$ 赋予 $X$ 距离结构，就称 $(X,p)$ 为 $F^*$ 空间。依此距离，$x_n\to x$ 的具体含义是 $p(x_n-x)\to0$。

^fa-04-04

## 1. 怎样把两列的收敛归结为在零点的估计

平移不变性由差不变得到。若 $x_n\to x,y_n\to y$，则 $p(x_n+y_n-x-y)\le p(x_n-x)+p(y_n-y)$，故加法连续。

给定 $\varepsilon>0$，分别按误差 $\varepsilon/2$ 取两列的起始下标，再取两者中的较大者，即可同时控制这两项。类似地，利用 $p(-z)=p(z)$ 可得减法连续，进而由 $|p(x)-p(y)|\le p(x-y)$ 得到 $p$ 本身连续。

## 2. 几何意义

平移不改变两点间的距离。因此，任意一点附近的收敛问题都可以移到原点附近来讨论。

## 3. 例题与解答

取 $c_{00}$，令 $p(x)=\sum 2^{-k}\phi(|x_k|)$，其中 $\phi(t)=t/(1+t)$。由[[全体数列的乘积度量#^fa-01-15|全体数列的乘积度量]]，距离收敛即逐坐标收敛，故固定向量或固定标量的数乘连续。 ^example

> [!warning] 反例与条件辨析
> 同一空间若只给离散距离，平移仍保距，但 $x\ne0$ 时 $x/n$ 不趋零，数乘条件失败。

> [!abstract] 哪些笔记用到了本条
> [[准范数#^argument|准范数]] · [[F空间#^fa-04-05|F空间]]

---

[[赋范空间与Banach空间导读#^fa-idx-04-04|04 · 赋范空间与Banach空间 · 返回本条]]
