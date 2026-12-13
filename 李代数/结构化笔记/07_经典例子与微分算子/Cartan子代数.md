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

> [!note] 定义 · 条目 A.09
> 有限维复李代数 $\mathfrak{g}$ 中的[[李子代数#^la-sub|李子代数]] $\mathfrak{h}$ 若[[幂零李代数#^la-nil|幂零]]且满足 $N_\mathfrak{g}(\mathfrak{h})=\mathfrak{h}$，则称为 Cartan 子代数。

^la-cartan

[[导读 · 经典矩阵李代数#^index-la-cartan|附录 A 经典矩阵李代数 · 定义 A.4 原文与同节条目]]

## 1. 几何意义

幂零性限制子代数内部反复取括号的结果。自正规化则限制外部元素的作用：若一个元素与该子代数的括号仍全部落在其中，它就已经属于这个子代数。

## 2. 例子

在 $\mathfrak{sl}_2(\mathbb{C})$ 中，$[aH+bE+cF,H]=-2bE+2cF$ 落在 $\mathbb{C} H$ 中当且仅当 $b=c=0$，故 $\mathbb{C} H$ 是 Cartan 子代数。

## 3. 反例与边界

$\mathbb{C} E$ 也交换且幂零，但[[子代数的正规化子#^la-norm|正规化子]]中还含 $H$，所以不是 Cartan 子代数。

> [!info] 在哪些地方用到
> [[迹零对角与上三角子代数#^proof|迹零对角与上三角子代数]]
