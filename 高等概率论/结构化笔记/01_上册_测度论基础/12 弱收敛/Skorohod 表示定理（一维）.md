---
title: "Skorohod 表示定理（一维）"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.6"
source_pages: "PDF 320–321"
aliases: ["袁书上册 · Skorohod 表示定理（一维）"]
---

# Skorohod 表示定理（一维）

> [!note] 定理 · 12.06.02
> 一维随机变量依分布收敛时，可在同一新概率空间构造分别同分布的副本，使其几乎必然收敛。

^sk

## 1. 证明与推导

**证明：** 在单位开区间上取均匀 $U$，用[[分布函数的左连续逆#^quant|分布函数的左连续逆]]构造 $Q_n(U),Q(U)$。单调 $Q$ 仅有可数个间断点（每个跳隙内选不同有理数），均匀变量命中概率零，故由[[左连续逆的收敛#^qconv|左连续逆的收敛]]得结论。 $\square$ ^proof

## 2. 几何直观

用同一个均匀随机变量作为各分位数函数的输入，就能把原来只涉及分布的收敛改写为新概率空间上的几乎处处收敛。

## 3. 例题

> [!example] 若 $X_n$ 服从参数 $p_n\to p$ 的 Bernoulli 分布，怎样耦合？

**解：** 取 $\mathbf{1}_{\{U>1-p_n\}}$，除一个阈值点外逐点稳定。

## 4. 反例与边界

不保证原变量收敛；公平符号与其相反数交替，分布不变却处处振荡。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-6|§12.6 左连续逆的收敛性和 Skorohod 表示定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 320–321。
