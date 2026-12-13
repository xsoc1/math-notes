---
title: "Lebesgue 空间"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定义"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.1"
source_pages: "PDF 226–233"
aliases: ["袁书上册 · Lebesgue 空间"]
---

# Lebesgue 空间

> [!note] 定义 · 09.01.01
> $0<p<\infty$ 时 $L^p(\mu)$ 是满足 $\int|f|^p\,d\mu<\infty$ 的可测函数按[[几乎处处成立#^ae|几乎处处相等]]取商的空间，$\Vert f\Vert_p=(\int|f|^p)^{1/p}$。

^lp

## 1. 几何直观

在 $p$ 次幂可积的条件下，函数在小集合上仍可有很大的取值。指数 $p$ 越大，这些大值对幂积分的影响就越显著。

## 2. 例题

> [!example] $x^{-a}$ 在 $(0,1)$ 何时属于 $L^p$？

**解：** 幂积分收敛恰当 $ap<1$。

## 3. 反例与边界

不取商就不是正定的，单点示性函数在长度下大小为零。

---

[[Lebesgue空间与一致可积性#^section-9-1|§9.1 几个重要的积分不等式]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 226–233。

> [!info] 在哪些地方用到 · 3
> [[Lp 收敛与基本列#^lpc|Lp 收敛与基本列]] · [[一致可积性#^ui|一致可积性]] · [[幂和不等式#^example-question|幂和不等式]]
