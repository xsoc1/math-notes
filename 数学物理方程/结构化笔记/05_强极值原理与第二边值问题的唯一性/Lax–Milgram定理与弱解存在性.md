---
title: "Lax–Milgram 定理与弱解存在性"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-05]
note_type: "定理"
source_chapter: "05　强极值原理与第二边值问题的唯一性"
focus: "为什么下界既给唯一性又帮助证明存在"
---

# 05.12　Lax–Milgram 定理与弱解存在性

> [!important] 定理 05.12
> 实 Hilbert 空间上有界双线性型 $b$ 满足[[双线性型的强制性#^pde-coercive|强制性]]，常数为 $\alpha$。对每个有界线性泛函 $F$，存在唯一 $u$ 使 $b(u,v)=F(v)$ 对所有 $v$ 成立，且 $\|u\|\le\|F\|/\alpha$。

^pde-lax

## 1. 为什么下界既给唯一性又帮助证明存在

### 1.1　把方程写成向量等式

**证明：** 实 Hilbert 空间上非零有界泛函 $G$ 的核是闭超平面。取核外一点并减去它在核上的正交投影，归一化得单位向量 $e$。投影存在是因为最小化距离的点列由平行四边形恒等式成为基本列，闭性给极限，沿子空间各方向取一阶变分得正交。因 $v-G(v)e/G(e)$ 在核中，$G(v)=\langle G(e)e,v\rangle$；零泛函取零向量。表示唯一且范数相等。

由上述 [[泛函分析/结构化笔记/08_Riesz表示与变分问题/Hilbert空间的Riesz表示#^fa-08-01|Riesz 表示]]写 $b(u,v)=\langle Au,v\rangle,F(v)=\langle f,v\rangle$。唯一性给 $A$ 线性，有界性给 $\|Au\|\le C\|u\|$。由 $\alpha\|u\|^2\le\langle Au,u\rangle\le\|Au\|\|u\|$ 得下界。 ^use-lax-riesz

### 1.2　先闭再稠密

若 $Au_j$ 收敛，下界使 $u_j$ 为基本列，完备性给 $u_j\to u$，连续性给极限 $Au$。故值域闭。若 $w$ 垂直于值域，取 $Aw$ 得 $0=b(w,w)\ge\alpha\|w\|^2$，故 $w=0$。由[[泛函分析/结构化笔记/06_Hilbert空间与正交方法/正交分解定理#^fa-06-24|正交分解定理]]，闭子空间的正交补为零时，只能是全空间。解出 $Au=f$ 后下界给唯一性和估计。 $\square$ ^use-lax-onto

## 2. 几何意义

范数下界保证代表算子的值域闭。再证明值域的正交补只有零向量，就能推出它的值域是整个空间。

## 3. 例题与解答

> [!example] 自拟例题
> 零端点 $-u''=f\in L^2(0,1)$ 是否有弱解？

**解：** 取[[泛函分析/结构化笔记/06_Hilbert空间与正交方法/零边界能量空间#^fa-06-09|零边界能量空间]] $H_0^1$，用[[零边值Poincaré不等式#^pde-poin|零边值 Poincaré 不等式]]控制 $\int fv$，梯度内积强制且有界，故有唯一弱解。 ^use-lax-example

## 4. 反例与条件辨析

在全 $H^1$ 上用相同梯度型，取 $F(v)=\int v$，代 $v=1$ 得零等于区间长度，不可解。

---

[[强极值原理与第二边值问题的唯一性#分篇索引|05 · 单元索引]] · [[强极值原理与第二边值问题的唯一性#^entries-weakell|单元连读 · 5.4.4 延伸视角：弱形式与 Lax-Milgram 定理预览]]
