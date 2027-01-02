---
title: "Dirichlet 问题的唯一性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-03]
note_type: "定理"
source_chapter: "03　格林公式及其应用"
focus: "为什么只需研究零数据"
---

# 03.12　Dirichlet 问题的唯一性

> [!important] 定理 03.12
> 有界域上给定同一源项和同一连续边界值，Poisson 第一边值问题至多有一个经典解。

^pde-uniq

## 1. 为什么只需研究零数据

**证明：** 任取两个解。由[[线性微分算子与叠加#^pde-linear|线性性]]，差满足齐次方程和零边值。把相同边界值代入 [[Dirichlet最大模稳定性#^pde-stab|Dirichlet 最大模稳定性]]，得差的最大模为零，因此每一点的差都为零。这一步以两个解已经存在为起点。 $\square$ ^use-uniq-step1

## 2. 几何意义

若两个解具有相同的源项和边界值，它们的差就是边界值为零的调和函数。最大值原理迫使这个差恒为零。

## 3. 例题与解答

> [!example] 自拟例题
> 圆盘边值为 $\cos 2\theta$，能直接写出单位圆盘内的调和解吗？

**解：** $x^2-y^2$ 调和，在圆周上恰为给定值。代入证明存在，本定理保证唯一。

## 4. 反例与条件辨析

即使边界数据连续，解也未必存在。取穿孔单位圆盘 $\Omega=\{x\in\mathbb R^2:0<|x|<1\}$，在外圆给零、在孤立边界点 $0$ 给一，这在边界上是连续函数。若有连续到闭盘的调和解 $u$，记 $M=\max_{\overline\Omega}|u|$。在 $\varepsilon<r=|x|<1$ 上，调和函数 $M\log r/\log\varepsilon$ 在内圆取 $M$、外圆取零，故由最大值原理同时控制 $\pm u$。固定 $0<r<1$，令 $\varepsilon\downarrow0$ 得 $u=0$，与 $u(0)=1$ 矛盾。

若在圆周上取有跳跃的阶跃数据，由于[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/连续映射的复合、限制与局部性#^top-rules|连续到闭盘的函数]]限制到圆周后仍连续，这样的边值不可能实现。此例的边值已不符合定理的连续性要求。 ^use-top-rules

> [!abstract] 在哪里用到 · 3
> [[DirichletGreen函数#^use-green-step2|Dirichlet Green 函数 · 推导]] · [[三维球的Poisson公式#^use-bp-step5|三维球的 Poisson 公式 · 证明 1.2]] · [[圆盘的Poisson公式#^use-disk-step4|圆盘的 Poisson 公式 · 证明]]

**对应题目**　[[数学物理方程/期末重点习题#02　圆盘上的多项式 Poisson 问题|期末重点习题 · 第 02 题]]

---

[[格林公式及其应用#分篇索引|03 · 单元索引]] · [[格林公式及其应用#^entries-uniq|单元连读 · 3.5.2 第一边值问题的唯一性]]
