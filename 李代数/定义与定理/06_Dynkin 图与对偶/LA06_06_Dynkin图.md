---
title: "Dynkin 图"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§17.5"
---

# Dynkin 图

> [!note] 定义
> 给[[LA04_05_广义Cartan矩阵#^la-gcm|广义 Cartan 矩阵]]的每个指标一个顶点。令 $a=-a_{ij},b=-a_{ji}$。若 $ab=0$ 则不连；若 $1\le ab\le4$ 则画 $\max(a,b)$ 条边，$a>1$ 时箭头指向 $i$，$b>1$ 时指向 $j$；若 $ab>4$，画粗边，按顶点次序标 $(a,b)$。

^la-diagram

原文：[[李代数入门整合讲义#17.5 从矩阵读 Dynkin 图|讲义 §17.5]]　·　[[LA00_定义与定理索引#06　Dynkin 图与对偶|Dynkin 图与对偶]]

## 1. 几何意义

邻接记录相互作用是否为零；边数和箭头共同记录两个方向的强弱。这里按讲义的行指标约定画箭头。

## 2. 例子

$a_{12}=-1,a_{21}=-2$ 时画双边，箭头指向第二点。$(a,b)=(2,2)$ 时双边带双向箭头。

## 3. 反例与边界

边积四不必有四条边。$(2,2)$ 与 $(4,1)$ 的图不同；只留下边积会丢掉这一差别。

> [!info] 在哪些地方用到
> [[LA06_08_二阶与三阶链的判型#1. 证明|二阶与三阶链的判型]] · [[LA06_07_图与矩阵的对应#^la-recover|图与矩阵的对应]] · [[LA06_16_对偶Dynkin图#^la-dualgraph|对偶 Dynkin 图]]
