---
title: "Delta 方法"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.3"
source_pages: "PDF 234–238"
reference: "§21.3.2 Delta 方法"
sequence: 2100302
focus: "放大局部图形后只剩切映射。"
aliases: ["袁书下册 · Delta 方法"]
---

# Delta 方法

> [!note] 定理 · 21.03.02
> 设 $T_n,Z$ 是 $\mathbb R^k$ 值随机向量，$\theta\in\mathbb R^k$。若 $a_n\to\infty$，$a_n(T_n-\theta)\Rightarrow Z$，且 Borel 映射 $g\colon\mathbb R^k\to\mathbb R^m$ 在 $\theta$ 处全可微，则
>
> $$
> a_n(g(T_n)-g(\theta))\Rightarrow Dg(\theta)Z.
> $$

^delta

## 1. 证明

**证明：** 由弱收敛得缩放误差胎紧，故 $T_n\to\theta$ 依概率。微分余项除以距离趋零，在零点置零。它乘胎紧的 $a_n\|T_n-\theta\|$ 仍依概率趋零（先限制在大球再放大半径）。

线性主项用[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/弱收敛的连续映射定理#^cmt|连续映射]]，加小误差不改极限，可对有界 Lipschitz 函数按误差大小拆分验证。 $\square$ ^use-delta-proof0-2

## 2. 几何与概率意义

这是将原书定理 21.20 的 $\sqrt n$ 推广到任意趋于无穷的确定尺度 $a_n$。在极限点附近用一阶展开代替原函数，只需该点处有全微分。若放大以后余项仍依概率趋于零，极限分布就由导数和原来的随机波动共同决定。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立同分布样本均值 $\mu>0$、方差 $0<\sigma^2<\infty$ 时，样本均值的对数有怎样的渐近方差？

**解：** 令 $g(x)=\log x$（$x>0$），在非正处补定义为零。由[[Lindeberg–Lévy 中心极限定理#^iid-clt|样本均值极限]]和 $g'(\mu)=1/\mu$ 得 $\sqrt n\bigl(g(\bar X_n)-\log\mu\bigr)\Rightarrow N(0,\sigma^2/\mu^2)$。这里的渐近方差是 $\sqrt n$ 尺度下极限正态律的方差。 ^use-delta-solution1

## 4. 反例与边界

平方函数在零点导数为零，一阶极限退化；若 $\sqrt n T_n\Rightarrow Z$，则 $nT_n^2\Rightarrow Z^2$。

---

[[第 21 章 中心极限定理#^entry-delta|返回 §21.3.2 Delta 方法]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 234–238。
