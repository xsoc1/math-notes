---
title: "Young 不等式"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.1"
source_pages: "PDF 226–233"
aliases: ["袁书上册 · Young 不等式"]
---

# Young 不等式

> [!note] 定理 · 09.01.06
> $p,q>1$，$1/p+1/q=1$，$a,b\ge0$ 时 $ab\le a^p/p+b^q/q$，等号恰在 $a^p=b^q$。

^young

## 1. 证明与推导

**证明：** 固定 $b$，函数 $a^p/p-ab$ 在 $a=b^{1/(p-1)}$ 处取最小值 $-b^q/q$，包括零端点。 $\square$

## 2. 几何直观

把两个非负数的乘积控制在各自幂次的加权和之下。共轭指数的倒数之和等于 $1$，正好给出两个权重。

## 3. 例题

> [!example] $p=q=2$ 怎样调权？

**解：** 换为 $ta,b/t$，即得 $2ab\le t^2a^2+b^2/t^2$，$t>0$。

## 4. 反例与边界

若取 $p=q=3$，$a=b=1$，则 Young 不等式的左端为 $1$，右端只有 $2/3$。同样的指数也不能保证[[Hölder 不等式#^holder|Hölder 不等式]]成立：在长度为 $8$ 的区间上取 $f=g=1$，则 $\int|fg|=8$，而 $\|f\|_3\|g\|_3=2\cdot2=4$。

---

[[Lebesgue空间与一致可积性#^section-9-1|§9.1 几个重要的积分不等式]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 226–233。
