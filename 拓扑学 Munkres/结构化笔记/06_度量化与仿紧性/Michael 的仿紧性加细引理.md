---
title: "Michael 的仿紧性加细引理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 41
sequence: 613
focus: "怎样把逐层局部有限的开加细改成整个族局部有限的开加细？"
---

# 06.13　Michael 的仿紧性加细引理

> [!important] 引理 06.13 · 原书 §41 引理 41.3，第 197–199 页
> 设 $X$ 正则。以下四个条件等价。每个开覆盖都有仍覆盖 $X$ 的加细，且该加细满足相应要求：
> （i）开，且可数局部有限；
> （ii）局部有限，不限开闭；
> （iii）闭，且局部有限；
> （iv）开，且局部有限。

^top-michael

## 1. 证明

**证明：** 以下每一步都从任意开覆盖 $\mathcal A$ 出发。条件是对所有开覆盖的断言，因而也可以把它用于证明中另造的开覆盖。

### 1.1 （i）推出（ii）：按首次覆盖的层分配点

由（i）取[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数层局部有限族与离散族#^top-sigmalf|可数局部有限]]的开覆盖加细 $\mathcal B=\bigcup_{n\ge1}\mathcal B_n$。记 $V_n=\bigcup_{U\in\mathcal B_n}U$，对每个 $U\in\mathcal B_n$ 令 ^use-top-michael-layers

$$
S_n(U)=U\setminus\bigcup_{i<n}V_i.
$$

给定 $x$，取最小的 $N$ 使 $x\in V_N$，再取 $x\in U\in\mathcal B_N$。于是 $x\in S_N(U)$，新族仍覆盖，且各项只缩小，故仍加细 $\mathcal A$。开邻域 $U$ 避开第 $N$ 层以后的所有新项，再与前 $N$ 层各自见证局部有限性的邻域相交，得到只遇有限个新成员的邻域。此时 $S_n(U)$ 未必开。

### 1.2 （ii）推出（iii）：先控制闭包再加细

由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]选开覆盖 $\mathcal V$，使每个 $V\in\mathcal V$ 的闭包落在某个 $A\in\mathcal A$ 内。对 $\mathcal V$ 用（ii）取局部有限覆盖加细 $\mathcal B$。若 $B\subseteq V$，则 $\overline B\subseteq\overline V\subseteq A$。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]，诸 $\overline B$ 仍局部有限，正是所求的闭覆盖加细。 ^use-top-michael-closed

### 1.3 （iii）推出（iv）：用另一个闭覆盖控制扩大范围

由（iii）选局部有限闭覆盖 $\mathcal B$ 加细 $\mathcal A$，对每个 $B$ 固定 $A(B)\in\mathcal A$ 包含它。所有只与有限个 $B$ 相交的开集构成另一个开覆盖。再用（iii）取它的局部有限闭覆盖加细 $\mathcal C$。于是每个 $C\in\mathcal C$ 只与有限个 $B$ 相交。

对每个 $B\in\mathcal B$ 令

$$
E(B)=X\setminus\bigcup_{\substack{C\in\mathcal C\\ C\cap B=\varnothing}} C,\qquad
D(B)=E(B)\cap A(B).
$$

由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|局部有限闭集族的子族之并仍闭]]，$E(B)$ 开且含 $B$。故 $B\subseteq D(B)\subseteq A(B)$，所得族仍覆盖并且是开加细。若 $C$ 与 $D(B)$ 相交，它一定与 $B$ 相交，否则整个 $C$ 已被从 $E(B)$ 中删掉。因此每个 $C$ 只遇到有限个 $D(B)$。每点有开邻域只遇到有限个 $C$，又因 $\mathcal C$ 覆盖，这些 $C$ 的并包含整个邻域，故这个邻域只遇到有限个 $D(B)$。 ^use-top-michael-expand

最后，（iv）给出的族只用一层就满足（i）。$\square$

## 2. 几何与结构意义

前两步分别控制一个点附近能看见几层、取闭包后会不会越出原成员。最后一步允许扩大集合，却借助第二个闭覆盖限制扩大后能碰到哪些区域。

## 3. 例题

> [!example] 讲解题 · 最后一步为什么还要与 $A(B)$ 相交？

**解：** 令 $X=\mathbb R$，$\mathcal A=\{(-\infty,1),(0,\infty)\}$，$\mathcal B=\{(-\infty,1/2],[1/2,\infty)\}$。可取 $\mathcal C=\{X\}$，因为 $\mathcal B$ 有限。这时每个 $E(B)=X$，已不加细 $\mathcal A$。与 $A(B)$ 相交后既保留 $B$ 又恢复了加细性。

## 4. 反例与边界

不能在第一步直接声称新族开。例如首层为 $(0,1)$，次层为 $\mathbb R$，次层删去首层后得到 $(-\infty,0]\cup[1,\infty)$。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^use-top-stone-michael|Stone 仿紧性定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/正则 Lindelöf 空间仿紧#^use-top-lindpara-michael|正则 Lindelöf 空间仿紧 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-michael|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#41.3 加细的四种形式|原讲义 · §41]]
