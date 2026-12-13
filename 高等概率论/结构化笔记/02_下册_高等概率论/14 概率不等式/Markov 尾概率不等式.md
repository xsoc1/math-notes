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
> 若 $t>0$，$Z\ge0$，$g$ 非负非降且 $g(t)>0$ 有限，则 $P(Z\ge t)\le Eg(Z)/g(t)$。

^markov

## 1. 证明

**证明：** 逐点有

$$
g(Z)\ge g(t)\mathbf1_{\{Z\ge t\}},
$$

积分再除。取 $Z=|X|,g(s)=s^r$ 得任意 $r>0$ 的矩界。 $\square$

## 2. 几何与概率意义

在事件 $\{Z\ge t\}$ 上，$g(Z)\ge g(t)$，因此这部分对期望的贡献至少是 $g(t)P(Z\ge t)$。其余部分非负，故可用整个期望估计这一项。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 只知 $EZ=2$，$Z\ge0$，超过或达到十的概率最多多少？

**解：** 至多 $1/5$，在十和零上按一比四分配就达到。

## 4. 反例与边界

允许负值时，取等概率正负十，均值为零却有一半概率达到十。

---

[[第 14 章 概率不等式#^entry-markov|返回 §14.1.1 Chebyshev 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 34–35。

> [!info]- 使用处 · 高等概率论下册
> - [[Chebyshev 方差不等式#^use-chebyshev-proof0-1|Chebyshev 方差不等式：证明用到Markov 不等式]]
> - [[随机符号的矩比较#^use-signs-proof0-1|随机符号的矩比较：证明用到Markov 界]]
> - [[独立正态和的 Cramér 分解定理#^use-cramer-factor-proof0-3|独立正态和的 Cramér 分解定理：证明用到Markov 不等式]]
> - [[弱大数定律与归一化#^use-weak-law-proof0-1|弱大数定律与归一化：推导用到Markov 界]]
