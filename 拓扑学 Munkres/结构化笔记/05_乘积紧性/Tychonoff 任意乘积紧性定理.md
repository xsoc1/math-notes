---
title: "Tychonoff 任意乘积紧性定理"
tags: [math/topology, munkres/structured/ch05]
note_type: 定理
chapter: 5
section: 37
sequence: 501
focus: "先把覆盖降为单坐标问题，才能独立选择逃逸点。"
---

# 05.01　Tychonoff 任意乘积紧性定理

> [!important] 定理 05.01
> 设 $\{X_\alpha\}_{\alpha \in J}$ 是一族紧空间。则积空间 $X = \prod_{\alpha \in J} X_\alpha$（赋予积拓扑）是紧的。

^top-tych

## 1. 证明

**证明：** 若积为空则已紧，否则用 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Alexander 子基定理#^top-alex|Alexander 子基定理]]，只需检验由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/任意族的积拓扑#^top-prodall|积拓扑的子基]]中的开柱集组成的覆盖。假设它没有有限子覆盖。对每个指标 $i$，取覆盖中所有形如 $\pi_i^{-1}U$ 的柱集所对应的 $U$。它们不能盖满 $X_i$，否则该因子紧，有限项即可覆盖整个积。由[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/选择公理与选择函数#^top-choice|选择公理]]同时选 $x_i$ 避开本坐标的全部这些 $U$。元组 $(x_i)_i$ 便不属于任何覆盖成员，矛盾。零因子积为单点，直接成立。 $\square$ ^use-top-tych-arg

## 2. 几何与结构意义

把开覆盖归约为由单坐标开集构成的覆盖后，就可以在各个因子中分别利用紧性。

## 3. 例题

> [!example] 讲解题 · 无限多个二进坐标上的闭条件何时有公共解？

**解：** $\{0,1\}^I$ 的每个因子有限故紧。只要任意有限批闭的坐标约束有解，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|闭集有限交判据]]就有同时满足全部约束的序列或元组。 ^use-top-tych-example

## 4. 反例与边界

换成无限箱拓扑，每个二进序列单独成开箱，所得无限离散空间不紧。

> [!info]- 在哪些地方用到 · 6
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的有限积#^use-top-finprod-limit|紧空间的有限积 · 边界]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^use-top-equiv-limit|度量空间的三种紧性 · 边界]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^use-top-comnormal-example|紧 Hausdorff 空间正规 · 算例]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性对闭子空间的遗传#^use-top-normclosed-limit|正规性对闭子空间的遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/由任意乘积紧性推出选择公理#^top-tychchoice|由任意乘积紧性推出选择公理 · 陈述]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^use-top-ascoli-arg-2|紧 Hausdorff 定义域的 Ascoli 定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/05_乘积紧性/拓扑学第5章 · 乘积紧性导读#^idx-tych|第 5 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem#37.1 陈述|原讲义 · §37]]
