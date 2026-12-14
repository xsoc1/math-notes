---
title: "§27 实直线的紧子集"
date: 2026-07-08
tags:
  - topology/munkres/chapter3
  - topology/compactness
  - topology/real-line
aliases:
  - "Compact Subspaces of the Real Line"
  - "27_Compact_Subspaces_of_R"
---

# §27 Compact Subspaces of the Real Line

[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/拓扑学第3章 · 连通性与紧致性导读#§27　实轴与紧性|分篇查阅 · §27 实轴与紧性]]

> [!abstract] 核心问题
> $\mathbb{R}^n$ 中子集紧的充要条件是什么？经典分析定理（极值定理、一致连续性）如何从紧致性导出？

## 27.1 Heine-Borel 定理

> [!note] 定理 27.1（全序集中的闭区间）
> 若全序集 $L$ 中每个非空有上界的集合都有上确界，则在序拓扑下，每个闭区间 $[a,b]$ 都紧。

**证明：** 给定开覆盖，称 $x$ 可达，若 $[a,x]$ 能被有限项覆盖。$a$ 可达，记可达点集的上确界为 $c$。先证 $c$ 可达。若 $c>a$，取含 $c$ 的成员，它包含某段 $(d,c]$，其中 $a\le d<c$。有可达点 $z>d$，因为 $d$ 不是上界。$[a,z]$ 的有限覆盖补上这一项就盖住 $[a,c]$。若 $c=a$，已知它可达。

若 $c<b$，分两种情形。若 $c$ 有直接后继 $y$，只需另取一项盖住 $y$，因为 $[c,y]$ 只有两点。否则含 $c$ 的开集包住某个 $[c,t)$，其中 $c<t\le b$，且有 $c<y<t$。两种情形都得到可达点 $y>c$，矛盾。故 $c=b$。这也解释了[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/有上确界性质的全序集中的闭区间紧性#^top-ordcompact|定理 27.1]]为什么不需要 §24 的序稠密性。 $\square$ ^use-lecture-27-order

> [!note] 推论 27.2
> 通常实轴上每个闭有界区间都紧。

**证明：** 实轴满足上确界性质，通常拓扑就是序拓扑。直接用实数邻域的证明见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/实数闭区间的紧性#^top-segment|实数闭区间的紧性]]。 $\square$ ^use-lecture-27-real

例如在自然数后加一末元，得到的整个闭区间仍紧，却能把最小元单独分离出去。

> [!note] **定理 27.3（Heine-Borel 定理）** ^thm-27-3
> $\mathbb{R}^n$ 的子集 $A$ 是紧的 $\iff$ $A$ 是有界闭集。

**证明**：
- ($\Rightarrow$)：$\mathbb{R}^n$ 是 Hausdorff 空间，紧子集是闭集（定理 26.3）。若 $A$ 无界，$\{B(0, n)\}_{n \in \mathbb{N}}$ 给出无有限子覆盖的开覆盖。
- ($\Leftarrow$)：$A$ 有界意味着 $A \subseteq [-M, M]^n$。由推论 27.2，$[-M, M]$ 紧，其有限积 $[-M, M]^n$ 紧（定理 26.7）。$A$ 作为紧空间的闭子集，紧（定理 26.2）。$\square$

## 27.2 极值定理

> [!note] **定理 27.4（极值定理 / Extreme Value Theorem）** ^thm-27-4
> 设 $X$ 非空紧，$Y$ 为带序拓扑的全序集。若 $f:X\to Y$ 连续，则 $f$ 取得最大值和最小值。

**证明：** $K=f(X)$ 非空且紧。若无最大元，则 $(-\infty,y)$（$y\in K$）覆盖 $K$，任何有限子覆盖都会漏掉所选右端点中最大的一点，矛盾。用反向射线证最小值。取 $Y=\mathbb R$ 得[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧集上连续实函数取得极值#^top-extreme|实函数的极值定理]]。 $\square$ ^use-lecture-27-extreme

## 27.3 一致连续性

给定开覆盖，希望找到一个尺度，使彼此足够接近的点能放在同一个成员内。若 $U$ 不是全空间，$x$ 到补集的距离 $d(x,X\setminus U)$ 正好测量以 $x$ 为心能在 $U$ 内放多大的开球。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/点到非空集合的距离#^top-distset|点到集合的距离]]，这个量随 $x$ 连续变化。 ^use-lecture-27-distance

> [!note] 引理 27.5（Lebesgue 数引理）
> 非空紧度量空间的每个开覆盖都有 $\delta>0$，使每个直径小于 $\delta$ 的子集都落在某个覆盖成员内。

**证明：** 若有成员是全空间，任取 $\delta>0$ 即可。否则取有限子覆盖 $U_1,\ldots,U_n$。上述 $n$ 个距离的平均值处处为正，由极值定理有正的最小值 $\delta$。固定小集合中的一点 $x$，至少一个距离不小于平均值，故整个集合都在相应的 $U_i$ 中。空集包含在任一成员中。另见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/开覆盖的 Lebesgue 数引理#^top-lebesgue|开球证法与列紧版本]]。 $\square$ ^use-lecture-27-lebesgue

> [!note] **定义 27.1（一致连续 / Uniformly Continuous）**
> 设 $(X, d_X), (Y, d_Y)$ 是度量空间。$f: X \to Y$ 称为 **一致连续的**，若 $\forall \varepsilon > 0, \exists \delta > 0$ 使得 $d_X(x, y) < \delta \implies d_Y(f(x), f(y)) < \varepsilon$。

>[!important] 一致连续 vs 连续：一致连续中 $\delta$ 只依赖于 $\varepsilon$，不依赖于 $x$。

> [!note] **定理 27.6（紧集上连续 $\implies$ 一致连续）**
> 设 $f: X \to Y$ 是度量空间之间的连续映射，$X$ 紧。则 $f$ 一致连续。

**证明**：空空间直接成立。以下设 $X$ 非空，给定 $\varepsilon > 0$。对每个 $x \in X$，由 $f$ 连续，存在 $\delta_x > 0$ 使得 $f(B(x, \delta_x)) \subseteq B(f(x), \varepsilon/2)$。$\{B(x, \delta_x/2)\}_{x \in X}$ 是 $X$ 的开覆盖。由紧性，有有限子覆盖 $B(x_1, \delta_1/2), \ldots, B(x_n, \delta_n/2)$（$\delta_i = \delta_{x_i}$）。取 $\delta = \min_i \delta_i/2$。

若 $d(x, y) < \delta$，取 $x_i$ 使 $x \in B(x_i, \delta_i/2)$。则
$$d(y, x_i) \leqslant d(y, x) + d(x, x_i) < \delta + \delta_i/2 \leqslant \delta_i$$
故 $x, y \in B(x_i, \delta_i)$，从而 $d(f(x), f(x_i)) < \varepsilon/2$ 且 $d(f(y), f(x_i)) < \varepsilon/2$，得 $d(f(x), f(y)) < \varepsilon$。$\square$

### 27.3.1 无孤立点与不可数性

若单点 $\{x\}$ 在 $X$ 中开，称 $x$ 为[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/孤立点与子空间中的孤立性#^top-isolated|孤立点]]。回到一般紧空间，不借助距离也可以逐次避开给定的点。 ^use-lecture-27-point

> [!note] 定理 27.7 与推论 27.8
> 非空紧 Hausdorff 空间若无孤立点，必不可数。特别地，实轴的每个非退化闭区间都不可数。

**证明：** 给定序列 $(x_n)$，从 $V_0=X$ 开始。在非空开集 $V_{n-1}$ 中取异于 $x_n$ 的点，将两点用不交开邻域分开。前一点的邻域与 $V_{n-1}$ 交成 $V_n$，故 $\overline V_n$ 避开 $x_n$。由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧性与闭集有限交性质#^top-fip|定理 26.9]]，递减的非空闭集 $\overline V_n$ 有公共点，它不在序列中。$a<b$ 时 $[a,b]$ 满足全部条件；$a=b$ 时唯一一点孤立。见[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/无孤立点的非空紧 Hausdorff 空间不可数#^top-uncsegment|不可数性的完整论证]]。 $\square$ ^use-lecture-27-cardinality

## 27.4 习题解析

> [!question] **习题 27.1**
> 直接用定义证明 $[0,1]$ 不是 $\mathbb{R}_\ell$（下限拓扑）中的紧子集。

**证明**：考虑开覆盖 $\{[0, 1-\frac{1}{n}) \mid n \in \mathbb{N}^+\} \cup \{[1, 2)\}$。其中每个成员是 $\mathbb{R}_\ell$ 中开集（基成员）。任何有限子族覆盖的最大上限为 $1-\frac{1}{N}$（对某个 $N$），$1$ 未被覆盖。故 $[0,1]$ 在 $\mathbb{R}_\ell$ 中不紧。$\square$

> [!question] **习题 27.2**
> 设 $(X, d)$ 是紧度量空间。证明 $X$ 有界且 $\operatorname{diam}(X) = \sup_{x,y \in X} d(x,y)$ 在 $X$ 上达到。

**证明**：函数 $g: X \times X \to \mathbb{R}$，$g(x,y) = d(x,y)$ 连续。$X \times X$ 紧（定理 26.6），由极值定理 $g$ 达到最大值，故直径达到。$\square$

> [!question] **习题 27.3**
> 证明紧度量空间是完全有界的（totally bounded）：对任意 $\varepsilon > 0$，$X$ 可被有限个 $\varepsilon$-球覆盖。

**证明**：$\{B(x, \varepsilon)\}_{x \in X}$ 是 $X$ 的开覆盖。由紧性得有限子覆盖。$\square$

> [!question] **习题 27.4**
> 证明 $\mathbb{R}^n$ 中集合 $A$ 紧 $\iff$ $A$ 的每个无限子集在 $A$ 中有极限点（Bolzano-Weierstrass 性质）。

**证明**：
- ($\Rightarrow$)：习题 26.3 已证。
- ($\Leftarrow$)：若 $A$ 不是有界闭的，则或 $A$ 无界（可取无收敛子列的无界序列）或 $A$ 不闭（存在极限点不在 $A$ 中的收敛序列，产生 $A$ 中无极限点的无限子集）。$\square$

> [!question] **习题 27.5（广义 Heine-Borel）**
> 度量空间 $X$ 紧 $\iff$ $X$ 完备且完全有界。

**证明**：
- ($\Rightarrow$)：完备性：习题 26.7。完全有界性：习题 27.3。
- ($\Leftarrow$)：设 $X$ 完备且完全有界。取序列 $(x_n)$。由完全有界性，可用对角线法取出 Cauchy 子列。由完备性，该子列收敛。故 $X$ 列紧（见 §28），在度量空间中等价于紧。$\square$

> [!question] **习题 27.6**
> 设 $X$ 紧，$f: X \to \mathbb{R}$ 连续。证明存在非空闭集 $A \subseteq X$ 使得 $f(A)$ 是单点集，且 $A$ 关于此性质极小。

**证明**：由紧空间的嵌套闭集性质（习题 26.1）。构造 $X_n = f^{-1}([m_n, M_n])$，其中 $m_n \to M$ 等。利用极值定理逐次缩小范围。$\square$

## 相关链接

- 上一节：[[Compact_Spaces|§26 Compact Spaces]]
- 下一节：[[Limit_Point_Compactness|§28 Limit Point Compactness]]
- 返回总览：[[Chapter_03_Overview|Chapter 3 Overview]]
