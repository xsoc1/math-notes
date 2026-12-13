---
title: "Kolmogorov–Feller 大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch19]
note_type: 定理
source_volume: 下册
source_chapter: "第 19 章"
section: "19.3"
source_pages: "PDF 180–183"
reference: "§19.3.4 Kolmogorov-Feller 大数定律"
sequence: 1900305
focus: "只要求尺度附近的大跳稀少，均值可不存在。"
aliases: ["袁书下册 · Kolmogorov–Feller 大数定律"]
---

# Kolmogorov–Feller 大数定律

> [!note] 定理 · 19.03.05
> 设 $X_1,X_2,\ldots$ 相互独立，均与 $X$ 同分布，记 $S_n=\sum_{k=1}^n X_k$。则 $S_n/n-E[X;|X|<n]\to0$ 依概率的充要条件是 $nP(|X|\ge n)\to0$。

^kolmogorov-feller

## 1. 证明

**证明：** 对 $t\ge1$，令 $k=\lfloor t\rfloor$。由 $tP(|X|>t)\le(k+1)P(|X|\ge k)$ 知尾条件蕴含 $tP(|X|>t)\to0$。故由分层积分和平均值收敛得

$$
n^{-1}E[X^2;|X|<n]\le(2/n)\int_0^n tP(|X|>t)dt\to0,
$$

用[[截尾 Chebyshev 不等式#^tail-bound|截尾界]]，取 $c_i=n$、$t=\varepsilon n$，所求偏差概率至多为 $nP(|X|\ge n)+E[X^2;|X|<n]/(\varepsilon^2 n)$，故趋于零。必要性取[[独立副本与对称化#^symmetrize|独立副本差]]消去中心，对差序列用[[独立序列的经典退化准则#^degeneracy|退化准则]]和[[行独立阵列与最大项#^array-max|最大项判据]]，得 $nP(|X-X'|>n/3)\to0$。 ^use-kolmogorov-feller-proof0-3

在 $|X|\ge n,|X'|\le n/2$ 上必超限，独立且第二事件概率趋一。 $\square$

## 2. 几何与概率意义

只要求尺度附近的大跳稀少，均值可不存在。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若 $X\stackrel{d}{=}-X$ 且对充分大的 $t$ 有 $P(|X|>t)=1/(t\log t)$，则 $S_n/n$ 是否依概率收敛？

**解：** $nP(|X|\ge n)\le nP(|X|>n-1)\to0$。由整个分布关于零对称，删尾均值为零，故 $S_n/n$ 依概率趋于零。另一方面，$\int_e^\infty dt/(t\log t)=\infty$，所以 $E|X|=\infty$。

## 4. 反例与边界

标准 Cauchy 尾为常数倍 $1/t$，平均不集中。

---

[[第 19 章 大数定律#^entry-kolmogorov-feller|返回 §19.3.4 Kolmogorov-Feller 大数定律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 180–183。
