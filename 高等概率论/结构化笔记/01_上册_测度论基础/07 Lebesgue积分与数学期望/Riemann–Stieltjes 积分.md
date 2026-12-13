---
title: "Riemann–Stieltjes 积分"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定义"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.4"
source_pages: "PDF 184–194"
aliases: ["袁书上册 · Riemann–Stieltjes 积分"]
---

# Riemann–Stieltjes 积分

> [!note] 定义 · 07.04.03
> 设 $g$ 是 $(a,b]$ 上的有界实函数，$F$ 为一维 [[多维 Lebesgue–Stieltjes 函数#^ls|L–S 函数]]。对分割 $a=x_0<\cdots<x_n=b$，记 $\Delta_i F=F(x_i)-F(x_{i-1})$。在每个 $(x_{i-1},x_i]$ 上分别取 $g$ 的上确界和下确界，乘以 $\Delta_i F$ 后求和，分别得到上和 $U$ 与下和 $L$。若上和的下确界等于下和的上确界，公共值称 R-S 积分。定义上下和时，只需 $F$ 在 $(a,b]$ 上单调不减且 $F(a+)$ 有限，约定 $F(a)=F(a+)$；与测度积分比较时仍设 $F$ 为 L–S 函数。

^rs

## 1. 几何直观

当 $F$ 为 L–S 函数时，$\Delta_i F$ 正是左开右闭小区间 $(x_{i-1},x_i]$ 的测度。上和与下和就是相应阶梯函数的 [[Lebesgue–Stieltjes 积分#^lsi|Lebesgue–Stieltjes 积分]]。 ^interpretation

## 2. 例题

> [!example] 设 $c\in(a,b)$，$F=\mathbf{1}_{[c,\infty)}$，$g=\mathbf{1}_{(c,b]}$，积分多少？

**解：** 把 $c$ 设为分点，唯一具有正质量的格以 $c$ 为右端点，$g$ 在这一格恒为零，故积分为零。

## 3. 反例与边界

改为 $g=\mathbf{1}_{\{c\}}$，每个分割中含 $c$ 的格质量和振幅都为一，故 $U-L=1$。此时 L-S 积分为一，R-S 积分却不存在。

---

[[Lebesgue积分与数学期望#^section-7-4|§7.4 Stieltjes 积分]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 184–194。

> [!info] 在哪些地方用到 · 2
> [[R-S 可积判据与积分一致性#^rst|R-S 可积判据与积分一致性]] · [[反常 R-S 积分#^improper|反常 R-S 积分]]
