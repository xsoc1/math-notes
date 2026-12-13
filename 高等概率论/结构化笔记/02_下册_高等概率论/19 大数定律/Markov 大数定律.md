---
title: "Markov 大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch19]
note_type: 定理
source_volume: 下册
source_chapter: "第 19 章"
section: "19.1"
source_pages: "PDF 161–162"
reference: "§19.1.2 Markov 大数定律"
sequence: 1900102
focus: "各项即使不正交，只要向量和的长度比归一化尺度增长得慢，平均后的波动仍然会消失。"
aliases: ["袁书下册 · Markov 大数定律"]
---

# Markov 大数定律

> [!note] 定理 · 19.01.02
> 记 $S_n=\sum_{i\le n}X_i$，$b_n>0$。若 $X_i$ 方差有限且
>
> $$
> \operatorname{Var}(S_n)/b_n^2\to0,
> $$
>
> 则 $(S_n-ES_n)/b_n\to0$ 依概率。

^markov-law

## 1. 证明

**证明：** 由 [[Chebyshev 方差不等式#^chebyshev|Chebyshev 不等式]]，超过任意固定 $\epsilon>0$ 的概率不超过该比值除以 $\epsilon^2$。这里没有使用独立性。 ^use-markov-law-proof0-1

把 $X_i-EX_i$ 看作向量，方差可按[[协方差与不相关#^covariance|协方差]]展开为 ^use-markov-law-proof0-2

$$
\operatorname{Var} S_n=\sum_i\operatorname{Var}X_i+2\sum_{i<j}\operatorname{Cov}(X_i,X_j).
$$

只需整个右端比 $b_n^2$ 低阶。 $\square$

## 2. 几何与概率意义

即使不同项的协方差不为零，只要部分和的方差与 $n^2$ 之比趋于零，样本平均与其期望之间的差仍依概率趋于零。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 两两[[协方差与不相关#^covariance|不相关]]、方差至多 $C$ 时取 $b_n=n$ 如何？

^example-markov-law

**解：** 总方差至多 $Cn$，比值至多 $C/n$。

## 4. 反例与边界

反向不成立：令 $S_n$ 以总概率 $1/n^2$ 等分取 $\pm n^2$，否则零，取差为增量。均值零且 $S_n/n$ 依概率趋零，方差比恒一。

---

[[第 19 章 大数定律#^entry-markov-law|返回 §19.1.2 Markov 大数定律]] · [[下册问题索引#5. 如何从方差估计走到路径结论？|问题 5]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 161–162。

讲义对照：[[从正交到独立_Hilbert空间中的概率论#^neighbor|相邻项有关的平均]]。

> [!info]- 使用处 · 高等概率论下册
> - [[Bernoulli 与 Poisson 大数定律#^use-frequency-law-proof0-1|Bernoulli 与 Poisson 大数定律：证明用到方差判据]]
> - [[Bernstein–Khinchin 大数定律#^use-bernstein-law-proof0-3|Bernstein–Khinchin 大数定律：证明用到Markov 大数律]]
