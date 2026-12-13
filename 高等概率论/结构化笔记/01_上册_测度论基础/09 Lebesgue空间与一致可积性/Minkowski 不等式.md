---
title: "Minkowski 不等式"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.1"
source_pages: "PDF 226–233"
aliases: ["袁书上册 · Minkowski 不等式"]
---

# Minkowski 不等式

> [!note] 定理 · 09.01.08
> $1\le p\le\infty$ 时 $\Vert f+g\Vert_p\le\Vert f\Vert_p+\Vert g\Vert_p$。

^mink

## 1. 证明与推导

**证明：** 端点直接用绝对值三角不等式。中间情形由[[幂和不等式#^cr|幂和不等式]]知 $h=f+g\in L^p$，对 $(|f|+|g|)|h|^{p-1}$ 分别用 [[Hölder 不等式#^holder|Hölder 不等式]]，得 $\Vert h\Vert_p^p\le(\Vert f\Vert_p+\Vert g\Vert_p)\Vert h\Vert_p^{p-1}$，非零时约去。 $\square$ ^proof

## 2. 几何直观

把函数相加看作向量相加，Minkowski 不等式就是相应 $L^p$ 范数的三角不等式。

## 3. 例题

> [!example] 比较两函数的范数差？

**解：** 将 $f=(f-g)+g$ 代入并交换，得 $|\Vert f\Vert_p-\Vert g\Vert_p|\le\Vert f-g\Vert_p$。

## 4. 反例与边界

$p<1$ 时两不交单位区间的示性函数和的大小为 $2^{1/p}>2$。

---

[[Lebesgue空间与一致可积性#^section-9-1|§9.1 几个重要的积分不等式]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 226–233。

> [!info] 在哪些地方用到 · 3
> [[Riesz–Fischer 完备性定理#^proof|Riesz–Fischer 完备性定理]] · [[Lp 收敛准则#^proof|Lp 收敛准则]]
>
> 泛函分析：[[泛函分析/结构化笔记/04_赋范空间与Banach空间/Lp空间的完备性#^use-lp-partial-sums|Lp 完备性：部分和的范数估计]]
