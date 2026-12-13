---
title: "Marcinkiewicz–Zygmund 弱大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch19]
note_type: 定理
source_volume: 下册
source_chapter: "第 19 章"
section: "19.1"
source_pages: "PDF 164–167"
reference: "§19.1.5 Marcinkiewicz-Zygmund 大数定律"
sequence: 1900106
focus: "截断长度选到 $b^p=n$ 正好抵消项数。"
aliases: ["袁书下册 · Marcinkiewicz–Zygmund 弱大数定律"]
---

# Marcinkiewicz–Zygmund 弱大数定律

> [!note] 定理 · 19.01.06
> 设 $X_1,X_2,\ldots$ 相互独立，均与 $X$ 同分布，记 $S_n=\sum_{k=1}^n X_k$。设 $0<p<2$ 且 $E|X|^p<\infty$。当 $0<p<1$ 时，$a$ 可取任意固定实数；当 $1\le p<2$ 时，取 $a=EX$。则 $(S_n-na)/n^{1/p}\to0$ 依概率。

^mz-weak

## 1. 证明

**证明：** 令 $b=n^{1/p}$，按[[截尾 Chebyshev 不等式#^tail-bound|截尾估计]]处理。触尾项 $nP(|X|\ge b)\to0$ 由[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/有限矩与尾概率#^moment|有限矩尾界]]。由 $b^p=n$，删尾和的方差除以 $b^2$ 至多为 $E[|X|^p(|X|/b)^{2-p};|X|<b]$，被积函数逐点趋零且由 $|X|^p$ 控制。 ^use-mz-weak-proof0-1

记 $m_b=E[X;|X|<b]$。以上估计给出 $(S_n-nm_b)/b$ 依概率趋零。若 $1\le p<2$，则 $n|m_b-EX|/b\le E[|X|^p;|X|\ge b]\to0$。若 $0<p<1$，则
$$
\frac{n|m_b|}{b}
\le E[|X|^p(|X|/b)^{1-p};|X|<b]\to0
$$
仍由控制收敛定理得到。这就证明了 $a=0$ 的情形。对任意固定实数 $a$，还有 $na/b=a n^{1-1/p}\to0$，故结论不变。 $\square$

## 2. 几何与概率意义

截断长度选到 $b^p=n$ 正好抵消项数。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若 $p=1/2$，应除什么？

**解：** 除 $n^2$，无需均值。

## 4. 反例与边界

端点二不成立，标准正态和除以 $\sqrt n$ 仍为标准正态。

---

[[第 19 章 大数定律#^entry-mz-weak|返回 §19.1.5 Marcinkiewicz-Zygmund 大数定律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 164–167。

> [!info]- 使用处 · 高等概率论下册
> - [[Marcinkiewicz–Zygmund 强大数定律#^use-mz-strong-meaning1|Marcinkiewicz–Zygmund 强大数定律：解释用到弱律]]
