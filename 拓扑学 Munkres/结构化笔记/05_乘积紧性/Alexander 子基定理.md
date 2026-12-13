---
title: "Alexander 子基定理"
tags: [math/topology, munkres/structured/ch05]
note_type: 定理
chapter: 5
section: 37
sequence: 502
focus: "极大坏覆盖使有限交条件退回到一个坏因子。"
---

# 05.02　Alexander 子基定理

> [!important] 定理 05.02
> 设 $X$ 是拓扑空间，$\mathcal{S}$ 是 $X$ 的一个子基。若由 $\mathcal{S}$ 中成员构成的每个 $X$ 的覆盖都有有限子覆盖，则 $X$ 是紧的。

^top-alex

## 1. 证明

### 1.1 极大坏覆盖保留某个交因子

**证明：** 反设有无有限子覆盖的开覆盖。按包含扩大它，在无有限子覆盖的开集族中取极大者 $\mathcal M$：链的并仍无有限子覆盖，因为任一有限批都落在链的一项，故可用[[拓扑学 Munkres/结构化笔记/01_集合论与逻辑/极大原理与链上界#^top-zorn|Zorn 引理]]。若 $U\cap V\in\mathcal M$ 而 $U,V$ 都不在，则各自加入后可用有限项覆盖。合并这两批中的旧成员后，未覆盖部分同时落在 $U,V$ 中，再补 $U\cap V$ 即得矛盾。 ^use-top-alex-arg

### 1.2 子基中已出现坏覆盖

任一 $x$ 落在某个 $M\in\mathcal M$ 内，取含 $x$ 且包含于 $M$ 的[[拓扑学 Munkres/结构化笔记/02_拓扑空间与连续函数/子基与有限交#^top-subbase|子基有限交]]。这交也属于 $\mathcal M$，否则加入它有有限子覆盖，换成 $M$ 即矛盾。交不可能是全集。由上段归纳，至少一个交因子属于 $\mathcal M$。故 $\mathcal M$ 中的子基元素已覆盖全空间，违反假设。 $\square$ ^use-top-alex-arg-2

## 2. 几何与结构意义

极大坏覆盖使有限交条件退回到一个坏因子。

## 3. 例题

> [!example] 讲解题 · 在闭实区间上开射线覆盖如何化简？

**解：** 在实闭区间 $[a,b]$ 上检验开射线覆盖。若无单项覆盖，与区间相交的左射线和右射线必各有一条。若没有一对重叠，则所有左射线端点的上确界不大于任一右射线端点，且在区间内，因而未被覆盖。故存在两条交叠的反向射线，它们已覆盖全区间。

## 4. 反例与边界

生成性必需：只拿实轴全集作检验族，覆盖当然有限可取，却检测不到通常拓扑不紧。

> [!info] 在哪些地方用到 · 1
> 本课程：[[拓扑学 Munkres/结构化笔记/05_乘积紧性/Tychonoff 任意乘积紧性定理#^use-top-tych-arg|Tychonoff 任意乘积紧性定理 · 证明]]

---

[[拓扑学 Munkres/结构化笔记/05_乘积紧性/拓扑学第5章 · 乘积紧性导读#^idx-alex|第 5 章 · 返回本条]] · [[拓扑学 Munkres/讲义/Chapter 05 - The Tychonoff Theorem/The_Tychonoff_Theorem#37.2 Alexander 子基定理|原讲义 · §37]]
