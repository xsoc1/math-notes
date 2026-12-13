---
title: "Lipschitz 函数"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定义"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.2"
source_pages: "PDF 299–302"
aliases: ["袁书上册 · Lipschitz 函数"]
---

# Lipschitz 函数

> [!note] 定义 · 12.02.02
> 在[[度量#^met|度量空间]]上，若存在 $L<\infty$ 使 $|g(x)-g(y)|\le Ld(x,y)$，称 $g$ 为 Lipschitz 函数。

^lip

## 1. 几何直观

同一个常数给出所有点对的距离放大倍数的上界。因此要把输出误差控制在给定范围内，可以选取与点的位置无关的输入阈值。

## 2. 例题

> [!example] 到非空集合 $A$ 的距离有多陡？

**解：** 由[[度量#^met|度量]]得 $d(x,A)\le d(x,y)+d(y,A)$，换位得常数一。

## 3. 反例与边界

$\sqrt x$ 在单位区间一致连续，但零附近差商 $1/\sqrt x$ 无界。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-2|§12.2 度量空间上有限测度的弱收敛]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 299–302。

> [!info] 在哪些地方用到 · 1
> [[Portmanteau 定理#^port|Portmanteau 定理]]
