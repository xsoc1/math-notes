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

**证明：** 由[[L 族的自分解刻画#^selfdecomposition|自分解刻画]]的分段证明，余项本身为无穷小阵列的平移和极限，故[[无穷小独立和的普遍极限定理#^universal-limit|无穷可分]]。记原律的高斯方差为 $v$、跳测度为 $\nu$。固定 $0<c<1$，将原变量乘以 $c$ 后的跳测度为 $\nu_c(B)=\nu(B/c)$。由卷积时跳测度相加及表示的唯一性，$\nu(B)\ge\nu_c(B)$。 ^use-levy-shape-proof0-1

反向若对每个 $0<c<1$ 都有此不等式，先在 $|x|>1$ 及各环带 $1/(j+1)<|x|\le1/j$（$j\ge1$）上分别作差 $\nu-\nu_c$。两测度在每一块上都有限，所得非负测度拼成的 $\rho_c$ 满足 $\nu=\nu_c+\rho_c$。因 $\rho_c\le\nu$，有 $\int(1\wedge x^2)\,d\rho_c<\infty$。取余项的跳测度为 $\rho_c$、高斯方差为 $(1-c^2)v$，漂移取原律与缩放律在同一截点下的漂移之差，由[[Lévy–Khinchin 表示定理#^lk-representation|表示定理]]给出所需余项。 ^use-levy-shape-proof0-2

分别把两条半轴上的 $\nu$ 按 $u=\log|x|$ 推成测度 $\eta$。由 $\nu(B)\ge\nu_c(B)$ 知区间向右移 $-\log c$ 后质量不增。

取有向累积函数 $H(b)-H(a)=\eta((a,b])$。相邻等长区间增量非增，故 $H$ 中点凹；由右连续和二进逼近得凹。其右导非增，分割区间以左右斜率夹逼积分得 $\eta(du)=H'_+(u)du$。换元得 $k_\pm(r)=H'_+(\log r)$（两侧分别取相应的 $H$）。反之，缩放后密度为 $k_\pm(|x|/c)/|x|$，不超过原密度，故 $\nu_c\le\nu$。 $\square$

## 2. 几何与概率意义

把半径改用对数表示，密度中的 $dx/|x|$ 就对应等长的对数区间。沿任一半轴向外移动时，等长对数区间内的跳跃测度不增加。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 指数分布是否符合？

**解：** 以率为一的指数分布为例，$\int_0^\infty(e^{itx}-1)e^{-x}dx/x=-\log(1-it)$（求导再从零积分），故 $k_+(x)=e^{-x}$、$k_-(x)=0$。率为 $\lambda>0$ 时只需将 $e^{-x}$ 换为 $e^{-\lambda x}$。

## 4. 反例与边界

正强度单位跳 Poisson 的跳测度有原子，虽无穷可分却不在 L 族。

---

[[第 24 章 L 族和稳定分布族#^entry-levy-shape|返回 §24.1.3 L 族的特征函数刻画]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 316–320。
