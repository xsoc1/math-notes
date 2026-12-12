---
title: "多维 Lebesgue–Stieltjes 函数"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定义"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.4"
source_pages: "PDF 112–119"
aliases: ["袁书上册 · 多维 Lebesgue–Stieltjes 函数"]
---

# 多维 Lebesgue–Stieltjes 函数

> [!note] 定义 · 04.04.01
> 实值 $F:\mathbb{R}^d\to\mathbb{R}$ 从上连续（$x_n\downarrow x$ 时函数值趋于 $F(x)$），且每个[[半环#^semi|右闭盒]] $(a,b]$ 的混合差分 $\Delta_a^b F=\prod_{i=1}^d(D_{b_i}^i-D_{a_i}^i)F\ge0$，其中 $D_c^i$ 把坐标 $i$ 代为 $c$。

^ls

## 几何直观

二维取右上加左下，减去另两个角，抽出矩形自身的质量。

## 例题

> [!example] $F(x,y)=xy$ 合格吗？

**解：** 差分为 $(b_1-a_1)(b_2-a_2)$，连续且非负增量。

## 反例与边界

逐坐标递增不够：$\max(x,y)$ 在单位方块上的差分为负一。

---

[[测度与概率测度#^section-4-4|§4.4 d 维欧氏空间中的 L-S 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 112–119。

> [!info]- 在哪些地方用到 · 5
> [[L-S 测度构造定理#^lst|L-S 测度构造定理]] · [[从局部有限测度恢复 L-S 函数#^lsrev|从局部有限测度恢复 L-S 函数]] · [[准分布函数与分布函数#^cdf|准分布函数与分布函数]] · [[Riemann–Stieltjes 积分#^rs|Riemann–Stieltjes 积分]] · [[有界 L-S 函数的淡收敛与弱收敛#^vague|有界 L-S 函数的淡收敛与弱收敛]]
