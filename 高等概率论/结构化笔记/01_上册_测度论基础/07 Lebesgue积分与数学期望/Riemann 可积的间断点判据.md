---
title: "Riemann 可积的间断点判据"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定理"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.4"
source_pages: "PDF 184–194"
aliases: ["袁书上册 · Riemann 可积的间断点判据"]
---

# Riemann 可积的间断点判据

> [!note] 定理 · 07.04.05
> 有界实函数在有界区间上通常 Riemann 可积当且仅当间断点集为 Lebesgue 零集。

^riem

## 1. 证明与推导

**证明：** 取 [[R-S 可积判据与积分一致性#^rst|R-S 可积判据与积分一致性]]中 $F(x)=x$，分割再要求网格趋零。除可数分点外，上下极限台阶相等处由所在小格控制振幅，故连续。反向用等分网格，在每个连续点所在格振幅趋零，受两倍函数界控制，[[控制收敛定理#^dct|控制收敛定理]]给出上下和差趋零。 $\square$ ^proof

## 2. 几何直观

每个小区间内的上下界给出两个矩形。上和与下和之差衡量这两组矩形之间还剩多少面积。

## 3. 例题

> [!example] Thomae 函数在既约有理数 $p/q$ 处取 $1/q$，无理点取零，能积分吗？

**解：** 单位区间每个正阈值以上只有有限点，故无理点连续，积分为零。

## 4. 反例与边界

不能要求处处连续，有限阶跃也可积。

---

[[Lebesgue积分与数学期望#^section-7-4|§7.4 Stieltjes 积分]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 184–194。
