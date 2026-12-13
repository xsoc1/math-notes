---
title: "标准商中的 Serre 关系"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§13.4 · 命题 13.4"
---

# 标准商中的 Serre 关系

> [!important] 定理 · 条目 13.05
> 设 $A$ 为[[广义Cartan矩阵#^la-gcm|广义 Cartan 矩阵]]。对 $i\ne j$，在 $\mathfrak{g}(A)$ 中有
> $$
> (\operatorname{ad} e_i)^{1-a_{ij}}e_j=(\operatorname{ad} f_i)^{1-a_{ij}}f_j=0.
> $$

^la-serre

原文：[[李代数入门整合讲义#^prop-serre-in-standard|命题 13.4]]　·　[[导读 · 导出代数的方向#^index-la-serre|§13 导出代数的方向 · 同节条目]]

## 1. 证明

**证明：** 设 $u_m=(\operatorname{ad} e_i)^me_j$，$a=a_{ij}$。由[[括号使权相加#^la-sum|权相加规则]]，$[h_i,u_m]=(2m+a)u_m$。由 [[Jacobi恒等式的导子形式#^la-jac|Jacobi 恒等式的导子形式]]，
$$
[f_i,u_{m+1}]=-(2m+a)u_m+[e_i,[f_i,u_m]].
$$
从 $[f_i,e_j]=0$ 归纳得 $[f_i,u_m]=-m(a+m-1)u_{m-1}$（$m\ge1$）。

令 $N=1-a$，系数为零。其余 $f_k$ 与 $e_i$ 交换，仅 $k=j$ 还要检查 $-(\operatorname{ad} e_i)^Nh_j$。若 $N\ge2$，第一次得到 $e_i$ 的倍数，第二次为零；若 $N=1$，由[[广义Cartan矩阵#^la-gcm|广义 Cartan 矩阵]]，$a_{ji}=0$。于是[[正负部的降权与升权检测#^la-detect|升降权检测引理]]给出 $u_N=0$。由 [[Chevalley对合#^la-omega|Chevalley 对合]]得负部关系。 $\square$ ^proof

## 2. 几何意义

固定 $i\ne j$，从 $e_j$ 出发反复施加 $\operatorname{ad}e_i$，每次都使权增加 $\alpha_i$。Serre 关系给出经过多少次作用后结果必为零。

## 3. 例子

$a_{ij}=-1$ 时，第二次作用为零，如 $[E_{12},[E_{12},E_{23}]]=0$。

## 4. 反例与边界

指数不能统一换成二。[[二阶仿射标准商的回路实现#^la-aff|仿射回路模型]]中 $[E,[E,Fz]]=-2Ez\ne0$，要到第三次才为零。

> [!info] 在哪些地方用到
> [[A型的Chevalley生成元#^la-chev|A 型的 Chevalley 生成元]]
