---
title: "Fubini 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch10]
note_type: "定理"
source_volume: 上册
source_chapter: "第 10 章"
section: "10.3"
source_pages: "PDF 259–263"
aliases: ["袁书上册 · Fubini 定理"]
---

# Fubini 定理

> [!note] 定理 · 10.03.02
> 设 $f$ 是两个 [[σ 有限性#^sf|σ 有限]]测度的[[乘积测度存在唯一性#^pm|乘积空间]]上的可测函数，且 $\int|f|<\infty$。则沿两个方向所得的截口函数分别几乎处处可积，两种次序的累次积分都等于乘积积分。对例外的截口，可将相应的内层积分定义为零。

^fub

## 1. 证明与推导

**证明：** 对 $|f|$ 用 [[Tonelli 定理#^tonelli|Tonelli 定理]]，内积分非负且外积分有限，故只在零集上无穷。分别对正负部分用同一定理，有限量相减；复值分实虚部。 $\square$ ^proof

## 2. 几何直观

先固定一个坐标，沿另一个坐标积分，再把所得函数积分。绝对可积性保证交换两个坐标的积分次序不会改变结果。

## 3. 例题

> [!example] $\int_0^1\int_x^1 y\,dy\,dx$ 如何换序？

**解：** 有界三角区域上绝对可积，换序为 $\int_0^1y^2\,dy=1/3$。

## 4. 反例与边界

正整数双计数下取 $a_{ij}=\mathbf{1}_{j=i}-\mathbf{1}_{j=i+1}$。逐行求和再加得零，逐列求和只有首列为一；绝对和无限。

---

[[乘积空间上的测度与积分#^section-10-3|§10.3 Tonelli 定理和 Fubini 定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 259–263。

> [!info]- 在哪些地方用到 · 5
> [[可数乘积概率定理#^proof|可数乘积概率定理]] · [[Radon 乘积的 Fubini 定理#^proof|Radon 乘积的 Fubini 定理]]
>
> 泛函分析：[[泛函分析/结构化笔记/11_共轭空间与弱收敛/卷积算子的共轭#^use-convolution-adjoint|交换积分求卷积算子的共轭]] · [[泛函分析/结构化笔记/11_共轭空间与弱收敛/平方可积核的伴随#^use-kernel-adjoint|平方可积核的伴随公式]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/09_热方程的柯西问题/Fourier卷积定理#^use-product-step1|Fourier 卷积定理：绝对可积后换序]]

[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]

> [!info]- 使用处 · 高等概率论下册
> - [[特征函数唯一性定理#^use-unique-cf-proof0-3|特征函数唯一性定理：证明用到换序]]
> - [[Bochner 判别定理#^use-bochner-proof0-5|Bochner 判别定理：证明用到绝对可积换序]]
> - [[Hartman–Wintner 重对数律#^use-hw-lil-proof0-3|Hartman–Wintner 重对数律：证明用到Fubini 定理]]
