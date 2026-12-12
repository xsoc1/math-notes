---
title: "留数余循环与 Jacobi 恒等式"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§12.7"
---

# 留数余循环与 Jacobi 恒等式

> [!important] 定理
> 对 $\mathfrak{sl}_2$ 值 Laurent 多项式定义
> $$
> \psi(X,Y)=\operatorname{Res}_{z=0}\operatorname{tr}(X'Y)\,dz,
> $$
> 即取 $z^{-1}$ 的系数。它是交错二余循环，给出[[LA04_12_回路代数与仿射扩张#^la-loop|回路代数的仿射扩张]]。

^la-cocycle

原文：[[李代数入门整合讲义#12.7 用留数统一书写 Laurent 括号|讲义 §12.7]]　·　[[LA00_定义与定理索引#04　标准商与理想结构|标准商与理想结构]]

## 1. 证明

由迹的循环性，$\psi(X,Y)+\psi(Y,X)$ 为 $\operatorname{tr}(XY)$ 的导数的留数，故为零（求导后 $z^{-1}$ 的系数只能来自常数项）。在单项式 $Xz^m,Yz^k$ 上正好得到[[LA04_12_回路代数与仿射扩张#^la-loop|回路括号]]的中心系数。

先看三个回路项。普通部分用[[LA01_06_交换子给出李括号#^la-comm|交换子括号]]，由[[LA04_16_标量二余循环与中心扩张#^la-cocdef|二余循环条件]]可知，须检验的中心部分为 $\psi(X,[Y,Z])$ 的循环和。由 $\operatorname{tr}(X[Y,Z])=\operatorname{tr}([X,Y]Z)$，循环和等于 $\operatorname{tr}(X[Y,Z])$ 的导数的留数，仍为零。

次数算子是[[LA02_04_李代数的导子与内导子#^la-der|导子]]，在通常部分因次数相加，在中心项因 $(m+k)\delta_{m+k,0}=0$。这给出含一个 $d$ 的 Jacobi 式；两个 $d$ 的两项反号，含 $c$ 时各项为零。 $\square$

## 2. 几何意义

留数只读指数负一。求导把指数降一，恰好让互为相反数的两层产生配对。

## 3. 例子

$$
\psi(Hz^2,Hz^{-2})=2\operatorname{tr}(H^2)=4,
$$
交换输入得到 $-4$。

## 4. 反例与边界

若漏掉导数，只取 $\operatorname{Res}\operatorname{tr}(XY)\,dz$，得到对称配对。例如 $H,H z^{-1}$ 两个顺序都给 $2$。

> [!info] 在哪些地方用到
> [[LA04_12_回路代数与仿射扩张#1. 几何意义|回路代数与仿射扩张]] · [[LA04_16_标量二余循环与中心扩张#1. 几何意义|标量二余循环与中心扩张]]
