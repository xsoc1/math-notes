---
title: "Baire 空间的开集判据"
tags: [math/topology, munkres/structured/ch08]
note_type: 定义
chapter: 8
section: 48
sequence: 803
focus: "可数多个稠密开集的交仍与每个非空开集相交。"
---

# 08.03　Baire 空间的开集判据

> [!note] 定义 08.03
> 拓扑空间 $X$ 称为 Baire 空间，若可数个稠密开集的交仍是稠密的。

^top-baire

## 1. 判定与推导

这等价于每个非空开集在全空间中都不是[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/第一纲与第二纲集合#^top-meager|第一纲集]]。若有第一纲开集，取各无处稠密层的闭包之补，得到稠密开集列，交却避开原开集。反向若稠密开集列的交漏掉非空开集，该开集被各补集的并盖住，各补闭且内部为空，故它第一纲。 ^use-top-baire-arg

## 2. 几何与结构意义

每个稠密开集都与任意非空开集相交。Baire 性质要求可数多个这样的开集的交仍然与任意非空开集相交。

## 3. 例题

> [!example] 讲解题 · 离散空间是否为 Baire 空间？

**解：** 离散空间中稠密开集只有全集，故总为 Baire 空间。

## 4. 反例与边界

$\mathbb Q$ 在自身中无孤立点，是可数个无处稠密单点的并，故不是 Baire 空间。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备度量空间的 Baire 纲定理#^use-top-bairecomplete-arg|完备度量空间的 Baire 纲定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-baire|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.1 纲的概念|原讲义 · §48]]
