---
title: "条件 Fatou 引理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch15]
note_type: 定理
source_volume: 下册
source_chapter: "第 15 章"
section: "15.2"
source_pages: "PDF 68–70"
reference: "§15.2.1 三大积分收敛定理的条件版本"
sequence: 1500202
focus: "先对每一段尾序列取下界再平均，所得极限是各次平均的下极限的一个下界。"
aliases: ["袁书下册 · 条件 Fatou 引理"]
---

# 条件 Fatou 引理

> [!note] 定理 · 15.02.02
> 对非负 $X_n$，
>
> $$
> E(\liminf X_n\mid\mathcal G)\le\liminf E(X_n\mid\mathcal G)
> $$
>
>  几乎处处。

^cond-fatou

## 1. 证明

**证明：** 令 $Y_m=\inf_{n\ge m}X_n$，由保序性，其条件期望不超过尾段条件期望的下确界。让 $m$ 增大，对左边用[[条件单调收敛定理#^cond-monotone|条件单调收敛]]。 $\square$ ^use-cond-fatou-proof0-1

## 2. 几何与概率意义

每个尾段的下确界都不超过该段中的任一项。让尾段的起点递增，这些下确界就单调趋于下极限。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 平凡信息、单位区间上 $n\mathbf1_{(0,1/n)}$ 两边分别是多少？

**解：** 零与一，故可严格。

## 4. 反例与边界

把前例取负，左右成为零与负一，无公共可积下界时不等式会反向。

---

[[第 15 章 条件数学期望#^entry-cond-fatou|返回 §15.2.1 三大积分收敛定理的条件版本]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 68–70。

> [!info]- 使用处 · 高等概率论下册
> - [[条件控制收敛定理#^use-cond-dominated-proof0-1|条件控制收敛定理：证明用到条件 Fatou 引理]]
