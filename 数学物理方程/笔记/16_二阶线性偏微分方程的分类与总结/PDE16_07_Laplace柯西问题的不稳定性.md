---
title: "Laplace 柯西问题的不稳定性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-16]
note_type: "命题"
source_chapter: "16　二阶线性偏微分方程的分类与总结"
focus: "为什么每个频率唯一却仍然失稳"
---

# 16.07　Laplace 柯西问题的不稳定性

> [!important] 命题 16.07
> 矩形 $(0,\pi)\times(0,Y)$ 两侧零值，底边给 $u,u_y$。调和延拓在 $C^2$ 闭域解类中至多一个；对任意正整数 $m$，即使底边值固定为零，从 $C^{m-1}$ 的底边导数到顶边 $L^2$ 值仍不连续。

^pde-ill

## 1. 为什么每个频率唯一却仍然失稳

### 1.1　先证唯一

**证明：** 对差函数取[[PDE07_04_Fourier正弦系数#^pde-proj|Fourier 正弦系数]]，关于 $x$ 分部两次，侧边的函数值与正弦因子分别消去端点项。因此 $b_k''-k^2b_k=0$，且 $b_k(0)=b_k'(0)=0$。各系数为零，用[[PDE07_06_Fejér核与Fourier唯一性#^pde-fejer|Fejér 核与 Fourier 唯一性]]知差恒零。 ^use-ill-step1

### 1.2　构造小数据与大输出

取 $u_k=k^{-m-1}\sin(kx)\sinh(ky)$，两次求导分别乘 $-k^2,k^2$，故调和。底边值零，$u_y(x,0)=k^{-m}\sin(kx)$，其至 $m-1$ 阶各导数最大模至多 $1/k$。但

$$
\|u_k(\cdot,Y)\|_2=\sqrt{\pi/2}\,k^{-m-1}\sinh(kY)\longrightarrow\infty.
$$

这直接否定[[PDE12_04_Hadamard适定性#^pde-had|Hadamard 适定性]]所需的连续依赖。 $\square$ ^use-ill-step4

## 2. 几何意义

底边上看不清的细微高频误差，向上延拓后被指数放大。

## 3. 例题与解答

> [!example] 自拟例题
> 固定 $x=\pi/2$ 能用全列证明逐点发散吗？

**解：** 不能，偶数项为零。平方积分范数避免了总盯住波节的问题。

## 4. 反例与条件辨析

若改成完整的四边 Dirichlet 数据，[[PDE03_11_Dirichlet最大模稳定性#^pde-stab|Dirichlet 最大模稳定性]]给出最大模稳定性。同一方程换一组数据，结论不同。 ^use-ill-limit

> [!abstract] 在哪里用到 · 1
> [[PDE16_05_特征曲面#^use-character-limit|特征曲面 · 反例]]

---

[[00_PDE定义与定理#16　二阶线性偏微分方程的分类与总结|分篇目录 · 16]] · [[16_二阶线性偏微分方程的分类与总结#^entries-ill|单元连读 · 4. 适定性必须说清楚用什么量测误差]]
