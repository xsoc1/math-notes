---
title: "Lebesgue 数引理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch02]
note_type: "定理"
source_volume: 上册
source_chapter: "第 2 章"
section: "2.7"
source_pages: "PDF 67–72"
aliases: ["袁书上册 · Lebesgue 数引理"]
---

# Lebesgue 数引理

> [!note] 定理 · 02.07.01
> 列紧度量空间任意开覆盖存在 $\delta>0$，每个半径 $\delta$ 的开球都落在某一覆盖成员中。

^leb

## 1. 证明与推导

**证明：** 否则选 $x_n$ 使半径 $1/n$ 的球都不能装入。由[[列紧性#^sc|列紧性]]取子列趋于 $x$，选含 $x$ 的覆盖成员并在其中放入 $B(x,r)$。子列足够晚时中心误差和半径都小于 $r/2$，矛盾。 $\square$ ^proof

## 2. 几何直观

每个点附近都有一个小球落在某个覆盖成员内。引理进一步给出一个对所有球心都适用的正半径，覆盖成员仍可随球心改变。

## 3. 例题

> [!example] $[0,1]$ 用 $x<0.6$ 和 $x>0.4$ 覆盖，取多大半径？

**解：** 按中心是否超过 $0.5$ 分，$0.1$ 可用。

## 4. 反例与边界

$(0,1)$ 上覆盖 $(1/n,1)$ 无统一半径，靠零的球装不下。

---

[[点集拓扑学初步#^section-2-7|§2.7 度量空间中的紧性特征]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 67–72。

> [!info] 在哪些地方用到 · 1
> [[度量紧性判据#^proof|度量紧性判据]]
