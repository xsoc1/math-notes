---
title: "Kolmogorov 反向最大估计"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.4"
source_pages: "PDF 56–59"
reference: "§14.4.3 Kolmogorov 最大不等式"
sequence: 1400404
focus: "用部分和始终未越界的概率估计总方差的上界。"
aliases: ["袁书下册 · Kolmogorov 反向最大估计"]
---

# Kolmogorov 反向最大估计

> [!note] 定理 · 14.04.04
> 设 $X_1,\ldots,X_n$ 相互独立，且对每个 $k$ 都有 $EX_k=0$ 和 $|X_k|\le c$。记 $S_k=\sum_{j=1}^k X_j$。给定 $t>0$，设 $q=P(\max_{k\le n}|S_k|\ge t)<1$。则 $\sum EX_k^2\le(t+c)^2/(1-q)$。

^reverse-max

## 1. 证明

**证明：** 累加只在前一步尚未越界时才加入的增量。各项交叉积因较晚一步独立且均值为零而消失，故停下的和的二阶矩为 $\sum EX_k^2 P(\max_{j<k}|S_j|<t)$，至少是总方差乘 $1-q$。停下时至多超出 $c$，得上界。 $\square$

## 2. 几何与概率意义

与[[Kolmogorov 最大不等式#^kolmogorov-max|正向估计]]相反，这里用所有部分和都留在区间 $(-t,t)$ 内的概率给出总方差的上界。 ^use-reverse-max-meaning1

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 无限有界步长和的最大值以正概率有界时呢？

**解：** 取统一的 $t$ 使留存概率正，总方差有限。

## 4. 反例与边界

去掉步长界，让第 $k$ 项以概率 $2^{-k}$ 取等可能 $\pm2^k$，否则零；几乎必然仅有限次跳动，总方差却无限。

---

[[第 14 章 概率不等式#^entry-reverse-max|返回 §14.4.3 Kolmogorov 最大不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 56–59。

> [!info]- 使用处 · 高等概率论下册
> - [[有界独立级数的逆准则#^use-bounded-series-proof0-1|有界独立级数的逆准则：证明用到反向最大估计]]
