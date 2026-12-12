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
> 三维全空间 $a>0$，用[[PDE15_02_球面平均算子#^pde-mean|球面平均算子]]记 $M$。设 $\varphi\in C^3,\psi\in C^2$。自由波的唯一经典解为
>
> $$
> u(x,t)=\partial_t[tM_\varphi(x,at)]+tM_\psi(x,at).
> $$

^pde-kir

## 1. 如何从半径零点恢复三维波

### 1.1　任一解为什么只能取这个值

**证明：** 由[[PDE15_04_三维径向降维恒等式#^pde-reduce|三维径向降维恒等式]]，固定 $x$ 的奇函数 $V$ 满足一维自由波，初值为 $F(r)=rM_\varphi(x,r),G(r)=rM_\psi(x,r)$。用[[PDE13_02_达朗贝尔公式#^pde-dal|达朗贝尔公式]]后对 $r$ 求导，代入零点，得 ^use-kir-step1

$$
V_r(0,t)=\tfrac12(F'(-at)+F'(at))+\tfrac1{2a}(G(at)-G(-at)).
$$

$F'$ 偶、$G$ 奇，故得 $F'(at)+G(at)/a$，展开即所给公式。

### 1.2　候选式为什么真是解

写 $W_f=tM_f(x,at)$。链式法则与[[PDE15_03_Darboux球平均方程#^pde-darboux|Darboux 球平均方程]]给 $(W_f)_{tt}=2aM_r+a^2tM_{rr}=a^2\Delta_x W_f$。又 $W_f(0)=0,(W_f)_t(0)=f,(W_f)_{tt}(0)=0$，末项用到平均的半径导数在零点消失。故 $\partial_tW_\varphi+W_\psi$ 接上两组初值。位移多求一次时间导数，所以要求三阶连续可微。 $\square$ ^use-kir-step4

## 2. 几何意义

一点的读数只用半径 $at$ 球面上的速度以及位移和其一阶导数。

## 3. 例题与解答

> [!example] 自拟例题
> 初始位移 $|x|^2$、速度零时求解。

**解：** 由[[PDE15_02_球面平均算子#^pde-mean|球面平均算子]]，$M_\varphi=|x|^2+a^2t^2$，对 $tM_\varphi$ 求导得 $|x|^2+3a^2t^2$。 ^use-kir-example

## 4. 反例与条件辨析

若把第一项写成 $M_\varphi$，上例二阶时间导数只剩 $2a^2$，与空间项 $6a^2$ 不符。

> [!abstract]- 在哪里用到 · 5
> [[PDE15_06_二维波的Poisson公式#^use-diskwave-step1|二维波的 Poisson 公式 · 证明]] · [[PDE15_07_三维受迫波的推迟势#^use-ret-step1|三维受迫波的推迟势 · 证明]] · [[PDE15_08_三维惠更斯原理与二维波尾#^use-huygens-step1|三维惠更斯原理与二维波尾 · 证明]] · [[PDE17_20_能量空间中的强解#^use-strongsol-step1|能量空间中的强解 · 推导]] · [[PDE17_29_三维波核与初速度点质量#^use-wavekernel-example|三维波核与初速度点质量 · 例题]]

**对应题目**　[[数学物理方程/作业/作业十二#题 1：证明三维 Kirchhoff 球面公式|作业十二 · 第 1 题]]

---

[[00_PDE定义与定理#15　高维波动方程的柯西问题|分篇目录 · 15]] · [[15_高维波动方程的柯西问题#^entries-kir|单元连读 · 3. 三维波動方程的 Kirchhoff 球面公式与经典解核验（课件第 30—37 页）]]
