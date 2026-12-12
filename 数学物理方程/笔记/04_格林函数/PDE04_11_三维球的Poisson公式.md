---
title: "三维球的 Poisson 公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定理"
source_chapter: "04　格林函数"
focus: "从距离比算出球面权重"
---

# 04.11　三维球的 Poisson 公式

> [!important] 定理 04.11
> $g$ 在 $\partial B_R(0)$ 连续，则球内唯一连续到边界的调和延拓为 $u(x)=\int_{\partial B_R}P(x,y)g(y)dS_y$，其中 $P=(R^2-|x|^2)/(4\pi R|x-y|^3)$。

^pde-bp

## 1. 从距离比算出球面权重

### 1.1　沿半径求导

**证明：** 令 $y=s\omega$。求导 $|s\omega-x|^{-1}$ 得 $-(s-\omega\cdot x)|s\omega-x|^{-3}$。对[[PDE04_10_球面反演与像源#^pde-invert|球面反演与像源]]的两项分别求导，代入 $s=R$，利用距离比，取负导数后的分子为 ^use-bp-step1

$$
R-\omega\cdot x-\frac{|x|^2}{R^2}(R-\omega\cdot x^*)=\frac{R^2-|x|^2}{R}.
$$

球心情形直接用常数校正。由[[PDE04_06_Green函数的通量归一化#^pde-mass|Green 函数的通量归一化]]，所得正核积分为一。 ^use-bp-step3

### 1.2　恢复连续边值

固定球面点 $y$，令 $z=x-y$。分子为 $-|z|^2-2y\cdot z$，所以核是 $|z|^{-1}$ 和它的一阶偏导的线性组合，在内部调和。任一紧子球离边界有正距离，核的导数一致有界，故可在积分下求导。

当 $x\to p\in\partial B_R$ 时，写 $u(x)-g(p)=\int P(g(y)-g(p))$。先在 $p$ 附近取小片使差小于 $\varepsilon$，其贡献至多 $\varepsilon$。余下部分分母离零，分子一致趋零，故得到边值。唯一性用[[PDE03_12_Dirichlet问题的唯一性#^pde-uniq|Dirichlet 问题的唯一性]]。 $\square$ ^use-bp-step5

## 2. 几何意义

观察点越靠近边缘，正权重越集中在邻近的球面小片。

## 3. 例题与解答

> [!example] 自拟例题
> 求球面数据 $y_1^2$ 延拓的中心值。

**解：** 中心为等权平均。三项 $y_i^2$ 平均相同，总和 $R^2$，故结果为 $R^2/3$。

## 4. 反例与条件辨析

若漏掉分母的 $R$，中心处常边值 $1$ 被还原成 $R$，在单位球上看不出错误。

> [!abstract] 在哪里用到 · 3
> [[PDE04_14_Harnack第一定理#^use-hfirst-step2|Harnack 第一定理 · 证明 1.1]] · [[PDE04_16_三维调和函数的可去奇点#^use-remove-step1|三维调和函数的可去奇点 · 证明]] · [[PDE04_18_调和函数的实解析性#^use-analytic-step1|调和函数的实解析性 · 证明]]

---

[[04_格林函数#镜像、反演与 Poisson 公式|04 · 镜像、反演与 Poisson 公式]] · [[04_格林函数#^entries-invert|单元连读 · 4.2.1 三维球域的格林函数与 Poisson 公式]]
