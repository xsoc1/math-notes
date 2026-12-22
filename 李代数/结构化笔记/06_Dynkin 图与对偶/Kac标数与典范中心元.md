---
title: "Kac 标数与典范中心元"
date: 2026-12-22
tags: [mathematics/lie-algebras, lie-algebra, lie-structured]
cssclasses: [lie-notes]
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§21.2 · 定义 21.2"
sequence: 2100202
focus: "两组整数分别给出哪个向量和哪个泛函"
---

# Kac 标数与典范中心元

> [!note] 定义 · 条目 21.02
> 设 $A=(a_{ij})_{0\le i,j\le\ell}$ 为[[有限型、仿射型与不定型#^la-types|仿射型]][[广义Cartan矩阵#^la-gcm|广义 Cartan 矩阵]]，$\operatorname{rank}A=\ell$。写 $v=(a_i)_{i=0}^\ell$、$v^\vee=(a_i^\vee)_{i=0}^\ell$ 为两列本原正整数向量，满足
> $$
> Av=0,\qquad A^{\mathsf T}v^\vee=0.
> $$
> $a_i$ 称为 **Kac 标数**，$a_i^\vee$ 称为**对偶 Kac 标数**。在相应的[[Kac–Moody代数#^la-km|Kac–Moody 代数]]中记 $h_i=\alpha_i^\vee$，定义**典范中心元** $c$ 与[[根格、正锥与高度#^la-lattice|根格]]中的元素 $\delta$：
> $$
> c=\sum_{i=0}^{\ell}a_i^\vee h_i,\qquad
> \delta=\sum_{i=0}^{\ell}a_i\alpha_i .
> $$

^la-kac-labels

原文：[[李代数入门整合讲义#^lie-kac-labels|讲义 21.2]] · [[李代数第十五讲课程记录#^lie-kac-labels|第十五讲]] · [[导读 · 仿射型的标准不变双线性型#^index-la-kac-labels|同节条目]]

## 1. 推导

**推导：** 由[[仿射图的本原标数#^la-marks|仿射图的本原标数]]，两列分别存在且唯一。这里本原指每一列的分量的最大公因数为 $1$。按 $a_{ij}=\alpha_j(h_i)$ 的约定， ^use-kac-labels-proof

$$
\begin{aligned}
\delta(h_i)&=(Av)_i=0,\\
\alpha_j(c)&=((v^\vee)^{\mathsf T}A)_j=0.
\end{aligned}
$$

由[[复方阵的实现与极小实现#^la-real|实现的定义]]，两组简单系各自线性无关，故 $c\ne0$、$\delta\ne0$。由[[中心的共同核与左核公式#^la-cen|中心的共同核与左核公式]]，$Z(\mathfrak g(A))=\mathbb Cc$。若 $A=A^{\mathsf T}$，则本原性还给出 $v=v^\vee$。$\square$ ^use-kac-labels-proof-2

## 2. 结构意义

$v$ 是坐标列，$\delta$ 是作用在 $\mathfrak h$ 上的线性泛函；$v^\vee$ 是另一列系数，$c$ 则在 $\mathfrak h$ 中。即使两列数字相同，向量和泛函也要通过指定的同构才可相认。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 对 $A_2^{(2)}$，从左到右编号为 $0,1$，取
>
> $$
> A=\begin{pmatrix}2&-4\\-1&2\end{pmatrix}.
> $$
>
> 求两组标数。

**解：** 从 $2a_0-4a_1=0$ 与 $2a_0^\vee-a_1^\vee=0$ 得

$$
v=(2,1)^{\mathsf T},\qquad v^\vee=(1,2)^{\mathsf T}.
$$

于是 $\delta=2\alpha_0+\alpha_1$，$c=h_0+2h_1$。

## 4. 反例与边界

把右标数用作余根系数会怎样？上例中 $\alpha_0(2h_0+h_1)=4-1=3$，所以这个向量不在中心。

> [!info]- 使用处 · 第十五讲
> - [[两组标数确定仿射对称化因子#^la-aff-scale|21.3 求标数比：陈述]]
> - [[标度元素的存在与模中心唯一性#^la-scale-basis|21.5 补足余根基：陈述]]
> - [[仿射型的规范化标准不变型#^la-aff-form|21.6 确定规范化：陈述]]
> - [[中心方向与标度方向的配对#^use-central-plane-proof-2|21.7 计算限制型的根基：推导]]
> - [[仿射型的零号基本权#^use-weight-zero-proof|21.8 确定零号基本权：推导]]
> - [[仿射型的Cartan同构与对偶配对#^la-aff-nu|21.10 计算对偶配对：陈述]]
> - [[仿射根格的零长度方向#^la-null-line|21.11 找出零长度方向：陈述]]
> - [[实根与虚根#^use-real-imag-idea|21.12 辨认实根：结构解释]]
> - [[仿射标数和是正虚根#^la-delta-root|21.13 构造非零根向量：陈述]]
