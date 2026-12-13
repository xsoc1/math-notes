---
title: "无穷小和的 Poisson 替代"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch23]
note_type: 定理
source_volume: 下册
source_chapter: "第 23 章"
section: "23.3"
source_pages: "PDF 281–288"
reference: "§23.3.2 几个引理"
sequence: 2300303
focus: "随机改变每一小项的出现次数，累积误差仅为二阶。"
aliases: ["袁书下册 · 无穷小和的 Poisson 替代"]
---

# 无穷小和的 Poisson 替代

> [!note] 定理 · 23.03.03
> 设阵列行独立且无穷小，$S_n=\sum_k X_{nk}$，$c_n$ 为实常数。沿用[[截断中心与对称差的控制#^truncated-center|截断中心]]$a_{nk},Y_{nk}$，记 $q_{nk}=Ew(Y_{nk})$。若 $S_n-c_n$ 弱收敛，则 $\sum_k q_{nk}$ 有界。只要此和有界，就可把每个 $Y_{nk}$ 替成以其律为跳量、强度一的独立[[复合 Poisson 分布#^compound|复合 Poisson 变量]]，行和特征函数之差局部一致趋零。

^replacement

## 1. 证明

**证明：** 收敛时在某个 $[-T,T]$ 上，充分大行的乘积模大于一半（胎紧截尾得原点等度连续）。故 $\sum_k(1-|\phi_{nk}|^2)\le\log4$。

对[[独立副本与对称化#^symmetrize|独立副本差]]用[[特征函数的积分与截断二阶矩#^frequency-window|频带积分]]并求和，再用截断中心界得所需有界性。另一方面 $\max q_{nk}\to0$。由 $|Eh(Y)|\le C Ew(Y)$ 与典范核有界性，$|\phi_Y-1|\le C_T Ew(Y)$。 ^use-replacement-proof0-2

如[[方差测度的对数逼近#^log-expansion|对数展开]]所示，总余项为 $O_T(\max q_{nk}\sum q_{nk})$，趋零。保留确定平移不动即得。 $\square$ ^use-replacement-proof0-3

## 2. 几何与概率意义

把每一项出现的次数从一次改成独立的 Poisson 次数。要比较两种和的分布，还要核对这种替换带来的中心偏移。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 单项以概率 $1/n$ 跳二，取 $n$ 项，替代后总跳数怎样分布？

**解：** 单项指数 $(e^{2it}-1)/n$，总跳数是 Poisson$(1)$。

## 4. 反例与边界

单个公平符号不满足无穷小条件；替代后零点已有正概率。

---

[[第 23 章 普遍极限问题#^entry-replacement|返回 §23.3.2 几个引理]] · [[下册问题索引#8. 为什么每项都很小，和却可能服从 Poisson 律？|问题 8]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 281–288。

> [!info]- 使用处 · 高等概率论下册
> - [[无穷小独立和的普遍极限定理#^use-universal-limit-proof0-1|无穷小独立和的普遍极限定理：证明用到Poisson 替代]]
> - [[无穷小阵列的中心收敛准则#^use-central-test-proof0-1|无穷小阵列的中心收敛准则：证明用到Poisson 替代]]
