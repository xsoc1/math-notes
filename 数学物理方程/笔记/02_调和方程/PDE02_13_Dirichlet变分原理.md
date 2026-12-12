---
title: "Dirichlet 变分原理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定理"
source_chapter: "02　调和方程"
focus: "极小性如何等价于方程"
---

# 02.13　Dirichlet 变分原理

> [!important] 定理 02.13
> 设 $\Omega$ 有界、连通且边界光滑，$f\in C(\overline\Omega)$。在 $V_0=\{v\in C^2(\Omega)\cap C^1(\overline\Omega):v|_{\partial\Omega}=0\}$ 中，[[PDE02_12_Dirichlet能量#^pde-energy|总势能]] $J$ 的极小点恰为 $-\Delta u=f$ 的解；若存在即为唯一全局极小点。

^pde-var

## 1. 极小性如何等价于方程

### 1.1　从一元极小值恢复逐点等式

**证明：** 任取 $\varphi\in V_0$。因 $u+t\varphi$ 对每个实数 $t$ 都可容许，一阶变分为零。特别取 $\varphi$ 光滑且紧支于内部，由[[PDE03_01_Green第一公式#^pde-greenone|Green 第一公式]]得 ^use-var-step1

$$
0=\int_\Omega(\nabla u\cdot\nabla\varphi-f\varphi)=\int_\Omega(-\Delta u-f)\varphi.
$$

若括号内在某点为正，由连续性在小球上保持正，取球内非负且非零的光滑截断便矛盾。负值同理。

### 1.2　消去交叉项

反之令 $w=v-u$。在能量展开式取 $t=1$、方向 $w$。沿光滑内平行域分部积分后让边界趋近原边界：$w$ 一致趋零，法向导数有界，面积有界，故边界项消失。体积分因 $\Delta u=-f$ 连续有界而收敛。

于是 $J(v)-J(u)=\frac12\int_\Omega|\nabla w|^2\ge0$。等号要求连续的梯度处处为零，连通性使 $w$ 为常数，零边值再使常数为零。 $\square$

## 2. 几何意义

过极小点的每一条容许直线都给一条开口向上的抛物线，线性项恰好消失。

## 3. 例题与解答

> [!example] 自拟例题
> 在 $(0,1)$ 取 $f=2$，求最小值。

**解：** 解得 $u=x(1-x)$。梯度平方积分为 $1/3$，源项积分为 $1/3$，故 $J(u)=-1/6$。

## 4. 反例与条件辨析

撤去零边值约束，仍取 $f=2$，常函数 $v=C$ 给 $J=-2C\to-\infty$，极小值不存在。

**对应题目**　[[数学物理方程/作业/作业二#题 2：变分原理|作业二 · 第 2 题]]

---

[[00_PDE定义与定理#02　调和方程|分篇目录 · 02]] · [[02_调和方程#^entries-var|单元连读 · 2.4.2 Dirichlet 变分原理的严格证明]]
