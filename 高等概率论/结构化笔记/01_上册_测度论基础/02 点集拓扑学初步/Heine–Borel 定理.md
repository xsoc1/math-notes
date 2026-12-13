---
title: "Heine–Borel 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch02]
note_type: "定理"
source_volume: 上册
source_chapter: "第 2 章"
section: "2.7"
source_pages: "PDF 67–72"
aliases: ["袁书上册 · Heine–Borel 定理"]
---

# Heine–Borel 定理

> [!note] 定理 · 02.07.04
> $\mathbb{R}^d$ 的子集紧当且仅当闭且有界。

^hb

## 1. 证明与推导

**证明：** 由[[紧集与闭集#^kclosed|紧集与闭集]]得闭，同心扩张球覆盖得有界。反向，闭集在欧氏空间中完备，有界集装入大立方体，细分成直径小于 $\varepsilon$ 的小格，每个非空交中选一点，再用[[度量紧性判据#^km|度量紧性判据]]。 $\square$ ^proof

## 2. 几何直观

在有限维欧氏空间中，有界性使任意序列都有收敛子列，闭性又保证子列极限仍在原集合内。

## 3. 例题

> [!example] 单位球面紧吗？

**解：** 范数连续，水平集闭且有界，故紧。

## 4. 反例与边界

$\ell^2$ 的单位球中标准基两两距离 $\sqrt2$，闭有界仍不紧。

---

[[点集拓扑学初步#^section-2-7|§2.7 度量空间中的紧性特征]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 67–72。

> [!info] 在哪些地方用到 · 4
> [[L-S 测度构造定理#^proof|L-S 测度构造定理]] · [[概率族的胎紧性#^example|概率族的胎紧性]]
>
> 泛函分析：[[泛函分析/结构化笔记/04_赋范空间与Banach空间/有限维范数等价#^use-euclidean-sphere|范数等价：为何选欧氏球面]]
>
> 李代数：[[李代数/结构化笔记/05_矩阵的三型分类/实对称矩阵的谱定理#^use-symmetric-maximum|实对称谱定理：单位球面的紧性]]
