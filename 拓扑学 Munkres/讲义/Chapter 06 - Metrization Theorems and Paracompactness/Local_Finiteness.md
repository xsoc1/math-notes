---
title: "§39 局部有限性"
date: 2026-12-14
tags: ["topology/munkres/chapter6", "topology/local-finiteness"]
aliases: ["Local Finiteness", "Local_Finiteness"]
---

# §39 Local Finiteness

> [!abstract] 核心问题
> 无穷多个闭集的并未必闭。怎样限制集合在每点附近的分布，使有限并的证明仍然适用？

## 39.1 局部有限性与闭包

> [!note] 定义（第 189 页）
> 若每个 $x\in X$ 都有开邻域只和集族 $\mathcal A$ 中有限个成员相交，就称 $\mathcal A$ 在 $X$ 中局部有限。

关键在于“邻域相交”，而非“点属于”。在[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族与闭包交换#^top-lf|加标族的定义]]中还须按指标计数，同一个非空集合出现无穷次就会破坏局部有限性。 ^use-top-lecture39-definition

> [!example] 原书例 1：先看环境空间
> 在实轴上，$(n,n+2)$（$n\in\mathbb Z$）组成局部有限族。区间族 $(0,1/n)$ 和 $(1/(n+1),1/n)$（$n\ge1$）在 $(0,1)$ 中都局部有限，在实轴上却都不局部有限。

对第一族，给定 $x$，与 $(x-1,x+1)$ 相交的项只可能有 $x-3<n<x+1$。对后两族，若 $0<x<1$，可取下端大于 $x/2$ 的小邻域，它只遇到 $1/n>x/2$ 的项。但在实轴上，零的任何邻域都与无穷多项相交。

> [!note] 引理 39.1
> 局部有限族的任一子族和逐项闭包族仍局部有限，并且 $\overline{\bigcup_{A\in\mathcal A} A}=\bigcup_{A\in\mathcal A}\overline A$。

**证明：** 开邻域遇到 $\overline A$ 当且仅当遇到 $A$。若一点不在任何一项的闭包中，在只遇到有限项的开邻域内删去这些项的闭包，就得到避开全族的开邻域。反向包含由单调性成立。$\square$ 见[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|闭包引理]]。 ^use-top-lecture39-closure

## 39.2 可数局部有限与加细

> [!note] 定义（第 189–190 页）
> 能写成可数个局部有限族之并的集族称可数局部有限，亦称 $\sigma$ 局部有限。若 $\mathcal B$ 的每个成员都包含于 $\mathcal A$ 的某个成员，就称 $\mathcal B$ 加细 $\mathcal A$。新成员全开或全闭时分别称开加细或闭加细。

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/可数层局部有限族与离散族#^top-sigmalf|分层]]只要求每一层局部有限。例如有理端点开区间可以每层放一个，合起来却有无穷多项包含零。[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/开覆盖的加细#^top-refine|加细]]只管包含关系；若要得到覆盖，还必须保证每点仍被盖住。 ^use-top-lecture39-refine

## 39.3 度量开覆盖的分层加细

> [!note] 引理 39.2（第 190–191 页）
> 若 $X$ 可度量化，则它的任一开覆盖 $\mathcal A$ 都有一个覆盖 $X$ 的可数局部有限开加细。

**证明：** 选相容度量 $d$，由[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/良序定理#^top-wellorder|良序定理]]将 $\mathcal A$ 良序。对每个正整数 $n$ 和 $U\in\mathcal A$ 定义 ^use-top-lecture39-order

$$
S_n(U)=\{x:B(x,1/n)\subseteq U\},\qquad
T_n(U)=S_n(U)\setminus\bigcup_{V<U}V.
$$

取 $E_n(U)=\bigcup_{x\in T_n(U)}B(x,1/(3n))$，则 $E_n(U)$ 是包含于 $U$ 的开集。若 $U<V$，$x\in T_n(U)$，$y\in T_n(V)$，则 $y\notin U$，故 $d(x,y)\ge1/n$。各自向外扩张不到 $1/(3n)$，两个开集内的点相距仍大于 $1/(3n)$。所以任意半径 $1/(6n)$ 的球至多遇到同一层中的一项。

给定 $x$，取首个包含 $x$ 的 $U$，再取充分大的 $n$ 使 $B(x,1/n)\subseteq U$。于是 $x\in T_n(U)\subseteq E_n(U)$。这证明所有层合起来覆盖 $X$。$\square$

这一步还给出了局部离散层。把它分别用于各半径的球覆盖，就得到[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|分层离散基]]。若要把所有层合成一个局部有限开覆盖，还需 §41 的加细引理。 ^use-top-lecture39-basis

## 相关链接

- 上一节：[[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification|§38 Stone–Čech 紧化]]
- 下一节：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems|§40 Nagata–Smirnov 度量化定理]]
- 返回总览：[[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Chapter_06_Overview|Chapter 6 Overview]]
