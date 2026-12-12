---
title: "Poisson 方程的 Green 表示"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定理"
source_chapter: "04　格林函数"
focus: "源项与边值怎样分别进入答案"
---

# 04.07　Poisson 方程的 Green 表示

> [!important] 定理 04.07
> 在光滑有界域上设 $u\in C^2(\overline\Omega)$ 满足 $-\Delta u=f$、边值 $g$。若[[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数]] $G$ 在边界附近一阶连续到边界，则
>
> $$
> \begin{aligned}u(x)&=\int_\Omega G(y,x)f(y)\,dy\\&\quad-\int_{\partial\Omega}g(y)\partial_{\nu_y}G(y,x)\,dS_y.\end{aligned}
> $$

^pde-grepr

## 1. 源项与边值怎样分别进入答案

**证明：** 在去掉 $B_\varepsilon(x)$ 的区域，对 $u,G$ 用[[PDE03_02_Green第二公式#^pde-greentwo|Green 第二公式]]。体积项 $u\Delta G-G\Delta u=Gf$；外边界由[[PDE04_03_Green函数的零边值#^pde-gzero|Green 函数的零边值]]只余 $g\partial_\nu G$。 ^use-grepr-step1

内球面上 $\int u\partial_\nu G\to u(x)$，因为基本解给球面平均，校正项导数有界；$\int G\partial_\nu u\to0$，因为按[[PDE04_02_Green函数的极点奇性#^pde-pole|奇性估计]]，核的大小乘面积趋零。$f$ 有界且 $G$ 局部可积，故体积分也有极限。移项即得。 $\square$ ^use-grepr-step2

## 2. 几何意义

体积分叠加内部各点的源，边界积分叠加周围的给定高度。

## 3. 例题与解答

> [!example] 自拟例题
> 三维单位球取 $f=1,g=0$，求球心值。

**解：** 径向积分为 $\int_0^1(r-r^2)\,dr=1/6$，与 $(1-|x|^2)/6$ 一致。

## 4. 反例与条件辨析

若只用体积分，$f=0,g=1$ 会算出零，而常数解是一。

> [!abstract] 在哪里用到 · 1
> [[PDE04_08_Poisson核#^use-pk-step1|Poisson 核 · 推导]]

---

[[04_格林函数#Green 函数与表示公式|04 · Green 函数与表示公式]] · [[04_格林函数#^entries-grepr|单元连读 · 4.1.2 泊松方程第一边值问题的完整表示公式]]
