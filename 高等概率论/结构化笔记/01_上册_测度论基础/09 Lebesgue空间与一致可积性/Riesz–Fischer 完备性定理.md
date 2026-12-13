---
title: "Riesz–Fischer 完备性定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.2"
source_pages: "PDF 234–240"
aliases: ["袁书上册 · Riesz–Fischer 完备性定理"]
---

# Riesz–Fischer 完备性定理

> [!note] 定理 · 09.02.02
> $1\le p<\infty$ 的 $L^p$ 是 Banach 空间；$0<p<1$ 时对 $d(f,g)=\int|f-g|^p$ 是完备度量空间。

^rf

## 1. 证明与推导

**证明：** 三角不等式分别由 [[Minkowski 不等式#^mink|Minkowski 不等式]]与[[幂和不等式#^cr|幂和不等式]]。[[Lp 收敛与基本列#^lpc|Lp 收敛与基本列]]的基本列依测度基本，按[[依测度基本列的收敛#^imcomplete|依测度基本列的收敛]]、[[Riesz 子列原理#^riesz|Riesz 子列原理]]得有限极限 $f$ 和几乎处处收敛子列 $f_{n_k}$。固定 $m$ 用 [[Fatou 引理#^fatou|Fatou 引理]]得 $\int|f_m-f|^p\le\liminf_k\int|f_m-f_{n_k}|^p$。右方随 $m$ 趋零，故差在空间内，再由幂和估计得 $f\in L^p$。 $\square$ ^proof

## 2. 几何直观

从基本列中抽出相邻差的范数可求和的子列。控制这些差的绝对值之和，就能先得到几乎处处极限，再证明范数收敛。

当 $p=2$ 时，对子 $\sigma$-代数使用同一完备性定理，就能说明可用来预测的随机变量[[泛函分析/结构化笔记/01_度量空间及其完备化/闭子空间的完备性#^fa-01-07|构成闭子空间]]。见[[从正交到独立_Hilbert空间中的概率论#^projection|条件期望的投影证明]]。 ^use-prediction-complete

## 3. 例题

> [!example] 多项式在 $L^2[0,1]$ 中的基本列一定有平方可积极限吗？

**解：** 有，即使它不再是多项式。

## 4. 反例与边界

连续函数子空间未必完备：用宽 $1/n$ 的线性斜坡逼近单位阶跃，极限无连续代表。

---

[[Lebesgue空间与一致可积性#^section-9-2|§9.2 三类 Lebesgue 空间]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 234–240。

> [!info] 在哪些地方用到 · 1
> 泛函分析：[[泛函分析/结构化笔记/06_Hilbert空间与正交方法/正交分解定理#^use-prediction-closed|正交分解：预测子空间为何闭]]

> [!info]- 使用处 · 高等概率论下册
> - [[信息与条件平均#^use-projection-proof0-1|信息与条件平均：推导用到完备性]]
> - [[Kolmogorov 收敛准则#^use-variance-series-proof0-1|Kolmogorov 收敛准则：证明用到完备性]]
