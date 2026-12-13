---
title: "Baire σ 代数"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch05]
note_type: "定义"
source_volume: 上册
source_chapter: "第 5 章"
section: "5.2"
source_pages: "PDF 128–135"
aliases: ["袁书上册 · Baire σ 代数"]
---

# Baire σ 代数

> [!note] 定义 · 05.02.02
> 由全部有界连续实函数[[映射族生成的信息#^obs|生成]]的结构称 Baire $\sigma$ 代数。度量空间上它等于 Borel $\sigma$ 代数。

^baire

## 1. 证明与推导

**证明：** 先说明“有界”的限制不改变生成的 $\sigma$ 代数。任一连续实函数 $f$ 都对应有界连续函数 $g=\arctan f$，且 $f=\tan g$，其中 $\tan$ 在 $(-\pi/2,\pi/2)$ 上连续。因此 $f,g$ 生成同一 $\sigma$ 代数。

连续函数 Borel 可测，故 Baire $\sigma$ 代数包含于 Borel $\sigma$ 代数。对非空闭集 $A$，$x\mapsto\min(1,d(x,A))$ 连续且零集为 $A$，故所有闭集都在其中，反向成立。 $\square$

## 2. 几何直观

Baire $\sigma$ 代数记录由连续实函数可以区分的事件。因为连续函数的开集逆像是开集，这些事件也是 Borel 集。

## 3. 例题

> [!example] 如何表示开集 $U$？

**解：** 若补非空，用到补集距离为正的点。

## 4. 反例与边界

两点空间 $\tau=\{\varnothing,\{1\},X\}$ 上连续实函数必常值（两值可用不交开集分隔），Baire 结构严格较小。

---

[[可测映射与随机变量#^section-5-2|§5.2 可测函数]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 128–135。
