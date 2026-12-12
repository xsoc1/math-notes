---
title: "Poisson 核"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定义"
source_chapter: "04　格林函数"
focus: "对哪一个变量求法向导数"
---

# 04.08　Poisson 核

> [!info] 定义 04.08
> 对内点 $x$、边界点 $y$，定义 $P(x,y)=-\partial_{\nu_y}G(y,x)$，要求该外法向导数存在。

^pde-pk

## 1. 对哪一个变量求法向导数

由[[PDE04_03_Green函数的零边值#^pde-gzero|Green 函数的零边值]]可知，场点 $y$ 走到边界时 $G=0$；固定 $x$ 从内部沿法线接近，$P(x,y)=\lim_{h\downarrow0}G(y-h\nu_y,x)/h$。在三维由[[PDE04_04_三维Green函数的正性#^pde-gpos|正性]]得非负，由[[PDE04_06_Green函数的通量归一化#^pde-mass|Green 函数的通量归一化]]得积分为一。将 $f=0$ 代入[[PDE04_07_Poisson方程的Green表示#^pde-grepr|Poisson 方程的 Green 表示]]即见它如何作用于边值。 ^use-pk-step1

## 2. 几何意义

在边界取相同面积的小片，核越大的地方，该片对观察点的影响越大。

## 3. 例题与解答

> [!example] 自拟例题
> 三维球心处上半球占多少权重？

**解：** 球心核为常数，两半球面积相等，故各占一半。

## 4. 反例与条件辨析

沿边界切向求导只会得到零，因为核 $G$ 在边界恒零，不能据此重建常数一。

> [!abstract] 在哪里用到 · 1
> [[PDE04_09_上半空间的镜像核#^use-image-step1|上半空间的镜像核 · 证明]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-grepr|单元连读 · 4.1.2 泊松方程第一边值问题的完整表示公式]]
