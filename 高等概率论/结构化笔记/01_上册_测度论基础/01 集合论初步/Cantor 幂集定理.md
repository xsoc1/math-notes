---
title: "Cantor 幂集定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch01]
note_type: "定理"
source_volume: 上册
source_chapter: "第 1 章"
section: "1.3"
source_pages: "PDF 33–38"
aliases: ["袁书上册 · Cantor 幂集定理"]
---

# Cantor 幂集定理

> [!note] 定理 · 01.03.05
> 按[[等势与基数比较#^card|势的比较]]，对任何 $X$ 都有 $|X|<|P(X)|$。

^diag

## 1. 证明与推导

**证明：** 单点嵌入给出小于等于。若 $f:X\to P(X)$ 满，取 $D=\{x:x\notin f(x)\}=f(a)$，则 $a\in D\iff a\notin D$，矛盾。 $\square$

## 2. 几何直观

把每个候选子集写成[[示性函数#^ind|示性函数]]。在每个下标处，把同下标函数在该点的值由 $0$ 换成 $1$ 或由 $1$ 换成 $0$，所得函数便与每个候选函数至少相差一处。 ^interpretation

## 3. 例题

> [!example] 证明 $[0,1]$ 不可数。

**解：** 把 $A\subseteq\mathbb{N}_{>0}$ 编成 $\sum_{n\in A}2\cdot3^{-n}$，首个差位 $k$ 的贡献比后面总和多 $3^{-k}$，故为单射。

## 4. 反例与边界

若只取有限子集，整数集的有限子集按大小分组后由[[可数并与有限积的可数性#^enum|可数并与有限积的可数性]]仍可数。

---

[[集合论初步#^section-1-3|§1.3 集合的势]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 33–38。

> [!info] 在哪些地方用到 · 3
> [[三分 Cantor 集#^proof|三分 Cantor 集]] · [[可数集#^counterexample|可数集]] · [[无限集含可数子集#^counterexample|无限集含可数子集]]
