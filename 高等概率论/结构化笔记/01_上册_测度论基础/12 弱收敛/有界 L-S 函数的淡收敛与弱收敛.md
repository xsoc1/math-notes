---
title: "有界 L-S 函数的淡收敛与弱收敛"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定义"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.3"
source_pages: "PDF 303–309"
aliases: ["袁书上册 · 有界 L-S 函数的淡收敛与弱收敛"]
---

# 有界 L-S 函数的淡收敛与弱收敛

> [!note] 定义 · 12.03.01
> 设 $F_n,F$ 是有界一维 [[多维 Lebesgue–Stieltjes 函数#^ls|L-S 函数]]。原书约定：在 $F$ 的所有连续点上 $F_n(x)\to F(x)$ 就称为淡收敛；再要求 $F_n(\pm\infty)\to F(\pm\infty)$ 称弱收敛。

^vague

## 1. 几何直观

这里的淡收敛只检验有限位置的连续点。要得到书中所说的弱收敛，还要分别核对正、负无穷远处的极限值。

## 2. 例题

> [!example] 若已有淡收敛，总增量趋于目标总增量够吗？

**解：** 够。内部连续点给 $\limsup F_n(-\infty)\le F(-\infty)$、$\liminf F_n(\infty)\ge F(\infty)$，两界与增量收敛迫使两端分别收敛。

## 3. 反例与边界

$\delta_n$ 的累计函数淡收敛到零，却在正无穷端保持一。这里的淡收敛指函数约定，常数平移虽不改测度却改变函数值。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-3|§12.3 R 上有界 L-S 函数的弱收敛]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 303–309。

> [!info] 在哪些地方用到 · 2
> [[局部 Helly–Bray 定理#^use-helly-oscillation|局部 Helly–Bray 定理]] · [[Helly 选择定理#^helly|Helly 选择定理]]
