---
title: "Harnack 不等式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定理"
source_chapter: "04　格林函数"
focus: "怎样把一点的正值传到紧集"
---

# 04.13　Harnack 不等式

> [!important] 定理 04.13
> 设 $u\ge0$ 在连通开集 $\Omega$ 上调和。每个非空紧集 $K\subset\Omega$ 都存在只依赖于 $K,\Omega$ 的 $C$，使 $\max_K u\le C\min_K u$。

^pde-har

## 1. 怎样把一点的正值传到紧集

### 1.1　先比较相邻两点

**证明：** 若 $\overline B_{3r}(p)\subset\Omega,\ |q-p|<r$，则 $B_r(q)\subset B_{2r}(p)$。由[[球体平均值公式#^pde-ball|球体平均值公式]]和非负性，$u(q)\le2^nu(p)$。又 $B_r(p)\subset B_{2r}(q)$，交换角色得反向估计。 ^use-har-step1

### 1.2　固定路径再覆盖

固定 $p_0\in K$。能用域内折线连接到它的点集相对开，补集也相对开，故为全域。对每个 $p\in K$ 取一条这样的折线。折线紧，可选 $r>0$ 使沿线所有三倍闭球都在域内。按步长小于 $r$ 有限分割，逐次相乘，最后再走一步，便在 $B_r(p)$ 上得到与 $u(p_0)$ 的双向比较。

有限个这样的球覆盖 $K$。取各链常数的最大值 $A$，有 $\max_Ku\le A u(p_0)\le A^2\min_Ku$。 $\square$

## 2. 几何意义

相邻小球上的平均值可以用球的体积比相互估计。沿有限条相交球链逐次比较，就得到紧集内各点函数值之间的统一估计。

## 3. 例题与解答

> [!example] 自拟例题
> 非负调和函数若在一点为零呢？

**解：** 将零点与任意另一点组成紧集，最小值为零，故另一点也为零。

## 4. 反例与条件辨析

单位球上 $1+x_1>0$，全域下确界为零而上确界为二，不能用同一常数一直比较到边界。

> [!abstract] 在哪里用到 · 1
> [[Harnack第二定理#^use-hsecond-step1|Harnack 第二定理 · 证明]]

---

[[格林函数#调和函数的性质|04 · 调和函数的性质]] · [[格林函数#^entries-har|单元连读 · 4.3.2 Harnack 不等式]]
