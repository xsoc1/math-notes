---
title: "Fourier 卷积定理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-09]
note_type: "定理"
source_chapter: "09　热方程的柯西问题"
focus: "对称归一化多出哪个常数"
---

# 09.02　Fourier 卷积定理

> [!important] 定理 09.02
> 若 $f,g\in L^1(\mathbb R^n)$，则 $f*g$ 几乎处处存在、可积，且 $\widehat{f*g}=c_n^{-1}\widehat f\,\widehat g$，$c_n=(2\pi)^{-n/2}$。

^pde-product

## 1. 对称归一化多出哪个常数

**证明：** 先将[[卷积#^pde-conv|卷积]]中的两因子取绝对值，按 $x,y$ 积分。固定 $y$ 作 $z=x-y$，二重积分等于 $\|f\|_1\|g\|_1$，所以可积且由 [[高等概率论/结构化笔记/01_上册_测度论基础/10 乘积空间上的测度与积分/Fubini 定理#^fub|Fubini 定理]]可交换次序。按 [[Fourier变换#^pde-fourier|Fourier 变换]]， ^use-product-step1

$$
\widehat{f*g}(\xi)=c_n\int f(z)e^{-iz\cdot\xi}dz\int g(y)e^{-iy\cdot\xi}dy.
$$

两个普通积分各等于相应变换除以 $c_n$，故总系数为 $c_n^{-1}$。 $\square$

## 2. 几何意义

卷积把一个函数的各个平移加权叠加。经过 Fourier 变换，每个频率处都只需把两个变换值相乘，再乘以归一化约定所决定的常数。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $K_t*K_s$ 的变换。

**解：** 两个热核变换都带 $c_n$，消去一个后得 $c_ne^{-\kappa(t+s)|\xi|^2}$，由[[Fourier反演与Plancherel等距#^pde-planch|反演]]得 $K_{t+s}$。 ^use-product-example

## 4. 反例与条件辨析

若漏掉 $c_n^{-1}$，两个质量一的函数卷积在零频给 $c_n^2$，但直接积分应是 $c_n$。

---

[[热方程的柯西问题#分篇索引|09 · 单元索引]] · [[热方程的柯西问题#^entries-product|单元连读 · 1. 从周期 Fourier 级数到全空间 Fourier 变换（课件第 2—33 页）]]
