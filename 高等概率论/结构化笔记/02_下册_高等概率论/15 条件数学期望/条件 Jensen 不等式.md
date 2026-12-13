---
title: "条件 Jensen 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch15]
note_type: 定理
source_volume: 下册
source_chapter: "第 15 章"
section: "15.2"
source_pages: "PDF 70–72"
reference: "§15.2.2 条件不等式"
sequence: 1500205
focus: "把Jensen 的支撑线放到每一层信息上。"
aliases: ["袁书下册 · 条件 Jensen 不等式"]
---

# 条件 Jensen 不等式

> [!note] 定理 · 15.02.05
> 可积实变量 $X$ 与有限凸函数 $\varphi:\mathbb R\to\mathbb R$ 满足
>
> $$
> \varphi(E_{\mathcal G}X)\le E_{\mathcal G}\varphi(X),
> $$
>
> 右端可为正无穷。

^cond-jensen

## 1. 证明

**证明：** 在各有理点取支撑直线。凸函数在内紧区间斜率有界，故这些直线的上确界等于原函数。逐条用[[条件期望的塔式与保序性#^tower|保序与线性]]，去掉可列个例外集再取上确界。一条仿射下界保证负部可积。 $\square$ ^use-cond-jensen-proof0-1

## 2. 几何与概率意义

凸函数位于每条支撑直线上方。取条件期望时，仿射函数可以与条件期望交换，因而仍可用 [[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Jensen 不等式#^jens|Jensen 不等式中的支撑线方法]]估计凸函数。 ^use-cond-jensen-meaning1

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 条件平均会增大二阶矩吗？

**解：** 取平方后积分，得到收缩。

## 4. 反例与边界

若函数凹则方向反转；平凡信息和公平符号取负平方可见。

---

[[第 15 章 条件数学期望#^entry-cond-jensen|返回 §15.2.2 条件不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 70–72。
