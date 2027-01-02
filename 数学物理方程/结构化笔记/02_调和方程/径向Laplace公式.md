---
title: "径向 Laplace 公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定理"
source_chapter: "02　调和方程"
focus: "为什么最后只对半径求导"
---

# 02.04　径向 Laplace 公式

> [!important] 定理 02.04
> 若 $r=|x|>0$，[[径向函数#^pde-radial|径向函数]] $u(x)=v(r)$ 且 $v\in C^2$，则
>
> $$
> \Delta u=v''(r)+(n-1)v'(r)/r.
> $$

^pde-rad

## 1. 为什么最后只对半径求导

**证明：** 固定 $x_i$ 以外的坐标，记 $r_i=\partial r/\partial x_i$。对 $r^2=\sum_{j=1}^n x_j^2$ 求偏导，右边只有第 $i$ 项发生变化，故 $2rr_i=2x_i$，即 $r_i=x_i/r$。

链式法则给 $u_i=\partial_i u=v'(r)x_i/r$。第二次要同时求导两个因子。第一个因子的导数为 $v''(r)x_i/r$，第二个用商法则：

$$
\partial_i\left(\frac{x_i}{r}\right)=\frac{r-x_i r_i}{r^2}=\frac1r-\frac{x_i^2}{r^3}.
$$

按乘积法则相加，得

$$
u_{ii}=v''(r)\frac{x_i^2}{r^2}+v'(r)\left(\frac1r-\frac{x_i^2}{r^3}\right).
$$

按 [[Laplace算子#^pde-lap|Laplace 算子]]的定义相加。第一组系数和为 $\sum_i x_i^2/r^2=1$，第二组为 $n/r-r^2/r^3=(n-1)/r$。所有方向都参与了求和，只有函数 $v$ 是一元的。 $\square$ ^use-rad-step6

## 2. 几何意义

对 $r>0$，把径向 Laplace 算子写成 $r^{1-n}(r^{n-1}v')'$，其中 $r^{n-1}$ 反映球面面积随半径的变化。球心处须另求极限。若 $v$ 二阶连续可微且 $v'(0)=0$，则 $v'(r)/r\to v''(0)$。沿每条坐标轴有 $v(|h|)=v(0)+v''(0)h^2/2+o(h^2)$，所以 $\Delta u(0)=nv''(0)$。

## 3. 例题与解答

> [!example] 自拟例题
> 求球壳中全部径向调和函数。

**解：** 令上式为零，得 $r^{n-1}v'=C$。再积分，二维得 $A+B\log r$，三维得 $A+B/r$，一般 $n>2$ 得 $A+Br^{2-n}$。

## 4. 反例与条件辨析

二维 $u=x_1=r\cos\theta$ 在同一个圆上不恒定。只算径向部分得到 $\cos\theta/r$，实际 $\Delta u=0$，遗漏的角向项正好相消。

> [!abstract]- 在哪里用到 · 6
> [[径向函数#^use-radial-step1|径向函数 · 推导]] · [[全纯函数的实部与虚部调和#^use-cr-limit|全纯函数的实部与虚部调和 · 反例]] · [[外部边值问题#^use-ext-example|外部边值问题 · 例题]] · [[负Laplace算子的基本解#^use-fund-step1|负 Laplace 算子的基本解 · 推导]] · [[Green函数的极点奇性#^use-pole-step1|Green 函数的极点奇性 · 证明]] · [[球面上的Hopf边界点引理#^use-hopf-step1|球面上的 Hopf 边界点引理 · 证明 1.1]]

**对应题目**　[[数学物理方程/作业/作业一#题 8：高维基本解的调和性|作业一 · 第 8 题]] · [[数学物理方程/作业/作业十五#题 2：由单位点源和归一化条件求径向基本解|作业十五 · 第 2 题]] · [[数学物理方程/期末重点习题#01　径向调和函数的通式|期末重点习题 · 第 01 题]] · [[数学物理方程/讲义/期末速成讲义#01　径向函数为什么最后只对半径求导|速成讲义 · 第 01 题]]

---

[[调和方程#分篇索引|02 · 单元索引]] · [[调和方程#^entries-radial|单元连读 · 2.1.2 尺度不变性与径向对称模型]]
