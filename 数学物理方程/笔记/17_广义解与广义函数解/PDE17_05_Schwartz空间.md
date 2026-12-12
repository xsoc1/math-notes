---
title: "Schwartz 空间"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-17]
note_type: "定义"
source_chapter: "17　广义解与广义函数解"
focus: "怎样同时控制光滑性和无穷远"
---

# 17.05　Schwartz 空间

> [!info] 定义 17.05
> $\mathcal S(\mathbb R^n)$ 是满足 $p_{\alpha,\beta}(\eta)=\sup_x|x^\alpha D^\beta\eta(x)|<\infty$ 对每对[[PDE01_05_多重指标#^pde-multi|多重指标]]都成立的光滑函数空间。收敛要求所有这些半范数下差趋零。

^pde-schwartz

## 1. 怎样同时控制光滑性和无穷远

展开 $(1+\sum |x_i|)^N$，每一项乘 $|D^\beta\eta|$ 都被某半范数控制，故 $|D^\beta\eta(x)|\le C_{N,\beta}(1+|x|)^{-N}$。取 $N>n$ 得可积，再增大 $N$ 就能吸收任意固定的多项式因子。紧支光滑函数自动满足这些界。

## 2. 几何意义

离原点越远，就用越大的多项式权重放大细节，仍须有界。

## 3. 例题与解答

> [!example] 自拟例题
> 为什么高斯 $e^{-|x|^2}$ 属于这个空间？

**解：** 每次求导仍是多项式乘同一高斯，任意固定多项式增长都被指数压住。

## 4. 反例与条件辨析

$(1+x^2)^{-1}$ 光滑可积，但乘 $x^3$ 后无界。可积性远弱于快速衰减。

> [!abstract] 在哪里用到 · 3
> [[PDE09_01_Fourier变换#^use-fourier-step1|Fourier 变换 · 推导]] · [[PDE15_09_全空间受迫波的Fourier表示#^use-wavefourier-step2|全空间受迫波的 Fourier 表示 · 证明]] · [[PDE17_11_缓增分布#^pde-temp|缓增分布 · 陈述]]

---

[[00_PDE定义与定理#17　广义解与广义函数解|分篇目录 · 17]] · [[17_广义解与广义函数解#^entries-test|单元连读 · 2. 测试函数为什么必须有一个收敛规则]]
