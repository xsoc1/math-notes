---
title: "局部 Helly–Bray 定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch12]
note_type: "定理"
source_volume: 上册
source_chapter: "第 12 章"
section: "12.3"
source_pages: "PDF 303–309"
aliases: ["袁书上册 · 局部 Helly–Bray 定理"]
---

# 局部 Helly–Bray 定理

> [!note] 定理 · 12.03.03
> 设一致有界的一维 L-S 函数列 $(F_n)$ 淡收敛到 $F$，$a<b$ 均为 $F$ 的连续点。对 $[a,b]$ 上连续的 $g$，有 $\int_{(a,b]}g\,dF_n\to\int_{(a,b]}g\,dF$。把两边的积分区间同时改为 $(a,b)$、$[a,b)$ 或 $[a,b]$，结论仍成立。

^hbloc

## 1. 证明与推导

**证明：** 单调函数的跳点至多可数（按跳高分组）。取连续点分割且网格任意细。分段常数近似的积分是有限个端点增量的加权和，每一项都按[[有界 L-S 函数的淡收敛与弱收敛#^vague|淡收敛的定义]]趋于相应极限；[[泛函分析/结构化笔记/03_紧性与函数族/紧集上连续映射的性质#^fa-03-09|一致连续]]使误差至多为振幅乘统一总增量界，令网格趋零即得 $(a,b]$ 上的结论。 ^use-helly-oscillation

任取端点 $c\in\{a,b\}$，在其两侧取 $F$ 的连续点 $u<c<v$。记 $\mu_n$ 为 $F_n$ 诱导的测度，则
$$
0\le\limsup_n\mu_n(\{c\})\le\lim_n[F_n(v)-F_n(u)]=F(v)-F(u).
$$
令 $u\uparrow c,v\downarrow c$，右端趋于零。极限测度在 $c$ 处也无原子，故增删端点均不影响结论。 $\square$

## 2. 几何直观

在有限区间上把连续函数用阶梯函数一致逼近。分点选在极限函数的连续点处，各小区间的增量就能逐项取极限。

## 3. 例题

> [!example] 可否推到无穷远消失的连续 $g$？

**解：** 在两端连续点截断，尾误差用尾上确界乘统一总质量控制。

## 4. 反例与边界

$\delta_{1/n}$ 的分布函数淡收敛到 $\delta_0$ 的分布函数，但 $0$ 是极限函数的跳点，$\delta_{1/n}((0,1])=1\not\to\delta_0((0,1])=0$。

---

[[高等概率论/结构化笔记/01_上册_测度论基础/弱收敛#^section-12-3|§12.3 R 上有界 L-S 函数的弱收敛]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 303–309。

> [!info] 在哪些地方用到 · 2
> [[淡收敛的无穷远消失测试#^proof|淡收敛的无穷远消失测试]] · [[整线 Helly–Bray 定理#^proof|整线 Helly–Bray 定理]]
