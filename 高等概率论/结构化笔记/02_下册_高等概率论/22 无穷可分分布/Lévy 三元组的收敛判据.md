---
title: "Lévy 三元组的收敛判据"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定理
source_volume: 下册
source_chapter: "第 22 章"
section: "22.3"
source_pages: "PDF 263–267"
reference: "§22.3.2 基于Lévy 表示"
sequence: 2200302
focus: "小跳可以积成高斯项，不能单看原来的高斯系数。"
aliases: ["袁书下册 · Lévy 三元组的收敛判据"]
---

# Lévy 三元组的收敛判据

> [!note] 定理 · 22.03.02
> 对 [[Lévy 测度与截断漂移#^jumps|Lévy 表示]]，取 $\nu\{\pm\tau\}=0$。弱收敛到给定律等价于两侧离零尾量在各连续点收敛、$b_{n,\tau}\to b_\tau$，且
>
> $$
> \lim_{\delta\downarrow0}\limsup_n|v_n+\int_{0<|x|\le\delta}x^2d\nu_n-v|=0.
> $$

^levy-limit

## 1. 证明

**证明：** 从[[典范参数的收敛定理#^canonical-limit|典范参数收敛]]出发，离零处 $1/w$ 有界，用[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/Portmanteau 定理#^port|连续集判据]]得尾量。零邻域积 $(1+x^2)dG_n$，在边界无原子处先取极限再缩区间；夹逼补足所有半径。 ^use-levy-limit-proof0-1

漂移修正对 $G_n$ 的核为 $(h_\tau-h)/w$，零处连续补零。逆向，尾量差给离零区间收敛且无质量逃向无穷；小区间上以测试函数在零的值近似，用小跳条件控制误差，得 $G_n\Rightarrow G$，最后还原漂移。 $\square$

## 2. 几何与概率意义

逼近分布中的小跳可以在极限中形成高斯部分。因此比较三元组时，需要把靠近原点的小跳所贡献的二阶矩一起计入。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 跳强度 $n$、对称步长 $1/\sqrt n$ 时小跳项极限？

**解：** 固定半径最终全收，贡献一。

## 4. 反例与边界

若截点有原子，单位强度跳从 $1+1/n$ 移到一，截点一的漂移会突变。

---

[[第 22 章 无穷可分分布#^entry-levy-limit|返回 §22.3.2 基于Lévy 表示]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 263–267。

> [!info]- 使用处 · 高等概率论下册
> - [[无穷小阵列的正态收敛准则#^use-normal-test-proof0-2|无穷小阵列的正态收敛准则：证明用到小跳判据]]
> - [[非正态稳定吸引场的尾判据#^use-stable-domain-proof0-1|非正态稳定吸引场的尾判据：证明用到跳测度收敛]]
