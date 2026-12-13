---
title: "基生成 Borel 结构的条件"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch03]
note_type: "定理"
source_volume: 上册
source_chapter: "第 3 章"
section: "3.3"
source_pages: "PDF 81–83"
aliases: ["袁书上册 · 基生成 Borel 结构的条件"]
---

# 基生成 Borel 结构的条件

> [!note] 定理 · 03.03.06
> 若拓扑的每个开集都是某基的至多可数个成员之并，则该基生成 [[Borel σ 代数#^borel|Borel σ 代数]]。若子基的有限交构成上述基，子基也能生成。

^bt

## 1. 证明与推导

**证明：** 基成员是开集，给出一个包含。反向可数并落在生成的 $\sigma$ 代数中；子基先作有限交不改变生成结果。 $\square$

## 2. 几何直观

若拓扑有可数基，每个开集就都是可数多个基元素的并。因此只要让基元素可测，就已使所有开集可测。

## 3. 例题

> [!example] 为何第二可数空间上任意基都可用？

**解：** 每个开子空间 Lindelöf，用 [[Lindelöf 性#^lind|Lindelöf 性]]从基覆盖抽可数子覆盖。 ^example

## 4. 反例与边界

**对照原书命题 3.24（PDF 84）。** 不可数离散空间的单点基只生成可数或余可数事件，因而不能略去条件。另见[[乘积 Borel 结构的可数性条件#^bp|乘积 Borel 结构的可数性条件]]。

---

[[集类#^section-3-3|§3.3 生成 σ 代数的几种常见方法]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 81–83。

> [!info] 在哪些地方用到 · 1
> [[复平面的 Borel 结构#^proof|复平面的 Borel 结构]]

[[测度论 · 四条问题路线#原书中容易误用的条件|返回易误用条件]]
