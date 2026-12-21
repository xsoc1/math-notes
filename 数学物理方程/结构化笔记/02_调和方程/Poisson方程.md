---
title: "Poisson 方程"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "给定源项怎样分离调和部分"
---

# 02.02　Poisson 方程

> [!info] 定义 02.02
> 给定 $f$，求满足 $-\Delta u=f$ 的函数，称为 Poisson 方程。这里负号是约定，改写为 $\Delta u=-f$ 时右端也变号。

^pde-poisson

## 1. 给定源项怎样分离调和部分

若先找到一个特解 $p$，由%%依据%%[[线性微分算子与叠加#^pde-linear|线性性]]，$-\Delta(u-p)=f-f=0$。因此剩下的任务是确定一个%%依据%%[[调和函数#^pde-harm|调和函数]]。反之任意调和函数加回 $p$ 都有同一个源项。 ^use-poisson-step1

## 2. 几何意义

各坐标方向上的二阶导数之和为源项的相反数，即 $\sum_{i=1}^n u_{x_ix_i}=-f$。减去一个具有同一源项的特解，剩下的函数就是调和函数。

## 3. 例题与解答

> [!example] 自拟例题
> 在 $n$ 维单位球内求零边值、常源 $f=1$ 的解。

**解：** $\Delta|x|^2=2n$，故先取 $p=-|x|^2/(2n)$，再加常数 $1/(2n)$ 抵消边界值，得 $u=(1-|x|^2)/(2n)$，此时 $\Delta u=-1$。

## 4. 反例与条件辨析

仅凭正源不能推出解为正。上例的特解 $p$ 在非零点严格为负，差别就在边界值。

> [!abstract] 在哪里用到 · 2
> [[Newton位势#^use-newton-step2|Newton 位势 · 推导]] · [[Dirichlet问题#^use-dir-step1|Dirichlet 问题 · 推导]]

---

[[调和方程#分篇索引|02 · 单元索引]] · [[调和方程#^entries-harm|单元连读 · 2.1 调和方程与泊松方程]]
