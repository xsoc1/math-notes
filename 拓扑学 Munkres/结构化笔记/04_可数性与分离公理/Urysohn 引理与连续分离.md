---
title: "Urysohn 引理与连续分离"
tags: [math/topology, munkres/structured/ch04]
note_type: 定理
chapter: 4
section: 33
sequence: 425
focus: "用闭包依次包含的开集族构造连续函数，分离两个不交闭集。"
---

# 04.25　Urysohn 引理与连续分离

> [!important] 引理 04.25
> 在正规空间 $X$ 中，对不交闭集 $A,B$ 存在连续 $f:X\to[0,1]$，在 $A$ 为零、在 $B$ 为一。

^top-ury

## 1. 证明

### 1.1 按二进分数插入邻域

**证明：** 令 $U_1=X\setminus B$，用[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性的闭邻域缩小判据#^top-shrink|邻域缩小判据]]取开集 $U_0$ 含 $A$ 且 $\overline U_0\subseteq U_1$。在每层相邻二进分数 $r<s$ 间再用缩小判据，将开集 $U_{(r+s)/2}$ 插在 $\overline U_r$ 与 $U_s$ 间，闭包仍含于 $U_s$。归纳得所有二进分数 $r<s$ 都有 $\overline U_r\subseteq U_s$。 ^use-top-ury-arg

### 1.2 分界值定义连续函数

令 $f(x)=\inf(\{r:x\in U_r\}\cup\{1\})$，端点值符合要求。对 $0<a\le1$ 有 $\{f<a\}=\bigcup_{r<a}U_r$；对 $0\le a<1$ 有 $\{f>a\}=\bigcup_{r>a}(X\setminus\overline U_r)$。后一式中，若 $f(x)>a$，插入 $a<r<s<f(x)$，则 $x\notin U_s$；反向若 $x\notin\overline U_r$，便有 $f(x)\ge r$。两类射线原像都开，故连续。 $\square$

## 2. 几何与结构意义

把一族开集按参数嵌套起来，用含有给定点的那些开集所对应的参数的下确界定义函数值。这个下确界未必取到。

## 3. 例题

> [!example] 讲解题 · 度量空间中的分离函数能否直接写出？

**解：** 在度量空间中若两集非空，直接取 $d(x,A)/(d(x,A)+d(x,B))$，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/度量空间的闭集距离与正规性#^top-metnormal|闭集距离的性质]]分母处处正。 ^use-top-ury-example

## 4. 反例与边界

不闭时可能失败，$A=\{0\},B=(0,1)$ 的规定值在零处冲突。

> [!info]- 在哪些地方用到 · 9
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/分离公理的蕴含链#^use-top-hier-arg|分离公理的蕴含链 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Sorgenfrey 直线正规而平方不正规#^use-top-sorg-arg-2|Sorgenfrey 直线正规而平方不正规 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间完全正则#^use-top-normreg-arg|正规空间完全正则 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性的函数判据#^use-top-funsep-arg|正规性的函数判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^use-top-urymet-arg|Urysohn 度量化定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Tietze 连续延拓定理#^use-top-tietze-arg|Tietze 连续延拓定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的闭 Gδ 集与零点集#^use-top-zero-arg|正规空间的闭 Gδ 集与零点集 · 证明]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的有限单位分解#^use-top-finitepart-arg|正规空间的有限单位分解 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^use-top-parapart-arg|仿紧 Hausdorff 空间的单位分解 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/拓扑学第4章 · 可数性与分离公理导读#^idx-ury|第 4 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 04 - Countability and Separation Axioms/The_Urysohn_Lemma#33.1 陈述与动机|原讲义 · §33]]
