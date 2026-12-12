---
title: "Green 函数的极点奇性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "性质"
source_chapter: "04　格林函数"
focus: "调和校正会不会改变最高阶"
---

# 04.02　Green 函数的极点奇性

> [!important] 性质 04.02
> 固定极点 $x$，设 $G$ 为[[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数]]，$N$ 为相应基本解。$y\ne x$ 时 $\Delta_yG=0$；$y\to x$ 时 $G(y,x)=N(y-x)+O(1)$。

^pde-pole

## 1. 调和校正会不会改变最高阶

**证明：** 由[[PDE02_04_径向Laplace公式#^pde-rad|径向 Laplace 公式]]，$N$ 在极点外调和；$h_x$ 在全域调和，故相减仍调和。取中心为 $x$ 的闭球包含于域内，连续的 $h_x$ 在球内有界。于是 $|G-N|\le\max|h_x|$，且 $N\to+\infty$，所以 $G/N\to1$。 $\square$ ^use-pole-step1

## 2. 几何意义

从极点附近放大看，边界带来的有限修正相对尖峰越来越小。

## 3. 例题与解答

> [!example] 自拟例题
> 三维中求 $\lim_{y\to x}|y-x|G(y,x)$。

**解：** 有界项乘距离趋于零，极限为 $1/(4\pi)$。

## 4. 反例与条件辨析

仅要求穿孔域内调和与零边值，$2G$ 仍合格，但极点系数已经加倍。

> [!abstract] 在哪里用到 · 2
> [[PDE04_04_三维Green函数的正性#^use-gpos-step1|三维 Green 函数的正性 · 证明]] · [[PDE04_07_Poisson方程的Green表示#^use-grepr-step2|Poisson 方程的 Green 表示 · 证明]]

**对应题目**　[[数学物理方程/作业/作业三#题 2：Green 函数的五个性质|作业三 · 第 2 题]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-pole|单元连读 · 4.1 格林函数及其积分表示公式]]
