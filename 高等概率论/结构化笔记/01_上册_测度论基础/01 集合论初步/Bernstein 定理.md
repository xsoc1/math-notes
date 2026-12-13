---
title: "Bernstein 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch01]
note_type: "定理"
source_volume: 上册
source_chapter: "第 1 章"
section: "1.3"
source_pages: "PDF 33–38"
aliases: ["袁书上册 · Bernstein 定理"]
---

# Bernstein 定理

> [!note] 定理 · 01.03.02
> 若 $f:A\to B$、$g:B\to A$ 都是单射，则 $A,B$ [[等势与基数比较#^card|等势]]。

^bern

## 1. 证明与推导

**证明：** 令 $D_0=A\setminus g(B)$，$D=\bigcup_{k\ge0}(g\circ f)^k(D_0)$。在 $D$ 上取 $f$，在 $A\setminus D$ 上取 $g^{-1}$。后一规则有意义，因为 $D_0\subseteq D$，所以 $A\setminus D\subseteq g(B)$。因 $D=D_0\sqcup g(f(D))$ 且 $g$ 单，$g$ 恰把 $B\setminus f(D)$ 双射到 $A\setminus D$，两片拼成双射。 $\square$

## 2. 几何直观

两个单射分别给出相反方向的对应。按点能否从没有前驱的起点到达来分组，就能在各组上选定一个方向，拼成双射。

## 3. 例题

> [!example] $[0,1]$ 与 $(0,1)$ 呢？

**解：** 前者用 $x\mapsto(1+x)/3$ 嵌入后者，反向用包含。

## 4. 反例与边界

只有单向嵌入不够：单点集嵌入两点集却不等势。

---

[[集合论初步#^section-1-3|§1.3 集合的势]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 33–38。
