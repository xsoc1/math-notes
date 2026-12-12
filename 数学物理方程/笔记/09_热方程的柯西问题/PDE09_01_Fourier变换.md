---
title: "Fourier 变换"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-09]
note_type: "定义"
source_chapter: "09　热方程的柯西问题"
focus: "空间求导怎样化成频率乘法"
---

# 09.01　Fourier 变换

> [!info] 定义 09.01
> 对 $f\in L^1(\mathbb R^n)$，取 $c_n=(2\pi)^{-n/2}$，定义 $\widehat f(\xi)=c_n\int f(x)e^{-ix\cdot\xi}dx$。逆变换在可积输入上用同一常数和正指数。

^pde-fourier

## 1. 空间求导怎样化成频率乘法

绝对值估计给 $|\widehat f|\le c_n\|f\|_1$。若 $f$ 属于[[PDE17_05_Schwartz空间#^pde-schwartz|Schwartz 空间]]，固定其他坐标，对 $x_j$ 分部积分，边界项因快速衰减消失，指数求导产生 $-i\xi_j$，再计移项负号得 $\widehat{\partial_j f}=i\xi_j\widehat f$。再做一次并相加，$\widehat{\Delta f}=-|\xi|^2\widehat f$。 ^use-fourier-step1

对 $\xi$ 求导则把 $-ix$ 乘到 $f$ 上。各阶多项式乘导数仍可积，故变换也快速衰减。

## 2. 几何意义

一个频率坐标记录函数与该频率平面波的重合程度。

## 3. 例题与解答

> [!example] 自拟例题
> 平移 $f(x-b)$ 怎样改变频谱？

**解：** 换元 $y=x-b$，提出 $e^{-ib\cdot\xi}$，模保持不变。

## 4. 反例与条件辨析

实线上常数一不可积，零频率积分发散，不能直接使用上述绝对收敛的公式。

> [!abstract]- 在哪里用到 · 5
> [[PDE09_02_Fourier卷积定理#^use-product-step1|Fourier 卷积定理 · 证明]] · [[PDE09_04_Gauss热核#^use-hk-step1|Gauss 热核 · 推导]] · [[PDE09_06_Fourier反演与Plancherel等距#^use-planch-step1|Fourier 反演与 Plancherel 等距 · 证明]] · [[PDE15_09_全空间受迫波的Fourier表示#^use-wavefourier-step1|全空间受迫波的 Fourier 表示 · 证明]] · [[PDE17_26_缓增分布的Fourier变换#^use-dfourier-step1|缓增分布的 Fourier 变换 · 推导]]

**对应题目**　[[数学物理方程/作业/作业七#题 1：Fourier 变换的连续性与无穷远衰减|作业七 · 第 1 题]]

---

[[00_PDE定义与定理#09　热方程的柯西问题|分篇目录 · 09]] · [[09_热方程的柯西问题#^entries-fourier|单元连读 · 1. 从周期 Fourier 级数到全空间 Fourier 变换（课件第 2—33 页）]]
