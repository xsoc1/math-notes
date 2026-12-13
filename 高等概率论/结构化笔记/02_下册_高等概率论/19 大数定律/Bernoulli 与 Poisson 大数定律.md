---
title: "Bernoulli 与 Poisson 大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch19]
note_type: 定理
source_volume: 下册
source_chapter: "第 19 章"
section: "19.1"
source_pages: "PDF 161–162"
reference: "§19.1.2 Markov 大数定律"
sequence: 1900103
focus: "即使各次成功概率不同，成功频率仍逼近这些概率的平均值。"
aliases: ["袁书下册 · Bernoulli 与 Poisson 大数定律"]
---

# Bernoulli 与 Poisson 大数定律

> [!note] 定理 · 19.01.03
> 独立指标 $I_j$ 成功率 $p_j$，则 $n^{-1}\sum(I_j-p_j)\to0$ 依概率。同一成功率时频率趋于 $p$。

^frequency-law

## 1. 证明

**证明：** 由[[独立变量的混合矩分解#^mixed|乘积矩]]协方差为零，每项方差 $p_j(1-p_j)\le1/4$，直接用[[Markov 大数定律#^markov-law|方差判据]]。 $\square$ ^use-frequency-law-proof0-1

## 2. 几何与概率意义

各次试验的成功概率可以不同。此时成功频率所逼近的是这些概率的算术平均值，而不是其中某一次试验的成功概率。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 奇次成功率一、偶次零的频率趋向哪里？

**解：** 均值平均趋于一半。

## 4. 反例与边界

若全用同一枚试验结果，则频率一直是同一指标，不集中到非平凡均值。

---

[[第 19 章 大数定律#^entry-frequency-law|返回 §19.1.2 Markov 大数定律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 161–162。

> [!info]- 使用处 · 高等概率论下册
> - [[经验分布函数与弱相合#^use-empirical-proof0-1|经验分布函数与弱相合：推导用到频率定律]]
