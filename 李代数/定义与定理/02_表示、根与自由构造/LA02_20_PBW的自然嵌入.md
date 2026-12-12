---
title: "PBW 的自然嵌入"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§6.5"
---

# PBW 的自然嵌入

> [!important] 推论｜引用 PBW 定理
> 讲义调用的 PBW 结论是：复李代数 $\mathfrak a$ 到其普遍包络代数 $U(\mathfrak a)$ 的自然李同态 $\iota$ 为单射，目标取[[LA01_06_交换子给出李括号#^la-comm|交换子括号]]。

^la-pbw

原文：[[李代数入门整合讲义#6.5 本文使用的一项标准定理|讲义 §6.5]]　·　[[LA00_定义与定理索引#02　表示、根与自由构造|表示、根与自由构造]]

## 1. 证明

按[[LA02_21_普遍包络代数#^la-envelop|包络代数的定义]]，自然映射保持括号。取 $\mathfrak a$ 的全序向量空间基。引用讲义 §6.5 所用的 Poincaré–Birkhoff–Witt 定理的有序单项式形式：基向量像的非降序乘积连同空积构成 $U(\mathfrak a)$ 的向量空间基。特别地，一次单项式线性无关，故 $\ker\iota=0$。 $\square$

## 2. 几何意义

按乘积长度过滤，原代数占一次方向。关系 $xy-yx=[x,y]$ 允许改写次序而不抹掉这些方向。

## 3. 例子

一维交换代数 $\mathbb{C} x$ 的包络代数为 $\mathbb{C}[x]$，$x$ 映成一次多项式。

## 4. 反例与边界

自然嵌入不表示每个表示都忠实。对 $\mathbb{C}[x]$ 在零点求值会消去 $x$。

> [!info] 在哪些地方用到
> [[LA02_19_自由李代数的张量实现#1. 证明|自由李代数的张量实现]] · [[LA02_21_普遍包络代数#1. 几何意义|普遍包络代数]]
