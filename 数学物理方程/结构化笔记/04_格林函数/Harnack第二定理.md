---
title: "Harnack 第二定理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定理"
source_chapter: "04　格林函数"
focus: "一点收敛怎样控制整列的尾差"
---

# 04.15　Harnack 第二定理

> [!important] 定理 04.15
> 连通开集上单调递增的调和函数列若在一点 $p$ 收敛到有限值，则在每个紧集上一致收敛到同一调和函数。

^pde-hsecond

## 1. 一点收敛怎样控制整列的尾差

**证明：** 取任意紧集 $K$，先补入 $p$。对 $m\ge n$，差 $u_m-u_n$ 非负且调和，故 [[Harnack不等式#^pde-har|Harnack 不等式]]给出 ^use-hsecond-step1

$$
\sup_K|u_m-u_n|\le C_{K\cup\{p\}}(u_m(p)-u_n(p)).
$$

常数不依赖 $m,n$，右侧随两指标趋于无穷而趋零。逐点极限在重叠紧集上一致，由 [[Harnack第一定理#^pde-hfirst|Harnack 第一定理]]在各内部闭球上得调和性。 $\square$ ^use-hsecond-step3

## 2. 几何意义

单调性保证后项与前项的差是非负调和函数。于是可以用 Harnack 不等式把一点处的误差估计推广到整个紧集。

## 3. 例题与解答

> [!example] 自拟例题
> 若一点处递增到无穷会怎样？

**解：** 对 $u_n-u_1$ 用反向比较，$\inf_K(u_n-u_1)\ge (u_n(p)-u_1(p))/C$，故在紧集上一致发散到正无穷。

## 4. 反例与条件辨析

$u_n(x)=nx_1$ 在原点恒为零，在别处可能发散；没有单调性，差函数不再非负。

---

[[格林函数#调和函数的性质|04 · 调和函数的性质]] · [[格林函数#^entries-hfirst|单元连读 · 4.3.1 Harnack 第一定理与第二定理]]
