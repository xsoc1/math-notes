---
title: "Dirichlet 问题"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "边界上给的是函数值"
---

# 02.07　Dirichlet 问题

> [!info] 定义 02.07
> 第一边值问题在 $\Omega$ 内指定 $-\Delta u=f$，在 $\partial\Omega$ 上指定 $u=g$。经典解要求 $u\in C^2(\Omega)\cap C(\overline\Omega)$ 并逐点满足两式。

^pde-dir

## 1. 边界上给的是函数值

若能找到延拓 $G$ 在边界等于 $g$ 且内部二阶可微，令 $w=u-G$。逐式相减得 $w|_{\partial\Omega}=0$ 和 $-\Delta w=f+\Delta G$。解出新的[[PDE02_02_Poisson方程#^pde-poisson|Poisson 方程]]后把 $G$ 加回。 ^use-dir-step1

## 2. 几何意义

图面的边缘被固定在一条给定曲线上，斜率仍由内部方程决定。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $-u''=2,\ u(0)=1,\ u(1)=3$。

**解：** 线性延拓 $G=1+2x$ 满足 $G''=0$，剩余零边值解是 $x(1-x)$，故 $u=1+3x-x^2$。

## 4. 反例与条件辨析

区间上 $u=x(1-x)$ 和 $0$ 端点相同但内部不同。只有边值、没有内部方程时不能确定函数。

> [!abstract] 在哪里用到 · 2
> [[PDE03_11_Dirichlet最大模稳定性#^pde-stab|Dirichlet 最大模稳定性 · 陈述]] · [[PDE04_03_Green函数的零边值#^use-gzero-step1|Green 函数的零边值 · 证明]]

---

[[00_PDE定义与定理#02　调和方程|分篇目录 · 02]] · [[02_调和方程#^entries-dir|单元连读 · 2.3.1 第一边值问题（Dirichlet 问题）]]
