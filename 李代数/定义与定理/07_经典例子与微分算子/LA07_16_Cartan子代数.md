---
title: "Cartan 子代数"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§A.5 · 定义 A.4"
---

# Cartan 子代数

> [!note] 定义
> 有限维复李代数 $\mathfrak{g}$ 中的[[LA01_13_李子代数#^la-sub|李子代数]] $\mathfrak{h}$ 若[[LA07_14_幂零李代数#^la-nil|幂零]]且满足 $N_\mathfrak{g}(\mathfrak{h})=\mathfrak{h}$，则称为 Cartan 子代数。

^la-cartan

原文：[[李代数入门整合讲义#^def-cartan-borel|定义 A.4]]　·　[[LA00_定义与定理索引#07　经典例子与微分算子|经典例子与微分算子]]

## 1. 几何意义

先要求内部的长括号最终消失，再要求外部没有额外方向能保持整个子空间。后一条件称为自正规化。

## 2. 例子

在 $\mathfrak{sl}_2(\mathbb{C})$ 中，$[aH+bE+cF,H]=-2bE+2cF$ 落在 $\mathbb{C} H$ 中当且仅当 $b=c=0$，故 $\mathbb{C} H$ 是 Cartan 子代数。

## 3. 反例与边界

$\mathbb{C} E$ 也交换且幂零，但[[LA07_15_子代数的正规化子#^la-norm|正规化子]]中还含 $H$，所以不是 Cartan 子代数。

> [!info] 在哪些地方用到
> [[LA07_18_迹零对角与上三角子代数#1. 证明|迹零对角与上三角子代数]]
