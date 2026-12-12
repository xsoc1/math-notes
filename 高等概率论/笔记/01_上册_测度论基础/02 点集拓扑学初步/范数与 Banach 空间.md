---
title: "范数与 Banach 空间"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch02]
note_type: "定义"
source_volume: 上册
source_chapter: "第 2 章"
section: "2.1"
source_pages: "PDF 39–43"
aliases: ["袁书上册 · 范数与 Banach 空间"]
---

# 范数与 Banach 空间

> [!note] 定义 · 02.01.04
> 线性空间上的非负函数 $\Vert x\Vert$ 只在零向量取零，满足 $\Vert ax\Vert=|a|\Vert x\Vert$ 和三角不等式。诱导距离 $\Vert x-y\Vert$ [[基本列与完备性#^complete|完备]]时称 Banach 空间。

^norm

## 几何直观

单位球凸且关于原点对称，长度由放大多少倍能包住该点决定。

## 例题

> [!example] $\mathbb{R}^2$ 的最大范数单位闭球是什么？

**解：** 两坐标绝对值各不超过一，是正方形；逐坐标估计得三角不等式。

## 反例与边界

$|(x,y)|=|x|$ 看不见纵轴方向，不是范数。

---

[[点集拓扑学初步#^section-2-1|§2.1 度量空间]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 39–43。

> [!info] 在哪些地方用到 · 1
> [[绝对收敛级数判别完备性#^series|绝对收敛级数判别完备性]]
