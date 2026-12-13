---
title: "Kolmogorov 收敛准则"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch20]
note_type: 定理
source_volume: 下册
source_chapter: "第 20 章"
section: "20.1"
source_pages: "PDF 184–186"
reference: "§20.1.1 Kolmogorov 收敛准则"
sequence: 2000101
focus: "平方长度可加使无限正交和在均方意义下封闭，独立性进一步控制路径。"
aliases: ["袁书下册 · Kolmogorov 收敛准则"]
---

# Kolmogorov 收敛准则

> [!note] 定理 · 20.01.01
> 若独立 $X_k$ 方差之和有限，则 $\sum(X_k-EX_k)$ 几乎必然收敛且在 $L^2$ 收敛。

^variance-series

## 1. 证明

**证明：** 中心化尾和的二阶矩为方差尾和，故由[[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Riesz–Fischer 完备性定理#^rf|完备性]]在 $L^2$ 收敛，从而依概率收敛。由 [[Lévy 独立级数等价定理#^levy-series|Lévy 等价定理]]几乎必然收敛至同一极限。也可对尾段用[[Kolmogorov 最大不等式#^kolmogorov-max|最大不等式]]再让右端点趋无穷。 $\square$ ^use-variance-series-proof0-1

## 2. 几何与概率意义

独立且均值为零的各项在 $L^2$ 中两两正交。尾和的二阶矩就是相应的方差之和，可用来估计尾段中各部分和的最大偏差。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立公平符号级数 $\sum\epsilon_k/k$ 呢？

**解：** 平方和有限，绝对值之和却发散。

## 4. 反例与边界

若去掉中心化，常数 $1/k$ 方差为零，级数仍发散。

---

[[第 20 章 强大数定律#^entry-variance-series|返回 §20.1.1 Kolmogorov 收敛准则]] · [[下册问题索引#5. 如何从方差估计走到路径结论？|问题 5]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 184–186。

> [!info]- 使用处 · 高等概率论下册
> - [[有界独立级数的逆准则#^use-bounded-series-proof0-1|有界独立级数的逆准则：证明用到收敛准则]]
> - [[Kronecker 引理#^use-kronecker-solution1|Kronecker 引理：例解用到收敛准则]]
> - [[Kolmogorov 独立同分布强大数定律#^use-iid-strong-proof0-5|Kolmogorov 独立同分布强大数定律：证明用到收敛准则]]
> - [[Marcinkiewicz–Zygmund 强大数定律#^use-mz-strong-proof0-3|Marcinkiewicz–Zygmund 强大数定律：证明用到级数收敛准则]]
> - [[非同分布的矩可和强律#^use-moment-strong-proof0-2|非同分布的矩可和强律：证明用到收敛准则]]
