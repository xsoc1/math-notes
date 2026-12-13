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
focus: "如何从泛函的核构造表示向量"
---

# 08.01　Hilbert空间的Riesz表示

> [!important] 原书定理 2.2.1 · 第 83 页
> 设 $H$ 是实或复 [[Hilbert空间#^fa-06-07|Hilbert空间]]，内积第一变量线性。对每个 $f\in H^*$，存在唯一的 $y_f\in H$，使对任意 $x\in H$ 有
>
> $$
> f(x)=(x,y_f),\qquad\|f\|=\|y_f\|.
> $$
>
> 反过来，每个 $y\in H$ 都以此方式确定一个连续线性泛函。

^fa-08-01

## 1. 如何从泛函的核构造表示向量

**证明：** 固定 $y$，由 [[Cauchy–Schwarz不等式#^fa-06-04|Cauchy–Schwarz不等式]]知 $x\mapsto(x,y)$ 连续且范数至多为 $\|y\|$。若 $y\ne0$，在 $x=y/\|y\|$ 取等。 ^proof-bound

### 1.1　从核中分出一个正交方向

当 $f=0$ 时取 $y_f=0$。否则 $M=\ker f$ 是闭真子空间，闭性来自 $f$ 连续。选 $v\notin M$，用[[正交分解定理#^fa-06-24|正交分解定理]]写成 $v=m+w$，其中 $w\in M^\perp$ 且 $w\ne0$。令 $u=w/\|w\|$，则 $f(u)\ne0$，否则 $u\in M\cap M^\perp$。 ^proof

### 1.2　确定复系数

对任意 $x$，$x-f(x)u/f(u)\in M$，故

$$
0=\left(x-\frac{f(x)}{f(u)}u,u\right)=(x,u)-\frac{f(x)}{f(u)}.
$$

于是 $f(x)=f(u)(x,u)=(x,\overline{f(u)}u)$，所求向量为 $y_f=\overline{f(u)}u$。若另一向量 $z$ 给出同一表示，就有 $(x,y_f-z)=0$ 对所有 $x$ 成立。取 $x=y_f-z$ 得唯一性，等范性已在开头证明。 $\square$

## 2. 几何意义

每个连续线性泛函都由一个向量通过内积唯一表示。按第一变量线性的约定，在复空间中 $f\mapsto y_f$ 是共轭线性的。

## 3. 例题与解答

设 $M=\bigcap_{k=1}^n\ker f_k$，$f_k\in H^*$。怎样判断 $x-P_Mx$ 落在哪个有限维空间？

**解：** 取表示元 $y_k$，令 $E=\operatorname{span}\{y_1,\ldots,y_n\}$。方程 $f_k(v)=0$ 恰好表示 $v\perp y_k$，所以 $M=E^\perp$。由[[双重正交补定理#^fa-06-25|双重正交补定理]]及[[有限维范数等价#^fa-04-15|有限维范数等价]]，$M^\perp=\overline E=E$。而投影残差属于 $M^\perp$，故它是 $y_1,\ldots,y_n$ 的线性组合，即使这些泛函线性相关也成立。 ^example

> [!warning] 反例与条件辨析
> 在 $c_{00}$ 的二范数下，$f(x)=\sum x_k/k$ 有界，但测试 $e_k$ 迫使表示元为 $(1/k)$，不在该空间。

**对应习题**　[[泛函分析讲义上册习题册#1.6.3|1.6.3]] · [[泛函分析讲义上册习题册#2.2.1|2.2.1]] · [[泛函分析讲义上册习题册#2.2.2|2.2.2]] · [[泛函分析讲义上册习题册#2.2.3|2.2.3]]

> [!abstract]- 哪些笔记用到了本条
> [[半双线性型的算子表示#^proof|半双线性型的算子表示]] · [[Poisson方程的弱解#^proof|Poisson方程的弱解]] · [[变分不等式#^proof|变分不等式]] · [[再生核#^argument|再生核]] · [[用Hilbert空间证明Radon–Nikodym定理#^proof|用Hilbert空间证明Radon–Nikodym定理]] · [[Lax–Milgram定理#^proof|Lax–Milgram定理]] · [[稠密性的零化子判据#^proof-density|稠密性的零化子判据]] · [[共轭空间#^example|共轭空间]] · [[共轭算子#^fa-11-11|共轭算子]] · [[泛函分析/结构化笔记/11_共轭空间与弱收敛/弱收敛#^example|弱收敛]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/05_强极值原理与第二边值问题的唯一性/Lax–Milgram定理与弱解存在性#^use-lax-riesz|Lax–Milgram 定理：把泛函写成内积]]

---

[[Riesz表示与变分问题导读#^fa-idx-08-01|08 · Riesz表示与变分问题 · 返回本条]]
