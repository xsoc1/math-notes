---
title: "Lebesgue–Stieltjes 积分"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定义"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.4"
source_pages: "PDF 184–194"
aliases: ["袁书上册 · Lebesgue–Stieltjes 积分"]
---

# Lebesgue–Stieltjes 积分

> [!note] 定义 · 07.04.01
> $\int g\,dF$ 指对[[L-S 测度构造定理#^lst|L-S 测度构造定理]]所确定的 $\mu_F$ 作[[一般 Lebesgue 积分#^lint|一般 Lebesgue 积分]]；使用完备化时也允许在零集上任意改值。

^lsi

## 几何直观

横轴不再按长度计价，跳跃点自带砝码。

## 例题

> [!example] $F(x)=x+2\cdot\mathbf{1}_{[0,\infty)}(x)$ 时如何在 $(-1,1]$ 积分？

**解：** 由盒增量，结果为普通积分加 $2g(0)$（$g$ 有界可测）。

## 反例与边界

只积 $gF'$ 会漏掉上例的原子项。

---

[[Lebesgue积分与数学期望#^section-7-4|§7.4 Stieltjes 积分]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 184–194。

> [!info] 在哪些地方用到 · 2
> [[分布积分公式#证明与推导|分布积分公式]] · [[Riemann–Stieltjes 积分#几何直观|Riemann–Stieltjes 积分]]
