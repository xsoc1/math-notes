---
title: "Radon 乘积的 Fubini 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定理"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.4"
source_pages: "PDF 286–295"
aliases: ["袁书上册 · Radon 乘积的 Fubini 定理"]
---

# Radon 乘积的 Fubini 定理

> [!note] 定理 · 11.04.05
> [[Radon 乘积的存在唯一性#^rpt|Radon 乘积定理]]的 $\gamma$ 下，对 $X\times Y$ 上 Borel 非负或 $\gamma$ 可积函数，累次积分等于乘积积分；可积时截口几乎处处可积。

^rfub

## 1. 证明与推导

**证明：** 开集 $U$ 的截重 $x\mapsto\nu(U_x)$ 是所有 $f\prec U$ 的内积分上确界：用[[连续截断函数引理#^cut|连续截断函数引理]]覆盖 $\{x\}\times K$，再从内逼近 $U_x$。内积分连续，试探函数取最大仍合格，由[[下半连续函数族的积分上确界#^directed|下半连续函数族的积分上确界]]外积分等于 $\gamma(U)$，且截重下半连续。换轴同证（反序构造由 [[Radon 乘积的存在唯一性#^rpt|Radon 乘积定理]]唯一）。 ^proof-via-cut

取两轴递增有限质量开穷尽，先将事件交上其中的有限矩形。对开集已证，嵌套差可减，不交并可求和，故由 [[π-λ 定理#^pl|π-λ 定理]]推广到 Borel；再用[[单调收敛定理#^levi|单调收敛定理]]放大窗口。示性到函数按 [[Tonelli 定理#^tonelli|Tonelli 定理]]和 [[Fubini 定理#^fub|Fubini 定理]]的逼近、分解步骤。 $\square$ ^proof

## 2. 几何直观

先沿一个空间的截口积分，再沿另一个空间积分。关键在于论证这种计算对乘积拓扑中的 Borel 函数也成立。

## 3. 例题

> [!example] 开三角 $0<x<y<1$ 的累次面积？

**解：** 竖截长 $1-x$，积分为半。

## 4. 反例与边界

若去掉绝对可积，离散整点上的相邻对角线差仍给 [[Fubini 定理#^fub|Fubini 定理]]中的换序失败。

---

[[局部紧空间上的测度与Riesz表示#^section-11-4|§11.4 Radon 乘积测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 286–295。
