---
title: "Gelfand谱半径公式"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-12
note_type: theorem
source_section: "§2.6"
reference: "原书定理 2.6.12"
book_page: 161
exercise_range: ""
---

# Gelfand谱半径公式

> [!important] 原书定理 2.6.12 · 第 161 页
> 非零复 Banach 空间上 $A\in L(X)$ 满足
>
> $$
> r(A)=\lim_{n\to\infty}\|A^n\|^{1/n}=\inf_{n\ge1}\|A^n\|^{1/n}.
> $$

^fa-12-14

## 证明

若 $\lambda\in\sigma(A)$，则 $\lambda^n I-A^n$ 分解为 $\lambda I-A$ 与一个可交换多项式因子的积。若积可逆，两因子因可交换均可逆，矛盾。由[[FA12_12_有界算子的谱非空紧|有界算子的谱非空紧]]得 $r(A)\le\|A^n\|^{1/n}$。

取 $s>r(A)$。大圆上由[[FA12_08_Neumann级数|Neumann级数]]展开 $R_\lambda=\sum_{k\ge0}A^k/\lambda^{k+1}$。给定 $X$ 与 $X^*$ 单位球中的 $x,f$，逐项积分再用[[FA12_11_预解式的解析性|预解式的解析性]]及 Cauchy 定理把大圆缩至半径 $s$：

$$
f(A^nx)=\frac1{2\pi i}\int_{|\lambda|=s}\lambda^n f(R_\lambda x)\,d\lambda.
$$

因此由[[FA10_05_范数的对偶刻画|范数的对偶刻画]]，$\|A^n\|\le s^{n+1}\max_{|\lambda|=s}\|R_\lambda\|$。开 $n$ 次方取上极限，再令 $s\downarrow r(A)$，与第一步合并。 $\square$

## 几何意义

谱半径量度多次作用后的平均指数增长率；前几步即使放大，也不决定长期增长。

## 例题与解答

若 $r(A)<1$，取 $r(A)<q<1$，则充分大时 $\|A^n\|\le q^n$，故 $\sum A^n$ 收敛并给出 $(I-A)^{-1}$，无需 $\|A\|<1$。

> [!warning] 反例与条件辨析
> 不能删去 $n$ 次根。$A=2I$ 时 $\|A^n\|=2^n\to\infty$，而谱半径为二。

---

[[FA12_00_谱理论初步导读|12 · 谱理论初步]] · [[00_泛函分析学习总览|前两章总览]]
