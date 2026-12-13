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
> 设 $\mu,\nu$ 是两个[[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]]上的 [[Radon 测度#^rad|Radon 测度]]。称在 Borel 矩形上给出 $\mu(A)\nu(B)$ 的 Radon 测度为 Radon 乘积。第二可数时普通乘积就是它。

^rprod

## 1. 证明与推导

**证明：** 由[[乘积 Borel 结构的可数性条件#^bp|乘积 Borel 结构的可数性条件]]得定义域一致。[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|紧集两投影紧]]，矩形质量有限；乘积空间局部紧且第二可数，故用[[第二可数空间的 Radon 判据#^regth|第二可数空间的 Radon 判据]]。 $\square$ ^use-top-compactimage

## 2. 几何直观

Radon 乘积测度既要在矩形上满足乘法公式，又要在乘积拓扑的 Borel 集上具有相应的正则性。

## 3. 例题

> [!example] 平面 Borel 面积是哪两个测度的乘积？

**解：** 两轴 Borel 长度，由矩形和[[测度唯一性定理#^uniq|测度唯一性定理]]确定。 ^example

## 4. 反例与边界

不能无条件把整个 Borel 结构等同于矩形生成结构。取势大于实线的离散集 $D$，对角线开；任一乘积事件只用可数矩形生成（可数子族生成的并构成 $\sigma$ 代数），第一坐标至多有连续统多种成员码，无法逐点区分。

---

[[局部紧空间上的测度与Riesz表示#^section-11-4|§11.4 Radon 乘积测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 286–295。

> [!info] 在哪些地方用到 · 1
> [[Radon 乘积的存在唯一性#^rpt|Radon 乘积的存在唯一性]]
