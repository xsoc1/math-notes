---
title: "测度的Cauchy变换"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "原书引理 2.5.6"
book_page: 134
exercise_range: ""
focus: "核的奇性何时允许交换积分"
---

# 11.07　测度的Cauchy变换

> [!important] 定理 · 原书引理 2.5.6 · 第 134 页
> 平面[[紧集#^fa-03-07|紧集]] $K$ 上有限复测度 $\mu$ 的 $G(w)=\int_K(w-z)^{-1}\,d\mu(z)$ 在平面上局部可积（按几乎处处定义），在 $\mathbb C\setminus K$ 上全纯，且
>
> $$
> G^{(n)}(w)=(-1)^n n!\int_K(w-z)^{-n-1}\,d\mu(z).
> $$

^fa-11-07

## 1. 核的奇性何时允许交换积分

**证明：** 若 $K\subset B(0,M)$，用 Tonelli 交换积分，再把 $w-z$ 放入半径 $R+M$ 的圆盘，得 $\int_{|w|\le R}|G(w)|\,dA(w)\le 2\pi(R+M)|\mu|(K).$ 因为核 $1/|w|$ 的径向积分中，面积元的半径因子恰好消掉奇性。这也保证定义积分几乎处处绝对收敛。

固定 $w_0\notin K$，令 $d=\operatorname{dist}(w_0,K)>0$。在 $|w-w_0|\le d/2$ 上将核按 $(w-w_0)/(w_0-z)$ 展为几何级数，通项模不超过 $2^{-n}/d$。一致收敛允许逐项积分，幂级数系数给所求导数。

在局部可积性这一步，先对非负函数 $|w-z|^{-1}$ 与正测度 $dA(w)d|\mu|(z)$ 用 [[高等概率论/结构化笔记/01_上册_测度论基础/10 乘积空间上的测度与积分/Tonelli 定理#^tonelli|Tonelli]]。固定 $z$ 后平移变量，内层积分至多为 ^use-cauchy-kernel

$$
\int_0^{2\pi}\!\int_0^{R+M}\frac1r\,r\,dr\,d\theta=2\pi(R+M).
$$

有限上界与 $z$ 无关，所以可以再对 $|\mu|$ 积分。这个估计给出几乎处处的结论，不保证每个支撑点处都能代值。 $\square$

## 2. 几何意义

在补集内，Cauchy 变换的各阶导数由相应的核积分给出。若函数及其各阶导数在一点全部为零，解析性便迫使它在该点所在的连通分支上恒为零。

## 3. 例题与解答

当 $|w|>\max_K|z|$ 时，按 $z/w$ 展开得 $G(w)=\sum_{n\ge0}w^{-n-1}\int z^n\,d\mu$；若所有矩为零，变换在无界分支上恒零。

> [!warning] 反例与条件辨析
> 单位圆上取 $d\mu=dz/(2\pi i)$。留数定理给圆外 $G=0$、圆内 $G=-1$，不能跨过支集套恒等定理。

> [!abstract] 哪些笔记用到了本条
> [[Runge逼近定理#^proof|Runge逼近定理]]

---

[[共轭空间与弱收敛导读#^fa-idx-11-07|11 · 共轭空间与弱收敛 · 返回本条]]
