---
title: "实Hahn–Banach定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-10
note_type: theorem
source_section: "§2.4"
reference: "原书定理 2.4.1"
book_page: 108
exercise_range: "2.4.2"
---

# 实Hahn–Banach定理

> [!important] 原书定理 2.4.1 · 第 108 页
> 实线性空间 $X$ 上给定[[FA04_16_次线性泛函|次线性泛函]] $p$。若子空间 $M$ 上的线性泛函 $f\le p$，则存在线性延拓 $F:X\to\mathbb R$，仍有 $F\le p$。

^fa-10-01

## 证明

取 $v\notin M$。令 $F(m+tv)=f(m)+tc$。按 $t$ 的正负分别除以 $|t|$，得 $c$ 的全部限制：

$$
\sup_{m\in M}[f(m)-p(m-v)]\le c\le\inf_{n\in M}[p(n+v)-f(n)].
$$

因为 $f(m+n)\le p(m+n)\le p(m-v)+p(n+v)$，左边的每一项都不大于右边的每一项，故可取实数 $c$。

将受控延拓按延伸关系排序，每条链取并仍是受控延拓。由[[FA06_12_Zorn引理|Zorn引理]]有极大元；若定义域还不满，以上步骤可以再走一次，矛盾。 $\square$

## 几何意义

只需选定新方向上的斜率。上下两个包络不交叉，正是次可加性的作用。

## 例题与解答

在 $\mathbb R^2$ 上取 $p(x,y)=|x|+|y|$，从 $f(x,0)=x$ 延拓。令 $v=(0,1)$，上下界为 $-1,1$，所以全部解是 $x+cy$，$|c|\le1$。

> [!warning] 反例与条件辨析
> 若只要求正齐次，取 $p(x,y)=\min(|x+y|,|x-y|)$。原轴上仍容许 $f=x$，但两条对角线上 $p=0$，延拓须同时在两条直线上为零，不可能。

**对应习题**　[[泛函分析讲义上册习题册#2.4.2|2.4.2]]

> [!abstract] 哪些笔记用到了本条
> [[FA04_16_次线性泛函|次线性泛函]] · [[FA10_02_复Hahn–Banach定理|复Hahn–Banach定理]] · [[FA10_03_非零线性泛函的几何判据|非零线性泛函的几何判据]] · [[FA10_04_保范延拓定理|保范延拓定理]] · [[FA10_12_内点凸集与外点分离|内点凸集与外点分离]]

---

[[FA10_00_Hahn–Banach与凸分离导读|10 · Hahn–Banach与凸分离]] · [[00_泛函分析学习总览|前两章总览]]
