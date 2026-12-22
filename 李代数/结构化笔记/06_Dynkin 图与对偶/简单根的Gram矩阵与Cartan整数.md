---
title: "简单根的 Gram 矩阵与 Cartan 整数"
date: 2026-12-15
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§20.2 · 命题 20.2"
focus: "从哪个下标读出根长"
---

# 简单根的 Gram 矩阵与 Cartan 整数

> [!important] 命题 · 条目 20.02
> 设 $A=(a_{ij})$ 是可对称化广义 Cartan 矩阵，$a_{ij}=\alpha_j(h_i)$。在极小实现上取 $D=\operatorname{diag}(\varepsilon_i)>0$ 使 $B=D^{-1}A$ 对称。对相应的[[Cartan同构与对偶双线性型#^la-nu|对偶双线性型]]，简单根的 Gram 矩阵是 $B$，且
> $$
> \begin{aligned}
> (\alpha_i\mid\alpha_i)&=2/\varepsilon_i,\\
> a_{ij}&=\frac{2(\alpha_i\mid\alpha_j)}
>                    {(\alpha_i\mid\alpha_i)} .
> \end{aligned}
> $$

^la-root-gram

原文：[[李代数入门整合讲义#^lie-root-gram|讲义 20.2]] · [[李代数第十四讲课程记录#^lie-root-gram|第十四讲]] · [[导读 · 根的几何与标准不变型#^index-la-root-gram|同节条目]]

## 1. 证明

**证明：** 把第二个根换成[[Cartan同构与对偶双线性型#^la-nu|代表向量]] $t_{\alpha_j}=h_j/\varepsilon_j$。第一个根在 $h_j$ 上取值，故先出现 $a_{ji}$： ^use-gram-eval

$$
\begin{aligned}
(\alpha_i\mid\alpha_j)
&=\alpha_i(h_j)/\varepsilon_j\\
&=a_{ji}/\varepsilon_j=a_{ij}/\varepsilon_i.
\end{aligned}
$$

最后一步用 $B$ 的对称性。取 $j=i$，由 $a_{ii}=2$ 得第一式；再消去 $\varepsilon_i$ 即得第二式。 $\square$

## 2. 几何意义

在正定的实张成平面上，$\alpha_j$ 沿 $\alpha_i$ 的正交投影为 $\tfrac12a_{ij}\alpha_i$。分母是第 $i$ 个根的长度平方，因为投影方向是 $\alpha_i$。

## 3. 例题：同一个矩阵为何给出两张数表

取 $A=\left(\begin{smallmatrix}2&-2\\-3&2\end{smallmatrix}\right)$，$D=\operatorname{diag}(2,3)$。按本条计算根的配对，按[[Cartan配对的Gram矩阵#^la-gram|余根的配对公式]]计算余根的配对，得 ^use-gram-two

$$
B=\begin{pmatrix}1&-1\\-1&2/3\end{pmatrix},
\qquad
AD=\begin{pmatrix}4&-6\\-6&6\end{pmatrix}.
$$

从 $B$ 第一行读出 $a_{12}=2(-1)/1=-2$，从第二行读出 $a_{21}=2(-1)/(2/3)=-3$。这里 $B$ 不正定，仍能恢复 Cartan 整数。

## 4. 反例：把简单根当作余根的对偶基

对 $A_1$ 取 $D=I$。尽管 $h_1$ 是基，$\alpha_1(h_1)=2$ 而非一。两张 Gram 矩阵都为 $(2)$，并不互逆。一般关系是 $AD=DBD$。

> [!info]- 在哪些地方用到
> [[两个简单根的夹角与面积#^use-plane-gram|两个简单根的夹角与面积]]

> [!info]- 使用处 · 第十五讲
> - [[仿射型的Cartan同构与对偶配对#^use-aff-nu-proof-3|21.10 计算对偶配对：推导]]
> - [[实根与虚根#^use-real-imag-proof-2|21.12 辨认实根：推导]]
