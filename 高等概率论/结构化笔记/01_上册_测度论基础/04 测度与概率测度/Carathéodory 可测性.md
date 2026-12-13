---
title: "Carathéodory 可测性"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定义"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.2"
source_pages: "PDF 100–105"
aliases: ["袁书上册 · Carathéodory 可测性"]
---

# Carathéodory 可测性

> [!note] 定义 · 04.02.02
> 对[[外测度#^outer|外测度]] $m^*$，若每个测试集 $T\subseteq\Omega$ 都有 $m^*(T)=m^*(T\cap A)+m^*(T\setminus A)$，称 $A$ 可测。

^car

## 1. 几何直观

用 $A$ 把任意测试集分成两部分，次可加性保证两部分的外测度之和不小于原来的外测度。可测性要求反向不等式也成立。

## 2. 例题

> [!example] 外零集能切吗？

**解：** 内侧费用零，外侧由单调性至多为原值，故能。

## 3. 反例与边界

只测全集会漏判：三点上令空集费用为零，含三的集合费用为无穷，其余非空集合费用为一。这是[[外测度#^outer|外测度]]（并若含三则至少一片含三，若不含三则按非空收费）；切出一号点通过全集检验，却切坏 $\{1,2\}$。

---

[[测度与概率测度#^section-4-2|§4.2 测度从半环到 σ 代数的扩张]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 100–105。

> [!info]- 在哪些地方用到 · 5
> [[测度扩张定理#^proof|测度扩张定理]] · [[平移不变性#^proof|平移不变性]] · [[反射不变性#^proof|反射不变性]] · [[由正泛函构造 Radon 测度#^proof-via-cart|由正泛函构造 Radon 测度]] · [[Carathéodory 定理#^cart|Carathéodory 定理]]
