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
> 若 $a_n\to\infty$，$a_n(T_n-\theta)\Rightarrow Z$，$g$ 为在 $\theta$ 可微的 Borel 映射，则
>
> $$
> a_n(g(T_n)-g(\theta))\Rightarrow Dg(\theta)Z.
> $$

^delta

## 1. 证明

**证明：** 由弱收敛得缩放误差胎紧，故 $T_n\to\theta$ 依概率。微分余项除以距离趋零，在零点置零。它乘胎紧的 $a_n\|T_n-\theta\|$ 仍依概率趋零（先限制在大球再放大半径）。

线性主项用[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/弱收敛的连续映射定理#^cmt|连续映射]]，加小误差不改极限，可对有界 Lipschitz 函数按误差大小拆分验证。 $\square$ ^use-delta-proof0-2

## 2. 几何与概率意义

在极限点附近用一阶展开代替原函数。若放大以后余项仍依概率趋于零，极限分布就由导数和原来的随机波动共同决定。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立同分布样本均值 $\mu>0$、方差 $0<\sigma^2<\infty$ 时，样本均值的对数有怎样的渐近方差？

**解：** 用[[Lindeberg–Lévy 中心极限定理#^iid-clt|样本均值极限]]乘导数 $1/\mu$，得 $\sigma^2/\mu^2$，非正处任意补定义。 ^use-delta-solution1

## 4. 反例与边界

平方函数在零点导数为零，一阶极限退化；若 $\sqrt n T_n\Rightarrow Z$，则 $nT_n^2\Rightarrow Z^2$。

---

[[第 21 章 中心极限定理#^entry-delta|返回 §21.3.2 Delta 方法]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 234–238。
