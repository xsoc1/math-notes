---
title: "Sorgenfrey 直线正规而平方不正规"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 32
sequence: 424
focus: "下限矩形把整条反对角线切成孤立点，稠密的有理网格却限制了函数数量。"
---

# 04.24　Sorgenfrey 直线正规而平方不正规

> [!important] 定理 04.24
> 令 $S$ 为以所有 $[a,b)$（$a<b$）为基的实轴。$S$ 正规且 Lindelöf，但 $S^2$ 不正规。

^top-sorg

## 1. 证明

### 1.1 直线正规

**证明：** 基元素开闭，故 $S$ 完全正则（用开闭集的指示函数）。给开覆盖，每点选从它起的 $[x,b_x)$ 落入某成员。通常开集 $G=\bigcup_x(x,b_x)$ 由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/可数性公理对子空间的遗传#^top-countsub|可数性公理对子空间的遗传]]和[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第二可数推出 Lindelöf 性#^top-secondlind|第二可数推出 Lindelöf 性]]可取可数子覆盖。余点 $x$ 的 $(x,b_x)$ 彼此不交，因若 $x<y<b_x$ 则 $y\in G$，故在各区间选有理数可知余点至多可数。回到原覆盖即得 Lindelöf 性，用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则 Lindelöf 空间正规#^top-reglind|正则 Lindelöf 空间的正规性]]。 ^use-top-sorg-arg

### 1.2 平方不正规

平方中 $D=\{(x,-x)\}$ 通常闭故仍闭，以反对角线上任一点为左下角的半开基矩形只遇此反对角线一点，故 $D$ 离散。若平方正规，则每个 $E\subseteq D$ 和 $D\setminus E$ 都闭，由 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理与连续分离]]可选连续函数在二者上取不同的零、一值。函数由稠密的 $\mathbb Q^2$ 上的值唯一决定（不同值可用不交开集分开）。有理点上的一列实数可用每项的有理下切集编码为可数集的子集，进而用三进制零、二位编码成一个实数。于是 $\mathcal P(D)$ 注入实轴，因 $D$ 与实轴等势，逆到像再任意补值就给出 $D$ 到幂集的满射，违反 [[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/Cantor 对角线与幂集#^top-diagonal|Cantor 对角线定理]]。 $\square$ ^use-top-sorg-arg-2

## 2. 几何与结构意义

在下限拓扑的乘积中，每个反对角线上的点都有一个只含该反对角线上这一个点的基本开矩形。于是反对角线成为不可数的离散子空间。

## 3. 例题

> [!example] 讲解题 · 直线平方还保留了哪一级分离性？

**解：** 平方仍完全正则，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/从可辨性到完全正则性的积遗传#^top-sepprod|从可辨性到完全正则性的积遗传]]；失败的恰是两闭集的分离。 ^use-top-sorg-example

## 4. 反例与边界

单独的不可数闭离散子集不会破坏正规性，不可数离散空间便正规。这里还用了可分性。

> [!info]- 在哪些地方用到 · 5
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/从可辨性到完全正则性的积遗传#^use-top-sepprod-limit|从可辨性到完全正则性的积遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性对闭子空间的遗传#^use-top-normclosed-limit|正规性对闭子空间的遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间完全正则#^use-top-normreg-limit|正规空间完全正则 · 边界]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^use-top-paraprod-limit|仿紧性的闭遗传与紧因子乘积 · 边界]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/完全正则空间的立方体刻画#^use-top-comregcube-limit|完全正则空间的立方体刻画 · 边界]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-sorg|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/Normal_Spaces#32.3 子空间与乘积|原讲义 · §32]]
