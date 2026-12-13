---
title: "Cramér–Wold 投影判据"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch17]
note_type: 定理
source_volume: 下册
source_chapter: "第 17 章"
section: "17.3"
source_pages: "PDF 121–126、129、233"
reference: "§17.3.1 唯一性定理；§17.3.2 定理17.31；§21.3.1 定理21.17"
sequence: 1700302
focus: "所有方向的投影分布合起来确定联合分布。"
aliases: ["袁书下册 · Cramér–Wold 投影判据"]
---

# Cramér–Wold 投影判据

> [!note] 定理 · 17.03.02
> 同维随机向量的律由全部线性投影决定；对 $\mathbb R^d$ 中的随机向量，$X_n\Rightarrow X$ 当且仅当对每个 $u\in\mathbb R^d$ 都有 $u^\top X_n\Rightarrow u^\top X$。

^cramer-wold

## 1. 证明

**证明：** 投影在频率一的特征函数值为 $\phi_{u^\top X}(1)=Ee^{iu^\top X}=\phi_X(u)$。相等时用[[特征函数唯一性定理#^unique-cf|唯一性]]，收敛时用[[Lévy 连续性定理#^continuity-cf|连续性定理]]；反向用[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/弱收敛的连续映射定理#^cmt|弱收敛连续映射]]。 $\square$ ^use-cramer-wold-proof0-1

## 2. 几何与概率意义

每个方向的投影分布都确定联合特征函数在相应直线上的值。这些直线覆盖整个空间，因而所有投影分布合起来就能确定联合分布。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若每个投影都是正态（含退化）呢？

**解：** 坐标有二阶矩，投影均值方差由均值向量和协方差给定，因而各投影与相应正态向量的投影同分布。由投影判据，原向量也服从正态分布。

## 4. 反例与边界

只看坐标投影不够，$(Z,Z)$ 与 $(Z,-Z)$ 在对称非退化 $Z$ 下边缘相同。

---

[[第 17 章 特征函数#^entry-cramer-wold|返回 §17.3.1 唯一性定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 122（定理 17.15，唯一性）、129（定理 17.31，连续性）、233（§21.3.1 定理 21.17，投影收敛判据）。

> [!info]- 使用处 · 高等概率论下册
> - [[正态向量的投影刻画#^use-normal-directions-proof0-1|正态向量的投影刻画：证明用到投影判据]]
> - [[多维中心极限定理#^use-vector-clt-proof0-1|多维中心极限定理：证明用到投影判据]]
