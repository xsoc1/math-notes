---
title: "紧空间到 Hausdorff 空间的连续双射"
tags: [math/topology, munkres/structured/ch03]
note_type: 定理
chapter: 3
section: 26
sequence: 328
focus: "紧性防止远离的原像在目标中无故靠拢。"
---

# 03.28　紧空间到 Hausdorff 空间的连续双射

> [!important] 定理 03.28
> 紧空间到 Hausdorff 空间的连续双射必为同胚。

^top-compactbij

## 1. 证明

**证明：** 闭集由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的闭子集紧#^top-closedcompact|紧空间的闭子集定理]]紧，像由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|连续像的紧性]]紧，再由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|紧集与外点的分离性]]闭。原映射闭且双射，故按[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/同胚与拓扑不变量#^top-homeo|同胚的开映射判据]]逆连续。 $\square$ ^use-top-compactbij-arg

## 2. 几何与结构意义

原空间中的闭集是紧集，其连续像在 Hausdorff 空间中闭。因此，连续双射的逆映射也连续。

## 3. 例题

> [!example] 讲解题 · 识别闭区间两端后是否与圆周同胚？

**解：** 先取 $[0,1]$。连续满射 $t\mapsto e^{2\pi it}$ 在两点取值相同当且仅当两点之差为整数，故唯一需要识别的不同两点是 $0,1$。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/商映射的分解与连续性#^top-qfactor|商映射的分解性质]]得到商空间到圆周的连续双射。商是闭区间的紧像，圆周为 Hausdorff 空间，故这是同胚。对任意 $[a,b]$（$a<b$），先用 $(t-a)/(b-a)$ 将参数换到 $[0,1]$ 即可。 ^use-top-compactbij-example

## 4. 反例与边界

只取 $[0,1)$ 时同一公式虽双射，但接缝处的逆不连续。

> [!info]- 在哪些地方用到 · 5
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧流形的有限维欧氏嵌入#^use-top-manembed-arg|紧流形的有限维欧氏嵌入 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/有限闭覆盖的维数公式#^use-top-dimfinite-11|有限闭覆盖的维数公式 · 算例]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/有限线性图的空间直线嵌入#^use-top-graphthree-7|有限线性图的空间直线嵌入 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Menger–Nöbeling 嵌入定理#^use-top-menger-9|Menger–Nöbeling 嵌入定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/紧可度量化空间的有限维嵌入判据#^use-top-dimcriterion-12|紧可度量化空间的有限维嵌入判据 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#^idx-compactbij|第 3 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Spaces#26.2 紧致性的基本性质|原讲义 · §26]]
