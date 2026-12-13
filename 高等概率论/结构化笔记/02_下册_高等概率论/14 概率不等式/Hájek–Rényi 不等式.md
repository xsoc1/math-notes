---
title: "Hájek–Rényi 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.4"
source_pages: "PDF 59–61"
reference: "§14.4.4 Hájek-Rényi 不等式"
sequence: 1400405
focus: "允许边界随时间向外张开。"
aliases: ["袁书下册 · Hájek–Rényi 不等式"]
---

# Hájek–Rényi 不等式

> [!note] 定理 · 14.04.05
> 设 $X_1,\ldots,X_n$ 相互独立，均值为零且平方可积。记 $S_k=\sum_{j=1}^k X_j$。若 $c_1\ge\cdots\ge c_n\ge0$，则
>
> $$
> P(\max c_k|S_k|\ge t)\le t^{-2}\sum c_k^2EX_k^2,
> $$
>
> $t>0$。

^hajek-renyi

## 1. 证明

**证明：** 令 $A_k=\{c_k|S_k|\ge t\}\cap\bigcap_{i<k}\{c_i|S_i|<t\}$。当 $c_k=0$ 时，$A_k$ 为空。按[[Kolmogorov 最大不等式#^kolmogorov-max|首次越界的平方估计]]对每个 $j$ 有 ^use-hajek-renyi-proof0-1

$$
\sum_{k\le j}E[S_k^2;A_k]\le ES_j^2.
$$

乘 $c_j^2-c_{j+1}^2\ge0$（置 $c_{n+1}=0$）对 $j$ 求和。左边为 $\sum_{k=1}^n c_k^2 E[S_k^2;A_k]\ge t^2\sum_{k=1}^nP(A_k)$，右边代入 $ES_j^2=\sum_{k=1}^j EX_k^2$，交换有限和即得。 $\square$

## 2. 几何与概率意义

允许边界随时间向外张开。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取 $c_k=1/k$ 时控制什么？

**解：** 所有前缀平均的最大绝对值。

## 4. 反例与边界

权重递增时取 $X_1$ 为公平符号、第二步零，权重一和三，阈值二，左一右仅四分之一。

---

[[第 14 章 概率不等式#^entry-hajek-renyi|返回 §14.4.4 Hájek-Rényi 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 59–61。
