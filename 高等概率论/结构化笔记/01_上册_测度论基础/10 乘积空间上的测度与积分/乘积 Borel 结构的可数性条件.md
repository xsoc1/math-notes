---
title: "乘积 Borel 结构的可数性条件"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch10]
note_type: "定理"
source_volume: 上册
source_chapter: "第 10 章"
section: "10.1"
source_pages: "PDF 247–251"
aliases: ["袁书上册 · 乘积 Borel 结构的可数性条件"]
---

# 乘积 Borel 结构的可数性条件

> [!note] 定理 · 10.01.03
> 有限或可数个第二可数空间的乘积 Borel 结构等于各 [[Borel σ 代数#^borel|Borel σ 代数]]结构的乘积。

^bp

## 1. 证明与推导

**证明：** 投影连续给出柱生成结构包含在 Borel 内。由[[第二可数性#^second|第二可数性]][[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/可数积的两条可数性公理#^top-countprod|可取可数矩形基]]，任意开集是其中至多可数块的并，故反向成立。 $\square$ ^use-top-countprod

## 2. 几何直观

开矩形既是乘积拓扑的开集，也是乘积 $\sigma$ 代数中的集合。若每个开集都能写成可数个开矩形的并，就可由矩形推广到全部 Borel 集。

## 3. 例题

> [!example] $\mathbb{R}^{\mathbb{N}}$ 上能否只用有限坐标观测生成 Borel 结构？

**解：** 能，实线有可数基。

## 4. 反例与边界

**原书定理 10.6（PDF 250）的反例。** 若 $T$ 不可数，$\mathbb{R}^T\setminus\{0\}$ 开，却不属乘积结构：任给可数坐标，零向量与在漏掉的一轴上取一的向量无法区分，违反[[柱集与可数坐标依赖#^cyl|柱集与可数坐标依赖]]。问题出在[[基生成 Borel 结构的条件#^bt|基生成 Borel 结构的条件]]：任意并未必能化为可数并。 ^counterexample

---

[[乘积空间上的测度与积分#^section-10-1|§10.1 乘积可测空间]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 247–251。

> [!info] 在哪些地方用到 · 2
> [[Radon 乘积测度#^use-top-compactimage|Radon 乘积测度]]
>
> 拓扑学：[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限坐标柱集基#^use-top-cylinder-example|有限坐标柱集基：把开柱集的并缩到可数]]

[[测度论 · 四条问题路线#原书中容易误用的条件|返回易误用条件]]
