---
title: "李代数与 Jacobi 恒等式"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§1.3 · 定义 1.2"
---

# 李代数与 Jacobi 恒等式

> [!note] 定义 · 条目 01.04
> 域 $\mathbb{F}$ 上的向量空间 $\mathfrak{g}$ 配有[[代数与双线性乘法#^la-alg|双线性]]括号，若对任意 $x,y,z$ 都有 $[x,x]=0$ 且
> $$
> [x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0,
> $$
> 则称为李代数。后一式称 Jacobi 恒等式。

^la-lie

[[导读 · 李括号与双线性乘法#^index-la-lie|§1 李括号与双线性乘法 · 定义 1.2 原文与同节条目]]

## 1. 几何意义

在矩阵交换子模型中，括号记录交换乘法次序造成的差。Jacobi 恒等式说明，固定一个元素后，它的伴随作用对括号满足乘积法则。

## 2. 例子

取基 $x,y,z$，令 $[x,y]=z$，$z$ 与全空间交换。按交错性及双线性延拓后，三重括号全为零，得到 Heisenberg 代数。

## 3. 反例与边界

交错性还不够。若改为 $[x,y]=x,[y,z]=y,[z,x]=z$，则 Jacobi 循环和是 $x+y+z$。特征二时还须注意，反对称本身不推出交错。

> [!info] 在哪些地方用到
> [[交换子给出李括号#1. 证明|交换子给出李括号]] · [[Jacobi恒等式的导子形式#1. 证明|Jacobi 恒等式的导子形式]] · [[商李代数#1. 证明|商李代数]] · [[李子代数#^la-sub|李子代数]]
