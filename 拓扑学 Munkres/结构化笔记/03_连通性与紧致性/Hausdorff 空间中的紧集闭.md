---
title: "Hausdorff 空间中的紧集闭"
tags: [math/topology, munkres/structured/ch03]
note_type: 定理
chapter: 3
section: 26
sequence: 326
focus: "从紧集的有限子覆盖构造与集外一点分离的开邻域。"
---

# 03.26　Hausdorff 空间中的紧集闭

> [!important] 定理 03.26
> 若 $K$ 是 Hausdorff 空间 $X$ 中的紧集，则任一外点与 $K$ 有不交的开邻域，特别地 $K$ 闭。

^top-compactclosed

## 1. 证明

**证明：** 固定 $x\notin K$，对 $y\in K$ 由 [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 分离公理#^top-haus|Hausdorff 性]]选不交邻域 $U_y\ni x,V_y\ni y$。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的开覆盖定义#^top-compact|紧性]]取有限个 $V_y$ 覆盖 $K$，其并与相应 $U_y$ 的交不交。故每个外点有避开 $K$ 的邻域。 $\square$ ^use-top-compactclosed-arg

## 2. 几何与结构意义

先把外点与紧集中的每个点分别用开邻域分开，再利用有限子覆盖，只取有限多个外点邻域的交，就能避开整个紧集。

## 3. 例题

> [!example] 讲解题 · 怎样在实轴上避开一个紧集？

**解：** 实轴上紧集外每点都有一个开区间与之不交。

## 4. 反例与边界

非 Hausdorff 的两点平凡拓扑中，单点紧而不闭。

> [!info]- 在哪些地方用到 · 16
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间到 Hausdorff 空间的连续双射#^use-top-compactbij-arg|紧空间到 Hausdorff 空间的连续双射 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^use-top-hb-arg|欧氏空间的 Heine–Borel 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/单点紧化与无穷远邻域#^use-top-one-arg|单点紧化与无穷远邻域 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^use-top-comnormal-arg|紧 Hausdorff 空间正规 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^use-top-ascoli-arg|紧 Hausdorff 定义域的 Ascoli 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/闭子空间的覆盖维数上界#^use-top-dimclosed-example|闭子空间的覆盖维数上界 · 算例]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的紧闭包邻域判据#^use-top-localsmall-arg|局部紧性的紧闭包邻域判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的开闭子空间遗传#^use-top-locinherit-limit|局部紧性的开闭子空间遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧化与紧化的等价#^use-top-compactif-closed|紧化与紧化的等价 · 推导]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/嵌入诱导的紧化#^use-top-inducedcompact-image|嵌入诱导的紧化 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧 Hausdorff 值映射的延拓#^use-top-compacttarget-closed|紧 Hausdorff 值映射的延拓 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/充满正方形的 Peano 曲线#^use-top-peano-segment|充满正方形的 Peano 曲线 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏值紧函数族的闭有界与等度连续判据#^use-top-classiccompact-compactclosed|欧氏值紧函数族的闭有界与等度连续判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛拓扑下的一般 Ascoli 定理#^use-top-genascoli-hausall|紧收敛拓扑下的一般 Ascoli 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/有限线性图的边与顶点#^use-top-lingraph-6|有限线性图的边与顶点 · 推导]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/紧流形的覆盖维数上界#^use-top-dimman-6|紧流形的覆盖维数上界 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#^idx-compactclosed|第 3 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Compact_Spaces#26.2 紧致性的基本性质|原讲义 · §26]]
