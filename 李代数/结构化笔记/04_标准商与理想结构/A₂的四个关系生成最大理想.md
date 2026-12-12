---
title: "A₂ 的四个关系生成最大理想"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§11.5"
---

# A₂ 的四个关系生成最大理想

> [!important] 定理
> 二阶矩阵 $A_2$ 主对角为二、其余为负一。在[[辅助李代数与四组关系#^la-aux|辅助代数]]中，由 $(\operatorname{ad} e_i)^2e_j,(\operatorname{ad} f_i)^2f_j$（$i\ne j$）生成的理想恰为 $\mathfrak{r}$，标准商同构于 $\mathfrak{sl}_3(\mathbb{C})$。

^la-a2

[[导读 · 标准商的构造#^index-la-a2|§11 标准商的构造 · 讲义 §11.5 原文与同节条目]]

## 1. 证明

记四元生成的理想为 $J$。由[[A型的Chevalley生成元#^la-chev|矩阵生成元的关系]]，映到三阶迹零矩阵的满同态消去 $J$，由[[同态下降与第一同构定理#^la-iso|第一同构定理]]下降到商。商中 $w=[e_1,e_2]$ 与两个 $e_i$ 都交换，故正部由 $e_1,e_2,w$ 张成。负部同理。

由[[辅助代数的三角分解#^la-trithm|三角分解定理]]商维数至多 $3+2+3=8$，而 $\mathfrak{sl}_3$ 已是八维，故下降后的满射为同构。对角映射单射，因而 $J\subseteq\mathfrak{r}$。若 $J\ne\mathfrak{r}$，则 $\mathfrak{r}/J$ 是 $\mathfrak{sl}_3$ 中非零且与对角空间交零的理想，违反[[复特殊线性李代数的单性#^la-simplen|特殊线性李代数的单性]]。 $\square$

## 2. 几何意义

两个简单正方向只再长出一个高度二的方向，向上延伸的两条路径都被截断。

## 3. 例子

$[E_{12},E_{23}]=E_{13}$ 非零，但 $[E_{12},E_{13}]=0$。

## 4. 反例与边界

在辅助代数本身，三重括号仍非零，其张量展开含系数为一的 $v_1^2v_2$，见[[右嵌套括号与根空间维数#^la-nest|右嵌套张成性]]。

> [!info] 在哪些地方用到
> [[标准商保留的权空间#3. 例子|标准商保留的权空间]] · [[标准商的根集与根重数#2. 例子|标准商的根集与根重数]]
