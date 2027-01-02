---
title: "Green 第一公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-03]
note_type: "定理"
source_chapter: "03　格林公式及其应用"
focus: "乘积求导如何产生边界项"
---

# 03.01　Green 第一公式

> [!important] 定理 03.01
> 有界光滑域上设 $u,v\in C^1(\overline\Omega)$，$v\in C^2(\Omega)$ 且 $\Delta v$ 可积。则
>
> $$
> \int_\Omega u\Delta v=\int_{\partial\Omega}u\partial_\nu v-\int_\Omega\nabla u\cdot\nabla v.
> $$

^pde-greenone

## 1. 乘积求导如何产生边界项

**证明：** 要把 $v$ 的两个导数分给两个因子，先取向量场 $F=u\nabla v$。逐坐标展开，得

$$
\sum_i\partial_i(uv_i)=\sum_i u_iv_i+u\sum_i v_{ii}.
$$

第一项是梯度内积，第二项是 $u\Delta v$。对光滑内平行域用[[散度定理#^pde-gauss|散度定理]]，边界上 $F\cdot\nu=u\partial_\nu v$。令内边界趋于原边界，连续的一阶量与法向、面积因子一致收敛，体积分由可积性收敛，最后移项。 $\square$ ^use-greenone-step3

## 2. 几何意义

把 $v$ 的一次求导转移到 $u$ 上时，区域内部出现两个梯度的内积，边界上则留下含 $v$ 的外法向导数的通量项。

## 3. 例题与解答

> [!example] 自拟例题
> 取 $u=v=x_1$，求 $\int_{\partial\Omega}x_1\nu_1$。

**解：** $\Delta v=0$ 且 $\nabla u\cdot\nabla v=1$，故结果是 $|\Omega|$。

## 4. 反例与条件辨析

区间 $(0,1)$ 上取 $u=1,v=x^2$，左端为 $2$，梯度内积为零。省掉边界项即得错误等式。

> [!abstract]- 在哪里用到 · 8
> [[Robin问题#^use-robin-step1|Robin 问题 · 推导]] · [[Dirichlet变分原理#^use-var-step1|Dirichlet 变分原理 · 证明 1.1]] · [[Green第二公式#^use-greentwo-step1|Green 第二公式 · 证明]] · [[调和函数的零通量#^use-flux-step1|调和函数的零通量 · 证明]] · [[能量法的边值唯一性#^use-euniq-step1|能量法的边值唯一性 · 证明]] · [[热方程的能量耗散#^use-diss-step1|热方程的能量耗散 · 证明]] · [[波动能量恒等式#^use-wenergy-step1|波动能量恒等式 · 证明]] · [[先验估计#^use-prior-step1|先验估计 · 推导]]

**对应题目**　[[数学物理方程/作业/作业一#题 5：斯托克斯公式与格林公式|作业一 · 第 5 题]] · [[数学物理方程/期末重点习题#08　第三边界条件下的能量守恒与唯一性|期末重点习题 · 第 08 题]] · [[数学物理方程/讲义/期末速成讲义#08　波动能量：为什么要乘时间导数|速成讲义 · 第 08 题]]

---

[[格林公式及其应用#分篇索引|03 · 单元索引]] · [[格林公式及其应用#^entries-greenone|单元连读 · 3.1 格林第一公式与第二公式]]
