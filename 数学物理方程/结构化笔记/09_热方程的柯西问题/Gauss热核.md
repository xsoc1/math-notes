---
title: "Gauss 热核"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-09]
note_type: "定义"
source_chapter: "09　热方程的柯西问题"
focus: "扩散的尺度和常数如何确定"
---

# 09.04　Gauss 热核

> [!info] 定义 09.04
> $\kappa,t>0$ 时，$\mathbb R^n$ 的热核为
>
> $$
> K_t(x)=(4\pi\kappa t)^{-n/2}\exp(-|x|^2/(4\kappa t)).
> $$

^pde-hk

## 1. 扩散的尺度和常数如何确定

用 [[Fourier变换#^pde-fourier|Fourier 变换]]，单位点源的频率初值为 $c_n$，热方程化成 $\widehat K_t'=-\kappa|\xi|^2\widehat K_t$，故乘子为 $e^{-\kappa t|\xi|^2}$。为算逆积分，令 $I(b)=\int_\mathbb R e^{-s\xi^2}e^{ib\xi}d\xi$，$s>0$。 ^use-hk-step1

对 $b$ 求导并以 $\xi e^{-s\xi^2}=-(e^{-s\xi^2})'/(2s)$ 分部，得 $I'=-bI/(2s)$。平方积分转平面极坐标得 $I(0)^2=2\pi\int_0^\infty re^{-sr^2}dr=\pi/s$。解出 $I(b)$，取 $s=\kappa t$，各维相乘再乘 $c_n^2$ 得所给核。换元 $x=\sqrt{4\kappa t}\,z$ 得总质量一。

## 2. 几何意义

热核的扩散长度按 $\sqrt t$ 增大，中心的峰值按 $t^{-n/2}$ 降低。前者使有效体积按 $t^{n/2}$ 增长，两者正好相抵，因而总积分保持为一。

## 3. 例题与解答

> [!example] 自拟例题
> 在一维求峰值下降到原来一半所需的时间倍数。

**解：** 比值是 $(t_2/t_1)^{-1/2}$，所以 $t_2=4t_1$。

## 4. 反例与条件辨析

只取指数项时积分为 $(4\pi\kappa t)^{n/2}$，趋零而非一，不能恢复单位初值。

> [!abstract]- 在哪里用到 · 5
> [[全空间热方程的Poisson公式#^use-hkrep-step1|全空间热方程的 Poisson 公式 · 证明 1.1]] · [[Fourier反演与Plancherel等距#^use-planch-step1|Fourier 反演与 Plancherel 等距 · 证明]] · [[热核的范数衰减#^use-lpheat-step2|热核的范数衰减 · 证明]] · [[热解的总质量渐近式#^use-massheat-step1|热解的总质量渐近式 · 证明]] · [[热方程的因果基本解#^pde-causal|热方程的因果基本解 · 陈述]]

**对应题目**　[[数学物理方程/作业/测验二#题 1：验证全空间热核公式|测验二 · 第 1 题]]

---

[[热方程的柯西问题#分篇索引|09 · 单元索引]] · [[热方程的柯西问题#^entries-hk|单元连读 · 2. 从频率常微分方程导出 Gauss 热核与 Poisson 公式（课件第 34—46 页）]]

> [!info]- 使用处 · 高等概率论下册
> - [[正态与常见分布的特征函数#^use-normal-cf-proof0-2|正态与常见分布的特征函数：证明用到Gauss 热核]]
