---
title: "Hausdorff 极大链原理与选择公理"
tags: [math/topology, munkres/structured/ch01]
note_type: 定理
chapter: 1
section: 11
sequence: 122
focus: "极大链不需要穷尽整个偏序集，它必须容纳一切还能与链中每个元素比较的点。"
---

# 01.22　Hausdorff 极大链原理与选择公理

> [!important] 定理 01.22
> 每个偏序集 $P$ 的每条链都包含于一条按包含关系极大的链中。此原理、Zorn 引理与选择公理等价。

^top-maxchain

## 1. 证明

**证明：** 给定链 $C$，将所有含 $C$ 的链按包含排序。任意非空链族若按包含全序排列，其并中任意两元素同时属于某一成员，故并仍是链；空族以 $C$ 为上界。由 [[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/极大原理与链上界#^top-zorn|Zorn 引理]]得极大链。反向若 $P$ 中每条链有上界，从空链出发取极大链 $M$ 及其上界 $u$，若 $v>u$ 则可将 $v$ 添到 $M$，矛盾，故 $u$ 极大。 ^use-top-maxchain-arg

由%%旁引%%[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/选择公理与选择函数#^top-choice|选择公理]]到 Zorn 引理见前一条的证明。反向，给定集合族 $(X_i)_{i\in I}$，对每个 $i\in I$ 都有 $X_i\ne\varnothing$。若 $I=\varnothing$，空函数已是选择函数。否则按延长关系排列各 $J\subseteq I$ 上满足 $f(i)\in X_i$ 的部分选择函数。空函数在其中，链的并仍为函数并给出上界。由 Zorn 引理可取极大部分选择函数 $f$。若其定义域 $J\ne I$，取一个 $i\in I\setminus J$，再取 $x\in X_i$，令 $f(i)=x$ 即可延长，矛盾。故 $J=I$。 $\square$ ^use-top-maxchain-arg-2

## 2. 结构意义

极大链不必包含整个偏序集。但凡是与链中每个元素都可比较的元素，就一定已经属于这条链。

## 3. 例题

> [!example] 讲解题 · 如何将二元链扩充为三点集幂集中的极大链？

**解：** 从 $\varnothing\subset\{2\}$ 出发，在 $\{1,2,3\}$ 的幂集里，$\varnothing\subset\{2\}\subset\{1,2\}\subset\{1,2,3\}$ 是含 $\{2\}$ 的极大链。其成员大小遍历零至三，与全链可比的集合必等于同大小的成员。

## 4. 反例与边界

极大链未必有最大元素。正整数按通常次序本身是极大链，却没有上界。

---

[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/拓扑学第1章 · 集合论与逻辑导读#^idx-maxchain|第 1 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 01 - Set Theory and Logic/Chapter_01_Overview#§11 The Maximum Principle|原讲义 · §11]]
