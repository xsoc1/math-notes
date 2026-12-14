---
title: "Baire 性对开子空间的遗传"
tags: [math/topology, munkres/structured/ch08]
note_type: 定理
chapter: 8
section: 48
sequence: 808
focus: "相对闭集的环境闭包为何不会凭空多出内点？"
---

# 08.08　Baire 性对开子空间的遗传

> [!important] 引理 08.08 · §48 引理 48.4 · 第 229 页
> 若 $X$ 是 Baire 空间，$V$ 是 $X$ 的开子空间，则 $V$ 也是 Baire 空间。

^top-baireopen

## 1. 证明

**证明：** 设 $F_n$ 在 $V$ 中闭且内部为空，令 $K_n=\overline{F_n}^{\,X}$。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/相对闭包公式#^top-subcl|相对闭包公式]]，$V\cap K_n=F_n$。若有非空开集 $O\subseteq K_n$，则由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/闭包的邻域判据#^top-hit|闭包的邻域判据]]，$O$ 遇到 $F_n$。因此 $O\cap V$ 是包含在 $F_n$ 中的非空相对开集，矛盾。 ^use-top-baireopen-6

故各 $K_n$ 在 $X$ 中闭且内部为空。由[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/Baire 空间的闭集条件#^top-baireclosed|闭集条件]]，$\bigcup_n K_n$ 在 $X$ 中内部为空。$V$ 在 $X$ 中开，因而[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/开子空间传递相对开性#^top-openher|相对开集在母空间中仍开]]；若 $\bigcup_n F_n$ 含有非空相对开集，就与上句矛盾。$\square$ ^use-top-baireopen-7

## 2. 几何与结构意义

前一步不要求子空间开，最后一步必须能把子空间里的非空开集交给母空间的 Baire 条件。

## 3. 例题

> [!example] 讲解题 · 穿孔平面在通常距离下不完备，仍有 Baire 性吗？

**解：** 有。欧氏平面完备，由[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/完备度量空间的 Baire 纲定理#^top-bairecomplete|完备度量空间的 Baire 纲定理]]是 Baire 空间。穿孔平面是它的开子空间。 ^use-top-baireopen-12

## 4. 反例与边界

一般子空间不行：$\mathbb Q$ 在实轴中稠密，却在自身中可用可数个无内点闭单点覆盖。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/连续映射列逐点极限的稠密连续点#^use-top-bairepoint-10|连续映射列逐点极限的稠密连续点 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/拓扑学第8章 · 纲与覆盖维数导读#^idx-baireopen|第 8 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 08 - Baire Spaces and Dimension Theory/Baire_Spaces#48.3 应用|讲义 · §48]]
