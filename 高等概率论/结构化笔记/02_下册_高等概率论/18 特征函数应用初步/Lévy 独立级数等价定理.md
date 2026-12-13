---
title: "Lévy 独立级数等价定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch18]
note_type: 定理
source_volume: 下册
source_chapter: "第 18 章"
section: "18.1"
source_pages: "PDF 145–147"
reference: "§18.1.1 Lévy 等价定理"
sequence: 1800101
focus: "利用独立性，由部分和的特征函数确定增量的特征函数。"
aliases: ["袁书下册 · Lévy 独立级数等价定理"]
---

# Lévy 独立级数等价定理

> [!note] 定理 · 18.01.01
> 相互独立的实随机变量部分和 $S_n$ 的几乎必然收敛、依概率收敛、依分布收敛及特征函数逐点收敛到零点连续函数四者等价。

^levy-series

## 1. 证明

**证明：** 前两步由通常收敛关系，后两种分布判据由[[Lévy 连续性定理#^continuity-cf|连续性定理]]。反向取 $m>n$，在极限函数非零的原点小区间，尾和的特征函数为[[特征函数的乘法与缩放#^product-cf|商]]$\phi_m/\phi_n\to1$。 ^use-levy-series-proof0-1

对任意两列指标用[[特征函数的积分与截断二阶矩#^frequency-window|积分比较]]与有界收敛，得尾和依概率趋零。故充分靠后的任意区间和超过 $\epsilon$ 的概率至多 $\delta$。用 [[Ottaviani 最大不等式#^ottaviani|Ottaviani 界]]控制从 $n$ 起的最大偏差超过 $2\epsilon$ 的概率至多 $\delta/(1-\delta)$，先让右端点趋无穷。 ^use-levy-series-proof0-2

尾部直径超过 $4\epsilon$ 的概率不超过此界；令 $\delta\downarrow0$ 再取可列阈值即得几乎必然 Cauchy。 $\square$

## 2. 几何与概率意义

两个部分和之间的增量与较早的部分和独立。因此在分母非零处，两个部分和的特征函数之商就是增量的特征函数。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立高斯级数各项均值零、方差 $2^{-k}$ 是否收敛？

**解：** 部分和特征函数趋于标准正态的，故几乎必然收敛。

## 4. 反例与边界

独立公平符号本身同律却非依概率 Cauchy；它们并非独立增量的部分和。

---

[[第 18 章 特征函数应用初步#^entry-levy-series|返回 §18.1.1 Lévy 等价定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 145–147。

> [!info]- 使用处 · 高等概率论下册
> - [[Kolmogorov 收敛准则#^use-variance-series-proof0-1|Kolmogorov 收敛准则：证明用到Lévy 等价定理]]
