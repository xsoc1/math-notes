---
title: "Markov 尾概率不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.1"
source_pages: "PDF 34–35"
reference: "§14.1.1 Chebyshev 不等式"
sequence: 1400101
focus: "只知 $EZ=2$，$Z\\ge0$，超过或达到十的概率最多多少？"
aliases: ["袁书下册 · Markov 尾概率不等式"]
---

# Markov 尾概率不等式

> [!note] 定理 · 14.01.01
> 设 $Z$ 为实随机变量，$g$ 在实轴上非负、非降。若 $0<g(t)<\infty$，则 $P(Z\ge t)\le Eg(Z)/g(t)$。

^markov

## 1. 证明

**证明：** 逐点有

$$
g(Z)\ge g(t)\mathbf1_{\{Z\ge t\}},
$$

积分再除以 $g(t)$ 即得。若 $Z\ge0$，只需 $g$ 在 $[0,\infty)$ 上非负非降且 $0<g(t)<\infty$。取 $Z=|X|,g(s)=s^r$ 即得任意 $r>0$、$t>0$ 的矩界。 $\square$

## 2. 几何与概率意义

在事件 $\{Z\ge t\}$ 上，$g(Z)\ge g(t)$，因此这部分对期望的贡献至少是 $g(t)P(Z\ge t)$。其余部分非负，故可用整个期望估计这一项。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 只知 $EZ=2$，$Z\ge0$，超过或达到十的概率最多多少？

**解：** 至多 $1/5$，在十和零上按一比四分配就达到。

## 4. 反例与边界

特例 $P(Z\ge t)\le EZ/t$（$t>0$）需要 $Z\ge0$。若 $Z$ 等概率取正负十，均值为零却有一半概率达到十。此时 $g(s)=s$ 在负半轴取负值，不能用它估计尾概率。

---

[[第 14 章 概率不等式#^entry-markov|返回 §14.1.1 Chebyshev 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 34–35。

> [!info]- 使用处 · 高等概率论下册
> - [[Chebyshev 方差不等式#^use-chebyshev-proof0-1|Chebyshev 方差不等式：证明用到Markov 不等式]]
> - [[随机符号的矩比较#^use-signs-proof0-1|随机符号的矩比较：证明用到Markov 界]]
> - [[独立正态和的 Cramér 分解定理#^use-cramer-factor-proof0-3|独立正态和的 Cramér 分解定理：证明用到Markov 不等式]]
> - [[弱大数定律与归一化#^use-weak-law-proof0-1|弱大数定律与归一化：推导用到Markov 界]]
