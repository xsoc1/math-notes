---
title: "Picard局部存在唯一性"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-02
note_type: theorem
source_section: "§1.1"
reference: "原书定理 1.1.13"
book_page: 6
exercise_range: ""
focus: "两个区间长度限制各用在哪里"
---

# 02.05　Picard局部存在唯一性

> [!important] 原书定理 1.1.13 · 第 6 页
> 设 $h_0,b>0$，$F$ 在矩形 $|t|\le h_0,\ |u-\xi|\le b$ 上连续。设其上 $|F(t,u)|\le M$，且 $|F(t,u)-F(t,v)|\le L|u-v|$，常数 $L$ 与 $t,u,v$ 无关。若 $0<h\le h_0$ 满足 $hM\le b$ 和 $hL<1$，则初值问题
>
> $$
> u'(t)=F(t,u(t)),\qquad u(0)=\xi
> $$
>
> 在 $[-h,h]$ 上恰有一个图像留在该矩形内的解。

^fa-02-05

## 1. 两个区间长度限制各用在哪里

**证明：** 设 $I=[-h,h]$，把 $\xi$ 也看成常值函数。取 $E=\{u\in C(I):\|u-\xi\|_\infty\le b\}$。由[[连续函数空间的完备性#^fa-03-10|连续函数空间的完备性]]与[[闭子空间的完备性#^fa-01-07|闭子空间的完备性]]，$E$ 非空且完备。对 $u\in E$ 定义 ^proof

$$
(Tu)(t)=\xi+\int_0^t F(s,u(s))\,ds.
$$

因为 $(s,u(s))$ 始终在矩形内，被积函数有定义且连续。对正负两个方向积分都有 $|Tu(t)-\xi|\le M|t|\le Mh\le b$，故 $T:E\to E$。

对 $u,v\in E$，沿 $0$ 与 $t$ 间的线段积分，得到

$$
|Tu(t)-Tv(t)|\le |t|L\|u-v\|_\infty.
$$

取最大值，压缩常数可取 $hL<1$。由 [[泛函分析/结构化笔记/02_压缩映象原理/Banach不动点定理#^fa-02-02|Banach不动点定理]]得唯一不动点。对积分式求导并令 $t=0$，得到原方程和初值。反之，任一留在矩形内的解经积分都是 $E$ 中的不动点，故唯一。 $\square$ ^proof-uniqueness

## 2. 几何意义

时间步长 $h$ 同时受两个条件限制：$hM$ 控制解曲线的最大位移，$hL$ 控制积分映射的压缩系数。

## 3. 例题与解答

$u'=u^2,u(0)=1$ 取 $b=1$，则 $M=L=4$，取 $h=1/8$ 即可。

> [!warning] 反例与条件辨析
> 只假定连续可能不唯一。$u'=2\sqrt{|u|},u(0)=0$ 除零解外还有 $u=(\max(t,0))^2$。

> [!abstract] 哪些笔记用到了本条
> [[Schauder不动点定理#^example|Schauder不动点定理]] · [[连续右端的初值问题#^proof-existence|连续右端的初值问题]]

---

[[压缩映象原理导读#^fa-idx-02-05|02 · 压缩映象原理 · 返回本条]]
