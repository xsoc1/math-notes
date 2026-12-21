---
title: "正则 Lindelöf 空间仿紧"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 41
sequence: 615
focus: "为什么可数子覆盖足以得到局部有限的开加细？"
---

# 06.15　正则 Lindelöf 空间仿紧

> [!important] 定理 06.15 · 原书 §41 定理 41.5，第 199 页
> 每个正则 Lindelöf 空间都仿紧。

^top-lindpara

## 1. 证明

**证明：** 由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Lindelöf 空间#^top-lind|Lindelöf 性]]，任一开覆盖有至多可数的子覆盖。每个成员单独放一层便得到可数局部有限的开覆盖加细。空间正则，故由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Michael 的仿紧性加细引理#^top-michael|引理 41.3]]的（i）推出（iv），即得[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧性]]。$\square$ ^use-top-lindpara-michael

**直接构造：** 对非空空间的任一开覆盖，先用%%依据%%[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]给每点取开邻域，使闭包落在某个原成员内。再用 Lindelöf 性选出覆盖 $(V_n)_{n\ge1}$，有限时重复，记相应原成员为 $U_n$，故 $\overline{V_n}\subseteq U_n$。令 ^use-top-lindpara-shrink

$$
W_n=U_n\setminus\bigcup_{i<n}\overline{V_i}.
$$

$W_n$ 开。对每个 $x$ 取首个含它的 $U_n$，因前面的 $\overline{V_i}$ 都落在相应 $U_i$ 内，$x$ 仍在 $W_n$ 中。若 $x\in V_m$，开邻域 $V_m$ 与一切 $n>m$ 的 $W_n$ 不交，故局部有限。空空间取空覆盖。$\square$

## 2. 几何与结构意义

构造中保留同一指标的两组开集。小集的闭包用来删去以后各项中多余的部分，大集保留被这些闭包碰到的点。

## 3. 例题

> [!example] 讲解题 · 正则第二可数空间为什么仿紧？

**解：** 由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/第二可数推出 Lindelöf 性#^top-secondlind|第二可数推出 Lindelöf 性]]，给定的正则性又允许应用本定理。 ^use-top-lindpara-countable

## 4. 反例与边界

仿紧并不推出 Lindelöf。不可数离散空间的单点覆盖局部有限，且加细每个开覆盖，但它本身没有可数子覆盖。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^use-top-paraprod-limit|仿紧性的闭遗传与紧因子乘积 · 边界]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^use-top-smirnov-example|Smirnov 局部度量化定理 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-lindpara|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#41.4 两类仿紧空间|原讲义 · §41]]
