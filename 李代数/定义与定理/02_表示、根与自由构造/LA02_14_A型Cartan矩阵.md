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

> [!note] 定义
> 在 $\mathfrak{sl}_n(\mathbb{C})$ 中取[[LA02_12_正根与简单根#^la-pos|简单根]] $\alpha_j=\varepsilon_j-\varepsilon_{j+1}$ 和 $h_i=E_{ii}-E_{i+1,i+1}$。称 $(\alpha_j(h_i))_{i,j=1}^{n-1}$ 为 $A_{n-1}$ 型 Cartan 矩阵。

^la-an

原文：[[李代数入门整合讲义#^def-cartan-a|定义 5.5]]　·　[[LA00_定义与定理索引#02　表示、根与自由构造|表示、根与自由构造]]

## 1. 几何意义

相邻的坐标差共用一个位置且符号相反，所以对角为二、相邻为负一、更远为零。这给出一条链。

## 2. 例子

在 $\mathfrak{sl}_3$ 中，$\alpha_2(h_1)=-1$，$\alpha_2(h_2)=2$，所以第二列是 $(-1,2)^t$。

## 3. 反例与边界

简单根不构成这组余根的对偶基：即使只有一个节点，配对也是 $2$ 而不是 $1$。

> [!info] 在哪些地方用到
> [[LA02_15_A型的Chevalley生成元#1. 证明|A 型的 Chevalley 生成元]] · [[LA04_27_链形标准商是特殊线性李代数#1. 证明|链形标准商是特殊线性李代数]]
