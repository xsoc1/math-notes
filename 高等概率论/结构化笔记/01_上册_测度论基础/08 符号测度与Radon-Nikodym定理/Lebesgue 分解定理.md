---
title: "Lebesgue 分解定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch08]
note_type: "定理"
source_volume: 上册
source_chapter: "第 8 章"
section: "8.3"
source_pages: "PDF 214–215"
aliases: ["袁书上册 · Lebesgue 分解定理"]
---

# Lebesgue 分解定理

> [!note] 定理 · 08.03.02
> 相对 $\sigma$ 有限正测度 $\mu$，每个 $\sigma$ 有限符号测度 $\nu$ 唯一拆为 $\nu_a\ll\mu$ 和 $\nu_s\perp\mu$ 之和。

^ld

## 1. 证明与推导

**证明：** 取 $\eta=\mu+|\nu|$，由交叉有限分片仍 $\sigma$ 有限。按 [[Radon–Nikodym 定理#^rn|Radon–Nikodym 定理]]取 $g=d\mu/d\eta$。在 $\{g>0\}$ 上 $\mu$ 零集也是 $\eta$ 零集，由[[零积分判据#^zero|零积分判据]]即知；余片 $\mu$ 零。按此限制 $\nu$ 得两部。两种分解取双方奇异部支撑的并，它是 $\mu$ 零集，内侧只有奇异部，外侧只有绝对连续部，故唯一。 $\square$ ^proof

## 2. 几何直观

相对于参考测度，一部分质量可以用密度表示，另一部分则集中在参考测度的零集上。两部分由原测度和参考测度唯一确定。

## 3. 例题

> [!example] $\nu=\lambda+\delta_0$ 如何拆？

**解：** 零点放奇异部，其余给长度。

## 4. 反例与边界

若参考为不可数区间计数测度，长度的奇异部只能为零，却无计数密度，不能无条件附加密度结论。

---

[[符号测度与Radon-Nikodym定理#^section-8-3|§8.3 相互奇异与 Lebesgue 分解定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 214–215。

> [!info] 在哪些地方用到 · 1
> [[有限 Borel 测度的三分解#^proof|有限 Borel 测度的三分解]]
