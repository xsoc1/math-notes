---
title: "反常 R-S 积分"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定义"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.4"
source_pages: "PDF 184–194"
aliases: ["袁书上册 · 反常 R-S 积分"]
---

# 反常 R-S 积分

> [!note] 定义 · 07.04.06
> 每个有界 $(a,b]$ 上 [[Riemann–Stieltjes 积分#^rs|Riemann–Stieltjes 积分]]存在，且 $a\to-\infty,b\to\infty$ 独立趋近时积分有有限极限，称反常积分存在。连续且 L-S 可积时此极限等于 L-S 积分。

^improper

## 1. 证明与推导

**证明：** 有限区间由 [[R-S 可积判据与积分一致性#^rst|R-S 可积判据与积分一致性]]一致；截断示性函数趋一，用 $|g|$ 控制后由[[控制收敛定理#^dct|控制收敛定理]]得结论。 $\square$ ^argument

## 2. 几何直观

在有限区间上先计算积分，再把左右端点分别推向无穷远。两个端点应能独立变化，只考察对称区间得到的极限还不够。

## 3. 例题

> [!example] $e^{-|x|}$ 对长度的反常积分多少？

**解：** 两半轴各贡献一，合计二。

## 4. 反例与边界

$x\ge1$ 上 $\sin x/x$、其余置零，分部积分后余项由 $x^{-2}$ 控制，反常收敛；各周期绝对积分下界为常数倍的调和项，故非绝对可积。

---

[[Lebesgue积分与数学期望#^section-7-4|§7.4 Stieltjes 积分]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 184–194。
