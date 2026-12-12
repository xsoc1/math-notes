---
title: "Dirichlet 最大模稳定性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-03]
note_type: "定理"
source_chapter: "03　格林公式及其应用"
focus: "边界误差会放大多少"
---

# 03.11　Dirichlet 最大模稳定性

> [!important] 定理 03.11
> 有界域上的同一[[PDE02_07_Dirichlet问题#^pde-dir|第一边值问题]]的两个经典解若源项相同，边界值为 $g_1,g_2$，则
>
> $$
> \|u_1-u_2\|_{C(\overline\Omega)}=\|g_1-g_2\|_{C(\partial\Omega)}.
> $$

^pde-stab

## 1. 边界误差会放大多少

**证明：** 设右侧为 $d$，差 $w$ 满足 $\Delta w=0$ 且边界上 $-d\le w\le d$。在每个连通分支对 $w$ 与两个常数用[[PDE03_10_调和比较原理#^pde-comp|调和比较原理]]，得到整个闭域 $|w|\le d$。反向不等式来自边界是闭域子集。 $\square$ ^use-stab-step1

## 2. 几何意义

边界数据若只在一条竖直误差带内移动，解也留在同样宽的带内。

## 3. 例题与解答

> [!example] 自拟例题
> 常数 $1$ 能否改小？

**解：** 取两个常解 $0,d$，两侧都等于 $d>0$，所以不能。

## 4. 反例与条件辨析

不同源项时单位球上的 $0$ 与 $1-|x|^2$ 边值相同，解的最大误差仍为一。

> [!abstract] 在哪里用到 · 3
> [[PDE03_12_Dirichlet问题的唯一性#^use-uniq-step1|Dirichlet 问题的唯一性 · 证明]] · [[PDE04_14_Harnack第一定理#^use-hfirst-step1|Harnack 第一定理 · 证明 1.1]] · [[PDE16_07_Laplace柯西问题的不稳定性#^use-ill-limit|Laplace 柯西问题的不稳定性 · 反例]]

---

[[00_PDE定义与定理#03　格林公式及其应用|分篇目录 · 03]] · [[03_格林公式及其应用#^entries-stab|单元连读 · 3.5.1 第一边值问题的稳定性]]
