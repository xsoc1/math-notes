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

> [!note] 定义 · 条目 19.02
> 设 $A$ 为可对称化 GCM，取极小实现和 $D=\operatorname{diag}(\varepsilon_i)>0$ 使 $D^{-1}A$ 对称。令 $\mathfrak{h}'=\operatorname{span}\{h_i\}$，选 $\mathfrak{h}=\mathfrak{h}'\oplus U$。规定对称[[双线性型与非退化性#^la-bil|双线性型]]满足
> $$
> (h_i\mid x)=\varepsilon_i\alpha_i(x),
> $$
> $(U\mid U)=0$。

^la-form

[[导读 · 对偶与双线性型#^index-la-form|§19 对偶与双线性型 · 讲义 §19.4 原文与同节条目]]

## 1. 几何意义

简单余根同整个 Cartan 子代数的配对由简单根确定。即使把补空间内任意两个向量的配对规定为零，补空间与余根之间的配对仍可非零。

## 2. 例子

$A=(2)$ 且 $\varepsilon_1=1$ 时，$(h_1\mid h_1)=2$，补空间为零。

## 3. 反例与边界

若 $a_{12}=-1,a_{21}=-2$ 而两因子都取一，会得到 $(h_1\mid h_2)=-2$ 与 $(h_2\mid h_1)=-1$，不能给出对称型。

> [!info] 在哪些地方用到
> [[整体非退化与余根空间的根基#1. 证明|整体非退化与余根空间的根基]] · [[Cartan配对的Gram矩阵#^la-gram|Cartan 配对的 Gram 矩阵]]
>
> [[Cartan同构与对偶双线性型#^use-nu-form|求简单根的代表]] · [[Cartan配对的不变延拓定理#^la-extend|Cartan 配对的不变延拓定理]]

> [!info]- 使用处 · 第十五讲
> - [[简单根向量与二重括号的配对#^use-height-two-proof-3|21.1 计算二重括号：推导]]
