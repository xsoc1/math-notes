---
title: "Hamilton 向量场与 Jacobi 恒等式"
date: 2026-12-12
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§B.3"
---

# Hamilton 向量场与 Jacobi 恒等式

> [!important] 定理 · 条目 B.08
> 按左输入约定，有 $[X_f,X_g]=X_{\{f,g\}}$。因此平面光滑函数对 Poisson 括号构成李代数，映射 $f\mapsto X_f$ 为李同态。

^la-ham

[[导读 · 向量场与微分算子#^index-la-ham|附录 B 向量场与微分算子 · 讲义 §B.3 原文与同节条目]]

## 1. 证明

**证明：** 记 $b=\{f,g\}$。由 [[平面上的Poisson括号#^la-poisson|Poisson 括号的定义]]、[[向量场的交换子#^la-fields|向量场的交换子公式]]，交换子的两个系数是 $-X_f(g_p)+X_g(f_p)$ 和 $X_f(g_x)-X_g(f_x)$。把 $f_xg_p-g_xf_p$ 分别对 $p,x$ 求导，用混合偏导可交换，其中
$$
-b_p=-f_{xp}g_p-f_xg_{pp}+g_{xp}f_p+g_xf_{pp},
$$

$$
b_x=f_{xx}g_p+f_xg_{px}-g_{xx}f_p-g_xf_{px},
$$
故前者为 $-b_p$、后者为 $b_x$。

将算子等式作用在任意 $u$，得到
$$
\{f,\{g,u\}\}-\{g,\{f,u\}\}=\{b,u\}.
$$
由 [[Jacobi恒等式的导子形式#^la-jac|Jacobi 恒等式的导子形式]]及括号公式给出的双线性、交错性，结论成立。 $\square$

## 2. 几何意义

固定左输入后，Poisson 括号给出作用在函数上的导子。两个这样的导子取交换子，等于先对两个生成函数取 Poisson 括号，再取相应的向量场。

## 3. 例子

取 $f=x^2/2,g=p$，则
$$
[x\partial_p,-\partial_x]=\partial_p=X_x,
$$
正合 $\{f,g\}=x$。

## 4. 反例与边界

两个 Hamilton 场可交换不表示函数括号为零。$X_x=\partial_p,X_p=-\partial_x$ 可交换，但 $\{x,p\}=1$。

[[李代数 · 五个问题|回到问题索引]]
