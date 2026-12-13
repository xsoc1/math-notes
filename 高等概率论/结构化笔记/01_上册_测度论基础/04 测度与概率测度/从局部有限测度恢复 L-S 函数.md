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

**证明：** 令 $h_t(s)=\mathbf{1}_{\{s\le t\}}-\mathbf{1}_{\{s\le0\}}$，取 $F(x)=\int\prod_i h_{x_i}(s_i)\,d\mu(s)$。被积函数的绝对值不超过一，且支撑在有界闭盒内，故积分有限。

若 $x^{(n)}_i\downarrow x_i$ 对各坐标成立，取有界闭盒 $K$ 包含原点及所有 $x^{(n)},x$。在 $K$ 内，两个乘积只有在某个坐标满足 $x_i<s_i\le x_i^{(n)}$ 时才可能不同。因此
$$
|F(x^{(n)})-F(x)|\le 2\sum_{i=1}^d\mu\{s\in K:x_i<s_i\le x_i^{(n)}\}.
$$
每一项中的集合都递减到空集，且 $\mu(K)<\infty$，由[[测度的单调连续性#^continuity|测度的单调连续性]]知右端趋于零。这给出右连续性。对盒 $(a,b]$ 逐坐标作差分，第 $i$ 个因子变成 $h_{b_i}-h_{a_i}=\mathbf{1}_{(a_i,b_i]}$，故混合增量为 $\mu((a,b])\ge0$。 $\square$ ^proof

## 2. 几何直观

局部有限性保证有界矩形的测度有限。用带方向的矩形增量记录这些测度，就能从局部数据恢复相应的函数。

## 3. 例题

> [!example] 平面面积给什么？

**解：** 两有向边长相乘得 $xy$。

## 4. 反例与边界

函数并不唯一，二维加任意仅依赖第一坐标的连续函数都不改混合差分。

---

[[测度与概率测度#^section-4-4|§4.4 d 维欧氏空间中的 L-S 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 112–119。
