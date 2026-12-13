---
title: "Vitali 收敛定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.3"
source_pages: "PDF 241–246"
aliases: ["袁书上册 · Vitali 收敛定理"]
---

# Vitali 收敛定理

> [!note] 定理 · 09.03.04
> 在有限测度空间 $(\Omega,\mathcal F,\mu)$ 上，设 $f_n\in L^1$ 且 $f_n$ [[依测度收敛#^im|依测度收敛]]于 $f$。则 $f\in L^1$ 且 $\|f_n-f\|_1\to0$ 的充要条件是 $\{f_n\}$ [[一致可积性#^ui|一致可积]]。

^vitali

## 1. 证明与推导

**证明：** 先证必要性。由三角不等式，$\sup_n\|f_n\|_1<\infty$。给定 $\varepsilon>0$，先取 $N$ 使 $n\ge N$ 时 $\|f_n-f\|_1<\varepsilon/2$。由[[积分的绝对连续性#^acint|积分的绝对连续性]]，可选同一个 $\eta>0$，使 $\mu(A)<\eta$ 时，$f,f_1,\ldots,f_{N-1}$ 在 $A$ 上的绝对值积分均小于 $\varepsilon/2$。对其余各项，用 $\int_A|f_n|\le\|f_n-f\|_1+\int_A|f|$ 即得同一估计所需的上界 $\varepsilon$。由[[一致可积的小集判据#^uit|一致可积的小集判据]]可知这列函数一致可积。 ^proof

再证充分性。由 [[Riesz 子列原理#^riesz|Riesz 子列原理]]选取几乎处处收敛于 $f$ 的子列。对这条子列应用 [[Fatou 引理#^fatou|Fatou 引理]]，由一致可积给出的范数上界知 $f\in L^1$。固定 $\delta>0$，令 $A_n=\{|f_n-f|>\delta\}$。由于 $\mu(A_n)\to0$，一致可积性及 $f$ 的积分绝对连续性给出 $\int_{A_n}(|f_n|+|f|)\to0$。在补集上，误差积分至多为 $\delta\mu(\Omega)$。先令 $n\to\infty$，再令 $\delta\downarrow0$，得到 $\|f_n-f\|_1\to0$。 $\square$ ^proof-via-fatou

## 2. 几何直观

依测度收敛控制误差超过固定阈值的区域有多大，一致可积性控制这些小区域上可能集中的积分。两者合起来才足以控制总误差。

## 3. 例题

> [!example] 如何判断 $n\mathbf{1}_{(0,n^{-2})}$？

**解：** 趋零且尾积分上界随阈值 $M$ 按 $1/M$ 消失，故均值趋零。

## 4. 反例与边界

无限长度上 $n^{-1}\mathbf{1}_{[0,n]}$ 一致趋零且一致可积，积分却为一。

---

[[Lebesgue空间与一致可积性#^section-9-3|§9.3 一致可积族]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 241–246。

> [!info] 在哪些地方用到 · 1
> [[Lp 收敛准则#^proof-via-vitali|Lp 收敛准则]]

[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]
