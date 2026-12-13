---
title: "Esseen 平滑不等式"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch21]
note_type: 定理
source_volume: 下册
source_chapter: "第 21 章"
section: "21.4"
source_pages: "PDF 238–242"
reference: "§21.4.1 用特征函数的接近度来估计分布函数的差"
sequence: 2100401
focus: "低频控制平滑误差，参考密度控制去平滑时横移带来的高度损失。"
aliases: ["袁书下册 · Esseen 平滑不等式"]
---

# Esseen 平滑不等式

> [!note] 定理 · 21.04.01
> 分布函数 $F,G$ 的特征函数为 $f,g$，$G$ 有密度且上界 $A$。则对 $T>0$，
>
> $$
> D=\sup|F-G|\le\pi^{-1}\int_{-T}^T|(f-g)/t|dt+24A/(\pi T).
> $$

^smoothing

## 1. 证明

### 1.1 用三角核平滑

**证明：** 若右边积分无穷，不等式由 $D\le1$ 成立。以下设积分有限。用三角帽 $(1-|t|/T)_+$ 的概率密度 $k(x)=(1-\cos Tx)/(\pi T x^2)$ 平滑（由[[Pólya 凸性判据#^polya|凸性判据]]和[[可积特征函数的密度反演#^inversion|反演]]）。 ^use-smoothing-proof0-1

平滑差的绝对值上确界 $D_T$ 至多所列积分除 $2\pi$：密度差反演后除 $-it$ 积分即原函数，负无穷处为零，因为可积频谱可用有限区间阶梯函数在 $L^1$ 逼近，后者振荡积分趋零。

### 1.2 从平滑差恢复原分布函数的差

取 $h=16/(\pi T)$，核在 $[-h,h]$ 外的质量 $p\le 4/(\pi Th)=1/4$。令 $\Delta=F-G$，若 $\Delta(x)$ 接近最大绝对偏差 $D$，在 $x+h$ 看平滑差。

对 $|u|\le h$ 有 $\Delta(x+h-u)\ge\Delta(x)-A(h-u)$。核对称，积分得 $D_T\ge(1-p)(D-Ah)-pD$（取逼近极限）。

若负偏差主导则在 $x-h$ 反向估计。故 $D\le 2D_T+\tfrac32 Ah$，即得结论。 $\square$

## 2. 几何与概率意义

只比较有限频率区间内的特征函数，直接得到的是平滑后的误差。要回到原分布函数，还需估计参考分布在短区间内的概率。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若频率差为零，怎样令界消失？

**解：** 令 $T\to\infty$。

## 4. 反例与边界

若参考律有原子，极小平移也可能使分布函数最大差固定为一。

---

[[第 21 章 中心极限定理#^entry-smoothing|返回 §21.4.1 用特征函数的接近度来估计分布函数的差]] · [[下册问题索引#7. 什么时候正态逼近可靠？|问题 7]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 238–242。

> [!info]- 使用处 · 高等概率论下册
> - [[Berry–Esseen 正态逼近界#^use-berry-esseen-proof0-6|Berry–Esseen 正态逼近界：证明用到平滑不等式]]
