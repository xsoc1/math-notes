---
title: "Gram–Schmidt正交化"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-06
note_type: theorem
source_section: "§1.6"
reference: "补充 · 正交化"
exercise_range: ""
---

# Gram–Schmidt正交化

> [!important] 定理 · 补充 · 正交化
> 线性无关列 $x_n$ 可以逐项改成正交规范列，并保持每个有限前缀的线性包。

^fa-06-19

## 证明

先设 $v_n=x_n-\sum_{j<n}(x_n,e_j)e_j$，再令 $e_n=v_n/\|v_n\|$。与已有每个 $e_i$ 取内积都得零。若 $v_n=0$，原列相关。反解 $x_n$ 得前缀[[FA04_02_线性包与直和|线性包]]相同，首项用空和。 $\square$

## 几何意义

每次减去在旧方向上的投影，仅保留新方向。

## 例题与解答

在 $L^2[0,1]$ 正交化 $1,t$。首项为一，次项先减 $1/2$，余项平方范数 $1/12$，故第二基向量为 $\sqrt{12}(t-1/2)$。

> [!warning] 反例与条件辨析
> 若第三项取 $2t+1$，余项为零，必须跳过而不能归一化。

> [!abstract] 哪些笔记用到了本条
> [[FA06_20_可分Hilbert空间的分类|可分Hilbert空间的分类]]

---

[[FA06_00_Hilbert空间与正交方法导读|06 · Hilbert空间与正交方法]] · [[00_泛函分析学习总览|前两章总览]]
