---
title: "Young卷积估计"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "原书引理 2.5.14"
book_page: 140
exercise_range: ""
focus: "概率权重与范数中幂次怎样抵消"
---

# 11.16　Young卷积估计

> [!important] 定理 · 原书引理 2.5.14 · 第 140 页
> 在 $\mathbb R^d$ 上，若 $k\in L^1$，$u\in L^p$，$1\le p\le\infty$，则[[数学物理方程/结构化笔记/17_广义解与广义函数解/卷积#^pde-conv|卷积]]几乎处处有定义，$\|k*u\|_p\le\|k\|_1\|u\|_p$。

^fa-11-16

## 1. 概率权重与范数中幂次怎样抵消

**证明：** 若 $k=0$ 几乎处处，卷积为零。以下设 $\|k\|_1>0$。若 $p<\infty$，以 $|k(y)|\,dy/\|k\|_1$ 为概率测度，先取绝对值再用 [[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Jensen 不等式#^jens|Jensen 不等式]]，得 ^use-young-probability

$$
|(k*u)(x)|^p\le\|k\|_1^{p-1}\int |k(y)||u(x-y)|^p\,dy.
$$

右边由 [[高等概率论/结构化笔记/01_上册_测度论基础/10 乘积空间上的测度与积分/Tonelli 定理#^tonelli|Tonelli]] 和平移不变性可积，亦保证原卷积绝对收敛几乎处处。若 $p=\infty$，直接用[[本性上界与无穷范数#^fa-04-10|本性上界与无穷范数]]控制输入。 ^use-young-tonelli

对 $1\le p<\infty$，将估计对 $x$ 积分。由[[高等概率论/结构化笔记/01_上册_测度论基础/04 测度与概率测度/平移不变性#^trans|平移不变性]]，$\int |u(x-y)|^p\,dx=\|u\|_p^p$ 与 $y$ 无关。因此 ^use-young-translation

$$
\|k*u\|_p^p\le\|k\|_1^{p-1}\int |k(y)|\,\|u\|_p^p\,dy=\|k\|_1^p\|u\|_p^p.
$$

开 $p$ 次方就得到常数为一的估计。 $\square$

## 2. 几何意义

卷积可以看成对函数的各个平移作加权积分。平移保持范数，因而核的绝对值积分给出放大倍数的上界。

## 3. 例题与解答

取非负核积分为一，得算子范数至多一。在 $L^\infty$ 上代常一函数即知等号成立。

> [!warning] 反例与条件辨析
> 不能把 $\|k\|_1$ 换成 $|\int k|$。令 $k=1_{[0,1]}-1_{[1,2]}$、$u=1_{[0,1]}$，则核积分为零但 $(k*u)(x)=x$ 于 $0<x<1$。

> [!abstract] 哪些笔记用到了本条
> [[Fourier系数的Cesàro判据#^proof-estimate|Fourier系数的Cesàro判据]] · [[卷积算子的共轭#^use-convolution-adjoint|卷积算子的共轭]]

---

[[共轭空间与弱收敛导读#^fa-idx-11-16|11 · 共轭空间与弱收敛 · 返回本条]]

> [!info]- 使用处 · 高等概率论下册
> - [[独立和的分布与密度#^use-sum-law-proof0-2|独立和的分布与密度：证明用到Young 卷积估计]]
