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

> [!important] 定理
> 在 $\mathfrak{sl}_n(\mathbb{C})$ 中，$e_i=E_{i,i+1}, f_i=E_{i+1,i}$ 生成全代数。配上 $h_i=[e_i,f_i]$ 后满足[[LA03_03_辅助李代数与四组关系#^la-aux|四组基本关系]]和[[LA04_21_标准商中的Serre关系#^la-serre|Serre 关系]]。

^la-chev

原文：[[李代数入门整合讲义#5.6 推广到任意阶迹零矩阵|讲义 §5.6]]　·　[[LA00_定义与定理索引#02　表示、根与自由构造|表示、根与自由构造]]

## 1. 证明

由[[LA02_08_矩阵单位的乘法与括号#^la-matprod|矩阵单位乘法]]，$[e_i,f_j]=\delta_{ij}h_i$。对角矩阵彼此交换，取对角元之差得
$$
[h_i,e_j]=a_{ij}e_j,[h_i,f_j]=-a_{ij}f_j,
$$
其中 $A$ 为[[LA02_14_A型Cartan矩阵#^la-an|A 型 Cartan 矩阵]]。

若 $j>i+1$，则 $[e_i,E_{i+1,j}]=E_{ij}$；转置后交换括号次序得下三角单位。按距离归纳，再加 $h_i$ 即得全空间。

不相邻时 $[e_i,e_j]=0$；相邻时括号为 $E_{i,i+2}$ 或 $-E_{i-1,i+1}$，再与 $e_i$ 取括号为零。这正给出指数 $1-a_{ij}$，转置给负部。 $\square$

## 2. 几何意义

链上相邻移动的复合产生跨越多格的方向。

## 3. 例子

$\mathfrak{sl}_4$ 中 $[e_1,[e_2,e_3]]=E_{14}$。

## 4. 反例与边界

只取 $e_i$，生成的矩阵始终严格上三角，不能得到 $h_i$。

> [!info] 在哪些地方用到
> [[LA04_04_A₂的四个关系生成最大理想#1. 证明|A₂ 的四个关系生成最大理想]] · [[LA04_27_链形标准商是特殊线性李代数#1. 证明|链形标准商是特殊线性李代数]] · [[LA04_07_标准商识别定理#3. 例子|标准商识别定理]]
