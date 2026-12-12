---
title: "Mazur凸组合定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-11
note_type: theorem
source_section: "§2.5"
reference: "对照原书 §2.5"
book_page: 143
exercise_range: "2.5.22"
focus: "怎样从每段尾列中选出范数逼近"
---

# 11.19　Mazur凸组合定理

> [!important] 定理 · 对照原书 §2.5 · 第 143 页
> 若 $x_n\rightharpoonup x$，则可从每段尾列中选有限凸组合 $y_n\in\operatorname{co}\{x_k:k\ge n\}$，使 $\|y_n-x\|\to0$。

^fa-11-19

## 1. 怎样从每段尾列中选出范数逼近

**证明：** 固定 $n$。若 $x$ 不在尾列[[FA05_02_凸包#^fa-05-02|凸包]]的范数闭包，由[[FA10_14_闭凸集与外点严格分离#^fa-10-14|闭凸集与外点严格分离]]可将它与该闭凸集严格分开，和 $f(x_k)\to f(x)$ 矛盾。复空间对实分离泛函 $g$ 用[[FA10_02_复Hahn–Banach定理#^fa-10-02|复Hahn–Banach定理]]中的 $g(u)-ig(iu)$ 恢复复泛函。于是每个 $n$ 可选误差小于 $1/n$ 的有限凸组合。

具体地，令 $C_n=\overline{\operatorname{co}}\{x_k:k\ge n\}$。若存在连续实线性泛函使 $\sup_{C_n}g<g(x)$，那么对所有 $k\ge n$ 都有 $g(x_k)\le\sup_{C_n}g$。令 $k\to\infty$ 即与严格间隙冲突。故 $x\in C_n$。由于这里取的是范数闭包，按误差 $1/n$ 可在取闭包前的凸包中选点，得到有限组合。 $\square$

## 2. 几何意义

序列本身可始终远离中心，但尾部的重心可以越来越接近中心。

## 3. 例题与解答

对 $\ell^2$ 中的 $e_n$，取 $y_n=n^{-1}\sum_{k=n}^{2n-1}e_k$，则 $\|y_n\|=n^{-1/2}$。

> [!warning] 反例与条件辨析
> 不能把凸组合改为选一个点。上例的任意两项距离为 $\sqrt2$，没有范数收敛子列。

**对应习题**　[[泛函分析讲义上册习题册#2.5.22|2.5.22]]

---

[[FA11_00_共轭空间与弱收敛导读|11 · 共轭空间与弱收敛]] · [[00_泛函分析学习总览|前两章总览]]
