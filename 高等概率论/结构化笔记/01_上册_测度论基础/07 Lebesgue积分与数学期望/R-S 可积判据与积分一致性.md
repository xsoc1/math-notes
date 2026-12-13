---
title: "R-S 可积判据与积分一致性"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch07]
note_type: "定理"
source_volume: 上册
source_chapter: "第 7 章"
section: "7.4"
source_pages: "PDF 184–194"
aliases: ["袁书上册 · R-S 可积判据与积分一致性"]
---

# R-S 可积判据与积分一致性

> [!note] 定理 · 07.04.04
> 按 [[Riemann–Stieltjes 积分#^rs|Riemann–Stieltjes 积分]]的定义，记同一分割对应的上和与下和为 $U,L$。可积的充要条件是对每个 $\varepsilon>0$ 都能选取分割使 $U-L<\varepsilon$。此时函数对完备化的 L-S 测度可积，且两个积分相等。

^rst

## 1. 证明与推导

**证明：** 加细缩小振幅，近最优上下和可取公共加细，故判据成立。逐次加细使差趋零，得下台阶递增、上台阶递减，二者夹住 $g$。由[[控制收敛定理#^dct|控制收敛定理]]，极限差积分为零，按[[零积分判据#^zero|零积分判据]]两极限几乎处处相同，故夹在中间的 $g$ 对完备化可测并有相同积分。 $\square$ ^proof

## 2. 几何直观

上和与下和之差等于各小区间振幅的加权和。把这个差任意缩小，就能用上下两个阶梯函数确定同一个积分值。

## 3. 例题

> [!example] 连续 $g$ 在闭区间上呢？

**解：** [[泛函分析/结构化笔记/03_紧性与函数族/紧集上连续映射的性质#^fa-03-09|一致连续]]（否则由紧性抽出同极限而函数值分离的两列），故小网格振幅统一小，乘总质量即可。 ^use-rs-oscillation

## 4. 反例与边界

$\mathbf{1}_{\mathbb{Q}}$ 对长度积分为零，任何分割上下和之差却为区间长。

---

[[Lebesgue积分与数学期望#^section-7-4|§7.4 Stieltjes 积分]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 184–194。

> [!info] 在哪些地方用到 · 2
> [[Riemann 可积的间断点判据#^proof|Riemann 可积的间断点判据]] · [[反常 R-S 积分#^argument|反常 R-S 积分]]
