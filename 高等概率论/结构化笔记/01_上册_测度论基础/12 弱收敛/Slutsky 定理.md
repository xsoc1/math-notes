---
title: "Slutsky 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.5"
source_pages: "PDF 315–319"
aliases: ["袁书上册 · Slutsky 定理"]
---

# Slutsky 定理

> [!note] 定理 · 12.05.03
> 若 $X_n$ [[依分布收敛#^dist|依分布趋于]] $X$，$Y_n$ 依概率趋于常向量 $c$，每对定义在同一空间，则 $(X_n,Y_n)$ 依分布趋于 $(X,c)$，不要求独立。

^slut

## 1. 证明与推导

**证明：** $(X_n,c)$ 由[[弱收敛的连续映射定理#^cmt|弱收敛的连续映射定理]]收敛。对任意有界 Lipschitz 测试函数，将第二坐标由 $c$ 改为 $Y_n$，期望变化至多 $L\delta+2\Vert g\Vert_\infty P(|Y_n-c|>\delta)$。先令 $n\to\infty$ 再令 $\delta\downarrow0$，用 [[Portmanteau 定理#^port|Portmanteau 定理]]。 $\square$ ^proof

## 2. 几何直观

若其中一个分量依概率趋于常数，它在联合极限中的取值就已确定。因此另一个分量的分布极限足以确定两者的联合极限。

## 3. 例题

> [!example] 实数情形何时能相除？

**解：** 若 $c\ne0$，在零分母处补定义，用[[弱收敛的连续映射定理#^cmt|弱收敛的连续映射定理]]得商趋于 $X/c$。

## 4. 反例与边界

若极限是随机量，分别收敛一般不足以确定和的极限，见[[多维分布函数的弱收敛判据#^wd|多维分布函数的弱收敛判据]]中两种耦合。 ^counterexample

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-5|§12.5 随机向量的依分布收敛]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 315–319。
