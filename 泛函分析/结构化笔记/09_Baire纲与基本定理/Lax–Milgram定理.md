---
title: "Lax–Milgram定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-09
note_type: theorem
source_section: "§2.3"
reference: "原书定理 2.3.17"
book_page: 102
exercise_range: "2.3.3、2.3.13、2.3.14"
focus: "下界如何依次给出单射、闭值域和满射"
---

# 09.18　Lax–Milgram定理

> [!important] 原书定理 2.3.17 · 第 102 页
> 设 $a$ 是 Hilbert 空间上的有界半双线性型且 $|a(x,x)|\ge\delta\|x\|^2$，$\delta>0$。则由[[半双线性型的算子表示#^fa-08-02|半双线性型的算子表示]]得到的 $A$（约定 $a(x,y)=(x,Ay)$）可逆，且 $\|A^{-1}\|\le 1/\delta$。因此每个 $f\in H^*$ 唯一确定 $y$ 使 $a(x,y)=f(x)$ 对所有 $x$ 成立，且 $\|y\|\le\|f\|/\delta$。

^fa-09-18

## 1. 下界如何依次给出单射、闭值域和满射

**证明：** 由[[半双线性型的算子表示#^fa-08-02|半双线性型的算子表示]]写 $a(x,y)=(x,Ay)$，由 [[Hilbert空间的Riesz表示#^fa-08-01|Hilbert空间的Riesz表示]]写 $f(x)=(x,y_f)$。于是 $a(x,y)=f(x)$ 对所有 $x$ 成立等价于 $Ay=y_f$；由于可取 $x=Ay-y_f$，这个等价是双向的。 ^proof

### 1.1　强制性给出范数下界

由 [[Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz不等式]]，对任意 $u\in H$ 有 ^proof-bound

$$
\delta\|u\|^2\le |(u,Au)|\le\|u\|\|Au\|.
$$

当 $u\ne0$ 时约去 $\|u\|$，零向量时直接成立，故 $\|Au\|\ge\delta\|u\|$。特别地 $N(A)=\{0\}$。

### 1.2　先证值域闭，再证值域稠密

设 $Au_n\to z$。则 $\|u_n-u_m\|\le\delta^{-1}\|Au_n-Au_m\|$，故 $(u_n)$ 为基本列，在 $H$ 中收敛于 $u$。由于 $A$ 连续，$z=Au$，故 $R(A)$ 闭。

若 $w\in R(A)^\perp$，特别有 $(w,Aw)=0$。再用原假设 $\delta\|w\|^2\le |(w,Aw)|$ 得 $w=0$。由于值域已经闭，由[[正交分解定理#^fa-06-24|正交分解定理]]有 $H=R(A)\oplus R(A)^\perp=R(A)$。 ^proof-orthogonality

### 1.3　解的稳定估计

对 $u=A^{-1}z$ 应用下界，得 $\|A^{-1}z\|\le\delta^{-1}\|z\|$。取 $z=y_f$，由等范性得 $\|y\|\le\delta^{-1}\|f\|$。将 $f$ 换成两个右端之差，可得解之差的同一估计。 $\square$

## 2. 几何意义

代表算子的范数下界保证它是单射且值域闭。再对值域的正交补使用强制性，就能证明值域是整个空间。

## 3. 例题与解答

实 $H^1$ 上 $a(u,v)=\int(\nabla u\cdot\nabla v+\alpha uv)$，$0<\alpha_0\le\alpha\in L^\infty$。由 Cauchy–Schwarz 有界，且 $a(v,v)\ge\min(1,\alpha_0)\|v\|_{H^1}^2$。右端 $\int fv$ 由 $\|f\|_2\|v\|_{H^1}$ 控制，对称性允许交换两槽，故有唯一弱解。

> [!warning] 反例与条件辨析
> $\ell^2$ 右移保长度却缺首方向。仅用 $\|Ax\|\ge\delta\|x\|$ 不能推出满射。

**对应习题**　[[泛函分析讲义上册习题册#2.3.3|2.3.3]] · [[泛函分析讲义上册习题册#2.3.13|2.3.13]] · [[泛函分析讲义上册习题册#2.3.14|2.3.14]]

---

[[Baire纲与基本定理导读#^fa-idx-09-18|09 · Baire纲与基本定理 · 返回本条]]
