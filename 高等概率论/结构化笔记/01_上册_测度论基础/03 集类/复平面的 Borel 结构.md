---
title: "复平面的 Borel 结构"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch03]
note_type: "定理"
source_volume: 上册
source_chapter: "第 3 章"
section: "3.4"
source_pages: "PDF 84–90"
aliases: ["袁书上册 · 复平面的 Borel 结构"]
---

# 复平面的 Borel 结构

> [!note] 定理 · 03.04.03
> 实虚部识别 $z\mapsto(\Re z,\Im z)$ 下，复平面的 Borel 结构由有理端点矩形生成，也由有理实虚部中心、正有理半径的开圆盘生成。

^cborel

## 1. 证明与推导

**证明：** 该识别保欧氏距离，故由[[欧氏 Borel 生成定理#^rb|欧氏 Borel 生成定理]]得矩形结论；有理圆盘是可数基，按[[基生成 Borel 结构的条件#^bt|基生成 Borel 结构的条件]]即得。 $\square$ ^proof

## 2. 几何直观

把复数写成实部和虚部，复平面就可与 $\mathbb R^2$ 对应。检验 Borel 可测性时，可以分别考察两个实坐标。

## 3. 例题

> [!example] 闭单位圆盘可测吗？

**解：** 它是开圆盘 $B(0,1+1/n)$ 的交。

## 4. 反例与边界

仅用原点为中心的圆盘不够：同模异点无法区分。

---

[[集类#^section-3-4|§3.4 与 R 相关的 Borel σ 代数的结构]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 84–90。

> [!info] 在哪些地方用到 · 1
> [[复值可测函数#^cf|复值可测函数]]
