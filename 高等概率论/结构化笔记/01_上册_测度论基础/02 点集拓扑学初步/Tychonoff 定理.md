---
title: "Tychonoff 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch02]
note_type: "定理"
source_volume: 上册
source_chapter: "第 2 章"
section: "2.6"
source_pages: "PDF 62–66"
aliases: ["袁书上册 · Tychonoff 定理"]
---

# Tychonoff 定理

> [!note] 定理 · 02.06.04
> 任意族非空紧空间的[[乘积拓扑#^ptop|乘积空间]]紧（使用选择公理）。

^ty

## 1. 证明与推导

**证明：** 将有有限交性质的闭集族用 [[泛函分析/结构化笔记/06_Hilbert空间与正交方法/Zorn引理#^fa-06-12|Zorn 引理]]扩为极大有限交族 $M$（链并仍满足条件）。极大性使它向上封闭且封闭于有限交；任何与其每项相交的集合也属于它。各坐标投影像的闭包族有有限交性质，按[[紧性#^compact|紧性]]取公共点 $x_t$。各含 $x_t$ 的开柱与每项相交，故属 $M$，基本邻域也属 $M$。于是 $x$ 落在原族每个闭集中。 $\square$ ^use-maximal-fip

## 2. 几何直观

乘积拓扑的基本开集一次只限制有限个坐标。即使因子有无穷多个，各因子的紧性仍能保证乘积空间紧。

## 3. 例题

> [!example] 无限零一串空间紧吗？

**解：** 各两点空间紧，故紧。

## 4. 反例与边界

换成一致距离后不同串相距一，单点覆盖无有限子覆盖。

---

[[点集拓扑学初步#^section-2-6|§2.6 紧性]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 62–66。

> [!info] 在哪些地方用到 · 3
> [[胎紧推出相对紧#^use-tight-separable|胎紧推出相对紧]] · [[第一可数空间中的可数紧与列紧#^counterexample|第一可数空间中的可数紧与列紧]]
>
> 泛函分析：[[泛函分析/结构化笔记/11_共轭空间与弱收敛/Banach–Alaoglu定理#^use-alaoglu-product|Banach–Alaoglu 定理：紧圆盘的乘积]]
