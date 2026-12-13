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
focus: "如何把右端估计成能量范数的倍数"
---

# 08.03　Poisson方程的弱解

> [!important] 原书定理 2.2.3 · 第 86 页
> 设 $\Omega\subset\mathbb R^n$ 为有界开集，$f\in L^2(\Omega)$ 为实函数。称 $u\in H_0^1(\Omega)$ 是 $-\Delta u=f$ 的齐次 Dirichlet 问题的弱解，如果对每个 $v\in H_0^1(\Omega)$ 都有
>
> $$
> \int_\Omega\nabla u\cdot\nabla v=\int_\Omega fv.
> $$
>
> 这样的弱解存在且唯一，并满足 $\|\nabla u\|_2\le C_P\|f\|_2$，其中 $C_P$ 为 Poincaré 常数。

^fa-08-03

## 1. 如何把右端估计成能量范数的倍数

**证明：** 在[[零边界能量空间#^fa-06-09|零边界能量空间]] $H=H_0^1(\Omega)$ 上取内积 $(u,v)_H=\int_\Omega\nabla u\cdot\nabla v$。于是左端已是内积，只需将右端识别为关于 $v$ 的连续线性泛函。令 $F(v)=\int_\Omega fv$。由 [[Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz不等式]]与 [[Poincaré不等式#^fa-06-08|Poincaré不等式]]， ^proof-bound

$$
|F(v)|\le\|f\|_2\|v\|_2\le C_P\|f\|_2\|v\|_H.
$$

第一步的 $\|v\|_2$ 并非本题使用的范数，第二步才给出了所需的连续性。由 [[Hilbert空间的Riesz表示#^fa-08-01|Hilbert空间的Riesz表示]]，存在唯一的 $u\in H$ 使 $F(v)=(v,u)_H$，实内积的对称性给出弱解等式。 ^proof

取 $v=u$，则 $\|u\|_H^2=F(u)\le C_P\|f\|_2\|u\|_H$。若 $u=0$ 结论成立，否则约去一个 $\|u\|_H$ 即可。 $\square$

## 2. 几何意义

右端对每个测试函数给出一个标量。表示定理把这些值统一写成测试函数与同一个弱解的能量内积。

## 3. 例题与解答

在 $(0,1)$ 取 $f=1$。$u=t(1-t)/2$ 端值为零且 $-u''=1$；分部积分并由稠密性推广到所有测试函数，即为唯一弱解。 ^use-poisson-interval

> [!warning] 反例与条件辨析
> 若改成全 $H^1$ 且无零阶项，取 $v=1$ 强制 $\int f=0$；即使 $f=0$ 也有全部常数解。

> [!abstract] 哪些笔记用到了本条
> 数学物理方程：[[数学物理方程/结构化笔记/05_强极值原理与第二边值问题的唯一性/椭圆方程的变分弱解#^use-dirichlet-example|齐次 Dirichlet 问题的区间例子]]

---

[[Riesz表示与变分问题导读#^fa-idx-08-03|08 · Riesz表示与变分问题 · 返回本条]]
