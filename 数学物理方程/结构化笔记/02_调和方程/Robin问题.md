---
title: "Robin 问题"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "边界值与斜率怎样共同约束解"
---

# 02.09　Robin 问题

> [!info] 定义 02.09
> 第三边值问题在边界指定 $\partial_\nu u+h u=g$，与内部方程同时求解。$h,g$ 是给定的边界函数。课件 §1.2 第 26 页写作 $u+\alpha\partial_\nu u=g_0$；在 $\alpha\ne0$ 处可取 $h=1/\alpha,\ g=g_0/\alpha$。在 $\alpha=0$ 处，课件的条件是 Dirichlet 条件；在 $h=0$ 处，本式则是 Neumann 条件。

^pde-robin

## 1. 边界值与斜率怎样共同约束解

取两个解相减，差 $w$ 满足 $\partial_\nu w=-hw$。在 %%依据%%[[Green第一公式#^pde-greenone|Green 第一公式]]中代入 $w$，若差调和，得 $\int_\Omega|\nabla w|^2=-\int_{\partial\Omega}hw^2$。当域有界连通、边界光滑、解光滑到边界且连续的 $h\ge0$ 在一处为正时，两边都为零，故 $w$ 为常数，而 $h$ 在一块边界上严格为正，迫使该常数为零。 ^use-robin-step1

## 2. 几何意义

固定一个边界点，以函数值为横坐标、外法向导数为纵坐标，Robin 条件给出的就是斜率为 $-h$、纵截距为 $g$ 的直线。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $u''=0,\ u(0)=0,\ u'(1)+2u(1)=6$。

**解：** 写 $u=ax$，代入得 $a+2a=6$，所以 $u=2x$。

## 4. 反例与条件辨析

若改成 $u'(1)-u(1)=0$，所有 $ax$ 都满足齐次条件，负系数可能破坏唯一性。

> [!abstract] 在哪里用到 · 1
> [[Robin数据的最大模控制#^use-rhstab-step2|Robin 数据的最大模控制 · 证明]]

**对应题目**　[[数学物理方程/期末重点习题#08　第三边界条件下的能量守恒与唯一性|期末重点习题 · 第 08 题]]

---

[[调和方程#分篇索引|02 · 单元索引]] · [[调和方程#^entries-robin|单元连读 · 2.3.3 第三边值问题（Robin 问题）]]
