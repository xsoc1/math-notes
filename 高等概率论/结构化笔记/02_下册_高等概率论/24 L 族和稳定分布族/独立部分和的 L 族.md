---
title: "独立部分和的 L 族"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch24]
note_type: 定义
source_volume: 下册
source_chapter: "第 24 章"
section: "24.1"
source_pages: "PDF 308–309"
reference: "§24.1.1 问题的提出"
sequence: 2400101
focus: "利用前段部分和与后续增量的独立性，确定极限分布的分解。"
aliases: ["袁书下册 · 独立部分和的 L 族"]
---

# 独立部分和的 L 族

> [!note] 定义 · 24.01.01
> 若独立序列的部分和满足 $S_n/b_n-a_n\Rightarrow F$，$b_n>0$，且 $(X_k/b_n)_{k\le n}$ 满足[[无穷小阵列#^infinitesimal|无穷小条件]]，称 $F$ 属于 $\mathcal L$ 族。

^class-l

## 1. 判定与推导

每一行只能重用同一个序列的前缀。视为阵列，由%%依据%%[[无穷小独立和的普遍极限定理#^universal-limit|普遍极限定理]]知这样的极限必无穷可分。若极限非退化，则至少有一项不恒为零；对这项用无穷小条件得 $b_n\to\infty$。 ^use-class-l-proof0-1

## 2. 几何与概率意义

把较长的部分和拆成较短的部分和与后续增量。这两部分相互独立，分别归一化以后便能看出极限分布的分解方式。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 标准正态属于此类吗？

**解：** 用独立公平符号及 $b_n=\sqrt n$，由[[Lindeberg–Lévy 中心极限定理#^iid-clt|同律中心极限定理]]即得。 ^use-class-l-solution1

## 4. 反例与边界

逐行重新抽出的 Bernoulli$(1/n)$ 阵列不能直接作此定义的见证，第一列的分布随行改变，不能靠缩放固定变量得到。

---

[[第 24 章 L 族和稳定分布族#^entry-class-l|返回 §24.1.1 问题的提出]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 308–309。

> [!info]- 使用处 · 高等概率论下册
> - [[非退化部分和的尺度比#^ratio|非退化部分和的尺度比：陈述用到L 族定义]]
> - [[L 族的自分解刻画#^selfdecomposition|L 族的自分解刻画：陈述用到L 族]]
> - [[同律部分和的吸引场#^use-attraction-proof0-2|同律部分和的吸引场：推导用到L 族]]
