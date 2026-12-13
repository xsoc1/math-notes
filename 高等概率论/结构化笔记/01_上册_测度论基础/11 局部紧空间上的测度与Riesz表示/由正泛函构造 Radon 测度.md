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

## 1. 证明与推导

**证明：** **（i）证明 $m^*$ 是外测度。** 开集上的函数 $p$ 单调，且 $p(\varnothing)=0$。若一列开集覆盖 $U$，则对每个 $f\prec U$，从中可选出有限多个开集覆盖 $\operatorname{supp}f$。用[[紧支撑函数的有限分解#^partition|紧支撑函数的有限分解]]把 $f$ 写成分别支撑在这些开集内的非负函数之和，每一项都不超过 $1$。由线性和上确界的定义，$p(U)$ 不超过各开集的 $p$ 值之和。对任意集列 $(A_n)_{n\ge1}$，若 $\sum_n m^*(A_n)<\infty$，可逐个选取开集 $U_n\supseteq A_n$，使 $p(U_n)<m^*(A_n)+\varepsilon 2^{-n}$。于是 $m^*(\bigcup_n A_n)\le p(\bigcup_n U_n)\le\sum_n m^*(A_n)+\varepsilon$。令 $\varepsilon\downarrow0$ 得次可加性；右端级数发散时不等式自动成立。结合单调性及空集取值，$m^*$ 是[[外测度#^outer|外测度]]。对开集有 $m^*=p$；对不交开集，可将相应的试探函数相加，故也有反向不等式。 ^proof-via-partition

**（ii）证明开集可测。** 对开集 $U$ 和任一开集 $V$，取 $f\prec V\cap U$，$K=\operatorname{supp}f$。它与任意 $g\prec V\setminus K$ 之和可测试 $V$，故 $p(V)\ge L(f)+m^*(V\setminus U)$。对 $f$ 取上确界，再对所有包含测试集 $T$ 的开集 $V$ 取下确界，就得到 $m^*(T)\ge m^*(T\cap U)+m^*(T\setminus U)$。这就验证了 [[Carathéodory 可测性#^car|Carathéodory 可测性]]。由 [[Carathéodory 定理#^cart|Carathéodory 定理]]，Borel 集可测。 ^proof-via-cart

**（iii）证明正则性和紧集上的有限性。** 若 $f\prec U$ 且 $K=\operatorname{supp}f$，则每个包含 $K$ 的开集都允许用 $f$ 作试探函数，故 $L(f)\le m^*(K)$。对 $f$ 取上确界便得开集的内正则性。外正则性由定义得到。任给紧集 $K$，选取开邻域 $V$ 使 $\overline V$ 紧，再取在 $\overline V$ 上等于 $1$ 的非负[[连续截断函数引理#^cut|连续截断函数]] $h$。对所有 $f\prec V$ 都有 $L(f)\le L(h)$，故 $m^*(K)\le p(V)\le L(h)<\infty$。 $\square$ ^proof

## 2. 几何直观

要确定开集的测度，可以考察支撑包含于这个开集、取值在 $0$ 与 $1$ 之间的连续函数。它们的泛函值给出从内部逼近测度的办法。

## 3. 例题

> [!example] $L(f)=f(a)$ 时 $p(U)$ 是什么？

**解：** 含 $a$ 用截断达到一，其余恒零。

## 4. 反例与边界

若去掉正性，$-f(a)$ 的探针上确界恒零，丢失了泛函。

---

[[局部紧空间上的测度与Riesz表示#^section-11-2|§11.2 局部紧 Hausdorff 空间上的测度与 Riesz 表现定理]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 275–283。

> [!info] 在哪些地方用到 · 1
> [[Riesz 表示定理#^proof-via-rieszm|Riesz 表示定理]]
