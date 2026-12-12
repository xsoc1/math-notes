---
title: "用Hilbert空间证明Radon–Nikodym定理"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-08
note_type: theorem
source_section: "§2.2"
reference: "补充应用 · 由 §2.2 的表示定理推导"
exercise_range: ""
---

# 用Hilbert空间证明Radon–Nikodym定理

> [!important] 定理 · 补充应用 · 由 §2.2 的表示定理推导
> 补充应用。若有限正测度 $\nu\ll\mu$ 且 $\mu$ 也有限，则有唯一到几乎处处相等的 $g\in L^1(\mu)$，$g\ge0$，满足 $\nu(E)=\int_Eg\,d\mu$。

^fa-08-06

## 证明

令 $\lambda=\mu+\nu$。实 $L^2(\lambda)$ 上 $F(u)=\int u\,d\nu$ 由[[FA06_04_Cauchy–Schwarz不等式|Cauchy–Schwarz不等式]]有界，范数至多 $\sqrt{\nu(\Omega)}$。由[[FA08_01_Hilbert空间的Riesz表示|Hilbert空间的Riesz表示]]得 $h$ 满足 $d\nu=h\,d\lambda$，从而 $d\mu=(1-h)d\lambda$。用指示函数测试得 $0\le h\le1$ 几乎处处。

在 $h=1$ 处 $\mu$ 为零，绝对连续性给 $\nu$ 也为零。其余处令 $g=h/(1-h)$，零集上任定为零，则 $\int_Eg\,d\mu=\int_Eh\,d\lambda=\nu(E)$。分别测试两候选密度中一个严格较大的集合得到唯一性。有限符号、复测度可对实虚部的正负变差分别应用。 $\square$

## 几何意义

辅助测度先把密度压在零与一之间，再通过比例还原相对质量。

## 例题与解答

$[0,1]$ 上 $d\nu=2t\,dt$、$d\mu=dt$，则 $h=2t/(1+2t)$，代回 $h/(1-h)=2t$。

> [!warning] 反例与条件辨析
> 零点 Dirac 测度对 Lebesgue 测度不绝对连续。对单点集合积分总为零，不能给出点质量一。

> [!abstract] 哪些笔记用到了本条
> [[FA11_02_Lp空间的共轭空间|Lp空间的共轭空间]]

---

[[FA08_00_Riesz表示与变分问题导读|08 · Riesz表示与变分问题]] · [[00_泛函分析学习总览|前两章总览]]
