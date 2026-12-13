---
title: "Ottaviani 最大不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.4"
source_pages: "PDF 55–56"
reference: "§14.4.2 Ottaviani 不等式"
sequence: 1400402
focus: "从一次终点估计控制整段路径。"
aliases: ["袁书下册 · Ottaviani 最大不等式"]
---

# Ottaviani 最大不等式

> [!note] 定理 · 14.04.02
> 设 $X_1,\ldots,X_n$ 相互独立，记 $S_k=\sum_{j=1}^k X_j$。若
>
> $$
> \min_{k\le n}P(|S_n-S_k|\le b)\ge a>0,
> $$
>
> 则 $aP(\max|S_k|>b+c)\le P(|S_n|>c)$，$b,c>0$。

^ottaviani

## 1. 证明

**证明：** 令 $A_k$ 为首次越过 $b+c$ 的事件。它只依赖前 $k$ 步，与尾和独立。由[[不交分组后的独立性#^groups|分组独立]]在各 $A_k$ 上至少保留比例 $a$ 的小尾增量样本；三角不等式保证它们全落入终点事件。 $\square$ ^use-ottaviani-proof0-1

## 2. 几何与概率意义

从一次终点估计控制整段路径。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若各尾和超过 $\epsilon$ 的概率至多 $\delta<1$ 呢？

**解：** 取 $b=c=\epsilon$，系数为 $1-\delta$。

## 4. 反例与边界

若后半程必然抵消，最小保留率可为零，不能除以它。

---

[[第 14 章 概率不等式#^entry-ottaviani|返回 §14.4.2 Ottaviani 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 55–56。

> [!info]- 使用处 · 高等概率论下册
> - [[Lévy 独立级数等价定理#^use-levy-series-proof0-2|Lévy 独立级数等价定理：证明用到Ottaviani 界]]
