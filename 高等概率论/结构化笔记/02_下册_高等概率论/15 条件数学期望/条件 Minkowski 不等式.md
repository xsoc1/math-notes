---
title: "条件 Minkowski 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch15]
note_type: 定理
source_volume: 下册
source_chapter: "第 15 章"
section: "15.2"
source_pages: "PDF 70–72"
reference: "§15.2.2 条件不等式"
sequence: 1500207
focus: "分组后的条件长度仍满足三角关系。"
aliases: ["袁书下册 · 条件 Minkowski 不等式"]
---

# 条件 Minkowski 不等式

> [!note] 定理 · 15.02.07
> 令
>
> $$
> N_p(X)=(E_{\mathcal G}|X|^p)^{1/p},
> $$
>
> 则 $N_p(X+Y)\le N_p(X)+N_p(Y)$，$X,Y\in L^p,\ p\ge1$。

^cond-minkowski

## 1. 证明

**证明：** 一阶用保序。其余令 $T=X+Y$，在 $|T|^p\le(|X|+|Y|)|T|^{p-1}$ 两项上用[[条件 Hölder 不等式#^cond-holder|条件 Hölder]]，得到公因子 $N_p(T)^{p-1}$，在正值集约去；零值集自动成立。 $\square$ ^use-cond-minkowski-proof0-1

## 2. 几何与概率意义

把通常的 $p$ 阶矩换成条件矩后，所得的长度是随机变量。三角不等式在同一份可用信息下几乎处处成立。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若 $Y=2X$ 是否取等号？

**解：** 两边都是 $3N_p(X)$。

## 4. 反例与边界

平凡信息下不交半区间指标在 $p<1$ 时左一右 $2^{1-1/p}<1$。

---

[[第 15 章 条件数学期望#^entry-cond-minkowski|返回 §15.2.2 条件不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 70–72。
