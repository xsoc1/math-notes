---
title: "仿紧 Hausdorff 空间正规"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 41
sequence: 611
focus: "局部有限性让逐项闭包控制对整个并仍有效。"
---

# 06.11　仿紧 Hausdorff 空间正规

> [!important] 定理 06.11
> 仿紧 Hausdorff 空间正规（原书 §41 定理 41.1）。此外，每个开覆盖都有局部有限的开覆盖加细，使每个新成员的闭包也落在相应的原成员中。

^top-paranormal

## 1. 证明

### 1.1 点与闭集分离

**证明：** 先固定 $x\notin F$，$F$ 闭。由 Hausdorff 性给每个 $y\in F$ 选与 $x$ 的某开邻域不交的开邻域 $U_y$，于是 $x\notin\overline{U_y}$。添 $X\setminus F$ 后由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧性]]取仍覆盖全空间的局部有限开加细。令 $V$ 为加细中与 $F$ 相交的成员之并。每个这样的成员只能落在某个 $U_y$ 中，故其闭包避开 $x$。由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]知 $x\notin\overline V$，于是 $X\setminus\overline V$ 与 $V$ 分离 $x$ 和 $F$，故空间正则。 ^use-top-paranormal-arg

### 1.2 闭包加细与闭集分离

给开覆盖，按[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正则空间与点的邻域缩小#^top-regular|正则性]]逐点取闭包落在某成员中的开邻域，再用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧空间#^top-para|仿紧性]]取局部有限的开覆盖加细。每个新成员的闭包都包含于相应开邻域的闭包，故仍落在原覆盖的某成员中。将此用于 $X\setminus A,X\setminus B$，其中 $A,B$ 不交闭。与 $A$ 相交的项的闭包只能落在 $X\setminus B$ 中，由局部有限性，这些项的并的闭包也避开 $B$。取此并及其闭包的补，就得到 $A,B$ 的不交开邻域，故空间正规。 $\square$ ^use-top-paranormal-arg-2

## 2. 几何与结构意义

局部有限性保证在每个点附近只需考虑有限多个集合。因此，对整个集合族取并与取闭包可以交换次序。

## 3. 例题

> [!example] 讲解题 · 可否再让加细后的开集有紧闭包？

**解：** 局部紧 Hausdorff 空间若再仿紧，便可把任意开覆盖加细为局部有限、闭包紧且从属原覆盖的开族：先把原覆盖成员与各点的相对紧开邻域取交，再作上述闭包受控的加细。所得各闭包都是紧集的闭子集。

## 4. 反例与边界

不含分离条件时，两点平凡拓扑紧故仿紧，却不满足 $T_1$。

> [!info] 在哪些地方用到 · 4
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧性的闭遗传与紧因子乘积#^use-top-paraprod-limit|仿紧性的闭遗传与紧因子乘积 · 边界]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^use-top-parapart-arg|仿紧 Hausdorff 空间的单位分解 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的加标收缩引理#^use-top-parashrink-choose|仿紧 Hausdorff 空间的加标收缩引理 · 证明]] · [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Smirnov 局部度量化定理#^use-top-smirnov-base|Smirnov 局部度量化定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-paranormal|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Paracompactness#41.2 正规性与闭遗传|原讲义 · §41]]
