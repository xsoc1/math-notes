---
title: "Lindeberg 与 Feller 条件"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定义
source_volume: 下册
source_chapter: "第 21 章"
section: "21.1"
source_pages: "PDF 218–223"
reference: "§21.1.4 Lindeberg-Feller 中心极限定理"
sequence: 2100104
focus: "比较单项的最大方差和所有大跳的二阶矩之和。"
aliases: ["袁书下册 · Lindeberg 与 Feller 条件"]
---

# Lindeberg 与 Feller 条件

> [!note] 定义 · 21.01.04
> 行独立中心化阵列，先标准化为 $\sum_k EX_{nk}^2=1$。Lindeberg 条件为 $\sum_kE[X_{nk}^2;|X_{nk}|>\epsilon]\to0$ 对每个 $\epsilon>0$ 成立；Feller 条件为 $\max_k EX_{nk}^2\to0$。

^lindeberg

## 1. 判定与推导

把单项二阶矩在 $\epsilon$ 处分开，最大者不超过 $\epsilon^2$ 加全部大跳能量，先令 $n\to\infty$ 再令 $\epsilon\downarrow0$ 得前者推出后者。

## 2. 几何与概率意义

Feller 条件限制单项方差占总方差的最大比例。Lindeberg 条件进一步考察超过给定阈值的部分合计贡献了多少二阶矩。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 把有界中心同律变量除以总标准差，若单项方差非零，哪个条件易查？

**解：** 最终所有大跳项为空，前者成立。

## 4. 反例与边界

每行 $n$ 项各以 $1/(2n)$ 取正负一、否则零。单项方差 $1/n$，但大跳能量之和仍为一。

---

[[第 21 章 中心极限定理#^entry-lindeberg|返回 §21.1.4 Lindeberg-Feller 中心极限定理]] · [[下册问题索引#7. 什么时候正态逼近可靠？|问题 7]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 218–223。

> [!info]- 使用处 · 高等概率论下册
> - [[Lindeberg–Feller 中心极限定理#^feller-clt|Lindeberg–Feller 中心极限定理：陈述用到Lindeberg 条件]]
> - [[Lyapunov 中心极限定理#^use-lyapunov-proof0-3|Lyapunov 中心极限定理：证明用到Lindeberg 条件]]
> - [[经典阵列正态收敛准则#^array-clt|经典阵列正态收敛准则：陈述用到Lindeberg 条件]]
