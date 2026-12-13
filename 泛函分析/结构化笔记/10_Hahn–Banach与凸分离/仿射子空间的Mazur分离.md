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
focus: "如何使分离平面包含整个仿射子空间"
---

# 10.16　仿射子空间的Mazur分离

> [!important] 定理 · 对照原书 §2.4 · 第 119 页
> 实赋范空间中，设凸集 $C$ 有内点，仿射子空间 $a+M$ 与 $\operatorname{int}C$ 不交。存在闭超平面包含 $a+M$ 且不交 $\operatorname{int}C$。

^fa-10-16

## 1. 如何使分离平面包含整个仿射子空间

**证明：** 由[[两凸集的分离定理#^fa-10-13|两凸集的分离定理]]得 $\sup_{\operatorname{int}C} f\le\inf_{a+M}f$。沿每条直线 $a+tm$，下界有限迫使 $f(m)=0$。内点可朝 $f$ 增大的方向稍作移动，故内点上严格小于 $f(a)$。由[[超平面的闭性#^fa-10-10|超平面的闭性]]取水平集即可。 ^proof

对任意 $m\in M$，都有 $f(a+tm)=f(a)+tf(m)$。若 $f(m)\ne0$，取与之异号且绝对值任意大的 $t$，右边就没有下界。这与分离得到的下界矛盾。因此 $a+M$ 上 $f$ 恒等于 $f(a)$，所求超平面只能取这一高度。 $\square$

## 2. 几何意义

若仿射子空间与凸集的内部不相交，就要寻找一个包含这个子空间的超平面，使整个凸集位于超平面的同一侧。

## 3. 例题与解答

在 $\mathbb R^3$ 中，直线 $(1,t,0)$ 与开单位球不交，所求平面可取 $x=1$。

> [!warning] 反例与条件辨析
> 若直线过球心，任何包含它的平面都含球心，不可能避开内部。

---

[[Hahn–Banach与凸分离导读#^fa-idx-10-16|10 · Hahn–Banach与凸分离 · 返回本条]]
