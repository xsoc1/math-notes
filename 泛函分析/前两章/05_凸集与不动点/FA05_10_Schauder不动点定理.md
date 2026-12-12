---
title: "Schauder不动点定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-05
note_type: theorem
source_section: "§1.5"
reference: "原书定理 1.5.15"
book_page: 49
exercise_range: "1.5.3、1.5.4、1.5.6"
---

# Schauder不动点定理

> [!important] 原书定理 1.5.15 · 第 49 页
> 赋范空间中非空闭凸集 $C$ 的连续自映射 $T$ 若 $T(C)$ 列紧，则有不动点。特别地，$C$ 有界时可要求 $T$ 为[[FA05_09_紧映射|紧映射]]。

^fa-05-10

## 证明

取 $T(C)$ 的有限 $\varepsilon$-网 $y_i$，令 $w_i(y)=(\varepsilon-\|y-y_i\|)_+$。定义

$$
P(y)=\frac{\sum_i w_i(y)y_i}{\sum_i w_i(y)}.
$$

分母正；有权重的点都距 $y$ 小于 $\varepsilon$，所以 $\|Py-y\|<\varepsilon$。这些网点的[[FA05_02_凸包|凸包]]是标准单形的连续像，紧且包含于 $C$。由[[FA05_08_Brouwer不动点定理|Brouwer不动点定理]]在此凸包上求 $PT$ 的不动点。

令 $\varepsilon=1/n$ 得 $x_n$ 满足 $\|x_n-Tx_n\|<1/n$。由列紧性抽 $Tx_{n_j}\to x$，则 $x_{n_j}\to x\in C$，连续性给 $Tx=x$。 $\square$

## 几何意义

用连续加权代替不连续的最近网点选择，把无限维问题压到有限维凸包。

## 例题与解答

[[FA05_12_连续右端的初值问题|连续右端的初值问题]]给出初值问题的应用：连续有界右端 $|F|\le M$ 的标量初值问题，在 $hM\le b$ 时[[FA02_05_Picard局部存在唯一性|积分映射]]保持闭球，且输出共享 Lipschitz 常数 $M$。由[[FA03_12_Arzelà–Ascoli定理|Arzelà–Ascoli定理]]与本定理得局部解，无须右端 Lipschitz。

> [!warning] 反例与条件辨析
> $\ell^2$ 单位闭球上 $Tx=(\sqrt{1-\|x\|^2},x_1,\ldots)$ 连续自映。固定点各坐标相等，只能全零，而 $T0=e_1$。像含 $e_{n+1}$，不列紧。

**对应习题**　[[泛函分析讲义上册习题册#1.5.3|1.5.3]] · [[泛函分析讲义上册习题册#1.5.4|1.5.4]] · [[泛函分析讲义上册习题册#1.5.6|1.5.6]]

> [!abstract] 哪些笔记用到了本条
> [[FA05_12_连续右端的初值问题|连续右端的初值问题]]

---

[[FA05_00_凸集与不动点导读|05 · 凸集与不动点]] · [[00_泛函分析学习总览|前两章总览]]
