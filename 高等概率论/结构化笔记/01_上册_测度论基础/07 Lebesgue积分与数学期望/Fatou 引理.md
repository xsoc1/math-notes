---
title: "Fatou 引理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定理"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.3"
source_pages: "PDF 173–183"
aliases: ["袁书上册 · Fatou 引理"]
---

# Fatou 引理

> [!note] 定理 · 07.03.05
> 非负[[可测函数与阈值判据#^real|可测函数列]]满足 $\int\liminf f_n\le\liminf \int f_n$。

^fatou

## 1. 证明与推导

**证明：** 令 $g_m=\inf_{n\ge m} f_n$，由[[可测函数的极限运算#^flim|可测函数的极限运算]]可测且递增到下极限。因为 $g_m\le f_n$ 对每个 $n\ge m$ 都成立，用[[单调收敛定理#^levi|单调收敛定理]]得 ^proof

$$
\int\liminf_n f_n=\lim_m\int g_m\le\lim_m\inf_{n\ge m}\int f_n.
$$

右边正是积分序列的下极限。 $\square$

## 2. 几何直观

先对每个尾段取逐点下确界，再令尾段起点趋于无穷。下确界单调递增，且积分不超过尾段中任一项的积分。

## 3. 例题

> [!example] 有公共可积下界 $h$ 时呢？

**解：** 对 $f_n-h$ 应用再加回 $\int h$。

## 4. 反例与边界

$n\mathbf{1}_{(0,1/n)}$ 给严格不等式 $0<1$；取负后若不加条件则会要求 $0\le-1$。

---

[[Lebesgue积分与数学期望#^section-7-3|§7.3 三大积分收敛定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 173–183。

> [!info] 在哪些地方用到 · 3
> [[控制收敛定理#^proof-via-fatou|控制收敛定理]] · [[Riesz–Fischer 完备性定理#^proof|Riesz–Fischer 完备性定理]] · [[Vitali 收敛定理#^proof-via-fatou|Vitali 收敛定理]]

> [!info]- 使用处 · 高等概率论下册
> - [[特征函数偶阶导数与矩#^use-even-moment-proof0-2|特征函数偶阶导数与矩：证明用到Fatou 引理]]
> - [[Kolmogorov 有限方差表示#^use-kolmogorov-form-proof0-3|Kolmogorov 有限方差表示：证明用到Fatou 引理]]
