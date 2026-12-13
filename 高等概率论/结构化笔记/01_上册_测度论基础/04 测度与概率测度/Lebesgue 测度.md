---
title: "Lebesgue 测度"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定义"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.5"
source_pages: "PDF 120–125"
aliases: ["袁书上册 · Lebesgue 测度"]
---

# Lebesgue 测度

> [!note] 定义 · 04.05.01
> 以 $F(x)=\prod x_i$ 用 [[L-S 测度构造定理#^lst|L-S 测度构造定理]]构造 Borel 体积，再取[[最小完备化定理#^completion|最小完备化定理]]得 Lebesgue 测度 $\lambda$。其覆盖外测度称 Lebesgue 外测度。

^lm

## 1. 几何直观

普通长度在相邻区间拼合时相加。Lebesgue 测度把这一规则从区间推广到更广的可测集，并保留可数可加性。

## 2. 例题

> [!example] 有理点集有多大？

**解：** 每点可被任意小盒覆盖，可数并由[[测度的次可加性#^subadd|测度的次可加性]]仍为零。 ^example

## 3. 反例与边界

稠密不保证正体积，单位盒中有理点的闭包却有体积一。

---

[[测度与概率测度#^section-4-5|§4.5 d 维欧氏空间中的 L 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 120–125。

> [!info] 在哪些地方用到 · 3
> [[反射不变性#^reflect|反射不变性]] · [[相互奇异#^example-question|相互奇异]] · [[三分 Cantor 集#^counterexample|三分 Cantor 集]]
