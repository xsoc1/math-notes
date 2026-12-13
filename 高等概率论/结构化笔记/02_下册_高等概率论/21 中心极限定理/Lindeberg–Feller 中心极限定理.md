---
title: "Lindeberg–Feller 中心极限定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.1"
source_pages: "PDF 218–223"
reference: "§21.1.4 Lindeberg-Feller 中心极限定理"
sequence: 2100105
focus: "同一旧观测在新行中权重下降，关键是剩余大步的总影响。"
aliases: ["袁书下册 · Lindeberg–Feller 中心极限定理"]
---

# Lindeberg–Feller 中心极限定理

> [!note] 定理 · 21.01.05
> 设随机变量 $X_j$ 相互独立且平方可积。记 $S_n=\sum_{j\le n}X_j$，$B_n^2=\sum_{j\le n}\operatorname{Var}X_j$，假设至少一项方差为正，从 $B_n>0$ 的首项起考虑。以 $(X_j-EX_j)/B_n$（$1\le j\le n$）成行，[[Lindeberg 与 Feller 条件#^lindeberg|Lindeberg 条件]]等价于 Feller 条件 $\max_{j\le n}\operatorname{Var}X_j/B_n^2\to0$ 和 $(S_n-ES_n)/B_n\Rightarrow N(0,1)$ 同时成立。

^feller-clt

## 1. 证明

**证明：** 中心化并归一后，每行内各项相互独立，总方差为一，故对整个三角阵应用[[经典阵列正态收敛准则#^array-clt|阵列正态准则]]。若各项均值为零，归一化行和就是 $S_n/B_n$。Feller 条件也迫使 $B_n\to\infty$，因为任一固定正方差项占比必须趋零。 $\square$ ^use-feller-clt-proof0-1

## 2. 几何与概率意义

同一旧观测在新行中权重下降，关键是剩余大步的总影响。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立正态步长方差为 $j$ 呢？

**解：** 总量 $n(n+1)/2$，最大份额趋零且归一和本来正态，故 Lindeberg 成立。

## 4. 反例与边界

方差为 $2^j$ 时归一和仍正态，但最大份额趋一半，不能单凭极限正态反推。

---

[[第 21 章 中心极限定理#^entry-feller-clt|返回 §21.1.4 Lindeberg-Feller 中心极限定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 218–223。
