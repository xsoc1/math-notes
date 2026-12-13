---
title: "Stieltjes 分部积分公式"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch10]
note_type: "定理"
source_volume: 上册
source_chapter: "第 10 章"
section: "10.2"
source_pages: "PDF 252–258"
aliases: ["袁书上册 · Stieltjes 分部积分公式"]
---

# Stieltjes 分部积分公式

> [!note] 定理 · 10.02.04
> 设 $F,G$ 为一维准分布函数，$a<b$。乘积函数 $FG$ 在 $(a,b]$ 的增量等于 $\int_{(a,b]}G(x-)\,dF(x)+\int_{(a,b]}F(y)\,dG(y)$。

^parts

## 1. 证明与推导

**证明：** 对[[乘积测度存在唯一性#^pm|乘积测度]] $\mu_F\otimes\mu_G$，增量 $F(b)G(b)-F(a)G(a)$ 是两个下正交象限之差的质量。按 $y<x$ 与 $x\le y$ 分开：前片 $a<x\le b$，截重 $G(x-)$；后片 $a<y\le b$，截重 $F(y)$。因此 ^proof

$$
\begin{aligned} F(b)G(b)-F(a)G(a)&=\int_{(a,b]}G(x-)\,dF(x)\\ &\quad+\int_{(a,b]}F(y)\,dG(y).\end{aligned}
$$

这正是两片的质量之和。 $\square$

## 2. 几何直观

若两个函数在同一点跳跃，乘积的增量还含有两个跳跃量之积。一个因子取左极限、另一个取当前值，正好把这个交叉项计入一次。

## 3. 例题

> [!example] 两者都在零跳一且区间跨零，两项多少？

**解：** 前项零、后项一。

## 4. 反例与边界

若都用右值，上例会算成二。

---

[[乘积空间上的测度与积分#^section-10-2|§10.2 有限个测度空间的乘积]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 252–258。
