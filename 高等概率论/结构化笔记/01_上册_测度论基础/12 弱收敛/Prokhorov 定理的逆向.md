---
title: "Prokhorov 定理的逆向"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.7"
source_pages: "PDF 322–328"
aliases: ["袁书上册 · Prokhorov 定理的逆向"]
---

# Prokhorov 定理的逆向

> [!note] 定理 · 12.07.04
> 在完备可分度量空间中，[[概率族的相对紧性#^rel|相对紧]]的概率族必[[概率族的胎紧性#^tight|胎紧]]，结合[[胎紧推出相对紧#^pro|胎紧推出相对紧]]即得等价。

^prorev

## 1. 证明与推导

**证明：** 取稠密列。对固定 $r,\delta>0$，由前 $n$ 个中心的 $r$ 球并 $G_n$ 终能使全族在外质量小于 $\delta$。否则选 $\mu_n(G_n)\le1-\delta$，抽弱收敛子列。对每个固定 $m$，由 [[Portmanteau 定理#^port|Portmanteau 定理]]极限在 $G_m$ 上也至多 $1-\delta$，与 $G_m\uparrow X$ 矛盾。再逐尺度取 $r=2^{-k},\delta=\varepsilon2^{-k-1}$，把所选有限并的闭包求交，闭且全有界，由[[度量紧性判据#^km|度量紧性判据]]紧，外部质量之和小于 $\varepsilon$。 $\square$ ^proof

## 2. 几何直观

胎紧性把概率质量一致地限制在紧集附近，相对紧性保证任意序列中都能抽出弱收敛子列。定理说明在什么空间条件下二者等价。

## 3. 例题

> [!example] 为何弱收敛的实随机向量列必胎紧？

**解：** 序列项构成相对紧族，原空间完备可分。

## 4. 反例与边界

只在某一固定尺度有有限网不够：$\ell^2$ 单位基全在半径二的球里，但无紧集同时收下所有基向量。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-7|§12.7 相对紧、胎紧和 Prokhorov 定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 322–328。

> [!info] 在哪些地方用到 · 1
> [[胎紧与分离族的弱收敛判据#^proof|胎紧与分离族的弱收敛判据]]
