---
title: "A 型的 Chevalley 生成元"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§5.6"
---

# A 型的 Chevalley 生成元

> [!important] 定理 · 条目 05.09
> 在 $\mathfrak{sl}_n(\mathbb{C})$ 中，$e_i=E_{i,i+1}, f_i=E_{i+1,i}$ 生成全代数。配上 $h_i=[e_i,f_i]$ 后满足[[辅助李代数与四组关系#^la-aux|四组基本关系]]和 [[标准商中的Serre关系#^la-serre|Serre 关系]]。

^la-chev

[[导读 · 从矩阵单位到根#^index-la-chev|§5 从矩阵单位到根 · 讲义 §5.6 原文与同节条目]]

## 1. 证明

**证明：** 由[[矩阵单位的乘法与括号#^la-matprod|矩阵单位乘法]]，$[e_i,f_j]=\delta_{ij}h_i$。对角矩阵彼此交换，取对角元之差得
$$
[h_i,e_j]=a_{ij}e_j,[h_i,f_j]=-a_{ij}f_j,
$$
其中 $A$ 为 [[A型Cartan矩阵#^la-an|A 型 Cartan 矩阵]]。

若 $j>i+1$，则 $[e_i,E_{i+1,j}]=E_{ij}$；转置后交换括号次序得下三角单位。按距离归纳，再加 $h_i$ 即得全空间。

不相邻时 $[e_i,e_j]=0$；相邻时括号为 $E_{i,i+2}$ 或 $-E_{i-1,i+1}$，再与 $e_i$ 取括号为零。这正给出指数 $1-a_{ij}$，转置给负部。 $\square$

## 2. 几何意义

紧邻主对角线的上下两组矩阵单位给出正、负简单根方向。沿相邻指标取括号可以得到离对角线更远的矩阵单位，同一对相反方向则给出迹零对角元。

## 3. 例子

$\mathfrak{sl}_4$ 中 $[e_1,[e_2,e_3]]=E_{14}$。

## 4. 反例与边界

只取 $e_i$，生成的矩阵始终严格上三角，不能得到 $h_i$。

> [!info] 在哪些地方用到
> [[A₂的四个关系生成最大理想#1. 证明|A₂ 的四个关系生成最大理想]] · [[链形标准商是特殊线性李代数#^proof|链形标准商是特殊线性李代数]] · [[标准商识别定理#3. 例子|标准商识别定理]]
>
> [[A型的标准不变型是迹型#^use-trace-model|A 型的标准不变型是迹型]]
