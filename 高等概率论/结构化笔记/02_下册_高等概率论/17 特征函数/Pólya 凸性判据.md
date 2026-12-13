---
title: "Pólya 凸性判据"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch17]
note_type: 定理
source_volume: 下册
source_chapter: "第 17 章"
section: "17.4"
source_pages: "PDF 138–140"
reference: "§17.4.3 Pólya 定理"
sequence: 1700403
focus: "把凸剖面拆为不同宽度的三角帽。"
aliases: ["袁书下册 · Pólya 凸性判据"]
---

# Pólya 凸性判据

> [!note] 定理 · 17.04.03
> 连续实偶函数 $f$ 若 $f(0)=1$，在正半轴凸且无穷远趋零，则为特征函数。

^polya

## 1. 证明

**证明：** 凸性与有界极限迫使非增。在 $[0,n]$ 上以网格 $1/n$ 线性插值 $f(t)-f(n)$，外延零再偶延拓。各正折点 $a$ 处斜率增量 $d_a\ge0$，由逐段斜率和尾值知插值等于 $\sum a d_a(1-|t|/a)_+$。

三角帽是区间指标平移后的归一化内积，故[[非负定复函数#^positive-definite|非负定]]。逐点取极限保持有限二次型非负，再用 [[Bochner 判别定理#^bochner|Bochner 定理]]。 $\square$ ^use-polya-proof0-2

## 2. 几何与概率意义

在正半轴上用折线逼近给定的凸函数。每个折点处的斜率增量都非负，因而可以把截断后的折线写成不同宽度的三角形函数的非负线性组合。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> $(1+|t|)^{-1}$ 能作特征函数吗？

**解：** 正半轴二阶导正，满足全部条件。

## 4. 反例与边界

高斯函数零点附近严格凹，说明凸性不是必要条件。

---

[[第 17 章 特征函数#^entry-polya|返回 §17.4.3 Pólya 定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 138–140。

> [!info]- 使用处 · 高等概率论下册
> - [[Esseen 平滑不等式#^use-smoothing-proof0-1|Esseen 平滑不等式：证明用到凸性判据]]
