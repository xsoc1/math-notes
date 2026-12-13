---
title: "广义实线的 Borel 结构"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch03]
note_type: "定理"
source_volume: 上册
source_chapter: "第 3 章"
section: "3.4"
source_pages: "PDF 84–90"
aliases: ["袁书上册 · 广义实线的 Borel 结构"]
---

# 广义实线的 Borel 结构

> [!note] 定理 · 03.04.02
> $[-\infty,\infty]$ 取序拓扑，其 Borel 集恰为实线 Borel 集另加任选的两个端点。

^ext

## 1. 证明与推导

**证明：** 由[[迹 σ 代数#^trace|迹 σ 代数]]限制到开子空间实线仍为 Borel，反向实线开集在大空间开，两端点闭，故均可加入。 $\square$ ^proof

## 2. 几何直观

在实线上加入两个无穷远点后，仍可用半直线检验可测性。端点处的事件也能通过可数次集合运算表示。

## 3. 例题

> [!example] 有理下射线 $[-\infty,q]$ 能检测无穷吗？

**解：** 交尽得负无穷，全部并的补得正无穷，再用[[欧氏 Borel 生成定理#^rb|欧氏 Borel 生成定理]]。 ^example

## 4. 反例与边界

只用有界实区间无法区分两个无穷端点，因为两者总同时在外。

---

[[集类#^section-3-4|§3.4 与 R 相关的 Borel σ 代数的结构]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 84–90。

> [!info] 在哪些地方用到 · 1
> [[可测函数与阈值判据#^real|可测函数与阈值判据]]
