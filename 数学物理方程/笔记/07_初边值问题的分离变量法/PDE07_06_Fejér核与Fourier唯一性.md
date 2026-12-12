---
title: "Fejér 核与 Fourier 唯一性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-07]
note_type: "引理"
source_chapter: "07　初边值问题的分离变量法"
focus: "所有投影为零为何能推出函数为零"
---

# 07.06　Fejér 核与 Fourier 唯一性

> [!important] 引理 07.06
> 连续 $2\pi$ 周期函数 $f$ 的各阶 Fourier 部分和的算术平均一致趋于 $f$。故所有 Fourier 系数为零时 $f=0$。

^pde-fejer

## 1. 所有投影为零为何能推出函数为零

**证明：** 令 $K_N(s)=N^{-1}|\sum_{j=0}^{N-1}e^{ijs}|^2$。按差 $j-k$ 配对，频率 $m$ 出现 $N-|m|$ 次，故核非负、平均为一，且 $\frac1{2\pi}\int_{-\pi}^{\pi}K_N(s)f(x-s)ds$ 正好是前 $N$ 个部分和（从零阶起）的平均。

用几何级数得 $K_N=\sin^2(Ns/2)/(N\sin^2(s/2))$。先选 $\delta>0$ 使 $|s|<\delta$ 时 $|f(x-s)-f(x)|<\varepsilon$ 对全部 $x$ 成立。其余部分 $K_N\le1/(N\sin^2(\delta/2))$，所以总误差至多 $\varepsilon+2\|f\|_\infty/(N\sin^2(\delta/2))$。先令 $N\to\infty$ 再令 $\varepsilon\to0$。 $\square$

## 2. 几何意义

非负核把越来越多的权重集中在原点，平均不会放大局部误差。

## 3. 例题与解答

> [!example] 自拟例题
> 零端点连续函数的所有[[PDE07_04_Fourier正弦系数#^pde-proj|Fourier 正弦系数]]都为零，如何处理？

^use-fejer-question

**解：** 奇延拓到 $[-L,L]$ 再周期延拓并缩放到周期 $2\pi$。余弦项与常数项由奇性消失，正弦项由假设消失，故恒零。

## 4. 反例与条件辨析

只在一点取一、其余为零的周期函数所有系数为零，却非逐点零。要得到逐点结论需要正则性。

> [!abstract]- 在哪里用到 · 7
> [[PDE07_07_正交展开与Parseval等式#^use-parseval-step2|正交展开与 Parseval 等式 · 证明]] · [[PDE07_08_固定端热方程的正弦级数解#^use-series-step1|固定端热方程的正弦级数解 · 证明 1.1]] · [[PDE08_03_受迫热方程的逐项求导#^use-forced-step3|受迫热方程的逐项求导 · 证明]] · [[PDE08_05_提升后仿射源项的经典解#^use-affine-step4|提升后仿射源项的经典解 · 证明 1.2]] · [[PDE14_02_固定端波动级数的经典可微性#^use-wseries-step4|固定端波动级数的经典可微性 · 证明 1.2]] · [[PDE16_07_Laplace柯西问题的不稳定性#^use-ill-step1|Laplace 柯西问题的不稳定性 · 证明 1.1]] · [[PDE17_30_固定端热核#^use-domainkernel-step2|固定端热核 · 证明]]

**对应题目**　[[数学物理方程/作业/作业六#题 3：复指数族是标准正交基|作业六 · 第 3 题]]

---

[[00_PDE定义与定理#07　初边值问题的分离变量法|分篇目录 · 07]] · [[07_初边值问题的分离变量法#^entries-fejer|单元连读 · 4.2 Fejér 核逼近引理：证明全部系数相同则余项必恒为零]]
