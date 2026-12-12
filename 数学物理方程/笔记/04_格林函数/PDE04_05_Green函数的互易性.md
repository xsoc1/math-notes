---
title: "Green 函数的互易性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "性质"
source_chapter: "04　格林函数"
focus: "交换源点与观察点为何不变"
---

# 04.05　Green 函数的互易性

> [!important] 性质 04.05
> 在有界光滑域内，经典[[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数]]对不同内点满足 $G(x,y)=G(y,x)$，假设远离极点时一阶导数连续到边界。

^pde-sym

## 1. 交换源点与观察点为何不变

**证明：** 记 $u=G(\cdot,x),v=G(\cdot,y)$，挖去两个半径 $\varepsilon$ 的不相交内球。在剩余域上用[[PDE03_02_Green第二公式#^pde-greentwo|Green 第二公式]]，体积分为零；外边界由[[PDE04_03_Green函数的零边值#^pde-gzero|Green 函数的零边值]]无贡献。 ^use-sym-step1

在 $x$ 附近 $v,\nabla v$ 有界，$u=N-h_x$。于是 $\int u\partial_\nu v$ 趋零，因面积乘 $|N|$ 趋零；$\int v\partial_\nu u\to v(x)$，因为内面上 $\partial_\nu N$ 积分为一而校正项导数有界。在 $y$ 附近两者互换。因此 $0=-v(x)+u(y)$。 $\square$

## 2. 几何意义

把测量仪和单位源对调，读数不变。

## 3. 例题与解答

> [!example] 自拟例题
> 已知球心作源的三维半径 $R$ 球核，偏心源 $x$ 在球心产生多少势？

**解：** 由对称性等于球心源在 $x$ 处的值，即 $(1/|x|-1/R)/(4\pi)$。

## 4. 反例与条件辨析

若不固定边界，核 $N(y-x)+x_1$ 对场点仍有同一点源，交换两点却差 $x_1-y_1$。

**对应题目**　[[数学物理方程/作业/作业三#题 2：Green 函数的五个性质|作业三 · 第 2 题]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-pole|单元连读 · 4.1 格林函数及其积分表示公式]]
