---
title: "Lp 收敛与基本列"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定义"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.2"
source_pages: "PDF 234–240"
aliases: ["袁书上册 · Lp 收敛与基本列"]
---

# Lp 收敛与基本列

> [!note] 定义 · 09.02.01
> 在 [[Lebesgue 空间#^lp|Lebesgue 空间]]中 $\int|f_n-f|^p\to0$ 称 $L^p$ 收敛。把 $f$ 换为 $f_m$，令两指标同时趋无穷得到基本列条件。

^lpc

## 1. 几何直观

$L^p$ 收敛比较各项与指定极限之间的距离，基本列条件只比较尾段中任意两项。由后者推出前者还需要空间的完备性。

## 2. 例题

> [!example] 为何推出[[依测度收敛#^im|依测度收敛]]？

^example-question

**解：** 越界区每点贡献至少 $\varepsilon^p$，故测度至多 $\varepsilon^{-p}\int|f_n-f|^p$。

## 3. 反例与边界

$n^{1/p}\mathbf{1}_{(0,1/n)}$ 依测度趋零，$p$ 次误差积分恒一。

---

[[Lebesgue空间与一致可积性#^section-9-2|§9.2 三类 Lebesgue 空间]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 234–240。

> [!info] 在哪些地方用到 · 2
> [[Riesz–Fischer 完备性定理#^proof|Riesz–Fischer 完备性定理]] · [[Lp 可分性判据#^proof|Lp 可分性判据]]
