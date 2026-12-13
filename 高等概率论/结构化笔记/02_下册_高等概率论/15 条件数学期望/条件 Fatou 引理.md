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
> （i）若对每个 $n$ 都有 $X_n\ge Y$ 几乎处处，且 $EY^-<\infty$，则
>
> $$
> E(\liminf X_n\mid\mathcal G)\le\liminf E(X_n\mid\mathcal G)
> $$
>
> 几乎处处。特别地，非负列可取 $Y=0$。
>
> （ii）若对每个 $n$ 都有 $X_n\le Z$ 几乎处处，且 $EZ^+<\infty$，则几乎处处有
>
> $$
> E(\limsup X_n\mid\mathcal G)\ge\limsup E(X_n\mid\mathcal G).
> $$

^cond-fatou

## 1. 证明

**证明：** 先设 $X_n\ge0$。令 $Y_m=\inf_{n\ge m}X_n$，由保序性，其条件期望不超过尾段条件期望的下确界。让 $m$ 增大，对左边用[[条件单调收敛定理#^cond-monotone|条件单调收敛]]，即得非负情形。 ^use-cond-fatou-proof0-1

对一般的（i），将非负情形用于 $X_n+Y^-$，再从两边减去几乎处处有限的 $E(Y^-\mid\mathcal G)$ 即可。对 $-X_n$ 取下界 $-Z$，因 $(-Z)^-=Z^+$，由（i）即得（ii）。 $\square$

## 2. 几何与概率意义

每个尾段的下确界都不超过该段中的任一项。让尾段的起点递增，这些下确界就单调趋于下极限。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 平凡信息、单位区间上 $n\mathbf1_{(0,1/n)}$ 两边分别是多少？

**解：** 零与一，故可严格。

## 4. 反例与边界

把前例取负，左右成为零与负一，说明去掉公共可积下界后，（i）可能失效。

---

[[第 15 章 条件数学期望#^entry-cond-fatou|返回 §15.2.1 三大积分收敛定理的条件版本]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 68–70。

> [!info]- 使用处 · 高等概率论下册
> - [[条件控制收敛定理#^use-cond-dominated-proof0-1|条件控制收敛定理：证明用到条件 Fatou 引理]]
