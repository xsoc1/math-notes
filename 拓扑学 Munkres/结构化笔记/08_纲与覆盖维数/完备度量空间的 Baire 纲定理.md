---
title: "完备度量空间的 Baire 纲定理"
tags: [math/topology, munkres/structured/ch08]
note_type: 定理
chapter: 8
section: 48
sequence: 804
focus: "闭球保证极限不逃出，半径趋零保证球心形成基本列。"
---

# 08.04　完备度量空间的 Baire 纲定理

> [!important] 定理 08.04
> 完备度量空间是 Baire 空间。

^top-bairecomplete

## 1. 证明

**证明：** 给非空开集 $U$ 和稠密开集列 $G_n$，在 $U\cap G_1$ 中取半径小于 $1/2$ 的正半径闭球。此后在前一球的同心开球与 $G_n$ 的交内取半径小于 $2^{-n}$ 的闭球；每次交非空且开，可将内接开球半径减半。球心尾部落在同一小球内，故为基本列，由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/基本列与完备度量空间#^top-complete|基本列的收敛判据]]有极限。闭球都含尾部，故都含极限，它属于 $U\cap\bigcap_nG_n$。由 [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的开集判据#^top-baire|Baire 空间的开集判据]]得证。 $\square$ ^use-top-bairecomplete-arg

## 2. 几何与结构意义

半径趋于零使嵌套闭球的球心构成基本列；完备性保证球心有极限，闭性保证这个极限属于每个闭球。

## 3. 例题

> [!example] 讲解题 · 用可数个闭集盖住非空完备度量空间会怎样？

**解：** 非空完备度量空间若为可数个闭集的并，至少一个有非空内部，否则由[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/第一纲与第二纲集合#^top-meager|第一纲的定义]]整个空间第一纲。 ^use-top-bairecomplete-example

## 4. 反例与边界

有理数按通常距离不完备，枚举后依次删去一个点，每项开且稠密，交却为空。

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-bairecomplete|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.2 Baire 纲定理|原讲义 · §48]]
