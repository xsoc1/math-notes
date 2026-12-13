---
title: "Kolmogorov 独立同分布强大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch20]
note_type: 定理
source_volume: 下册
source_chapter: "第 20 章"
section: "20.2"
source_pages: "PDF 193–195"
reference: "§20.2.3 Kolmogorov 强大数定律"
sequence: 2000203
focus: "按到达时间提升截断线，几乎每条路只需修正有限项。"
aliases: ["袁书下册 · Kolmogorov 独立同分布强大数定律"]
---

# Kolmogorov 独立同分布强大数定律

> [!note] 定理 · 20.02.03
> 设 $X_1,X_2,\ldots$ 独立同分布，记 $S_n=\sum_{k=1}^n X_k$。样本均值 $S_n/n$ 几乎必然收敛到有限极限，当且仅当 $E|X_1|<\infty$。此时极限几乎必然等于 $EX_1$。

^iid-strong

## 1. 证明

**证明：** 记公共变量为 $X$，删尾 $Y_k=X_k\mathbf1_{\{|X_k|\le k\}}$。尾和 $\sum P(|X|>k)\le E|X|$，故[[随机变量列的尾等价#^tail-equivalence|尾等价]]。 ^use-iid-strong-proof0-1

由[[高等概率论/结构化笔记/01_上册_测度论基础/10 乘积空间上的测度与积分/Tonelli 定理#^tonelli|非负换序]]有 ^use-iid-strong-proof0-2

$$
\sum EY_k^2/k^2=E[X^2\sum_{k\ge|X|,k\ge1}k^{-2}]\le C E|X|,
$$

内和用积分比较。

用[[Kolmogorov 收敛准则#^variance-series|收敛准则]]和 [[Kronecker 引理#^kronecker|Kronecker 引理]]消去中心化平均。$EY_k\to EX$，其平均同极限。反之相邻平均相减给 $X_n/n\to0$，由[[Borel–Cantelli 第二引理#^bc-two|第二引理]]尾和有限，按单位区间积分得一阶矩有限。 $\square$ ^use-iid-strong-proof0-5

## 2. 几何与概率意义

按到达时间提升截断线，几乎每条路只需修正有限项。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 指标变量的平均怎样？

**解：** 几乎必然趋于事件概率。

## 4. 反例与边界

独立 Cauchy 样本即使对称也无绝对一阶矩，不能有有限的几乎必然平均极限。

---

[[第 20 章 强大数定律#^entry-iid-strong|返回 §20.2.3 Kolmogorov 强大数定律]] · [[下册问题索引#5. 如何从方差估计走到路径结论？|问题 5]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 193–195。

> [!info]- 使用处 · 高等概率论下册
> - [[Marcinkiewicz–Zygmund 强大数定律#^use-mz-strong-proof0-1|Marcinkiewicz–Zygmund 强大数定律：证明用到强律换序]]
> - [[几乎处处正规数定理#^use-normal-numbers-proof0-1|几乎处处正规数定理：证明用到强律]]
> - [[蒙特卡罗积分的相合性#^use-monte-carlo-proof0-1|蒙特卡罗积分的相合性：证明用到强大数律]]
> - [[更新计数的强极限#^use-renewal-proof0-1|更新计数的强极限：证明用到强律]]
> - [[Glivenko–Cantelli 定理#^use-glivenko-proof0-3|Glivenko–Cantelli 定理：证明用到强律]]
> - [[Hartman–Wintner 重对数律#^use-hw-lil-proof0-1|Hartman–Wintner 重对数律：证明用到强大数定律]]
> - [[重对数律的矩条件逆定理#^use-inverse-lil-proof0-1|重对数律的矩条件逆定理：证明用到强律的逆向]]
