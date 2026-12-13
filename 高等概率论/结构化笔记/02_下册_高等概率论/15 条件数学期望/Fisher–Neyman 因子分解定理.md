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
focus: "固定统计量后，正似然样本之间的似然比不再依赖参数。"
aliases: ["袁书下册 · Fisher–Neyman 因子分解定理"]
---

# Fisher–Neyman 因子分解定理

> [!note] 定理 · 15.05.03
> 在 $\sigma$ 有限测度 $\mu$ 支配的模型中，$T$ 充分当且仅当存在非负可测 $h,g_\theta$ 使 $p_\theta=h\,g_\theta(T)$ 对各 $\theta$ 分别 $\mu$ 几乎处处成立。

^factorization

## 1. 证明

**证明：** 取[[可列混合支配引理#^domination|混合支配概率]]$Q$。若[[充分统计量#^sufficient|充分]]，公共条件版本对 $Q$ 也成立。在 $\sigma(T)$ 上取 $P_\theta$ 对 $Q$ 的密度 $r_\theta$。 ^use-factorization-proof0-1

对每个 $A$ 将公共版本先按 $P_\theta$ 后改按 $r_\theta dQ$ 积分，得 $P_\theta(A)=\int_A r_\theta dQ$。

用[[高等概率论/结构化笔记/01_上册_测度论基础/05 可测映射与随机变量/Doob–Dynkin 因子分解#^doob|因子分解]]并取 $h=dQ/d\mu$。反之混合密度为 $h\sum c_jg_j(T)$，故 $dP_\theta/dQ$ 是 $T$ 的函数（分母零处置零）。 ^use-factorization-proof0-3

用[[条件期望提出已知因子#^known-factor|提出已知因子]]在每个可见集上检验，$Q$ 下的条件版本对各参数均有效。 $\square$ ^use-factorization-proof0-4

## 2. 几何与概率意义

在统计量 $T$ 取值相同的样本点上，似然中的参数因子相同。比较两个正似然值的比值时，这个因子恰好约去。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 独立尺度 $\theta$ 指数样本为何总和充分？

**解：** 密度为正象限指标乘 $\theta^{-n}e^{-\sum x_i/\theta}$。

## 4. 反例与边界

均匀 $(0,\theta)$ 的支撑指标含参数，不能当成公共因子丢掉；此时最大值充分。

---

[[第 15 章 条件数学期望#^entry-factorization|返回 §15.5.2 因子分解定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 89–95。
