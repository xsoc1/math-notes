---
title: "Kolmogorov 重对数律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch25]
note_type: 定理
source_volume: 下册
source_chapter: "第 25 章"
section: "25.1"
source_pages: "PDF 351–357"
reference: "§25.1.3 Kolmogorov 重对数律"
sequence: 2500104
focus: "同一网格不必同时承担覆盖全程与隔离过去两项任务。"
aliases: ["袁书下册 · Kolmogorov 重对数律"]
---

# Kolmogorov 重对数律

> [!note] 定理 · 25.01.04
> 设 $X_1,X_2,\ldots$ 是相互独立、均值为零的随机变量，且
>
> $$
> B_n^2=\sum_{k\le n}EX_k^2\to\infty.
> $$
>
> 若 $|X_k|\le M_n$ 对 $k\le n$ 几乎必然成立，确定界 $M_n=o(B_n/\sqrt{\log\log B_n^2})$，则对充分大的 $n$ 取尺度 $b_n=\sqrt{2B_n^2\log\log B_n^2}$，部分和 $S_n=\sum_{k\le n}X_k$ 满足[[重对数律的归一化#^lil|双侧重对数律]]，即 $\limsup_n S_n/b_n=1$、$\liminf_n S_n/b_n=-1$ 几乎必然同时成立。

^kolmogorov-lil

## 1. 证明

### 1.1 用稠密网格控制每一段

**证明：** 单步方差至多 $M_n^2=o(B_n^2)$，可按[[几何方差分块引理#^variance-blocks|几何分块]]取 $B_{n_j}^2\sim q^j$。给定 $0<\epsilon<1$，先取 $1<q<(1+\epsilon)^2$。 ^use-kolmogorov-lil-proof0-1

块内若越过 $(1+\epsilon)b_n$，则到 $n_j$ 的最大值至少为 $(1+\epsilon)b_{n_{j-1}}$。由[[有界小增量的指数上下界#^exponential|指数界]]，概率至多 $j^{-(1+\epsilon)^2/q+o(1)}$，可和。 ^use-kolmogorov-lil-proof0-2

对正负两侧用[[Borel–Cantelli 第一引理#^bc-one|第一引理]]，再令 $\epsilon$ 沿可列序列降至零。 ^use-kolmogorov-lil-proof0-3

### 1.2 用稀疏网格保留独立大块

下界另取充分大的 $q$，使 $(1-\epsilon)^2/(1-1/q)<1$ 且 $2/\sqrt q<\epsilon$。各块和 $S_{n_j}-S_{n_{j-1}}$ 相互独立，方差渐近于 $(1-1/q)B_{n_j}^2$。块和大于等于 $(1-\epsilon)b_{n_j}$ 的概率为 $j^{-(1-\epsilon)^2/(1-1/q)+o(1)}$，总和发散。

两次应用指数界的 $x$ 都与 $\sqrt{\log j}$ 同阶，相应标准差 $B$ 都与 $B_{n_j}$ 同阶。因 $\log\log B_{n_j}^2\sim\log j$，有 $xM_{n_j}/B\to0$，满足指数界的假设。用[[Borel–Cantelli 第二引理#^bc-two|第二引理]]得无穷多次成功。前段由已证上界最终损失至多 $2b_{n_{j-1}}<\epsilon b_{n_j}$，故上极限至少 $1-2\epsilon$。 ^use-kolmogorov-lil-proof1-2

令 $\epsilon\downarrow0$ 并取负即得。 $\square$

## 2. 几何与概率意义

同一网格不必同时承担覆盖全程与隔离过去两项任务。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立公平符号和的上极限尺度是什么？

**解：** $M_n=1,B_n^2=n$，故为 $\sqrt{2n\log\log n}$。

## 4. 反例与边界

若 $X_n=\pm2^n$ 独立等概率，则 $|S_n|\le2^{n+1}$，除以重对数尺度反而趋零，单项上界不能随意取消。

---

[[第 25 章 重对数律#^entry-kolmogorov-lil|返回 §25.1.3 Kolmogorov 重对数律]] · [[下册问题索引#10. 为什么单次正态极限不能代替重对数律？|问题 10]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 351–357。

> [!info]- 使用处 · 高等概率论下册
> - [[Hartman–Wintner 重对数律#^use-hw-lil-proof0-3|Hartman–Wintner 重对数律：证明用到分块上界]]
