---
title: "Neumann 外问题的唯一性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-05]
note_type: "定理"
source_chapter: "05　强极值原理与第二边值问题的唯一性"
focus: "无穷远条件怎样排除常数"
---

# 05.05　Neumann 外问题的唯一性

> [!important] 定理 05.05
> 连通外域的有限边界光滑且从求解一侧有内切球。外向导数相同、连续到边界的调和解若在无穷远一致趋零，则相同。

^pde-extuniq

## 1. 无穷远条件怎样排除常数

**证明：** 令 $w$ 为差，固定待估点 $x$ 和 $\varepsilon>0$。由[[外部边值问题#^pde-ext|外问题]]的远处条件，取大球同时包含障碍物及 $x$，且外球面上 $|w|\le\varepsilon$。 ^use-extuniq-step1

若截断域中某点 $w>\varepsilon$，最大值不在外球面。该点所在分支可沿域内路径抵达外球面，故非常数。内部最大被[[调和函数的内部强极值原理#^pde-strong|调和函数的内部强极值原理]]排除，有限边界最大又由[[一般区域的边界强极值原理#^pde-domainhopf|一般区域的边界强极值原理]]与零法向导数矛盾。对 $-w$ 重复得 $|w(x)|\le\varepsilon$，令 $\varepsilon\downarrow0$。 $\square$ ^use-extuniq-step2

## 2. 几何意义

用足够大的球面把外部问题截断。对截断域应用积分公式时，必须利用无穷远处的衰减估计处理附加球面上的积分。

## 3. 例题与解答

> [!example] 自拟例题
> 若两解分别趋于 $a,b$ 呢？

**解：** 各减其极限再应用定理，故差恒为 $a-b$。

## 4. 反例与条件辨析

只规定远处有界，任意常数都满足齐次外问题。

---

[[强极值原理与第二边值问题的唯一性#分篇索引|05 · 单元索引]] · [[强极值原理与第二边值问题的唯一性#^entries-extuniq|单元连读 · 5.3.2 无界外部区域的 Neumann 问题]]
