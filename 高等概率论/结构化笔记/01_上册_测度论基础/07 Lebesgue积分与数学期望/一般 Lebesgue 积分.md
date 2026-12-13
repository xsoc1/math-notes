---
title: "一般 Lebesgue 积分"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定义"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.1"
source_pages: "PDF 162–167"
aliases: ["袁书上册 · 一般 Lebesgue 积分"]
---

# 一般 Lebesgue 积分

> [!note] 定义 · 07.01.03
> 设 $f$ 为广义实值可测函数，令 $f^+=\max(f,0)$、$f^-=\max(-f,0)$。两者的[[非负函数积分#^nint|非负函数积分]]不同时无穷时定义 $\int f=\int f^+-\int f^-$；两者都有限，即 $\int|f|<\infty$ 时称 $f$ 可积。对复值可测函数，要求实部、虚部都可积，再按[[复值函数的积分#^complex|实、虚部分别积分]]。

^lint

## 1. 几何直观

把函数拆成正部和负部，分别计算非负函数的积分。只要两者不同时为无穷大，就可以用前者减去后者。

## 2. 例题

> [!example] $(0,1)$ 上 $x^{-1/2}$ 可积吗？

**解：** 从 $a$ 到一积分为 $2(1-\sqrt a)$，令 $a\downarrow0$，由[[单调收敛定理#^levi|单调收敛定理]]得二。 ^example

## 3. 反例与边界

$1/x$ 在 $(-1,1)$ 零点外对称抵消但正负积分都无限，主值不是 Lebesgue 积分。

---

[[Lebesgue积分与数学期望#^section-7-1|§7.1 Lebesgue 积分的定义]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 162–167。

> [!info] 在哪些地方用到 · 3
> [[数学期望#^exp|数学期望]] · [[Lebesgue–Stieltjes 积分#^lsi|Lebesgue–Stieltjes 积分]] · [[不定积分#^indef|不定积分]]
