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

取值线性且绝对值不超过 $\|\eta\|_\infty$，故是[[PDE17_06_分布#^pde-dist|分布]]。若它可表示为[[PDE17_09_正规分布#^pde-regular|正规分布]]，选 $0\le\chi\le1$ 光滑紧支于单位球、$\chi(0)=1$，令 $\eta_\varepsilon(x)=\chi((x-p)/\varepsilon)$。 ^use-delta-step1

配对一方面恒为一，另一方面绝对值至多 $\int_{B_\varepsilon(p)}|f|$，由局部可积和积分绝对连续性趋零，矛盾。

## 2. 几何意义

观察窗口越小，局部可积密度留下的质量越小，点质量却只看窗口中心高度。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $g\delta_p$，其中 $g$ 光滑。

**解：** 测试得 $\langle\delta_p,g\eta\rangle=g(p)\eta(p)$，故为 $g(p)\delta_p$。

## 4. 反例与条件辨析

一点的示性函数作为正规分布为零，不能用“只在这一点等于一”代替点质量。

> [!abstract] 在哪里用到 · 4
> [[PDE17_12_分布导数#^use-dd-example|分布导数 · 例题]] · [[PDE17_13_弱导数#^use-weakd-limit|弱导数 · 反例]] · [[PDE17_15_光滑磨光核#^use-moll-step2|光滑磨光核 · 推导]] · [[PDE17_30_固定端热核#^use-domainkernel-step2|固定端热核 · 证明]]

**对应题目**　[[数学物理方程/作业/作业十四#题 2：有限个点上的非零值对应零分布|作业十四 · 第 2 题]]

---

[[00_PDE定义与定理#17　广义解与广义函数解|分篇目录 · 17]] · [[17_广义解与广义函数解#^entries-regular|单元连读 · 2. 测试函数为什么必须有一个收敛规则]]
