---
title: "Bernstein–Khinchin 大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch19]
note_type: 定理
source_volume: 下册
source_chapter: "第 19 章"
section: "19.1"
source_pages: "PDF 162–163"
reference: "§19.1.3 Bernstein-Khinchin 大数定律"
sequence: 1900104
focus: "把协方差矩阵按与主对角线的距离分层，同一层描述同一时间间隔的依赖。"
aliases: ["袁书下册 · Bernstein–Khinchin 大数定律"]
---

# Bernstein–Khinchin 大数定律

> [!note] 定理 · 19.01.04
> 设 $b_n>0$，$S_n$ 为前 $n$ 项和。若
>
> $$
> \sum_{i\le n}\operatorname{Var}X_i=o(b_n^2),
> $$
>
> 且 $i<j$ 时
>
> $$
> \operatorname{Cov}(X_i,X_j)\le c_{j-i}a_i a_j,
> $$
>
> $c_h,a_i\ge0$，$(\sum_{h<n}c_h)\sum_{i\le n}a_i^2=o(b_n^2)$（从 $h=1$ 起），则中心化弱律成立。

^bernstein-law

## 1. 证明

**证明：** 按距离 $h$ 重排交叉和。由 $2a_i a_{i+h}\le a_i^2+a_{i+h}^2$，固定距离的协方差和至多 $c_h\sum a_i^2$，把各层相加，交叉项至多为

$$
2(\sum_{h<n}c_h)\sum_{i\le n}a_i^2,
$$

再用 [[Markov 大数定律#^markov-law|Markov 大数律]]。 $\square$ ^use-bernstein-law-proof0-3

## 2. 几何与概率意义

部分和的方差等于协方差矩阵全部元素之和。按两个指标的距离分组，就能分别估计相邻项与相距较远的项对方差的贡献。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取 $b_n=n$，单位方差且仅相邻相关时如何？

**解：** 取 $a_i=1,c_1=1$，其余零，总成本 $O(n)$。

## 4. 反例与边界

取 $b_n=n$，若所有项都等于同一公平符号，则每条副对角线都贡献，平均不集中。

---

[[第 19 章 大数定律#^entry-bernstein-law|返回 §19.1.3 Bernstein-Khinchin 大数定律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 162–163。
