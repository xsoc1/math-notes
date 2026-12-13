---
title: "Lévy 部分和最大不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.2"
source_pages: "PDF 40–41"
reference: "§14.2.2 Lévy 不等式"
sequence: 1400202
focus: "每次越界都有至少一半机会在同侧结束。"
aliases: ["袁书下册 · Lévy 部分和最大不等式"]
---

# Lévy 部分和最大不等式

> [!note] 定理 · 14.02.02
> 设 $X_1,\ldots,X_n$ 相互独立，记 $S_k=\sum_{j=1}^k X_j$。取 $m_k$ 为 $S_k-S_n$ 的任一中位数。对 $t>0$，
>
> $$
> P(\max_{k\le n}|S_k-m_k|\ge t)\le2P(|S_n|\ge t).
> $$

^levy-max

## 1. 证明

**证明：** 按第一次越界的时刻和符号划分。向上越界后只要 $S_k-S_n\le m_k$ 即保证 $S_n\ge t$，向下反之。由[[不交分组后的独立性#^groups|分组独立]]及[[下中位数#^median|中位数性质]]，各块至少一半质量保留，求和。 $\square$ ^use-levy-max-proof0-1

## 2. 几何与概率意义

每次越界都有至少一半机会在同侧结束。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立对称增量怎样简化？

**解：** 尾和对称，取 $m_k=0$。

## 4. 反例与边界

任意独立增量不能都去掉修正，取确定步长 $1,-1$，终点为零。

---

[[第 14 章 概率不等式#^entry-levy-max|返回 §14.2.2 Lévy 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 40–41。
