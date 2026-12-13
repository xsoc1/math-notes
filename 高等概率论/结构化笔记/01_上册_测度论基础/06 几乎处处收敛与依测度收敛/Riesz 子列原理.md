---
title: "Riesz 子列原理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch06]
note_type: "定理"
source_volume: 上册
source_chapter: "第 6 章"
section: "6.3"
source_pages: "PDF 153–161"
aliases: ["袁书上册 · Riesz 子列原理"]
---

# Riesz 子列原理

> [!note] 定理 · 06.03.02
> $f_n$ [[依测度收敛#^im|依测度收敛]]于 $f$ 当且仅当每条子列都有进一步子列[[几乎一致收敛#^au|几乎一致收敛]]到 $f$。有限测度时可改为几乎处处收敛。

^riesz

## 1. 证明与推导

**证明：** 任给子列，选第 $k$ 个保留项使误差超过 $2^{-k}$ 的集合测度小于 $2^{-k}$。尾并测度由[[测度的次可加性#^subadd|测度的次可加性]]趋零，故几乎一致。 ^proof-via-subadd

反向若不依测度收敛，某一精度下有一子列坏区测度有正下界，无法再选。有限时用 [[Egorov 定理#^eg|Egorov 定理]]。 $\square$ ^proof

## 2. 几何直观

选取子列时，让误差阈值逐次趋于零，同时使超过相应阈值的集合的测度之和有限。这样几乎每个点都只会落入有限多个例外集。

## 3. 例题

> [!example] [[依测度收敛#^im|依测度收敛]]中打字机列如何抽？

**解：** 每层只留最左格，删去零附近小区间后最终恒零。

## 4. 反例与边界

仅要求存在一条好子列不够，常数零和一交替即反例。

---

[[几乎处处收敛与依测度收敛#^section-6-3|§6.3 依测度收敛及其基本列]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 153–161。

> [!info]- 在哪些地方用到 · 8
> [[依测度收敛的复合运算#^use-measure-composition|依测度收敛的复合运算]] · [[依概率收敛的连续映射定理#^proof|依概率收敛的连续映射定理]] · [[控制收敛定理#^proof-via-subseq|控制收敛定理]] · [[Riesz–Fischer 完备性定理#^proof|Riesz–Fischer 完备性定理]] · [[Lp 可分性判据#^proof|Lp 可分性判据]] · [[Vitali 收敛定理#^proof-via-fatou|Vitali 收敛定理]] · [[Lp 收敛准则#^proof-via-vitali|Lp 收敛准则]] · [[依概率与依分布的关系#^proof|依概率与依分布的关系]]
