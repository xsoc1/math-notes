---
title: "三分 Cantor 集"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定理"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.5"
source_pages: "PDF 120–125"
aliases: ["袁书上册 · 三分 Cantor 集"]
---

# 三分 Cantor 集

> [!note] 定理 · 04.05.05
> 从单位闭区间反复删去每段中间开三分之一，余集之交 $K$ 紧、不可数且 $\lambda(K)=0$。

^cantor

## 1. 证明与推导

**证明：** 第 $n$ 层有 $2^n$ 段，各长 $3^{-n}$，用[[测度的单调连续性#^continuity|测度的单调连续性]]得零；闭有界故紧。用 $0,2$ 分别表示每一步保留的左段和右段。每个无限数字串决定一列长度趋于零的嵌套闭区间，交为 $K$ 中的一点。不同的串在第一次分歧时落在相距严格为正的两个闭段中，故所得点不同。按数字 $2$ 出现的位置，串集与正整数集的幂集一一对应，由 [[Cantor 幂集定理#^diag|Cantor 幂集定理]]知它不可数，故 $K$ 不可数。 $\square$ ^proof

## 2. 几何直观

每次从剩余的各区间中删去中间三分之一，总长度就乘以 $2/3$。极限集合的长度为零，却仍包含不可数多个点。

## 3. 例题

> [!example] $K$ 有内点吗？

**解：** 非空开区间有正长度，不能包含在零集中。

## 4. 反例与边界

零测不推出可数；反向由 [[Lebesgue 测度#^lm|Lebesgue 测度]]成立。 ^counterexample

---

[[测度与概率测度#^section-4-5|§4.5 d 维欧氏空间中的 L 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 120–125。

> [!info] 在哪些地方用到 · 1
> [[分布函数的类型与混合#^counterexample|分布函数的类型与混合]]
