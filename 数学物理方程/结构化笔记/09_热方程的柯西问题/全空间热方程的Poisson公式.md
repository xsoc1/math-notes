---
title: "全空间热方程的 Poisson 公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-09]
note_type: "定理"
source_chapter: "09　热方程的柯西问题"
focus: "怎样恢复联合初始极限"
---

# 09.05　全空间热方程的 Poisson 公式

> [!important] 定理 09.05
> 若 $\varphi$ 在 $\mathbb R^n$ 有界连续，则 $u(x,t)=\int K_t(x-y)\varphi(y)dy$ 为无源热方程 [[Cauchy问题#^pde-cauchy|Cauchy 问题]]的有界经典解，在每一有限时间条带的有界解类中唯一。

^pde-hkrep

## 1. 怎样恢复联合初始极限

### 1.1　先验算正时间

**证明：** 由 [[Gauss热核#^pde-hk|Gauss 热核]]的质量，$|u|\le\|\varphi\|_\infty$。分别求导得 ^use-hkrep-step1

$$
\frac{\partial_t K_t}{K_t}=-\frac n{2t}+\frac{|x|^2}{4\kappa t^2}=\kappa\frac{\Delta K_t}{K_t}.
$$

在 $x$ 有界、$0<\delta\le t\le T$ 时，积分中的导数由 $C(1+|y|^2)e^{-c|y|^2}$ 控制，可在积分下验算方程。

### 1.2　让位置和时间一起趋近初始点

令 $y=x-\sqrt{4\kappa t}z$。积分变为 $\pi^{-n/2}\int e^{-|z|^2}\varphi(x-\sqrt{4\kappa t}z)dz$。当 $(x,t)\to(p,0^+)$，固定 $z$ 的函数值趋于 $\varphi(p)$。有界性给可积高斯控制，故极限是 $\varphi(p)$。唯一性用[[全空间有界热解的稳定性#^pde-whole|全空间有界热解的稳定性]]。 $\square$ ^use-hkrep-step4

## 2. 几何意义

正时间的温度是初始温度关于热核的加权平均。附近的点权重较大，远处的点也有非零权重。

## 3. 例题与解答

> [!example] 自拟例题
> $\varphi=\cos(bx)$ 时求一维解。

**解：** 直接代入候选 $e^{-\kappa b^2t}\cos(bx)$ 满足方程、初值且有界，故它就是卷积结果。

## 4. 反例与条件辨析

若初值为阶跃 $\mathbf1_{(0,\infty)}$，核的偶性给 $u(0,t)=1/2$，不能恢复原点规定的零值。

> [!abstract] 在哪里用到 · 3
> [[Cauchy问题#^use-cauchy-limit|Cauchy 问题 · 反例]] · [[Fourier反演与Plancherel等距#^use-planch-step1|Fourier 反演与 Plancherel 等距 · 证明]] · [[波的有限传播速度#^use-finite-limit|波的有限传播速度 · 反例]]

**对应题目**　[[数学物理方程/作业/作业七#题 3：非齐次热方程的热核公式|作业七 · 第 3 题]] · [[数学物理方程/作业/测验二#题 1：验证全空间热核公式|测验二 · 第 1 题]] · [[数学物理方程/期末重点习题#09　整条直线上的正弦初温|期末重点习题 · 第 09 题]] · [[数学物理方程/讲义/期末速成讲义#09　整条直线上的正弦初温|速成讲义 · 第 09 题]]

---

[[热方程的柯西问题#分篇索引|09 · 单元索引]] · [[热方程的柯西问题#^entries-hkrep|单元连读 · 3. 绕开 Fourier 变换直接验证热核积分公式（课件第 47—56 页）]]
