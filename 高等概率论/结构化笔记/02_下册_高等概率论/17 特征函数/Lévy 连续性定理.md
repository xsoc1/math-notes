---
title: "Lévy 连续性定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch17]
note_type: 定理
source_volume: 下册
source_chapter: "第 17 章"
section: "17.3"
source_pages: "PDF 126–130"
reference: "§17.3.2 连续性定理"
sequence: 1700306
focus: "特征函数的逐点极限在原点连续，保证它仍对应概率分布。"
aliases: ["袁书下册 · Lévy 连续性定理"]
---

# Lévy 连续性定理

> [!note] 定理 · 17.03.06
> 设 $\phi_n$ 为 $\mathbb R^d$ 上概率律 $\mu_n$ 的特征函数。$\mu_n$ 弱收敛当且仅当 $\phi_n$ 逐点收敛到在原点连续的函数 $\phi$。在已有逐点收敛的前提下，原点连续性可以放宽为对每个坐标向量 $e_j$ 都有 $\phi(te_j)\to\phi(0)$（$t\to0$）。此时 $\phi$ 为极限律的特征函数，且 $\phi_n\to\phi$ 在每个紧集上一致成立。

^continuity-cf

## 1. 证明

**证明：** 若 $\mu_n\Rightarrow\mu$，以正弦和余弦为有界连续测试函数，得 $\phi_n$ 逐点收敛到 $\mu$ 的特征函数 $\phi$。由弱收敛知这族概率律胎紧。对 $R>0$，
$$
|\phi_n(u)-\phi_n(v)|
\le R\|u-v\|+2\mu_n(\{x:\|x\|>R\}).
$$
先取 $R$ 使尾概率一致小，再令 $\|u-v\|$ 足够小，得到等度连续性；令 $n\to\infty$，同一连续性估计对 $\phi$ 也成立。对紧集取有限网，在网点上用逐点收敛，再用等度连续性控制网点之间的差，即得紧集上一致收敛。

反之，在第 $j$ 个坐标上用[[特征函数截尾不等式#^cutoff|截尾不等式]]，对每个 $T>0$ 有 ^use-continuity-cf-proof0-1

$$
\mu_n(\{x:|x_j|\ge2/T\})\le
\frac1T\int_{-T}^T(1-\Re\phi_n(te_j))\,dt.
$$

固定 $T$，先由有界收敛令 $n\to\infty$，将右边的 $\phi_n$ 换为 $\phi$。因 $\phi(0)=1$，仅用沿第 $j$ 条坐标轴的连续性，便知所得积分平均在 $T\downarrow0$ 时趋于零。对有限个坐标用并集界，再为有限个前项放大盒子，得到胎紧。由[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/胎紧推出相对紧#^pro|胎紧推出相对紧]]每个子列可再取弱收敛子列，极限由[[特征函数唯一性定理#^unique-cf|唯一性]]固定。若全列不收敛，某有界连续测试函数会给出偏离的子列，矛盾。 $\square$ ^use-continuity-cf-proof0-2

## 2. 几何与概率意义

极限函数在原点连续，保证概率质量不会随着序列向无穷远处流失。这样才能把特征函数的逐点极限解释为某个概率分布的特征函数。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若极限为一呢？

**解：** 对应零点质量，故依概率趋零。

## 4. 反例与边界

均匀 $[-n,n]$ 的函数趋于零点指标，不连续，原律不胎紧。

---

[[第 17 章 特征函数#^entry-continuity-cf|返回 §17.3.2 连续性定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 126–130。

> [!info]- 使用处 · 高等概率论下册
> - [[Cramér–Wold 投影判据#^use-cramer-wold-proof0-1|Cramér–Wold 投影判据：证明用到连续性定理]]
> - [[Bochner 判别定理#^use-bochner-proof0-6|Bochner 判别定理：证明用到连续性定理]]
> - [[Lévy 独立级数等价定理#^use-levy-series-proof0-1|Lévy 独立级数等价定理：证明用到连续性定理]]
> - [[Khinchin 弱大数定律#^use-khinchin-law-proof0-2|Khinchin 弱大数定律：证明用到连续性定理]]
> - [[Lindeberg–Lévy 中心极限定理#^use-iid-clt-proof0-4|Lindeberg–Lévy 中心极限定理：证明用到连续性定理]]
> - [[经典阵列正态收敛准则#^use-array-clt-proof0-2|经典阵列正态收敛准则：证明用到连续性定理]]
> - [[无穷可分律的无零性与封闭性#^use-no-zeros-proof0-5|无穷可分律的无零性与封闭性：证明用到连续性定理]]
> - [[无穷可分分布的 Poisson 逼近#^use-poisson-approx-proof0-2|无穷可分分布的 Poisson 逼近：证明用到连续性定理]]
> - [[Lévy–Khinchin 表示定理#^use-lk-representation-proof1-2|Lévy–Khinchin 表示定理：证明用到连续性定理]]
> - [[典范参数的收敛定理#^use-canonical-limit-proof0-1|典范参数的收敛定理：证明用到连续性定理]]
> - [[方差测度收敛与方差损失#^use-variance-limit-proof0-1|方差测度收敛与方差损失：证明用到连续性定理]]
> - [[中心化有界方差阵列的极限#^use-centered-limit-proof0-1|中心化有界方差阵列的极限：证明用到连续性定理]]
> - [[无穷小阵列#^use-infinitesimal-proof0-1|无穷小阵列：推导用到连续性定理]]
> - [[无穷小独立和的普遍极限定理#^use-universal-limit-proof0-1|无穷小独立和的普遍极限定理：证明用到连续性定理]]
> - [[L 族的自分解刻画#^use-selfdecomposition-proof0-1|L 族的自分解刻画：证明用到连续性定理]]
