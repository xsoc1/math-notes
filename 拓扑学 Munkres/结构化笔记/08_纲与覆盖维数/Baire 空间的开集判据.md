---
title: "Baire 空间的开集判据"
tags: [math/topology, munkres/structured/ch08]
note_type: 定理
chapter: 8
section: 48
sequence: 804
focus: "取补集后，空内部闭集的可数并对应稠密开集的可数交。"
---

# 08.04　Baire 空间的开集判据

> [!important] 引理 08.04 · §48 引理 48.1 · 第 228 页
> 拓扑空间 $X$ 是 Baire 空间，当且仅当它的任一列稠密开集 $G_n$ 的交在 $X$ 中稠密。

^top-baire

## 1. 证明

**证明：** 令 $G_n=X\setminus F_n$。$F_n$ 闭当且仅当 $G_n$ 开；由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/内部与闭包的补集对偶#^top-dual|内部与闭包的对偶]]，$F_n$ 内部为空当且仅当 $G_n$ 稠密。同样，$\bigcup_nF_n$ 内部为空当且仅当 $\bigcap_nG_n$ 稠密。对所有这样的列取补，恰好把[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的闭集条件#^top-baireclosed|Baire 空间的定义]]化为所述条件。也就是说，每个非空开集都不是%%旁引%%[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/第一纲与第二纲集合#^top-meager|第一纲集]]。$\square$ ^use-top-baire-arg

## 2. 几何与结构意义

要证交集稠密，就从任一非空开集出发找一个公共点。只在全空间中找到一个公共点还不够。

## 3. 例题

> [!example] 讲解题 · 离散空间是否为 Baire 空间？

**解：** 是。若一个集合漏掉一点，就漏掉了这个开单点，故稠密开集只有全集。

## 4. 反例与边界

$\mathbb Q$ 在自身中无孤立点，逐个去掉枚举中的一个有理数，所得开集都稠密，交却为空。即使在实轴上也不能把可数交改为任意交：取所有单点的补集即可。

> [!info] 在哪些地方用到 · 4
> 本课程：[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备度量空间的 Baire 纲定理#^use-top-bairecomplete-arg|完备度量空间的 Baire 纲定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/连续映射列逐点极限的稠密连续点#^use-top-bairepoint-12|连续映射列逐点极限的稠密连续点 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/无处可微连续函数的一致逼近#^use-top-nowdiff-6|无处可微连续函数的一致逼近 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Menger–Nöbeling 嵌入定理#^use-top-menger-8|Menger–Nöbeling 嵌入定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-baire|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.1 纲的概念|讲义 · §48]]
