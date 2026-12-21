---
title: "一阶 Sobolev 空间"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-17]
note_type: "定义"
source_chapter: "17　广义解与广义函数解"
focus: "一阶能量怎样变成完整范数"
---

# 17.14　一阶 Sobolev 空间

> [!info] 定义 17.14
> $H^1(\Omega)$ 由 $u\in L^2$ 且所有一阶[[弱导数#^pde-weakd|弱导数]]都在 $L^2$ 的等价类组成。范数平方为 $\|u\|_2^2+\sum_i\|\partial_i u\|_2^2$。$H_0^1$ 是 $C_c^\infty(\Omega)$ 在此范数下的闭包。

^pde-hspace

## 1. 一阶能量怎样变成完整范数

若 $u_j$ 是基本列，由%%依据%%[[泛函分析/结构化笔记/04_赋范空间与Banach空间/Lp空间的完备性#^fa-04-09|平方可积空间的完备性]]，函数本身与各偏导分别在 $L^2$ 中收敛到 $u,v_i$。给定 $\eta\in C_c^\infty$，用 %%依据%%[[泛函分析/结构化笔记/06_Hilbert空间与正交方法/Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz]] 得 $|\int (u_j-u)\eta_i|\le\|u_j-u\|_2\|\eta_i\|_2\to0$。对另一边同理，在弱导数等式中取极限得到 $\partial_i u=v_i$。所以极限仍在空间中且按所给范数收敛。 ^use-sobolev-components

## 2. 几何意义

把函数及其各个一阶弱导数看作乘积空间中的不同分量。取极限时还须验证这些分量仍满足弱导数的积分关系。

## 3. 例题与解答

> [!example] 自拟例题
> 计算 $|x|$ 在 $(-1,1)$ 的范数平方。

**解：** 函数平方积分为 $2/3$，一阶弱导数平方积分为 $2$，和为 $8/3$。

## 4. 反例与条件辨析

区间上 $u=1$ 属于 $H^1$ 却不属于 $H_0^1$。紧支函数满足 $|v(x)|\le\sqrt L\|v'\|_2$，若趋于常数一且导数趋零便矛盾。

> [!abstract] 在哪里用到 · 3
> [[椭圆方程的变分弱解#^use-weakell-step2|椭圆方程的变分弱解 · 推导]] · [[零边值Poincaré不等式#^use-poin-step3|零边值 Poincaré 不等式 · 证明]] · [[能量数据的光滑紧支逼近#^pde-happrox|能量数据的光滑紧支逼近 · 陈述]]

---

[[广义解与广义函数解#弱导数、磨光与能量解|17 · 弱导数、磨光与能量解]] · [[广义解与广义函数解#^entries-hspace|单元连读 · 1. 三个层次：逐点等式、光滑解的极限、测试积分]]
