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
> 设有界域 $\Omega$ 位于条带 $0<x_1<d$ 内，实值函数 $u\in C^2(\Omega)\cap C(\overline\Omega)$ 满足 $\Delta u=f$，边值为 $g$，数据有界。以 $\|\cdot\|_\infty$ 表示各自定义域上的上确界范数，则 $\|u\|_\infty\le\|g\|_\infty+d^2\|f\|_\infty/8$。

^pde-width

## 1. 域的宽度怎样进入误差常数

**证明：** 先找一个非负函数抵消源项。取 $q=x_1(d-x_1)/2$，则 $-\Delta q=1$。令 $v_\pm=\pm u-\|g\|_\infty-\|f\|_\infty q$。边界上 $v_\pm\le0$，内部 $\Delta v_\pm=\pm f+\|f\|_\infty\ge0$。

用[[次调和与上调和函数#^pde-sub|次调和最大值控制]]得 $v_\pm\le0$。合并两式并配方 $q=d^2/8-(x_1-d/2)^2/2$ 得证。 $\square$ ^use-width-step2

## 2. 几何意义

取一个在条带两侧为零、内部非负的二次函数。它的二阶导数是常数，因此适合作为比较函数，把源项上界转化为解的上界。

## 3. 例题与解答

> [!example] 自拟例题
> 宽度为 $2$、零边值、$|f|\le3$ 时上界是多少？

**解：** 代入得 $4\cdot3/8=3/2$。

## 4. 反例与条件辨析

区间上 $u=q$ 的右端源项绝对值为一，中点恰等于 $d^2/8$。若想统一减小系数，一维已经不允许。

---

[[二阶线性偏微分方程的分类与总结#分篇索引|16 · 单元索引]] · [[二阶线性偏微分方程的分类与总结#^entries-sub|单元连读 · 5. 最大模：直接控制点值]]
