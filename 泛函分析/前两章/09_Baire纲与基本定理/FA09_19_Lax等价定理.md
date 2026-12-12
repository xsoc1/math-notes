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
---

# Lax等价定理

> [!important] 原书定理 2.3.18 · 第 104 页
> Banach 空间间有界线性双射 $T_n,T:X\to Y$ 满足相容性 $T_nx\to Tx$（每个 $x$）。则对每个 $y$ 有 $T_n^{-1}y\to T^{-1}y$，当且仅当稳定性 $\sup_n\|T_n^{-1}\|<\infty$ 成立。

^fa-09-19

## 证明

各逆由[[FA09_07_Banach逆算子定理|Banach逆算子定理]]有界。若解逐点收敛，对逆族在 $Y$ 上用[[FA09_16_共鸣定理|共鸣定理]]得稳定性。反向令 $x=T^{-1}y$，则

$$
\|T_n^{-1}y-x\|\le\|T_n^{-1}\|\cdot\|Tx-T_nx\|\to0.
$$

$\square$

## 几何意义

求解误差由方程残差乘以逆的放大率控制。

## 例题与解答

若右端也变化，$y_n\to y$，只需在原估计右边再加 $M\|y_n-y\|$，其中 $M$ 为逆族统一界。

> [!warning] 反例与条件辨析
> 在 $\ell^2$ 上仅把第 $n$ 坐标缩为 $1/n$，则 $T_nx\to x$，逆范数为 $n$。取 $y=(1/k)_k$，逆解第 $n$ 坐标误差 $1-1/n$，故不收敛。

---

[[FA09_00_Baire纲与基本定理导读|09 · Baire纲与基本定理]] · [[00_泛函分析学习总览|前两章总览]]
