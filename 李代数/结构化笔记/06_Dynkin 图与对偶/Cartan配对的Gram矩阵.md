---
title: "Cartan 配对的 Gram 矩阵"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§19.4"
---

# Cartan 配对的 Gram 矩阵

> [!important] 定理 · 条目 19.05
> 固定 [[Cartan子代数上的对称双线性型#^la-form|Cartan 配对]]的数据，令 $t_a$ 为 $U$ 的基，$P_{aj}=\alpha_j(t_a)$。先排余根再排补空间基，则所规定的型存在且唯一，矩阵为
> $$
> \begin{pmatrix}AD&DP^t\\PD&0\end{pmatrix}.
> $$

^la-gram

[[导读 · 对偶与双线性型#^index-la-gram|§19 对偶与双线性型 · 讲义 §19.4 原文与同节条目]]

## 1. 证明

**证明：** 由[[复方阵的实现与极小实现#^la-real|实现的定义]]及[[可对称化矩阵#^la-sym|对称化条件]]，
$$
(h_i\mid h_j)=\varepsilon_i a_{ji}=a_{ij}\varepsilon_j,
$$
故左上块 $AD$ 对称。右上块的第 $(i,a)$ 项为 $\varepsilon_i P_{ai}$，左下块由对称性决定。右下块按约定为零；在一组基上给齐配对后，双线性延拓唯一。 $\square$

## 2. 几何意义

先列简单余根，再列补空间的一组基，Gram 矩阵就分为四块。对角块记录各自内部的配对，两个非对角块互为转置。

## 3. 例子

对 $\begin{pmatrix}2&-1\\-2&2\end{pmatrix}$ 取 $D=\operatorname{diag}(1,2)$，余根块为 $\begin{pmatrix}2&-2\\-2&4\end{pmatrix}$。

## 4. 反例与边界

同例中 $D^{-1}A$ 也对称，但右下元为一。把判型用的对称矩阵当作余根的 Gram 矩阵会算错长度。

> [!info]- 在哪些地方用到
> [[简单根的Gram矩阵与Cartan整数#^use-gram-two|简单根的 Gram 矩阵与 Cartan 整数]]

> [!info]- 使用处 · 第十五讲
> - [[仿射型的规范化标准不变型#^use-aff-form-proof|21.6 确定规范化：推导]]
