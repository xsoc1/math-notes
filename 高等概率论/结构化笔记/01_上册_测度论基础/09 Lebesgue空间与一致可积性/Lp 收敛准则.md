---
title: "Lp 收敛准则"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.3"
source_pages: "PDF 241–246"
aliases: ["袁书上册 · Lp 收敛准则"]
---

# Lp 收敛准则

> [!note] 定理 · 09.03.05
> 在概率空间上设 $0<p<\infty$，$X_n,X\in L^p$，若 $X_n$ [[依概率收敛#^ip|依概率收敛]]于 $X$，则以下三条等价：$L^p$ 收敛、$|X_n|^p$ [[一致可积性#^ui|一致可积]]、$E|X_n|^p\to E|X|^p$。

^lpcrit

## 证明与推导

**证明：** $L^p$ 收敛推出矩收敛：$p\ge1$ 用[[Minkowski 不等式#^mink|Minkowski 不等式]]，否则用[[幂和不等式#^cr|幂和不等式]]得幂差绝对值不超过差的幂。矩收敛时令 $Y_n=|X_n|^p,Y=|X|^p$，由[[依概率收敛的连续映射定理#^ipc|依概率收敛的连续映射定理]]和[[控制收敛定理#^dct|控制收敛定理]]有 $E\min(Y_n,Y)\to EY$，故 $E|Y_n-Y|\to0$，用[[Vitali 收敛定理#^vitali|Vitali 收敛定理]]得一致可积。反向由[[幂和不等式#^cr|幂和界]]及[[一致可积的小集判据#^uit|一致可积的小集判据]]得 $|X_n-X|^p$ 一致可积，再用 Vitali。 $\square$

## 几何直观

概率靠近只管底面，矩的守恒排除高度流失。

## 例题

> [!example] 有统一 $q>p$ 阶矩界呢？

**解：** 对 $Y_n$ 用[[de la Vallée Poussin 判据#^dlvp|de la Vallée Poussin 判据]]的 $q/p$ 次幂。

## 反例与边界

只同矩而不依概率靠近不够，正负一交替趋不到常量一。

---

[[Lebesgue空间与一致可积性#^section-9-3|§9.3 一致可积族]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 241–246。
