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
focus: "哪一步需要内积，哪一步需要完备性"
---

# 06.07　Hilbert空间

> [!note] 定义 · 对照原书 §1.6 · 第 57 页
> 设 $H$ 是实或复内积空间。若 $H$ 关于[[内积#^fa-06-03|内积]]诱导的范数 $\|x\|=\sqrt{(x,x)}$ 完备，即每条范数基本列都在 $H$ 中收敛，则称 $H$ 为 Hilbert 空间。

^fa-06-07

## 1. 哪一步需要内积，哪一步需要完备性

用%%依据%%[[平行四边形法则#^fa-06-06|平行四边形法则]]可反过来识别：Banach 空间只需再验平行四边形恒等式。 ^argument-converse

例如 $C[0,1]$ 以 $(f,g)=\int_0^1 f\bar g$ 为内积，自动满足平行四边形法则。但可用越来越短的线性斜坡逼近区间示性函数，得到二范数基本列。极限等价类没有连续代表元，所以原空间并不完备。补齐极限以后，内积仍由[[极化恒等式#^fa-06-02|极化恒等式]]确定。 ^argument

## 2. 几何意义

内积给出正交关系。若正交级数各项的范数平方之和有限，则部分和构成基本列，完备性保证它在空间中收敛。

## 3. 例题与解答

$\ell^2$ 用 $(x,y)=\sum x_k\overline{y_k}$；由有限和 Cauchy–Schwarz 控制绝对值之和，完备性由 [[Lp空间的完备性#^fa-04-09|Lp空间的完备性]]。 ^example

> [!warning] 反例与条件辨析
> $c_{00}$ 继承同一内积，但 $(1/k)$ 的有限截断构成基本列，极限不在其中。

> [!abstract] 哪些笔记用到了本条
> [[正交规范集与完备性#^argument-limit|正交规范集与完备性]] · [[Parseval等式与基判据#^fa-06-15|Parseval等式与基判据]] · [[正交级数的余项公式#^proof|正交级数的余项公式]] · [[Hilbert空间的Riesz表示#^fa-08-01|Hilbert空间的Riesz表示]]

---

[[Hilbert空间与正交方法导读#^fa-idx-06-07|06 · Hilbert空间与正交方法 · 返回本条]]
