---
title: "Kolmogorov 三级数定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch20]
note_type: 定理
source_volume: 下册
source_chapter: "第 20 章"
section: "20.1"
source_pages: "PDF 186–188"
reference: "§20.1.2 三级数定理"
sequence: 2000104
focus: "大跳的次数、截断漂移和截断波动分别计量。"
aliases: ["袁书下册 · Kolmogorov 三级数定理"]
---

# Kolmogorov 三级数定理

> [!note] 定理 · 20.01.04
> 独立 $X_n$，取
>
> $$
> c>0,Y_n=X_n\mathbf1_{\{|X_n|<c\}}.
> $$
>
> $\sum X_n$ 几乎必然收敛等价于 $\sum P(|X_n|\ge c)<\infty$、$\sum EY_n$ 收敛及 $\sum\operatorname{Var}Y_n<\infty$。

^three-series

## 1. 证明

**证明：** 若收敛则通项趋零，独立下由[[Borel–Cantelli 第二引理#^bc-two|第二引理]]触尾概率可和。由[[随机变量列的尾等价#^tail-equivalence|尾等价]]原级数与删尾级数同敛散，再对后者用[[有界独立级数的逆准则#^bounded-series|有界逆准则]]。逆向沿后两步倒推。 ^use-three-series-proof0-1

对任一固定 $c$ 都成立，故检验一个即可。 $\square$

## 2. 几何与概率意义

截断后分开考察三件事：超过阈值的项是否只出现有限次，截断项的均值级数是否收敛，以及中心化后的波动能否累积成收敛级数。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 概率 $k^{-2}$ 取 $k^3$ 否则零时呢？

**解：** 取 $c=1$ 后只剩可和的第一项，故收敛。

## 4. 反例与边界

第二项只要求通常收敛，常数列 $(-1)^k/k$ 不绝对可和仍适用。

---

[[第 20 章 强大数定律#^entry-three-series|返回 §20.1.2 三级数定理]] · [[下册问题索引#5. 如何从方差估计走到路径结论？|问题 5]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 186–188。
