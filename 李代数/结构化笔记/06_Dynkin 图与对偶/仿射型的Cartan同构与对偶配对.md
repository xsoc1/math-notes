---
title: "仿射型的 Cartan 同构与对偶配对"
date: 2026-12-22
tags: [mathematics/lie-algebras, lie-algebra, lie-structured]
cssclasses: [lie-notes]
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§21.6 · 定理 21.10"
sequence: 2100610
focus: "怎样在两组基上读出中心元和标度元素的像"
---

# 仿射型的 Cartan 同构与对偶配对

> [!important] 定理 · 条目 21.10
> 在[[仿射型的规范化标准不变型#^la-aff-form|仿射型的规范化标准不变型]]下，写 $h_i=\alpha_i^\vee$，记 $\varepsilon_i=a_i/a_i^\vee$，取 $a_0^\vee=1$。取[[Kac标数与典范中心元#^la-kac-labels|典范中心元与标数和]] $c,\delta$ 及[[仿射型的零号基本权#^la-weight-zero|零号基本权]] $\Lambda_0$。[[Cartan同构与对偶双线性型#^la-nu|Cartan 同构]] $\nu$ 满足
> $$
> \begin{aligned}
> \nu(h_i)&=\varepsilon_i\alpha_i,\\
> \nu(c)&=\delta,\qquad \nu(d)=a_0\Lambda_0 .
> \end{aligned}
> $$
> 在 $\mathfrak h^*$ 上有
> $$
> \begin{aligned}
> (\alpha_i\mid\alpha_j)&=\frac{a_i^\vee}{a_i}a_{ij},\\
> (\Lambda_0\mid\alpha_i)&=\delta_{i0}/a_0,\\
> (\Lambda_0\mid\Lambda_0)&=(\delta\mid\delta)=0,\\
> (\delta\mid\alpha_i)&=0,\qquad(\delta\mid\Lambda_0)=1.
> \end{aligned}
> $$

^la-aff-nu

原文：[[李代数入门整合讲义#^lie-aff-nu|讲义 21.10]] · [[李代数第十五讲课程记录#^lie-aff-nu|第十五讲]] · [[导读 · 仿射型的标准不变双线性型#^index-la-aff-nu|同节条目]]

## 1. 证明

**证明：** 由[[Cartan同构与对偶双线性型#^la-nu|代表向量的定义]]，$\nu(h_i)(h)=(h_i\mid h)=\varepsilon_i\alpha_i(h)$。对 $c$ 线性展开即可消去对偶标数： ^use-aff-nu-proof

$$
\nu(c)=\sum_i a_i^\vee\varepsilon_i\alpha_i
=\sum_i a_i\alpha_i=\delta .
$$

要确定 $\nu(d)$，在[[标度元素的存在与模中心唯一性#^la-scale-basis|基向量]] $h_i$ 和 $d$ 上分别测试。由[[中心方向与标度方向的配对#^la-central-plane|标度方向的配对]]， ^use-aff-nu-proof-2

$$
\begin{aligned}
\nu(d)(h_i)&=a_0\delta_{i0}=a_0\Lambda_0(h_i),\\
\nu(d)(d)&=0=a_0\Lambda_0(d).
\end{aligned}
$$

故 $\nu(d)=a_0\Lambda_0$。于是 $\nu^{-1}(\alpha_i)=h_i/\varepsilon_i$、$\nu^{-1}(\Lambda_0)=d/a_0$。在[[增广配对矩阵与Cartan对偶空间的基#^la-bordered|增广后的泛函基]]上计算，先由[[简单根的Gram矩阵与Cartan整数#^la-root-gram|简单根的 Gram 公式]]得到第一行，再算 ^use-aff-nu-proof-3

$$
\begin{aligned}
(\Lambda_0\mid\alpha_i)
&=\Lambda_0(h_i)/\varepsilon_i=\delta_{i0}/a_0,\\
(\Lambda_0\mid\Lambda_0)
&=\Lambda_0(d)/a_0=0.
\end{aligned}
$$

最后 $\nu^{-1}(\delta)=c$，故 $(\delta\mid\lambda)=\lambda(c)$ 对任意 $\lambda\in\mathfrak h^*$ 成立。分别代入 $\delta,\alpha_i,\Lambda_0$，由 $\delta(c)=\alpha_i(c)=0$ 与 $\Lambda_0(c)=1$ 得余下各式。$\square$

## 2. 几何意义

$\nu$ 把 $c,d$ 送到 $\delta,a_0\Lambda_0$，所以 $(c\mid d)=a_0$ 与 $(\delta\mid\Lambda_0)=1$ 完全相容。只看简单根之间的配对，看不到 $\Lambda_0$ 补出的方向。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 对 $A_2^{(2)}$，在 $\alpha_0,\alpha_1,\Lambda_0$ 下求 Gram 矩阵，并用它检验 $\delta$。

**解：** $a_0=2$，故

$$
G_{\mathfrak h^*}=
\begin{pmatrix}
1&-2&\tfrac12\\
-2&4&0\\
\tfrac12&0&0
\end{pmatrix}.
$$

用 $(2,1,0)$ 左乘得 $(0,0,1)$。这同时检验了 $\delta$ 与两条简单根正交、与 $\Lambda_0$ 配成一。

## 4. 反例与边界

若在这个扭曲型中照搬 $\nu(d)=\Lambda_0$，两边在 $h_0$ 上的值会分别是 $2$ 和 $1$。错误来自把 $\alpha_0(d)=1$ 当成了 $(h_0\mid d)=1$。

> [!info]- 使用处 · 第十五讲
> - [[仿射根格的零长度方向#^use-null-line-proof|21.11 找出零长度方向：推导]]
