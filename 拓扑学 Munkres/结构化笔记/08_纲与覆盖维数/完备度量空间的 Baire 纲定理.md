---
title: "完备度量空间的 Baire 纲定理"
tags: [math/topology, munkres/structured/ch08]
note_type: 定理
chapter: 8
section: 48
sequence: 806
focus: "闭球保证极限不逃出，半径趋零保证球心形成基本列。"
---

# 08.06　完备度量空间的 Baire 纲定理

> [!important] 定理 08.06 · §48 定理 48.2 · 第 228–229 页
> 完备度量空间是 Baire 空间。

^top-bairecomplete

## 1. 证明

**证明：** 给非空开集 $U$ 和稠密开集列 $G_n$，在 $U\cap G_1$ 中取半径小于 $1/2$ 的正半径闭球。此后在前一球的同心开球与 $G_n$ 的交内取半径小于 $2^{-n}$ 的闭球；每次交非空且开，可将内接开球半径减半。每个闭球的直径至多是半径的两倍，由[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备空间中的缩径闭集套#^top-cantornest|缩径闭集套引理]]，它们有唯一公共点。具体地，球心尾部落在同一小球内，故为基本列，由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/基本列与完备度量空间#^top-complete|基本列的收敛判据]]有极限。闭球都含尾部，故都含极限，它属于 $U\cap\bigcap_nG_n$。由 [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的开集判据#^top-baire|Baire 空间的开集判据]]得证。 $\square$ ^use-top-bairecomplete-arg

## 2. 几何与结构意义

若空间有一个相容的完备度量，就可以用它来取闭球。得到的 Baire 性只涉及开集和稠密性，换成别的[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/可度量化与相容度量#^top-metr|相容度量]]后仍然成立。例如 $(0,1)$ 的通常距离不完备，但由 $x\mapsto\log(x/(1-x))$ 拉回实轴距离便得到相容的完备度量。 ^use-top-bairecomplete-8

## 3. 例题

> [!example] 讲解题 · 用可数个闭集盖住非空完备度量空间会怎样？

**解：** 非空完备度量空间若为可数个闭集的并，至少一个有非空内部，否则由[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/第一纲与第二纲集合#^top-meager|第一纲的定义]]整个空间第一纲，这与非空 Baire 空间自身是第二纲集矛盾。 ^use-top-bairecomplete-example

## 4. 反例与边界

有理数按通常距离不完备，枚举后依次删去一个点，每项开且稠密，交却为空。

> [!info]- 在哪些地方用到 · 5
> 本课程：[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 性对开子空间的遗传#^use-top-baireopen-12|Baire 性对开子空间的遗传 · 算例]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/连续映射列逐点极限的稠密连续点#^use-top-bairepoint-18|连续映射列逐点极限的稠密连续点 · 算例]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/无处可微连续函数的一致逼近#^use-top-nowdiff-6|无处可微连续函数的一致逼近 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/有限点组的一般位置扰动#^use-top-perturbpos-7|有限点组的一般位置扰动 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Menger–Nöbeling 嵌入定理#^use-top-menger-8|Menger–Nöbeling 嵌入定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-bairecomplete|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.2 Baire 纲定理|讲义 · §48]]
