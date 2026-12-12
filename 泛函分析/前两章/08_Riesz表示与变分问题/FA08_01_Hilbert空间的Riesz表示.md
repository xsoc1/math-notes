---
title: "Hilbert空间的Riesz表示"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-08
note_type: theorem
source_section: "§2.2"
reference: "原书定理 2.2.1"
book_page: 83
exercise_range: "1.6.3、2.2.1、2.2.2、2.2.3"
---

# Hilbert空间的Riesz表示

> [!important] 原书定理 2.2.1 · 第 83 页
> 每个 Hilbert 空间上的连续线性泛函 $f$ 唯一写作 $f(x)=(x,y_f)$，且 $\|f\|=\|y_f\|$。

^fa-08-01

## 证明

零泛函取零。否则 $M=\ker f$ 闭且真，由[[FA06_24_正交分解定理|正交分解定理]]取单位向量 $u\in M^\perp$。因 $f(u)\ne0$，$x-f(x)u/f(u)\in M$。与 $u$ 取内积得 $f(x)=(x,u)f(u)$，所以 $y_f=\overline{f(u)}u$。表示元之差与自身正交故为零；由[[FA06_04_Cauchy–Schwarz不等式|Cauchy–Schwarz不等式]]及取 $x=u$ 得等范。 $\square$

## 几何意义

每个线性读数都沿一条法向量测量；复空间中 $f\mapsto y_f$ 是共轭线性的。

## 例题与解答

若 $M=\bigcap_{k=1}^n\ker f_k$，取各表示元 $y_k$。则 $M=(\operatorname{span}\{y_k\})^\perp$，有限维包闭，所以 $x-P_Mx$ 是这些 $y_k$ 的线性组合。

> [!warning] 反例与条件辨析
> 在 $c_{00}$ 的二范数下，$f(x)=\sum x_k/k$ 有界，但测试 $e_k$ 迫使表示元为 $(1/k)$，不在该空间。

**对应习题**　[[泛函分析讲义上册习题册#1.6.3|1.6.3]] · [[泛函分析讲义上册习题册#2.2.1|2.2.1]] · [[泛函分析讲义上册习题册#2.2.2|2.2.2]] · [[泛函分析讲义上册习题册#2.2.3|2.2.3]]

> [!abstract]- 哪些笔记用到了本条
> [[FA08_02_半双线性型的算子表示|半双线性型的算子表示]] · [[FA08_03_Poisson方程的弱解|Poisson方程的弱解]] · [[FA08_04_变分不等式|变分不等式]] · [[FA08_05_再生核|再生核]] · [[FA08_06_用Hilbert空间证明Radon–Nikodym定理|用Hilbert空间证明Radon–Nikodym定理]] · [[FA09_18_Lax–Milgram定理|Lax–Milgram定理]] · [[FA10_07_稠密性的零化子判据|稠密性的零化子判据]] · [[FA11_01_共轭空间|共轭空间]] · [[FA11_11_共轭算子|共轭算子]] · [[FA11_17_弱收敛|弱收敛]]

---

[[FA08_00_Riesz表示与变分问题导读|08 · Riesz表示与变分问题]] · [[00_泛函分析学习总览|前两章总览]]
