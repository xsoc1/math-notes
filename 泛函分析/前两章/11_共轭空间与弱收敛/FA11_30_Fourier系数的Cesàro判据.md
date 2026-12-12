---
title: "Fourier系数的Cesàro判据"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "原书定理 2.5.30"
book_page: 150
exercise_range: ""
focus: "为什么弱收敛足以逐项识别 Fourier 系数"
---

# 11.30　Fourier系数的Cesàro判据

> [!important] 原书定理 2.5.30 · 第 150 页
> 圆周取归一化测度，$1<p<\infty$。双边数列 $c_k$ 是某 $L^p$ 函数的 Fourier 系数，当且仅当
>
> $$
> \sigma_n(t)=\sum_{|k|\le n}(1-|k|/(n+1))c_ke^{ikt}
> $$
>
> 的 $L^p$ 范数一致有界。

^fa-11-30

## 1. 为什么弱收敛足以逐项识别 Fourier 系数

**证明：** 若 $c_k=\widehat u(k)$，展开 $K_n=(n+1)^{-1}|\sum_{j=0}^n e^{ijt}|^2$ 得 $\sigma_n=K_n*u$，而 $K_n\ge0$ 且积分为一，按[[FA11_16_Young卷积估计#^fa-11-16|Young卷积估计]]在圆周上的同一估计即得。

反向，由[[FA11_02_Lp空间的共轭空间#^fa-11-02|Lp空间的共轭空间]]与[[FA11_10_自反空间#^fa-11-10|自反空间]]，圆周 $L^p$ 自反。用[[FA11_28_自反空间的弱收敛子列#^fa-11-28|自反空间的弱收敛子列]]取子列弱收敛于 $u$。固定 $k$，对 $e^{-ikt}$ 测试，子列系数一方面趋于 $\widehat u(k)$，另一方面趋于 $c_k$，故相等。

固定 $k\in\mathbb Z$ 后，$u\mapsto\int u(t)e^{-ikt}\,dt/(2\pi)$ 是连续线性泛函，因为指数函数属于 $L^q$。当 $n_j\ge|k|$ 时，从有限和直接积分得到 $\widehat{\sigma_{n_j}}(k)=(1-|k|/(n_j+1))c_k$。系数前的因子趋于一，故得 $\widehat u(k)=c_k$。同一条弱收敛子列对每个固定的 $k$ 都有效。 $\square$

## 2. 几何意义

先做三角加权抑制高频，再固定一个频率看极限，避免逐点处理整个级数。

## 3. 例题与解答

若 $\sum|c_k|<\infty$，则每个 $\|\sigma_n\|_p\le\sum|c_k|$，故必有对应函数；此时原级数甚至一致收敛。

> [!warning] 反例与条件辨析
> $p=1$ 时令 $c_k=1$，所得就是 $K_n$，一范数恒为一。但 $L^1$ 函数的 Fourier 系数由 Riemann–Lebesgue 引理必趋零，故不能如此表示。

---

[[FA11_00_共轭空间与弱收敛导读|11 · 共轭空间与弱收敛]] · [[00_泛函分析学习总览|前两章总览]]
