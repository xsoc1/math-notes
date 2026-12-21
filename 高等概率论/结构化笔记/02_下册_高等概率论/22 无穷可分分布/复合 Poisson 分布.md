---
title: "复合 Poisson 分布"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定义
source_volume: 下册
source_chapter: "第 22 章"
section: "22.1"
source_pages: "PDF 249–252"
reference: "§22.1.3 无穷可分分布的构造定理"
sequence: 2200103
focus: "强度决定发生多少次，跳量律决定每次走多远。"
aliases: ["袁书下册 · 复合 Poisson 分布"]
---

# 复合 Poisson 分布

> [!note] 定义 · 22.01.03
> 令 $N\sim\operatorname{Pois}(\lambda)$（$\lambda\ge0$）与整列独立同分布的跳量 $J_i\sim H$ 相互独立。空和取零，$Z=\sum_{i=1}^N J_i$ 的律称为复合 Poisson 律。

^compound

## 1. 判定与推导

给定 $N=k$ 后由%%依据%%[[特征函数的乘法与缩放#^product-cf|乘法公式]]得 $\theta(t)^k$，其中 $\theta$ 为跳量特征函数。按 Poisson 权重求和，即把 $\theta(t)$ 代入 ^use-compound-proof0-1

$$
\sum_{k\ge0}e^{-\lambda}\lambda^k z^k/k!=e^{\lambda(z-1)},
$$

得

$$
\phi_Z(t)=\exp\{\lambda(\theta(t)-1)\}.
$$

强度除以 $n$ 就给出%%依据%%[[无穷可分分布#^divisible|卷积根]]。 ^use-compound-proof0-5

## 2. 几何与概率意义

先按 Poisson 分布决定跳跃次数，再把相互独立且同分布的跳跃量相加。强度控制次数的分布，跳跃分布控制每次增量。原书定义 22.8 的“Poisson 型”指 $\alpha+\beta N$ 的特征函数，其中 $\alpha,\beta\in\mathbb R$，对应固定跳幅 $\beta$ 再加常数平移。复合 Poisson 和则允许一般的跳量分布。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取正负一等概率，特征函数是什么？

**解：** 跳量函数为 $\cos t$，故答案是 $e^{\lambda(\cos t-1)}$。

## 4. 反例与边界

令跳量独立等概率取正负一；另取独立 Poisson$(1)$ 变量 $M$，当 $M=0$ 且第一跳为正时令 $N=1$，当 $M=1$ 且第一跳为负时令 $N=0$，其余取 $N=M$。

这两种改动的概率各为 $e^{-1}/2$，故计数的边缘分布不变。两种情形下跳量和都比原来多一，因而均值由零变为 $e^{-1}$，说明计数和跳量的独立性不可删。

---

[[第 22 章 无穷可分分布#^entry-compound|返回 §22.1.3 无穷可分分布的构造定理]] · [[下册问题索引#8. 为什么每项都很小，和却可能服从 Poisson 律？|问题 8]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 249–252。

> [!info]- 使用处 · 高等概率论下册
> - [[无穷可分分布的 Poisson 逼近#^poisson-approx|无穷可分分布的 Poisson 逼近：陈述用到复合 Poisson 律]]
> - [[Lévy–Khinchin 表示定理#^use-lk-representation-proof1-1|Lévy–Khinchin 表示定理：证明用到复合 Poisson 项]]
> - [[无穷小和的 Poisson 替代#^replacement|无穷小和的 Poisson 替代：陈述用到复合 Poisson 变量]]
> - [[无穷小阵列的 Poisson 收敛准则#^use-poisson-test-proof0-1|无穷小阵列的 Poisson 收敛准则：证明用到Poisson 指数]]
