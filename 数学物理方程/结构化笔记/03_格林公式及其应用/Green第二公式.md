---
title: "Green 第二公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-03]
note_type: "定理"
source_chapter: "03　格林公式及其应用"
focus: "怎样消去梯度内积"
---

# 03.02　Green 第二公式

> [!important] 定理 03.02
> 若 $u,v$ 都有连续到边界的一阶导数，内部二阶连续、Laplace 算子可积，有界域边界光滑，则
>
> $$
> \int_\Omega(u\Delta v-v\Delta u)=\int_{\partial\Omega}(u\partial_\nu v-v\partial_\nu u).
> $$

^pde-greentwo

## 1. 怎样消去梯度内积

**证明：** 对 $(u,v)$ 和 $(v,u)$ 各用一次 [[Green第一公式#^pde-greenone|Green 第一公式]]。两式中的 $\int\nabla u\cdot\nabla v$ 与 $\int\nabla v\cdot\nabla u$ 相等，故相减后体积分只剩交错的二阶项。 ^use-greentwo-step1

若两函数都调和，体积分为零，于是 $\int u\partial_\nu v=\int v\partial_\nu u$，积分均取遍全部边界。区域带孔时内圈法线指向孔心。 $\square$

## 2. 几何意义

交换两个函数后分别写出第一恒等式。两式相减，内部的梯度内积项抵消，就得到第二恒等式。

## 3. 例题与解答

> [!example] 自拟例题
> 单位球上取 $u=1,v=|x|^2$，核对符号。

**解：** 左端 $2n|B_1|$，右端 $2|\partial B_1|$，两者相等。

## 4. 反例与条件辨析

在球内直接取三维 $v=1/r,u=1$ 并声称体积分为零，会与外面通量 $-4\pi$ 矛盾；$v$ 在原点并不光滑。

> [!abstract]- 在哪里用到 · 5
> [[负Laplace算子的基本解#^use-fund-step2|负 Laplace 算子的基本解 · 推导]] · [[调和函数的基本积分公式#^use-repr-step1|调和函数的基本积分公式 · 证明]] · [[DirichletGreen函数#^use-green-step1|Dirichlet Green 函数 · 推导]] · [[Green函数的互易性#^use-sym-step1|Green 函数的互易性 · 证明]] · [[Poisson方程的Green表示#^use-grepr-step1|Poisson 方程的 Green 表示 · 证明]]

**对应题目**　[[数学物理方程/作业/作业十五#题 2：由单位点源和归一化条件求径向基本解|作业十五 · 第 2 题]]

---

[[格林公式及其应用#分篇索引|03 · 单元索引]] · [[格林公式及其应用#^entries-greenone|单元连读 · 3.1 格林第一公式与第二公式]]
