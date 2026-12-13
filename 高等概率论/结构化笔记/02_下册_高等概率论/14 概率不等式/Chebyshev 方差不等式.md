---
title: "Chebyshev 方差不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.1"
source_pages: "PDF 34–35"
reference: "§14.1.1 Chebyshev 不等式"
sequence: 1400102
focus: "离均值远的点消耗更多方差。"
aliases: ["袁书下册 · Chebyshev 方差不等式"]
---

# Chebyshev 方差不等式

> [!note] 定理 · 14.01.02
> 若 $X$ 方差有限，则对 $t>0$，
>
> $$
> P(|X-EX|\ge t)\le\operatorname{Var}X/t^2.
> $$

^chebyshev

## 1. 证明

**证明：** 对 $(X-EX)^2$ 在阈值 $t^2$ 使用 [[Markov 尾概率不等式#^markov|Markov 不等式]]。只需均方偏差，不需密度或独立性。 $\square$ ^use-chebyshev-proof0-1

## 2. 几何与概率意义

在偏离均值至少 $t>0$ 的事件上，平方偏差至少为 $t^2$。因此该事件的概率乘以 $t^2$ 不超过方差。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 标准差为三时偏离至少九的比例至多多少？

**解：** 代入得 $1/9$。

## 4. 反例与边界

均值不能任意换成零。常值十的方差为零而绝对值超过一的概率为一。

---

[[第 14 章 概率不等式#^entry-chebyshev|返回 §14.1.1 Chebyshev 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 34–35。

> [!info]- 使用处 · 高等概率论下册
> - [[Borel–Cantelli 第二引理#^use-bc-two-proof0-2|Borel–Cantelli 第二引理：证明用到Chebyshev 不等式]]
> - [[截尾 Chebyshev 不等式#^use-tail-bound-proof0-1|截尾 Chebyshev 不等式：证明用到Chebyshev 界]]
> - [[Markov 大数定律#^use-markov-law-proof0-1|Markov 大数定律：证明用到Chebyshev 不等式]]
> - [[阵列弱律的截断三条件#^use-truncation-test-proof0-1|阵列弱律的截断三条件：证明用到方差界]]
> - [[子序列夹逼与发生次数强律#^use-subsequence-proof0-1|子序列夹逼与发生次数强律：证明用到Chebyshev 界]]
> - [[直方图与移动窗估计#^use-histogram-proof0-1|直方图与移动窗估计：推导用到方差界]]
> - [[中心化阵列的 K₀ 条件#^use-k-zero-proof0-1|中心化阵列的 K₀ 条件：推导用到Chebyshev 不等式]]
> - [[有界小增量的指数上下界#^use-exponential-proof2-1|有界小增量的指数上下界：证明用到方差界]]
