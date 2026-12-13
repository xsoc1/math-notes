---
title: "Chevalley 对合"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§7.5 · 命题 7.7"
---

# Chevalley 对合

> [!important] 定理 · 条目 07.04
> 在辅助李代数中，$\omega(h)=-h,\ \omega(e_i)=-f_i,\ \omega(f_i)=-e_i$ 唯一延拓为平方为恒等的自同构。

^la-omega

原文：[[李代数入门整合讲义#^prop-involution|命题 7.7]]　·　[[导读 · 实现与辅助李代数#^index-la-omega|§7 实现与辅助李代数 · 同节条目]]

## 1. 证明

**证明：** 核对[[辅助李代数与四组关系#^la-aux|四组关系]]：对角仍交换，$[-h,-f_i]=-\alpha_i(h)f_i$，恰为 $\alpha_i(h)e_i$ 的像；负生成元同理。
$$
[-f_i,-e_j]=-\delta_{ij}h_i.
$$
由[[生成元与关系#^la-pres|生成元与关系]]得到自同态。平方固定所有生成元，故它自逆。 $\square$

## 2. 几何意义

对合交换正、负生成元并改变对角元的符号。连续作用两次，每个生成元都恢复原值，因而整个代数上的作用也是恒等映射。

## 3. 例子

在 $\mathfrak{sl}_n$ 的标准生成元上，对应 $X\mapsto-X^t$，上三角与下三角互换。

## 4. 反例与边界

若只交换 $e_i,f_i$ 而固定 $h_i$，原来等于 $h_i$ 的括号会变成 $-h_i$，不保持关系。

> [!info]- 在哪些地方用到
> [[辅助代数正负部的自由性#^proof|辅助代数正负部的自由性]] · [[辅助代数的三角分解#1. 证明|辅助代数的三角分解]] · [[与对角空间交零的最大理想#^proof|与对角空间交零的最大理想]] · [[A₂的高度截断#^proof|A₂ 的高度截断]] · [[正负部的降权与升权检测#^proof|正负部的降权与升权检测]] · [[标准商中的Serre关系#^proof|标准商中的 Serre 关系]]
