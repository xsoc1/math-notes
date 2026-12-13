---
title: "平面上的 Poisson 括号"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§B.3 · 定义 B.3"
---

# 平面上的 Poisson 括号

> [!note] 定义 · 条目 B.04
> 在 $(x,p)$ 平面上，光滑实函数的标准 Poisson 括号为 $\{f,g\}=f_xg_p-g_xf_p$。固定左输入时，令 $X_f(g)=\{f,g\}$，故 Hamilton 向量场为 $X_f=-f_p\partial_x+f_x\partial_p$。

^la-poisson

[[导读 · 向量场与微分算子#^index-la-poisson|附录 B 向量场与微分算子 · 定义 B.3 原文与同节条目]]

## 1. 几何意义

在平面上，$\{f,g\}$ 等于由 $\nabla f$ 和 $\nabla g$ 按此顺序张成的平行四边形的有向面积。由[[数学物理方程/结构化笔记/01_绪论/梯度与方向导数#^use-gradient-equality|梯度与等值面的正交关系]]，$X_f(f)=0$ 表明在正则点处 $X_f$ 沿 $f$ 的等值线。 ^use-hamilton-level

## 2. 例子

$\{x,p\}=1$。取 $f=(x^2+p^2)/2$，得到 $X_f=-p\partial_x+x\partial_p$。

## 3. 反例与边界

$\{f,g\}=0$ 不推出其中一个是常数。取 $f=x,g=x^2$，两梯度处处平行或为零。

> [!info] 在哪些地方用到
> [[Hamilton向量场与Jacobi恒等式#1. 证明|Hamilton 向量场与 Jacobi 恒等式]] · [[Hamilton方程与观测量的时间导数#1. 证明|Hamilton 方程与观测量的时间导数]]
