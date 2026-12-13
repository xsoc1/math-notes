---
title: "Lyapunov 中心极限定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.1"
source_pages: "PDF 223–225"
reference: "§21.1.5 Lyapunov 中心极限定理"
sequence: 2100106
focus: "用较强的整体矩换去逐阈值检查。"
aliases: ["袁书下册 · Lyapunov 中心极限定理"]
---

# Lyapunov 中心极限定理

> [!note] 定理 · 21.01.06
> 独立中心化行，总方差 $B_n^2>0$。若某 $\delta>0$ 使
>
> $$
> \sum E|X_{nk}|^{2+\delta}/B_n^{2+\delta}\to0,
> $$
>
> 则行和除 $B_n$ 趋于标准正态。

^lyapunov

## 1. 证明

**证明：** 令 $U=X_{nk}/B_n$，

$$
U^2\mathbf1_{\{|U|>\epsilon\}}\le\epsilon^{-\delta}|U|^{2+\delta}.
$$

求和即 [[Lindeberg 与 Feller 条件#^lindeberg|Lindeberg 条件]]，用[[经典阵列正态收敛准则#^array-clt|阵列正态准则]]。 $\square$ ^use-lyapunov-proof0-3

## 2. 几何与概率意义

在超过阈值的区域上，可以用高于二阶的绝对矩估计二阶矩。将各项的估计相加，就能由 Lyapunov 条件推出 Lindeberg 条件。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若三阶绝对矩一致有界且总方差至少 $cn$，每行 $n$ 项呢？

**解：** 比值为 $O(n^{-1/2})$。

## 4. 反例与边界

仅有二阶矩也可能正态收敛；密度尾正比 $|x|^{-3}\log^{-2}|x|$ 的同分布样本适用[[Lindeberg–Lévy 中心极限定理#^iid-clt|同律定理]]，但无更高矩。 ^use-lyapunov-boundary1

---

[[第 21 章 中心极限定理#^entry-lyapunov|返回 §21.1.5 Lyapunov 中心极限定理]] · [[下册问题索引#7. 什么时候正态逼近可靠？|问题 7]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 223–225。

> [!info]- 使用处 · 高等概率论下册
> - [[样本分位数的渐近正态性#^use-quantile-clt-proof0-3|样本分位数的渐近正态性：证明用到Lyapunov 定理]]
