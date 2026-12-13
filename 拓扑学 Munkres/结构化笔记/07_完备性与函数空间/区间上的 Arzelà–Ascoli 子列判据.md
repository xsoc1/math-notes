---
title: "区间上的 Arzelà–Ascoli 子列判据"
tags: [math/topology, munkres/structured/ch07]
note_type: 定理
chapter: 7
section: 46
sequence: 711
focus: "子列在整个区间上一起收敛，极限是否属于原族要另查闭性。"
---

# 07.11　区间上的 Arzelà–Ascoli 子列判据

> [!important] 定理 07.11
> 非空紧区间 $I$ 上实连续函数族 $\mathcal F$ 一致有界且等度连续，当且仅当每个族中序列都能抽出在 $I$ 上一致收敛到连续函数的子列。极限允许在族外。

^top-arzela

## 1. 证明

**证明：** 若一致有界，各点值闭包由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^top-hb|欧氏空间的 Heine–Borel 定理]]紧。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^top-ascoli|紧 Hausdorff 定义域的 Ascoli 定理]]得紧闭包，按[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^top-equiv|度量空间的紧性等价定理]]可抽子列。反之，闭包中任一序列 $h_n$ 可逐项用族中 $f_n$ 在最大范数下逼近至 $1/n$，故同一子列也使 $h_n$ 收敛。于是闭包列紧从而紧，得等度连续；最大范数由反三角不等式连续，在非空紧闭包上由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧集上连续实函数取得极值#^top-extreme|紧集上连续实函数取得极值]]有界。空族直接成立。 $\square$ ^use-top-arzela-arg

## 2. 几何与结构意义

所取的同一条子列须在整个区间上一致收敛。要使极限也属于原函数族，还需检验函数族对这种极限是否封闭。

## 3. 例题

> [!example] 讲解题 · 斜率在闭单位区间内变化的直线族如何抽取子列？

**解：** $f_a(x)=ax$，$0\le a\le1$，在 $[0,1]$ 上斜率至多一且同样有界。抽取收敛斜率便得一致收敛。

## 4. 反例与边界

常函数 $1/n$ 构成的族一致有界、等度连续，但极限零不在族中；若要求子列收敛到族内，须再加闭性。

---

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#^idx-arzela|第 7 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Ascolis_Theorem#46.1 等度连续性|原讲义 · §46]]
