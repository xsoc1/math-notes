---
title: "Dirichlet 能量"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "为什么能量前要除以二"
---

# 02.12　Dirichlet 能量

> [!info] 定义 02.12
> 对有界域上的实函数 $v\in C^1(\overline\Omega)$，令 $E(v)=\frac12\int_\Omega|\nabla v|^2$。有连续源项 $f$ 时取 $J(v)=E(v)-\int_\Omega fv$。

^pde-energy

## 1. 为什么能量前要除以二

固定边界值时试探方向 $\varphi$ 在边界为零。把[[PDE01_06_梯度与方向导数#^pde-grad|梯度]]的各个分量分别平方展开，得 ^use-energy-step1

$$
J(v+t\varphi)-J(v)=t\int_\Omega(\nabla v\cdot\nabla\varphi-f\varphi)+t^2E(\varphi).
$$

一次项里的 $2$ 恰与 $1/2$ 抵消。若 $t=0$ 是极小点，正负两侧都不能下降，所以一次项为零。

## 2. 几何意义

能量测量斜率的平方总和，同一高度差集中在越短区间里代价越大。

## 3. 例题与解答

> [!example] 自拟例题
> 比较 $[0,1]$ 上 $x$ 与 $x^2$ 的能量。

**解：** 前者为 $1/2$，后者为 $\frac12\int_0^1 4x^2dx=2/3$；二者端点相同。

## 4. 反例与条件辨析

所有常数都具有零能量，故在不限制边界的函数空间上 $\sqrt{2E}$ 不是范数。

> [!abstract] 在哪里用到 · 1
> [[PDE02_13_Dirichlet变分原理#^pde-var|Dirichlet 变分原理 · 陈述]]

---

[[00_PDE定义与定理#02　调和方程|分篇目录 · 02]] · [[02_调和方程#^entries-energy|单元连读 · 2.4.1 弹性薄膜平衡的位能泛函]]
