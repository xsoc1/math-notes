---
title: "Hilbert空间"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-06
note_type: definition
source_section: "§1.6"
reference: "对照原书 §1.6"
book_page: 57
exercise_range: ""
---

# Hilbert空间

> [!note] 定义 · 对照原书 §1.6 · 第 57 页
> 按[[FA06_03_内积|内积]]诱导的范数完备的空间称 Hilbert 空间。

^fa-06-07

## 从定义出发

用[[FA06_06_平行四边形法则|平行四边形法则]]可反过来识别：Banach 空间只需再验平行四边形恒等式。

## 几何意义

内积使正交成为可能，完备性使无限次正交叠加的极限仍在空间中。

## 例题与解答

$\ell^2$ 用 $(x,y)=\sum x_k\overline{y_k}$；由有限和 Cauchy–Schwarz 控制绝对值之和，完备性由[[FA04_09_Lp空间的完备性|Lp空间的完备性]]。

> [!warning] 反例与条件辨析
> $c_{00}$ 继承同一内积，但 $(1/k)$ 的有限截断构成基本列，极限不在其中。

> [!abstract] 哪些笔记用到了本条
> [[FA06_15_Parseval等式与基判据|Parseval等式与基判据]] · [[FA06_31_正交级数的余项公式|正交级数的余项公式]]

---

[[FA06_00_Hilbert空间与正交方法导读|06 · Hilbert空间与正交方法]] · [[00_泛函分析学习总览|前两章总览]]
