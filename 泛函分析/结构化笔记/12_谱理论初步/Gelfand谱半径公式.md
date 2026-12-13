---
title: "Gelfand谱半径公式"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-12
note_type: theorem
source_section: "§2.6"
reference: "原书定理 2.6.12"
book_page: 161
exercise_range: ""
focus: "怎样把大圆上的展开变成谱附近的估计"
---

# 12.14　Gelfand谱半径公式

> [!important] 原书定理 2.6.12 · 第 161 页
> 非零复 Banach 空间上 $A\in L(X)$ 满足
>
> $$
> r(A)=\lim_{n\to\infty}\|A^n\|^{1/n}=\inf_{n\ge1}\|A^n\|^{1/n}.
> $$

^fa-12-14

## 1. 怎样把大圆上的展开变成谱附近的估计

**证明：** 记 $a_n=\|A^n\|^{1/n}$。先求每个 $a_n$ 的下界，再对整列取上极限。

### 1.1　利用多项式分解得到下界

若 $\lambda\in\sigma(A)$，则

$$
\lambda^nI-A^n=(\lambda I-A)\sum_{j=0}^{n-1}\lambda^{n-1-j}A^j.
$$

两因子可交换。若可交换的乘积 $BC=CB$ 可逆，记逆为 $D$，则 $B(CD)=I$ 且 $(DC)B=I$，所以 $B$ 可逆。应用于上式就会与 $\lambda\in\sigma(A)$ 矛盾。故 $\lambda^n\in\sigma(A^n)$，由[[有界算子的谱非空紧#^fa-12-12|有界算子的谱非空紧]]得 $r(A)\le a_n$。 ^proof-contradiction

### 1.2　从预解式中提取幂次

固定 $s>r(A)$，取 $R>\max(s,\|A\|)$。在 $|\lambda|=R$ 上由 [[Neumann级数#^fa-12-08|Neumann级数]]有一致收敛的展开 $R_\lambda=\sum_{k\ge0}A^k/\lambda^{k+1}$。对单位球中的 $x,f$，将 $f(R_\lambda x)$ 乘以 $\lambda^n$ 后逐项积分，只有 $k=n$ 项留下。圆环 $s\le|\lambda|\le R$ 不含谱点，故由[[预解式的解析性#^fa-12-11|预解式的解析性]]与 Cauchy 定理可把积分曲线移到内圆： ^proof

$$
f(A^nx)=\frac1{2\pi i}\int_{|\lambda|=s}\lambda^n f(R_\lambda x)\,d\lambda.
$$

令 $M_s=\max_{|\lambda|=s}\|R_\lambda\|$，它由连续性有限。估计圆周长度并用[[范数的对偶刻画#^fa-10-05|范数的对偶刻画]]，得 $\|A^n\|\le s^{n+1}M_s$。先固定 $s$ 开 $n$ 次方并取上极限，得 $\limsup a_n\le s$；再令 $s\downarrow r(A)$。结合 ^proof-estimate

$$
r(A)\le\inf_n a_n\le\liminf_n a_n\le\limsup_n a_n
$$

即得两个等号。 $\square$

## 2. 几何意义

谱半径描述算子迭代时范数的渐近指数增长率。有限次迭代的放大倍数不能单独决定这一增长率。

## 3. 例题与解答

若 $r(A)<1$，取 $r(A)<q<1$，则充分大时 $\|A^n\|\le q^n$，故 $\sum A^n$ 收敛并给出 $(I-A)^{-1}$，无需 $\|A\|<1$。

> [!warning] 反例与条件辨析
> 不能删去 $n$ 次根。$A=2I$ 时 $\|A^n\|=2^n\to\infty$，而谱半径为二。

---

[[谱理论初步导读#^fa-idx-12-14|12 · 谱理论初步 · 返回本条]]
