---
title: "条件 Hölder 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch15]
note_type: 定理
source_volume: 下册
source_chapter: "第 15 章"
section: "15.2"
source_pages: "PDF 70–72"
reference: "§15.2.2 条件不等式"
sequence: 1500206
focus: "每组有自己的长度单位。"
aliases: ["袁书下册 · 条件 Hölder 不等式"]
---

# 条件 Hölder 不等式

> [!note] 定理 · 15.02.06
> 设 $\mathcal G$ 是事件域的子 $\sigma$ 代数，记 $E_{\mathcal G}Z=E(Z\mid\mathcal G)$。设 $1<p,q<\infty$，$1/p+1/q=1$。对任意实随机变量 $X,Y$，记
>
> $$
> A=(E_{\mathcal G}|X|^p)^{1/p},B=(E_{\mathcal G}|Y|^q)^{1/q},
> $$
>
> 则 $E_{\mathcal G}|XY|\le AB$ 几乎处处成立，允许条件矩为无穷，约定 $0\cdot\infty=0$。

^cond-holder

## 1. 证明

**证明：** 先设 $X\in L^p,Y\in L^q$。普通 [[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Hölder 不等式#^holder|Hölder 不等式]]确保可积。用 $A+\epsilon,B+\epsilon$ 分别归一化，套 $uv\le u^p/p+v^q/q$ 再作条件平均，用[[条件期望提出已知因子#^known-factor|提出已知因子]]得下式： ^use-cond-holder-proof0-1

$$
\frac{E_{\mathcal G}|XY|}{(A+\epsilon)(B+\epsilon)}
\le \frac{A^p}{p(A+\epsilon)^p}+\frac{B^q}{q(B+\epsilon)^q}
\le1.
$$

乘回分母，令 $\epsilon=1/n$ 趋于零。一般地，对 $|X|\wedge n,|Y|\wedge n$ 应用已证不等式。由[[条件单调收敛定理#^cond-monotone|条件单调收敛定理]]，左端递增到 $E_{\mathcal G}|XY|$，右端两因子分别递增到 $A,B$。在 $A=0$ 或 $B=0$ 处，相应因子的每个截断值都为零，左端也为零；在其余各点直接取乘积极限即可。 $\square$ ^holder-truncation

## 2. 几何与概率意义

通常的 Hölder 不等式用两个常数范数控制乘积积分。取条件期望后，相应的两个界随可用信息而变，不等式几乎处处成立。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取 $p=q=2,Y=1$ 得什么？

**解：** 条件一阶绝对矩不超过条件均方根。

## 4. 反例与边界

若某组长度为零，直接相除不合法；加正数后取极限同时覆盖该组。

---

[[第 15 章 条件数学期望#^entry-cond-holder|返回 §15.2.2 条件不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 70–72。

> [!info]- 使用处 · 高等概率论下册
> - [[条件 Minkowski 不等式#^use-cond-minkowski-proof0-1|条件 Minkowski 不等式：证明用到条件 Hölder]]
