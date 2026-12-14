---
title: "任意积的 Hausdorff 性"
tags: [math/topology, munkres/structured/ch02]
note_type: 定理
chapter: 2
section: 19
sequence: 249
focus: "单个区分坐标就足够。"
---

# 02.49　任意积的 Hausdorff 性

> [!important] 定理 02.49
> 各因子 Hausdorff 时，积拓扑和箱拓扑都 Hausdorff。

^top-hausall

## 1. 证明

**证明：** 两异点至少一个坐标不同，用 [[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/Hausdorff 分离公理#^top-haus|Hausdorff 性]]在该因子分离，向上取投射原像即得两个不交的开柱集，也是开箱。 $\square$ ^use-top-hausall-arg

## 2. 几何与结构意义

积空间中的两点不同，就至少有一个坐标不同。只要在这个因子中分离两个坐标值，再取投影的原像，就能分离原来的两点。

## 3. 例题

> [!example] 讲解题 · 怎样分离两个不同的实值函数？

**解：** 两实函数只要取值不同，就可在该点取两不交值域窗口来分开它们。

## 4. 反例与边界

反向须防某因子为空：若某个因子为空，乘积为空，无法从中推出其余因子的分离性。

> [!info]- 在哪些地方用到 · 5
> 本课程：[[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性对闭子空间的遗传#^use-top-normclosed-limit|正规性对闭子空间的遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧化的存在与完全正则性#^use-top-compactifiable-cube|紧化的存在与完全正则性 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的共同延拓#^use-top-boundedextend-product|有界连续实函数的共同延拓 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛拓扑下的一般 Ascoli 定理#^use-top-genascoli-hausall|紧收敛拓扑下的一般 Ascoli 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/局部紧 Hausdorff 空间的 Baire 性#^use-top-bairelc-11|局部紧 Hausdorff 空间的 Baire 性 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/拓扑学第2章 · 拓扑空间与连续函数导读#^idx-hausall|第 2 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 02 - Topological Spaces and Continuous Functions/The_Product_Topology#19.2 基本性质与分量连续性定理|原讲义 · §19]]
