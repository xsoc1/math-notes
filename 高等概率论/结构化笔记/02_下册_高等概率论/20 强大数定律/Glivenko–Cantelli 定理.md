---
title: "Glivenko–Cantelli 定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch20]
note_type: 定理
source_volume: 下册
source_chapter: "第 20 章"
section: "20.3"
source_pages: "PDF 205–207"
reference: "§20.3.4 Glivenko-Cantelli 定理"
sequence: 2000304
focus: "把有限个分点上的收敛推广为经验分布函数的一致收敛。"
aliases: ["袁书下册 · Glivenko–Cantelli 定理"]
---

# Glivenko–Cantelli 定理

> [!note] 定理 · 20.03.04
> 独立同分布实样本的[[经验分布函数与弱相合#^empirical|经验分布]]满足 $\sup_x|F_n(x)-F(x)|\to0$ 几乎必然，无连续性假设。

^glivenko

## 1. 证明

**证明：** 用独立均匀 $U_i$ 与[[高等概率论/结构化笔记/01_上册_测度论基础/08 符号测度与Radon-Nikodym定理/分布函数的左连续逆#^quant|分位逆]]实现样本， ^use-glivenko-proof0-1

$$
\mathbf1_{\{X_i\le x\}}=\mathbf1_{\{U_i\le F(x)\}}.
$$

均匀经验分布在每个有理网格点由[[Kolmogorov 独立同分布强大数定律#^iid-strong|强律]]同时收敛。单调性使全区间误差至多网格最大误差加网宽，先令样本量增大再细化。原序列联合律相同，上确界由右连续性可取有理点，故事件可测并能转回。 $\square$ ^use-glivenko-proof0-3

## 2. 几何与概率意义

先在有限个分点上同时控制经验频率，再利用分布函数的单调性估计相邻分点之间的误差。这就把逐点控制变成了一致控制。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 能否允许阈值由样本选择？

**解：** 能，逐路径的上确界同时支配所有阈值误差。

## 4. 反例与边界

若重复观测同一均匀变量，经验律只是单个点质量，最大误差至少一半。

---

[[第 20 章 强大数定律#^entry-glivenko|返回 §20.3.4 Glivenko-Cantelli 定理]] · [[下册问题索引#4. 样本中位数在哪些条件下会稳定？|问题 4]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 205–207。

> [!info]- 使用处 · 高等概率论下册
> - [[样本分位数的强相合性#^use-quantile-strong-proof0-1|样本分位数的强相合性：证明用到经验分布一致收敛]]
