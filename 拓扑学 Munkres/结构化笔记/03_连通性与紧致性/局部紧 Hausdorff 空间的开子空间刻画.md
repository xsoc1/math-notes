---
title: "局部紧 Hausdorff 空间的开子空间刻画"
tags: [math/topology, munkres/structured/ch03]
note_type: 定理
chapter: 3
section: 29
sequence: 346
focus: "紧空间中的开性正好给每点留下一个紧邻域。"
source_section: "§29 · 推论 29.4 · 第 142 页"
---

# 03.46　局部紧 Hausdorff 空间的开子空间刻画

> [!important] 推论 03.46 · 推论 29.4 · 第 142 页
> 空间 $X$ 局部紧且 Hausdorff，当且仅当 $X$ 同胚于某个紧 Hausdorff 空间的开子空间。

^top-opencompact

## 1. 证明

**证明：** 若 $X$ 局部紧且 Hausdorff，按[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/单点紧化与无穷远邻域#^top-one|定理 29.1]]可只添一点得到紧 Hausdorff 空间 $Y$；$X$ 是闭单点的补，故开。反之，紧 Hausdorff 空间自身局部紧，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧性的开闭子空间遗传#^top-locinherit|开子空间的遗传性]]及[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/序空间、子空间与二元积的分离性#^top-hausher|Hausdorff 子空间的遗传性]]，它的开子空间兼具两种性质。同胚双向保持开集，并由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|连续像的紧性]]双向保持紧集，所以把紧邻域拉回即可。 $\square$ ^use-top-opencompact-arg

## 2. 几何与结构意义

若 $X$ 已紧，可以取 $Y=X$。若 $X$ 不紧，只添一点的构造还能让 $X$ 在 $Y$ 中稠密。

## 3. 例题

> [!example] 讲解题 · 不借助投影公式，怎样把实轴实现为紧区间的开子空间？

**解：** 取 $h(t)=t/(1+|t|)$。其像为 $(-1,1)$，逆为 $s/(1-|s|)$。两式的分母在各自定义域上都为正，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/连续实函数的四则运算#^top-realops|连续实函数的四则运算]]得双向连续。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/实数闭区间的紧性#^top-segment|实数闭区间紧性]]可取 $Y=[-1,1]$。 ^use-top-opencompact-example

## 4. 反例与边界

开子空间不必稠密：在 $Y=[0,2]$ 中，$[0,1)$ 开而闭包仅为 $[0,1]$。因此这种表示本身不保证 $Y$ 是 $X$ 的紧化。

---

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#^idx-opencompact|第 3 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 03 - Connectedness and Compactness/Local_Compactness#29.2 单点紧化|原讲义 · §29]]
