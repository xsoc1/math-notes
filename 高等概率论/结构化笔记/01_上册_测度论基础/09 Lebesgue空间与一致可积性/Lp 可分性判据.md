---
title: "Lp 可分性判据"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.2"
source_pages: "PDF 234–240"
aliases: ["袁书上册 · Lp 可分性判据"]
---

# Lp 可分性判据

> [!note] 定理 · 09.02.04
> $\mu$ 为 $\sigma$ 有限，$1\le p<\infty$。$L^p$ 可分当且仅当存在可数生成的子 $\sigma$ 代数，使每个事件都与其中某事件仅差零集（$\mu$ 可分性）。

^lpsep

## 1. 证明与推导

**证明：** 从可数稠密族取各函数有理阈值生成子结构。有限测度集的示性函数用该族逼近，按 [[Lp 收敛与基本列#^lpc|Lp 收敛与基本列]]与 [[Riesz 子列原理#^riesz|Riesz 子列原理]]取几乎处处极限，用上极限超过半的事件代表。一般集分有限片。反向把有限穷尽集加入生成元。在每片上，被可数生成元的有限布尔组合按对称差测度任意逼近的集合构成单调类（由[[测度的单调连续性#^continuity|测度的单调连续性]]先截尾），由[[单调类定理#^mct|单调类定理]]含子结构的迹。示性函数的 $p$ 次误差恰为对称差测度，取有理线性组合再用[[简单函数稠密定理#^dense|简单函数稠密定理]]。 $\square$ ^proof

## 2. 几何直观

用可数多个集合在相差零集的意义下生成全部事件，再用有理系数的简单函数逼近，就能把函数空间的可分性与测度空间的可分性联系起来。

## 3. 例题

> [!example] $L^2[0,1]$ 可分吗？

**解：** 有理区间生成 Borel，完备化只多零差，故可分。

## 4. 反例与边界

$L^\infty[0,1]$ 中 $\mathbf{1}_{[0,t]}$ 两两距一，由[[泛函分析/结构化笔记/03_紧性与函数族/可分空间#^use-separated-balls|互不相交小球的论证]]知该空间不可分。 ^use-linfty-separated

---

[[Lebesgue空间与一致可积性#^section-9-2|§9.2 三类 Lebesgue 空间]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 234–240。
