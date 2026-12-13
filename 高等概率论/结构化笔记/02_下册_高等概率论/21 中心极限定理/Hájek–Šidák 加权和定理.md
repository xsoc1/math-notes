---
title: "Hájek–Šidák 加权和定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.2"
source_pages: "PDF 225–230"
reference: "§21.2.1 经典正态收敛准则"
sequence: 2100202
focus: "没有单个观测占据固定比例的平方权重。"
aliases: ["袁书下册 · Hájek–Šidák 加权和定理"]
---

# Hájek–Šidák 加权和定理

> [!note] 定理 · 21.02.02
> 设 $X_1,X_2,\ldots$ 独立同分布，公共均值为 $\mu$，公共方差为 $\sigma^2$，其中 $0<\sigma^2<\infty$。设每行权重 $(c_{n1},\ldots,c_{nk_n})$ 都是预先给定的实常数向量。若
>
> $$
> \sum_k c_{nk}^2=1,\max_k|c_{nk}|\to0,
> $$
>
> 则
>
> $$
> \sum c_{nk}(X_k-\mu)/\sigma\Rightarrow N(0,1).
> $$

^weighted-clt

## 1. 证明

**证明：** 记 $Y=(X-\mu)/\sigma$。总方差一，Lindeberg 和至多 $E[Y^2;|Y|>\epsilon/\max|c_{nk}|]$，由二阶矩可积趋零。应用[[经典阵列正态收敛准则#^array-clt|阵列正态准则]]。 $\square$ ^use-weighted-clt-proof0-1

## 2. 几何与概率意义

若原权重为不全为零的 $b_{nk}$，先令 $c_{nk}=b_{nk}/\sqrt{\sum_j b_{nj}^2}$。此时 $\max_k c_{nk}^2$ 是单个观测在总方差中所占份额的最大值，要求它趋于零。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 原权重为 $k$ 怎样处理？

**解：** 除以 $\sqrt{\sum_{j\le n}j^2}$，最大值为 $O(n^{-1/2})$。

## 4. 反例与边界

全部权重集中首项，公平符号的分布永远是两点。权重也不能任意依赖样本：对独立公平符号 $X_k$，若取 $c_{nk}=X_k/\sqrt n$（$1\le k\le n$），则两条数值条件都满足，但加权和恒为 $\sqrt n$。

---

[[第 21 章 中心极限定理#^entry-weighted-clt|返回 §21.2.1 经典正态收敛准则]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 225–230。
