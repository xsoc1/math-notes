---
title: "Smirnov 局部度量化定理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 42
sequence: 621
focus: "怎样预先选定一个尺度，使它对所有可能包含指定点的开片都适用？"
---

# 06.21　Smirnov 局部度量化定理

> [!important] 定理 06.21 · 原书 §42 定理 42.1，第 202–203 页
> 空间 $X$ 可度量化，当且仅当 $X$ 是仿紧的 Hausdorff 空间并且局部可度量化。

^top-smirnov

## 1. 证明

### 1.1 从局部度量得到分层开覆盖

**证明：** 若 $X$ 可度量化，则异点可用半径小于两点距离一半的开球分离，取整个空间为邻域即得局部可度量化性；仿紧性由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^top-stone|定理 41.4]]给出。 ^use-top-smirnov-necessity

反之，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部可度量化空间#^top-localmetr|局部可度量化性]]取一族可度量化开集覆盖 $X$。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧性]]取局部有限的开覆盖加细 $\mathcal C$。每个 $C\in\mathcal C$ 是某个可度量化开集的子空间，选定相容度量 $d_C$，记 $B_C(x,r)=\{z\in C:d_C(x,z)<r\}$。由于 $C$ 在 $X$ 中开，[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/开子空间传递相对开性#^top-openher|在 $C$ 中开的球也在 $X$ 中开]]。 ^use-top-smirnov-patch

对每个正整数 $m$，令

$$
\mathcal A_m=\{B_C(y,1/m): C\in\mathcal C,\ y\in C\}.
$$

每个 $\mathcal A_m$ 都是 $X$ 的开覆盖。再次用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧性]]，为每个 $m$ 选局部有限开覆盖 $\mathcal D_m$ 加细 $\mathcal A_m$。于是 $\mathcal D=\bigcup_{m\ge1}\mathcal D_m$ 可数局部有限。 ^use-top-smirnov-layers

### 1.2 在选加细成员之前统一尺度

给定开集 $U$ 和 $x\in U$。因 $\mathcal C$ 局部有限，其中含 $x$ 的成员只有有限个，记作 $C_1,\ldots,C_k$，且 $k\ge1$。分别取 $\varepsilon_i>0$ 使 $B_{C_i}(x,\varepsilon_i)\subseteq U\cap C_i$。先取 $m$ 满足 $2/m<\min_{1\le i\le k}\varepsilon_i$，再选 $x\in D\in\mathcal D_m$。

按加细的定义，存在 $C\in\mathcal C$ 和 $y\in C$ 使 $D\subseteq B_C(y,1/m)$。因为 $x\in D$，$C$ 必为某个 $C_i$。任取 $z\in D$，在这一个度量中计算：

$$
d_{C_i}(x,z)\le d_{C_i}(x,y)+d_{C_i}(y,z)<2/m<\varepsilon_i.
$$

故 $x\in D\subseteq U$，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/已知拓扑的基判据#^top-basecheck|基判据]]知 $\mathcal D$ 是基。仿紧 Hausdorff 空间由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|定理 41.1]]正规，由[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/分离公理的蕴含链#^top-hier|分离公理的蕴含关系]]又知它正则。现在应用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Nagata–Smirnov 度量化定理#^top-nagata|定理 40.3]]即得可度量化性。$\square$ ^use-top-smirnov-base

## 2. 几何与结构意义

第一次加细使每点只落在有限块中，因而能同时选取足够小的半径。第二次加细使固定尺度的球覆盖变成局部有限的一层。证明不需要比较不同开片上的距离数值。

## 3. 例题

> [!example] 讲解题 · 若 $X$ 是正则 Lindelöf 空间，且每点都有可度量化开邻域，是否可度量化？

**解：** 由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/正则 Lindelöf 空间仿紧#^top-lindpara|定理 41.5]]知 $X$ 仿紧。正则包含 $T_1$，分离一点与另一闭单点就得 Hausdorff 性。再用给定的局部条件即可。 ^use-top-smirnov-example

## 4. 反例与边界

Hausdorff 条件不能省。[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部可度量化空间#^top-localmetr|局部可度量化空间]]一文中的双原点实轴还仿紧：给定开覆盖，分别在两原点处取从属的开区间，半径同取 $r>0$。两原点的区间已覆盖半径 $r$ 内的所有点。在非零部分，对每个 $n\ge0$ 考虑 $K_n=\{t:r/2+n\le|t|\le r/2+n+1\}$。由 [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^top-hb|Heine–Borel 定理]]，$K_n$ 紧。把原覆盖各项与非零部分内的开集 $\{t:r/2+n-1<|t|<r/2+n+2\}$ 相交，取有限项盖住 $K_n$。连同两原点的区间即覆盖全空间。每个点有绝对值有界的邻域，只遇有限批开集，故此开加细局部有限。但两原点无法分离。 ^use-top-smirnov-origins

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-smirnov|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/The_Smirnov_Metrization_Theorem#42.2 在所有局部度量中同时选尺度|原讲义 · §42]]
