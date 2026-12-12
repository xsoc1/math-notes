---
title: "球面上的 Hopf 边界点引理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-05]
note_type: "引理"
source_chapter: "05　强极值原理与第二边值问题的唯一性"
focus: "怎样从正的函数值推出严格斜率"
---

# 05.02　球面上的 Hopf 边界点引理

> [!important] 引理 05.02
> $u$ 在球内调和且连续到边界，$p$ 是球面点，对每个内点 $x$ 都有 $u(x)>u(p)$。对与内法线夹角锐的单位向量 $e$，若单侧方向导数存在，则 $D_eu(p)>0$。最大值情形反号。

^pde-hopf

## 1. 怎样从正的函数值推出严格斜率

### 1.1　构造能计算斜率的下界

**证明：** 平移球心至零。在 $R/2\le r\le R$ 上取 $v=e^{-\lambda r^2}-e^{-\lambda R^2}$，它在外面为零，内部为正。由[[PDE02_04_径向Laplace公式#^pde-rad|径向 Laplace 公式]]， ^use-hopf-step1

$$
\Delta v=(4\lambda^2r^2-2n\lambda)e^{-\lambda r^2}>0\quad(\lambda>2n/R^2).
$$

内球面紧，$u-u(p)$ 在其上有正最小值 $m$。取 $\varepsilon=m/\max_{r=R/2}v$。则 $w=u-u(p)-\varepsilon v$ 在两面均非负。若内部有负最小值，应有 $\Delta w\ge0$，这与 $\Delta w=-\varepsilon\Delta v<0$ 矛盾。

### 1.2　在接触点除以步长

$e\cdot p<0$，故 $|p+he|^2=R^2+2hp\cdot e+h^2<R^2$ 对充分小的 $h>0$ 成立。用 $w\ge0$，除以 $h$ 再取极限得 $D_eu(p)\ge-2\varepsilon\lambda e^{-\lambda R^2}p\cdot e>0$。对 $-u$ 即得另一种符号。 $\square$

## 2. 几何意义

用一张在接触点斜率已知的曲面从下托住图面，得到比非负更强的结论。

## 3. 例题与解答

> [!example] 自拟例题
> 单位球取 $u=1-x_1,p=e_1$，沿内向单位向量 $e$ 求导。

**解：** $D_eu=-e_1\cdot e>0$，越接近切向越小。

## 4. 反例与条件辨析

若允许切向，例中沿第二轴导数为零；严格正号确实需要锐角。

> [!abstract] 在哪里用到 · 1
> [[PDE05_03_一般区域的边界强极值原理#^use-domainhopf-step1|一般区域的边界强极值原理 · 证明]]

**对应题目**　[[数学物理方程/作业/作业三#题 4：边界点沿内向斜方向的严格导数|作业三 · 第 4 题]]

---

[[00_PDE定义与定理#05　强极值原理与第二边值问题的唯一性|分篇目录 · 05]] · [[05_强极值原理与第二边值问题的唯一性#^entries-hopf|单元连读 · 5.1.2 球面上的 Hopf 边界点定理]]
