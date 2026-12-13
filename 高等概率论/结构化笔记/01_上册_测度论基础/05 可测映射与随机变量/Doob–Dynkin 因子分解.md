---
title: "Doob–Dynkin 因子分解"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch05]
note_type: "定理"
source_volume: 上册
source_chapter: "第 5 章"
section: "5.3"
source_pages: "PDF 136–140"
aliases: ["袁书上册 · Doob–Dynkin 因子分解"]
---

# Doob–Dynkin 因子分解

> [!note] 定理 · 05.03.03
> 设 $X:\Omega\to E$，$(E,G)$ 为可测空间。实值或广义实值函数 $Y$ 关于 $\sigma(X)$ 可测，当且仅当 $Y=h\circ X$，其中 $h$ 是定义在 $(E,G)$ 上的可测函数，分别取值于 $\mathbb R$ 或 $\overline{\mathbb R}$。若 $|Y|\le M<\infty$，还可取 $|h|\le M$。

^doob

## 1. 证明与推导

**证明：** 反向由合成。正向按[[简单函数逼近定理#^approx|简单函数逼近定理]]取简单 $s_n\to Y$。由[[映射族生成的信息#^obs|映射族生成的信息]]每个水平集为某个 $B\in G$ 的逆像，直接把示性函数换为 $\mathbf{1}_B$ 得可测 $h_n$ 且 $s_n=h_n\circ X$。由[[可测函数的极限运算#^flim|可测函数的极限运算]]，$h_n$ 有广义极限的集合可测。在该集上令 $h=\lim_n h_n$，其余处置零。因为 $h_n(X(\omega))=s_n(\omega)\to Y(\omega)$，所有 $X(\omega)$ 都在收敛集内，故 $h\circ X=Y$。若 $Y$ 为实值，就只在极限有限的集合上取极限，其余处置零。若 $|Y|\le M$，再将 $h$ 截断到 $[-M,M]$，合成后的值仍为 $Y$。 $\square$ ^proof

## 2. 几何直观

若一个实函数只使用某个映射所生成的信息，它的值便可由该映射的输出确定。因子分解还要求这种对应关系是可测的。

## 3. 例题

> [!example] 知道 $X^2$ 能恢复 $|X|$ 吗？

**解：** 取 $h(t)=\sqrt{\max(t,0)}$。

## 4. 反例与边界

若 $X$ 同时取正负一，$X^2$ 无法恢复 $X$，同一纤维不能有两个输出。

---

[[可测映射与随机变量#^section-5-3|§5.3 简单可测函数和可测函数的结构性质]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 136–140。


[[测度论 · 四条问题路线#四条学习路线|返回问题路线]]

> [!info]- 使用处 · 高等概率论下册
> - [[给定随机变量的条件期望#^use-observation-proof0-1|给定随机变量的条件期望：证明用到Doob–Dynkin 因子分解]]
> - [[Fisher–Neyman 因子分解定理#^use-factorization-proof0-3|Fisher–Neyman 因子分解定理：证明用到因子分解]]
