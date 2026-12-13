---
title: "Borel 零一律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch13]
note_type: 定理
source_volume: 下册
source_chapter: "第 13 章"
section: "13.3"
source_pages: "PDF 21–22"
reference: "§13.3.2 Borel0-1律"
sequence: 1300303
focus: "零一结论还给出了判定取哪一端的数值准则。"
aliases: ["袁书下册 · Borel 零一律"]
---

# Borel 零一律

> [!note] 定理 · 13.03.03
> 独立事件序列的无穷次发生概率只取零或一，按概率级数收敛或发散分别判定。

^borel

## 1. 证明

**证明：** 收敛时用[[Borel–Cantelli 第一引理#^bc-one|第一引理]]；发散时可用[[Borel–Cantelli 第二引理#^bc-two|第二引理]]，也可直接将从 $m$ 到 $n$ 的落空概率写为 $\prod(1-p_k)\le\exp(-\sum p_k)$，固定 $m$ 令 $n$ 增大。 $\square$ ^use-borel-proof0-1

## 2. 几何与概率意义

零一结论还给出了判定取哪一端的数值准则。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立标准指数 $X_n$ 超过 $c\log n$ 会持续发生吗？

**解：** 对 $c>0$ 概率为 $n^{-c}$，分界 $c=1$ 且端点属于发散侧。

## 4. 反例与边界

一般尾事件也有零一性，但不是每个尾事件都已经给成某列独立事件的极限上事件。

---

[[第 13 章 独立性与卷积#^entry-borel|返回 §13.3.2 Borel0-1律]] · [[下册问题索引#10. 为什么单次正态极限不能代替重对数律？|问题 10]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 21–22。
