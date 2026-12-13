---
title: "Lp 收敛准则"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.3"
source_pages: "PDF 241–246"
aliases: ["袁书上册 · Lp 收敛准则"]
---

# Lp 收敛准则

> [!note] 定理 · 09.03.05
> 在概率空间上，设 $0<p<\infty$，各 $X_n\in L^p$，$X$ 为实值随机变量，且 $X_n$ [[依概率收敛#^ip|依概率收敛]]于 $X$。下列条件等价：
>
> （i）$X_n$ 在 $L^p$ 中收敛于 $X$；
>
> （ii）$\{|X_n|^p\}$ [[一致可积性#^ui|一致可积]]；
>
> （iii）$E|X_n|^p\to E|X|^p<\infty$。

^lpcrit

## 1. 证明与推导

**证明：** **（i）推出（iii）。** 当 $p\ge1$ 时，由 [[Minkowski 不等式#^mink|Minkowski 不等式]]，$\big|\|X_n\|_p-\|X\|_p\big|\le\|X_n-X\|_p$。当 $0<p<1$ 时，由[[幂和不等式#^cr|幂和不等式]]，$\big||X_n|^p-|X|^p\big|\le|X_n-X|^p$。两种情形都得到矩收敛。 ^proof

**（iii）推出（ii）。** 令 $Y_n=|X_n|^p,Y=|X|^p$。由[[依概率收敛的连续映射定理#^ipc|依概率收敛的连续映射定理]]，$\min(Y_n,Y)$ 依概率收敛于 $Y$，且由可积的 $Y$ 控制。概率测度有限，由 [[Riesz 子列原理#^riesz|Riesz 子列原理]]，从任意子列都能再选出几乎处处收敛于 $Y$ 的子列。再用[[控制收敛定理#^dct|控制收敛定理]]，可知每条子列都有进一步的子列使期望趋于 $EY$。因此整列都有 $E\min(Y_n,Y)\to EY$。于是 $E|Y_n-Y|=EY_n+EY-2E\min(Y_n,Y)\to0$。由 [[Vitali 收敛定理#^vitali|Vitali 收敛定理]]得一致可积性。 ^proof-via-vitali

**（ii）推出（i）。** 一致可积性给出 $\sup_n E|X_n|^p<\infty$。由 Riesz 子列原理取 $X_{n_k}\to X$ 几乎处处，对非负随机变量列用 [[Fatou 引理#^fatou|Fatou 引理]]，得 $E|X|^p\le\liminf_k E|X_{n_k}|^p<\infty$。由幂和不等式，$|X_n-X|^p\le\max(1,2^{p-1})(|X_n|^p+|X|^p)$。右端的期望一致有界，且由 $|X_n|^p$ 的一致可积性和 $|X|^p$ 的积分绝对连续性，右端在小概率事件上的积分可一致地任意小。由[[一致可积的小集判据#^uit|一致可积的小集判据]]，左端也一致可积。它又依概率收敛于零，再用 Vitali 收敛定理即得 $E|X_n-X|^p\to0$。 $\square$ ^proof-via-uit

## 2. 几何直观

依概率收敛控制误差超过固定阈值的概率，却未限制小概率事件上误差的大小。一致可积性保证这些事件对 $p$ 阶矩的贡献也能一致地变小。

## 3. 例题

> [!example] 已知 $X_n$ 依概率收敛于 $X$。若存在 $q>p$ 使 $\sup_n E|X_n|^q<\infty$，怎样证明 $X_n$ 在 $L^p$ 中收敛于 $X$？

**解：** 由 $|X_n|^p\le1+|X_n|^q$ 知各 $X_n\in L^p$。令 $Y_n=|X_n|^p$，取 $\Phi(t)=t^{q/p}$（$t\ge0$）。因为 $q/p>1$，所以 $\Phi(t)/t\to\infty$，且 $\sup_n E\Phi(Y_n)=\sup_n E|X_n|^q<\infty$。由 [[de la Vallée Poussin 判据#^dlvp|de la Vallée Poussin 判据]]，$\{Y_n\}$ 一致可积。再由本定理的（ii）推出（i），即得所求。 ^example

## 4. 反例与边界

仅有矩相同还不够。例如令 $X_n=(-1)^n$，$X=1$，则对每个 $p>0$ 都有 $E|X_n|^p=E|X|^p=1$，但奇数项与 $X$ 的距离恒为 $2$。

---

[[Lebesgue空间与一致可积性#^section-9-3|§9.3 一致可积族]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 241–246。
