---
title: "局部紧 Hausdorff 空间"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定义"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.1"
source_pages: "PDF 272–274"
aliases: ["袁书上册 · 局部紧 Hausdorff 空间"]
---

# 局部紧 Hausdorff 空间

> [!note] 定义 · 11.01.01
> [[Hausdorff 空间#^haus|Hausdorff 空间]]中若每点有紧邻域，称局部紧。

^lc

## 1. 几何直观

局部紧性允许在每个点附近找到紧邻域。这样可以先在紧集上使用有限覆盖，再把所得结论限制回该点附近。

## 2. 例题

> [!example] 实线局部紧吗？

**解：** $[x-1,x+1]$ 是紧邻域，但实线自身不紧。

## 3. 反例与边界

有理数空间任何邻域含一小段有理点，可选趋于其中某无理数的有理列，按[[度量紧性判据#^km|度量紧性判据]]无法装入紧邻域。 ^counterexample

---

[[局部紧空间上的测度与Riesz表示#^section-11-1|§11.1 局部紧 Hausdorff 空间上的连续函数]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 272–274。

> [!info]- 在哪些地方用到 · 11
> [[紧邻域收缩引理#^shrink|紧邻域收缩引理]] · [[开集的紧穷尽#^exhaust|开集的紧穷尽]] · [[连续截断函数引理#^cut|连续截断函数引理]] · [[紧支撑函数的有限分解#^partition|紧支撑函数的有限分解]] · [[紧集上连续函数的局部延拓#^cext|紧集上连续函数的局部延拓]] · [[第二可数空间的 Radon 判据#^regth|第二可数空间的 Radon 判据]] · [[由正泛函构造 Radon 测度#^rieszm|由正泛函构造 Radon 测度]] · [[Riesz 表示定理#^rieszrep|Riesz 表示定理]] · [[紧支撑连续函数的稠密性#^ccd|紧支撑连续函数的稠密性]] · [[Luzin 定理#^lus|Luzin 定理]] · [[Radon 乘积测度#^rprod|Radon 乘积测度]]
