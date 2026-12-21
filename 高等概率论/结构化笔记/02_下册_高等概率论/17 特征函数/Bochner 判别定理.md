---
title: "Bochner 判别定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch17]
note_type: 定理
source_volume: 下册
source_chapter: "第 17 章"
section: "17.4"
source_pages: "PDF 134–138"
reference: "§17.4.2 Bochner 定理"
sequence: 1700402
focus: "用非负定性、归一化和原点连续性判别概率测度的特征函数。"
aliases: ["袁书下册 · Bochner 判别定理"]
---

# Bochner 判别定理

> [!note] 定理 · 17.04.02
> 设 $f:\mathbb R\to\mathbb C$。存在概率测度以 $f$ 为特征函数，当且仅当 $f$ [[非负定复函数#^positive-definite|非负定]]、在原点连续且 $f(0)=1$。

^bochner

## 1. 证明

**证明：** 必要性由定义。充分性由三点 Gram 矩阵可分解为向量内积。以 $0,t,t+h$ 为指标，三向量长度均一。后两向量之差与第一向量的内积模平方不超过差向量的长度平方，给出%%旁引%%[[特征函数的增量不等式#^increment|增量估计]]同式，故处处连续。 ^use-bochner-proof0-1

令 $g(t)=f(t)(1-|t|/R)_+$。其逆积分 $p(x)$ 等于

$$
(2\pi R)^{-1}\int_0^R\int_0^R f(u-v)e^{-ix(u-v)}du\,dv,
$$

Riemann 和由非负定性非负。

对 $p(x)e^{itx}$ 加因子 $e^{-s x^2/2}$ 积分，由[[高等概率论/结构化笔记/01_上册_测度论基础/10 乘积空间上的测度与积分/Fubini 定理#^fub|绝对可积换序]]得 $g$ 与方差 $s$ 的高斯核卷积，趋于 $g(t)$。 ^use-bochner-proof0-5

先取 $t=0$ 用[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/单调收敛定理#^levi|单调收敛]]得 $\int p=1$，再用[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/控制收敛定理#^dct|控制收敛]]得其特征函数为 $g$。令 $R\to\infty$ 用[[Lévy 连续性定理#^continuity-cf|连续性定理]]。 $\square$ ^use-bochner-proof0-6

## 2. 几何与概率意义

有限窗口把矩阵的正性转为逆积分的非负性。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 非负定且 $f(0)=0$ 会怎样？

**解：** 二点界迫使恒零，不能表示概率。

## 4. 反例与边界

零点指标非负定（按相同频率分组得平方和），但不连续。

---

[[第 17 章 特征函数#^entry-bochner|返回 §17.4.2 Bochner 定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 134–138。

> [!info]- 使用处 · 高等概率论下册
> - [[Pólya 凸性判据#^use-polya-proof0-2|Pólya 凸性判据：证明用到Bochner 定理]]
