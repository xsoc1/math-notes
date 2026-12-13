---
title: "Lindeberg–Lévy 中心极限定理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.1"
source_pages: "PDF 217–218"
reference: "§21.1.3 Lindeberg-Lévy 中心极限定理"
sequence: 2100103
focus: "中心化消去一阶项，平方根尺度恰使二阶项累计为有限非零量。"
aliases: ["袁书下册 · Lindeberg–Lévy 中心极限定理"]
---

# Lindeberg–Lévy 中心极限定理

> [!note] 定理 · 21.01.03
> 设 $X_1,X_2,\ldots$ 独立同分布，公共均值为 $\mu$，公共方差为 $0<\sigma^2<\infty$。记 $\bar X=n^{-1}\sum_{k=1}^nX_k$，则
>
> $$
> \sqrt n(\bar X-\mu)/\sigma\Rightarrow N(0,1).
> $$

^iid-clt

## 1. 证明

**证明：** 令 $Y=(X_1-\mu)/\sigma$，则 $EY=0$，$EY^2=1$。对每个固定的 $t\in\mathbb R$，由特征函数的[[指数余项与特征函数的局部展开#^remainder|二阶展开]]得 ^use-iid-clt-proof0-1

$$
\phi_Y(t/\sqrt n)=1-t^2/(2n)+o(1/n).
$$

由独立同分布性，$\sqrt n(\bar X-\mu)/\sigma$ 的特征函数是上式的 $n$ 次幂。对固定的 $t$，当 $n\to\infty$ 时，这个幂趋于 $e^{-t^2/2}$。

极限是[[正态与常见分布的特征函数#^normal-cf|标准正态分布的特征函数]]，故由 [[Lévy 连续性定理#^continuity-cf|Lévy 连续性定理]]得到所述分布收敛。 $\square$ ^use-iid-clt-proof0-4

## 2. 几何与概率意义

减去均值后，特征函数展开式中的一次项为零。方差归一化使二次项恰为 $-t^2/(2n)$，所以取 $n$ 次幂后得到标准正态分布的特征函数。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若样本来自 $[0,1]$ 上的均匀分布，应如何标准化样本均值？

**解：** 此时 $\mu=1/2$，$\sigma^2=1/12$，所以标准化统计量是 $\sqrt{12n}(\bar X-1/2)$。由本定理，它依分布收敛于标准正态分布。

## 4. 反例与边界

共同复制一个标准正态，标准化平均变为 $\sqrt n X$，边缘同律不能代替独立。

---

[[第 21 章 中心极限定理#^entry-iid-clt|返回 §21.1.3 Lindeberg-Lévy 中心极限定理]] · [[下册问题索引#10. 为什么单次正态极限不能代替重对数律？|问题 10]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 217–218。

> [!info]- 使用处 · 高等概率论下册
> - [[中心极限定理的标准化#^use-clt-solution1|中心极限定理的标准化：例解用到同律中心极限定理]]
> - [[De Moivre–Laplace 定理#^use-binomial-clt-proof0-1|De Moivre–Laplace 定理：证明用到同律中心极限定理]]
> - [[Lyapunov 中心极限定理#^use-lyapunov-boundary1|Lyapunov 中心极限定理：辨析用到同律定理]]
> - [[多维中心极限定理#^use-vector-clt-proof0-1|多维中心极限定理：证明用到标量中心极限定理]]
> - [[Delta 方法#^use-delta-solution1|Delta 方法：例解用到样本均值极限]]
> - [[古典极限问题的阵列形式#^use-classical-solution1|古典极限问题的阵列形式：例解用到同律中心极限定理]]
> - [[独立部分和的 L 族#^use-class-l-solution1|独立部分和的 L 族：例解用到同律中心极限定理]]
> - [[同律部分和的吸引场#^use-attraction-solution1|同律部分和的吸引场：例解用到中心极限定理]]
> - [[正态吸引场的截断矩判据#^use-gaussian-domain-proof0-1|正态吸引场的截断矩判据：证明用到同律中心极限定理]]
