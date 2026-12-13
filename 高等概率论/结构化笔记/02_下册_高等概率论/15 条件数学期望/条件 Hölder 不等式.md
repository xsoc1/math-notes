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
> 共轭指数 $1<p,q<\infty$，$X\in L^p,Y\in L^q$，记
>
> $$
> A=(E_{\mathcal G}|X|^p)^{1/p},B=(E_{\mathcal G}|Y|^q)^{1/q},
> $$
>
> 则 $E_{\mathcal G}|XY|\le AB$。

^cond-holder

## 1. 证明

**证明：** 普通 [[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Hölder 不等式#^holder|Hölder 不等式]]确保可积。用 $A+\epsilon,B+\epsilon$ 分别归一化，套 $uv\le u^p/p+v^q/q$ 再作条件平均，用[[条件期望提出已知因子#^known-factor|提出已知因子]]得商的条件平均至多一。令 $\epsilon=1/n$ 趋零。 $\square$ ^use-cond-holder-proof0-1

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
