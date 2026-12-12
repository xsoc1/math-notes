---
title: "Poisson方程的弱解"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-08
note_type: theorem
source_section: "§2.2"
reference: "原书定理 2.2.3"
book_page: 86
exercise_range: ""
---

# Poisson方程的弱解

> [!important] 原书定理 2.2.3 · 第 86 页
> 有界开集 $\Omega$，实 $f\in L^2(\Omega)$。存在唯一 $u\in H_0^1(\Omega)$ 满足 $\int\nabla u\cdot\nabla v=\int fv$ 对每个 $v\in H_0^1$ 成立。

^fa-08-03

## 证明

用[[FA06_09_零边界能量空间|零边界能量空间]]的梯度内积。由[[FA06_04_Cauchy–Schwarz不等式|Cauchy–Schwarz不等式]]及[[FA06_08_Poincaré不等式|Poincaré不等式]]，$|\int fv|\le C_P\|f\|_2\|\nabla v\|_2$，故右端在该内积下连续。用[[FA08_01_Hilbert空间的Riesz表示|Hilbert空间的Riesz表示]]得唯一表示元。取 $v=u$ 得 $\|\nabla u\|_2\le C_P\|f\|_2$，若 $u=0$ 则左端为零，无须约去范数。 $\square$

## 几何意义

把右端荷载沿每个试探方向的读数，转换成同一个能量空间向量。

## 例题与解答

在 $(0,1)$ 取 $f=1$。$u=t(1-t)/2$ 端值为零且 $-u''=1$；分部积分并由稠密性推广到所有测试函数，即为唯一弱解。

> [!warning] 反例与条件辨析
> 若改成全 $H^1$ 且无零阶项，取 $v=1$ 强制 $\int f=0$；即使 $f=0$ 也有全部常数解。

---

[[FA08_00_Riesz表示与变分问题导读|08 · Riesz表示与变分问题]] · [[00_泛函分析学习总览|前两章总览]]
