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
> 对有界域上的实函数 $v\in C^1(\overline\Omega)$，令 $E(v)=\frac12\int_\Omega|\nabla v|^2$。有源项 $f\in C(\overline\Omega)$ 时取 $J(v)=E(v)-\int_\Omega fv$。

^pde-energy

## 1. 为什么能量前要除以二

固定边界值时取 $\varphi\in C^1(\overline\Omega)$ 且 $\varphi|_{\partial\Omega}=0$。由于 $v$ 与 $\varphi$ 都有界，以下展开只需 $f\in L^1(\Omega)$。把%%依据%%[[梯度与方向导数#^pde-grad|梯度]]的各个分量分别平方展开，得 ^use-energy-step1

$$
J(v+t\varphi)-J(v)=t\int_\Omega(\nabla v\cdot\nabla\varphi-f\varphi)+t^2E(\varphi).
$$

一次项里的 $2$ 恰与 $1/2$ 抵消。若 $t=0$ 是极小点，正负两侧都不能下降，所以一次项为零。

## 2. 几何意义

Dirichlet 能量把梯度长度的平方在区域上积分。相同的函数值变化若发生在更短的距离内，所需的梯度就更大。

## 3. 例题与解答

> [!example] 自拟例题
> 比较 $[0,1]$ 上 $x$ 与 $x^2$ 的能量。

**解：** 前者为 $1/2$，后者为 $\frac12\int_0^1 4x^2dx=2/3$；二者端点相同。

## 4. 反例与条件辨析

所有常数都具有零能量，故在不限制边界的函数空间上 $\sqrt{2E}$ 不是范数。

> [!abstract] 在哪里用到 · 1
> [[Dirichlet变分原理#^pde-var|Dirichlet 变分原理 · 陈述]]

---

[[调和方程#分篇索引|02 · 单元索引]] · [[调和方程#^entries-energy|单元连读 · 2.4.1 弹性薄膜平衡的位能泛函]]
