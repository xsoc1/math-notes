---
title: "Pearson 拟合优度统计量"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch18]
note_type: 定理
source_volume: 下册
source_chapter: "第 18 章"
section: "18.1"
source_pages: "PDF 150–153"
reference: "§18.1.4 Pearsonχ²统计量的渐近分布"
sequence: 1800105
focus: "总频数固定，波动只能在超平面内。"
aliases: ["袁书下册 · Pearson 拟合优度统计量"]
---

# Pearson 拟合优度统计量

> [!note] 定理 · 18.01.05
> 固定 $k$ 类概率 $p_j>0$ 且和为一，独立抽样 $n$ 次，计数 $N_j$ 满足
>
> $$
> \sum_j(N_j-np_j)^2/(np_j)\Rightarrow\chi^2_{k-1}.
> $$

^pearson

## 1. 证明

**证明：** 单次类别指标向量先中心化再各除 $\sqrt{p_j}$，协方差为 $I-uu^\top,u_j=\sqrt{p_j}$。由[[多维中心极限定理#^vector-clt|多维中心极限定理]]标准化和趋于该协方差的中心正态。 ^use-pearson-proof0-1

此矩阵是秩 $k-1$ 的投影，旋转后前 $k-1$ 维独立标准正态，余一维零；用[[高等概率论/结构化笔记/01_上册_测度论基础/12 弱收敛/弱收敛的连续映射定理#^cmt|连续映射]]取平方长度。 $\square$ ^use-pearson-proof0-2

## 2. 几何与概率意义

各类的观测频数之和固定，所以频数与期望频数之差的总和为零。这个线性约束使可独立变化的方向少了一个。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 四类已知等概率，自由度是多少？

**解：** 四减一为三。

## 4. 反例与边界

若从同一样本拟合概率，不能直接沿用；用各经验频率代入，非空格的偏差全为零。

---

[[第 18 章 特征函数应用初步#^entry-pearson|返回 §18.1.4 Pearsonχ²统计量的渐近分布]] · [[下册问题索引#6. 卡方统计量为什么少一个自由度？|问题 6]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 150–153。
