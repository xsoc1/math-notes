---
title: "独立正态和的 Cramér 分解定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch17]
note_type: 定理
source_volume: 下册
source_chapter: "第 17 章"
section: "17.3"
source_pages: "PDF 121–126"
reference: "§17.3.1 唯一性定理"
sequence: 1700304
focus: "独立使正态矩母函数的因子既无零点又至多二次指数增长。"
aliases: ["袁书下册 · 独立正态和的 Cramér 分解定理"]
---

# 独立正态和的 Cramér 分解定理

> [!note] 定理 · 17.03.04
> 若独立实变量 $X,Y$ 的和正态，则两者各为正态，允许退化。

^cramer-factor

## 1. 证明

**证明：** 取 $P(|Y|\le R)>0$，则

$$
P(|X|>u+R)P(|Y|\le R)\le P(|X+Y|>u).
$$

对正态的矩母函数用[[Markov 尾概率不等式#^markov|Markov 不等式]]（指数参数按偏差除方差选取，零方差时有界），得高斯型尾界，因而存在 $c>0$ 使 $Ee^{cX^2}<\infty$，交换角色亦然。 ^use-cramer-factor-proof0-3

故矩母函数 $M_X(z)$ 在复平面为整函数，在紧集以平方指数控制逐项积分，且 $|M_X(z)|\le C e^{|z|^2/(4c)}$。由独立性两函数之积为不消失的正态矩母函数。

将整函数 $M_X'/M_X$ 的幂级数逐项积分取零常数，得 $g$ 满足 $e^g=M_X$。在半径 $r$ 的圆上 $u=\Re g\le A_r=\log C+r^2/(4c)$ 且平均为零。

若 $g=\sum a_k z^k$，则 $k\ge1$ 时 $a_kr^k/2$ 是 $u$ 的第 $k$ 个 Fourier 系数，模不超过 $A_r-u$ 的平均 $A_r$。

令 $r\to\infty$ 消掉三阶及以上项。原点前两阶导数是均值和方差，代 $z=it$ 用[[正态与常见分布的特征函数#^normal-cf|正态公式]]与[[特征函数唯一性定理#^unique-cf|唯一性]]即得。 $\square$ ^use-cramer-factor-proof0-7

## 2. 几何与概率意义

独立使正态矩母函数的因子既无零点又至多二次指数增长。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 非退化硬币能否与独立噪声相加后恰好正态？

**解：** 不能，硬币不是正态。

## 4. 反例与边界

令 $X$ 为公平位，$Z$ 为独立标准正态，取 $Y=Z-X$，和正态但 $X$ 不是。

---

[[第 17 章 特征函数#^entry-cramer-factor|返回 §17.3.1 唯一性定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 121–126。
