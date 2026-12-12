---
title: "Dirichlet 与 Robin 混合本征值"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-11]
note_type: "定理"
source_chapter: "11　热方程解的渐近性态"
focus: "怎样定位最小正根"
---

# 11.02　Dirichlet 与 Robin 混合本征值

> [!important] 定理 11.02
> $-X''=\lambda X,\ X(0)=0,\ X'(L)+hX(L)=0$，$h>0$。本征值为 $\beta_m^2$，其中 $\tan(\beta L)=-\beta/h$ 在 $((m-1/2)\pi/L,m\pi/L)$ 各有唯一根，$m\ge1$。

^pde-reig

## 1. 怎样定位最小正根

**证明：** 乘 $\bar X$ 积分，分部给 $\lambda\int|X|^2=\int|X'|^2+h|X(L)|^2$。若为零，则常数又左端为零，与[[PDE07_02_本征值与本征函数#^pde-eig|本征函数必须非零]]矛盾。故 $\lambda=\beta^2>0$。 ^use-reig-step1

由左端得 $X=C\sin(\beta x)$。右端给 $\beta\cos(\beta L)+h\sin(\beta L)=0$，余弦为零时不成立，故可相除。在所述区间 $\tan(\beta L)+\beta/h$ 从负无穷严格增加到正值，其他正区间正切非负，无根。 $\square$

## 2. 几何意义

从左端出发的第一条正弦曲线已过峰顶，但到右端还未回到零。

## 3. 例题与解答

> [!example] 自拟例题
> $L=\pi$ 时第一本征值在哪？

**解：** $1/2<\beta_1<1$，平方后 $1/4<\lambda_1<1$。

## 4. 反例与条件辨析

未排除零频就把 $\beta=0$ 当成根会多出一项。零频的 $X=Cx$ 满足 $C(1+hL)=0$，只有零解。

> [!abstract] 在哪里用到 · 2
> [[PDE11_03_混合振型的正交性与完备性#^pde-rbasis|混合振型的正交性与完备性 · 陈述]] · [[PDE11_04_混合边界热解的最优衰减率#^use-rdec-step1|混合边界热解的最优衰减率 · 证明]]

**对应题目**　[[数学物理方程/作业/作业八#题 4：Robin 边界题的反例与正确衰减率|作业八 · 第 4 题]]

---

[[00_PDE定义与定理#11　热方程解的渐近性态|分篇目录 · 11]] · [[11_热方程解的渐近性态#^entries-reig|单元连读 · 2. Dirichlet-Robin 混合边界：重算第一特征值与超越方程（课件第 5—11 页）]]
