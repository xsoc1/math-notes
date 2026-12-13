---
title: "Khinchin 弱大数定律"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch19]
note_type: 定理
source_volume: 下册
source_chapter: "第 19 章"
section: "19.1"
source_pages: "PDF 163–164"
reference: "§19.1.4 Khinchin 大数定律"
sequence: 1900105
focus: "一阶项决定平移，高阶波动在平均中消失。"
aliases: ["袁书下册 · Khinchin 弱大数定律"]
---

# Khinchin 弱大数定律

> [!note] 定理 · 19.01.05
> 设 $X_1,X_2,\ldots$ 独立同分布，$E|X_1|<\infty$。记 $S_n=\sum_{k=1}^n X_k$，则样本均值 $S_n/n$ 依概率收敛于 $EX_1$。

^khinchin-law

## 1. 证明

**证明：** 记均值 $\mu$。由[[特征函数逐阶求导#^derivatives|一阶求导]]得 $\phi(t/n)=1+i\mu t/n+o(1/n)$。用[[特征函数的乘法与缩放#^product-cf|乘法公式]]取 $n$ 次幂，极限为 $e^{it\mu}$。 ^use-khinchin-law-proof0-1

由[[Lévy 连续性定理#^continuity-cf|连续性定理]]弱收敛于点质量；由[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/Portmanteau 定理#^port|闭集判据]]均值外任一固定距离的概率趋零。 $\square$ ^use-khinchin-law-proof0-2

## 2. 几何与概率意义

一阶项决定平移，高阶波动在平均中消失。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> Pareto 尾 $t^{-3/2},t\ge1$ 呢？

**解：** 均值为三而方差无限，仍适用。

## 4. 反例与边界

独立标准 Cauchy 样本的平均仍有同一律：由 [[可积特征函数的密度反演#^inversion|Cauchy 密度反演]]和[[特征函数的乘法与缩放#^product-cf|独立和公式]]得 $(e^{-|t|/n})^n=e^{-|t|}$。对称性不能代替绝对可积性。 ^use-khinchin-law-boundary1

---

[[第 19 章 大数定律#^entry-khinchin-law|返回 §19.1.4 Khinchin 大数定律]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 163–164。
