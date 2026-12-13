---
title: "L 族的自分解刻画"
date: 2026-12-13
tags: [higher-probability, theory-note, probability/lower, probability/ch24]
note_type: 定理
source_volume: 下册
source_chapter: "第 24 章"
section: "24.1"
source_pages: "PDF 316–320"
reference: "§24.1.3 L 族的特征函数刻画"
sequence: 2400103
focus: "对每个介于零和一之间的缩放比例，原分布都可分解为缩小后的分布与另一分布的卷积。"
aliases: ["袁书下册 · L 族的自分解刻画"]
---

# L 族的自分解刻画

> [!note] 定理 · 24.01.03
> 特征函数 $\phi$ 属于 [[独立部分和的 L 族#^class-l|L 族]]当且仅当每个 $0<c<1$ 都存在特征函数 $\psi_c$ 使 $\phi(t)=\phi(ct)\psi_c(t)$。

^selfdecomposition

## 1. 证明

**证明：** 非退化时按[[非退化部分和的尺度比#^ratio|尺度比]]切成两段，前段取第 $m_n$ 行的中心化和乘 $b_{m_n}/b_n$，其余中心移给后段。两段独立。前段函数趋 $\phi(ct)$，由[[无穷可分律的无零性与封闭性#^no-zeros|无零性]]可除，后段的极限由[[Lévy 连续性定理#^continuity-cf|连续性定理]]仍为特征函数。 ^use-selfdecomposition-proof0-1

点质量直接验证。逆向取独立 $X_k$，首项特征函数取 $\phi$，第 $k\ge2$ 项取 $\psi_{(k-1)/k}(kt)$。乘法递推得 $S_n/n$ 恰有该律。

对固定 $t$ 在零附近，$\psi_{(k-1)/k}(kt/n)=\phi(kt/n)/\phi((k-1)t/n)$ 的分母一致离零，$\phi$ 在这段紧区间上一致连续，相邻两点距离至多 $|t|/n$，故各因子一致趋一。

用[[特征函数的积分与截断二阶矩#^frequency-window|频带积分估计]]在该小频带积分得无穷小性。 $\square$ ^use-selfdecomposition-proof0-4

## 2. 几何与概率意义

对任意 $0<c<1$，把原分布的一个副本按比例 $c$ 缩小。若能再加上一个独立的随机变量恢复原分布，就得到该比例下的分解。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 标准正态拿走 $c$ 倍副本后剩什么？

**解：** 剩下方差 $1-c^2$ 的中心正态。

## 4. 反例与边界

仅检验 $c=1$ 毫无约束，余项总能取零。

---

[[第 24 章 L 族和稳定分布族#^entry-selfdecomposition|返回 §24.1.3 L 族的特征函数刻画]] · [[下册问题索引#9. 无穷方差能否仍有正态极限？|问题 9]] · 袁德美、王学军《测度论基础与高等概率论》下册，PDF 316–320。

> [!info]- 使用处 · 高等概率论下册
> - [[L 族的跳测度判据#^use-levy-shape-proof0-1|L 族的跳测度判据：证明用到自分解刻画]]
