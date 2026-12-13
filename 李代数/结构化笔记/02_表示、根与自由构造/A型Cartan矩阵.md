---
title: "A 型 Cartan 矩阵"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§5.6 · 定义 5.5"
---

# A 型 Cartan 矩阵

> [!note] 定义 · 条目 05.05
> 在 $\mathfrak{sl}_n(\mathbb{C})$ 中取[[正根与简单根#^la-pos|简单根]] $\alpha_j=\varepsilon_j-\varepsilon_{j+1}$ 和 $h_i=E_{ii}-E_{i+1,i+1}$。称 $(\alpha_j(h_i))_{i,j=1}^{n-1}$ 为 $A_{n-1}$ 型 Cartan 矩阵。

^la-an

[[导读 · 从矩阵单位到根#^index-la-an|§5 从矩阵单位到根 · 定义 5.5 原文与同节条目]]

## 1. 几何意义

在 A 型中，每个简单根只与左右相邻的简单根相连。把简单根按链上的次序排列，Cartan 矩阵的非零元便集中在主对角线及其两侧紧邻的对角线上。

## 2. 例子

在 $\mathfrak{sl}_3$ 中，$\alpha_2(h_1)=-1$，$\alpha_2(h_2)=2$，所以第二列是 $(-1,2)^t$。

## 3. 反例与边界

简单根不构成这组余根的对偶基：即使只有一个节点，配对也是 $2$ 而不是 $1$。

> [!info] 在哪些地方用到
> [[A型的Chevalley生成元#1. 证明|A 型的 Chevalley 生成元]] · [[链形标准商是特殊线性李代数#1. 证明|链形标准商是特殊线性李代数]]
