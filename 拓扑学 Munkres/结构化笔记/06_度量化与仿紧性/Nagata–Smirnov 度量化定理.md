---
title: "Nagata–Smirnov 度量化定理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 38
sequence: 604
focus: "层内靠局部有限性控制，层间靠递减权重控制。"
---

# 06.04　Nagata–Smirnov 度量化定理

> [!important] 定理 06.04
> 空间可度量化当且仅当正则且具有 $\sigma$ 局部有限基。

^top-nagata

## 1. 证明

### 1.1 由分层基得到正规性

**证明：** 必要性由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]和[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/度量开覆盖的分层离散加细#^top-layers|分层离散加细引理]]。反向将基写作 $\bigcup_n\mathcal B_n$，每层局部有限。给开集 $U$，令 $V_n(U)$ 是第 $n$ 层中闭包包含于 $U$ 的基元素之并。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族与闭包交换#^top-lf|局部有限族的闭包公式]]，$\overline{V_n(U)}\subseteq U$，由正则性缩小邻域后取基元素知这些 $V_n(U)$ 覆盖 $U$。于是每个开集是可数个闭集的并。对不交闭集 $A,B$，用 $V_n(X\setminus B)$ 盖 $A$，反向同理；按[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则 Lindelöf 空间正规#^top-reglind|正则 Lindelöf 空间的正规性]]证明中删去对侧前 $n$ 项闭包的办法，得到不交开邻域。故空间正规。 ^use-top-nagata-arg

### 1.2 用连续坐标定义距离

每个基元素 $B$ 的补是闭 $G_\delta$ 集。由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规空间的闭 Gδ 集与零点集#^top-zero|闭集的零集判据]]取连续 $f_{n,B}:X\to[0,1]$ 恰在 $B$ 内为正。令 $d(x,y)=\sup_{n\ge1,\ B\in\mathcal B_n}2^{-n}|f_{n,B}(x)-f_{n,B}(y)|$，$n$ 从一开始。基分辨异点，故为度量，三角不等式逐项成立。给 $x,\varepsilon>0$，先使尾项权重小于 $\varepsilon/2$，再在前面有限层取邻域只遇有限个基元素，令这些函数变化均小于 $\varepsilon/2$，其余同为零。故恒等映射到度量拓扑连续。反之若 $x\in B$，半径 $2^{-n}f_{n,B}(x)$ 的球落在 $B$ 内，故拓扑一致。空空间直接成立。 $\square$ ^use-top-nagata-arg-2

## 2. 几何与结构意义

每一层的局部有限性使同层内只需作有限次比较。再让各层的权重充分迅速地趋于零，就能控制所有较高层的总影响。

## 3. 例题

> [!example] 讲解题 · 第二可数性怎样给出分层局部有限基？

**解：** 有可数基时每层放一项，就恢复 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 度量化定理#^top-urymet|Urysohn 度量化定理]]的结论。 ^use-top-nagata-example

## 4. 反例与边界

可数无限余有限空间有可数基但不正则，因而不可度量化。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Bing 度量化定理#^use-top-bing-arg|Bing 度量化定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-nagata|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Metrization_Theorems#38.2 Nagata-Smirnov 度量化定理|原讲义 · §38]]
