---
title: "全空间受迫波的 Fourier 表示"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-15]
note_type: "定理"
source_chapter: "15　高维波动方程的柯西问题"
focus: "为什么零频不能直接相除"
---

# 15.09　全空间受迫波的 Fourier 表示

> [!important] 定理 15.09
> 设 $a>0$，考虑全空间波动方程 $u_{tt}-a^2\Delta u=f$，初值 $u(\cdot,0)=\varphi,\ u_t(\cdot,0)=\psi$。设 $\varphi,\psi\in\mathcal S(\mathbb R^n)$，$f$ 关于时间连续取值于该空间。记 $\omega=a|\xi|,\ S_\omega(t)=\sin(\omega t)/\omega$，$S_0(t)=t$。则对 $t\ge0$，解的空间 Fourier 变换为
>
> $$
> \begin{aligned}\widehat u(\xi,t)&=\cos(\omega t)\widehat\varphi(\xi)+S_\omega(t)\widehat\psi(\xi)\\&\quad+\int_0^t S_\omega(t-s)\widehat f(\xi,s)\,ds.\end{aligned}
> $$

^pde-wavefourier

## 1. 为什么零频不能直接相除

**证明：** 先在 $C^2([0,T];\mathcal S(\mathbb R^n))$ 中求解，$T>0$ 任意。由 [[Fourier变换#^pde-fourier|Fourier 变换]]，$\widehat{\Delta u}=-|\xi|^2\widehat u$，所以每个频率满足 $\widehat u_{tt}+\omega^2\widehat u=\widehat f$。非零频率取两个齐次解恢复初值，再加上[[受迫振型与共振#^pde-osc|受迫响应]]。零频率直接积两次，得 $\widehat\varphi(0)+t\widehat\psi(0)+\int_0^t(t-s)\widehat f(0,s)ds$，与连续极限相同。 ^use-wavefourier-step1

反过来，用右端定义候选频谱。两个乘子 $\cos(\omega t)$ 与 $S_\omega(t)$ 在原点附近都可展开成 $|\xi|^2$ 的幂级数；在 $|\xi|\ge1$ 上，它们及其前两阶时间导数的各阶频率导数至多按多项式增长，估计对 $0\le t\le T$ 一致。又 $|S_\omega(t)|\le t$，$\widehat f(\cdot,s)$ 的每个 Schwartz 半范数在 $[0,T]$ 上有界，故时间积分仍属 $\mathcal S$。对时间积分求导两次，上限项依次为零和 $\widehat f(\xi,t)$，因为 $S_\omega(0)=0,\ S'_\omega(0)=1$。候选频谱因而对时间二次连续可微，数据的[[Schwartz空间#^pde-schwartz|快速衰减]]给出[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/积分号下取极限与求导#^param|积分号下求导所需的可积控制]]。故可逆变换并逐项核验方程与两项初值。 $\square$ ^use-wavefourier-step2

## 2. 几何意义

对空间变量作 Fourier 变换，不同频率的分量就分别满足关于时间的常微分方程。每个频率上的外力只影响相应的振动方程。

## 3. 例题与解答

> [!example] 自拟例题
> 取 $\widehat f(\xi,t)=A(\xi)$，零初值，求源项响应。

**解：** 积分为 $A(\xi)(1-\cos(\omega t))/\omega^2$，在零频率极限为 $A(0)t^2/2$。

## 4. 反例与条件辨析

在全空间，$\widehat\psi(0)$ 是初速度的总积分乘以变换的归一化常数。取 $\varphi=f=0,\ \psi(x)=e^{-|x|^2}$，则 $\widehat\psi(0)\ne0$。若把 $S_0(t)$ 填成零，只改单个频点，不影响逆变换积分；但对 $t>0$，原点处的值将由 $t\widehat\psi(0)$ 变为零，不再与邻近频率的极限相符，零频方程的初速度也变成了零。

**对应题目**　[[数学物理方程/作业/作业九#题 4：用 Fourier 变换解二维和三维波动方程|作业九 · 第 4 题]]

---

[[高维波动方程的柯西问题#分篇索引|15 · 单元索引]] · [[高维波动方程的柯西问题#^entries-wavefourier|单元连读 · 5. 课件练习解析：利用 Fourier 变换求解高维非齐次波动方程]]
