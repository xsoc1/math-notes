---
title: "整线 Helly–Bray 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.3"
source_pages: "PDF 303–309"
aliases: ["袁书上册 · 整线 Helly–Bray 定理"]
---

# 整线 Helly–Bray 定理

> [!note] 定理 · 12.03.05
> 一维准分布函数 $F_n$ 弱收敛到准分布函数 $F$ 当且仅当对应的有限测度列[[有限测度的弱收敛#^weak|弱收敛]]到 $\mu_F$。

^hbweak

## 1. 证明与推导

**证明：** 正向由两端收敛和极限端值，挑左右连续点使两尾总质量对所有晚期项任意小。中间用[[局部 Helly–Bray 定理#^hbloc|局部 Helly–Bray 定理]]，尾部乘测试函数上界即可。 ^proof

反向由 [[Portmanteau 定理#^port|Portmanteau 定理]]对连续点下射线取极限，常数一给总质量，负端都为零。 $\square$ ^proof-via-port

## 2. 几何直观

先在有界区间内处理积分收敛，再估计两端的尾部积分。要让区间扩大后误差一致变小，必须控制两端的质量。

## 3. 例题

> [!example] 概率分布函数仅验极限连续点够吗？

**解：** 若极限已是概率分布函数，则两端自动匹配。

## 4. 反例与边界

候选若只有总量零，$\delta_n$ 的分布函数在每个有限点都趋零，常数测试仍为一。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-3|§12.3 R 上有界 L-S 函数的弱收敛]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 303–309。

> [!info] 在哪些地方用到 · 1
> [[左连续逆的收敛#^proof|左连续逆的收敛]]
