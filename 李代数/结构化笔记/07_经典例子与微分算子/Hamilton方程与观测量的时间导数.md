---
title: "Hamilton 方程与观测量的时间导数"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§B.3"
---

# Hamilton 方程与观测量的时间导数

> [!important] 定理 · 条目 B.09
> 若 $\dot x=H_p,\dot p=-H_x$，则沿此轨道有 $df/dt=\partial_t f+\{f,H\}$。按讲义约定，轨道速度场是 $-X_H$。

^la-evolution

[[导读 · 向量场与微分算子#^index-la-evolution|附录 B 向量场与微分算子 · 讲义 §B.3 原文与同节条目]]

## 1. 证明

**证明：** 对光滑函数 $f(t,x,p)$ 用链式法则，得 $\partial_t f+f_xH_p-f_pH_x$。按 [[平面上的Poisson括号#^la-poisson|Poisson 括号的定义]]，后两项是 $\{f,H\}=-X_H(f)$。 $\square$

## 2. 几何意义

对不显含时间的 $H$，由 $\{H,H\}=0$ 可知轨道始终留在同一个能量水平集上。交换 Poisson 括号的输入次序会使速度反向。

## 3. 例子

取 $H=(p^2+x^2)/2$，代入 $f=x,p$ 得 $\dot x=p,\dot p=-x$，故 $\ddot x=-x$。

## 4. 反例与边界

若 $f=t$，则 $\{f,H\}=0$，而 $df/dt=1$。省去显含时间的一项便会出错。
