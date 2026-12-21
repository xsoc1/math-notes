---
title: "Sobolev空间的完备化定义"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-04
note_type: definition
source_section: "§1.4"
reference: "原书例 1.4.14"
book_page: 31
exercise_range: ""
focus: "由基本列识别弱导数"
---

# 04.12　Sobolev空间的完备化定义

> [!note] 定义 · 原书例 1.4.14 · 第 31 页
> 设 $m\ge0$ 为整数，$1\le p<\infty$。在有界开集 $\Omega$ 上，对下式有限的 $C^m(\Omega)$ 函数按此范数作[[完备化#^fa-01-12|完备化]]，得原书的 $H^{m,p}(\Omega)$；$p=2$ 时记 $H^m$。
>
> $$
> \|u\|_{m,p}=\left(\sum_{|\alpha|\le m}\|D^\alpha u\|_p^p\right)^{1/p}.
> $$

^fa-04-12

## 1. 函数与各阶导数的极限满足弱导数关系

基本列的各分量在 %%依据%%[[Lp空间的完备性#^fa-04-09|Lp空间的完备性]]中的 $L^p$ 收敛到 $v_\alpha$。对任一光滑紧支撑 $\varphi$，在分部积分式中取极限得 $\int v_0 D^\alpha\varphi=(-1)^{|\alpha|}\int v_\alpha\varphi$，故按%%依据%%[[数学物理方程/结构化笔记/17_广义解与广义函数解/分布导数#^pde-dd|分布导数的定义]]，这些极限是 $v_0$ 的弱导数。 ^use-sobolev-limits

设 $u_n$ 是所取代表列。记 $1/p+1/q=1$，当 $p=1$ 时取 $q=\infty$。由 %%依据%%[[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Hölder 不等式#^holder|Hölder 不等式]]， ^use-sobolev-holder

$$
\left|\int (u_n-v_0)D^\alpha\varphi\right|\le\|u_n-v_0\|_p\|D^\alpha\varphi\|_q.
$$

右端趋于零。另一侧同样处理。换用等价基本列时各分量之差的 $L^p$ 范数都趋于零，故上述识别与代表列无关。

## 2. 几何意义

把函数及其各阶导数分别看成乘积空间中的坐标。逐个坐标取极限后，还须用测试函数检验分部积分恒等式，才能确认其余坐标正是第一个坐标的各阶弱导数。

## 3. 例题与解答

在 $(-1,1)$ 上取 $u_n(t)=\sqrt{t^2+1/n}$。函数一致趋于 $|t|$，导数有界且几乎处处趋于符号函数，由[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/控制收敛定理#^dct|支配收敛]]知 $|t|\in H^1$。 ^use-abs-smoothing

> [!warning] 反例与条件辨析
> 不能直接改用紧支撑光滑函数作稠密起点。常一函数属于 $H^1(0,1)$，但由 [[Poincaré不等式#^fa-06-08|Poincaré不等式]]不可能被紧支撑光滑函数按一阶范数逼近。

^counterexample

> [!abstract] 哪些笔记用到了本条
> [[零边界能量空间#^fa-06-09|零边界能量空间]] · [[周期二阶微分算子的谱#^use-periodic-parts|周期二阶微分算子的谱]]

---

[[赋范空间与Banach空间导读#^fa-idx-04-12|04 · 赋范空间与Banach空间 · 返回本条]]
