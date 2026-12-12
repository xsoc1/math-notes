---
title: "李代数与 Jacobi 恒等式"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§1.3 · 定义 1.2"
---

# 李代数与 Jacobi 恒等式

> [!note] 定义
> 域 $\mathbb{F}$ 上的向量空间 $\mathfrak{g}$ 配有[[LA01_01_代数与双线性乘法#^la-alg|双线性]]括号，若对任意 $x,y,z$ 都有 $[x,x]=0$ 且
> $$
> [x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0,
> $$
> 则称为李代数。后一式称 Jacobi 恒等式。

^la-lie

原文：[[李代数入门整合讲义#^def-lie|定义 1.2]]　·　[[LA00_定义与定理索引#01　运算、同态与商|运算、同态与商]]

## 1. 几何意义

括号度量两种操作交换次序的差异。Jacobi 恒等式控制第三个操作如何作用于这种差异。

## 2. 例子

取基 $x,y,z$，令 $[x,y]=z$，$z$ 与全空间交换。按交错性及双线性延拓后，三重括号全为零，得到 Heisenberg 代数。

## 3. 反例与边界

交错性还不够。若改为 $[x,y]=x,[y,z]=y,[z,x]=z$，则 Jacobi 循环和是 $x+y+z$。特征二时还须注意，反对称本身不推出交错。

> [!info] 在哪些地方用到
> [[LA01_06_交换子给出李括号#1. 证明|交换子给出李括号]] · [[LA01_07_Jacobi恒等式的导子形式#1. 证明|Jacobi 恒等式的导子形式]] · [[LA01_17_商李代数#1. 证明|商李代数]] · [[LA01_13_李子代数#^la-sub|李子代数]]
