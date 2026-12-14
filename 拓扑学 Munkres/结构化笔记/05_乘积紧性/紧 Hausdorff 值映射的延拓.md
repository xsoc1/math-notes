---
title: "紧 Hausdorff 值映射的延拓"
tags: [math/topology, munkres/structured/ch05]
note_type: 定理
chapter: 5
section: 38
sequence: 511
focus: "分别延拓各坐标以后，为什么新向量还落在原来的值域？"
---

# 05.11　紧 Hausdorff 值映射的延拓

> [!important] 定理 05.11 · 原书 §38 定理 38.4，第 185 页
> 设 $X$ 完全正则，$Y$ 是 $X$ 的紧化，且每个有界连续实函数都能连续延拓到 $Y$。若 $C$ 是紧 Hausdorff 空间，则每个连续映射 $f:X\to C$ 都有唯一的连续延拓 $g:Y\to C$。

^top-compacttarget

## 1. 证明

**证明：** 由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^top-comnormal|紧 Hausdorff 空间正规]]和[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间完全正则#^top-normreg|正规空间完全正则]]知 $C$ 完全正则。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/完全正则空间的立方体刻画#^top-comregcube|完全正则空间的立方体刻画]]，存在指标集 $J$ 和嵌入 $e:C\to[0,1]^J$。 ^use-top-compacttarget-embed

对每个 $j\in J$，$f_j=\pi_j\circ e\circ f$ 是 $X$ 上取值于 $[0,1]$ 的连续实函数。由假设取连续延拓 $g_j:Y\to\mathbb R$。因 $g_j^{-1}([0,1])$ 闭且含稠密的 $X$，它等于 $Y$。故可定义 $G:Y\to[0,1]^J$，$G(y)=(g_j(y))_j$。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/映入任意积的连续性判据#^top-coord|逐坐标连续性]]知 $G$ 连续，且 $G|_X=e\circ f$。 ^use-top-compacttarget-coord

由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|紧性在连续映射下保持]]，$e(C)$ 紧，在 Hausdorff 立方体中[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|为闭集]]。于是 $G^{-1}(e(C))$ 是含 $X$ 的闭集，仍等于 $Y$。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/连续映射的复合、限制与局部性#^top-rules|限制陪域与复合的连续性]]知 $g=e^{-1}\circ G:Y\to C$ 连续，且 $g|_X=f$。由 $C$ 的 Hausdorff 性和[[拓扑学 Munkres/结构化笔记/05_乘积紧性/稠密子空间上连续延拓的唯一性#^top-denseext|引理 38.3]]得唯一性。$\square$ ^use-top-compacttarget-closed

## 2. 几何与结构意义

逐坐标延拓只解决连续性。所有坐标之间的约束由闭子空间 $e(C)$ 表达，而连续映射在稠密集上满足的闭条件会保持到闭包上。

## 3. 例题

> [!example] 讲解题 · 若 $u,v:X\to\mathbb R$ 连续且 $u^2+v^2=1$，它们延拓后还在单位圆上吗？

**解：** 二者绝对值均不超过一。其连续延拓满足 $\widetilde u^2+\widetilde v^2=1$，因为等式成立的点集是含 $X$ 的闭集。这也是取紧值域 $C=S^1$ 的情形。

## 4. 反例与边界

目标仅 Hausdorff 不够。给 $X=(0,1)$ 取[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的共同延拓#^top-boundedextend|定理 38.2 的紧化]]，恒等映射 $X\to X$ 若能连续延拓且仍取值于 $X$，则它的像是整个非紧的 $X$，与紧空间的连续像紧矛盾。 ^use-top-compacttarget-limit

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的延拓性质确定紧化#^use-top-compactunique-maps|有界连续实函数的延拓性质确定紧化 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Stone–Čech 紧化#^use-top-stonecech-character|Stone–Čech 紧化 · 推导]]

---

[[拓扑学 Munkres/结构化笔记/05_乘积紧性/拓扑学第5章 · 乘积紧性导读#^idx-compacttarget|第 5 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification#38.4 从实值函数到紧 Hausdorff 值映射|原讲义 · §38]]
