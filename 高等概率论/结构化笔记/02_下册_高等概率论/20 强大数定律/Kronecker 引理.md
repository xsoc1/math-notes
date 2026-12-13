---
title: "Kronecker 引理"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch20]
note_type: 定理
source_volume: 下册
source_chapter: "第 20 章"
section: "20.2"
source_pages: "PDF 191–193"
reference: "§20.2.2 Kronecker 引理"
sequence: 2000202
focus: "普通平均由一个可收敛的加权级数控制。"
aliases: ["袁书下册 · Kronecker 引理"]
---

# Kronecker 引理

> [!note] 定理 · 20.02.02
> 若 $0<b_n\uparrow\infty$ 且 $\sum x_n/b_n$ 收敛，则 $b_n^{-1}\sum_{k\le n}x_k\to0$。

^kronecker

## 1. 证明

**证明：** 置 $t_k=\sum_{j\le k}x_j/b_j\to t$。分部求和得

$$
t_n-\sum_{k<n}(b_{k+1}-b_k)t_k/b_n.
$$

权重非负、总量趋一，每个固定权重趋零；先丢掉有限首段，再以 $\sup_{k\ge K}|t_k-t|$ 控制尾部。 $\square$

## 2. 几何与概率意义

对已收敛的级数作分部求和，有限个首项的贡献会随归一化而消失，其余各项的贡献则由尾段部分和的大小控制。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 若独立中心化且 $\sum EX_k^2/k^2<\infty$，如何得强律？

**解：** 对 $X_k/k$ 用[[Kolmogorov 收敛准则#^variance-series|收敛准则]]再逐路径代入。 ^use-kronecker-solution1

## 4. 反例与边界

逆向不成立，取 $x_k=1/\log(k+1),b_k=k$，平均趋零但相应级数发散。

---

[[第 20 章 强大数定律#^entry-kronecker|返回 §20.2.2 Kronecker 引理]] · [[下册问题索引#5. 如何从方差估计走到路径结论？|问题 5]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 191–193。

> [!info]- 使用处 · 高等概率论下册
> - [[Kolmogorov 独立同分布强大数定律#^use-iid-strong-proof0-5|Kolmogorov 独立同分布强大数定律：证明用到Kronecker 引理]]
> - [[Marcinkiewicz–Zygmund 强大数定律#^use-mz-strong-proof0-3|Marcinkiewicz–Zygmund 强大数定律：证明用到Kronecker 引理]]
> - [[非同分布的矩可和强律#^use-moment-strong-proof0-2|非同分布的矩可和强律：证明用到Kronecker 引理]]
