---
title: "Poisson 方程的条带估计"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-16]
note_type: "定理"
source_chapter: "16　二阶线性偏微分方程的分类与总结"
focus: "域的宽度怎样进入误差常数"
---

# 16.09　Poisson 方程的条带估计

> [!important] 定理 16.09
> 有界域位于 $0<x_1<d$，$u$ 连续到边界且 $\Delta u=f$，边值为 $g$，数据有界。则 $\|u\|_\infty\le\|g\|_\infty+d^2\|f\|_\infty/8$。

^pde-width

## 1. 域的宽度怎样进入误差常数

**证明：** 先找一个非负函数抵消源项。取 $q=x_1(d-x_1)/2$，则 $-\Delta q=1$。令 $v_\pm=\pm u-\|g\|_\infty-\|f\|_\infty q$。边界上 $v_\pm\le0$，内部 $\Delta v_\pm=\pm f+\|f\|_\infty\ge0$。

用[[PDE16_08_次调和与上调和函数#^pde-sub|次调和最大值控制]]得 $v_\pm\le0$。合并两式并配方 $q=d^2/8-(x_1-d/2)^2/2$ 得证。 $\square$ ^use-width-step2

## 2. 几何意义

一条开口向下的抛物线在条带两壁为零，中点的高度给出允许的最大偏差。

## 3. 例题与解答

> [!example] 自拟例题
> 宽度为 $2$、零边值、$|f|\le3$ 时上界是多少？

**解：** 代入得 $4\cdot3/8=3/2$。

## 4. 反例与条件辨析

区间上 $u=q$ 的右端源项绝对值为一，中点恰等于 $d^2/8$。若想统一减小系数，一维已经不允许。

---

[[00_PDE定义与定理#16　二阶线性偏微分方程的分类与总结|分篇目录 · 16]] · [[16_二阶线性偏微分方程的分类与总结#^entries-sub|单元连读 · 5. 最大模：直接控制点值]]
