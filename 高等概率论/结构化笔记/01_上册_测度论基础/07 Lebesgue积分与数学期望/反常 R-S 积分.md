---
title: "反常 R-S 积分"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定义"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.4"
source_pages: "PDF 184–194"
aliases: ["袁书上册 · 反常 R-S 积分"]
---

# 反常 R-S 积分

> [!note] 定义 · 07.04.06
> 设 $g$ 是实直线上的实函数，$F$ 是一维 L-S 函数。若每个有界区间 $(a,b]$ 上的 [[Riemann–Stieltjes 积分#^rs|Riemann–Stieltjes 积分]]都存在，且当 $a\to-\infty$、$b\to+\infty$ 彼此独立地趋近时，这些积分在广义实数中有极限，则称该极限为反常 R-S 积分。极限为有限实数时，称 $g$ 关于 $F$ 在实线上 R-S 可积。若 $g$ 连续且 L-S 可积，则它 R-S 可积，两个积分相等。

^improper

## 1. 证明与推导

**证明：** 在每个 $[a,b]$ 上，$g$ 一致连续，故可使每格振幅都小于任给的 $\varepsilon>0$，上、下和之差至多为 $\varepsilon[F(b)-F(a)]$。由 [[R-S 可积判据与积分一致性#^rst|R-S 可积判据与积分一致性]]，有限区间上两种积分相等。沿任意 $a_n\to-\infty,b_n\to+\infty$，有 $g\mathbf{1}_{(a_n,b_n]}\to g$，且绝对值由 $|g|$ 控制，故由[[控制收敛定理#^dct|控制收敛定理]]得结论。 $\square$ ^argument

## 2. 几何直观

在有限区间上先计算积分，再把左右端点分别推向无穷远。两个端点应能独立变化，只考察对称区间得到的极限还不够。

## 3. 例题

> [!example] $e^{-|x|}$ 对长度的反常积分多少？

**解：** 两半轴各贡献一，合计二。

## 4. 反例与边界

对长度测度，即使 $g$ 连续，反常 R-S 可积也不保证 L-S 可积。取 $g(x)=\sin x/x$，补定义 $g(0)=1$。在正半轴上分部积分得
$$
\int_1^b\frac{\sin x}{x}\,dx
=\cos 1-\frac{\cos b}{b}-\int_1^b\frac{\cos x}{x^2}\,dx.
$$
右端有有限极限，由偶性知负半轴的积分也收敛。但对 $k\ge1$，
$$
\int_{k\pi}^{(k+1)\pi}|g(x)|\,dx\ge\frac{2}{(k+1)\pi}.
$$
调和级数发散，故 $g$ 非绝对可积。只保留 $x\ge1$ 的部分、其余置零，也得到同样的结论。

---

[[Lebesgue积分与数学期望#^section-7-4|§7.4 Stieltjes 积分]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 184–194。
