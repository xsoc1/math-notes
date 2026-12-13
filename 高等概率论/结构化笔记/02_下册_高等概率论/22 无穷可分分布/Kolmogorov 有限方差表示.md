---
title: "Kolmogorov 有限方差表示"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch22]
note_type: 定理
source_volume: 下册
source_chapter: "第 22 章"
section: "22.2"
source_pages: "PDF 260–263"
reference: "§22.2.3 Kolmogorov 表示"
sequence: 2200205
focus: "方差按跳量大小分配，零点份额是高斯方差。"
aliases: ["袁书下册 · Kolmogorov 有限方差表示"]
---

# Kolmogorov 有限方差表示

> [!note] 定理 · 22.02.05
> 设 $X$ 的分布无穷可分，典范参数为 $(\gamma,G)$，特征函数为 $e^{q(t)}$，$q$ 为在零点取值零的连续对数。则 $X$ 有有限二阶矩当且仅当 $K(dx)=(1+x^2)G(dx)$ 有限。此时
>
> $$
> q=itm+\int (e^{itx}-1-itx)x^{-2}dK,
> $$
>
> 零点核为 $-t^2/2$，
>
> $$
> m=EX,\ K(\mathbb R)=\operatorname{Var}X.
> $$

^kolmogorov-form

## 1. 证明

**证明：** 若方差有限，[[指数余项与特征函数的局部展开#^remainder|二阶展开]]给 ^use-kolmogorov-form-proof0-1

$$
-2\Re q(t)/t^2\to\operatorname{Var}X.
$$

由[[Lévy–Khinchin 表示定理#^lk-representation|典范表示]]，左侧是 $2(1-\cos tx)/(t^2x^2)$ 对 $K$ 的积分（$x=0$ 时取 $1$）。核非负且逐点趋于 $1$，由[[高等概率论/结构化笔记/01_上册_测度论基础/07 Lebesgue积分与数学期望/Fatou 引理#^fatou|Fatou 引理]]得 $K(\mathbb R)\le\operatorname{Var}X<\infty$。 ^use-kolmogorov-form-proof0-3

反之，若 $K$ 有限，则 $\int |x|\,dG<\infty$。把线性差积入 $m=\gamma+\int x\,dG$，由二阶余项界及控制收敛得 $q=itm-t^2K(\mathbb R)/2+o(t^2)$。

将指数还原成特征函数，二次项还包括 $(itm)^2/2$，故

$$
E\frac{2(1-\cos tX)}{t^2}
=\frac{2(1-\Re e^{q(t)})}{t^2}
\longrightarrow K(\mathbb R)+m^2.
$$

由 Fatou 引理得 $EX^2\le K(\mathbb R)+m^2<\infty$。再比较特征函数的一、二次项，得 $EX=m$、$EX^2=K(\mathbb R)+m^2$，即得所求。 $\square$

## 2. 几何与概率意义

方差测度按跳跃幅度记录各部分对方差的贡献。原点处的质量对应高斯部分，其余部分反映不同幅度的跳跃。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 强度二、跳量三时 $K$ 是什么？

**解：** $18\delta_3$，均值为六。

## 4. 反例与边界

以无二阶矩的 Cauchy 变量作跳量，正强度下仅一次跳跃已有无穷二阶矩。

---

[[第 22 章 无穷可分分布#^entry-kolmogorov-form|返回 §22.2.3 Kolmogorov 表示]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 260–263。

> [!info]- 使用处 · 高等概率论下册
> - [[方差测度收敛与方差损失#^variance-limit|方差测度收敛与方差损失：陈述用到方差测度]]
> - [[中心化有界方差阵列的极限#^use-centered-limit-proof0-1|中心化有界方差阵列的极限：证明用到方差表示]]
> - [[稳定律的指数与特征函数#^use-stable-exponent-solution1|稳定律的指数与特征函数：例解用到方差测度]]
