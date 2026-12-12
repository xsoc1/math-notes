---
title: "Fourier 正弦系数"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-07]
note_type: "定义"
source_chapter: "07　初边值问题的分离变量法"
focus: "为什么积分前乘二除以长度"
---

# 07.04　Fourier 正弦系数

> [!info] 定义 07.04
> 对 $f\in L^2(0,L)$，令 $s_m(x)=\sin(m\pi x/L)$。称 $b_m=(2/L)\int_0^L f(x)s_m(x)dx$ 为第 $m$ 个正弦系数。

^pde-proj

## 1. 为什么积分前乘二除以长度

要求余项 $f-\sum_{j=1}^N b_js_j$ 与每个 $s_m$ 正交。乘 $s_m$ 积分，由[[PDE07_03_固定端的全部本征振型#^pde-sines|固定端的全部本征振型]]的正交关系，留下 $\int fs_m-b_mL/2=0$。这给出系数，且它不依赖截断位置 $N\ge m$。 ^use-proj-step1

若改用别的近似 $q$，将误差写成 $(f-S_N)+(S_N-q)$。两项正交，所以平方误差恰增加 $\|S_N-q\|_2^2$，这里 $q$ 在同一有限维张成空间内。

## 2. 几何意义

提取一个坐标前须除以基向量长度的平方；最佳逼近就是垂足。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $f=1$ 的系数。

**解：** 积分得 $2(1-(-1)^m)/(m\pi)$，偶数项为零，奇数项为 $4/(m\pi)$。

## 4. 反例与条件辨析

正弦和在端点恒零，不可能在闭区间一致逼近常数一。平方误差小不等于所有点误差都小。

> [!abstract]- 在哪里用到 · 8
> [[PDE07_05_正弦系数的二阶衰减#^use-dec-step1|正弦系数的二阶衰减 · 证明]] · [[PDE07_06_Fejér核与Fourier唯一性#^use-fejer-question|Fejér 核与 Fourier 唯一性 · 例题]] · [[PDE07_08_固定端热方程的正弦级数解#^pde-series|固定端热方程的正弦级数解 · 陈述]] · [[PDE08_03_受迫热方程的逐项求导#^pde-forced|受迫热方程的逐项求导 · 陈述]] · [[PDE08_05_提升后仿射源项的经典解#^use-affine-step1|提升后仿射源项的经典解 · 证明 1.1]] · [[PDE11_03_混合振型的正交性与完备性#^use-rbasis-example|混合振型的正交性与完备性 · 例题]] · [[PDE14_02_固定端波动级数的经典可微性#^pde-wseries|固定端波动级数的经典可微性 · 陈述]] · [[PDE16_07_Laplace柯西问题的不稳定性#^use-ill-step1|Laplace 柯西问题的不稳定性 · 证明 1.1]]

---

[[00_PDE定义与定理#07　初边值问题的分离变量法|分篇目录 · 07]] · [[07_初边值问题的分离变量法#^entries-proj|单元连读 · 4. Fourier 正弦系数：函数空间中的正交投影]]
