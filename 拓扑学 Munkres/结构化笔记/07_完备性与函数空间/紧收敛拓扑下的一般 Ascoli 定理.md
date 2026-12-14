---
title: "紧收敛拓扑下的一般 Ascoli 定理"
tags: [math/topology, munkres/structured/ch07]
note_type: 定理
chapter: 7
section: 47
sequence: 740
focus: "哪些条件保证任意定义域上的函数族含在紧子空间中，何时能反推这些条件？"
---

# 07.40　紧收敛拓扑下的一般 Ascoli 定理

> [!important] 定理 07.40 · 原书定理 47.1，第 224–226 页
> 设 $X$ 为拓扑空间，$(Y,d)$ 为度量空间，$C(X,Y)$ 取紧收敛拓扑，$\mathcal F\subseteq C(X,Y)$。
>
> （a）若 $\mathcal F$ 等度连续，且对每个 $a\in X$，$\mathcal F_a=\{f(a):f\in\mathcal F\}$ 在 $Y$ 中有紧闭包，则 $\mathcal F$ 包含于 $C(X,Y)$ 的一个紧子空间中。
>
> （b）若 $X$ 局部紧 Hausdorff，逆命题也成立。
>
> 这里“包含于紧子空间”等价于“在 $C(X,Y)$ 中有紧闭包”。

^top-genascoli

## 1. 证明

### 1.1 把两种闭包分清

