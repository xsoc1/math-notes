---
title: "用Hilbert空间证明Radon–Nikodym定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-08
note_type: theorem
source_section: "§2.2"
reference: "补充应用 · 由 §2.2 的表示定理推导"
exercise_range: ""
focus: "怎样选择测度使积分成为有界泛函"
---

# 08.06　用Hilbert空间证明Radon–Nikodym定理

> [!important] 定理 · 补充应用 · 由 §2.2 的表示定理推导
> 设 $\mu,\nu$ 为同一可测空间 $(\Omega,\mathcal A)$ 上的有限正测度，且 $\nu\ll\mu$，即 $\mu(E)=0$ 总推出 $\nu(E)=0$。则存在非负函数 $g\in L^1(\mu)$，使对每个 $E\in\mathcal A$ 都有
>
> $$
> \nu(E)=\int_E g\,d\mu.
> $$
>
> 这样的 $g$ 在 $\mu$ 几乎处处相等的意义下唯一。

^fa-08-06

## 1. 怎样选择测度使积分成为有界泛函

**证明：** 直接在 $L^2(\mu)$ 上积分未必能得到有界泛函。改取有限测度 $\lambda=\mu+\nu$，使 $\nu\le\lambda$。

### 1.1　先求相对于较大测度的密度

在实 $L^2(\lambda)$ 中定义 $F(u)=\int u\,d\nu$。因 $\nu\le\lambda$，改变 $\lambda$ 零集上的取值不影响积分。由 [[Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz不等式]]， ^proof-bound

$$
|F(u)|\le\sqrt{\nu(\Omega)}\,\|u\|_{L^2(\nu)}\le\sqrt{\nu(\Omega)}\,\|u\|_{L^2(\lambda)}.
$$

由 [[Hilbert空间的Riesz表示#^fa-08-01|Hilbert空间的Riesz表示]]取表示元 $h$。由于 $\lambda$ 有限，可用每个 $1_E$ 测试，得 $\nu(E)=\int_E h\,d\lambda$ 和 $\mu(E)=\int_E(1-h)\,d\lambda$。分别取 $\{h<0\}$、$\{h>1\}$，由两测度非负知 $0\le h\le1$ 几乎处处。 ^proof

### 1.2　解释为何可以除以一减去密度

在 $A=\{h=1\}$ 上，$\mu(A)=0$。此时才用[[高等概率论/结构化笔记/01_上册_测度论基础/08 符号测度与Radon-Nikodym定理/绝对连续性#^ac|绝对连续性]] $\nu\ll\mu$ 得 $\nu(A)=0$，因而 $\lambda(A)=0$。在 $h<1$ 处定义 $g=h/(1-h)$，其余处置零。由示性函数先推到非负简单函数，再用[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/单调收敛定理#^levi|单调收敛]]，可在积分中以 $(1-h)d\lambda$ 代替 $d\mu$。故 ^use-rn-density

$$
\int_Eg\,d\mu=\int_Eg(1-h)\,d\lambda=\nu(E).
$$

取 $E=\Omega$ 即知 $g$ 可积。若还存在密度 $g'$，分别在 $\{g>g'\}$ 和 $\{g<g'\}$ 上比较积分，即知二者几乎处处相等。有限符号、复测度可对实虚部的%%旁引%%[[高等概率论/结构化笔记/01_上册_测度论基础/08 符号测度与Radon-Nikodym定理/Jordan 分解定理#^jordan|正负变差]]分别应用。 $\square$ ^use-rn-signed

## 2. 几何意义

先对两个测度的和取密度，所得密度介于零与一之间。再利用两个密度之间的比例求出所需的 Radon–Nikodym 导数。

## 3. 例题与解答

$[0,1]$ 上 $d\nu=2t\,dt$、$d\mu=dt$，则 $h=2t/(1+2t)$，代回 $h/(1-h)=2t$。

> [!warning] 反例与条件辨析
> 零点 Dirac 测度对 Lebesgue 测度不绝对连续。对单点集合积分总为零，不能给出点质量一。

> [!abstract] 哪些笔记用到了本条
> [[Lp空间的共轭空间#^proof|Lp空间的共轭空间]]
>
> 高等概率论：[[高等概率论/结构化笔记/01_上册_测度论基础/08 符号测度与Radon-Nikodym定理/Radon–Nikodym 定理#^use-rn-pieces|Radon–Nikodym 定理：逐片构造密度]]

---

[[Riesz表示与变分问题导读#^fa-idx-08-06|08 · Riesz表示与变分问题 · 返回本条]]
