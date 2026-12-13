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

> [!note] 定义 · 条目 17.01
> 给[[广义Cartan矩阵#^la-gcm|广义 Cartan 矩阵]]的每个指标一个顶点。对每对不同的指标 $i,j$，令 $a=-a_{ij}$，$b=-a_{ji}$。若 $ab=0$ 则不连；若 $1\le ab\le4$ 则画 $\max(a,b)$ 条边，$a>1$ 时箭头指向 $i$，$b>1$ 时指向 $j$；若 $ab>4$，画粗边，按顶点次序标 $(a,b)$。

^la-diagram

[[导读 · 闭路与主子式判据#^index-la-diagram|§17 闭路与主子式判据 · 讲义 §17.5 原文与同节条目]]

## 1. 几何意义

顶点对应简单根，连接两点的边记录对应的两个非对角元。两者不相等时，图上还要保留方向，才能恢复有序的矩阵条目。

## 2. 例子

$a_{12}=-1,a_{21}=-2$ 时画双边，箭头指向第二点。$(a,b)=(2,2)$ 时双边带双向箭头。

## 3. 反例与边界

边积四不必有四条边。$(2,2)$ 与 $(4,1)$ 的图不同；只留下边积会丢掉这一差别。

> [!info] 在哪些地方用到
> [[二阶与三阶链的判型#1. 证明|二阶与三阶链的判型]] · [[图与矩阵的对应#^la-recover|图与矩阵的对应]] · [[对偶Dynkin图#^la-dualgraph|对偶 Dynkin 图]]

[[李代数 · 五个问题|回到问题索引]]
