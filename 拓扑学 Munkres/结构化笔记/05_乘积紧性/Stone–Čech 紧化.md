---
title: "Stone–Čech 紧化"
tags: [math/topology, munkres/structured/ch05]
note_type: 定义
chapter: 5
section: 38
sequence: 513
focus: "哪些有界连续函数需要在新增点上保留连续值？"
---

# 05.13　Stone–Čech 紧化

> [!note] 定义 05.13 · 原书 §38，第 186 页
> 对完全正则空间 $X$，称满足下述条件的紧化为它的 **Stone–Čech 紧化**，记作 $\beta X$：每个连续有界实函数 $f:X\to\mathbb R$ 都有连续延拓 $\widetilde f:\beta X\to\mathbb R$。

^top-stonecech

## 1. 判定与推导

由%%依据%%[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的共同延拓#^top-boundedextend|定理 38.2]]可取这样的紧化，由%%依据%%[[拓扑学 Munkres/结构化笔记/05_乘积紧性/有界连续实函数的延拓性质确定紧化#^top-compactunique|定理 38.5]]知它在逐点固定 $X$ 的同胚意义下唯一。由%%依据%%[[拓扑学 Munkres/结构化笔记/05_乘积紧性/紧 Hausdorff 值映射的延拓#^top-compacttarget|定理 38.4]]，它还允许所有到紧 Hausdorff 空间的连续映射唯一延拓。反之，每个有界连续实函数都可视为取值于某个紧区间，故后一性质也足以刻画 $\beta X$。 ^use-top-stonecech-character

对非空 $X$，限制映射 $R:C(\beta X,\mathbb R)\to C_b(X)$ 是线性等距双射。紧性使限制有界；满射性来自定义，单射性来自%%依据%%[[拓扑学 Munkres/结构化笔记/05_乘积紧性/稠密子空间上连续延拓的唯一性#^top-denseext|稠密集上的唯一性]]。若 $M=\sup_{x\in X}|F(x)|$，闭集 $\{|F|\le M\}$ 含 $X$，故等于 $\beta X$，从而 $\|F\|_\infty=\|RF\|_\infty$。由%%依据%%[[高等概率论/结构化笔记/01_上册_测度论基础/02 点集拓扑学初步/有界连续函数空间的完备性#^cb|有界连续函数空间的完备性]]，这两个空间在一致范数下都是 Banach 空间。 ^use-top-stonecech-norm

## 2. 几何与结构意义

在单点紧化中，所有离开紧集的方向都要共享一个极限。在 $\beta X$ 中，若某个有界连续函数能辨别两个方向，它们就不可能汇入同一个新点。

## 3. 例题

> [!example] 讲解题 · 在 $X=(0,1)$ 上，函数 $f(x)=x$ 的延拓能否在 $\beta X$ 上取到 $0$ 和 $1$？

**解：** 能。延拓的像紧，故在实轴上闭，包含 $(0,1)$ 也就包含 $[0,1]$。由稠密性，像又包含在 $[0,1]$ 中。因此至少有两个不同的新增点分别映到两个端点。

## 4. 反例与边界

给 $(0,1)$ 添两个端点仍不够：$\sin(1/x)$ 在零点没有极限。若 $X$ 本身紧 Hausdorff，则任一紧化中 $X$ 已闭且稠密，故 $\beta X=X$。

---

[[拓扑学 Munkres/结构化笔记/05_乘积紧性/拓扑学第5章 · 乘积紧性导读#^idx-stonecech|第 5 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Stone_Cech_Compactification#38.5 唯一性与 Stone–Čech 紧化|原讲义 · §38]]
