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

> [!important] 定理
> 若 $\dot x=H_p,\dot p=-H_x$，则沿此轨道有 $df/dt=\partial_t f+\{f,H\}$。按讲义约定，轨道速度场是 $-X_H$。

^la-evolution

原文：[[李代数入门整合讲义#B.3 Poisson 括号与符号约定|讲义 §B.3]]　·　[[LA00_定义与定理索引#07　经典例子与微分算子|经典例子与微分算子]]

## 1. 证明

对光滑函数 $f(t,x,p)$ 用链式法则，得 $\partial_t f+f_xH_p-f_pH_x$。按[[LA07_25_平面上的Poisson括号#^la-poisson|Poisson 括号的定义]]，后两项是 $\{f,H\}=-X_H(f)$。 $\square$

## 2. 几何意义

流沿等能线运动需要能量不显含时间。对固定的 $H$，交换括号的输入顺序会反转流向。

## 3. 例子

取 $H=(p^2+x^2)/2$，代入 $f=x,p$ 得 $\dot x=p,\dot p=-x$，故 $\ddot x=-x$。

## 4. 反例与边界

若 $f=t$，则 $\{f,H\}=0$，而 $df/dt=1$。省去显含时间的一项便会出错。