**证明：** 在全体映射 $Y^X$ 上先取点态拓扑。它是 Hausdorff 的，因为 $Y$ 是度量空间，且[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/任意积的 Hausdorff 性#^top-hausall|Hausdorff 空间的积仍为 Hausdorff 空间]]。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/一致、紧收敛和点态拓扑的比较#^top-convchain|定理 46.7]]，$C(X,Y)$ 的紧收敛拓扑包含点态拓扑，故也 Hausdorff。若 $\mathcal F\subseteq H\subseteq C(X,Y)$ 且 $H$ 紧，则 $H$ 由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/Hausdorff 空间中的紧集闭#^top-compactclosed|紧集闭]]知闭，$\mathcal F$ 的紧收敛闭包是 $H$ 的[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的闭子集紧#^top-closedcompact|闭子集，因而紧]]。反向取闭包本身即可。 ^use-top-genascoli-hausall

### 1.2 充分性：先在积空间里构造紧集

设（a）的两个条件成立，令 $K_a=\overline{\mathcal F_a}^{\,Y}$，并取 $G=\overline{\mathcal F}^{\,Y^X,\mathrm{point}}$。各 $K_a$ 紧，由[[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^top-tych|Tychonoff 定理]]知 $P=\prod_{a\in X}K_a$ 紧。由[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/任意积上的子空间相容性#^top-suball|因子子空间与积拓扑的相容性]]，这是 $Y^X$ 的紧子空间。它包含 $\mathcal F$，又在 Hausdorff 积中闭，故包含 $G$。于是 $G$ 作为 $P$ 的闭子集在点态拓扑下紧。 ^use-top-genascoli-tych

由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/等度连续族的点态闭包与紧收敛#^top-equilift|点态闭包的等度连续性与两种拓扑的一致性]]，$G$ 的所有成员都连续，而且紧收敛拓扑在 $G$ 上就是点态拓扑。因此 $G$ 是 $C(X,Y)$ 中包含 $\mathcal F$ 的紧子空间。此处仅对单个紧集取有限子覆盖，没有假设 $X$ 自身紧。 ^use-top-genascoli-equilift

### 1.3 逆向的点值条件不需要局部紧性

设 $\mathcal F\subseteq H$，其中 $H$ 在 $C(X,Y)$ 中紧。任取 $a\in X$。对每个开集 $U\subseteq Y$，取值映射 $e_a(h)=h(a)$ 有原像 $e_a^{-1}(U)=[\{a\},U]$。单点集紧，所以这个原像在紧开拓扑中开，由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/连续函数空间的紧开拓扑等于紧收敛拓扑#^top-coequal|定理 46.8]]在紧收敛拓扑中也开。故 $H_a=e_a(H)$ 是[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/紧空间的连续像#^top-compactimage|紧空间的连续像]]，在度量空间 $Y$ 中紧且闭。$\overline{\mathcal F_a}$ 是它的闭子集，因而紧。这个论证对任意 $X$ 成立。 ^use-top-genascoli-coequal

### 1.4 逆向的等度连续性：限制到紧邻域

现在设 $X$ 局部紧 Hausdorff。固定 $a\in X$，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/局部紧空间与紧邻域#^top-loccomp|局部紧性]]取紧邻域 $A$。限制映射 $r:C(X,Y)\to C(A,Y)$，$r(h)=h|_A$，在两端的紧收敛拓扑下连续。事实上，若 $K\subseteq A$ 紧，则 $K$ 在 $X$ 中也紧，且 $r$ 把 $h$ 的基本邻域 $B_K(h,\varepsilon)$ 送进 $B_K(h|_A,\varepsilon)$。 ^use-top-genascoli-loccomp

于是 $r(H)$ 紧。$A$ 紧，故其上的紧收敛拓扑就是一致拓扑。由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧度量空间的完备性与全有界性判据#^top-totcompact|定理 45.1]]，$r(H)$ 在一致度量下全有界；由[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/一致全有界的连续函数族等度连续#^top-netequi|引理 45.2]]，它在 $a$ 处等度连续。给定误差，设在 $A$ 中得到的共同邻域为 $A\cap V$，$V$ 在 $X$ 中开且含 $a$。则 $V\cap\operatorname{Int}_X A$ 是 $X$ 中满足同一估计的开邻域，适用于整个 $H$，从而适用于 $\mathcal F$。 $\square$ ^use-top-genascoli-totcompact

## 2. 几何与结构意义

充分性从各点值闭包出发，借助积紧性得到点态紧性，再用等度连续性改为逐紧集控制。反向证明只有最后一步需要紧邻域；按原书局部紧的定义，这一步本身也无需使用 $X$ 的 Hausdorff 性。

## 3. 例题与解答

> [!example] 讲解题（自拟） · 固定维欧氏空间上一族胎紧概率测度的特征函数，在什么拓扑下有紧闭包？

**解：** 把特征函数视为 $\mathbb R^k\to\mathbb C$ 的连续映射。由[[高等概率论/结构化笔记/02_下册_高等概率论/17 特征函数/胎紧性与特征函数等度连续#^tight-cf|胎紧性与特征函数等度连续定理]]，它们在全空间一致等度连续。又因 $|\int e^{i\langle t,x\rangle}\,d\mu(x)|\le1$，各点值闭包都在闭单位圆盘中，由[[拓扑学 Munkres/结构化笔记/03_连通性与紧致性/欧氏空间的 Heine–Borel 定理#^top-hb|二维 Heine–Borel 定理]]紧。故在 $C(\mathbb R^k,\mathbb C)$ 的紧收敛拓扑下有紧闭包。 ^use-top-genascoli-tight-cf

## 4. 反例与边界

逆向不能任取定义域。例如在[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧生成空间#^use-top-kgen-cofinite|通常开集可再删去可数集的实轴]]上，紧集都有限。取 $h_n(t)=\max\{0,1-|nt-2|\}$。它们连续，逐点趋零，因而在每个紧集上一致趋零。$\{0,h_1,h_2,\ldots\}$ 紧，因为任何覆盖中含零函数的开集已覆盖尾部。但零点的每个邻域都包含一个删去了至多可数点的通常开区间，即包含某个 $(-r,r)\setminus D$，$D$ 至多可数。取 $n$ 充分大使 $(3/(2n),5/(2n))\subseteq(0,r)$，该区间去掉 $D$ 仍有点，在这些点上 $h_n>1/2$，而 $h_n(0)=0$。故此紧族在零点不等度连续。 ^use-top-genascoli-refinedline

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/紧 Hausdorff 定义域的 Ascoli 定理#^use-top-ascoli-genascoli|紧 Hausdorff 定义域的 Ascoli 定理 · 说明]]

---

[[拓扑学 Munkres/结构化笔记/07_完备性与函数空间/拓扑学第7章 · 完备性与函数空间导读#^idx-genascoli|第 7 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 07 - Complete Metric Spaces and Function Spaces/Ascolis_Theorem#47.1 等度连续性与一般 Ascoli 定理|原讲义 · §47]]
