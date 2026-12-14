---
title: "区间上的 Arzelà–Ascoli 子列判据"
tags: [math/topology, munkres/structured/ch07]
note_type: 定理
chapter: 7
section: 45
sequence: 720
focus: "子列在整个区间上一起收敛，极限是否属于原族要另查闭性。"
---

# 07.20　区间上的 Arzelà–Ascoli 子列判据

> [!important] 定理 07.20 · §45 习题 3 的区间版本及逆向，第 217 页
> 非空紧区间 $I$ 上实连续函数族 $\mathcal F$ 一致有界且等度连续，当且仅当每个族中序列都能抽出在 $I$ 上一致收敛到连续函数的子列。极限允许在族外。原书 §45 习题 3 对紧空间上的连续 $\mathbb R^k$ 值函数列，以逐点有界和等度连续推出存在一致收敛子列。这里讨论紧区间上的实值函数族，用紧闭包给出双向判据。

^top-arzela

## 1. 证明

**证明：** 设 $\mathcal F$ 一致有界且等度连续。因一致有界蕴含逐点有界，各点值闭包由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^top-hb|欧氏空间的 Heine–Borel 定理]]紧。再用等度连续性，由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏值函数族的经典 Ascoli 定理#^top-classic|经典 Ascoli 定理]]得紧闭包；也可用[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^top-ascoli|紧 Hausdorff 定义域的 Ascoli 定理]]，因为区间紧且 Hausdorff、各点值闭包紧。于是按[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^top-equiv|度量空间的紧性等价定理]]可抽出一致收敛子列。反之，给定最大范数闭包中的任一序列 $(h_n)$，取 $f_n\in\mathcal F$ 使 $\|h_n-f_n\|_\infty<1/n$。按假设有子列 $f_{n_j}$ 一致收敛到某个 $h\in C(I,\mathbb R)$，则 $\|h_{n_j}-h\|_\infty\le 1/n_j+\|f_{n_j}-h\|_\infty\to0$，且 $h$ 属于闭包。于是闭包列紧从而紧，再由 Ascoli 定理得等度连续；最大范数由反三角不等式连续，在非空紧闭包上由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧集上连续实函数取得极值#^top-extreme|紧集上连续实函数取得极值]]有界。空族直接成立。 $\square$ ^use-top-arzela-arg

## 2. 几何与结构意义

所取的同一条子列须在整个区间上一致收敛。用泛函分析的[[泛函分析/结构化笔记/03_紧性与函数族/列紧与自列紧#^fa-03-01|列紧与自列紧的区分]]，这里得到列紧。要使极限也属于原函数族，还需检验函数族对这种极限是否封闭。 ^use-top-arzela-fa-03-01

## 3. 例题

> [!example] 讲解题 · 斜率在闭单位区间内变化的直线族如何抽取子列？

**解：** $f_a(x)=ax$，$0\le a\le1$，在 $[0,1]$ 上斜率至多一且同样有界。从任意斜率序列中取收敛子列 $a_{n_j}\to a$，则 $\|f_{a_{n_j}}-f_a\|_\infty=|a_{n_j}-a|\to0$。

## 4. 反例与边界

常函数 $1/n$ 构成的族一致有界、等度连续，但极限零不在族中；若要求子列收敛到族内，须再加闭性。

---

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#^idx-arzela|第 7 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Compactness_in_Metric_Spaces#45.4 一致收敛子列|原讲义 · §45]]
