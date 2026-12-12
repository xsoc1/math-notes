---
title: "Laplace 算子"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-01]
note_type: "定义"
source_chapter: "01　绪论"
focus: "为什么没有混合偏导"
---

# 01.09　Laplace 算子

> [!info] 定义 01.09
> 对 $u\in C^2(U)$，定义 $\Delta u=\operatorname{div}(\nabla u)=\sum_{i=1}^n u_{x_ix_i}$。若另有时间变量，$\Delta_x$ 只作用于空间坐标。

^pde-lap

## 1. 为什么没有混合偏导

[[PDE01_06_梯度与方向导数#^pde-grad|梯度]]的第 $i$ 个分量是 $\partial_i u$，再取[[PDE01_08_散度#^pde-div|散度]]只对它求 $\partial_i$。写 $H=(u_{x_ix_j})$ 为 Hessian 矩阵，则 $\Delta u=\operatorname{tr}H$。换正交坐标 $x=Qy$ 后矩阵为 $Q^THQ$，迹因 $QQ^T=I$ 而不变。 ^use-lap-step1

将 $u(x\pm he_i)$ 分别展开到二阶并相加，一阶项抵消。对全部方向求和得

$$
\Delta u(x)=\lim_{h\to0}\sum_i\frac{u(x+he_i)+u(x-he_i)-2u(x)}{h^2}.
$$

## 2. 几何意义

它把互相垂直的方向上向上弯和向下弯的程度相加，允许正负抵消。

## 3. 例题与解答

> [!example] 自拟例题
> 算 $u(x,y,t)=t^2+x^2y$ 的空间 Laplace 算子。

**解：** $u_{xx}=2y,\ u_{yy}=0$，故 $\Delta_xu=2y$。$u_{tt}=2$ 不计入。

## 4. 反例与条件辨析

$u=x^2-y^2$ 满足 $\Delta u=0$，但 Hessian 为 $\operatorname{diag}(2,-2)$，并非零矩阵。

> [!abstract] 在哪里用到 · 3
> [[PDE02_01_调和函数#^use-harm-step1|调和函数 · 推导]] · [[PDE02_04_径向Laplace公式#^use-rad-step6|径向 Laplace 公式 · 证明]] · [[PDE16_08_次调和与上调和函数#^use-sub-step1|次调和与上调和函数 · 推导]]

**对应题目**　[[数学物理方程/作业/作业一#题 3：多元函数复习|作业一 · 第 3 题]]

---

[[00_PDE定义与定理#01　绪论|分篇目录 · 01]] · [[01_绪论#^entries-lap|单元连读 · 1.4.3 拉普拉斯算子]]
