---
title: "Kolmogorov 最大不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.4"
source_pages: "PDF 56–59"
reference: "§14.4.3 Kolmogorov 最大不等式"
sequence: 1400403
focus: "越界时累积的二阶能量在平均意义下不会被未来抵消。"
aliases: ["袁书下册 · Kolmogorov 最大不等式"]
---

# Kolmogorov 最大不等式

> [!note] 定理 · 14.04.03
> 设 $X_1,\ldots,X_n$ 相互独立，均值为零且平方可积。记 $S_k=\sum_{j=1}^k X_j$，则
>
> $$
> P(\max_{k\le n}|S_k|\ge t)\le t^{-2}\sum EX_k^2,
> $$
>
> $t>0$。

^kolmogorov-max

## 1. 证明

**证明：** 按首次越界分成 $A_k$。展开 $E[S_n^2;A_k]$，由[[不交分组后的独立性#^groups|分组独立]]混合项为 $2E[S_k;A_k]E[S_n-S_k]=0$，尾平方非负，故至少为 $t^2P(A_k)$。求和后用方差可加。 $\square$ ^use-kolmogorov-max-proof0-1

## 2. 几何与概率意义

越界时累积的二阶能量在平均意义下不会被未来抵消。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立公平步走一百步，途中距原点至少二十的概率？

**解：** 至多 $100/400=1/4$。

## 4. 反例与边界

只两两不相关不能直接作此证明，首次越界涉及整个过去，不是单个线性项。

---

[[第 14 章 概率不等式#^entry-kolmogorov-max|返回 §14.4.3 Kolmogorov 最大不等式]] · [[下册问题索引#5. 如何从方差估计走到路径结论？|问题 5]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 56–59。

> [!info]- 使用处 · 高等概率论下册
> - [[Kolmogorov 反向最大估计#^use-reverse-max-meaning1|Kolmogorov 反向最大估计：解释用到正向估计]]
> - [[Hájek–Rényi 不等式#^use-hajek-renyi-proof0-1|Hájek–Rényi 不等式：证明用到首次越界的平方估计]]
> - [[Kolmogorov 收敛准则#^use-variance-series-proof0-1|Kolmogorov 收敛准则：证明用到最大不等式]]
