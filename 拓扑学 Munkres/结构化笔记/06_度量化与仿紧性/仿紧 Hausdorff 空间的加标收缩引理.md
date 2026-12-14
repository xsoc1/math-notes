---
title: "仿紧 Hausdorff 空间的加标收缩引理"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 41
sequence: 617
focus: "怎样把局部有限加细重新编回原覆盖的指标集？"
---

# 06.17　仿紧 Hausdorff 空间的加标收缩引理

> [!important] 引理 06.17 · 原书 §41 引理 41.6，第 200 页
> 设 $X$ 是仿紧 Hausdorff 空间，$(U_\alpha)_{\alpha\in J}$ 是加标开覆盖。存在按同一指标集编号的局部有限开覆盖 $(V_\alpha)_{\alpha\in J}$，使每个 $\overline{V_\alpha}\subseteq U_\alpha$。允许某些 $V_\alpha$ 为空。称 $(\overline{V_\alpha})$ 是原覆盖的精加细，即按原指标逐项包含。

^top-parashrink

## 1. 证明

**证明：** 由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|定理 41.1 及其闭包加细结论]]，取局部有限开覆盖加细 $(B_k)_{k\in K}$，让每个不同的非空成员只编号一次。对每个 $k$ 选定一个 $a(k)\in J$ 使 $\overline{B_k}\subseteq U_{a(k)}$。令 ^use-top-parashrink-choose

$$
V_\alpha=\bigcup_{k:\,a(k)=\alpha}B_k .
$$

空并取空集。各 $V_\alpha$ 开且覆盖 $X$。每组 $B_k$ 都是局部有限族的子族，故由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]有 $\overline{V_\alpha}=\bigcup_{a(k)=\alpha}\overline{B_k}\subseteq U_\alpha$。 ^use-top-parashrink-closure

再取任一点的开邻域 $W$，使它只遇到 $B_{k_1},\ldots,B_{k_m}$。若 $W$ 与 $V_\alpha$ 相交，则 $\alpha$ 必是 $a(k_1),\ldots,a(k_m)$ 之一。这就验证了[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族与闭包交换#^top-lf|按指标计数的局部有限性]]。$\square$ ^use-top-parashrink-indices

## 2. 几何与结构意义

把每块只交给一个原指标。若把它复制给所有能容纳它的指标，原覆盖中的重复项就可能破坏局部有限性。

## 3. 例题

> [!example] 讲解题 · 若可数多个原成员都等于同一个非空空间 $X$，收缩后能否只剩一个非空成员？

**解：** 可以。取 $V_1=X$，对所有 $n>1$ 令 $V_n=\varnothing$。每点附近只遇一个指标，且逐项闭包都在对应的原成员内。

## 4. 反例与边界

只知道各项闭包落在同一开集内，还不能断言并集的闭包也落在其中。例如 $(1/n,1)$（$n\ge2$）的各闭包均在 $(0,2)$ 内，并集的闭包却含零。这一族在零处不局部有限。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的单位分解#^use-top-parapart-shrink|仿紧 Hausdorff 空间的单位分解 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-parashrink|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity#41.6 按原指标收缩开覆盖|原讲义 · §41]]
