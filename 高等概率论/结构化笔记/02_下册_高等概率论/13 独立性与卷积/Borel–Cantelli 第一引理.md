---
title: "Borel–Cantelli 第一引理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch13]
note_type: 定理
source_volume: 下册
source_chapter: "第 13 章"
section: "13.3"
source_pages: "PDF 20–21"
reference: "§13.3.1 Borel-Cantelli 引理"
sequence: 1300301
focus: "截掉任意长的开头，仍被击中的点只能落在越来越小的尾并中。"
aliases: ["袁书下册 · Borel–Cantelli 第一引理"]
---

# Borel–Cantelli 第一引理

> [!note] 定理 · 13.03.01
> 若 $\sum_nP(A_n)<\infty$，则 $P(A_n\ \mathrm{i.o.})=0$，不要求独立。这里无穷多次发生指 $\bigcap_m\bigcup_{n\ge m}A_n$。

^bc-one

## 1. 证明

**证明：** 该交包含于每个尾并，故其概率不超过 $\sum_{n\ge m}P(A_n)$。正项级数的尾和趋零，结论成立。 $\square$

## 2. 几何与概率意义

去掉任意有限项，都不改变事件是否发生无穷多次。若概率级数收敛，尾部至少发生一次的概率就能用任意小的尾和控制。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若 $P(|X_n|>1/k)\le k^2/n^2$，能否推出几乎必然趋零？

**解：** 每个整数 $k$ 只超限有限次，再交可列个满概率集即可。

## 4. 反例与边界

均匀 $U$ 下 $A_n=\{U<1/n\}$ 的概率和发散，仍只有零概率无穷多次发生。

---

[[第 13 章 独立性与卷积#^entry-bc-one|返回 §13.3.1 Borel-Cantelli 引理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 20–21。

> [!info]- 使用处 · 高等概率论下册
> - [[Borel 零一律#^use-borel-proof0-1|Borel 零一律：证明用到第一引理]]
> - [[随机变量列的尾等价#^use-tail-equivalence-proof0-1|随机变量列的尾等价：推导用到第一引理]]
> - [[子序列夹逼与发生次数强律#^use-subsequence-proof0-2|子序列夹逼与发生次数强律：证明用到第一引理]]
> - [[强大数定律#^use-strong-law-solution1|强大数定律：例解用到第一引理]]
> - [[Marcinkiewicz–Zygmund 强大数定律#^use-mz-strong-proof0-1|Marcinkiewicz–Zygmund 强大数定律：证明用到第一引理]]
> - [[重对数律的归一化#^use-lil-proof0-2|重对数律的归一化：推导用到第一引理]]
> - [[Kolmogorov 重对数律#^use-kolmogorov-lil-proof0-3|Kolmogorov 重对数律：证明用到第一引理]]
> - [[广义重对数律的充要条件#^use-generalized-lil-proof0-3|广义重对数律的充要条件：证明用到第一引理]]
