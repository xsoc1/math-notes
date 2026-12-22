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

> [!note] 定义 · 条目 11.02
> 整数方阵 $A=(a_{ij})$ 若满足 $a_{ii}=2$，$i\ne j$ 时 $a_{ij}\le0$ 且 $a_{ij}=0\iff a_{ji}=0$，称为广义 Cartan 矩阵，简称 GCM。

^la-gcm

[[导读 · 标准商的构造#^index-la-gcm|§11 标准商的构造 · 定义 11.3 原文与同节条目]]

## 1. 几何意义

对角元固定为 $2$，非对角元是非正整数。两项对称位置是否为零决定两个顶点是否相连，非零时它们的大小还记录边的权重和方向。

## 2. 例子

$\begin{pmatrix}2&-1\\-4&2\end{pmatrix}$ 合乎定义，但不对称且不可逆。

## 3. 反例与边界

$\begin{pmatrix}2&-1\\0&2\end{pmatrix}$ 的对角和符号都对，却不满足零位置对称。

> [!info]- 在哪些地方用到
> [[导出代数的三角分解#1. 证明|导出代数的三角分解]] · [[标准商中的Serre关系#^proof|标准商中的 Serre 关系]] · [[有限型与仿射型的自动对称化#1. 证明|有限型与仿射型的自动对称化]] · [[图与矩阵的对应#1. 证明|图与矩阵的对应]] · [[Kac–Moody代数#^la-km|Kac–Moody 代数]] · [[有理与整数对称化因子#^la-rational|有理与整数对称化因子]] · [[有限型与仿射型的圈限制#3. 例子|有限型与仿射型的圈限制]] · [[Dynkin图#^la-diagram|Dynkin 图]] · [[连通有限型与仿射型图的分类#^la-classify|连通有限型与仿射型图的分类]]

> [!info]- 使用处 · 第十五讲
> - [[简单根向量与二重括号的配对#^la-height-two|21.1 计算二重括号：陈述]]
> - [[Kac标数与典范中心元#^la-kac-labels|21.2 区分左右核：陈述]]
> - [[实根与虚根#^la-real-imag|21.12 辨认实根：陈述]]
