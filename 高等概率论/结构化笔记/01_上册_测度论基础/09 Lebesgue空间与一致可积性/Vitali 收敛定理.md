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
> 有限测度下 $f_n\in L^1$，若 $f_n$ [[依测度收敛#^im|依测度收敛]]于 $f$，则 $L^1$ 收敛等价于 $\{f_n\}$ [[一致可积性#^ui|一致可积]]。

^vitali

## 证明与推导

**证明：** 正向由三角不等式有界；尾项与极限的积分误差统一小，前面有限项与极限用[[积分的绝对连续性#^acint|积分绝对连续性]]，遂用[[一致可积的小集判据#^uit|一致可积的小集判据]]。反向抽[[Riesz 子列原理#^riesz|Riesz 子列原理]]子列，由[[Fatou 引理#^fatou|Fatou 引理]]及一致范数界得 $f$ 可积。在 $A_n=\{|f_n-f|>\delta\}$ 上用[[一致可积的小集判据#^uit|一致可积的小集判据]]和积分绝对连续使误差积分趋零，补上至多 $\delta\mu(\Omega)$，最后令 $\delta\downarrow0$。 $\square$

## 几何直观

先切掉面积小的坏区，再在好区降低误差高度。

## 例题

> [!example] 如何判断 $n\mathbf{1}_{(0,n^{-2})}$？

**解：** 趋零且尾积分上界随阈值 $M$ 按 $1/M$ 消失，故均值趋零。

## 反例与边界

无限长度上 $n^{-1}\mathbf{1}_{[0,n]}$ 一致趋零且一致可积，积分却为一。

---

[[Lebesgue空间与一致可积性#^section-9-3|§9.3 一致可积族]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 241–246。

> [!info] 在哪些地方用到 · 1
> [[Lp 收敛准则#证明与推导|Lp 收敛准则]]

[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]
