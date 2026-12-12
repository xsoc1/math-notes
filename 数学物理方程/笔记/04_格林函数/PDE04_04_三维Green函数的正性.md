---
title: "三维 Green 函数的正性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "性质"
source_chapter: "04　格林函数"
focus: "为什么要先挖去极点"
---

# 04.04　三维 Green 函数的正性

> [!important] 性质 04.04
> 在三维有界连通光滑域上，[[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数]] $G$ 在 $x\ne y$ 时满足 $0<G(y,x)<1/(4\pi|y-x|)$。

^pde-gpos

## 1. 为什么要先挖去极点

**证明：** 把核写成 $G(y,x)=N(y-x)-h_x(y)$，其中 $N(z)=1/(4\pi|z|)$，$h_x$ 调和。边界上 $h_x=N>0$，紧性给正下界，由[[PDE03_09_有界域的边界极值原理#^pde-edge|有界域的边界极值原理]]传至域内，故 $G<N$。下界要换一个函数：由[[PDE04_02_Green函数的极点奇性#^pde-pole|Green 函数的极点奇性]]，充分小的内球面上 $G>0$，再由[[PDE04_03_Green函数的零边值#^pde-gzero|Green 函数的零边值]]与[[PDE03_10_调和比较原理#^pde-comp|调和比较原理]]得穿孔域内 $G\ge0$。 ^use-gpos-step1

固定 $y\ne x$ 再取孔比 $|x-y|$ 小。若 $G(y,x)=0$，由[[PDE03_08_调和函数的内部强极值原理#^pde-strong|调和函数的内部强极值原理]]在连通的去点域上恒为零，与极点奇性矛盾。 $\square$ ^use-gpos-step2

## 2. 几何意义

有界域的零边界把自由空间的正势压低，但不会把它压到负值。

## 3. 例题与解答

> [!example] 自拟例题
> 球心极点，何处核等于自由空间值的一半？

**解：** $G/N=1-r/R$，所以 $r=R/2$。

## 4. 反例与条件辨析

二维半径 $3$ 的圆盘，$r=2$ 处 $N=-\log2/(2\pi)<0$，而 $G=\log(3/2)/(2\pi)>0$。上界不能照搬。

> [!abstract] 在哪里用到 · 1
> [[PDE04_08_Poisson核#^use-pk-step1|Poisson 核 · 推导]]

**对应题目**　[[数学物理方程/作业/作业三#题 2：Green 函数的五个性质|作业三 · 第 2 题]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-pole|单元连读 · 4.1 格林函数及其积分表示公式]]
