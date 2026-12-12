---
title: "Lax–Milgram定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-09
note_type: theorem
source_section: "§2.3"
reference: "原书定理 2.3.17"
book_page: 102
exercise_range: "2.3.3、2.3.13、2.3.14"
---

# Lax–Milgram定理

> [!important] 原书定理 2.3.17 · 第 102 页
> 设 $a$ 是 Hilbert 空间上的有界半双线性型且 $|a(x,x)|\ge\delta\|x\|^2$，$\delta>0$。则由[[FA08_02_半双线性型的算子表示|半双线性型的算子表示]]得到的 $A$（约定 $a(x,y)=(x,Ay)$）可逆，且 $\|A^{-1}\|\le 1/\delta$。因此每个 $f\in H^*$ 唯一确定 $y$ 使 $a(x,y)=f(x)$ 对所有 $x$ 成立，且 $\|y\|\le\|f\|/\delta$。

^fa-09-18

## 证明

由[[FA08_02_半双线性型的算子表示|半双线性型的算子表示]]与[[FA08_01_Hilbert空间的Riesz表示|Hilbert空间的Riesz表示]]化为 $Ay=y_f$。由[[FA06_04_Cauchy–Schwarz不等式|Cauchy–Schwarz不等式]]，$\delta\|x\|^2\le |(x,Ax)|\le\|x\|\|Ax\|$，故 $A$ 单射且有下界。若 $Ax_n$ 收敛，对差使用下界得 $x_n$ 基本，完备性和连续性给值域闭。

若 $w\perp R(A)$，则 $(w,Aw)=0$，原下界迫使 $w=0$。由[[FA06_24_正交分解定理|正交分解定理]]得满射。由 $\delta\|x\|\le\|Ax\|$ 得逆的范数界。代入解得估计，对两解之差同样成立。 $\square$

## 几何意义

范数下界防止压扁，原来的对角下界还排除了遗漏方向。

## 例题与解答

实 $H^1$ 上 $a(u,v)=\int(\nabla u\cdot\nabla v+\alpha uv)$，$0<\alpha_0\le\alpha\in L^\infty$。由 Cauchy–Schwarz 有界，且 $a(v,v)\ge\min(1,\alpha_0)\|v\|_{H^1}^2$。右端 $\int fv$ 由 $\|f\|_2\|v\|_{H^1}$ 控制，对称性允许交换两槽，故有唯一弱解。

> [!warning] 反例与条件辨析
> $\ell^2$ 右移保长度却缺首方向。仅用 $\|Ax\|\ge\delta\|x\|$ 不能推出满射。

**对应习题**　[[泛函分析讲义上册习题册#2.3.3|2.3.3]] · [[泛函分析讲义上册习题册#2.3.13|2.3.13]] · [[泛函分析讲义上册习题册#2.3.14|2.3.14]]

---

[[FA09_00_Baire纲与基本定理导读|09 · Baire纲与基本定理]] · [[00_泛函分析学习总览|前两章总览]]
