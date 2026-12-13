---
title: "Jensen 不等式"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.1"
source_pages: "PDF 226–233"
aliases: ["袁书上册 · Jensen 不等式"]
---

# Jensen 不等式

> [!note] 定理 · 09.01.04
> 实可积随机变量 $X$ 落在开区间 $I$，$\varphi:I\to\mathbb{R}$ 凸，则 $\varphi(EX)\le E\varphi(X)$，右端可为无穷。

^jens

## 1. 证明与推导

**证明：** 均值 $m$ 在区间内。由凸性左割线斜率不超过右割线斜率，在两侧极界之间取 $a$，即 $\varphi(x)\ge\varphi(m)+a(x-m)$。下界可积，按[[积分的线性与估计#^lin|积分线性性]]取期望。严格凸时除接触点外严格，由[[零积分判据#^zero|零积分判据]]得等号只在常量情形。 $\square$ ^proof

## 2. 几何直观

凸函数图像在支撑直线之上。仿射函数与取平均可以交换次序，因而在平均值处计算凸函数不会超过函数值的平均。

## 3. 例题

> [!example] $0<p<q$ 如何比较概率范数？

**解：** 对 $|X|^p$ 用 $t^{q/p}$（零点由连续延拓），得 $\Vert X\Vert_p\le\Vert X\Vert_q$。

## 4. 反例与边界

凹函数方向反转：公平取一、九时平均平方根为二，小于 $\sqrt5$。

---

[[Lebesgue空间与一致可积性#^section-9-1|§9.1 几个重要的积分不等式]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 226–233。

> [!info] 在哪些地方用到 · 3
> [[概率范数的极限#^proof|概率范数的极限]]
>
> 泛函分析：[[泛函分析/结构化笔记/11_共轭空间与弱收敛/Young卷积估计#^use-young-probability|Young 估计：把卷积核归一化]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/17_广义解与广义函数解/磨光核的逼近定理#^use-approx-step2|磨光逼近：概率权重下的平均]]

> [!info]- 使用处 · 高等概率论下册
> - [[幂和的 cᵣ 不等式#^use-power-sum-proof0-1|幂和的 cᵣ 不等式：证明用到凸性]]
> - [[条件 Jensen 不等式#^use-cond-jensen-meaning1|条件 Jensen 不等式：解释用到Jensen 的支撑线]]
