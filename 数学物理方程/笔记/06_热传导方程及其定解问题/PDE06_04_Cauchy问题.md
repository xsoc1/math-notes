---
title: "Cauchy 问题"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-06]
note_type: "定义"
source_chapter: "06　热传导方程及其定解问题"
focus: "为什么全空间不另列侧边值"
---

# 06.04　Cauchy 问题

> [!info] 定义 06.04
> 给定演化方程在某一初始面上的数据，求其后演化，称 Cauchy 问题。热方程全空间情形为
>
> $$
> u_t-\kappa\Delta u=f,\ x\in\mathbb R^n,t>0,\ u(x,0)=\varphi(x).
> $$

^pde-cauchy

## 1. 为什么全空间不另列侧边值

与[[PDE06_02_时空柱体与抛物边界#^pde-cylinder|有界柱体]]相比，$\partial\mathbb R^n$ 为空，侧边项消失。对光滑解固定空间点积分得 $u(x,t)=\varphi(x)+\int_0^t(\kappa\Delta u+f)(x,s)ds$。右端仍含邻点决定的空间二阶导数，所以不能把各点独立求解。 ^use-cauchy-step1

## 2. 几何意义

在整张水平面上给出初始轮廓，后续各层通过空间耦合彼此关联。

## 3. 例题与解答

> [!example] 自拟例题
> 常初值 $c$，源项仅依赖 $t$，求空间常值解。

**解：** 空间导数全为零，故解为 $c+\int_0^t f(s)ds$。

## 4. 反例与条件辨析

在半线上仅给零初值不够。取光滑非负、非零且支在负半轴的初值，按[[PDE09_05_全空间热方程的Poisson公式#^pde-hkrep|全空间热方程的 Poisson 公式]]在正半轴正时间严格为正，限制后与零解初值相同。 ^use-cauchy-limit

> [!abstract] 在哪里用到 · 1
> [[PDE09_05_全空间热方程的Poisson公式#^pde-hkrep|全空间热方程的 Poisson 公式 · 陈述]]

---

[[00_PDE定义与定理#06　热传导方程及其定解问题|分篇目录 · 06]] · [[06_热传导方程及其定解问题#^entries-cauchy|单元连读 · 6. 全空间 Cauchy 问题、降维简化与物质扩散模型]]
