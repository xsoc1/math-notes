---
title: "Green 函数的零边值"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "性质"
source_chapter: "04　格林函数"
focus: "校正项在边界必须取什么值"
---

# 04.03　Green 函数的零边值

> [!important] 性质 04.03
> 固定内点 $x$，[[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数]]满足 $G(y,x)=0$ 对一切 $y\in\partial\Omega$ 成立。

^pde-gzero

## 1. 校正项在边界必须取什么值

**证明：** $x$ 到边界有正距离，故 $N(y-x)$ 在边界附近连续。由校正问题的[[PDE02_07_Dirichlet问题#^pde-dir|边界条件]]，内点趋于任一边界点 $p$ 时 $h_x(y)\to N(p-x)$，两项相减趋零。反过来，若 施加同样的分解 $G=N-h$ 且 $G$ 边界为零，则 $h$ 在边界的值已经唯一确定。 $\square$ ^use-gzero-step1

## 2. 几何意义

两张曲面在边缘重合，差的高度为零，斜率却可以不同。

## 3. 例题与解答

> [!example] 自拟例题
> 三维单位球心核在边界的外向斜率是多少？

**解：** 对 $(1/r-1)/(4\pi)$ 求导并代 $r=1$，得 $-1/(4\pi)$。

## 4. 反例与条件辨析

在核上加任意非零常数不改点源，也不改法向导数，却破坏零边值。

> [!abstract] 在哪里用到 · 4
> [[PDE04_04_三维Green函数的正性#^use-gpos-step1|三维 Green 函数的正性 · 证明]] · [[PDE04_05_Green函数的互易性#^use-sym-step1|Green 函数的互易性 · 证明]] · [[PDE04_07_Poisson方程的Green表示#^use-grepr-step1|Poisson 方程的 Green 表示 · 证明]] · [[PDE04_08_Poisson核#^use-pk-step1|Poisson 核 · 推导]]

**对应题目**　[[数学物理方程/作业/作业三#题 2：Green 函数的五个性质|作业三 · 第 2 题]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-pole|单元连读 · 4.1 格林函数及其积分表示公式]]
