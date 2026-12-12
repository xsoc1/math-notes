---
title: "Lax等价定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-09
note_type: theorem
source_section: "§2.3"
reference: "原书定理 2.3.18"
book_page: 104
exercise_range: ""
focus: "为什么稳定性估计要作用于逆算子"
---

# 09.19　Lax等价定理

> [!important] 原书定理 2.3.18 · 第 104 页
> Banach 空间间有界线性双射 $T_n,T:X\to Y$ 满足相容性 $T_nx\to Tx$（每个 $x$）。则对每个 $y$ 有 $T_n^{-1}y\to T^{-1}y$，当且仅当稳定性 $\sup_n\|T_n^{-1}\|<\infty$ 成立。

^fa-09-19

## 1. 为什么稳定性估计要作用于逆算子

**证明：** 各逆由[[Banach逆算子定理#^fa-09-07|Banach逆算子定理]]有界。若解逐点收敛，对逆族在 $Y$ 上用[[共鸣定理#^fa-09-16|共鸣定理]]得稳定性。反向固定 $y$，令 $x=T^{-1}y$。这里需把相容性作用在固定向量上。由于 $T_n^{-1}T_nx=x$ 且 $y=Tx$，误差可写为

$$
T_n^{-1}y-T^{-1}y=T_n^{-1}(Tx-T_nx).
$$

括号中只出现一个固定的精确解 $x$，所以相容性足够。若将 $T_n-T$ 作用于随 $n$ 变化的近似解，就不能直接使用逐点收敛假设。

由稳定性便有

$$
\|T_n^{-1}y-x\|\le\|T_n^{-1}\|\cdot\|Tx-T_nx\|\to0.
$$

$\square$

## 2. 几何意义

求解误差由方程残差乘以逆的放大率控制。

## 3. 例题与解答

若右端也变化，$y_n\to y$，只需在原估计右边再加 $M\|y_n-y\|$，其中 $M$ 为逆族统一界。

> [!warning] 反例与条件辨析
> 在 $\ell^2$ 上仅把第 $n$ 坐标缩为 $1/n$，则 $T_nx\to x$，逆范数为 $n$。取 $y=(1/k)_k$，逆解第 $n$ 坐标误差 $1-1/n$，故不收敛。

---

[[Baire纲与基本定理导读#^fa-idx-09-19|09 · Baire纲与基本定理 · 返回本条]]
