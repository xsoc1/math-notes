---
title: "De Moivre–Laplace 定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.1"
source_pages: "PDF 217"
reference: "§21.1.2 De Moivre-Laplace 中心极限定理"
sequence: 2100102
focus: "标准化后相邻格点间距趋零。"
aliases: ["袁书下册 · De Moivre–Laplace 定理"]
---

# De Moivre–Laplace 定理

> [!note] 定理 · 21.01.02
> 若 $S_n\sim\mathrm{Bin}(n,p)$，固定 $0<p<1$，则
>
> $$
> (S_n-np)/\sqrt{np(1-p)}\Rightarrow N(0,1).
> $$

^binomial-clt

## 1. 证明

**证明：** 把二项计数实现为独立 Bernoulli 和，每项均值 $p$、方差 $p(1-p)$。代入[[Lindeberg–Lévy 中心极限定理#^iid-clt|同律中心极限定理]]并利用[[中心极限定理的标准化#^clt|分布函数一致性]]即可处理随 $n$ 变化的区间端点。 $\square$ ^use-binomial-clt-proof0-1

## 2. 几何与概率意义

二项分布只在整数点上取正概率。标准化后相邻格点的间距趋于零，因而一段区间内的概率和可以逼近正态密度在该区间上的积分。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 公平硬币正面数落在均值左右 $\sqrt n$ 内的概率趋多少？

**解：** 端点标准化为 $\pm2$，故为 $2\Phi(2)-1$。

## 4. 反例与边界

改成 $p_n=1/n$ 时方差不发散，零次成功概率趋 $e^{-1}$，不能得到连续正态。

---

[[第 21 章 中心极限定理#^entry-binomial-clt|返回 §21.1.2 De Moivre-Laplace 中心极限定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 217。
