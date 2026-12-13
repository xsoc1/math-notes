---
title: "Cantor 对角线与幂集"
tags: [math/topology, munkres/structured/ch01]
note_type: 定理
chapter: 1
section: 7
sequence: 114
focus: "对每一行，只改它负责的那一位就能避开它。"
---

# 01.14　Cantor 对角线与幂集

> [!important] 定理 01.14
> 对任意集合 $A$ 不存在满射 $A\to\mathcal P(A)$。特别地，二元无穷序列集和实数集不可数。

^top-diagonal

## 1. 证明

**证明：** 给定 $f:A\to\mathcal P(A)$，令 $D=\{a:a\notin f(a)\}$。若 $D=f(b)$，则 $b\in D$ 等价于 $b\notin D$。取 $A$ 为正整数集，将子集编码为示性序列，再以 $\sum_{n\ge1}2x_n3^{-n}$ 嵌入实线。首个不同位的差大于后续可能抵消的总和，故为单射。 $\square$

## 2. 结构意义

若把子集逐一列成表，对角构造得到的新集合在第 $i$ 个元素的归属上与第 $i$ 行不同，所以它不同于表中任何一行。

## 3. 例题

> [!example] 讲解题 · 对单位序列组成的表做对角翻转，得到什么？

**解：** 若第 $n$ 行是第 $n$ 个单位序列，翻转对角线得到未列出的零序列。

## 4. 反例与边界

只有有限多个一的序列，除零序列外按最后一个一的位置分成可数个有限组，故仍可数。

> [!info] 在哪些地方用到 · 3
> 本课程：[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/可数并与有限乘积#^use-top-union-limit|可数并与有限乘积 · 边界]] · [[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/第一不可数序数的有界性#^use-top-omega-arg|第一不可数序数的有界性 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Sorgenfrey 直线正规而平方不正规#^use-top-sorg-arg-2|Sorgenfrey 直线正规而平方不正规 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/拓扑学第1章 · 集合论与逻辑导读#^idx-diagonal|第 1 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 01 - Set Theory and Logic/Chapter_01_Overview#§7 Countable and Uncountable Sets|原讲义 · §7]]
