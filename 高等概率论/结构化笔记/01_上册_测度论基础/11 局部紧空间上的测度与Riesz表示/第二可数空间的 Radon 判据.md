---
title: "第二可数空间的 Radon 判据"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定理"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.2"
source_pages: "PDF 275–283"
aliases: ["袁书上册 · 第二可数空间的 Radon 判据"]
---

# 第二可数空间的 Radon 判据

> [!note] 定理 · 11.02.03
> 第二可数[[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]]上，每个在紧集上有限的 Borel 测度都是 [[Radon 测度#^rad|Radon 测度]]。

^regth

## 1. 证明与推导

**证明：** 开集内正则由[[开集的紧穷尽#^exhaust|开集的紧穷尽]]与[[测度的单调连续性#^continuity|测度的单调连续性]]。先说明有限测度且开集为 $F_\sigma$ 时，任意 Borel 集能被闭、开集内外夹逼至任意小差：开集可由递增闭集逼近；取补交换两侧；可数并时外侧误差分配 $\varepsilon2^{-n-1}$，内侧只取前有限个闭集之并，用有限性使遗漏小于 $\varepsilon/2$。故好集为 $\sigma$ 代数。一般用[[紧邻域收缩引理#^shrink|紧邻域收缩引理]]与 [[Lindelöf 性#^lind|Lindelöf 性]]取可数相对紧开覆盖，在各片作有限测度外逼近，误差分配为 $\varepsilon2^{-n}$ 再并。 $\square$ ^proof

## 2. 几何直观

第二可数性使局部的紧邻域可以选成可数覆盖。结合紧集上的有限性，就能把局部的测度逼近推广到整个空间。

## 3. 例题

> [!example] 欧氏空间的长度与体积满足吗？

**解：** 紧集有界可装入有限盒，故满足。

## 4. 反例与边界

删去紧集有限条件，[[正则测度#^reg|正则测度]]的实线计数测度就失败。 ^counterexample

---

[[局部紧空间上的测度与Riesz表示#^section-11-2|§11.2 局部紧 Hausdorff 空间上的测度与 Riesz 表现定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 275–283。

> [!info] 在哪些地方用到 · 3
> [[Radon 乘积测度#^use-top-compactimage|Radon 乘积测度]] · [[有限 Borel 测度的闭开逼近#^proof|有限 Borel 测度的闭开逼近]] · [[胎紧与分离族的弱收敛判据#^example|胎紧与分离族的弱收敛判据]]
