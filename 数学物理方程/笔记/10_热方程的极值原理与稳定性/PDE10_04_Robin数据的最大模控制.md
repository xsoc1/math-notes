---
title: "Robin 数据的最大模控制"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-10]
note_type: "定理"
source_chapter: "10　热方程的极值原理与稳定性"
focus: "边界误差为什么要除以系数"
---

# 10.04　Robin 数据的最大模控制

> [!important] 定理 10.04
> 同源热解的差 $w$ 在 $[0,L]$ 上的初值与左端绝对值不超过 $D$，右端 $|w_x+hw|\le d$，$h>0$。若 $w$ 连续、内部经典且右端可取单侧导数，则 $|w|\le M=\max(D,d/h)$。

^pde-rhstab

## 1. 边界误差为什么要除以系数

**证明：** 令 $v=\pm w-M-\varepsilon t$。由[[PDE10_02_抛物弱极值原理#^pde-hmax|抛物弱极值原理]]的严格扰动论证，正最大不可能在空间内部，也不可能在初面或左端。若在右端，左侧差商给 $v_x(L,t)\ge0$，从而 $v_x+hv>0$。 ^use-rhstab-step1

但[[PDE02_09_Robin问题#^pde-robin|Robin 边界条件]]给 $v_x+hv\le d-hM-h\varepsilon t\le0$，矛盾。两种符号分别成立，再令 $\varepsilon\downarrow0$。 $\square$ ^use-rhstab-step2

## 2. 几何意义

右边界把高度与向外斜率相加。若端点比容许高度还高，两项无法互相抵消。

## 3. 例题与解答

> [!example] 自拟例题
> 取 $D=0.1,d=0.04,h=0.2$，求上界。

**解：** 右端允许的高度为 $0.04/0.2=0.2$，故取 $0.2$。

## 4. 反例与条件辨析

若 $h=-1/L$，$w=x$ 在右端有 $w_x+hw=0$ 却有正最大。排除右端正最大这一步已失效。

> [!abstract] 在哪里用到 · 1
> [[PDE11_04_混合边界热解的最优衰减率#^use-rdec-step2|混合边界热解的最优衰减率 · 证明]]

**对应题目**　[[数学物理方程/作业/测验二#题 3：Dirichlet-Robin 混合边界的唯一性与稳定性|测验二 · 第 3 题]]

---

[[00_PDE定义与定理#10　热方程的极值原理与稳定性|分篇目录 · 10]] · [[10_热方程的极值原理与稳定性#^entries-rhstab|单元连读 · 2. 第三类（Robin）混合边值问题的极值控制与稳定性（课件第 12—19 页）]]
