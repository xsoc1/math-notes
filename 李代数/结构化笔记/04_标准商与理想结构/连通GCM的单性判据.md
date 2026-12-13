---
title: "连通 GCM 的单性判据"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§14.5"
---

# 连通 GCM 的单性判据

> [!important] 定理 · 条目 14.04
> 对不可分解 GCM，$\mathfrak{g}(A)$ 单当且仅当 $A$ 满秩，也等价于其中心为零。

^la-simp

[[导读 · 中心与连通性#^index-la-simp|§14 中心与连通性 · 讲义 §14.5 原文与同节条目]]

## 1. 证明

**证明：** 由[[中心的共同核与左核公式#^la-cen|中心公式]]，中心维数等于余秩。若满秩，由[[完美性与满秩判据#^la-perfect|满秩判据]]，$\mathfrak{g}'=\mathfrak{g}$，故[[连通情形的理想二择一#^la-dich|理想二择一定理]]将理想限制为零或全体。又 $[e_i,f_i]=h_i\ne0$，满足[[单李代数#^la-simple|单性定义]]。反之，非零中心在非交换代数里是真理想。 $\square$

## 2. 几何意义

矩阵满秩时，中心为零且导出代数等于整个代数。结合连通性给出的理想分类，任何非零理想就只能是整个代数。

## 3. 例子

非对称矩阵 $\begin{pmatrix}2&-2\\-3&2\end{pmatrix}$ 行列式为负二，仍然连通满秩，所以代数单。

## 4. 反例与边界

若去掉连通性，$\operatorname{diag}(2,2)$ 对应两份 $\mathfrak{sl}_2$ 的直和。两组生成元彼此交换，且任一非零理想通过与某一因子取括号得到该因子的非零理想，因而含该因子；由[[标准商识别定理#^la-recognize|标准商识别定理]]可识别此模型。
