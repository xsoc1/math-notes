---
title: "Etemadi 最大不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.4"
source_pages: "PDF 54–55"
reference: "§14.4.1 Etemadi 不等式"
sequence: 1400401
focus: "过程最大值只需各时刻的最坏单点尾界。"
aliases: ["袁书下册 · Etemadi 最大不等式"]
---

# Etemadi 最大不等式

> [!note] 定理 · 14.04.01
> 设 $X_1,\ldots,X_n$ 相互独立，记 $S_k=\sum_{j=1}^k X_j$。对任意 $t>0$，有
>
> $$
> P(\max_{k\le n}|S_k|\ge3t)\le3\max_{k\le n}P(|S_k|\ge t).
> $$

^etemadi

## 1. 证明

**证明：** 令右侧最大概率为 $q$（不含三）。若终点绝对值小于阈值 $t$ 而首次在 $k$ 越过 $3t$，则 $|S_n-S_k|>2t$，概率至多 $2q$。

由[[不交分组后的独立性#^groups|分组独立]]可将尾增量事件的概率乘上首次事件概率，再求和并补上终点异常的 $q$。 $\square$ ^use-etemadi-proof0-2

## 2. 几何与概率意义

过程最大值只需各时刻的最坏单点尾界。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 所有单点尾概率不超过 $0.01$ 时呢？

**解：** 三倍阈值的过程尾概率不超过 $0.03$。

## 4. 反例与边界

不能只用最后一项的尾概率代替最大值，确定步长 $4t,-4t$ 会返回原点。

---

[[第 14 章 概率不等式#^entry-etemadi|返回 §14.4.1 Etemadi 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 54–55。

> [!info]- 使用处 · 高等概率论下册
> - [[独立序列的经典退化准则#^use-degeneracy-proof0-1|独立序列的经典退化准则：证明用到Etemadi 界]]
