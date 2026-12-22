---
title: "A 型的标准不变型是迹型"
date: 2026-12-15
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§20.6 · 命题 20.8"
focus: "如何直接从矩阵单位读出标准化"
---

# A 型的标准不变型是迹型

> [!important] 命题 · 条目 20.08
> 取 $n\ge1$，$A$ 为 $A_n$ 型 Cartan 矩阵，$D=I_n$。在 $\mathfrak g(A)\cong\mathfrak{sl}_{n+1}(\mathbb C)$ 的标准矩阵实现中，
> $$
> (X\mid Y)=\operatorname{tr}(XY).
> $$

^la-trace

原文：[[李代数入门整合讲义#^lie-trace|讲义 20.8]] · [[李代数第十四讲课程记录#^lie-trace|第十四讲]] · [[导读 · 根的几何与标准不变型#^index-la-trace|同节条目]]

## 1. 证明

**证明：** 用[[链形标准商是特殊线性李代数#^la-chain|链形标准商的矩阵实现]]，取[[A型的Chevalley生成元#^la-chev|Chevalley 生成元]] ^use-trace-model

$$
\begin{aligned}
e_i&=E_{i,i+1},\qquad f_i=E_{i+1,i},\\
h_i&=E_{ii}-E_{i+1,i+1}.
\end{aligned}
$$

由[[李代数上的不变对称双线性型#^trace-cycle|迹的循环性与不变性]]，迹型对称且不变。对迹零对角矩阵 $h=\operatorname{diag}(d_1,\ldots,d_{n+1})$，有 $\operatorname{tr}(h_i h)=d_i-d_{i+1}=\alpha_i(h)$。这些 $h_i$ 张成全部迹零对角矩阵：写成 $\sum_i c_i h_i$ 时取 $c_i=d_1+\cdots+d_i$ 即可。故补空间为零，按[[标准不变双线性型#^la-standard|标准型的识别条件]]得结论。 $\square$ ^use-trace-id

## 2. 几何意义

由[[矩阵单位的乘法与括号#^la-matprod|矩阵单位的乘法]]，$\operatorname{tr}(E_{ij}E_{kl})=\delta_{jk}\delta_{il}$。非对角位置 $(i,j)$ 只与转置位置 $(j,i)$ 配出非零值，这两个位置恰有相反的权。 ^use-trace-pos

## 3. 补充例题：检验一次与二次配对

在 $\mathfrak{sl}_3$ 中，$\operatorname{tr}(e_1 f_1)=\operatorname{tr}(E_{11})=1$。二次根向量 $[e_1,e_2]=E_{13}$ 与 $[f_2,f_1]=E_{31}$ 的配对也为一，正好检验了[[Cartan配对的不变延拓定理#^ext-second|第二层的归纳计算]]。 ^use-trace-two

## 4. 反例：转置会改变配对

若改成 $\operatorname{tr}(X^{\mathsf T}Y)$，则 $E_{12}$ 与自身配成一。取 $h=E_{11}-E_{22}$，有 $[h,E_{12}]=2E_{12}$，而 $[E_{12},E_{12}]=0$。代入不变性等式两侧分别为二和零。

> [!info]- 使用处 · 第十五讲
> - [[简单根向量与二重括号的配对#^use-height-two-example|21.1 计算二重括号：例题]]
