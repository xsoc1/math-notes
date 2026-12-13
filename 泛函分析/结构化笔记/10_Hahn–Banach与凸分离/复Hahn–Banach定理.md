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
focus: "从实部重建复线性泛函"
---

# 10.02　复Hahn–Banach定理

> [!important] 原书定理 2.4.2 · 第 110 页
> 设 $M$ 是复线性空间 $X$ 的复线性子空间，$p:X\to[0,\infty)$ 为半范数，满足次可加性和绝对齐次性。若复线性泛函 $f:M\to\mathbb C$ 满足 $|f(m)|\le p(m)$ 对每个 $m\in M$ 成立，则存在复线性泛函 $F:X\to\mathbb C$ 使
>
> $$
> F|_M=f,\qquad |F(x)|\le p(x)\quad(x\in X).
> $$

^fa-10-02

## 1. 从实部重建复线性泛函

**证明：** 将 $X$ 视为实线性空间。在原复子空间 $M$ 上，$\operatorname{Re} f$ 实线性，且 $\operatorname{Re}f\le|f|\le p$。用[[实Hahn–Banach定理#^fa-10-01|实Hahn–Banach定理]]将它延拓为实线性泛函 $g\le p$。 ^proof

若希望 $\operatorname{Re}F=g$ 且 $F$ 复线性，就必须有 $g(ix)=\operatorname{Re}(iF(x))=-\operatorname{Im}F(x)$。因此定义 $F(x)=g(x)-ig(ix)$。它实线性，且

$$
F(ix)=g(ix)+ig(x)=iF(x),
$$

所以复线性。对 $x\in M$，由于 $ix\in M$，该公式正好恢复 $f(x)$。

若 $F(x)\ne0$，取 $\alpha=\overline{F(x)}/|F(x)|$，则

$$
|F(x)|=\operatorname{Re}F(\alpha x)=g(\alpha x)\le p(\alpha x)=p(x).
$$

若 $F(x)=0$，由 $p(x)\ge0$ 也得到同样的估计。 $\square$

## 2. 几何意义

对复线性泛函，可以选择输入向量的相位，使泛函值成为非负实数。这样，对实部的估计就给出了对模的估计。

## 3. 例题与解答

若 $g(z)=2\operatorname{Re}z+3\operatorname{Im}z$，则 $g(iz)=-2\operatorname{Im}z+3\operatorname{Re}z$，恢复出 $F(z)=(2-3i)z$。

> [!warning] 反例与条件辨析
> 直接把实延拓视作复泛函会错。$g(z)=\operatorname{Re}z$ 满足模估计，但 $g(i)=0\ne i g(1)$。

**对应习题**　[[泛函分析讲义上册习题册#2.4.3|2.4.3]] · [[泛函分析讲义上册习题册#2.4.9|2.4.9]] · [[泛函分析讲义上册习题册#2.4.10|2.4.10]]

> [!abstract] 哪些笔记用到了本条
> [[非零线性泛函的几何判据#^proof|非零线性泛函的几何判据]] · [[保范延拓定理#^proof|保范延拓定理]] · [[Mazur凸组合定理#^proof|Mazur凸组合定理]]

---

[[Hahn–Banach与凸分离导读#^fa-idx-10-02|10 · Hahn–Banach与凸分离 · 返回本条]]
