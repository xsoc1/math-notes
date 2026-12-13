---
title: "Marcinkiewicz–Zygmund 矩不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.3"
source_pages: "PDF 47–51"
reference: "§14.3.1 Marcinkiewicz-Zygmund 不等式"
sequence: 1400302
focus: "随机和可由样本的平方长度衡量。"
aliases: ["袁书下册 · Marcinkiewicz–Zygmund 矩不等式"]
---

# Marcinkiewicz–Zygmund 矩不等式

> [!note] 定理 · 14.03.02
> 设 $p\ge1$，$X_1,\ldots,X_n\in L^p$ 相互独立且均值为零。下式中双边估计的常数只依赖于 $p$：
>
> $$
> E|\sum X_i|^p\asymp_p E(\sum X_i^2)^{p/2}.
> $$

^mz-moment

## 1. 证明

**证明：** 令 $D_i=X_i-X_i'$，由[[独立副本与对称化#^symmetrize|对称化]]可独立添公平符号而不改联合律。固定差值用[[随机符号的矩比较#^signs|符号矩比较]]再积分。分别令 $Z=\sum X_i$ 或 $Z=(X_i)_i$，用绝对值或欧氏范数，均有 ^use-mz-moment-proof0-1

$$
E\|Z\|^p\le E\|Z-Z'\|^p\le2^p E\|Z\|^p:
$$

前者固定原样本对零均值副本用凸性，后者用三角和[[幂和的 cᵣ 不等式#^power-sum|幂和估计]]。 $\square$ ^use-mz-moment-proof0-3

## 2. 几何与概率意义

随机和可由样本的平方长度衡量。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取 $p=2$ 能得到什么精确式？

**解：** 交叉项均为零，双侧完全相等。

## 4. 反例与边界

令每步恒为一且取 $p>2$，两侧之比为 $n^{p/2}$，说明中心化不能普遍略去。

---

[[第 14 章 概率不等式#^entry-mz-moment|返回 §14.3.1 Marcinkiewicz-Zygmund 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 47–51。

> [!info]- 使用处 · 高等概率论下册
> - [[Rosenthal 不等式#^use-rosenthal-proof0-1|Rosenthal 不等式：证明用到平方函数比较]]
