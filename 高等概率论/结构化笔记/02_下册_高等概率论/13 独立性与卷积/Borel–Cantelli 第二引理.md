---
title: "Borel–Cantelli 第二引理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch13]
note_type: 定理
source_volume: 下册
source_chapter: "第 13 章"
section: "13.3"
source_pages: "PDF 20–21"
reference: "§13.3.1 Borel-Cantelli 引理"
sequence: 1300302
focus: "次数的标准差小于等于平均次数的平方根，长期完全落空越来越难。"
aliases: ["袁书下册 · Borel–Cantelli 第二引理"]
---

# Borel–Cantelli 第二引理

> [!note] 定理 · 13.03.02
> 若 $A_n$ 两两独立且 $\sum_nP(A_n)=\infty$，则无穷多次发生的概率为一。

^bc-two

## 1. 证明

**证明：** 固定 $m$，令 $N=\sum_{k=m}^n\mathbf1_{A_k}$。由[[事件族的相互独立#^events|两两独立]]交叉协方差为零，故 $\operatorname{Var}N\le EN$。 ^use-bc-two-proof0-1

当 $EN>0$ 时用 [[Chebyshev 方差不等式#^chebyshev|Chebyshev 不等式]]得 $P(N=0)\le1/EN\to0$。每个尾并均有概率一，再取可列交。 $\square$ ^use-bc-two-proof0-2

## 2. 几何与概率意义

若前 $n$ 项中事件发生的次数为 $N_n$，两两独立给出 $\operatorname{Var}(N_n)\le EN_n$。因此期望次数越大，标准差占期望的比例越小。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立的 $(0,1)$ 均匀变量满足 $U_n\le1/n$ 无穷多次吗？

**解：** 调和级数发散，故几乎必然如此。

## 4. 反例与边界

若所有事件都是同一个半概率事件，概率和发散而极限上事件概率只有一半。

---

[[第 13 章 独立性与卷积#^entry-bc-two|返回 §13.3.1 Borel-Cantelli 引理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 20–21。

> [!info]- 使用处 · 高等概率论下册
> - [[Borel 零一律#^use-borel-proof0-1|Borel 零一律：证明用到第二引理]]
> - [[圣彼得堡收益的典型尺度#^use-petersburg-boundary1|圣彼得堡收益的典型尺度：辨析用到第二引理]]
> - [[Kolmogorov 三级数定理#^use-three-series-proof0-1|Kolmogorov 三级数定理：证明用到第二引理]]
> - [[Kolmogorov 独立同分布强大数定律#^use-iid-strong-proof0-5|Kolmogorov 独立同分布强大数定律：证明用到第二引理]]
> - [[Marcinkiewicz–Zygmund 强大数定律#^use-mz-strong-proof0-7|Marcinkiewicz–Zygmund 强大数定律：证明用到第二引理]]
> - [[Kolmogorov 重对数律#^use-kolmogorov-lil-proof1-2|Kolmogorov 重对数律：证明用到第二引理]]
