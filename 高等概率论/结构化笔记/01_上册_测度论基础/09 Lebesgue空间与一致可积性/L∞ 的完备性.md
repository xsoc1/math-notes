---
title: "L∞ 的完备性"
date: 2026-12-12
tags: [higher-probability, theory-note, measure-theory, measure/upper, measure/ch09]
note_type: "定理"
source_volume: 上册
source_chapter: "第 9 章"
section: "9.2"
source_pages: "PDF 234–240"
aliases: ["袁书上册 · L∞ 的完备性"]
---

# L∞ 的完备性

> [!note] 定理 · 09.02.05
> [[本性上确界与有界空间#^linf|本性有界函数空间]]在本性上确界范数下为 Banach 空间。

^linfc

## 1. 证明与推导

**证明：** 对基本列所有成对差，删去使点值超过本性界的可数多个零集。余集上一致基本，逐点取极限并用[[有界连续函数空间的完备性#^cb|有界连续函数空间的完备性]]中的一致误差论证；零集上置零，由[[可测函数的极限运算#^flim|可测函数的极限运算]]可测。 $\square$ ^proof

## 2. 几何直观

需要同时排除各项及各对函数的例外零集。由于这些零集只有可数多个，它们的并仍是零集，余下部分就能使用一致范数的估计。

## 3. 例题

> [!example] 若 $\Vert f_n\Vert_\infty\le2^{-n}$，级数收敛吗？

**解：** 按[[绝对收敛级数判别完备性#^series|绝对收敛级数判别完备性]]收敛，尾误差至多几何尾和。 ^example

## 4. 反例与边界

不能不删例外点：$n\mathbf{1}_{\{0\}}$ 在长度下都是零类，零点处却发散。

---

[[Lebesgue空间与一致可积性#^section-9-2|§9.2 三类 Lebesgue 空间]] · 袁德美、王学军《测度论基础与高等概率论》上册，PDF 234–240。
