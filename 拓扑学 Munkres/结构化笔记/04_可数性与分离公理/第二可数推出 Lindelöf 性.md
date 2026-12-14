---
title: "第二可数推出 Lindelöf 性"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 30
sequence: 407
focus: "对包含在某个覆盖成员中的每个基元素，只选取一个相应的覆盖成员。"
---

# 04.07　第二可数推出 Lindelöf 性

> [!important] 定理 04.07
> 第二可数空间的每个开覆盖有可数或有限子覆盖。

^top-secondlind

## 1. 证明

**证明：** 从[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第二可数性与可数基#^top-second|第二可数性]]的基中选出包含于某覆盖成员的项，它们仍覆盖。每项只挑一个容纳它的原成员，即得到所需子覆盖。 $\square$ ^use-top-secondlind-arg

## 2. 几何与结构意义

把能包含在某个覆盖成员中的基元素逐一列出，对每个这样的基元素只需选取一个包含它的覆盖成员。

## 3. 例题

> [!example] 讲解题 · 怎样压缩实轴上的任意开覆盖？

**解：** 任一实轴开覆盖可按所含的有理端点区间挑选代表。

## 4. 反例与边界

不可数离散空间的[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/单点紧化与无穷远邻域#^top-one|单点紧化]]紧故 Lindelöf，却有不可数多个开单点，不能有可数基。 ^use-top-secondlind-limit

> [!info]- 在哪些地方用到 · 5
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的三种可数性等价#^use-top-metcount-arg|度量空间的三种可数性等价 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则 Lindelöf 空间正规#^use-top-reglind-example|正则 Lindelöf 空间正规 · 算例]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Sorgenfrey 直线正规而平方不正规#^use-top-sorg-arg|Sorgenfrey 直线正规而平方不正规 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^use-top-urymet-arg|Urysohn 度量化定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/正则 Lindelöf 空间仿紧#^use-top-lindpara-countable|正则 Lindelöf 空间仿紧 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-secondlind|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Countability_Axioms#30.2 蕴含关系|原讲义 · §30]]
