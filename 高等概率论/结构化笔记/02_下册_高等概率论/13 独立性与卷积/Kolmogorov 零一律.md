---
title: "Kolmogorov 零一律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch13]
note_type: 定理
source_volume: 下册
source_chapter: "第 13 章"
section: "13.3"
source_pages: "PDF 22–24"
reference: "§13.3.3 Kolmogorov0-1律"
sequence: 1300305
focus: "独立序列的尾事件与自身独立，故概率只能是零或一。"
aliases: ["袁书下册 · Kolmogorov 零一律"]
---

# Kolmogorov 零一律

> [!note] 定理 · 13.03.05
> 独立序列的每个[[尾代数与尾随机变量#^tail|尾事件]]概率为零或一，每个实值尾随机变量几乎必然为常数。

^kolmogorov-tail

## 1. 证明

**证明：** 对尾事件 $A$，由[[不交分组后的独立性#^groups|分组独立]]知它与任意有限前缀独立。前缀代数之并是 $\pi$ 类，由[[独立性的生成类推广#^pi-independence|生成类推广]]推到全序列，故 $A$ 与自己独立。 ^use-kolmogorov-tail-proof0-1

于是 $P(A)=P(A)^2$。实变量的有理阈值事件均取零一，取概率变为一的分界点，左右用有理数夹逼。 $\square$

## 2. 几何与概率意义

尾事件与任意有限段生成的事件都独立。把这种独立性推广到整个序列生成的 $\sigma$ 代数后，尾事件便与自身独立。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立变量级数以正概率收敛，能加强吗？

**解：** 收敛是尾事件，故几乎必然收敛。

## 4. 反例与边界

令所有 $X_n$ 都等于同一公平位，首位可从任意尾部恢复，结论失效。

---

[[第 13 章 独立性与卷积#^entry-kolmogorov-tail|返回 §13.3.3 Kolmogorov0-1律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 22–24。

> [!info]- 使用处 · 高等概率论下册
> - [[有界独立级数的逆准则#^use-bounded-series-solution1|有界独立级数的逆准则：例解用到零一律]]
> - [[重对数律的矩条件逆定理#^use-inverse-lil-proof0-1|重对数律的矩条件逆定理：证明用到尾零一律]]
