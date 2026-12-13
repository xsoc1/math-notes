---
title: "Dirichlet 问题"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "边界上给的是函数值"
---

# 02.07　Dirichlet 问题

> [!info] 定义 02.07
> 第一边值问题在 $\Omega$ 内指定 $-\Delta u=f$，在 $\partial\Omega$ 上指定 $u=g$。经典解要求 $u\in C^2(\Omega)\cap C(\overline\Omega)$ 并逐点满足两式。

^pde-dir

## 1. 边界上给的是函数值

若有延拓 $G\in C^2(\Omega)\cap C(\overline\Omega)$ 满足 $G|_{\partial\Omega}=g$，则 $w=u-G$ 仍属于同一函数类。逐式相减得 $w|_{\partial\Omega}=0$ 和 $-\Delta w=f+\Delta G$。解出新的 [[Poisson方程#^pde-poisson|Poisson 方程]]后把 $G$ 加回。 ^use-dir-step1

## 2. 几何意义

Dirichlet 条件规定边界上每一点的函数值。将解画成图面时，它的边缘必须通过给定的边界曲线。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $-u''=2,\ u(0)=1,\ u(1)=3$。

**解：** 线性延拓 $G=1+2x$ 满足 $G''=0$，剩余零边值解是 $x(1-x)$，故 $u=1+3x-x^2$。

## 4. 反例与条件辨析

区间上 $u=x(1-x)$ 和 $0$ 端点相同但内部不同。只有边值、没有内部方程时不能确定函数。

> [!abstract] 在哪里用到 · 2
> [[Dirichlet最大模稳定性#^pde-stab|Dirichlet 最大模稳定性 · 陈述]] · [[Green函数的零边值#^use-gzero-step1|Green 函数的零边值 · 证明]]

---

[[调和方程#分篇索引|02 · 单元索引]] · [[调和方程#^entries-dir|单元连读 · 2.3.1 第一边值问题（Dirichlet 问题）]]
