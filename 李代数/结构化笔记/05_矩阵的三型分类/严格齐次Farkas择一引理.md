---
title: "严格齐次 Farkas 择一引理"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§15.2"
---

# 严格齐次 Farkas 择一引理

> [!important] 定理
> 实 $m\times n$ 矩阵 $C$（$m,n\ge1$）恰满足其一：有 $v$ 使 $Cv>0$；有非零 $u\ge0$ 使 $C^tu=0$。

^la-farkas

[[导读 · 正向量判型#^index-la-farkas|§15 正向量判型 · 讲义 §15.2 原文与同节条目]]

## 1. 证明

若同时成立则 $0=u^tCv>0$。若不存在后一种 $u$，把非负系数按其和归一化可知，行向量 $\beta_i^t$ 对应的点的[[有限点集的凸包#^la-hull|凸包]]不含原点。

凸包是[[高等概率论/结构化笔记/01_上册_测度论基础/02 点集拓扑学初步/连续像保持紧性#^image|紧单纯形的连续像]]，故其中有范数最小点 $v\ne0$。对凸包中任意 $\beta$，沿 $v+t(\beta-v)$ 比较范数平方（即[[泛函分析/结构化笔记/06_Hilbert空间与正交方法/投影的变分刻画#^fa-06-23|投影的变分刻画]]），减去 $\Vert v\Vert ^2$，除以 $t>0$ 再令 $t\downarrow0$，得到 $\beta^tv\ge\Vert v\Vert ^2>0$。依次取各行对应的点即得。 $\square$ ^use-farkas-projection

## 2. 几何意义

最近点是严格分离超平面的法向量。若原点已经在凸包中，凸组合的系数就是阻碍证书。

## 3. 例子

两行 $(1,0),(0,1)$ 的凸包是线段，最近点 $(1/2,1/2)$ 同时使两行取正值。

## 4. 反例与边界

两行 $1,-1$ 给 $u=(1,1)^t$。若把严格正改成非负，则 $v=0$ 同时可行，择一性消失。

> [!info] 在哪些地方用到
> [[带正性约束的择一关系#1. 证明|带正性约束的择一关系]]
