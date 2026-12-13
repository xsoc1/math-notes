---
title: "紧 Hausdorff 定义域的 Ascoli 定理"
tags: [math/topology, munkres/structured/ch07]
note_type: 定理
chapter: 7
section: 46
sequence: 710
focus: "等度连续性把有限个采样点的控制扩展到全域。"
---

# 07.10　紧 Hausdorff 定义域的 Ascoli 定理

> [!important] 定理 07.10
> 若 $X$ 紧 Hausdorff，$(Y,d)$ 为度量空间，$\mathcal F\subseteq C(X,Y)$，则 $\mathcal F$ 在紧开拓扑下有紧闭包，当且仅当它等度连续且每个点值集 $\{f(x):f\in\mathcal F\}$ 在 $Y$ 中有紧闭包。

^top-ascoli

## 1. 证明

### 1.1 紧闭包给出统一控制

**证明：** 由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑与紧集上一致控制#^top-co|紧开拓扑与一致拓扑的一致性]]可使用一致度量。若闭包紧，按点取值连续，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|连续像的紧性]]和[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|紧集与外点的分离性]]，其像紧且闭，故各点值集的闭包紧。给 $0<\varepsilon<1$，取有限 $\varepsilon/3$ 网，在任一点让有限多个网函数的振幅同时小于 $\varepsilon/3$；将任一函数与其网点在两端比较，得[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的等度连续性#^top-equi|等度连续性]]。 ^use-top-ascoli-arg

### 1.2 点态闭包中的函数仍连续

反向令 $K_x=\overline{\{f(x):f\in\mathcal F\}}$，由 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 任意乘积紧性定理]]，$\prod_xK_x$ 紧。取族在其中的点态闭包 $H$，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的闭子集紧#^top-closedcompact|紧空间的闭子集定理]]它紧。每个 $x$ 给定半精度的等度邻域 $V$，对固定 $y\in V$，约束 $d(h(y),h(x))\le\varepsilon/2$ 在积中闭，故所有 $h\in H$ 都满足。于是 $H$ 等度且由连续函数组成。 ^use-top-ascoli-arg-2

### 1.3 点态紧性提升到一致紧性

在 $H$ 上，给 $\varepsilon>0$ 取精度 $\varepsilon/4$ 的等度邻域有限覆盖。在各中心点要求两函数相距小于 $\varepsilon/4$，则每点误差小于 $3\varepsilon/4$。这说明点态拓扑与一致拓扑在 $H$ 上相同。故 $H$ 一致紧且闭，包含原族，其一致闭包也紧。 $\square$

## 2. 几何与结构意义

利用等度连续性控制每个采样点附近的误差，再由紧性选出有限多个这样的邻域，就能从有限个点上的估计得到一致估计。

## 3. 例题

> [!example] 讲解题 · 目标空间紧时还须单独检查点值集吗？

**解：** 从紧 Hausdorff 空间到紧度量空间的等度连续族自动相对紧，因为各点值闭包是紧集的闭子集。

## 4. 反例与边界

$\mathbb R$ 值常函数 $f_n=n$ 等度连续，在非空定义域的每一点值集却无界，故无紧闭包。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/区间上的 Arzelà–Ascoli 子列判据#^use-top-arzela-arg|区间上的 Arzelà–Ascoli 子列判据 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#^idx-ascoli|第 7 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Ascolis_Theorem#46.1 等度连续性|原讲义 · §46]]
