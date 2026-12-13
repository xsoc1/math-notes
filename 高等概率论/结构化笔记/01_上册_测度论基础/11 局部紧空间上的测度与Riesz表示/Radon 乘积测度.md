---
title: "Radon 乘积测度"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定义"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.4"
source_pages: "PDF 286–295"
aliases: ["袁书上册 · Radon 乘积测度"]
---

# Radon 乘积测度

> [!note] 定义 · 11.04.01
> 设 $\mu,\nu$ 分别是[[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]] $X,Y$ 上的 [[Radon 测度#^rad|Radon 测度]]。在 $X\times Y$ 上，对每个紧支撑连续函数 $f\in C_c(X\times Y)$ 满足
> $$
> \int f\,d\gamma
> =\int_X\left(\int_Y f(x,y)\,d\nu(y)\right)d\mu(x)
> $$
> 的唯一 Radon 测度 $\gamma$ 称为 $\mu,\nu$ 的 Radon 乘积。若 $\mu,\nu$ 均为 $\sigma$ 有限测度，则对一切 Borel 矩形有 $\gamma(A\times B)=\mu(A)\nu(B)$。若 $X,Y$ 均第二可数，则普通乘积测度就是 $\gamma$。

^rprod

## 1. 证明与推导

**证明：** 设 $f$ 的支撑在两轴上的投影为 $K_X,K_Y$，它们都是紧集。内积分在 $K_X$ 外为零。固定 $x_0$ 及 $\varepsilon>0$。由连续性，每个 $(x_0,y_0)\in\{x_0\}\times K_Y$ 都有开矩形邻域，使其中 $|f(x,y)-f(x_0,y)|<\varepsilon$。由紧性选取有限子覆盖。当 $x$ 属于所选矩形的第一坐标开集之交时，内积分的变化至多为 $\varepsilon\nu(K_Y)$，故它属于 $C_c(X)$。由原书命题 11.26，两种次序的累次积分相等。因此累次积分给出 $C_c(X\times Y)$ 上的正线性泛函，由原书定理 11.21（Riesz 表示定理）得唯一的 $\gamma$。两测度均为 $\sigma$ 有限时，矩形公式见原书命题 11.28。

若两空间均第二可数，则各有可数个相对紧开集覆盖，故两测度均为 $\sigma$ 有限。由[[乘积 Borel 结构的可数性条件#^bp|乘积 Borel 结构的可数性条件]]，普通乘积测度的定义域就是乘积空间的 Borel $\sigma$ 代数。因[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|紧集两投影紧]]，每个紧集都包含在有限质量的矩形中。乘积空间仍局部紧、Hausdorff 且第二可数，由[[第二可数空间的 Radon 判据#^regth|第二可数空间的 Radon 判据]]知普通乘积是 Radon 测度。每个 $f\in C_c(X\times Y)$ 有界且支撑的测度有限，故可积。由原书定理 10.18（Fubini 定理），它的积分等于上述累次积分，故等于 $\gamma$。 $\square$ ^use-top-compactimage

## 2. 几何直观

先用紧支撑连续函数作检验，累次积分只涉及两个紧投影上的有限质量。这样即使矩形不能生成乘积空间的全部 Borel 集，也能由这些积分确定 Radon 乘积。

## 3. 例题

> [!example] 平面 Borel 面积是哪两个测度的乘积？

**解：** 两轴 Borel 长度，由矩形和[[测度唯一性定理#^uniq|测度唯一性定理]]确定。 ^example

## 4. 反例与边界

不能无条件把整个 Borel 结构等同于矩形生成结构。取势大于实线的离散集 $D$，对角线开；任一乘积事件只用可数矩形生成（可数子族生成的并构成 $\sigma$ 代数），第一坐标至多有连续统多种成员码，无法逐点区分。

---

[[局部紧空间上的测度与Riesz表示#^section-11-4|§11.4 Radon 乘积测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 286–295。

> [!info] 在哪些地方用到 · 1
> [[Radon 乘积的存在唯一性#^rpt|Radon 乘积的存在唯一性]]
