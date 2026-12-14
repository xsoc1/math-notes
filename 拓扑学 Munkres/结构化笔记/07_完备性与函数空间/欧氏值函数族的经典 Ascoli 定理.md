---
title: "欧氏值函数族的经典 Ascoli 定理"
tags: [math/topology, munkres/structured/ch07]
note_type: 定理
chapter: 7
section: 45
sequence: 718
focus: "如何不用乘积紧性定理，直接证明欧氏值函数族有紧闭包？"
---

# 07.18　欧氏值函数族的经典 Ascoli 定理

> [!important] 定理 07.18 · 原书定理 45.4，第 215–216 页
> 设 $X$ 是紧空间，$\mathbb R^k$ 取欧氏度量或平方度量 $d$。在 $C(X,\mathbb R^k)$ 的一致拓扑下，$\mathcal F$ 的闭包紧，当且仅当 $\mathcal F$ 关于 $d$ 等度连续且点态有界。

^top-classic

## 1. 证明

### 1.1 由紧闭包得到两个必要条件

**证明：** 设 $X$ 与 $\mathcal F$ 都非空，否则结论直接成立。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/有界函数空间的上确界度量#^top-supmetric|上确界度量与一致度量的关系]]，在这里可用未截断的 $\rho$ 讨论闭包 $G=\overline{\mathcal F}$。若 $G$ 紧，则由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧度量空间的完备性与全有界性判据#^top-totcompact|定理 45.1]]，它在两种度量下都全有界，由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/一致全有界的连续函数族等度连续#^top-netequi|引理 45.2]]等度连续。它在 $\rho$ 下全有界，因而有界。对每个 $a$，有 $d(g(a),h(a))\le\rho(g,h)$，故 $G$ 点态有界。两条件都传给 $\mathcal F$。 ^use-top-classic-supmetric

### 1.2 把两个条件传到闭包

反过来，设 $\mathcal F$ 满足这两个条件。给定 $a$ 和 $\varepsilon>0$，取适用于整个 $\mathcal F$ 的误差为 $\varepsilon/3$ 的开邻域 $U\ni a$。任取 $g\in G$，由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/闭包的邻域判据#^top-hit|闭包的邻域判据]]选 $f\in\mathcal F$ 使 $\rho(g,f)<\varepsilon/3$。对 $x\in U$ 有 $d(g(x),g(a))\le2\rho(g,f)+d(f(x),f(a))<\varepsilon$，故 $G$ 等度连续。再在每个 $a$ 取 $\|f(a)\|\le M_a$ 对所有 $f\in\mathcal F$ 成立，这里范数对应于 $d$。对每个 $g$ 用 $\rho(g,f)<1$ 的函数逼近就得 $\|g(a)\|\le M_a+1$。 ^use-top-classic-hit

### 1.3 找出共同的紧值域

由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/函数族的点态有界性#^top-pointbound|点态有界性的有限覆盖论证]]，可用精度为 $1$ 的共同邻域有限覆盖 $X$。若中心为 $a_1,\ldots,a_r$，则每个 $g\in G$ 都把 $X$ 映入以原点为心、半径 $2+\max_i M_{a_i}$ 的闭球 $Y$。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^top-hb|Heine–Borel 定理]]，$Y$ 紧。此处用到值域是有限维欧氏空间。 ^use-top-classic-pointbound

### 1.4 分别验证全有界性和完备性

把 $G$ 看成 $C(X,Y)$ 的子集，距离没有改变。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧空间之间等度连续族的有限网#^top-equinet|引理 45.3]]，$G$ 在 $\rho$ 下全有界。另一方面，$\mathbb R^k$ 由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏空间的两种完备度量#^top-eucomplete|定理 43.2]]完备，所以 $C(X,\mathbb R^k)$ 在 $\rho$ 下完备。$G$ 是它的非空闭子集，由[[泛函分析/结构化笔记/01_度量空间及其完备化/闭子空间的完备性#^fa-01-07|闭子空间完备性]]知 $G$ 完备。再用定理 45.1 即得 $G$ 紧。 $\square$ ^use-top-classic-equinet

## 2. 几何与结构意义

全有界性负责产生基本子列，完备性保证极限仍是连续函数，闭性把极限留在 $G$。定义域只用到开覆盖的紧性。

## 3. 例题与解答

> [!example] 讲解题（自拟） · $[0,1]$ 上满足 $|f(0)|\le2$ 且 Lipschitz 常数不超过 $3$ 的实函数族有紧闭包吗？

**解：** 有。$|f(t)|\le2+3t$ 给出点值界，而 $|f(t)-f(s)|\le3|t-s|$ 给出与函数无关的邻域。

## 4. 反例与边界

把值域换成无限离散度量空间（异点距离为一），在单点定义域上取全部函数。全族等度连续且点态有界，却两两相距一，闭包不紧。失去的是闭有界球必紧这一步。

> [!info] 在哪些地方用到 · 2
> 本课程：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/欧氏值紧函数族的闭有界与等度连续判据#^use-top-classiccompact-compactclosed|欧氏值紧函数族的闭有界与等度连续判据 · 证明]] · [[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/区间上的 Arzelà–Ascoli 子列判据#^use-top-arzela-arg|区间上的 Arzelà–Ascoli 子列判据 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#^idx-classic|第 7 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Compactness_in_Metric_Spaces#45.3 经典 Ascoli 定理|原讲义 · §45]]
