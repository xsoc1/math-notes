---
title: "Carathéodory 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定理"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.2"
source_pages: "PDF 100–105"
aliases: ["袁书上册 · Carathéodory 定理"]
---

# Carathéodory 定理

> [!note] 定理 · 04.02.03
> 所有[[Carathéodory 可测性#^car|可测集]]组成 $\sigma$ 代数，外测度在其上是完备测度。

^cart

## 1. 证明与推导

**证明：** 按空集切割时一侧费用为零，取补只交换两侧。先按 $A$ 切 $T$，再按 $B$ 切剩余部分；用次可加合并前两块，得到 $A\cup B$ 的切割不等式，故为代数。

对不交可测 $A_i$ 令 $U=\bigcup A_i$，有限次切割并缩小余部得

$$
m^*(T)\ge\sum_{i=1}^n m^*(T\cap A_i)+m^*(T\setminus U).
$$

让 $n\to\infty$ 再用次可加，知 $U$ 可测；取 $T=U$ 即得可数可加。由 [[σ 代数的封闭性判据#^char|σ 代数的封闭性判据]]得 $\sigma$ 代数。零集子集仍外零，故完备。 $\square$ ^proof

## 2. 几何直观

先对一个可测集使用分割等式，再对余下部分继续分割。这样便能把外测度的次可加性加强为可测集上的可数可加性。

## 3. 例题

> [!example] 非空收费一的空间有哪些可测集？

**解：** 任意非平凡切割都把一变二，故只有空与全。

## 4. 反例与边界

可测不要求外测度在全部子集上可加，上例的两个单点就不行。

---

[[测度与概率测度#^section-4-2|§4.2 测度从半环到 σ 代数的扩张]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 100–105。

> [!info] 在哪些地方用到 · 3
> [[测度扩张定理#^proof|测度扩张定理]] · [[外测度与完备化的等价#^proof|外测度与完备化的等价]] · [[由正泛函构造 Radon 测度#^proof-via-cart|由正泛函构造 Radon 测度]]
