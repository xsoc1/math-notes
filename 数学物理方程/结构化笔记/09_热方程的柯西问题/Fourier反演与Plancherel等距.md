---
title: "Fourier 反演与 Plancherel 等距"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-09]
note_type: "定理"
source_chapter: "09　热方程的柯西问题"
focus: "怎样把积分公式延伸到平方可积函数"
---

# 09.06　Fourier 反演与 Plancherel 等距

> [!important] 定理 09.06
> 对称归一化下，Schwartz 函数满足 $\mathcal F^{-1}\widehat f=f$，$\langle\widehat f,\widehat g\rangle=\langle f,g\rangle$。两种变换唯一延拓成 $L^2$ 上互逆的等距映射。

^pde-planch

## 1. 怎样把积分公式延伸到平方可积函数

**证明：** 在逆积分中先乘 $e^{-\varepsilon|\xi|^2}$。由 $f$ 可积且高斯可积，可交换积分；由 [[Gauss热核#^pde-hk|Gauss 热核]]的高斯计算，所得恰为 $\kappa=1$ 的 $K_\varepsilon*f$。按[[全空间热方程的Poisson公式#^pde-hkrep|全空间热方程的 Poisson 公式]]它趋于 $f$；另一方面 $\widehat f$ 由 [[Fourier变换#^pde-fourier|Fourier 变换]]的估计可积，[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/控制收敛定理#^dct|支配收敛]]去掉高斯，得到反演。反向同理。 ^use-planch-step1

把 $\widehat f$ 的定义代入左内积，因 $f,\widehat g$ 可积可换序，内层是 $\overline{\mathcal F^{-1}\widehat g(x)}=\overline{g(x)}$。取 $g=f$ 得保范。

对一般 $L^2$ 函数，用[[磨光核的逼近定理#^pde-approx|截断与卷积]]选光滑紧支列 $f_j\to f$。保范使 $\widehat f_j$ 为基本列；两种选法的差也按同一范数趋零，故极限良定义，这正是[[泛函分析/结构化笔记/09_Baire纲与基本定理/有界线性延拓定理#^fa-09-11|有界线性延拓]]的构造。逆变换同理，在稠密子空间上互逆，取极限即得全空间互逆。 $\square$ ^use-planch-step3

## 2. 几何意义

在归一化约定下，函数及其 Fourier 变换有相同的平方积分。两者分别从位置和频率描述同一份能量。

## 3. 例题与解答

> [!example] 自拟例题
> 反射 $f(-x)$ 的变换有什么变化？

**解：** 先对快速衰减函数换元得 $\widehat f(-\xi)$，再由反射和变换均保范取极限。

## 4. 反例与条件辨析

$(1+|x|)^{-3/4}$ 在实线上平方可积却不可积，零频率的普通积分发散。延拓给的是等价类。

> [!abstract] 在哪里用到 · 3
> [[Fourier卷积定理#^use-product-example|Fourier 卷积定理 · 例题]] · [[Cauchy主值#^use-pv-step1|Cauchy 主值 · 推导]] · [[缓增分布的Fourier变换#^use-dfourier-example|缓增分布的 Fourier 变换 · 例题]]

**对应题目**　[[数学物理方程/作业/作业七#题 2：Fourier 变换及逆变换的保范性|作业七 · 第 2 题]]

---

[[热方程的柯西问题#分篇索引|09 · 单元索引]] · [[热方程的柯西问题#^entries-pv|单元连读 · 1. 从周期 Fourier 级数到全空间 Fourier 变换（课件第 2—33 页）]]
