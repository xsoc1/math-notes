---
title: "L-S 测度构造定理"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch04]
note_type: "定理"
source_volume: 上册
source_chapter: "第 4 章"
section: "4.4"
source_pages: "PDF 112–119"
aliases: ["袁书上册 · L-S 测度构造定理"]
---

# L-S 测度构造定理

> [!note] 定理 · 04.04.02
> 每个[[多维 Lebesgue–Stieltjes 函数#^ls|多维 Lebesgue–Stieltjes 函数]] $F$ 唯一确定局部有限 Borel 测度 $\mu_F((a,b])=\Delta_a^bF$。

^lst

## 1. 证明与推导

**证明：** 沿坐标切割差分望远镜相消，公共网格给有限可加。为验证[[预测度判据#^pretest|预测度判据]]，设盒 $I$ 被盒 $I_n$ 覆盖，把 $I$ 左端略向内移使损失小于 $\varepsilon$，所得盒闭包仍在 $I$ 内。各 $I_n$ 右端略外移使费用增加小于 $\varepsilon2^{-n}$，均由从上连续保证。扩大的盒内部覆盖该闭包，由 [[Heine–Borel 定理#^hb|Heine–Borel 定理]]取有限覆盖，公共网格比较得 $\Delta_I F\le\sum_n\Delta_{I_n}F+2\varepsilon$。令误差趋零，用[[测度扩张定理#^extend|测度扩张定理]]、[[欧氏 Borel 生成定理#^rb|欧氏 Borel 生成定理]]及整数盒穷尽。 $\square$ ^proof

## 2. 几何直观

矩形的测度由各顶点处函数值的交替和决定。相邻矩形拼合时，共有分界面上的各项恰好抵消。

## 3. 例题

> [!example] 一维阶梯 $\mathbf{1}_{[0,\infty)}$ 给什么？

**解：** 区间增量正好判定是否含零，故为 $\delta_0$。

## 4. 反例与边界

若阶梯在零取零，则 $(0,1/n]$ 质量恒一却递减到空，不能扩张。

---

[[测度与概率测度#^section-4-4|§4.4 d 维欧氏空间中的 L-S 测度]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 112–119。

> [!info] 在哪些地方用到 · 3
> [[有限测度与准分布函数的对应#^proof|有限测度与准分布函数的对应]] · [[Lebesgue 测度#^lm|Lebesgue 测度]] · [[Lebesgue–Stieltjes 积分#^lsi|Lebesgue–Stieltjes 积分]]
