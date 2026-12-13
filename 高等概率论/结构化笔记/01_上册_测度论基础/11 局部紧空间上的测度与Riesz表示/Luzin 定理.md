---
title: "Luzin 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定理"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.3"
source_pages: "PDF 284–285"
aliases: ["袁书上册 · Luzin 定理"]
---

# Luzin 定理

> [!note] 定理 · 11.03.02
> [[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]]上 $\mu$ 为 Radon 测度，Borel 实函数 $f$ 几乎处处有限且非零区 $E$ 测度有限。任给 $\varepsilon>0$，有 $g\in C_c(X)$ 使 $\mu\{f\ne g\}<\varepsilon$，有界时可保持界。

^lus

## 1. 证明与推导

**证明：** 由[[紧支撑连续函数的稠密性#^ccd|紧支撑连续函数的稠密性]]中的紧集逼近方法，选取紧集 $K\subseteq E$、开集 $U\supseteq E$ 使 $\mu(U\setminus K)<\varepsilon/2$。取实直线的可数开基 $(B_n)_{n\ge1}$。对每个 $f^{-1}(B_n)\cap K$，选取包含它的相对开集，再用另一个相对开集覆盖两者之差，使后一个开集的测度小于 $\varepsilon2^{-n-2}$。从 $K$ 中删去覆盖这些差集的相对开集，并删去包含无穷值零集且测度小于 $\varepsilon/4$ 的相对开集。在余下的紧集上，每个 $B_n$ 的逆像都是相对开集，故 $f$ 的限制连续。用[[紧集上连续函数的局部延拓#^cext|紧集上连续函数的局部延拓]]得到支撑在 $U$ 内的连续函数，必要时截幅。 $\square$ ^proof

## 2. 几何直观

允许舍去一个测度任意小的集合后，可测函数在保留部分上的限制可以是连续的。连续性是在保留部分的相对拓扑中判断的。

## 3. 例题

> [!example] $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ 怎么选？

**解：** 取常数零即可。

## 4. 反例与边界

不能要求原函数在保留的每一点相对全空间连续；上述函数在区间内处处不连续。

---

[[局部紧空间上的测度与Riesz表示#^section-11-3|§11.3 用连续函数逼近可测函数]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 284–285。
