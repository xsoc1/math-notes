---
title: "Dirac 点质量"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-17]
note_type: "定义"
source_chapter: "17　广义解与广义函数解"
focus: "如何用一个泛函集中全部质量"
---

# 17.10　Dirac 点质量

> [!info] 定义 17.10
> 给定 $p\in\Omega$，$\delta_p$ 由 $\langle\delta_p,\eta\rangle=\eta(p)$ 定义。

^pde-delta

## 1. 如何用一个泛函集中全部质量

取值线性且绝对值不超过 $\|\eta\|_\infty$，故是%%依据%%[[分布#^pde-dist|分布]]。若它可表示为%%依据%%[[正规分布#^pde-regular|正规分布]]，选 $0\le\chi\le1$ 光滑紧支于单位球、$\chi(0)=1$，令 $\eta_\varepsilon(x)=\chi((x-p)/\varepsilon)$。 ^use-delta-step1

配对一方面恒为一，另一方面绝对值至多 $\int_{B_\varepsilon(p)}|f|$，由局部可积和%%依据%%[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/积分的绝对连续性#^acint|积分绝对连续性]]趋零，矛盾。 ^use-dirac-local

## 2. 几何意义

把单位点质量与测试函数配对，只得到测试函数在指定点处的值。无论把该点的邻域缩得多小，其中的质量仍为一。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $g\delta_p$，其中 $g$ 光滑。

**解：** 测试得 $\langle\delta_p,g\eta\rangle=g(p)\eta(p)$，故为 $g(p)\delta_p$。

## 4. 反例与条件辨析

一点的示性函数作为正规分布为零，不能用“只在这一点等于一”代替点质量。

> [!abstract] 在哪里用到 · 4
> [[分布导数#^use-dd-example|分布导数 · 例题]] · [[弱导数#^use-weakd-limit|弱导数 · 反例]] · [[光滑磨光核#^use-moll-step2|光滑磨光核 · 推导]] · [[固定端热核#^use-domainkernel-step2|固定端热核 · 证明]]

**对应题目**　[[数学物理方程/作业/作业十四#题 2：有限个点上的非零值对应零分布|作业十四 · 第 2 题]] · [[数学物理方程/作业/作业十五#题 1：正交变换下的基本解|作业十五 · 第 1 题]]

---

[[广义解与广义函数解#从经典解到分布|17 · 从经典解到分布]] · [[广义解与广义函数解#^entries-regular|单元连读 · 2. 测试函数为什么必须有一个收敛规则]]
