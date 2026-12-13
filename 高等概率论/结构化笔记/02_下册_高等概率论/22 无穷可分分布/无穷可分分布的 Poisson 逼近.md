---
title: "无穷可分分布的 Poisson 逼近"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定理
source_volume: 下册
source_chapter: "第 22 章"
section: "22.1"
source_pages: "PDF 249–252"
reference: "§22.1.3 无穷可分分布的构造定理"
sequence: 2200104
focus: "用随机项数的独立和逼近固定项数的独立和。"
aliases: ["袁书下册 · 无穷可分分布的 Poisson 逼近"]
---

# 无穷可分分布的 Poisson 逼近

> [!note] 定理 · 22.01.04
> 实概率律无穷可分当且仅当它是[[复合 Poisson 分布#^compound|复合 Poisson 律]]的弱极限。

^poisson-approx

## 1. 证明

**证明：** 逆向由[[无穷可分律的无零性与封闭性#^no-zeros|封闭性]]。正向令 $q$ 为从零值开始的连续对数，在每个紧区间分段选取辐角再拼接。任一 $n$ 次卷积根的特征函数与 $e^{q/n}$ 之比连续、只取 $n$ 次单位根且在零点为一，故其特征函数为 $e^{q/n}$。以该根的分布为跳量律，强度取 $n$。 ^use-poisson-approx-proof0-1

因 $n(e^{q/n}-1)\to q$ 在每个紧区间上一致成立，由[[Lévy 连续性定理#^continuity-cf|连续性定理]]即得弱收敛。 $\square$ ^use-poisson-approx-proof0-2

## 2. 几何与概率意义

把固定的求和项数换成均值相同的 Poisson 随机数，就得到复合 Poisson 分布。随着每一项的影响变小，两种和的分布逐渐接近。

原书定理 22.9 用有限个 Poisson 型特征函数的乘积逼近。对上述第 $n$ 个跳量律，先选取包含原点的有界区间使区间外概率小于 $1/(4n^2)$，将区间外的质量移至零，再将区间内的点移到有限网格上，移动距离不超过 $1/(2n^3)$。由 $|e^{itx}-e^{ity}|\le\min(2,|t||x-y|)$，在 $|t|\le n$ 上跳量特征函数的误差至多为 $1/n^2$，乘以强度 $n$ 后指数误差仍趋零。若所得离散律为 $\sum_j p_j\delta_{x_j}$，相应的复合 Poisson 特征函数即 $\prod_j\exp\{np_j(e^{itx_j}-1)\}$。反过来，每个 Poisson 型律均无穷可分，有限卷积及其弱极限仍无穷可分。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 怎样逼近常数 $a$？

**解：** 跳量取 $a/n$，则和的均值为 $a$、方差为 $a^2/n$。

## 4. 反例与边界

不能要求每次都精确表示。有限强度在无跳时留下原子，非退化正态律没有原子。

---

[[第 22 章 无穷可分分布#^entry-poisson-approx|返回 §22.1.3 无穷可分分布的构造定理]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 249–252。

> [!info]- 使用处 · 高等概率论下册
> - [[Lévy–Khinchin 表示定理#^use-lk-representation-proof0-1|Lévy–Khinchin 表示定理：证明用到Poisson 逼近]]
