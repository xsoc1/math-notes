---
title: "对偶 Dynkin 图"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§19.1"
---

# 对偶 Dynkin 图

> [!note] 定义 · 条目 19.01
> 把广义 Cartan 矩阵 $A=(a_{ij})$ 的 [[Dynkin图#^la-diagram|Dynkin 图]]换成 $A^t$ 的图称为取对偶：单向箭头反转，双向箭头不变，粗边有序标记交换。

^la-dualgraph

[[导读 · 对偶与双线性型#^index-la-dualgraph|§19 对偶与双线性型 · 讲义 §19.1 原文与同节条目]]

## 1. 几何意义

转置将 $(-a_{ij},-a_{ji})$ 换成 $(-a_{ji},-a_{ij})$。两数的乘积和最大值都不变，故边的类型与重数不变。只有一个箭头时，箭头反向；双向箭头保持不变。粗边的两个标数对调。

## 2. 例子

末端双边 $(-1,-2)$ 换成 $(-2,-1)$，带编号的图由 $B_\ell$ 换成 $C_\ell$。

## 3. 反例与边界

对偶不一定只是重新编号。$B_3$ 的箭头指向度为一的点，$C_3$ 的箭头指向度为二的点，图不同构。

> [!info] 在哪些地方用到
> [[转置矩阵的对偶实现#3. 例子|转置矩阵的对偶实现]]
