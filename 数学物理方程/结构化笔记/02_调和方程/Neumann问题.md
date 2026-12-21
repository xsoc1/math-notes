---
title: "Neumann 问题"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-02]
note_type: "定义"
source_chapter: "02　调和方程"
focus: "为什么要先认清外法线"
---

# 02.08　Neumann 问题

> [!info] 定义 02.08
> 第二边值问题在光滑区域 $\Omega$ 内给 $-\Delta u=f$，在边界给 $\partial_\nu u=g$，其中 $g\in C(\partial\Omega)$，$\nu$ 是单位外法向。经典解 $u\in C^2(\Omega)\cap C(\overline\Omega)$ 在域内逐点满足方程，在每个边界点由域内取单侧差商所得的外法向导数存在并等于 $g$。

^pde-neu

## 1. 为什么要先认清外法线

在 $(0,L)$ 上按%%依据%%[[外法向导数#^pde-normal|外法向导数]]的定义，左端是 $-u'(0)=g_0$，右端是 $u'(L)=g_L$。设 $f\in C([0,L])$。由 $u''=-f$ 知 $u'$ 在两端有有限极限，由中值定理它们就是端点的单侧导数。从左端积分得 $u'(x)=-g_0-\int_0^x f(s)\,ds$。右端要求 $g_0+g_L=-\int_0^L f(s)\,ds$，第二次积分留下的常数不受这两项约束。 ^use-neu-step1

## 2. 几何意义

Neumann 条件规定边界上的外法向导数。给解加上常数不改变这个导数，所以单靠这类边界数据无法确定加法常数。

## 3. 例题与解答

> [!example] 自拟例题
> 解 $u''=0,\ g_0=-2,\ g_1=2$ 并令区间平均为零。

**解：** $u'=2$，故 $u=2x+C$。$\int_0^1u=1+C=0$ 给 $C=-1$。

## 4. 反例与条件辨析

$u''=0$ 时两端都给外向导数 $1$，就要求恒定斜率既是 $-1$ 又是 $1$，无解。

> [!abstract] 在哪里用到 · 2
> [[Neumann相容条件#^pde-compat|Neumann 相容条件 · 陈述]] · [[Neumann内问题模常数唯一#^pde-nuuniq|Neumann 内问题模常数唯一 · 陈述]]

---

[[调和方程#分篇索引|02 · 单元索引]] · [[调和方程#^entries-neu|单元连读 · 2.3.2 第二边值问题（Neumann 问题）]]
