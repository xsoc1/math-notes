---
title: "仿紧 Hausdorff 空间的单位分解"
tags: [math/topology, munkres/structured/ch06]
note_type: 定理
chapter: 6
section: 41
sequence: 618
focus: "两次收缩分别保证支集从属和分母处处为正。"
---

# 06.18　仿紧 Hausdorff 空间的单位分解

> [!important] 定理 06.18
> 仿紧 Hausdorff 空间的每个开覆盖都有从属于它的单位分解（原书 §41 定理 41.7）。

^top-parapart

## 1. 证明

### 1.1 两次收缩为支集留出余地

**证明：** 对给定加标开覆盖 $(U_\alpha)$ 用[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间的加标收缩引理#^top-parashrink|引理 41.6]]得到局部有限开覆盖 $(V_\alpha)$，再对 $(V_\alpha)$ 用同一引理得到 $(W_\alpha)$。于是 $\overline{W_\alpha}\subseteq V_\alpha\subseteq\overline{V_\alpha}\subseteq U_\alpha$，三族使用同一指标集。 ^use-top-parapart-shrink

由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/仿紧 Hausdorff 空间正规#^top-paranormal|仿紧 Hausdorff 空间正规]]，对不交闭集 $X\setminus V_\alpha$ 和 $\overline{W_\alpha}$ 用 [[拓扑学 Munkres/结构化笔记/04_可数性与分离公理/Urysohn 引理与连续分离#^top-ury|Urysohn 引理]]，取连续 $\psi_\alpha:X\to[0,1]$ 在前者为零，在后者为一。于是 $\operatorname{supp}\psi_\alpha\subseteq\overline{V_\alpha}\subseteq U_\alpha$，支集族由[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族的闭包引理#^top-lfclosure|引理 39.1]]按指标局部有限。 ^use-top-parapart-arg

### 1.2 归一化

令 $\Psi(x)=\sum_\alpha\psi_\alpha(x)$。每点附近只有有限项不恒为零，故 $\Psi$ 连续。又 $(W_\alpha)$ 覆盖全空间，所以每点处至少一项等于一，即 $\Psi\ge1$。于是 $\phi_\alpha=\psi_\alpha/\Psi$ 连续，取值于 $[0,1]$，总和为一，且非零集和支集均与对应的 $\psi_\alpha$ 相同。这就满足[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/从属于开覆盖的单位分解#^top-partition|单位分解的全部条件]]。$\square$ ^use-top-parapart-normalize

## 2. 几何与结构意义

第一层开集的闭包为支集划定边界。第二层开集仍覆盖全空间，因此每点至少有一个未归一化的权函数取值为一。

## 3. 例题

> [!example] 讲解题 · 哪些度量空间的覆盖可以分配连续权重？

**解：** 度量空间由 [[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/Stone 仿紧性定理#^top-stone|Stone 仿紧性定理]]满足条件，故任意开覆盖都能这样分配权重。 ^use-top-parapart-example

## 4. 反例与边界

开集上的正函数在边界处补零可能产生跳跃。例如在 $(0,\infty)$ 上取常数一，补零后在零处不连续。改取 $x/(1+x)$，补零后虽连续，支集却为 $[0,\infty)$，仍不包含于原开集。可见零延拓连续并不保证支集从属。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/局部有限族上的连续正函数控制#^use-top-smallpositive-cover|局部有限族上的连续正函数控制 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/06_度量化与仿紧性/拓扑学第6章 · 度量化与仿紧性导读#^idx-parapart|第 6 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 06 - Metrization Theorems and Paracompactness/Partitions_of_Unity#41.7 连续权函数的构造|原讲义 · §41]]
