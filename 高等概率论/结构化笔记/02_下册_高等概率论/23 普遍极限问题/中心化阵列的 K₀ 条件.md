---
title: "中心化阵列的 K₀ 条件"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch23]
note_type: 定义
source_volume: 下册
source_chapter: "第 23 章"
section: "23.2"
source_pages: "PDF 271–272"
reference: "§23.2.1 条件 K₀"
sequence: 2300201
focus: "整行总方差有共同上界，且各行最大的单项方差趋于零。"
aliases: ["袁书下册 · 中心化阵列的 K₀ 条件"]
---

# 中心化阵列的 K₀ 条件

> [!note] 定义 · 23.02.01
> 行独立的 $X_{nk}$ 满足 $EX_{nk}=0$，$v_{nk}=EX_{nk}^2$，$\sup_n\sum_k v_{nk}<\infty$ 且 $\max_k v_{nk}\to0$，称满足 $K_0$ 条件。

^k-zero

## 1. 判定与推导

由 %%依据%%[[Chebyshev 方差不等式#^chebyshev|Chebyshev 不等式]]单项越过任一固定门槛的最大概率趋零。由独立性行和方差为方差和，故各行和的律胎紧。 ^use-k-zero-proof0-1

## 2. 几何与概率意义

总方差有共同上界，同时每行最大的单项方差趋于零。这两个条件分别控制整行的波动和单项对波动的贡献。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 中心化的 $n$ 个独立 Bernoulli$(1/n)$ 满足吗？

**解：** 单项方差至多 $1/n$，总量至多一，满足。

## 4. 反例与边界

同样的成功率若单次奖金额改为 $\sqrt n$ 再中心化，单项虽依概率趋零，方差却趋一。

---

[[第 23 章 普遍极限问题#^entry-k-zero|返回 §23.2.1 条件 K₀]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 271–272。

> [!info]- 使用处 · 高等概率论下册
> - [[普遍极限问题的两个方向#^use-universal-proof0-1|普遍极限问题的两个方向：推导用到方差条件]]
> - [[方差测度的对数逼近#^log-expansion|方差测度的对数逼近：陈述用到K₀ 条件]]
> - [[中心化有界方差阵列的极限#^centered-limit|中心化有界方差阵列的极限：陈述用到K₀ 阵列]]
> - [[非中心化有界方差阵列的极限#^use-noncentered-limit-proof0-1|非中心化有界方差阵列的极限：证明用到方差界]]
