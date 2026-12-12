---
title: "凸规划的Kuhn–Tucker条件"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-10
note_type: theorem
source_section: "§2.4"
reference: "原书定理 2.4.24"
book_page: 123
exercise_range: ""
---

# 凸规划的Kuhn–Tucker条件

> [!important] 原书定理 2.4.24 · 第 123 页
> 在凸域 $D$ 上，$f,g_1,\ldots,g_m$ 为实值凸函数，存在 $z\in D$ 使所有 $g_i(z)<0$。可行点 $x_*$ 极小化 $f$（约束 $g_i\le0$）当且仅当存在 $\lambda_i\ge0$，使 $x_*$ 在 $D$ 上极小化 $L=f+\sum\lambda_i g_i$ 且 $\lambda_i g_i(x_*)=0$。

^fa-10-22

## 证明

若最优，令 $S=\{(f(x)-f(x_*),g(x)):x\in D\}+\mathbb R_+^{m+1}$。由[[FA10_20_凸函数与上图集|凸函数与上图集]]，$S$ 凸且不交严格负正交象限。由[[FA10_13_两凸集的分离定理|两凸集的分离定理]]取非零权重 $(a,b)$ 分离，使其在 $S$ 上的读数较大。$S$ 可任意向上增加坐标，故各权重非负；负象限上确界为零。

于是 $a(f(x)-f(x_*))+b\cdot g(x)\ge0$。由[[FA10_21_严格可行性与正常乘子|严格可行性与正常乘子]]及严格可行点 $z$ 知 $a>0$。除以 $a$，令 $\lambda=b/a$；代 $x_*$ 得互补松弛，再代任意 $x$ 得极小性。反向对可行 $x$ 有 $f(x)\ge L(x)\ge L(x_*)=f(x_*)$。 $\square$

## 几何意义

先在目标与约束值组成的有限维空间中支撑，再把法向量的分量读成乘子。

## 例题与解答

令 $f(x)=(x-2)^2$，$g(x)=x-1$。候选 $x_*=1$，由 $L'(1)=-2+\lambda=0$ 得 $\lambda=2$。$L$ 凸且互补条件成立，故为最优。

> [!warning] 反例与条件辨析
> 在实轴上极小化 $x$，约束 $x^2\le0$。唯一可行点为零，但 $x+\lambda x^2$ 在零处导数恒为一，无乘子。这里没有严格可行点。

---

[[FA10_00_Hahn–Banach与凸分离导读|10 · Hahn–Banach与凸分离]] · [[00_泛函分析学习总览|前两章总览]]
