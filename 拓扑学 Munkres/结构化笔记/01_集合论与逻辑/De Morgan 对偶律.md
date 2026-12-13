---
title: "De Morgan 对偶律"
tags: [math/topology, munkres/structured/ch01]
note_type: 定理
chapter: 1
section: 1
sequence: 102
focus: "取补同时交换量词和内外。"
---

# 01.02　De Morgan 对偶律

> [!important] 定理 01.02
> 对 $A_i\subseteq X$，$X\setminus\bigcup_i A_i=\bigcap_i(X\setminus A_i)$，$X\setminus\bigcap_i A_i=\bigcup_i(X\setminus A_i)$。

^top-dem

## 1. 证明

**证明：** 按[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/集合运算与幂集#^top-set|集合运算]]，不在并中即对每个指标都不在相应集合中；不在交中即存在一个指标使该点不在相应集合中。逐点等价给出两式。 $\square$ ^use-top-dem-arg

## 2. 结构意义

一个点不属于并集，是指它不属于其中任何一个集合；它不属于交集，只须有一个集合不含这个点。

## 3. 例题

> [!example] 讲解题 · 怎样判断一点不落在两个集合的并里？

**解：** 整数中既非偶数又非三的倍数者，正是两个倍数集之并的补。

## 4. 反例与边界

空族的并为空，交为全集，两个公式仍成立。

> [!info] 在哪些地方用到 · 3
> 本课程：[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限补与可数补拓扑#^use-top-cofinite-arg|有限补与可数补拓扑 · 推导]] · [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/闭集的交与有限并#^use-top-closedops-arg|闭集的交与有限并 · 证明]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^use-top-fip-arg|紧性与闭集有限交性质 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/拓扑学第1章 · 集合论与逻辑导读#^idx-dem|第 1 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 01 - Set Theory and Logic/Chapter_01_Overview#§1 Fundamental Concepts|原讲义 · §1]]
