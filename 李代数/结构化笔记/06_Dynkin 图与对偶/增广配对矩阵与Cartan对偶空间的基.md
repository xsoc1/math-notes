---
title: "增广配对矩阵与 Cartan 对偶空间的基"
date: 2026-12-22
tags: [mathematics/lie-algebras, lie-algebra, lie-structured]
cssclasses: [lie-notes]
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§21.5 · 命题 21.9"
sequence: 2100509
focus: "奇异的 Cartan 矩阵增广后为什么可逆"
---

# 增广配对矩阵与 Cartan 对偶空间的基

> [!important] 命题 · 条目 21.09
> 设 $A$ 为仿射型广义 Cartan 矩阵，极小实现中固定[[仿射型的标度元素#^la-scale-d|标度元素]] $d$ 和[[仿射型的零号基本权#^la-weight-zero|零号基本权]] $\Lambda_0$。将向量按 $h_0,\dots,h_\ell,d$ 排为行，将泛函按 $\alpha_0,\dots,\alpha_\ell,\Lambda_0$ 排为列，记 $u=(1,0,\ldots,0)^{\mathsf T}$。取值矩阵及其行列式为
> $$
> \widetilde A=\begin{pmatrix}A&u\\u^{\mathsf T}&0\end{pmatrix},
> \qquad \det\widetilde A=-\det A^\circ\ne0 ,
> $$
> 其中 $A^\circ$ 是删去 $A$ 的第 $0$ 行和第 $0$ 列所得的矩阵。因此 $\alpha_0,\dots,\alpha_\ell,\Lambda_0$ 构成 $\mathfrak h^*$ 的一组基。

^la-bordered

原文：[[李代数入门整合讲义#^lie-bordered|讲义 21.9]] · [[李代数第十五讲课程记录#^lie-bordered|第十五讲]] · [[导读 · 仿射型的标准不变双线性型#^index-la-bordered|同节条目]]

## 1. 证明

**证明：** 由[[仿射型的标度元素#^la-scale-d|标度元素]]与[[仿射型的零号基本权#^la-weight-zero|零号基本权]]的取值，新增的一行一列都只在零号位置有一个 $1$。把第 $0$ 行移到最后并同时把第 $0$ 列移到最后，两个符号抵消，得到 ^use-bordered-proof

$$
\begin{pmatrix}
 A^\circ&0&*\\
 0&0&1\\
 *&1&2
\end{pmatrix}.
$$

沿倒数第二行展开，唯一非零元 $1$ 的代数余子式带负号。所得子矩阵为 $\left(\begin{smallmatrix}A^\circ&0\\ *&1\end{smallmatrix}\right)$，故行列式为 $-\det A^\circ$。由[[主子式判据#^la-minor|仿射型的主子式判据]]，$\det A^\circ>0$。因此诸列独立，又由[[标度元素的存在与模中心唯一性#^la-scale-basis|向量一侧的基]]知列数等于 $\dim\mathfrak h^*$，故这些泛函构成一组基。$\square$ ^use-bordered-proof-2

## 2. 结构意义

简单根全都在 $c$ 上取零，而 $\Lambda_0(c)=1$。新增的泛函恰好检测出原来所有简单根都看不见的中心方向。

## 3. 例题与解答

> [!example] 讲解例题（自拟）
> 取 $A_2^{(2)}$，按 $a_{01}=-4$ 编号，增广矩阵是什么？

**解：** 依次取值，得到

$$
\widetilde A=\begin{pmatrix}
2&-4&1\\-1&2&0\\1&0&0
\end{pmatrix},
\qquad \det\widetilde A=-2 .
$$

## 4. 反例与边界

这是泛函在向量上的取值表，不是双线性型的 Gram 矩阵。上例中它甚至不对称。两组各自成基也不表示它们互为对偶基；若互为对偶基，取值表应当是单位矩阵。

> [!info]- 使用处 · 第十五讲
> - [[仿射型的Cartan同构与对偶配对#^use-aff-nu-proof-3|21.10 计算对偶配对：推导]]
