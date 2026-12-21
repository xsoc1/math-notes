---
title: "Lévy 测度与截断漂移"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定义
source_volume: 下册
source_chapter: "第 22 章"
section: "22.2"
source_pages: "PDF 258–260"
reference: "§22.2.2 Lévy 表示"
sequence: 2200204
focus: "截点移动只改变哪些跳量需要先减去均值。"
aliases: ["袁书下册 · Lévy 测度与截断漂移"]
---

# Lévy 测度与截断漂移

> [!note] 定义 · 22.02.04
> Lévy 测度 $\nu$ 定义在去心实轴，满足 $\int(1\wedge x^2)d\nu<\infty$。固定 $\tau>0$，置
>
> $$
> h_\tau=x\mathbf1_{\{|x|\le\tau\}},
> $$
>
> 其中 $h_\tau$ 是截断函数。取高斯方差 $v\ge0$、漂移 $b_\tau\in\mathbb R$，Lévy 表示为
>
> $$
> q=it b_\tau-vt^2/2+\int(e^{itx}-1-it h_\tau)d\nu.
> $$

^jumps

## 1. 判定与推导

从%%依据%%[[Lévy–Khinchin 表示定理#^lk-representation|典范表示]]取 $v=G\{0\},\nu=G/w$（零外），$b_\tau=\gamma+\int(h_\tau-h)d\nu$。差在零附近为三阶，远处有界，故修正绝对可积。 ^use-jumps-proof0-1

反向取 $G=v\delta_0+w\nu$、$\gamma=b_\tau+\int(h-h_\tau)\,d\nu$。负半轴累积量 $\nu(-\infty,x]$ 和正半轴负尾量 $-\nu(x,\infty)$ 由区间差恢复跳测度。

## 2. 几何与概率意义

改变截断位置会改变哪些跳跃需要减去一次项。相应地调整漂移参数，便可保持整个特征指数不变。对单个分布，按 $|x|\le\tau$ 保留端点，换算恒等式对任意 $\tau>0$ 成立。若由典范参数的弱收敛推断截断漂移收敛，则须留意截断处的不连续性，通常选取满足 $\nu(\{-\tau,\tau\})=0$ 的截点。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 单位跳、强度三，截点从半移至二，漂移怎样变？

**解：** 多补偿三，故漂移增加三。

## 4. 反例与边界

零旁密度 $|x|^{-2}$ 符合条件，却不能对正负两侧分别无补偿地积一阶项。

---

[[第 22 章 无穷可分分布#^entry-jumps|返回 §22.2.2 Lévy 表示]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 258–260。

> [!info]- 使用处 · 高等概率论下册
> - [[Lévy 三元组的收敛判据#^levy-limit|Lévy 三元组的收敛判据：陈述用到Lévy 表示]]
> - [[L 族的跳测度判据#^levy-shape|L 族的跳测度判据：陈述用到跳测度]]
> - [[稳定律的指数与特征函数#^stable-exponent|稳定律的指数与特征函数：陈述用到Lévy 表示]]
> - [[稳定律的指数与特征函数#^use-stable-exponent-proof2-1|稳定律的指数与特征函数：证明用到跳测度换算]]
