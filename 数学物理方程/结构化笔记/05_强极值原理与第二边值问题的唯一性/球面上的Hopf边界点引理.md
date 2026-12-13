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
> $u$ 在球内调和且连续到边界，$p$ 是球面点，对每个内点 $x$ 都有 $u(x)>u(p)$。记 $\nu(p)$ 为单位外法向。对满足 $e\cdot\nu(p)<0$ 的单位向量 $e$（包括 $-\nu(p)$），若单侧方向导数存在，则 $D_eu(p)>0$。最大值情形反号。

^pde-hopf

## 1. 怎样从正的函数值推出严格斜率

### 1.1　构造能计算斜率的下界

**证明：** 平移球心至零。在 $R/2\le r\le R$ 上取 $v=e^{-\lambda r^2}-e^{-\lambda R^2}$，它在外球面为零，在 $R/2\le r<R$ 时为正。由[[径向Laplace公式#^pde-rad|径向 Laplace 公式]]， ^use-hopf-step1

$$
\Delta v=(4\lambda^2r^2-2n\lambda)e^{-\lambda r^2}>0\quad(\lambda>2n/R^2).
$$

内球面紧，$u-u(p)$ 在其上有正最小值 $m$。取 $\varepsilon=m/\max_{r=R/2}v$。内球面上 $\varepsilon v\le m$，外球面上由连续性有 $u\ge u(p)$，故 $w=u-u(p)-\varepsilon v$ 在两面均非负。若内部有负最小值，应有 $\Delta w\ge0$，这与 $\Delta w=-\varepsilon\Delta v<0$ 矛盾。

### 1.2　在接触点除以步长

$e\cdot p<0$，故 $|p+he|^2=R^2+2hp\cdot e+h^2<R^2$ 对充分小的 $h>0$ 成立。用 $w\ge0$，除以 $h$ 再取极限得 $D_eu(p)\ge-2\varepsilon\lambda e^{-\lambda R^2}p\cdot e>0$。对 $-u$ 即得另一种符号。 $\square$

## 2. 几何意义

在球面接触点附近选取一个法向导数可以直接算出的辅助函数，用比较原理把它的斜率估计传给原函数。

## 3. 例题与解答

> [!example] 自拟例题
> 单位球取 $u=1-x_1,p=e_1$，沿内向单位向量 $e$ 求导。

**解：** $D_eu=-e_1\cdot e>0$，越接近切向越小。

## 4. 反例与条件辨析

若 $n\ge2$，例中切线 $p+he_2$ 在 $h\ne0$ 时位于球外。即使将 $u=1-x_1$ 延拓到全空间，沿 $e_2$ 的导数也为零，切向没有严格正号。

> [!abstract] 在哪里用到 · 1
> [[一般区域的边界强极值原理#^use-domainhopf-step1|一般区域的边界强极值原理 · 证明]]

**对应题目**　[[数学物理方程/作业/作业三#题 4：边界点沿内向斜方向的严格导数|作业三 · 第 4 题]]

---

[[强极值原理与第二边值问题的唯一性#分篇索引|05 · 单元索引]] · [[强极值原理与第二边值问题的唯一性#^entries-hopf|单元连读 · 5.1.2 球面上的 Hopf 边界点定理]]
