---
title: "Hölder 不等式"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.1"
source_pages: "PDF 226–233"
aliases: ["袁书上册 · Hölder 不等式"]
---

# Hölder 不等式

> [!note] 定理 · 09.01.07
> 若 $1\le p,q\le\infty$ 共轭，$f\in L^p,g\in L^q$，则 $\int|fg|\le\Vert f\Vert_p\Vert g\Vert_q$。

^holder

## 1. 证明与推导

**证明：** 零范数由[[零积分判据#^zero|零积分判据]]；有限指数且两范数非零时分别除以各自范数，逐点用 [[Young 不等式#^young|Young 不等式]]再积分，右边为一，乘回即可。端点用[[本性上确界与有界空间#^linf|本性上确界与有界空间]]直接估计。 $\square$ ^proof

## 2. 几何直观

先用两个函数各自的范数归一化，再把乘积逐点控制在两个幂函数的加权和之下。共轭指数使积分后的两个权重之和等于 $1$。

## 3. 例题

> [!example] 如何估计小集合上的积分？

**解：** 取 $g=\mathbf{1}_A$ 得 $\int_A|f|\le\Vert f\Vert_p \mu(A)^{1/q}$（$1<p<\infty$）。

## 4. 反例与边界

两个 $L^1$ 因子之积未必可积，取单位区间上相同的 $x^{-1/2}$。

---

[[Lebesgue空间与一致可积性#^section-9-1|§9.1 几个重要的积分不等式]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 226–233。

> [!info]- 在哪些地方用到 · 5
> [[Minkowski 不等式#^proof|Minkowski 不等式]] · [[一致可积的小集判据#^example|一致可积的小集判据]]
>
> 泛函分析：[[泛函分析/结构化笔记/04_赋范空间与Banach空间/Sobolev空间的完备化定义#^use-sobolev-holder|弱导数等式中的极限]] · [[泛函分析/结构化笔记/11_共轭空间与弱收敛/Lp空间的共轭空间#^use-dual-holder|Lp 对偶：积分泛函的范数上界]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/11_热方程解的渐近性态/热核的范数衰减#^use-heat-holder|热核的范数衰减]]

> [!info]- 使用处 · 高等概率论下册
> - [[协方差与不相关#^use-covariance-proof0-1|协方差与不相关：推导用到Hölder 不等式]]
> - [[条件 Hölder 不等式#^use-cond-holder-proof0-1|条件 Hölder 不等式：证明用到Hölder 不等式]]
> - [[特征函数的增量不等式#^use-increment-proof0-1|特征函数的增量不等式：证明用到Cauchy–Schwarz 不等式]]
