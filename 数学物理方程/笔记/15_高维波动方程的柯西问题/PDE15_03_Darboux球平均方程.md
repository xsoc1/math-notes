---
title: "Darboux 球平均方程"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-15]
note_type: "定理"
source_chapter: "15　高维波动方程的柯西问题"
focus: "对半径求导如何转回空间 Laplace 算子"
---

# 15.03　Darboux 球平均方程

> [!important] 定理 15.03
> 对 $f\in C^2(\mathbb R^n)$，$M=M_f$ 满足 $M_{rr}+(n-1)M_r/r=\Delta_xM$，$r>0$。

^pde-darboux

## 1. 对半径求导如何转回空间 Laplace 算子

**证明：** 将[[PDE15_02_球面平均算子#^pde-mean|球面平均算子]]的半径导数换回真球面，乘 $\sigma_n r^{n-1}$，其中 $\sigma_n=|\partial B_1|$。由[[PDE01_11_散度定理#^pde-gauss|散度定理]]， ^use-darboux-step1

$$
\sigma_n r^{n-1}M_r=\int_{\partial B_r(x)}\partial_\nu f=\int_{B_r(x)}\Delta f.
$$

右端按半径分层，再用微积分基本定理求导，得 $\sigma_n r^{n-1}M_{\Delta f}$。左端按乘积法则求导，再除以同一面积因子。由固定单位球面下可对 $x$ 求两次导数，$M_{\Delta f}=\Delta_xM$。 $\square$

## 2. 几何意义

平均消掉角度，球面面积变化仍以 $(n-1)/r$ 留在方程里。

## 3. 例题与解答

> [!example] 自拟例题
> 用 $f(y)=|y|^2$ 检验。

**解：** $M=|x|^2+r^2$，左边 $2+2(n-1)=2n$，恰等于右边。

## 4. 反例与条件辨析

即使 $M_r(x,0)=0$ 也不能删掉 $M_r/r$，上例该比值极限为 $2$。

> [!abstract] 在哪里用到 · 3
> [[PDE15_04_三维径向降维恒等式#^use-reduce-step1|三维径向降维恒等式 · 证明]] · [[PDE15_05_Kirchhoff球面公式#^use-kir-step4|Kirchhoff 球面公式 · 证明 1.2]] · [[PDE17_29_三维波核与初速度点质量#^use-wavekernel-step1|三维波核与初速度点质量 · 证明]]

**对应题目**　[[数学物理方程/作业/作业十一#题 3：三维球平均的径向方程|作业十一 · 第 3 题]]

---

[[00_PDE定义与定理#15　高维波动方程的柯西问题|分篇目录 · 15]] · [[15_高维波动方程的柯西问题#^entries-mean|单元连读 · 2.2 任意函数的球面平均与 Darboux 方程]]
