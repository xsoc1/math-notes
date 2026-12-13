---
title: "零边值 Poincaré 不等式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-05]
note_type: "定理"
source_chapter: "05　强极值原理与第二边值问题的唯一性"
focus: "为什么只看梯度也能约束高度"
---

# 05.09　零边值 Poincaré 不等式

> [!important] 定理 05.09
> 若有界域包含于 $0<x_1<d$，则每个 $v\in H_0^1(\Omega)$ 都满足 $\|v\|_2\le d\|\nabla v\|_2$。

^pde-poin

## 1. 为什么只看梯度也能约束高度

**证明：** 先取光滑紧支函数并零延拓到条带。固定 $x'=(x_2,\ldots,x_n)$，从左端积分，用 [[泛函分析/结构化笔记/06_Hilbert空间与正交方法/Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz]] 得 ^use-poincare-slice

$$
|v(x_1,x')|^2\le x_1\int_0^{x_1}|\partial_1v(s,x')|^2ds\le d\int_0^d|\partial_1v|^2ds.
$$

先对 $x_1$ 积分再对其余变量积分，得到平方范数的不等式。按[[一阶Sobolev空间#^pde-hspace|一阶 Sobolev 空间]]中闭包的定义取逼近列，函数和梯度都在 $L^2$ 中收敛，故不等式传到极限。 $\square$ ^use-poin-step3

## 2. 几何意义

沿直线从零边界值出发积分，函数值由沿途的方向导数确定。区域有界为积分路径的长度提供了统一上界。

## 3. 例题与解答

> [!example] 自拟例题
> 零边界时 $H^1$ 范数如何用梯度估计？

**解：** 两项相加再开方，得到 $\|v\|_{H^1}\le\sqrt{1+d^2}\|\nabla v\|_2$。

## 4. 反例与条件辨析

放宽到全部 $H^1$，取常数一，右边为零而左边为正。

> [!abstract]- 在哪里用到 · 5
> [[双线性型的强制性#^use-coercive-step1|双线性型的强制性 · 推导]] · [[Lax–Milgram定理与弱解存在性#^use-lax-example|Lax–Milgram 定理与弱解存在性 · 例题]] · [[先验估计#^use-prior-step1|先验估计 · 推导]] · [[变系数波方程的能量估计#^use-waveest-step3|变系数波方程的能量估计 · 证明]] · [[椭圆漂移项与能量唯一性#^use-ellest-step3|椭圆漂移项与能量唯一性 · 证明]]

**对应题目**　[[数学物理方程/作业/作业八#题 6：Poincaré 不等式|作业八 · 第 6 题]]

---

[[强极值原理与第二边值问题的唯一性#分篇索引|05 · 单元索引]] · [[强极值原理与第二边值问题的唯一性#^entries-weakell|单元连读 · 5.4.4 延伸视角：弱形式与 Lax-Milgram 定理预览]]
