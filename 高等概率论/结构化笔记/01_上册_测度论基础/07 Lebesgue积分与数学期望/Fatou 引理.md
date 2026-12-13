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
> 设 $(f_n)$ 为广义实值[[可测函数与阈值判据#^real|可测函数列]]。非负时有 $\int\liminf_n f_n\le\liminf_n\int f_n$。更一般地：
>
> （i）若有可测下界 $g$，即对每个 $n$ 都有 $f_n\ge g$ a.e.，且 $g^-$ 可积，则上式仍成立。
>
> （ii）若对每个 $n$ 都有 $f_n\le h$ a.e.，其中 $h$ 可测且 $h^+$ 可积，则 $\int\limsup_n f_n\ge\limsup_n\int f_n$。
>
> 两种情形中，各自不等式所涉及的积分都存在。

^fatou

## 1. 证明与推导

**证明：** 先设各 $f_n$ 非负。令 $g_m=\inf_{n\ge m} f_n$，由[[可测函数的极限运算#^flim|可测函数的极限运算]]可测且递增到下极限。因为 $g_m\le f_n$ 对每个 $n\ge m$ 都成立，用[[单调收敛定理#^levi|单调收敛定理]]得 ^proof

$$
\int\liminf_n f_n=\lim_m\int g_m\le\lim_m\inf_{n\ge m}\int f_n.
$$

右边正是积分序列的下极限。

在（i）中，删去共同的例外零集和 $\{g^-=\infty\}$ 后，$f_n$ 与 $\liminf_n f_n$ 的负部都不超过可积的 $g^-$，故各积分存在。对 $f_n+g^-\ge0$ 应用非负情形，利用 $\liminf_n(f_n+g^-)=\liminf_n f_n+g^-$ 几乎处处成立，再从两边减去有限量 $\int g^-$，即得（i）。

在（ii）中，$-f_n\ge-h$ 且 $(-h)^-=h^+$ 可积。将（i）用于 $-f_n$，再用 $\liminf_n(-f_n)=-\limsup_n f_n$ 即得结论。 $\square$

## 2. 几何直观

先对每个尾段取逐点下确界，再令尾段起点趋于无穷。下确界单调递增，且积分不超过尾段中任一项的积分。

## 3. 例题

> [!example] 有公共可积下界 $h$ 时呢？

**解：** 对 $f_n-h$ 应用再加回 $\int h$。

## 4. 反例与边界

$n\mathbf{1}_{(0,1/n)}$ 给严格不等式 $0<1$；取负后若仍无条件地套用下极限不等式，就会要求 $0\le-1$。

---

[[Lebesgue积分与数学期望#^section-7-3|§7.3 三大积分收敛定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 173–183。

> [!info] 在哪些地方用到 · 4
> [[控制收敛定理#^proof-via-fatou|控制收敛定理]] · [[Riesz–Fischer 完备性定理#^proof|Riesz–Fischer 完备性定理]] · [[Vitali 收敛定理#^proof-via-fatou|Vitali 收敛定理]] · [[Lp 收敛准则#^proof-via-uit|Lp 收敛准则：极限的矩有限]]

> [!info]- 使用处 · 高等概率论下册
> - [[特征函数偶阶导数与矩#^use-even-moment-proof0-2|特征函数偶阶导数与矩：证明用到Fatou 引理]]
> - [[Kolmogorov 有限方差表示#^use-kolmogorov-form-proof0-3|Kolmogorov 有限方差表示：证明用到Fatou 引理]]
