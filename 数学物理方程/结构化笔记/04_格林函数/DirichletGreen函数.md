---
title: "Dirichlet Green 函数"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定义"
source_chapter: "04　格林函数"
focus: "怎样消去未知的边界导数"
---

# 04.01　Dirichlet Green 函数

> [!info] 定义 04.01
> 设 $\Omega$ 为有界光滑域，固定 $x\in\Omega$。令 $h_x$ 在全域调和、连续至边界且边界值为 $N(y-x)$，其中 $N$ 是[[负Laplace算子的基本解#^pde-fund|负 Laplace 算子的基本解]]。称 $G(y,x)=N(y-x)-h_x(y)$ 为负 Laplace 算子的 Dirichlet Green 函数。

^pde-green

## 1. 怎样消去未知的边界导数

在三维情形，设 $u$ 也调和，为推导表示公式再假定 $u,h_x\in C^1(\overline\Omega)$。在%%依据%%[[调和函数的基本积分公式#^pde-repr|调和函数的基本积分公式]]中，未知的是 $\partial_\nu u$，其系数为 $N$。要把系数改成零，又不改变极点贡献，可以减去一个处处调和的函数。由 %%依据%%[[Green第二公式#^pde-greentwo|Green 第二公式]]，$\int_{\partial\Omega}(h_x\partial_\nu u-u\partial_\nu h_x)\,dS=0$。从原积分中减去此式，$N$ 就换成了 $G$，而 $G$ 在边界上为零，故 $u(x)=-\int_{\partial\Omega}u(y)\partial_{\nu_y}G(y,x)\,dS_y$。 ^use-green-step1

校正的唯一性不需要上述一阶边界正则性。若有两种这样的校正，差调和且零边值，由%%依据%%[[Dirichlet问题的唯一性#^pde-uniq|唯一性定理]]知差恒为零。定义只指定校正应满足的条件；显式构造可从[[上半空间的镜像核#^pde-image|上半空间的镜像核]]开始。 ^use-green-step2

## 2. 几何意义

选取在边界上为零的 Green 函数，边界积分中含未知法向导数的那一项便恒为零。

## 3. 例题与解答

> [!example] 自拟例题
> 半径 $R$ 的三维球心为极点时求核。

**解：** 基本解在球面上恒为 $1/(4\pi R)$，直接减此常数得 $(1/r-1/R)/(4\pi)$。

## 4. 反例与条件辨析

直接用 $N$ 虽有正确奇性，通常不满足零边值，不能消去未知的边界导数。

> [!abstract]- 在哪里用到 · 7
> [[Green函数的极点奇性#^pde-pole|Green 函数的极点奇性 · 陈述]] · [[Green函数的零边值#^pde-gzero|Green 函数的零边值 · 陈述]] · [[三维Green函数的正性#^pde-gpos|三维 Green 函数的正性 · 陈述]] · [[Green函数的互易性#^pde-sym|Green 函数的互易性 · 陈述]] · [[Green函数的通量归一化#^pde-mass|Green 函数的通量归一化 · 陈述]] · [[Poisson方程的Green表示#^pde-grepr|Poisson 方程的 Green 表示 · 陈述]] · [[球面反演与像源#^use-invert-step3|球面反演与像源 · 证明]]

**对应题目**　[[数学物理方程/作业/作业三#题 1：三维立方体的 Green 函数|作业三 · 第 1 题]] · [[数学物理方程/讲义/期末速成讲义#04　半圆盘的 Green 函数：为什么要放三个像点|速成讲义 · 第 04 题]]

---

[[格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[格林函数#^entries-green|单元连读 · 4.1 格林函数及其积分表示公式]]
