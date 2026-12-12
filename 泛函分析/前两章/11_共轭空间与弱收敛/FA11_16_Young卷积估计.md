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
---

# Young卷积估计

> [!important] 定理 · 原书引理 2.5.14 · 第 140 页
> 在 $\mathbb R^d$ 上，若 $k\in L^1$，$u\in L^p$，$1\le p\le\infty$，则卷积几乎处处有定义，$\|k*u\|_p\le\|k\|_1\|u\|_p$。

^fa-11-16

## 证明

若 $k=0$ 几乎处处，卷积为零。以下设 $\|k\|_1>0$。若 $p<\infty$，以 $|k(y)|\,dy/\|k\|_1$ 为概率测度，先取绝对值再用 Jensen 不等式，得

$$
|(k*u)(x)|^p\le\|k\|_1^{p-1}\int |k(y)||u(x-y)|^p\,dy.
$$

右边由 Tonelli 和平移不变性可积，亦保证原卷积绝对收敛几乎处处。若 $p=\infty$，直接用[[FA04_10_本性上界与无穷范数|本性上界与无穷范数]]控制输入。 $\square$

## 几何意义

卷积是把不同平移叠加；每次平移不改长度，所有权重的绝对值总和控制放大率。

## 例题与解答

取非负核积分为一，得算子范数至多一。在 $L^\infty$ 上代常一函数即知等号成立。

> [!warning] 反例与条件辨析
> 不能把 $\|k\|_1$ 换成 $|\int k|$。令 $k=1_{[0,1]}-1_{[1,2]}$、$u=1_{[0,1]}$，则核积分为零但 $(k*u)(x)=x$ 于 $0<x<1$。

> [!abstract] 哪些笔记用到了本条
> [[FA11_30_Fourier系数的Cesàro判据|Fourier系数的Cesàro判据]] · [[FA11_31_卷积算子的共轭|卷积算子的共轭]]

---

[[FA11_00_共轭空间与弱收敛导读|11 · 共轭空间与弱收敛]] · [[00_泛函分析学习总览|前两章总览]]
