---
title: "波动方程的 Duhamel 原理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-13]
note_type: "定理"
source_chapter: "13　达朗贝尔公式与波的传播"
focus: "为什么把源项放在初速度上"
---

# 13.07　波动方程的 Duhamel 原理

> [!important] 定理 13.07
> 设 $v(x,\tau;s)$ 满足齐次波方程，$v(x,0;s)=0,\ v_\tau(x,0;s)=f(x,s)$。假定至 $\tau=0$ 有联合连续的二阶时空导数及低阶导数，则 $u=\int_0^t v(x,t-s;s)ds$ 是零初值受迫波解。

^pde-wduh

## 1. 为什么把源项放在初速度上

**证明：** 第一次变上限求导，端点 $v(x,0;t)=0$，故 $u_t=\int_0^t v_\tau(x,t-s;s)ds$。第二次才留下

$$
u_{tt}=v_\tau(x,0;t)+\int_0^t v_{\tau\tau}(x,t-s;s)ds=f(x,t)+a^2\Delta u.
$$

积分区间在零时退化，故 $u,u_t$ 初值都为零。对比[[PDE08_02_热方程的Duhamel原理#^pde-duh|热方程的 Duhamel 原理]]，时间多求一次导数，端点就须推迟一次出现。 $\square$ ^use-wduh-step3

## 2. 几何意义

瞬时作用先改变速度，位移在随后的时间里累积。

## 3. 例题与解答

> [!example] 自拟例题
> 全直线 $f=1$ 时零初值解是什么？

**解：** 由[[PDE13_02_达朗贝尔公式#^pde-dal|达朗贝尔公式]]得 $v=\tau$，故 $u=\int_0^t(t-s)ds=t^2/2$。 ^use-wduh-example

## 4. 反例与条件辨析

若误把单位源放在初位移上，$v=1$，积分得 $t$，其初速度不是零且二阶导数为零。

> [!abstract] 在哪里用到 · 2
> [[PDE14_03_受迫振型与共振#^use-osc-step1|受迫振型与共振 · 证明]] · [[PDE15_07_三维受迫波的推迟势#^use-ret-step1|三维受迫波的推迟势 · 证明]]

**对应题目**　[[数学物理方程/作业/作业九#题 3：验证带源项的达朗贝尔公式|作业九 · 第 3 题]] · [[数学物理方程/作业/作业十二#题 2：用 Duhamel 原理求三维有源波|作业十二 · 第 2 题]]

---

[[00_PDE定义与定理#13　达朗贝尔公式与波的传播|分篇目录 · 13]] · [[13_达朗贝尔公式与波的传播#^entries-wduh|单元连读 · 4. 非齐次受迫振动：将瞬时冲量转化为初始速度的 Duhamel 公式（课件第 28—38 页）]]
