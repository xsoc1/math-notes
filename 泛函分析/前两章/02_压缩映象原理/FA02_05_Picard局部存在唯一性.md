---
title: "Picard局部存在唯一性"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-02
note_type: theorem
source_section: "§1.1"
reference: "原书定理 1.1.13"
book_page: 6
exercise_range: ""
---

# Picard局部存在唯一性

> [!important] 原书定理 1.1.13 · 第 6 页
> 设 $F$ 在 $|t|\le h_0,|u-\xi|\le b$ 上连续，$|F|\le M$，对 $u$ 一致 Lipschitz，常数 $L$。取 $0<h\le h_0$，$hM\le b,\ hL<1$。则 $u'=F(t,u),u(0)=\xi$ 在该区间有唯一留在矩形内的解。

^fa-02-05

## 证明

在[[FA03_10_连续函数空间的完备性|连续函数空间]]的闭球 $\|u-\xi\|_\infty\le b$ 上令

$$
Tu(t)=\xi+\int_0^t F(s,u(s))\,ds.
$$

由 $hM\le b$ 知像仍在球中；两式相减得 $\|Tu-Tv\|_\infty\le hL\|u-v\|_\infty$。闭球由[[FA01_07_闭子空间的完备性|闭子空间的完备性]]知完备，由[[FA02_02_Banach不动点定理|Banach不动点定理]]得到唯一不动点。微积分基本定理给出微分方程，反向积分即得原不动点式。 $\square$

## 几何意义

$hM$ 控制轨道会不会跑出矩形；$hL$ 控制两条轨道会不会靠近。

## 例题与解答

$u'=u^2,u(0)=1$ 取 $b=1$，则 $M=L=4$，取 $h=1/8$ 即可。

> [!warning] 反例与条件辨析
> 只假定连续可能不唯一。$u'=2\sqrt{|u|},u(0)=0$ 除零解外还有 $u=(\max(t,0))^2$。

> [!abstract] 哪些笔记用到了本条
> [[FA05_10_Schauder不动点定理|Schauder不动点定理]] · [[FA05_12_连续右端的初值问题|连续右端的初值问题]]

---

[[FA02_00_压缩映象原理导读|02 · 压缩映象原理]] · [[00_泛函分析学习总览|前两章总览]]
