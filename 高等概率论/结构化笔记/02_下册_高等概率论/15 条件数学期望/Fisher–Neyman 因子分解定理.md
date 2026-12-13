---
title: "Fisher–Neyman 因子分解定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch15]
note_type: 定理
source_volume: 下册
source_chapter: "第 15 章"
section: "15.5"
source_pages: "PDF 89–95"
reference: "§15.5.2 因子分解定理"
sequence: 1500503
focus: "取分解给出的密度版本后，统计量相同的两点间，正且有限的似然之比不依赖参数。"
aliases: ["袁书下册 · Fisher–Neyman 因子分解定理"]
---

# Fisher–Neyman 因子分解定理

> [!note] 定理 · 15.05.03
> 在 $\sigma$ 有限测度 $\mu$ 支配的模型中，$T$ 充分当且仅当存在非负可测 $h,g_\theta$ 使 $p_\theta=h\,g_\theta(T)$ 对各 $\theta$ 分别 $\mu$ 几乎处处成立。

^factorization

## 1. 证明

**证明：** 取[[可列混合支配引理#^domination|混合支配概率]] $Q=\sum_j c_jP_{\theta_j}$。若 $T$ [[充分统计量#^sufficient|充分]]，公共条件版本对 $Q$ 也成立。在 $\sigma(T)$ 上取 $P_\theta$ 对 $Q$ 的密度 $r_\theta$。 ^use-factorization-proof0-1

对每个样本事件 $A$，记其公共条件概率为 $u_A$。因 $u_A$ 和 $r_\theta$ 都是 $\sigma(T)$ 可测的，
$$
P_\theta(A)=\int u_A\,dP_\theta
=\int u_A r_\theta\,dQ
=\int_A r_\theta\,dQ.
$$
最后一步将 $Q$ 下的条件概率检验等式从示性函数推广到非负可测权 $r_\theta$。因此 $r_\theta$ 也是整个样本 $\sigma$ 代数上 $P_\theta$ 对 $Q$ 的密度。

用[[高等概率论/结构化笔记/01_上册_测度论基础/05 可测映射与随机变量/Doob–Dynkin 因子分解#^doob|因子分解]]写 $r_\theta=g_\theta(T)$，再取 $h=dQ/d\mu$，即得所求分解。反之，混合密度为 $h\sum_j c_jg_{\theta_j}(T)$，因而在 $Q$ 几乎处处，$dP_\theta/dQ=g_\theta(T)/\sum_j c_jg_{\theta_j}(T)$，是 $T$ 的函数（分母为零或无穷处置零）。 ^use-factorization-proof0-3

令 $v_A=Q(A\mid T)$，$w_\theta=dP_\theta/dQ$。因 $w_\theta$ 是 $\sigma(T)$ 可测的，对任意 $B\in\sigma(T)$，用[[条件期望提出已知因子#^known-factor|提出已知因子]]得 $\int_B v_A\,dP_\theta=\int_B w_\theta v_A\,dQ=\int_B w_\theta\mathbf1_A\,dQ=P_\theta(A\cap B)$。故 $v_A$ 对各参数均有效。 $\square$ ^use-factorization-proof0-4

## 2. 几何与概率意义

取分解给出的密度版本后，若 $T(x)=T(y)$ 且两处的似然均正而有限，则 $p_\theta(x)/p_\theta(y)=h(x)/h(y)$。这一逐点解释依赖于版本：例如各参数下样本都均匀分布于 $(0,1)$，$T$ 为常数。仅把某一参数的密度在 $1/2$ 处从 $1$ 改成 $2$，就改变了这一点与其他点的似然之比，却不改变充分性。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立尺度 $\theta$ 指数样本为何总和充分？

**解：** 密度为正象限指标乘 $\theta^{-n}e^{-\sum x_i/\theta}$。

## 4. 反例与边界

均匀 $(0,\theta)$ 的支撑指标含参数，不能当成公共因子丢掉；此时最大值充分。

---

[[第 15 章 条件数学期望#^entry-factorization|返回 §15.5.2 因子分解定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 89–95。
