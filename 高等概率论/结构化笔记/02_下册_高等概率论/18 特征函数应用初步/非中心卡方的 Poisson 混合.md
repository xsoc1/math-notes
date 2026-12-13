---
title: "非中心卡方的 Poisson 混合"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch18]
note_type: 定理
source_volume: 下册
source_chapter: "第 18 章"
section: "18.2"
source_pages: "PDF 153–156"
reference: "§18.2.1 非中心χ²分布"
sequence: 1800202
focus: "用中心卡方分布的 Poisson 混合表示非中心卡方分布。"
aliases: ["袁书下册 · 非中心卡方的 Poisson 混合"]
---

# 非中心卡方的 Poisson 混合

> [!note] 定理 · 18.02.02
> 若 $K\sim\mathrm{Pois}(\delta/2)$，给定 $K$ 后取中心卡方 $r+2K$ 自由度，则混合律为 $\chi^2(r,\delta)$。

^poisson-mix

## 1. 证明

**证明：** 对 $t<1/2$ 取期望得 $(1-2t)^{-r/2}E[(1-2t)^{-K}]$，代入 Poisson 级数即[[非中心卡方分布#^chi-square|非中心卡方]]的矩母函数。 ^use-poisson-mix-proof0-1

两函数在零附近有限，解析延拓至相应竖带的虚轴后用[[特征函数唯一性定理#^unique-cf|唯一性]]。 $\square$ ^use-poisson-mix-proof0-2

## 2. 几何与概率意义

非中心卡方分布可以表示成若干中心卡方分布的混合。混合时自由度每次增加两个，各项的权重由 Poisson 分布给出。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 求期望？

**解：** 条件均值 $r+2K$ 再平均给 $r+\delta$。

## 4. 反例与边界

固定增加 $\delta$ 个自由度通常错误，混合还多出条件均值的方差 $2\delta$。

---

[[第 18 章 特征函数应用初步#^entry-poisson-mix|返回 §18.2.1 非中心χ²分布]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 153–156。
