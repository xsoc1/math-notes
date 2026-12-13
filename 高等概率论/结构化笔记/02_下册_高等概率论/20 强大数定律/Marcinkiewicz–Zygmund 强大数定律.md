---
title: "Marcinkiewicz–Zygmund 强大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch20]
note_type: 定理
source_volume: 下册
source_chapter: "第 20 章"
section: "20.2"
source_pages: "PDF 195–198"
reference: "§20.2.4 Marcinkiewicz-Zygmund 强大数定律"
sequence: 2000204
focus: "与弱律不同，截尾线要逐项设置而非整行共用。"
aliases: ["袁书下册 · Marcinkiewicz–Zygmund 强大数定律"]
---

# Marcinkiewicz–Zygmund 强大数定律

> [!note] 定理 · 20.02.04
> 设 $X_1,X_2,\ldots$ 相互独立，均与 $X$ 同分布。记 $S_n=\sum_{k=1}^n X_k$，取 $0<p<2$。存在常数 $a$ 使 $(S_n-na)/n^{1/p}\to0$ 几乎必然当且仅当 $E|X|^p<\infty$；$p<1$ 可任取 $a$，否则取 $EX$。

^mz-strong

## 1. 证明

**证明：** 设 $E|X|^p<\infty$，令 $Y_k=X_k\mathbf1_{\{|X_k|^p\le k\}}$。由[[Borel–Cantelli 第一引理#^bc-one|第一引理]]知几乎必然只改有限项，因 $\sum_kP(|X|^p>k)\le E|X|^p$。同[[Kolmogorov 独立同分布强大数定律#^iid-strong|强律换序]]得 ^use-mz-strong-proof0-1

$$
\sum k^{-2/p}EY_k^2\le C_p E|X|^p,
$$

故中心波动由[[Kolmogorov 收敛准则#^variance-series|级数收敛准则]]和[[Kronecker 引理#^kronecker|Kronecker 引理]]消去，即 $n^{-1/p}\sum_{k\le n}(Y_k-EY_k)\to0$ 几乎必然。 ^use-mz-strong-proof0-3

$p>1$ 时

$$
\sum k^{-1/p}E[|X|;k<|X|^p]\le C_p E|X|^p;
$$

$p<1$ 时将上式左端的条件改为 $k\ge|X|^p$，换序后由 $\sum_{k\ge u} k^{-1/p}\le C_p u^{1-1/p}$（$u>0$）得到同一上界。因此在前一种情形取 $a=EX$，后一种先取 $a=0$，都有 $\sum_k k^{-1/p}|EY_k-a|<\infty$。再由 Kronecker 引理得 $n^{-1/p}\sum_{k\le n}(EY_k-a)\to0$。当 $p<1$ 时，对任意常数 $a$ 都有 $na/n^{1/p}\to0$。

$p=1$ 用普通强律。反向相邻项相减给 $(X_n-a)/n^{1/p}\to0$，由独立性与[[Borel–Cantelli 第二引理#^bc-two|第二引理]]得 $\sum_n P(|X-a|^p>n)<\infty$，故 $E|X-a|^p<\infty$，从而 $E|X|^p<\infty$。仅在 $p\ge1$ 时还须确定 $a$：此时 $X$ 可积且 $n^{1/p}\le n$，故 $S_n/n\to a$ 几乎必然，普通强律给出 $a=EX$。 $\square$ ^use-mz-strong-proof0-7

## 2. 几何与概率意义

与[[Marcinkiewicz–Zygmund 弱大数定律#^mz-weak|弱律]]不同，这里对第 $k$ 项按 $k^{1/p}$ 截断，以便在同一条样本路径上比较不同的部分和。 ^use-mz-strong-meaning1

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取 $p=3/2$ 时尺度？

**解：** 为 $n^{2/3}$，须减均值。

## 4. 反例与边界

取 $p=2$ 时，独立标准正态变量的和除以 $\sqrt n$ 连依概率趋零都不成立。

---

[[第 20 章 强大数定律#^entry-mz-strong|返回 §20.2.4 Marcinkiewicz-Zygmund 强大数定律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 195–198。
