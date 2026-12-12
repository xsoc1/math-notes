---
title: "广义 Cartan 矩阵"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§11.6 · 定义 11.3"
---

# 广义 Cartan 矩阵

> [!note] 定义
> 整数方阵 $A=(a_{ij})$ 若满足 $a_{ii}=2$，$i\ne j$ 时 $a_{ij}\le0$ 且 $a_{ij}=0\iff a_{ji}=0$，称为广义 Cartan 矩阵，简称 GCM。

^la-gcm

原文：[[李代数入门整合讲义#^def-gcm|定义 11.3]]　·　[[LA00_定义与定理索引#04　标准商与理想结构|标准商与理想结构]]

## 1. 几何意义

零位置对称使“相邻”不分方向；两个非零条目的绝对值仍可不同，所以图上还要记录箭头。

## 2. 例子

$\begin{pmatrix}2&-1\\-4&2\end{pmatrix}$ 合乎定义，但不对称且不可逆。

## 3. 反例与边界

$\begin{pmatrix}2&-1\\0&2\end{pmatrix}$ 的对角和符号都对，却不满足零位置对称。

> [!info]- 在哪些地方用到
> [[LA04_18_导出代数的三角分解#1. 证明|导出代数的三角分解]] · [[LA04_21_标准商中的Serre关系#1. 证明|标准商中的 Serre 关系]] · [[LA06_04_有限型与仿射型的自动对称化#1. 证明|有限型与仿射型的自动对称化]] · [[LA06_07_图与矩阵的对应#1. 证明|图与矩阵的对应]] · [[LA04_06_Kac–Moody代数#^la-km|Kac–Moody 代数]] · [[LA06_02_有理与整数对称化因子#^la-rational|有理与整数对称化因子]] · [[LA06_03_有限型与仿射型的圈限制#3. 例子|有限型与仿射型的圈限制]] · [[LA06_06_Dynkin图#^la-diagram|Dynkin 图]] · [[LA06_14_连通有限型与仿射型图的分类#^la-classify|连通有限型与仿射型图的分类]]
