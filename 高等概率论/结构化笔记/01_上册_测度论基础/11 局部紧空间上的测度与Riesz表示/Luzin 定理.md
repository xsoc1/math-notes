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
> [[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]] $X$ 上 $\mu$ 为 Radon 测度，广义实值 Borel 函数 $f$ 几乎处处有限且 $E=\{f\ne0\}$ 测度有限。任给 $\varepsilon>0$，有 $g\in C_c(X)$ 使 $\mu\{f\ne g\}<\varepsilon$，有界时可保持界。

^lus

## 1. 证明与推导

**证明：** 由[[紧支撑连续函数的稠密性#^ccd|紧支撑连续函数的稠密性]]中的紧集逼近方法，选取紧集 $K\subseteq E$、开集 $U\supseteq E$ 使 $\mu(U\setminus K)<\varepsilon/2$。取实直线的可数开基 $(B_n)_{n\ge1}$。令 $A_n=f^{-1}(B_n)\cap K$。因 $\mu(A_n)<\infty$，由外正则性可取 $K$ 中的相对开集 $V_n\supseteq A_n$，使 $\mu(V_n\setminus A_n)<\varepsilon2^{-n-3}$。再用外正则性取相对开集 $W_n\supseteq V_n\setminus A_n$，使 $\mu(W_n)<\varepsilon2^{-n-2}$。另取相对开集 $W_0$ 覆盖 $K$ 中的无穷值点，使 $\mu(W_0)<\varepsilon/4$。令 $H=K\setminus\bigcup_{n\ge0}W_n$，则 $H$ 紧，且 $A_n\cap H=V_n\cap H$，故 $f$ 在 $H$ 上连续。用[[紧集上连续函数的局部延拓#^cext|紧集上连续函数的局部延拓]]得到支撑在 $U$ 内的 $g\in C_c(X)$，必要时截幅以保持原界。两函数在 $H$ 及 $U^c$ 上相等，故 $\mu\{f\ne g\}\le\mu(U\setminus K)+\sum_{n\ge0}\mu(W_n)<\varepsilon$。 $\square$ ^proof

## 2. 几何直观

允许舍去一个测度任意小的集合后，可测函数在保留部分上的限制可以是连续的。连续性是在保留部分的相对拓扑中判断的。

## 3. 例题

> [!example] 对实线上的 Borel 长度测度，$\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ 怎么选？

**解：** 取 $g=0$ 即可，因 $\mathbb Q\cap[0,1]$ 可数，长度为零。

## 4. 反例与边界

不能要求原函数在保留的每一点相对全空间连续；上述函数在区间内处处不连续。

---

[[局部紧空间上的测度与Riesz表示#^section-11-3|§11.3 用连续函数逼近可测函数]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 284–285。
