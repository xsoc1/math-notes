---
title: "Radon 乘积的存在唯一性"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定理"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.4"
source_pages: "PDF 286–295"
aliases: ["袁书上册 · Radon 乘积的存在唯一性"]
---

# Radon 乘积的存在唯一性

> [!note] 定理 · 11.04.02
> 两个 $\sigma$ 有限 Radon 测度在局部紧 Hausdorff 空间的积上有唯一 [[Radon 乘积测度#^rprod|Radon 乘积测度]]。

^rpt

## 1. 证明与推导

**证明：** 对 $f\in C_c(X\times Y)$ 令 $L(f)=\int\int f(x,y)d\nu(y)d\mu(x)$。内层函数支撑在第一紧投影内且连续：第二紧投影上对固定 $x_0$ 用连续性逐点控制 $|f(x,y)-f(x_0,y)|$，再取有限覆盖，得统一控制。由 [[Riesz 表示定理#^rieszrep|Riesz 表示定理]]得表示测度 $\gamma$。 ^proof

在开矩形 $U\times V$，试探函数的累次积分至多 $\mu(U)\nu(V)$；用两轴截断函数相乘并从内取紧芯得反向。固定有限质量开 $V$，两边在第一轴开集上一致，且该轴有可数有限质量开覆盖（用外正则扩大有限片），用[[测度唯一性定理#^uniq|测度唯一性定理]]推到 Borel。再固定第一轴有限质量 Borel 集，对第二轴有限质量开集同理，最后递增穷尽。 ^proof-via-uniq

任意两个候选在有限并开矩形上一致（切成有限不交 Borel 矩形），开集内每个紧集可用有限个内部开矩形覆盖，故内正则给开集一致，外正则给全部一致。 $\square$

## 2. 几何直观

矩形上的取值来自两个因子测度的乘积。要把这些取值推广到整个 Borel 结构，还要利用紧集与开集的逼近。

## 3. 例题

> [!example] 点质量与长度的乘积如何积分？

**解：** 只沿该点对应的竖线积分。

## 4. 反例与边界

只知道两边缘不能推出矩形公式：单位方块对角线均匀律与面积边缘相同。

---

[[局部紧空间上的测度与Riesz表示#^section-11-4|§11.4 Radon 乘积测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 286–295。

> [!info] 在哪些地方用到 · 1
> [[Radon 乘积的 Fubini 定理#^rfub|Radon 乘积的 Fubini 定理]]
