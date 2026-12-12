---
title: "微分形式的 Gronwall 不等式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-16]
note_type: "引理"
source_chapter: "16　二阶线性偏微分方程的分类与总结"
focus: "怎样从瞬时变化率得到整个时间段的界"
---

# 16.11　微分形式的 Gronwall 不等式

> [!important] 引理 16.11
> 若 $E$ 连续可微且 $E'\le CE+g$，其中 $C$ 为常数、$g$ 连续，则 $E(t)\le e^{Ct}E(0)+\int_0^t e^{C(t-s)}g(s)ds$。

^pde-gron

## 1. 怎样从瞬时变化率得到整个时间段的界

**证明：** 依[[PDE08_01_一阶方程的积分因子#^pde-factor|一阶方程的积分因子]]选正函数 $e^{-Ct}$。乘上它不改变不等号方向，左边合并为 $(e^{-Ct}E)'$。积分得 $e^{-Ct}E(t)-E(0)\le\int_0^t e^{-Cs}g(s)ds$，再乘 $e^{Ct}$ 即得。若 $E\ge0$、$E(0)=0$、$g=0$，上下界同时为零，故 $E$ 恒零。 $\square$ ^use-gron-step1

## 2. 几何意义

先扣除允许的指数增长，再累加外部输入。

## 3. 例题与解答

> [!example] 自拟例题
> $C=2,E(0)=1,g=1$ 时上界是多少？

**解：** 积分为 $(e^{2t}-1)/2$，所以上界为 $(3e^{2t}-1)/2$。

## 4. 反例与条件辨析

从 $E'\le E$ 不能推出单调下降，$E=e^t$ 就取等。

> [!abstract] 在哪里用到 · 2
> [[PDE16_12_变系数波方程的能量估计#^use-waveest-step3|变系数波方程的能量估计 · 证明]] · [[PDE16_13_带漂移热方程的能量估计#^use-heatest-step3|带漂移热方程的能量估计 · 证明]]

---

[[00_PDE定义与定理#16　二阶线性偏微分方程的分类与总结|分篇目录 · 16]] · [[16_二阶线性偏微分方程的分类与总结#^entries-gron|单元连读 · 6. 能量：只经一次分部积分就能开始估计]]
