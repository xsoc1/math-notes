---
title: "Hoffmann–Jørgensen 尾递推"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.4"
source_pages: "PDF 61–63"
reference: "§14.4.5 Hoffmann-Jørgensen 不等式"
sequence: 1400406
focus: "远距离越界分解成一次大跳或两次分离的偏移。"
aliases: ["袁书下册 · Hoffmann–Jørgensen 尾递推"]
---

# Hoffmann–Jørgensen 尾递推

> [!note] 定理 · 14.04.06
> 设 $X_1,\ldots,X_n$ 相互独立，记 $S_k=\sum_{j=1}^k X_j$。分别记部分和与单项的绝对值的最大值为
>
> $$
> M=\max_{k\le n}|S_k|,L=\max_{k\le n}|X_k|.
> $$
>
> 对 $x,y>0$，$P(M>3x+y)\le P(M>x)^2+P(L>y)$。

^hoffmann

## 1. 证明

**证明：** 除掉大步事件后，首次过 $x$ 时至多走到 $x+y$，故还需后续增量的最大模超过 $2x$。对固定首次时刻 $k$，后者与首次事件[[不交分组后的独立性#^groups|独立]]，且其无条件概率至多 $P(M>x)$，因为 $|S_j-S_k|\le2M$。对不交首次事件求和。 $\square$ ^use-hoffmann-proof0-1

## 2. 几何与概率意义

远距离越界分解成一次大跳或两次分离的偏移。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若每步至多一且 $P(M>2)\le1/5$，能给出什么？

**解：** 取 $x=2,y=1$ 得 $P(M>7)\le1/25$。

## 4. 反例与边界

不能删去大跳项。一步以小概率 $p$ 跳至十，其余为零，取 $x=y=1$ 将要求 $p\le p^2$。

---

[[第 14 章 概率不等式#^entry-hoffmann|返回 §14.4.5 Hoffmann-Jørgensen 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 61–63。
