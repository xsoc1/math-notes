---
title: "Hartman–Wintner 重对数律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch25]
note_type: 定理
source_volume: 下册
source_chapter: "第 25 章"
section: "25.2"
source_pages: "PDF 357–360"
reference: "§25.2.1 Hartman-Wintner 重对数律"
sequence: 2500201
focus: "先给重尾余部一个粗界，再让它的方差趋零，便能保住精确常数。"
aliases: ["袁书下册 · Hartman–Wintner 重对数律"]
---

# Hartman–Wintner 重对数律

> [!note] 定理 · 25.02.01
> 设 $X_1,X_2,\ldots$ 相互独立，均与 $X$ 同分布，记 $S_n=\sum_{k=1}^n X_k$。设 $EX=0,EX^2=\sigma^2<\infty$。令 $d_n=\sqrt{2n\log\log n}$，则 $S_n/d_n$ 的上、下极限几乎必然为 $\sigma,-\sigma$。

^hw-lil

## 1. 证明

### 1.1 固定绝对值，先处理对称律

**证明：** 先设分布对称，写成独立符号乘绝对值。由[[Kolmogorov 独立同分布强大数定律#^iid-strong|强大数定律]]几乎每条绝对值序列 $r_i$ 都有 $\sum_{i\le n}r_i^2/n\to\sigma^2$。 ^use-hw-lil-proof0-1

固定这样的序列，$\cosh u\le e^{u^2/2}$（比较幂级数），按[[有界小增量的指数上下界#^exponential|首次越界法]]得最大值尾界 $\exp(-z^2/(2\sum r_i^2))$。 ^use-hw-lil-proof0-2

在 $n_j=\lceil q^j\rceil$ 取 $z=(1+\epsilon)\sigma d_{n_{j-1}}$，$1<q<(1+\epsilon)^2$，同[[Kolmogorov 重对数律#^kolmogorov-lil|分块上界]]并对符号和绝对值用 [[高等概率论/结构化笔记/01_上册_测度论基础/10 乘积空间上的测度与积分/Fubini 定理#^fub|Fubini 定理]]，得绝对上极限不超过 $\sigma$。零方差时直接成立。 ^use-hw-lil-proof0-3

### 1.2 独立副本给出粗上界

一般情形取[[独立副本与对称化#^symmetrize|独立副本差]]，因差的方差为 $2\sigma^2$，由对称情形上界为 $\sqrt2\sigma$。若原路径无穷多次超过此界加 $\epsilon$（取绝对值），固定这条路径，在这些下标上副本和除 $d_n$ 依概率趋零，故可再取子列使其几乎必然趋零（越界概率取可和）。这与几乎每条原路径上副本差的上界矛盾。 ^use-hw-lil-proof1-1

### 1.3 截断后恢复精确常数

最后将 $X$ 拆成固定高度 $M$ 的删尾部分与余部，各自中心化。前者由 Kolmogorov 律有精确上下极限，余部的绝对上极限至多其标准差的 $\sqrt2$ 倍。

令整数 $M\to\infty$，两部分标准差分别趋 $\sigma,0$，夹逼即得。 $\square$

## 2. 几何与概率意义

先给重尾余部一个粗界，再让它的方差趋零，便能保住精确常数。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 成功率 $p$ 的独立指标减均值后，反复达到的高度系数是多少？

**解：** $\sqrt{p(1-p)}$。

## 4. 反例与边界

不中心化且均值非零时，由强律线性项压倒 $d_n$。

---

[[第 25 章 重对数律#^entry-hw-lil|返回 §25.2.1 Hartman-Wintner 重对数律]] · [[下册问题索引#10. 为什么单次正态极限不能代替重对数律？|问题 10]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 357–360。

> [!info]- 使用处 · 高等概率论下册
> - [[重对数律的矩条件逆定理#^use-inverse-lil-proof1-2|重对数律的矩条件逆定理：证明用到同律重对数律]]
> - [[广义重对数律的充要条件#^use-generalized-lil-proof0-1|广义重对数律的充要条件：证明用到Hartman–Wintner 定理]]
