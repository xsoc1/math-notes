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
> 第三边值问题在边界指定 $\partial_\nu u+h u=g$，与内部方程同时求解。$h,g$ 是给定的边界函数。

^pde-robin

## 1. 边界值与斜率怎样共同约束解

取两个解相减，差 $w$ 满足 $\partial_\nu w=-hw$。在[[PDE03_01_Green第一公式#^pde-greenone|Green 第一公式]]中代入 $w$，若差调和，得 $\int_\Omega|\nabla w|^2=-\int_{\partial\Omega}hw^2$。当域有界连通、边界光滑、解光滑到边界且连续的 $h\ge0$ 在一处为正时，两边都为零，先得常数，再得零。 ^use-robin-step1

## 2. 几何意义

在以边界值和外向斜率为坐标的平面上，数据规定一条斜率为 $-h$ 的直线。

## 3. 例题与解答

> [!example] 自拟例题
> 求 $u''=0,\ u(0)=0,\ u'(1)+2u(1)=6$。

**解：** 写 $u=ax$，代入得 $a+2a=6$，所以 $u=2x$。

## 4. 反例与条件辨析

若改成 $u'(1)-u(1)=0$，所有 $ax$ 都满足齐次条件，负系数可能破坏唯一性。

> [!abstract] 在哪里用到 · 1
> [[PDE10_04_Robin数据的最大模控制#^use-rhstab-step2|Robin 数据的最大模控制 · 证明]]

---

[[00_PDE定义与定理#02　调和方程|分篇目录 · 02]] · [[02_调和方程#^entries-robin|单元连读 · 2.3.3 第三边值问题（Robin 问题）]]
