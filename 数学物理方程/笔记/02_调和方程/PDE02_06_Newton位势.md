---
title: "Newton 位势"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "叠加点源时如何处理积分奇性"
---

# 02.06　Newton 位势

> [!info] 定义 02.06
> 对三维有界紧支密度 $f$，定义 $V(x)=\int_{\mathbb R^3}f(y)/(4\pi|x-y|)\,dy$，即自由空间中单位点源响应的叠加。

^pde-newton

## 1. 叠加点源时如何处理积分奇性

在半径 $\varepsilon$ 内，奇性积分至多为 $\|f\|_\infty\int_0^\varepsilon r\,dr$，远处核有界且只需积分紧支集。对任意[[PDE17_03_紧支测试函数空间#^pde-test|光滑紧支测试函数]] $\eta$，把 $V$ 与 $-\Delta\eta$ 配对；两变量各在固定紧集内，上述界保证绝对可积，可交换积分。 ^use-newton-step1

先对 $x$ 用[[PDE03_03_负Laplace算子的基本解#^pde-fund|负 Laplace 算子的基本解]]，内层就是 $\eta(y)$，故 $\int V(-\Delta\eta)=\int f\eta$，即分布意义下解[[PDE02_02_Poisson方程#^pde-poisson|Poisson 方程]]。若 $f$ 光滑紧支，换元把导数移给 $f$ 即得经典解。 ^use-newton-step2

## 2. 几何意义

每个小体积按自身密度和到观察点的距离贡献势，近处权重大，但总贡献有限。

## 3. 例题与解答

> [!example] 自拟例题
> 单位球密度为一，其余为零，球心势为多少？

**解：** 按球壳分层得 $\int_0^1r\,dr=1/2$。

## 4. 反例与条件辨析

把两次导数直接移入奇核会出现 $r^{-3}$ 量级，在某个锥内绝对值的体积分含 $\int_0^1dr/r$，不能用普通绝对可积性换序。

**对应题目**　[[数学物理方程/作业/作业一#题 9：Newton 位势与 Hölder 条件|作业一 · 第 9 题]]

---

[[00_PDE定义与定理#02　调和方程|分篇目录 · 02]] · [[02_调和方程#^entries-newton|单元连读 · 2.2.2 牛顿引力位势]]
