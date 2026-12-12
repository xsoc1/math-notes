---
title: "Neumann 相容条件"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定理"
source_chapter: "02　调和方程"
focus: "源项和通量为何不能独立指定"
---

# 02.11　Neumann 相容条件

> [!important] 定理 02.11
> 在有界光滑域上若[[PDE02_08_Neumann问题#^pde-neu|Neumann 问题]]有 $C^2(\overline\Omega)$ 解，则 $\int_\Omega f+\int_{\partial\Omega}g=0$。

^pde-compat

## 1. 源项和通量为何不能独立指定

**证明：** 把 $-\Delta u=f$ 在域内积分。因 $\Delta u=\operatorname{div}\nabla u$，对 $\nabla u$ 用[[PDE01_11_散度定理#^pde-gauss|散度定理]]得 ^use-compat-step1

$$
\int_\Omega f\,dx=-\int_{\partial\Omega}\nabla u\cdot\nu\,dS=-\int_{\partial\Omega}g\,dS.
$$

加常数不改任一式。若已有解，减去 $|\Omega|^{-1}\int_\Omega u$ 便选出平均为零的代表。积分条件本身只给出了必要性。 $\square$

## 2. 几何意义

内部净产生量必须由边界带走；源项的符号取决于方程写成负 Laplace 还是正 Laplace。

## 3. 例题与解答

> [!example] 自拟例题
> 半径 $R$ 的球内 $f=1$，常数 $g$ 应是多少？

**解：** 由球体积除以面积为 $R/n$ 得 $g=-R/n$，取 $u=-|x|^2/(2n)$ 可直接实现。

## 4. 反例与条件辨析

在两个互不相交的等大球上，分别取 $f=1,-1$ 且 $g=0$。总积分为零，每个球却都不满足相容条件。

---

[[00_PDE定义与定理#02　调和方程|分篇目录 · 02]] · [[02_调和方程#^entries-compat|单元连读 · 2.3.5 诺伊曼问题的可解相容性条件与规范化]]
