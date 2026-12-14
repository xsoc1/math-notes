---
title: "紧 Hausdorff 空间正规"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 32
sequence: 419
focus: "连续做两次有限选择，将点对分离提升到集合对。"
---

# 04.19　紧 Hausdorff 空间正规

> [!important] 定理 04.19
> 紧 Hausdorff 空间正规。

^top-comnormal

## 1. 证明

**证明：** 给不交闭集 $A,B$，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的闭子集紧#^top-closedcompact|紧空间的闭子集定理]]两者紧。对每个 $a\in A$ 用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|紧集与外点的分离性]]取不交开邻域 $U_a\ni a,V_a\supseteq B$。从 $U_a$ 中抽有限项盖 $A$，相应 $V_a$ 的交仍开且含 $B$。单点闭由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 空间的有限集闭性#^top-finclosed|有限点集的闭性]]。 $\square$ ^use-top-comnormal-arg

## 2. 几何与结构意义

先用一个闭集的紧性把点与闭集分离，再用另一个闭集的紧性把前一步的有限多个分离同时实现。

## 3. 例题

> [!example] 讲解题 · 任意多个闭区间的积是否正规？

**解：** 任意多个闭区间之积由 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 任意乘积紧性定理]]紧且 Hausdorff，因而正规。 ^use-top-comnormal-example

## 4. 反例与边界

平凡两点空间紧却不满足 $T_1$，不能删去分离条件。

> [!info]- 在哪些地方用到 · 10
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧空间与紧邻域#^use-top-loccomp-arg|局部紧空间与紧邻域 · 推导]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性对闭子空间的遗传#^use-top-normclosed-limit|正规性对闭子空间的遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间的可度量化判据#^use-top-compactmet-arg|紧 Hausdorff 空间的可度量化判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧流形的有限维欧氏嵌入#^use-top-manembed-arg|紧流形的有限维欧氏嵌入 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑与紧集上一致控制#^use-top-co-arg|紧开拓扑与紧集上一致控制 · 推导]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/两个正规良序空间的非正规乘积#^use-top-ordinalprod-meaning|两个正规良序空间的非正规乘积 · 说明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧化的存在与完全正则性#^use-top-compactifiable-necessity|紧化的存在与完全正则性 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧 Hausdorff 值映射的延拓#^use-top-compacttarget-embed|紧 Hausdorff 值映射的延拓 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧开拓扑的指数律#^use-top-exp-arg-2|紧开拓扑的指数律 · 证明]]
> 高等概率论：[[高等概率论/结构化笔记/01_上册_测度论基础/11 局部紧空间上的测度与Riesz表示/紧集上连续函数的局部延拓#^use-top-comnormal|紧集上连续函数的局部延拓：在紧闭包上作延拓]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-comnormal|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Normal_Spaces#32.2 正规空间的来源|原讲义 · §32]]
