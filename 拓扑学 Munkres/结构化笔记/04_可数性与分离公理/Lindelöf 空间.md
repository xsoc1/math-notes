---
title: "Lindelöf 空间"
tags: [math/topology, munkres/structured/ch04]
note_type: 定义
chapter: 4
section: 30
sequence: 404
focus: "允许按编号逐批覆盖全空间。"
---

# 04.04　Lindelöf 空间

> [!note] 定义 04.04
> 若每个开覆盖都有至多可数的子覆盖，称空间为 Lindelöf 空间。

^top-lind

## 1. 判定与推导

与紧性相比，把有限选择放宽到可数选择。若空间是可数多个%%依据%%[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的开覆盖定义#^top-compact|紧子集]]的并，则逐块抽有限项再由%%依据%%[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/可数并与有限乘积#^top-union|可数并与有限积的可数性]]合并即可。 ^use-top-lind-arg

## 2. 几何与结构意义

无论开覆盖含有多少个成员，都可以从中选出至多可数个成员覆盖整个空间。选出的成员未必能减少到有限个。

## 3. 例题

> [!example] 讲解题 · 实轴满足哪一种覆盖条件？

**解：** 实轴为 $[-n,n]$ 的可数并，故 Lindelöf，但没有有限多个有界区间能覆盖实轴。

## 4. 反例与边界

不可数离散空间的单点覆盖无可数子覆盖。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/正则 Lindelöf 空间仿紧#^use-top-lindpara-michael|正则 Lindelöf 空间仿紧 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-lind|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Countability_Axioms#30.1 定义|原讲义 · §30]]
