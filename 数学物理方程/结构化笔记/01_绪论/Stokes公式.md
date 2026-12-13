---
title: "Stokes 公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-01]
note_type: "定理"
source_chapter: "01　绪论"
focus: "曲面的定向怎样决定边界走向"
---

# 01.12　Stokes 公式

> [!important] 定理 01.12
> 设 $S$ 是紧致定向 $C^2$ 曲面，边界分段光滑，$F$ 在邻域内为 $C^1$。按法向的右手定则取边界方向，则
>
> $$
> \int_S(\nabla\times F)\cdot\nu\,dS=\oint_{\partial S}F\cdot dx.
> $$

^pde-stokes

## 1. 曲面的定向怎样决定边界走向

**证明：** 先在正向参数片 $x=X(s,t)$ 上令 $A=F(X)\cdot X_s,B=F(X)\cdot X_t$。展开 $\partial_sB-\partial_tA$，含 $X_{st}$ 与 $X_{ts}$ 的两项抵消，余项为 $(DF\,X_s)\cdot X_t-(DF\,X_t)\cdot X_s$，按[[旋度#^pde-curl|旋度]]的三个分量展开正是 $(\nabla\times F)\cdot(X_s\times X_t)$。 ^use-stokes-step1

对平面场 $(B,-A)$ 用[[散度定理#^pde-gauss|散度定理]]，外法向线元为 $(dt,-ds)$，故边界项是 $A\,ds+B\,dt=F\cdot dx$。若参数域有角点，在每个角点的 $\varepsilon$ 邻域内将边界磨圆。换去和补上的弧长均为 $O(\varepsilon)$，改变的面积为 $O(\varepsilon^2)$，而场及其一阶导数有界，故对光滑化的参数域用公式后令 $\varepsilon\downarrow0$ 即可。用有限分片单位把场拆在各参数片内，片内人工边界处截断为零，各片相加只留下真实边界。 $\square$ ^use-stokes-step2

## 2. 几何意义

沿边界的环流等于旋度穿过曲面的通量。若把曲面的法向反转，相应的边界正向也要反转。

## 3. 例题与解答

> [!example] 自拟例题
> 取向上的单位上半球，$F=(-y,x,0)$，求旋度通量。

**解：** 从上方看边界逆时针，令 $x=(\cos t,\sin t,0)$，则 $F\cdot x'=1$，通量为 $2\pi$。

## 4. 反例与条件辨析

曲面法向反转而边界走向不变，上例左边成 $-2\pi$，右边仍为 $2\pi$。两个定向必须配套。

**对应题目**　[[数学物理方程/作业/作业一#题 5：斯托克斯公式与格林公式|作业一 · 第 5 题]]

---

[[绪论#分篇索引|01 · 单元索引]] · [[绪论#^entries-gauss|单元连读 · 1.5 格林公式与斯托克斯公式的统一理解]]
