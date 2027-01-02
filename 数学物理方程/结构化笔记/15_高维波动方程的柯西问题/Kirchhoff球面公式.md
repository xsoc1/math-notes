---
title: "Kirchhoff 球面公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-15]
note_type: "定理"
source_chapter: "15　高维波动方程的柯西问题"
focus: "如何从半径零点恢复三维波"
---

# 15.05　Kirchhoff 球面公式

> [!important] 定理 15.05
> 三维全空间 $a>0$，用[[球面平均算子#^pde-mean|球面平均算子]]记 $M$。设 $\varphi\in C^3,\psi\in C^2$。自由波的唯一经典解为
>
> $$
> u(x,t)=\partial_t[tM_\varphi(x,at)]+tM_\psi(x,at).
> $$

^pde-kir

## 1. 如何从半径零点恢复三维波

### 1.1　任一解为什么只能取这个值

**证明：** 由[[三维径向降维恒等式#^pde-reduce|三维径向降维恒等式]]，固定 $x$ 的奇函数 $V$ 满足一维自由波，初值为 $F(r)=rM_\varphi(x,r),G(r)=rM_\psi(x,r)$。用[[达朗贝尔公式#^pde-dal|达朗贝尔公式]]后对 $r$ 求导，代入零点，得 ^use-kir-step1

$$
V_r(0,t)=\tfrac12(F'(-at)+F'(at))+\tfrac1{2a}(G(at)-G(-at)).
$$

$F'$ 偶、$G$ 奇，故得 $F'(at)+G(at)/a$，展开即所给公式。

### 1.2　候选式为什么真是解

写 $W_f=tM_f(x,at)$。链式法则与 [[Darboux球平均方程#^pde-darboux|Darboux 球平均方程]]给 $(W_f)_{tt}=2aM_r+a^2tM_{rr}=a^2\Delta_x W_f$。又 $W_f(0)=0,(W_f)_t(0)=f,(W_f)_{tt}(0)=0$，末项用到平均的半径导数在零点消失。故 $\partial_tW_\varphi+W_\psi$ 接上两组初值。位移多求一次时间导数，所以要求三阶连续可微。 $\square$ ^use-kir-step4

## 2. 几何意义

三维自由波在 $(x,t)$ 处的取值，由以 $x$ 为球心、$at$ 为半径的球面上的初速度、初位移及初位移的一阶导数决定。完全支撑在球面内部并与球面相隔正距离的初始扰动不影响这个取值。

## 3. 例题与解答

> [!example] 自拟例题
> 初始位移 $|x|^2$、速度零时求解。

**解：** 由[[球面平均算子#^pde-mean|球面平均算子]]，$M_\varphi=|x|^2+a^2t^2$，对 $tM_\varphi$ 求导得 $|x|^2+3a^2t^2$。 ^use-kir-example

## 4. 反例与条件辨析

若把第一项写成 $M_\varphi$，上例二阶时间导数只剩 $2a^2$，与空间项 $6a^2$ 不符。

> [!abstract]- 在哪里用到 · 5
> [[二维波的Poisson公式#^use-diskwave-step1|二维波的 Poisson 公式 · 证明]] · [[三维受迫波的推迟势#^use-ret-step1|三维受迫波的推迟势 · 证明]] · [[三维惠更斯原理与二维波尾#^use-huygens-step1|三维惠更斯原理与二维波尾 · 证明]] · [[能量空间中的强解#^use-strongsol-step1|能量空间中的强解 · 推导]] · [[三维波核与初速度点质量#^use-wavekernel-example|三维波核与初速度点质量 · 例题]]

**对应题目**　[[数学物理方程/作业/作业十二#题 1：证明三维 Kirchhoff 球面公式|作业十二 · 第 1 题]] · [[数学物理方程/期末重点习题#07　三维波：用球面对称性计算积分|期末重点习题 · 第 07 题]] · [[数学物理方程/讲义/期末速成讲义#07　三维波：为什么公式里有一个球面|速成讲义 · 第 07 题]]

---

[[高维波动方程的柯西问题#分篇索引|15 · 单元索引]] · [[高维波动方程的柯西问题#^entries-kir|单元连读 · 3. 三维波動方程的 Kirchhoff 球面公式与经典解核验（课件第 30—37 页）]]
