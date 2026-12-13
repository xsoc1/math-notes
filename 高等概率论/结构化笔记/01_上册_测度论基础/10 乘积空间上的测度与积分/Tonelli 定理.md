---
title: "Tonelli 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch10]
note_type: "定理"
source_volume: 上册
source_chapter: "第 10 章"
section: "10.3"
source_pages: "PDF 259–263"
aliases: ["袁书上册 · Tonelli 定理"]
---

# Tonelli 定理

> [!note] 定理 · 10.03.01
> 对两个 [[σ 有限性#^sf|σ 有限]]测度和非负[[乘积可测空间#^psig|乘积可测]]函数 $f$，两次累次积分的内层结果可测，且两种顺序均等于乘积积分，允许无穷。

^tonelli

## 1. 证明与推导

**证明：** 示性函数的结论即[[截口测度的可测性#^section|截口测度的可测性]]与[[乘积测度存在唯一性#^pm|乘积测度存在唯一性]]。有限线性推广到非负简单函数。按[[简单函数逼近定理#^approx|简单函数逼近定理]]从下逼近，在各截口、外层和乘积空间分别用[[单调收敛定理#^levi|单调收敛定理]]。 $\square$ ^proof

## 2. 几何直观

非负函数的积分不存在正负抵消。因此即使尚未证明积分有限，也可以交换积分次序，结果允许为正无穷。

## 3. 例题

> [!example] $X\ge0$ 的期望如何由尾概率读出？

**解：** 对 $\mathbf{1}_{\{0<t<X\}}$ 换序得 $EX=\int_0^\infty P(X>t)\,dt$。

## 4. 反例与边界

单位区间一轴长度、一轴不可数计数。对角线为闭集，先计数再按长度积分为一，先量长度则为零。计数轴不 $\sigma$ 有限。

---

[[乘积空间上的测度与积分#^section-10-3|§10.3 Tonelli 定理和 Fubini 定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 259–263。

> [!info]- 在哪些地方用到 · 7
> [[线性变换的体积公式#^proof|线性变换的体积公式]] · [[Fubini 定理#^proof|Fubini 定理]] · [[Radon 乘积的 Fubini 定理#^proof|Radon 乘积的 Fubini 定理]] · [[Portmanteau 定理#^proof-via-tonelli|Portmanteau 定理]]
>
> 泛函分析：[[泛函分析/结构化笔记/11_共轭空间与弱收敛/Young卷积估计#^use-young-tonelli|Young 估计：交换非负积分]] · [[泛函分析/结构化笔记/11_共轭空间与弱收敛/测度的Cauchy变换#^use-cauchy-kernel|Cauchy 核的局部可积性]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/17_广义解与广义函数解/磨光核的逼近定理#^use-approx-step2|磨光逼近：积分误差估计]]

> [!info]- 使用处 · 高等概率论下册
> - [[独立变量的混合矩分解#^use-mixed-proof0-1|独立变量的混合矩分解：证明用到Tonelli 定理]]
> - [[有限测度的卷积#^use-convolution-proof0-1|有限测度的卷积：推导用到非负换序]]
> - [[独立和的分布与密度#^use-sum-law-proof0-1|独立和的分布与密度：证明用到Tonelli 定理]]
> - [[条件密度公式#^use-cond-density-proof0-1|条件密度公式：证明用到非负积分换序]]
> - [[特征函数的积分与截断二阶矩#^use-frequency-window-proof0-1|特征函数的积分与截断二阶矩：证明用到非负换序]]
> - [[Kolmogorov 独立同分布强大数定律#^use-iid-strong-proof0-2|Kolmogorov 独立同分布强大数定律：证明用到非负换序]]
> - [[核估计的逐点与一致相合#^use-kernel-consistency-proof0-2|核估计的逐点与一致相合：证明用到非负换序]]
