---
title: "Tietze 扩张定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch02]
note_type: "定理"
source_volume: 上册
source_chapter: "第 2 章"
section: "2.5"
source_pages: "PDF 59–61"
aliases: ["袁书上册 · Tietze 扩张定理"]
---

# Tietze 扩张定理

> [!note] 定理 · 02.05.05
> [[正规空间#^normal|正规空间]]中闭集 $E$ 上有界连续实函数可连续延拓到全空间并保持上确界范数。

^tietze

## 1. 证明与推导

**证明：** 记全空间为 $X$。零函数延拓为零；以下设 $M=\|f\|_{\infty,E}>0$。对 $E$ 中 $f\le-M/3$ 与 $f\ge M/3$ 两闭集用 [[Urysohn 引理#^ury|Urysohn 引理]]并线性缩放，得全空间函数值在 $[-M/3,M/3]$，两集分别取端值。在 $E$ 上的余差至多为 $2M/3$。对余差重复此步骤，第 $k+1$ 个函数的范数至多为 $(2/3)^k M/3$。由[[有界连续函数空间的完备性#^cb|有界连续函数空间的完备性]]，级数一致收敛到连续函数 $F$，且 $\|F\|_{\infty,X}\le M$。在 $E$ 上余差趋于零，故 $F|_E=f$，从而 $\|F\|_{\infty,X}\ge\|f\|_{\infty,E}=M$。 $\square$ ^proof

## 2. 几何直观

扩张后，函数在原闭集上的值逐点不变。难点是给闭集外的点赋值，同时保证靠近闭集时仍满足连续性。

## 3. 例题

> [!example] 在 $\{-1,1\}$ 上分别取零、一怎样延拓？

**解：** 中间线性，外面接常值。

## 4. 反例与边界

$(0,1]$ 上 $\sin(1/x)$ 无法连续补零点。

---

[[点集拓扑学初步#^section-2-5|§2.5 分离性]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 59–61。

> [!info] 在哪些地方用到 · 1
> [[紧集上连续函数的局部延拓#^use-top-comnormal|紧集上连续函数的局部延拓]]
