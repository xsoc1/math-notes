---
title: "Kimball 不等式"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.1"
source_pages: "PDF 226–233"
aliases: ["袁书上册 · Kimball 不等式"]
---

# Kimball 不等式

> [!note] 定理 · 09.01.05
> 实随机变量 $X$ 的同向单调变换 $f,g$ 满足 $E[f(X)g(X)]\ge Ef(X)Eg(X)$，这里两函数及乘积均可积；反向单调则反号。

^kim

## 1. 证明与推导

**证明：** 对每个 $x,y$，两增量的乘积非负。先固定 $x$ 用 $X$ 的分布对 $y$ 积分，再对 $x$ 积分，由[[积分的线性与估计#^lin|积分线性性]]得两倍目标差非负。 $\square$ ^proof

## 2. 几何直观

对同一个随机变量的两次取值，两个同向单调函数的增量总是同号或有一个为零。因此增量之积非负，取平均便得到相应的协方差估计。

## 3. 例题

> [!example] 取 $f=g$ 为恒等函数得到什么？

**解：** 二阶矩至少为均值平方，正是[[方差#^var|方差]]非负。 ^example

## 4. 反例与边界

一升一降时不能保原方向：公平符号 $X$ 与 $-X$ 的乘积均值负一。

---

[[Lebesgue空间与一致可积性#^section-9-1|§9.1 几个重要的积分不等式]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 226–233。
