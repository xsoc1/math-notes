---
title: "Poincaré不等式"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-06
note_type: theorem
source_section: "§1.6"
reference: "对照原书 §1.6"
book_page: 57
exercise_range: "2.3.14"
focus: "低阶导数如何逐次受最高阶导数控制"
---

# 06.08　Poincaré不等式

> [!important] 定理 · 对照原书 §1.6 · 第 57 页
> 设 $\Omega\subset\mathbb R^n$ 为有界开集，$m\ge1$ 为整数。记 $C_0^m(\Omega)$ 为在边界某邻域内为零的 $C^m(\overline\Omega)$ 函数全体。对任意 $u\in C_0^m(\Omega)$，特别是对 $u\in C_c^\infty(\Omega)$，有
>
> $$
> \sum_{|\alpha|<m}\|D^\alpha u\|_2^2\le C_{\Omega,m}\sum_{|\alpha|=m}\|D^\alpha u\|_2^2.
> $$

^fa-06-08

## 1. 低阶导数如何逐次受最高阶导数控制

**证明：** 取边长 $L$ 的立方体包含 $\overline\Omega$ 于其内部。因 $u$ 在边界附近恒为零，其零延拓仍为 $C^m$ 函数。从第一坐标的左端积分，用 [[Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz不等式]]得 $|u(t,x')|^2\le L\int|\partial_1u(s,x')|^2ds$。积分得 $\|u\|_2\le L\|\partial_1u\|_2$。对每个低阶导数重复此步直到阶数 $m$，再平方求和。 ^proof

若 $|\alpha|=j<m$，则 $D^\alpha u$ 仍有紧支撑且属于 $C^{m-j}$，可以依次对它和它的前 $m-j-1$ 阶第一坐标导数使用刚得的不等式，得到

$$
\|D^\alpha u\|_2\le L^{m-j}\|D^{\alpha+(m-j)e_1}u\|_2.
$$

右端总阶数为 $m$。低阶[[数学物理方程/结构化笔记/01_绪论/多重指标#^pde-multi|多重指标]]只有有限个，因而平方求和出现的常数与 $u$ 无关。 $\square$ ^use-poincare-indices

## 2. 几何意义

零边界条件固定了积分常数。沿直线对方向导数积分，就可以用导数估计函数本身。

## 3. 例题与解答

对 $u\in C_c^1(0,1)$，直接在长为 $1$ 的区间上从左端积分，有 $\int|u|^2\le\int|u'|^2$。在[[零边界能量空间#^fa-06-09|零边界能量空间]]中取光滑紧支撑逼近列，函数及一阶导数分别在二范数下收敛，故不等式可传到极限。 ^example

> [!warning] 反例与条件辨析
> 若放开零边界又不扣均值，常数一的梯度为零，函数却非零。

**对应习题**　[[泛函分析讲义上册习题册#2.3.14|2.3.14]]

> [!abstract] 哪些笔记用到了本条
> [[Sobolev空间的完备化定义#^counterexample|Sobolev空间的完备化定义]] · [[零边界能量空间#^argument|零边界能量空间]] · [[Poisson方程的弱解#^proof-bound|Poisson方程的弱解]]

---

[[Hilbert空间与正交方法导读#^fa-idx-06-08|06 · Hilbert空间与正交方法 · 返回本条]]
