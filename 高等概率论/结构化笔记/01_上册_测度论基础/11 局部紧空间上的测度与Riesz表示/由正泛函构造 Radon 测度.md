---
title: "由正泛函构造 Radon 测度"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch11]
note_type: "定理"
source_volume: 上册
source_chapter: "第 11 章"
section: "11.2"
source_pages: "PDF 275–283"
aliases: ["袁书上册 · 由正泛函构造 Radon 测度"]
---

# 由正泛函构造 Radon 测度

> [!note] 定理 · 11.02.05
> [[局部紧 Hausdorff 空间#^lc|局部紧 Hausdorff 空间]]上给定[[正线性泛函#^rfunc|正线性泛函]] $L$，开集上置 $p(U)=\sup_{f\prec U}L(f)$，对任意集合置 $m^*(A)=\inf_{U\supseteq A,\ U\text{ 开}}p(U)$（试探函数取自 $C_c$），其 Borel 限制为 Radon 测度。

^rieszm

## 证明与推导

**证明：** **外测度。** 开集单调且 $p(\varnothing)=0$。试探函数的紧支撑从开覆盖中只需有限片，用[[紧支撑函数的有限分解#^partition|紧支撑函数的有限分解]]拆成非负且各不超过一的函数，得 $p$ 对开覆盖次可加。逐集选开壳分配 $\varepsilon2^{-n}$ 即得[[外测度#^outer|外测度]]。开集有 $m^*=p$，不交开集上可将试探函数相加，故超可加。

**切割。** 对开 $U$ 和任一开 $V$，取 $f\prec V\cap U$，$K=\operatorname{supp}f$。它与任意 $g\prec V\setminus K$ 之和可测试 $V$，故 $p(V)\ge L(f)+m^*(V\setminus U)$。对 $f$ 取上确界，再让 $V$ 遍历测试集 $T$ 的开壳，即得[[Carathéodory 可测性#^car|Carathéodory 可测性]]。由[[Carathéodory 定理#^cart|Carathéodory 定理]]，Borel 集可测。

**正则。** $L(f)\le m^*(K)$ 因每个开壳都能用 $f$ 测试，给出开集内正则。外正则由定义。任意紧集有相对紧开邻域，取[[连续截断函数引理#^cut|截断函数]]覆盖其闭包，控制邻域所有读数，故紧集有限。 $\square$

## 几何直观

用所有不越界的探针标定每个开窗口。

## 例题

> [!example] $L(f)=f(a)$ 时 $p(U)$ 是什么？

**解：** 含 $a$ 用截断达到一，其余恒零。

## 反例与边界

若去掉正性，$-f(a)$ 的探针上确界恒零，丢失了泛函。

---

[[局部紧空间上的测度与Riesz表示#^section-11-2|§11.2 局部紧 Hausdorff 空间上的测度与 Riesz 表现定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 275–283。

> [!info] 在哪些地方用到 · 1
> [[Riesz 表示定理#证明与推导|Riesz 表示定理]]
