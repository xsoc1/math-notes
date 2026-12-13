---
title: "Cauchy 主值"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-09]
note_type: "定义"
source_chapter: "09　热方程的柯西问题"
focus: "怎样区分对称抵消与绝对可积"
---

# 09.03　Cauchy 主值

> [!info] 定义 09.03
> 在实线上，局部可积 $g$ 的无穷远主值指 $\lim_{R\to\infty}\int_{-R}^R g(x)dx$。若在零附近有奇性，则局部主值按同时删去 $(-\varepsilon,\varepsilon)$ 后令 $\varepsilon\downarrow0$ 定义。

^pde-pv

## 1. 怎样区分对称抵消与绝对可积

在 $[-1,1]$ 上考察 $\eta(x)/x$，$\eta$ 一阶连续可微。写成 $(\eta(x)-\eta(0))/x+\eta(0)/x$，前项由中值定理有界，后项在对称截断下积分为零。因此主值存在。[[Fourier反演与Plancherel等距#^pde-planch|Fourier 反演与 Plancherel 等距]]中的范数极限是对整个函数的误差而言，不要求每一频率的主值都收敛。 ^use-pv-step1

## 2. 几何意义

主值要求在奇点两侧按同一尺度截去邻域，或在无穷远处作对称截断。正负部分可能相互抵消，因此主值存在不蕴含绝对可积。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $\int_{-1}^1(1+x)/x\,dx$ 的主值。

**解：** 常数部分趋于 $2$，奇函数部分为零，主值为 $2$。

## 4. 反例与条件辨析

对 $1/x$ 改删 $(-\varepsilon,2\varepsilon)$，积分变为 $-\log2$；绝对值积分更是发散。主值不是任意截断的共同极限。

---

[[热方程的柯西问题#分篇索引|09 · 单元索引]] · [[热方程的柯西问题#^entries-pv|单元连读 · 1. 从周期 Fourier 级数到全空间 Fourier 变换（课件第 2—33 页）]]
