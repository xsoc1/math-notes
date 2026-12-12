---
title: "仿射子空间的Mazur分离"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-10
note_type: theorem
source_section: "§2.4"
reference: "对照原书 §2.4"
book_page: 119
exercise_range: ""
---

# 仿射子空间的Mazur分离

> [!important] 定理 · 对照原书 §2.4 · 第 119 页
> 实赋范空间中，设凸集 $C$ 有内点，仿射子空间 $a+M$ 与 $\operatorname{int}C$ 不交。存在闭超平面包含 $a+M$ 且不交 $\operatorname{int}C$。

^fa-10-16

## 证明

由[[FA10_13_两凸集的分离定理|两凸集的分离定理]]得 $\sup_{\operatorname{int}C} f\le\inf_{a+M}f$。沿每条直线 $a+tm$，下界有限迫使 $f(m)=0$。内点可朝 $f$ 增大的方向稍作移动，故内点上严格小于 $f(a)$。由[[FA10_10_超平面的闭性|超平面的闭性]]取水平集即可。 $\square$

## 几何意义

给定一条不穿入凸体的直线，可以把它扩成一张仍不穿入内部的平面。

## 例题与解答

在 $\mathbb R^3$ 中，直线 $(1,t,0)$ 与开单位球不交，所求平面可取 $x=1$。

> [!warning] 反例与条件辨析
> 若直线过球心，任何包含它的平面都含球心，不可能避开内部。

---

[[FA10_00_Hahn–Banach与凸分离导读|10 · Hahn–Banach与凸分离]] · [[00_泛函分析学习总览|前两章总览]]
