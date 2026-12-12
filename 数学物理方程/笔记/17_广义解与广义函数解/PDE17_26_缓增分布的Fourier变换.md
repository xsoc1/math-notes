---
title: "缓增分布的 Fourier 变换"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-17]
note_type: "定义"
source_chapter: "17　广义解与广义函数解"
focus: "如何确定点质量的频率常数"
---

# 17.26　缓增分布的 Fourier 变换

> [!info] 定义 17.26
> 取 $c_n=(2\pi)^{-n/2}$。对[[PDE17_11_缓增分布#^pde-temp|缓增分布]] $T$，用双线性配对定义 $\langle\widehat T,\eta\rangle=\langle T,\widehat\eta\rangle$，$\eta\in\mathcal S$。

^pde-dfourier

## 1. 如何确定点质量的频率常数

按[[PDE09_01_Fourier变换#^pde-fourier|Fourier 变换]]，$\xi^\alpha D^\beta\widehat\eta$ 是 $D^\alpha(x^\beta\eta)$ 的变换乘一个模为一的常数。取上确界可用其 $L^1$ 范数控制，再选次数大于 $n$ 的衰减权，得有限个 Schwartz 半范数的界。所以变换连续，配对良定义。对可积函数交换两积分即回到原公式。 ^use-dfourier-step1

于是 $\langle\widehat{\delta_0},\eta\rangle=\widehat\eta(0)=c_n\int\eta$。再把 $\partial_j$ 按[[PDE17_12_分布导数#^pde-dd|分布导数]]移到测试函数并对指数求导，得 $\widehat{\partial_jT}=i\xi_j\widehat T$。 ^use-dfourier-step2

## 2. 几何意义

集中在一点的单位质量在所有频率上振幅相同。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $\widehat1$。

**解：** 由[[PDE09_06_Fourier反演与Plancherel等距#^pde-planch|反演公式]]在零点的取值，$\int\widehat\eta=c_n^{-1}\eta(0)$，故 $\widehat1=c_n^{-1}\delta_0$。 ^use-dfourier-example

## 4. 反例与条件辨析

若把 $\widehat{\delta_0}$ 写成一，取积分为一的高斯窗口便会读出一而非 $c_n$，这混用了归一化。

> [!abstract] 在哪里用到 · 1
> [[PDE17_29_三维波核与初速度点质量#^use-wavekernel-step2|三维波核与初速度点质量 · 证明]]

---

[[17_广义解与广义函数解#分布运算与基本解|17 · 分布运算与基本解]] · [[17_广义解与广义函数解#^entries-dfourier|单元连读 · 4. Fourier 变换：先锁定常数，再移动算子]]
