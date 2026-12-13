---
title: "幂和的 cᵣ 不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch14]
note_type: 定理
source_volume: 下册
source_chapter: "第 14 章"
section: "14.1"
source_pages: "PDF 36–38"
reference: "§14.1.3 概率论中的 cᵣ 不等式"
sequence: 1400105
focus: "凸幂放大同向叠加，凹幂更看重分散。"
aliases: ["袁书下册 · 幂和的 cᵣ 不等式"]
---

# 幂和的 cᵣ 不等式

> [!note] 定理 · 14.01.05
> 实数 $x_i$ 与 $r>0$ 满足
>
> $$
> |\sum_{i=1}^n x_i|^r\le n^{(r-1)_+}\sum_i|x_i|^r.
> $$

^power-sum

## 1. 证明

**证明：** 先取绝对值。$r\ge1$ 时对均匀经验分布用[[高等概率论/结构化笔记/01_上册_测度论基础/09 Lebesgue空间与一致可积性/Jensen 不等式#^jens|凸性]]再乘 $n^r$；$r<1$ 时对 $u,v\ge0$ 把二者除以非零总和，用 $s^r\ge s$ 于单位区间，归纳即得。 $\square$ ^use-power-sum-proof0-1

## 2. 几何与概率意义

指数大于 $1$ 时，凸性使同向相加后的幂可能超过各项幂的和；指数在 $(0,1]$ 内时，非负数的幂函数满足次可加性。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 怎样由两个有限 $r$ 阶矩推出和的矩有限？

**解：** 取 $n=2$ 后积分，不用独立。

## 4. 反例与边界

反向一般不成立，令 $Y=-X$ 且 $X$ 无该阶矩。若独立则由乘积积分选一个固定 $y$ 使 $E|X+y|^r<\infty$，再减常数即可。

---

[[第 14 章 概率不等式#^entry-power-sum|返回 §14.1.3 概率论中的 cᵣ 不等式]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 36–38。

> [!info]- 使用处 · 高等概率论下册
> - [[Marcinkiewicz–Zygmund 矩不等式#^use-mz-moment-proof0-3|Marcinkiewicz–Zygmund 矩不等式：证明用到幂和估计]]
> - [[Rosenthal 不等式#^use-rosenthal-proof0-2|Rosenthal 不等式：证明用到幂和界]]
