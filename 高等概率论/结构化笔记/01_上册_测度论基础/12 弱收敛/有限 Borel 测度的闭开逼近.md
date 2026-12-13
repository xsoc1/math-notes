---
title: "有限 Borel 测度的闭开逼近"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.1"
source_pages: "PDF 296–298"
aliases: ["袁书上册 · 有限 Borel 测度的闭开逼近"]
---

# 有限 Borel 测度的闭开逼近

> [!note] 定理 · 12.01.01
> 度量空间上有限 Borel 测度 $\mu$ 对任意 Borel 集 $A$ 及 $\varepsilon>0$，有闭 $F\subseteq A\subseteq G$ 开且 $\mu(G\setminus F)<\varepsilon$。

^mreg

## 1. 证明与推导

**证明：** 非全开集 $U$ 是闭集 $\{x:d(x,U^c)\ge1/n\}$ 的递增并，全空间自身闭。故所有开集为 $F_\sigma$，应用[[第二可数空间的 Radon 判据#^regth|第二可数空间的 Radon 判据]]证明中的有限测度夹逼论证（这一步不需要局部紧性）。 $\square$ ^proof

## 2. 几何直观

先从内部选闭集、从外部选开集，使两者之差的测度小于给定误差。原集合夹在两者之间，内外逼近的误差就同时得到控制。

## 3. 例题

> [!example] 两个有限测度在全部开集上一致是否相等？

**解：** 取开壳测度下确界即得。

## 4. 反例与边界

无限时单点在实线计数测度下不能被开壳任意逼近。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-1|§12.1 度量空间上有限测度的基本性质]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 296–298。

> [!info] 在哪些地方用到 · 2
> [[有界连续函数决定测度#^use-top-metnormal|有界连续函数决定测度]] · [[单个测度的胎紧性#^argument|单个测度的胎紧性]]
