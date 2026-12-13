---
title: "Lévy–Khinchin 表示定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定理
source_volume: 下册
source_chapter: "第 22 章"
section: "22.2"
source_pages: "PDF 252–258"
reference: "§22.2.1 Lévy-Khinchin 表示"
sequence: 2200203
focus: "位置、连续波动与跳跃从同一个指数中分离出来。"
aliases: ["袁书下册 · Lévy–Khinchin 表示定理"]
---

# Lévy–Khinchin 表示定理

> [!note] 定理 · 22.02.03
> 实概率律无穷可分当且仅当其特征函数为 $\exp(it\gamma+\int g_t\,dG)$，其中核和有限测度见[[Lévy–Khinchin 典范参数#^canonical|典范参数]]。参数唯一。

^lk-representation

## 1. 证明

### 1.1 从卷积根提取参数

**证明：** 由 [[无穷可分分布的 Poisson 逼近#^poisson-approx|Poisson 逼近]]，若跳量律为 $H_n$，则 $G_n=nwH_n,\gamma_n=n\int h\,dH_n$，且指数在紧集一致收敛。 ^use-lk-representation-proof0-1

由[[典范参数的紧性与唯一性#^canonical-tight|紧性引理]]抽取参数收敛的子列（有限测度先抽总量收敛，再在极限总量正时归一化用[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/胎紧推出相对紧#^pro|胎紧性定理]]）。核有界连续，可传到极限。 ^use-lk-representation-proof0-2

### 1.2 用有限强度的跳逼近给定参数

反向保留零点原子，把其余部分限于 $|x|>\epsilon$。此时 $G/w$ 有限，指数分解为正态项、[[复合 Poisson 分布#^compound|复合 Poisson 项]]和实平移。 ^use-lk-representation-proof1-1

令 $\epsilon\downarrow0$ 用[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/控制收敛定理#^dct|有界收敛]]、[[Lévy 连续性定理#^continuity-cf|连续性定理]]和[[无穷可分律的无零性与封闭性#^no-zeros|封闭性]]。唯一性由同一引理及连续对数在零的取值确定。 $\square$ ^use-lk-representation-proof1-2

## 2. 几何与概率意义

特征指数分为三部分：一次项描述位置，高斯项描述连续的随机波动，积分项记录各种大小的跳跃。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若 $G=v\delta_0$，得到什么？

**解：** $q=it\gamma-vt^2/2$，即 $N(\gamma,v)$。

## 4. 反例与边界

典范测度非负是实质条件；取 $G=-\delta_0$ 得到模大于一的函数。

---

[[第 22 章 无穷可分分布#^entry-lk-representation|返回 §22.2.1 Lévy-Khinchin 表示]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 252–258。

> [!info]- 使用处 · 高等概率论下册
> - [[Lévy 测度与截断漂移#^use-jumps-proof0-1|Lévy 测度与截断漂移：推导用到典范表示]]
> - [[Kolmogorov 有限方差表示#^use-kolmogorov-form-proof0-3|Kolmogorov 有限方差表示：证明用到典范表示]]
> - [[L 族的跳测度判据#^use-levy-shape-proof0-2|L 族的跳测度判据：证明用到表示定理]]
> - [[稳定律的指数与特征函数#^use-stable-exponent-proof2-1|稳定律的指数与特征函数：证明用到典范参数唯一性]]
