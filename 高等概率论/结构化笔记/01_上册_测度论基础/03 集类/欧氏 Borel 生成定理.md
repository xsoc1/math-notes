---
title: "欧氏 Borel 生成定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch03]
note_type: "定理"
source_volume: 上册
source_chapter: "第 3 章"
section: "3.4"
source_pages: "PDF 84–90"
aliases: ["袁书上册 · 欧氏 Borel 生成定理"]
---

# 欧氏 Borel 生成定理

> [!note] 定理 · 03.04.01
> $B(\mathbb{R}^d)$ 由有理端点右闭盒生成，也由有理端点下正交象限 $\prod_i(-\infty,q_i]$ 生成。

^rb

## 1. 证明与推导

**证明：** 象限闭。令其余坐标上界趋向无穷得单坐标下射线，有限差交得盒。每个开集是其中所含有理盒之并，由[[可数并与有限积的可数性#^enum|可数并与有限积的可数性]]这只是可数并，故生成 [[Borel σ 代数#^borel|Borel σ 代数]]。 $\square$ ^proof

## 2. 几何直观

欧氏空间中，端点为有理数的开矩形构成可数基。因而可以把对所有开集的检验归结为对一族可数矩形的检验。

## 3. 例题

> [!example] 复平面的生成元呢？

**解：** 通过实虚部与平面同胚，取两坐标有理盒即可。

## 4. 反例与边界

只取正方形 $(-\infty,q]^2$ 只能看到最大坐标，分不清 $(1,0)$ 和 $(0,1)$。

---

[[集类#^section-3-4|§3.4 与 R 相关的 Borel σ 代数的结构]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 84–90。

> [!info]- 在哪些地方用到 · 6
> [[复平面的 Borel 结构#^proof|复平面的 Borel 结构]] · [[L-S 测度构造定理#^proof|L-S 测度构造定理]] · [[向量与复函数的可测性#^proof|向量与复函数的可测性]] · [[π-λ 定理#^example|π-λ 定理]] · [[广义实线的 Borel 结构#^example|广义实线的 Borel 结构]] · [[测度唯一性定理#^example|测度唯一性定理]]
