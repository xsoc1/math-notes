---
title: "Vitali 不可测集"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定理"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.5"
source_pages: "PDF 120–125"
aliases: ["袁书上册 · Vitali 不可测集"]
---

# Vitali 不可测集

> [!note] 定理 · 04.05.04
> 借助选择公理，$[0,1]$ 中存在非 Lebesgue 可测集。

^vit

## 1. 证明与推导

**证明：** 按差为有理数分等价类，每类选一点成 $V$。$V+q$（$q\in\mathbb{Q}\cap[-1,1]$）两两不交，否则两代表同类而相等。并覆盖单位区间，且在 $[-1,2]$ 内。若可测，由[[平移不变性#^trans|平移不变性]]与可数可加，这个并的测度只能为零或无穷，矛盾。 $\square$ ^proof

## 2. 几何直观

按两点之差是否为有理数把实数分成等价类。每类只选一个代表元后，不同有理数平移所得的集合两两不交，这与有限区间的长度形成矛盾。

## 3. 例题

> [!example] $V$ 外测度可能为零吗？

**解：** 若为零，所有平移外零，次可加与覆盖矛盾。

## 4. 反例与边界

不交不足以使外长度相加：取足够多份上述平移使单项费用和超过三，并仍装在长三的区间内。

---

[[测度与概率测度#^section-4-5|§4.5 d 维欧氏空间中的 L 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 120–125。

> [!info]- 在哪些地方用到 · 5
> [[可测函数的极限运算#^counterexample|可测函数的极限运算]] · [[复值可测函数#^counterexample|复值可测函数]] · [[间断点集的可测性#^counterexample|间断点集的可测性]] · [[集合截口与函数截口#^counterexample|集合截口与函数截口]] · [[截口测度的可测性#^counterexample|截口测度的可测性]]
