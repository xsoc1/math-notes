---
title: "Tychonoff 任意乘积紧性定理"
tags: [math/topology, munkres/structured/ch05]
note_type: 定理
chapter: 5
section: 37
sequence: 504
focus: "先把覆盖降为单坐标问题，才能独立选择逃逸点。"
---

# 05.04　Tychonoff 任意乘积紧性定理

> [!important] 定理 05.04 · 原书 §37 定理 37.3，第 181 页
> 设 $\{X_\alpha\}_{\alpha \in J}$ 是一族紧空间。则积空间 $X = \prod_{\alpha \in J} X_\alpha$（赋予积拓扑）是紧的。

^top-tych

## 1. 证明

### 1.1 按原书用极大有限交性质族

**证明：** 空积是单点，有空因子时积为空，这两种情形都紧。以下设指标集和各因子均非空。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|紧性的闭集判据]]，只需给积空间 $X$ 中有有限交性质的任一闭集族 $\mathcal A$ 找一个公共点。将 $\mathcal A$ 在所有子集族中作[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有限交性质族的极大扩充#^top-fipmax|极大扩充]]，得 $\mathcal D$。扩充后的成员不要求闭。 ^use-top-tych-max

对每个 $\alpha$，闭集族 $(\overline{\pi_\alpha(D)})_{D\in\mathcal D}$ 有有限交性质，因为有限多个 $D$ 的公共点投射后仍在相应的每个像中。各因子紧，故由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|有限交判据]]这些闭集在 $X_\alpha$ 中有公共点。用[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/选择公理与选择函数#^top-choice|选择公理]]同时选出这样的 $x_\alpha$，令 $x=(x_\alpha)_\alpha$。 ^use-top-tych-project

含 $x$ 的开柱 $\pi_\alpha^{-1}(U)$ 与每个 $D$ 相交：$U$ 是 $x_\alpha$ 的邻域，故遇到 $\pi_\alpha(D)$。由[[拓扑学 Munkres/结构化笔记/05_乘积紧性/极大有限交性质族的相交判据#^top-fiptest|极大族的相交判据及有限交封闭性]]，开柱及其有限交都属于 $\mathcal D$。这些有限交是[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/有限坐标柱集基#^top-cylinder|积拓扑的基邻域]]，各与每个 $A\in\mathcal A$ 相交，故 $x\in\overline A=A$。$\square$ ^use-top-tych-meet

### 1.2 由子基覆盖再证

**证明：** 若无因子，则积为单点。若积为空则已紧，否则用 [[拓扑学 Munkres/结构化笔记/05_乘积紧性/Alexander 子基定理#^top-alex|Alexander 子基定理]]，只需检验由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/任意族的积拓扑#^top-prodall|积拓扑的子基]]中的开柱集组成的覆盖。假设它没有有限子覆盖。对每个指标 $i$，取覆盖中所有形如 $\pi_i^{-1}U$ 的柱集所对应的 $U$。它们不能盖满 $X_i$，否则该因子紧，有限项即可覆盖整个积。由[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/选择公理与选择函数#^top-choice|选择公理]]同时选 $x_i$ 避开本坐标的全部这些 $U$。元组 $(x_i)_i$ 便不属于任何覆盖成员，矛盾。 $\square$ ^use-top-tych-arg

## 2. 几何与结构意义

把开覆盖归约为由单坐标开集构成的覆盖后，就可以在各个因子中分别利用紧性。

## 3. 例题

> [!example] 讲解题 · 无限多个二进坐标上的闭条件何时有公共解？

**解：** $\{0,1\}^I$ 的每个因子有限故紧。只要任意有限批闭的坐标约束有解，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|闭集有限交判据]]就有同时满足全部约束的序列或元组。 ^use-top-tych-example

## 4. 反例与边界

换成无限箱拓扑，每个二进序列单独成开箱，所得无限离散空间不紧。

> [!info]- 在哪些地方用到 · 10
> 本课程：[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的有限积#^use-top-finprod-limit|紧空间的有限积 · 边界]] · [[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/度量空间的三种紧性#^use-top-equiv-limit|度量空间的三种紧性 · 边界]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/紧 Hausdorff 空间正规#^use-top-comnormal-example|紧 Hausdorff 空间正规 · 算例]] · [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/正规性对闭子空间的遗传#^use-top-normclosed-limit|正规性对闭子空间的遗传 · 边界]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/由任意乘积紧性推出选择公理#^use-top-tychchoice-converse|由任意乘积紧性推出选择公理 · 推导]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^use-top-ascoli-arg-2|紧 Hausdorff 定义域的 Ascoli 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧化的存在与完全正则性#^use-top-compactifiable-cube|紧化的存在与完全正则性 · 证明]] · [[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的共同延拓#^use-top-boundedextend-product|有界连续实函数的共同延拓 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧收敛拓扑下的一般 Ascoli 定理#^use-top-genascoli-tych|紧收敛拓扑下的一般 Ascoli 定理 · 证明]] · [[拓扑学 Munkres/结构化笔记/08_纲与覆盖维数/局部紧 Hausdorff 空间的 Baire 性#^use-top-bairelc-11|局部紧 Hausdorff 空间的 Baire 性 · 算例]]

---

[[拓扑学 Munkres/结构化笔记/05_乘积紧性/拓扑学第5章 · 乘积紧性导读#^idx-tych|第 5 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem#37.1 陈述|原讲义 · §37]]
