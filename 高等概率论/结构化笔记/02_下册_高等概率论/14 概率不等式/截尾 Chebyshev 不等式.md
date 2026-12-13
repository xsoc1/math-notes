---
title: "截尾 Chebyshev 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.1"
source_pages: "PDF 35–36"
reference: "§14.1.2 截尾术与Chebyshev 不等式的截尾版本"
sequence: 1400104
focus: "大跳另付代价，小跳只算总波动。"
aliases: ["袁书下册 · 截尾 Chebyshev 不等式"]
---

# 截尾 Chebyshev 不等式

> [!note] 定理 · 14.01.04
> 独立 $X_i$ 取[[删尾与缩尾#^truncate|删尾]]$Y_i$，阈值 $c_i>0$。记 $D=\sum_i(X_i-EY_i)$。则对每个 $t>0$，
>
> $$
> P(|D|\ge t)\le\sum_i P(|X_i|\ge c_i)+t^{-2}\sum_i\operatorname{Var}Y_i.
> $$

^tail-bound

## 1. 证明

**证明：** 先去掉至少一次触尾的事件，其概率至多为尾概率和。余下原和等于删尾和。各 $Y_i$ 仍独立且有界，方差相加后用 [[Chebyshev 方差不等式#^chebyshev|Chebyshev 界]]。 $\square$ ^use-tail-bound-proof0-1

## 2. 几何与概率意义

先估计至少有一项超过截断水平的概率。若各项均未超过该水平，原和就等于截断和，此时只需估计截断和偏离其均值的概率。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 非负独立变量满足 $P(X_i\ge u)\le u^{-1}$，取 $c_i=n\log n$，触尾总概率如何？

**解：** 至多 $1/\log n$。

## 4. 反例与边界

中心是删尾均值之和。原变量无均值时写成原均值会使事件失去意义。

---

[[第 14 章 概率不等式#^entry-tail-bound|返回 §14.1.2 截尾术与Chebyshev 不等式的截尾版本]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 35–36。

> [!info]- 使用处 · 高等概率论下册
> - [[Marcinkiewicz–Zygmund 弱大数定律#^use-mz-weak-proof0-1|Marcinkiewicz–Zygmund 弱大数定律：证明用到截尾估计]]
> - [[圣彼得堡收益的典型尺度#^use-petersburg-proof0-2|圣彼得堡收益的典型尺度：证明用到截尾估计]]
> - [[Kolmogorov–Feller 大数定律#^use-kolmogorov-feller-proof0-3|Kolmogorov–Feller 大数定律：证明用到截尾界]]
