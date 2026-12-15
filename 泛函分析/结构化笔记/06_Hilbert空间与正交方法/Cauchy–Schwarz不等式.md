---
title: "Cauchy–Schwarz不等式"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-06
note_type: theorem
source_section: "§1.6"
reference: "对照原书 §1.6"
book_page: 55
exercise_range: "1.4.5、1.6.3、2.5.9、2.5.18"
focus: "怎样选取倍数消掉一个方向"
---

# 06.04　Cauchy–Schwarz不等式

> [!important] 定理 · 对照原书 §1.6 · 第 55 页
> 设 $X$ 为实或复内积空间。对任意 $x,y\in X$，由[[内积#^fa-06-03|内积]]诱导的长度满足
>
> $$
> |(x,y)|\le\|x\|\|y\|.
> $$
>
> 等号成立当且仅当 $x,y$ 线性相关，其中包括至少一个向量为零的情形。

^fa-06-04

## 1. 怎样选取倍数消掉一个方向

**证明：** 当 $y=0$ 时两端均为零。设 $y\ne0$。希望残差 $x-cy$ 与 $y$ 正交，即 $(x,y)-c\|y\|^2=0$，所以取 $c=(x,y)/\|y\|^2$。展开平方得

$$
\begin{aligned}0&\le\|x-cy\|^2\\&=\|x\|^2-2\operatorname{Re}(\bar c(x,y))+|c|^2\|y\|^2\\&=\|x\|^2-\frac{|(x,y)|^2}{\|y\|^2}.\end{aligned}
$$

移项后乘以 $\|y\|^2$ 即得结论。等号等价于 $x-cy=0$，连同 $y=0$ 的情形，正好是两向量线性相关。 $\square$

## 2. 几何意义

把一个向量正交投影到另一个非零向量所张成的直线上，投影的长度不超过原向量的长度。

## 3. 例题与解答

在 $L^2[0,T]$ 单位球面最大化 $|\int e^{t-T}x(t)\,dt|$，$T>0$。取核 $g(t)=e^{t-T}$，最大值为 $\|g\|_2=\sqrt{(1-e^{-2T})/2}$，全部解为 $cg/\|g\|_2$，$|c|=1$。

> [!warning] 反例与条件辨析
> 半正定型的等号不能保证相关。例如 $x_1\overline{y_1}$ 对 $(1,0),(1,1)$ 取等。

**对应习题**　[[泛函分析讲义上册习题册#1.4.5|1.4.5]] · [[泛函分析讲义上册习题册#1.6.3|1.6.3]] · [[泛函分析讲义上册习题册#2.5.9|2.5.9]] · [[泛函分析讲义上册习题册#2.5.18|2.5.18]]

> [!abstract]- 哪些笔记用到了本条
> [[内积#^argument|内积]] · [[内积的联合连续性#^proof|内积的联合连续性]] · [[Poincaré不等式#^proof|Poincaré不等式]] · [[圆盘面积空间的正交基#^proof|圆盘面积空间的正交基]] · [[投影的变分刻画#^example|投影的变分刻画]] · [[三次样条的存在唯一性#^proof|三次样条的存在唯一性]] · [[Hilbert空间的Riesz表示#^proof-bound|Hilbert空间的Riesz表示]] · [[半双线性型的算子表示#^proof-bound|半双线性型的算子表示]] · [[Poisson方程的弱解#^proof-bound|Poisson方程的弱解]] · [[用Hilbert空间证明Radon–Nikodym定理#^proof-bound|用Hilbert空间证明Radon–Nikodym定理]] · [[Lax–Milgram定理#^proof-bound|Lax–Milgram定理]] · [[边界点的支撑定理#^example|边界点的支撑定理]] · [[平方可积核的伴随#^use-kernel-adjoint|平方可积核的伴随]]
>
> 数学物理方程：[[数学物理方程/结构化笔记/01_绪论/梯度与方向导数#^use-gradient-equality|最大方向导数与取等方向]] · [[数学物理方程/结构化笔记/05_强极值原理与第二边值问题的唯一性/零平均Poincaré–Wirtinger不等式#^use-poincare-segment|零平均 Poincaré 不等式的线段估计]] · [[数学物理方程/结构化笔记/05_强极值原理与第二边值问题的唯一性/零边值Poincaré不等式#^use-poincare-slice|零边界 Poincaré 不等式的切片估计]] · [[数学物理方程/结构化笔记/16_二阶线性偏微分方程的分类与总结/变系数波方程的能量估计#^use-waveest-step3|变系数波方程的能量估计]] · [[数学物理方程/结构化笔记/17_广义解与广义函数解/一阶Sobolev空间#^use-sobolev-components|一阶 Sobolev 空间：弱导数等式取极限]]
>
> 李代数：[[两个简单根的夹角与面积#^use-plane-angle|用取等条件区分根平面与商直线]]

---

[[Hilbert空间与正交方法导读#^fa-idx-06-04|06 · Hilbert空间与正交方法 · 返回本条]]
