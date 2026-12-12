---
title: "Banach–Alaoglu定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "原书定理 2.5.29"
book_page: 149
exercise_range: ""
---

# Banach–Alaoglu定理

> [!important] 原书定理 2.5.29 · 第 149 页
> 赋范空间 $X$ 的对偶闭单位球在弱星拓扑下紧。

^fa-11-29

## 证明

把每个 $f$ 送到 $(f(x))_{x\in X}$，放进紧圆盘乘积 $\prod_x\{z:|z|\le\|x\|\}$。由 Tychonoff 乘积定理该乘积紧。线性条件 $z_{\alpha x+\beta y}=\alpha z_x+\beta z_y$ 逐条定义闭集，它们的交恰是单位球的像。由[[FA11_20_弱星收敛|弱星收敛]]，子空间拓扑就是弱星拓扑，故紧。 $\square$

## 几何意义

每个读数局限于一个紧区间或圆盘；线性关系把所有彼此相容的读数筛成闭集。

## 例题与解答

若 $X$ 自反，对 $X^*$ 应用定理，$J_X$ 将 $X$ 的弱单位球逐坐标对应到 $X^{**}$ 的弱星单位球，故原球弱紧。

> [!warning] 反例与条件辨析
> 令 $I=\mathcal P(\mathbb N)$，$X=\ell^1(I)$，$f_n(E)=1_{\{n\in E\}}$ 为有界坐标族，依求和定义单位球中泛函。给任何子列 $n_k$，取 $E=\{n_2,n_4,\ldots\}$，在 $e_E$ 上读数交替，故无弱星收敛子列。

> [!abstract] 哪些笔记用到了本条
> [[FA11_25_可分空间对偶球的弱星子列|可分空间对偶球的弱星子列]]

---

[[FA11_00_共轭空间与弱收敛导读|11 · 共轭空间与弱收敛]] · [[00_泛函分析学习总览|前两章总览]]
