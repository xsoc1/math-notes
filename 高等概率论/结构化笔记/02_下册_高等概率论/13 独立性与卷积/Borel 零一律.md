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
focus: "概率级数的敛散决定独立事件是否几乎必然发生无穷多次。"
aliases: ["袁书下册 · Borel 零一律"]
---

# Borel 零一律

> [!note] 定理 · 13.03.03
> 设 $(A_n)_{n\ge1}$ 是相互独立的事件序列，记 $p_n=P(A_n)$，$A=\bigcap_{m\ge1}\bigcup_{k\ge m} A_k$。则
>
> （i）若 $\sum_{n\ge1}p_n<\infty$，则 $P(A)=0$；
>
> （ii）若 $\sum_{n\ge1}p_n=\infty$，则 $P(A)=1$。

^borel

## 1. 证明

**证明：** （i）由 [[Borel–Cantelli 第一引理#^bc-one|第一引理]]直接得到。（ii）可用 [[Borel–Cantelli 第二引理#^bc-two|第二引理]]，也可直接计算。固定 $m\ge1$，由独立性， ^use-borel-proof0-1

$$
P\left(\bigcap_{k=m}^n A_k^c\right)=\prod_{k=m}^n(1-p_k)\le\exp\left(-\sum_{k=m}^n p_k\right).
$$

令 $n\to\infty$，右端趋于零。由概率的上连续性，$P(\bigcap_{k\ge m}A_k^c)=0$。这些零概率事件对 $m$ 的可数并正是 $A^c$，故 $P(A)=1$。 $\square$

## 2. 几何与概率意义

事件 $A$ 表示无论从哪一项开始，后面总有事件发生。概率级数的敛散决定这种情形几乎必然发生还是几乎必然不发生。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 设 $X_1,X_2,\ldots$ 相互独立，均服从参数为 $1$ 的指数分布。对哪些 $c>0$，$X_n>c\log n$ 几乎必然发生无穷多次？

**解：** 对 $n\ge1$，$P(X_n>c\log n)=e^{-c\log n}=n^{-c}$。当 $0<c\le1$ 时级数发散，不等式几乎必然成立无穷多次；当 $c>1$ 时级数收敛，不等式几乎必然只成立有限次。

## 4. 反例与边界

独立序列的一般尾事件也有零一性（Kolmogorov 零一律），不必预先表示为独立事件的上极限。若各项都等于同一个公平位 $X$，则 $\{X=1\}$ 属于每一段尾部生成的 $\sigma$ 代数，概率却是 $1/2$。

---

[[第 13 章 独立性与卷积#^entry-borel|返回 §13.3.2 Borel0-1律]] · [[下册问题索引#10. 为什么单次正态极限不能代替重对数律？|问题 10]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 21–22。
