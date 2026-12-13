---
title: "从局部有限测度恢复 L-S 函数"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定理"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.4"
source_pages: "PDF 112–119"
aliases: ["袁书上册 · 从局部有限测度恢复 L-S 函数"]
---

# 从局部有限测度恢复 L-S 函数

> [!note] 定理 · 04.04.03
> 给定 $\mathbb{R}^d$ 上局部有限 Borel 测度 $\mu$，存在[[多维 Lebesgue–Stieltjes 函数#^ls|多维 Lebesgue–Stieltjes 函数]]使每盒增量等于盒的测度。

^lsrev

## 1. 证明与推导

**证明：** 令 $h_t(s)=\mathbf{1}_{\{s\le t\}}-\mathbf{1}_{\{s\le0\}}$，取 $F(x)=\int\prod_i h_{x_i}(s_i)\,d\mu(s)$。这里只是有限个有界盒的带符号质量。坐标从上逼近时各片由[[测度的单调连续性#^continuity|测度的单调连续性]]收敛；差分逐坐标把因子变成 $\mathbf{1}_{(a_i,b_i]}$，故增量正确。 $\square$ ^proof

## 2. 几何直观

局部有限性保证有界矩形的测度有限。用带方向的矩形增量记录这些测度，就能从局部数据恢复相应的函数。

## 3. 例题

> [!example] 平面面积给什么？

**解：** 两有向边长相乘得 $xy$。

## 4. 反例与边界

函数并不唯一，二维加任意仅依赖第一坐标的连续函数都不改混合差分。

---

[[测度与概率测度#^section-4-4|§4.4 d 维欧氏空间中的 L-S 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 112–119。
