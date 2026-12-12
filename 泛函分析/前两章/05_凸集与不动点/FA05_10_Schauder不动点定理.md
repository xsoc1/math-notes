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
focus: "从有限维不动点构造近似解"
---

# 05.10　Schauder不动点定理

> [!important] 原书定理 1.5.15 · 第 49 页
> 设 $X$ 是赋范空间，$C\subset X$ 为非空闭凸集，$T:C\to C$ 连续。若 $T(C)$ 在 $X$ 中列紧，则存在 $x\in C$ 使 $Tx=x$。特别地，若 $C$ 有界而 $T$ 是[[FA05_09_紧映射#^fa-05-09|紧映射]]，则像集的列紧性自动成立。

^fa-05-10

## 1. 从有限维不动点构造近似解

**证明：** 由[[FA03_04_Hausdorff列紧判据#^fa-03-04|Hausdorff列紧判据]]可取 $T(C)$ 中的有限 $\varepsilon$-网 $y_1,\ldots,y_m$。目标是将每个像点连续地送到这些网点的[[FA05_02_凸包#^fa-05-02|凸包]] $K$ 中，同时只移动不到 $\varepsilon$。直接选最近的网点可能造成跳跃，故改用加权平均。

### 1.1　构造连续的有限维近似

对 $y\in T(C)$，置 $w_i(y)=\max(0,\varepsilon-\|y-y_i\|)$，定义

$$
P:T(C)\to K,\quad P(y)=\frac{\sum_iw_i(y)y_i}{\sum_iw_i(y)}.
$$

至少有一个权重为正，故分母不为零且 $P$ 连续。将 $P(y)-y$ 写成 $y_i-y$ 的加权平均，正权重项满足 $\|y_i-y\|<\varepsilon$，故 $\|P(y)-y\|<\varepsilon$。

由 $C$ 凸知 $K\subset C$，且 $K$ 是紧单纯形在系数映射 $(t_i)\mapsto\sum_i t_iy_i$ 下的连续像。因此 $P\circ T:K\to K$ 满足[[FA05_08_Brouwer不动点定理#^fa-05-08|Brouwer不动点定理]]的条件，存在 $z_\varepsilon=P(Tz_\varepsilon)$。

### 1.2　由近似解取极限

取 $\varepsilon=1/n$，记 $x_n=z_{1/n}$，则 $\|x_n-Tx_n\|<1/n$。由列紧性抽得 $Tx_{n_j}\to x$。由于 $\|x_{n_j}-x\|\le 1/n_j+\|Tx_{n_j}-x\|$，故 $x_{n_j}\to x$。闭性保证 $x\in C$，连续性给出 $Tx=\lim_j Tx_{n_j}=x$。 $\square$

## 2. 几何意义

用连续加权代替不连续的最近网点选择，把无限维问题压到有限维凸包。

## 3. 例题与解答

[[FA05_12_连续右端的初值问题#^fa-05-12|连续右端的初值问题]]给出初值问题的应用：连续有界右端 $|F|\le M$ 的标量初值问题，在 $hM\le b$ 时[[FA02_05_Picard局部存在唯一性#^fa-02-05|积分映射]]保持闭球，且输出共享 Lipschitz 常数 $M$。由[[FA03_12_Arzelà–Ascoli定理#^fa-03-12|Arzelà–Ascoli定理]]与本定理得局部解，无须右端 Lipschitz。

> [!warning] 反例与条件辨析
> $\ell^2$ 单位闭球上 $Tx=(\sqrt{1-\|x\|^2},x_1,\ldots)$ 连续自映。固定点各坐标相等，只能全零，而 $T0=e_1$。像含 $e_{n+1}$，不列紧。

**对应习题**　[[泛函分析讲义上册习题册#1.5.3|1.5.3]] · [[泛函分析讲义上册习题册#1.5.4|1.5.4]] · [[泛函分析讲义上册习题册#1.5.6|1.5.6]]

> [!abstract] 哪些笔记用到了本条
> [[FA05_12_连续右端的初值问题|连续右端的初值问题]]

---

[[FA05_00_凸集与不动点导读|05 · 凸集与不动点]] · [[00_泛函分析学习总览|前两章总览]]
