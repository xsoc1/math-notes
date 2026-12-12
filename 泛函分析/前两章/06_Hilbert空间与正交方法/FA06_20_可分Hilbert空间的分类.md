---
title: "可分Hilbert空间的分类"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-06
note_type: theorem
source_section: "§1.6"
reference: "对照原书 §1.6"
book_page: 64
exercise_range: ""
---

# 可分Hilbert空间的分类

> [!important] 定理 · 对照原书 §1.6 · 第 64 页
> Hilbert 空间可分当且仅当有至多可数的正交规范基。无限维可分时与 $\ell^2$ [[FA06_18_内积空间同构|同构]]，有限维时与相应坐标空间同构。

^fa-06-20

## 证明

由[[FA03_05_可分空间|可分空间]]取可数稠密列，按顺序舍去前面已张成的项，再[[FA06_19_Gram–Schmidt正交化|正交化]]。稠密性和内积连续性给完备正交系，由[[FA06_15_Parseval等式与基判据|Parseval等式与基判据]]得基。反向取有理实、虚系数的有限组合构成可数稠密集。坐标映射由 Parseval 保范，任意平方可和坐标的正交级数部分和是基本列，故满射。 $\square$

## 几何意义

可数坐标能完整描述这些空间，与元素究竟是数列还是函数无关。

## 例题与解答

[[FA06_17_圆盘面积空间的正交基|圆盘面积空间的正交基]]的面积空间中 $f\mapsto(\sqrt{\pi/(n+1)}a_n)$ 就是这个同构。

> [!warning] 反例与条件辨析
> 不可数指标集 $I$ 下 $\ell^2(I)$ 的单位坐标向量两两相距 $\sqrt2$，不可能有可数稠密集。

---

[[FA06_00_Hilbert空间与正交方法导读|06 · Hilbert空间与正交方法]] · [[00_泛函分析学习总览|前两章总览]]
