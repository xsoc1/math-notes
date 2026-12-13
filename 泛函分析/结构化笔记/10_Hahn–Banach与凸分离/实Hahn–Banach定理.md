---
title: "实Hahn–Banach定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-10
note_type: theorem
source_section: "§2.4"
reference: "原书定理 2.4.1"
book_page: 108
exercise_range: "2.4.2"
focus: "怎样确定新方向上的泛函值"
---

# 10.01　实Hahn–Banach定理

> [!important] 原书定理 2.4.1 · 第 108 页
> 设 $X$ 是实线性空间，$p:X\to\mathbb R$ 为[[次线性泛函#^fa-04-16|次线性泛函]]，$M\subset X$ 是线性子空间。若线性泛函 $f:M\to\mathbb R$ 满足 $f(m)\le p(m)$ 对所有 $m\in M$ 成立，则存在一个线性泛函 $F:X\to\mathbb R$ 使
>
> $$
> F|_M=f,\qquad F(x)\le p(x)\quad(x\in X).
> $$

^fa-10-01

## 1. 怎样确定新方向上的泛函值

**证明：** 若 $M=X$，取 $F=f$。否则先选 $v\notin M$，只考虑增加这一个方向。

### 1.1　将延拓问题化为选一个实数

记 $c=F(v)$。由[[线性包与直和#^fa-04-02|线性包与直和]]，$m+tv$ 的分解唯一，因此只要选好 $c$，公式 $F(m+tv)=f(m)+tc$ 就定义了线性延拓。需解的不等式为 ^proof-bound

$$
f(m)+tc\le p(m+tv).
$$

当 $t>0$，除以 $t$ 并令 $n=m/t$，得 $c\le p(n+v)-f(n)$。当 $t<0$，令 $s=-t>0$，除以 $s$ 后得到 $c\ge f(m/s)-p(m/s-v)$。而 $t=0$ 时原假设已经保证不等式。

对任意 $u,n\in M$，有

$$
\begin{aligned}f(u)+f(n)&=f(u+n)\le p(u+n)\\&\le p(u-v)+p(n+v).\end{aligned}
$$

故每个下界 $f(u)-p(u-v)$ 都不超过每个上界 $p(n+v)-f(n)$。两族均非空，故下界的上确界有限，选它作 $c$ 即可。

### 1.2　由一步延拓到全空间

把所有满足控制条件且延伸 $f$ 的线性泛函，按延伸关系排序。对任一非空链，在定义域的并上逐点取值。链中任意两个成员可比较，故取值无冲突，且任意两个向量都在某一公共定义域中，线性与控制条件保持。空链以 $f$ 为上界。由 [[Zorn引理#^fa-06-12|Zorn引理]]有极大延拓。若其定义域仍小于 $X$，上一步给出更大的延拓，矛盾。 $\square$ ^proof

## 2. 几何意义

把泛函延拓到一个新方向，只须确定它在这个方向上的取值。次可加性保证所有下界都不超过任何一个上界，因而存在可行取值。

## 3. 例题与解答

在 $\mathbb R^2$ 上取 $p(x,y)=|x|+|y|$，从 $f(x,0)=x$ 延拓。令 $v=(0,1)$，上下界为 $-1,1$，所以全部解是 $x+cy$，$|c|\le1$。

> [!warning] 反例与条件辨析
> 若只要求正齐次，取 $p(x,y)=\min(|x+y|,|x-y|)$。原轴上仍容许 $f=x$，但两条对角线上 $p=0$，延拓须同时在两条直线上为零，不可能。

**对应习题**　[[泛函分析讲义上册习题册#2.4.2|2.4.2]]

> [!abstract] 哪些笔记用到了本条
> [[次线性泛函#^argument|次线性泛函]] · [[复Hahn–Banach定理#^proof|复Hahn–Banach定理]] · [[非零线性泛函的几何判据#^proof|非零线性泛函的几何判据]] · [[保范延拓定理#^proof|保范延拓定理]] · [[内点凸集与外点分离#^proof|内点凸集与外点分离]]

---

[[Hahn–Banach与凸分离导读#^fa-idx-10-01|10 · Hahn–Banach与凸分离 · 返回本条]]
