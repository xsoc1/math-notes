---
title: "Tietze 连续延拓定理"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 35
sequence: 431
focus: "每一步只逼近三分之一，关键在于余项按固定比例下降。"
---

# 04.31　Tietze 连续延拓定理

> [!important] 定理 04.31
> 设 $X$ 是正规空间，$A \subseteq X$ 是闭集。
> （i）任意连续函数 $f: A \to [a,b]$ 可扩张为连续函数 $F: X \to [a,b]$。
> （ii）任意连续函数 $f: A \to \mathbb{R}$ 可扩张为连续函数 $F: X \to \mathbb{R}$。

^top-tietze

## 1. 证明

### 1.1 闭区间值延拓

**证明：** 先处理 $[-1,1]$。若连续余项 $h:A\to[-r,r]$，则 $h\le-r/3$ 与 $h\ge r/3$ 两部分由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/相对闭集的环境表示#^top-closedsub|相对闭集判据]]在 $X$ 中闭。用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理与连续分离]]线性缩放得到连续 $g:X\to[-r/3,r/3]$，在前后两集分别取两端值。若 $|h(a)|\le r/3$，两项绝对值各至多 $r/3$；若 $h(a)>r/3$，则 $g(a)=r/3$，负侧同理。故每个 $a\in A$ 上都有 $|h(a)-g(a)|\le2r/3$。从 $h=f,r=1$ 起依次减去限制，误差界每次乘 $2/3$。各项上界之和为一，级数一致收敛，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/一致极限保持连续性#^top-uniflim|一致极限定理]]知和函数连续且值在目标区间内，余项趋零给出延拓。一般非退化闭区间作仿射变换，退化时取常值。 ^use-top-tietze-arg

### 1.2 实值延拓

对实值函数先以 $t\mapsto t/(1+|t|)$ 压到 $(-1,1)$，得闭区间值延拓 $H$。闭集 $E=\{|H|=1\}$ 与 $A$ 不交，再取连续 $u:X\to[0,1]$ 在 $E$ 为零、在 $A$ 为一。于是 $uH$ 严格落于开区间，复合逆变换 $s\mapsto s/(1-|s|)$ 即可。 $\square$

## 2. 几何与结构意义

每一步只逼近三分之一，关键在于余项按固定比例下降。

## 3. 例题

> [!example] 讲解题 · 怎样把两点上的指定值延拓到实轴？

**解：** 在闭集 $\{-1,1\}$ 上分别指定零、一，截断直线 $\min(1,\max(0,(x+1)/2))$ 给出保值域延拓。

## 4. 反例与边界

非闭集 $(0,1]$ 上 $1/x$ 无法连续延拓到零。

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-tietze|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/The_Tietze_Extension_Theorem#35.1 陈述|原讲义 · §35]]
