---
title: "Cartan 子代数上的对称双线性型"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§19.4"
---

# Cartan 子代数上的对称双线性型

> [!note] 定义
> 设 $A$ 为可对称化 GCM，取极小实现和 $D=\operatorname{diag}(\varepsilon_i)>0$ 使 $D^{-1}A$ 对称。令 $\mathfrak{h}'=\operatorname{span}\{h_i\}$，选 $\mathfrak{h}=\mathfrak{h}'\oplus U$。规定对称[[LA07_01_双线性型与非退化性#^la-bil|双线性型]]满足
> $$
> (h_i\mid x)=\varepsilon_i\alpha_i(x),
> $$
> $(U\mid U)=0$。

^la-form

原文：[[李代数入门整合讲义#19.4 余根与补空间如何决定双线性型|讲义 §19.4]]　·　[[LA00_定义与定理索引#06　Dynkin 图与对偶|Dynkin 图与对偶]]

## 1. 几何意义

简单余根与整个空间的配对由简单根决定；补空间自身的配对取零，仍可和余根发生非零配对。

## 2. 例子

$A=(2)$ 且 $\varepsilon_1=1$ 时，$(h_1\mid h_1)=2$，补空间为零。

## 3. 反例与边界

若 $a_{12}=-1,a_{21}=-2$ 而两因子都取一，会得到 $(h_1\mid h_2)=-2$ 与 $(h_2\mid h_1)=-1$，不能给出对称型。

> [!info] 在哪些地方用到
> [[LA06_21_整体非退化与余根空间的根基#1. 证明|整体非退化与余根空间的根基]] · [[LA06_20_Cartan配对的Gram矩阵#^la-gram|Cartan 配对的 Gram 矩阵]]
