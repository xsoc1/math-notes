---
title: "仿紧 Hausdorff 空间正规"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 39
sequence: 608
focus: "局部有限性让逐项闭包控制对整个并仍有效。"
---

# 06.08　仿紧 Hausdorff 空间正规

> [!important] 定理 06.08
> 仿紧 Hausdorff 空间正规，且每个开覆盖有局部有限开加细使各成员的闭包也落在相应原成员中。

^top-paranormal

## 1. 证明

### 1.1 点与闭集分离

**证明：** 先固定 $x\notin F$，$F$ 闭。由 Hausdorff 性给每个 $y\in F$ 选闭包避开 $x$ 的开邻域，添 $X\setminus F$ 后作局部有限开加细。只并起遇到 $F$ 的项；它们的闭包各自避开 $x$，由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族与闭包交换#^top-lf|局部有限族的闭包公式]]并的闭包也避开 $x$。故空间正则。 ^use-top-paranormal-arg

### 1.2 闭包加细与闭集分离

给开覆盖，按[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]逐点取闭包落在某成员中的开邻域，再用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧性]]加细便得所述加强。将此用于 $X\setminus A,X\setminus B$，其中 $A,B$ 不交闭。合并遇 $A$ 的项，闭包避开 $B$，其闭包的补就是另一侧的开邻域，故正规。 $\square$ ^use-top-paranormal-arg-2

## 2. 几何与结构意义

局部有限性保证在每个点附近只需考虑有限多个集合。因此，对整个集合族取并与取闭包可以交换次序。

## 3. 例题

> [!example] 讲解题 · 可否再让加细后的开集有紧闭包？

**解：** 局部紧 Hausdorff 空间若再仿紧，便可把任意开覆盖加细为局部有限、闭包紧且从属原覆盖的开族：先逐点取相对紧的窗口。

## 4. 反例与边界

不含分离条件时，两点平凡拓扑紧故仿紧，却不满足 $T_1$。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^use-top-paraprod-limit|仿紧性的闭遗传与紧因子乘积 · 边界]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^use-top-parapart-arg|仿紧 Hausdorff 空间的单位分解 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-paranormal|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#39.2 基本性质|原讲义 · §39]]
