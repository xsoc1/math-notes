---
title: "de la Vallée Poussin 判据"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.3"
source_pages: "PDF 241–246"
aliases: ["袁书上册 · de la Vallée Poussin 判据"]
---

# de la Vallée Poussin 判据

> [!note] 定理 · 09.03.03
> 有限测度空间上 $H\subseteq L^1$ 一致可积当且仅当有非负递增凸函数 $\Phi$，$\Phi(t)/t\to\infty$ 且 $\sup_H\int\Phi(|f|)<\infty$。

^dlvp

## 证明与推导

**证明：** 正向按[[一致可积性#^ui|一致可积性]]选 $M_k\uparrow\infty$ 使尾积分至多 $2^{-k}$，令 $\Phi(t)=\sum_k(t-M_k)^+$。各点有限，由[[非负级数逐项积分#^sumint|非负级数逐项积分]]知 $\int\Phi(|f|)\le\sum_k2^{-k}=1$；$t\ge2M_k$ 时比值至少 $k/2$。反向在充分大的尾部用 $t\le\varepsilon\Phi(t)$，再令 $\varepsilon\downarrow0$。 $\square$

## 几何直观

给高峰设置越来越贵的边际费率。

## 例题

> [!example] 统一 $1+\delta$ 阶矩界（$\delta>0$）够吗？

**解：** 选 $\Phi(t)=t^{1+\delta}$ 即可。

## 反例与边界

只用线性罚函数会放过[[一致可积性#^ui|一致可积性]]中的尖峰。

---

[[Lebesgue空间与一致可积性#^section-9-3|§9.3 一致可积族]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 241–246。

> [!info] 在哪些地方用到 · 1
> [[Lp 收敛准则#例题|Lp 收敛准则]]
