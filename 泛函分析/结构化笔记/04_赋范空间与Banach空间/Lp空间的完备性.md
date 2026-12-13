---
title: "Lp空间的完备性"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-04
note_type: theorem
source_section: "§1.4"
reference: "原书例 1.4.11，补证 Riesz–Fischer 定理"
book_page: 27
exercise_range: "1.2.4"
focus: "如何同时得到几乎处处收敛与范数收敛"
---

# 04.09　Lp空间的完备性

> [!important] Riesz–Fischer 定理 · 原书例 1.4.11 · 第 27 页（补证）
> 设 $(\Omega,\mathcal A,\mu)$ 为测度空间，$1\le p<\infty$。将满足 $\|f\|_p=(\int|f|^p\,d\mu)^{1/p}<\infty$ 的可测标量函数按几乎处处相等取商，所得 $L^p(\mu)$ 是 Banach 空间。

^fa-04-09

## 1. 如何同时得到几乎处处收敛与范数收敛

**证明：** [[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Minkowski 不等式#^mink|Minkowski 不等式]]给出三角不等式，其余范数公理由取等价类及积分性质得到。用[[绝对可和级数判据#^fa-04-08|绝对可和级数判据]]，设 $C=\sum_n\|u_n\|_p<\infty$。逐项选取可测代表元，置 $g_N=\sum_{n\le N}|u_n|$。由三角不等式，$\int g_N^p\le C^p$。非负函数 $g_N^p$ 单调递增，故[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/单调收敛定理#^levi|单调收敛定理]]给出 ^use-lp-partial-sums

$$
\int\Big(\sum_{n\ge1}|u_n|\Big)^p\le C^p.
$$

于是绝对值级数几乎处处有限。在该集合上定义 $f=\sum_nu_n$，其余点取零。由上式 $f\in L^p$。

最后必须回到范数。把上述估计用于从第 $N+1$ 项起的级数，有

$$
\left\|f-\sum_{n=1}^N u_n\right\|_p\le\sum_{n>N}\|u_n\|_p\longrightarrow0.
$$

从而级数确在 $L^p$ 中收敛。 $\square$

## 2. 几何意义

两个可测函数若只在零测集上不同，范数便相同。因此，极限由一个几乎处处相等的函数类给出。

## 3. 例题与解答

在 $\mathbb N$ 上取[[高等概率论/结构化笔记/01_上册_测度论基础/04 测度与概率测度/计数测度与离散测度#^atom|计数测度]]便得到 $\ell^p$ 的完备性；截断误差的 $p$ 次方正是尾和。 ^use-lp-counting

> [!warning] 反例与条件辨析
> 在 $[0,1]$ 上取 Lebesgue 测度。若不取商，单点示性函数虽不恒为零，积分范数却为零。若改用计数测度，同一个函数的范数为 $1$。

**对应习题**　[[泛函分析讲义上册习题册#1.2.4|1.2.4]]

> [!abstract] 哪些笔记用到了本条
> [[Sobolev空间的完备化定义#^use-sobolev-limits|Sobolev空间的完备化定义]] · [[Hilbert空间#^example|Hilbert空间]] · [[共鸣定理#^example-convergence|共鸣定理]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/17_广义解与广义函数解/一阶Sobolev空间#^use-sobolev-components|一阶 Sobolev 空间：逐分量取极限]]

---

[[赋范空间与Banach空间导读#^fa-idx-04-09|04 · 赋范空间与Banach空间 · 返回本条]]
