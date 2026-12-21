---
title: "正交展开与 Parseval 等式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-07]
note_type: "定理"
source_chapter: "07　初边值问题的分离变量法"
focus: "怎样由有限项误差推出全部能量"
---

# 07.07　正交展开与 Parseval 等式

> [!important] 定理 07.07
> 若 $(e_j)$ 是 Hilbert 空间的完备正交规范系，内积第一变量线性，则 $\|f\|^2=\sum_j|\langle f,e_j\rangle|^2$。

^pde-parseval

## 1. 怎样由有限项误差推出全部能量

**证明：** 令 $S_N=\sum_{j\le N}\langle f,e_j\rangle e_j$，则 $f-S_N$ 与前 $N$ 项正交。由勾股恒等式得 $\|f-S_N\|^2=\|f\|^2-\sum_{j\le N}|\langle f,e_j\rangle|^2$，先得到 %%旁引%%[[泛函分析/结构化笔记/06_Hilbert空间与正交方法/Bessel不等式#^fa-06-14|Bessel 不等式]]。 ^use-parseval-bessel

完备指有限线性组合稠密。任给 $\varepsilon$ 选这样的 $q$ 使 $\|f-q\|<\varepsilon$，对包含全部所用项的 $N$，由最佳逼近得 $\|f-S_N\|\le\|f-q\|$，令 $N$ 增大即得等式。对正弦系，[[高等概率论/结构化笔记/01_上册_测度论基础/11 局部紧空间上的测度与Riesz表示/紧支撑连续函数的稠密性#^ccd|连续紧支函数在平方可积空间稠密]]，奇延拓后由 [[Fejér核与Fourier唯一性#^pde-fejer|Fejér 核与 Fourier 唯一性]]一致逼近，限制回来即证完备。 $\square$ ^use-parseval-step2

## 2. 几何意义

正交性使有限部分和的范数平方等于各项范数平方之和。正交系的完备性进一步保证余项的范数趋于零。

## 3. 例题与解答

> [!example] 自拟例题
> 未归一化的正弦系怎样写？

**解：** 由[[固定端的全部本征振型#^pde-sines|固定端的全部本征振型]]知 $\|s_m\|^2=L/2$，故 $\|f\|_2^2=(L/2)\sum|b_m|^2$。 ^use-parseval-example

## 4. 反例与条件辨析

平面中只取一个单位向量，垂直于它的非零向量所有现有坐标都为零。正交不自动保证完备。

> [!abstract] 在哪里用到 · 1
> [[固定端波动级数的经典可微性#^use-wseries-step2|固定端波动级数的经典可微性 · 证明 1.2]]

**对应题目**　[[数学物理方程/作业/作业六#题 1：$L^2$ 空间内积|作业六 · 第 1 题]] · [[数学物理方程/作业/作业六#题 4：Parseval 恒等式|作业六 · 第 4 题]]

---

[[初边值问题的分离变量法#分篇索引|07 · 单元索引]] · [[初边值问题的分离变量法#^entries-proj|单元连读 · 4. Fourier 正弦系数：函数空间中的正交投影]]
