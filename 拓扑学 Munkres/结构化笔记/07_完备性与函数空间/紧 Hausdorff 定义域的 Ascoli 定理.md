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
> 若 $X$ 紧 Hausdorff，$(Y,d)$ 为度量空间，$\mathcal F\subseteq C(X,Y)$，则 $\mathcal F$ 在紧开拓扑下有紧闭包，当且仅当它等度连续且每个点值集 $\{f(x):f\in\mathcal F\}$ 在 $Y$ 中有紧闭包。这是原书 §47 定理 47.1 在紧 Hausdorff 定义域上的情形。

^top-ascoli

## 1. 证明

### 1.1 紧闭包给出统一控制

**证明：** 由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑与紧集上一致控制#^top-co|紧开拓扑与一致拓扑的一致性]]可使用一致度量。设 $\mathcal F$ 在紧开拓扑下的闭包 $H_0$ 紧。按点取值连续，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|连续像的紧性]]和[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|紧集与外点的分离性]]，对每个 $x\in X$，集合 $\{h(x):h\in H_0\}$ 紧且闭，故各点值集的闭包是紧集的闭子集。给 $0<\varepsilon<1$，在 $H_0$ 中取有限 $\varepsilon/3$ 网。在任一点 $x$ 取开邻域 $V$，使每个网函数 $g$ 都满足 $d(g(y),g(x))<\varepsilon/3$（$y\in V$）。给任意 $f\in\mathcal F$，取与它一致距离小于 $\varepsilon/3$ 的网函数 $g$，在 $x,y$ 两端分别比较 $f,g$，由三角不等式得 $d(f(y),f(x))<\varepsilon$，这就得到[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的等度连续性#^top-equi|等度连续性]]。 ^use-top-ascoli-arg

### 1.2 点态闭包中的函数仍连续

反向令 $K_x=\overline{\{f(x):f\in\mathcal F\}}$，由 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 任意乘积紧性定理]]，$\prod_xK_x$ 紧。取族在其中的点态闭包 $H$，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的闭子集紧#^top-closedcompact|紧空间的闭子集定理]]它紧。给定 $x\in X$ 和 $\varepsilon>0$，对 $\mathcal F$ 取精度为 $\varepsilon/2$ 的等度开邻域 $V$，对固定 $y\in V$，约束 $d(h(y),h(x))\le\varepsilon/2$ 只涉及两个连续的坐标投影，在积中定义闭集。这个闭集包含 $\mathcal F$，故所有 $h\in H$ 都满足此约束。于是 $H$ 等度且由连续函数组成。 ^use-top-ascoli-arg-2

### 1.3 点态紧性提升到一致紧性

在 $H$ 上，给 $\varepsilon>0$，由 $X$ 的紧性选出精度 $\varepsilon/4$ 的等度开邻域的有限子覆盖。在各中心点要求两函数相距小于 $\varepsilon/4$，则每点误差小于 $3\varepsilon/4$。故每个一致邻域都包含相应的点态邻域。反过来，按点取值在一致拓扑下连续，所以两种拓扑在 $H$ 上相同。故 $H$ 在一致拓扑下紧且闭，$\mathcal F$ 的一致闭包是 $H$ 的闭子集，因而紧。 $\square$

## 2. 几何与结构意义

利用等度连续性控制每个采样点附近的误差，再由紧性选出有限多个这样的邻域，就能从有限个点上的估计得到一致估计。对任意定义域，充分性仍成立：在每个紧子集上分别选有限子覆盖，就能从点态控制得到紧开拓扑所需的控制。因此 $H$ 在紧开拓扑下仍紧，而此拓扑包含 Hausdorff 的点态拓扑，故 $H$ 仍闭。反向若 $X$ 局部紧 Hausdorff，在每点取紧邻域 $K$，限制映射 $C(X,Y)\to C(K,Y)$ 对紧开拓扑连续，因为 $K$ 中的紧集在 $X$ 中也紧。将紧闭包中的函数限制到 $K$，所得函数族在一致拓扑下紧，因而在 $K$ 的内部仍可用上述有限网论证。

## 3. 例题

> [!example] 讲解题 · 目标空间紧时还须单独检查点值集吗？

**解：** 从紧 Hausdorff 空间到紧度量空间的等度连续族自动相对紧，因为各点值闭包是紧集的闭子集。

## 4. 反例与边界

$\mathbb R$ 值常函数 $f_n=n$ 等度连续，在非空定义域的每一点值集却无界，故无紧闭包。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/区间上的 Arzelà–Ascoli 子列判据#^use-top-arzela-arg|区间上的 Arzelà–Ascoli 子列判据 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#^idx-ascoli|第 7 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Ascolis_Theorem#46.1 等度连续性|原讲义 · §46]]
