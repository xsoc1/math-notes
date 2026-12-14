---
title: "局部紧 Hausdorff 空间的 Baire 性"
tags: [math/topology, munkres/structured/ch08]
note_type: 定理
chapter: 8
section: 48
sequence: 807
focus: "用紧闭包的嵌套代替对邻域半径的估计。"
---

# 08.07　局部紧 Hausdorff 空间的 Baire 性

> [!important] 定理 08.07 · §48 定理 48.2 紧情形与习题 3 · 第 228–230 页
> 每个紧 Hausdorff 空间是 Baire 空间；更一般地，每个局部紧 Hausdorff 空间都是 Baire 空间。

^top-bairelc

## 1. 证明

**证明：** 紧空间本身就是各点的紧邻域，只需证明局部紧情形。给定稠密开集列 $(G_n)_{n\ge1}$ 与非空开集 $U_0$。每步由稠密性知 $U_{n-1}\cap G_n$ 非空且开。用[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的紧闭包邻域判据#^top-localsmall|紧闭包邻域判据]]，在 $U_{n-1}\cap G_n$ 内逐次选非空开集 $U_n$，使 $K_n=\overline{U_n}$ 紧且仍含于该交。$K_n$ 是紧空间 $K_1$ 中递减的非空闭集，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|闭集有限交判据]]有公共点。它就在 $U_0\cap\bigcap_n G_n$ 中。 $\square$ ^use-top-bairelc-arg

## 2. 几何与结构意义

只要把后一个开集的闭包放在前一个开集内，就能在最初的紧邻域内使用闭集有限交性质，无须指定球半径。

## 3. 例题

> [!example] 讲解题 · 不可度量化的紧空间也能有 Baire 性吗？

**解：** 取不可数集 $I$。各因子是紧区间，由 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 定理]]，$[0,1]^I$ 在积拓扑下紧，又因各因子 Hausdorff，[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/任意积的 Hausdorff 性#^top-hausall|积也 Hausdorff]]，故是 Baire 空间。若全零点有可数邻域基，逐个缩成含该点的[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限坐标柱集基#^top-cylinder|基本柱集]]，合计只限制至多可数个坐标。取遗漏的坐标 $i$，开邻域 $\{x:x_i<1/2\}$ 不包含这些柱集中的任何一个，因为每个柱集都允许 $x_i=1$。故此积不满足[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第一可数性与邻域基#^top-first|第一可数性]]，从而不可度量化，因为度量空间有半径 $1/n$ 的可数球基。 ^use-top-bairelc-11

## 4. 反例与边界

若删去 Hausdorff 条件，可数无限集的[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限补与可数补拓扑#^top-cofinite|有限补拓扑]]紧：任取非空开覆盖成员后只剩有限点；但逐个去掉单点的稠密开集交为空。 ^use-top-bairelc-13

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-bairelc|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.2 Baire 纲定理|讲义 · §48]]
