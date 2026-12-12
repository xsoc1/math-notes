---
title: "负 Laplace 算子的基本解"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-03]
note_type: "定义"
source_chapter: "03　格林公式及其应用"
focus: "常数为什么由小球通量决定"
---

# 03.03　负 Laplace 算子的基本解

> [!info] 定义 03.03
> 基本解 $N$ 满足 $-\Delta N=\delta_0$，即对每个光滑紧支 $\phi$ 有 $\int N(-\Delta\phi)=\phi(0)$。记 $r=|x|,\ \sigma_n=|\partial B_1|$。$n>2$ 取 $N=r^{2-n}/((n-2)\sigma_n)$，二维取 $N=-(\log r)/(2\pi)$。

^pde-fund

## 1. 常数为什么由小球通量决定

由[[PDE02_04_径向Laplace公式#^pde-rad|径向 Laplace 公式]]，原点外调和要求 $r^{n-1}N'$ 为常数。要求外向负通量 $-\sigma_n r^{n-1}N'=1$，再积分便得到所给函数。它在原点附近可积，因为径向积分只需积 $r$ 或 $r|\log r|$。 ^use-fund-step1

取外球包住 $\phi$ 的支集，挖去半径 $\varepsilon$ 的内球。用[[PDE03_02_Green第二公式#^pde-greentwo|Green 第二公式]]得 $\int N(-\Delta\phi)=\int_{\rm inner}(\phi\partial_\nu N-N\partial_\nu\phi)$，左端暂在球壳上。内法线指向原点，第一项是小球面平均，趋于 $\phi(0)$；第二项绝对值至多 $C\varepsilon^{n-1}|N(\varepsilon)|\to0$。让孔缩小即得所需等式。 ^use-fund-step2

## 2. 几何意义

每个包住原点的同心球面截获同一份总量，面积增大时通量密度反比减小。

## 3. 例题与解答

> [!example] 自拟例题
> 三维中 $-\Delta(1/r)$ 等于什么？

**解：** $\sigma_3=4\pi$，所以 $1/r=4\pi N$，结果是 $4\pi\delta_0$。

## 4. 反例与条件辨析

$-\Delta N=0$ 只在穿孔区域成立。取在原点附近恒为一的测试函数，配对为一而非零。

> [!abstract] 在哪里用到 · 3
> [[PDE02_06_Newton位势#^use-newton-step2|Newton 位势 · 推导]] · [[PDE03_04_调和函数的基本积分公式#^use-repr-step3|调和函数的基本积分公式 · 证明]] · [[PDE04_01_DirichletGreen函数#^pde-green|Dirichlet Green 函数 · 陈述]]

**对应题目**　[[数学物理方程/作业/作业一#题 7：二维对数基本解|作业一 · 第 7 题]]

---

[[00_PDE定义与定理#03　格林公式及其应用|分篇目录 · 03]] · [[03_格林公式及其应用#^entries-fund|单元连读 · 3.2 基本解与调和函数的积分表示]]
