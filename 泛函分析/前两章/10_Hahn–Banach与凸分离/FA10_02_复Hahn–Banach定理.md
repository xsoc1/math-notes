---
title: "复Hahn–Banach定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-10
note_type: theorem
source_section: "§2.4"
reference: "原书定理 2.4.2"
book_page: 110
exercise_range: "2.4.3、2.4.9、2.4.10"
---

# 复Hahn–Banach定理

> [!important] 原书定理 2.4.2 · 第 110 页
> 设 $p$ 是复线性空间上的半范数，即满足三角不等式及绝对齐次性。若复子空间上复线性 $f$ 满足 $|f|\le p$，则有同样受控的复线性延拓。

^fa-10-02

## 证明

视为空间上的实线性问题，用[[FA10_01_实Hahn–Banach定理|实Hahn–Banach定理]]把 $\operatorname{Re}f$ 延拓为 $g\le p$。令 $F(x)=g(x)-i g(ix)$。实线性及 $F(ix)=iF(x)$ 给出复线性，且在原子空间上 $g(ix)=-\operatorname{Im}f(x)$。取 $|\alpha|=1$ 使 $\alpha F(x)=|F(x)|$，则

$$
|F(x)|=g(\alpha x)\le p(\alpha x)=p(x).
$$

$\square$

## 几何意义

实部只记录一个投影；转动输入便可读出整个复数的模。

## 例题与解答

若 $g(z)=2\operatorname{Re}z+3\operatorname{Im}z$，则 $g(iz)=-2\operatorname{Im}z+3\operatorname{Re}z$，恢复出 $F(z)=(2-3i)z$。

> [!warning] 反例与条件辨析
> 直接把实延拓视作复泛函会错。$g(z)=\operatorname{Re}z$ 满足模估计，但 $g(i)=0\ne i g(1)$。

**对应习题**　[[泛函分析讲义上册习题册#2.4.3|2.4.3]] · [[泛函分析讲义上册习题册#2.4.9|2.4.9]] · [[泛函分析讲义上册习题册#2.4.10|2.4.10]]

> [!abstract] 哪些笔记用到了本条
> [[FA10_03_非零线性泛函的几何判据|非零线性泛函的几何判据]] · [[FA10_04_保范延拓定理|保范延拓定理]] · [[FA11_19_Mazur凸组合定理|Mazur凸组合定理]]

---

[[FA10_00_Hahn–Banach与凸分离导读|10 · Hahn–Banach与凸分离]] · [[00_泛函分析学习总览|前两章总览]]
