---
title: "Green 函数的通量归一化"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "性质"
source_chapter: "04　格林函数"
focus: "核的边界权重为何加起来为一"
---

# 04.06　Green 函数的通量归一化

> [!important] 性质 04.06
> 有界光滑域上固定内点 $x$，假定[[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数]]在边界附近一阶连续到边界，则
>
> $$
> \int_{\partial\Omega}-\partial_{\nu_y}G(y,x)\,dS_y=1.
> $$

^pde-mass

## 1. 核的边界权重为何加起来为一

**证明：** 在穿孔域用[[PDE03_05_调和函数的零通量#^pde-flux|调和函数的零通量]]。内面法向与小球外向相反，故 $\int_{\rm inner}\partial_\nu N=1$。校正项在整个小球调和，它在小球面的通量为零。因此内面共贡献 $1$，外面只能是 $-1$。 $\square$ ^use-mass-step1

## 2. 几何意义

从内点分给整条边界的权重总和固定，靠近某段时只改变分配。

## 3. 例题与解答

> [!example] 自拟例题
> 三维球心处，边界权重密度是多少？

**解：** 由对称性密度恒定，除以面积得 $1/(4\pi R^2)$。

## 4. 反例与条件辨析

把外法向换成内法向而保留负号，总权重变为 $-1$，常边值 $1$ 会被还原成 $-1$。

> [!abstract] 在哪里用到 · 2
> [[PDE04_08_Poisson核#^use-pk-step1|Poisson 核 · 推导]] · [[PDE04_11_三维球的Poisson公式#^use-bp-step3|三维球的 Poisson 公式 · 证明 1.1]]

**对应题目**　[[数学物理方程/作业/作业三#题 2：Green 函数的五个性质|作业三 · 第 2 题]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-pole|单元连读 · 4.1 格林函数及其积分表示公式]]
