---
title: "Rosenthal 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.3"
source_pages: "PDF 51–54"
reference: "§14.3.2 Rosenthal 不等式"
sequence: 1400303
focus: "高阶矩有两种来源：少数大跳各自的贡献，以及许多小波动合在一起的贡献。"
aliases: ["袁书下册 · Rosenthal 不等式"]
---

# Rosenthal 不等式

> [!note] 定理 · 14.03.03
> 设 $p>2$，$X_1,\ldots,X_n$ 相互独立，均值为零且 $p$ 阶绝对矩有限。下式中双边估计的常数只依赖于 $p$：
>
> $$
> E|\sum X_i|^p\asymp_p \sum E|X_i|^p+(\sum EX_i^2)^{p/2},
> $$
>
> 其中各项的求和范围均为 $1\le i\le n$。

^rosenthal

## 1. 证明

**证明：** 用[[Marcinkiewicz–Zygmund 矩不等式#^mz-moment|平方函数比较]]化为 $T=\sum Y_i,Y_i=X_i^2,q=p/2$ 的 $q$ 阶矩。下界由凸性和 $T^q\ge\sum Y_i^q$。 ^use-rosenthal-proof0-1

上界把 $T^q$ 写成 $\sum Y_iT^{q-1}$，对 $Y_i+(T-Y_i)$ 用[[幂和的 cᵣ 不等式#^power-sum|幂和界]]和独立性，得 ^use-rosenthal-proof0-2

$$
M=ET^q\le C_q(\sum EY_i^q+ET\cdot M^{1-1/q}).
$$

若 $C_q\sum EY_i^q$ 不足 $M/2$，移项除幂即得 $M\le(2C_q ET)^q$。 $\square$

## 2. 几何与概率意义

高阶矩有两种来源：少数大跳各自的贡献，以及许多小波动合在一起的贡献。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 方差一且四阶矩一致有界时四阶矩量级？

**解：** 两项分别为 $O(n)$ 与 $n^2$。

## 4. 反例与边界

只保留方差项不够：单项以总概率 $1/N$ 等分取 $\pm\sqrt N$，余为零，方差一而高阶矩发散到无穷。

---

[[第 14 章 概率不等式#^entry-rosenthal|返回 §14.3.2 Rosenthal 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 51–54。
