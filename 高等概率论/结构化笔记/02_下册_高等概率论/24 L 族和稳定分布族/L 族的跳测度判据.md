---
title: "L 族的跳测度判据"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch24]
note_type: 定理
source_volume: 下册
source_chapter: "第 24 章"
section: "24.1"
source_pages: "PDF 316–320"
reference: "§24.1.3 L 族的特征函数刻画"
sequence: 2400104
focus: "在对数半径上，同样宽的窗越远离原点，所含跳量越少。"
aliases: ["袁书下册 · L 族的跳测度判据"]
---

# L 族的跳测度判据

> [!note] 定理 · 24.01.04
> 无穷可分律在 $\mathcal L$ 中当且仅当其[[Lévy 测度与截断漂移#^jumps|跳测度]]在两条半轴上分别有密度 $k_\pm(|x|)/|x|$，其中 $k_\pm$ 在正轴非负非增。

^levy-shape

## 1. 证明

**证明：** 由[[L 族的自分解刻画#^selfdecomposition|自分解刻画]]的分段证明，余项本身为无穷小阵列的平移和极限，故[[无穷小独立和的普遍极限定理#^universal-limit|无穷可分]]。比较唯一的跳测度得 $\nu(B)\ge\nu(B/c)$。 ^use-levy-shape-proof0-1

反向若此不等式成立，差是跳测度，方差差为 $(1-c^2)v$，漂移差按同一截点计算，由[[Lévy–Khinchin 表示定理#^lk-representation|表示定理]]给出所需余项。分别把半轴按 $u=\log|x|$ 推成测度 $\eta$，不等式说区间向右移质量不增。 ^use-levy-shape-proof0-2

取有向累积函数 $H(b)-H(a)=\eta((a,b])$。相邻等长区间增量非增，故 $H$ 中点凹；由右连续和二进逼近得凹。其右导非增，分割区间以左右斜率夹逼积分得 $\eta(du)=H'_+(u)du$。换元即得，反向积分可直接验证。 $\square$

## 2. 几何与概率意义

把半径改用对数表示，密度中的 $dx/|x|$ 就对应等长的对数区间。沿任一半轴向外移动时，等长对数区间内的跳跃测度不增加。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 指数分布是否符合？

**解：** $\int_0^\infty(e^{itx}-1)e^{-x}dx/x=-\log(1-it)$（求导再从零积分），故 $k_+=e^{-x}$。

## 4. 反例与边界

正强度单位跳 Poisson 的跳测度有原子，虽无穷可分却不在 L 族。

---

[[第 24 章 L 族和稳定分布族#^entry-levy-shape|返回 §24.1.3 L 族的特征函数刻画]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 316–320。
