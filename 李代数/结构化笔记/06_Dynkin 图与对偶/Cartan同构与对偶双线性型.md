---
title: "Cartan 同构与对偶双线性型"
date: 2026-12-15
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定义"
source_volume: "李代数入门整合讲义"
source_chapter: "§20.1 · 定义 20.1"
focus: "根是线性函数，怎样找到代表它的向量"
---

# Cartan 同构与对偶双线性型

> [!note] 定义 · 条目 20.01
> 设 $\mathfrak h$ 是有限维复向量空间，配有非退化对称双线性型。**由型诱导的同构** $\nu:\mathfrak h\to\mathfrak h^*$ 及向量 $t_\lambda$ 由
> $$
> \langle\nu(x),h\rangle=(x\mid h),\qquad
> t_\lambda=\nu^{-1}(\lambda)
> $$
> 给出，其中 $x,h\in\mathfrak h$，$\lambda\in\mathfrak h^*$。在对偶空间上定义
> $$
> (\lambda\mid\mu)=(t_\lambda\mid t_\mu)
> =\langle\lambda,t_\mu\rangle .
> $$

^la-nu

原文：[[李代数入门整合讲义#^lie-nu|讲义 20.1]] · [[李代数第十四讲课程记录#^lie-nu|第十四讲]] · [[导读 · 根的几何与标准不变型#^index-la-nu|同节条目]]

## 1. 为什么每个线性函数恰有一个代表向量

由%%依据%%[[双线性型与非退化性#^la-bil|非退化性]]，若 $\nu(x)=0$，则 $x$ 与每个 $h$ 配对都为零，故 $x=0$。有限维空间与对偶空间等维，所以线性单射 $\nu$ 也是满射。对偶上的型因此仍然对称、双线性且非退化。 ^use-nu-inj

在可对称化广义 Cartan 矩阵 $A$ 的极小实现中，取 $D=\operatorname{diag}(\varepsilon_i)>0$ 使 $D^{-1}A$ 对称。由%%依据%%[[Cartan子代数上的对称双线性型#^la-form|Cartan 配对的规定]]，对简单余根 $h_i=\alpha_i^\vee$ 有 $(h_i\mid h)=\varepsilon_i\alpha_i(h)$。由%%依据%%[[整体非退化与余根空间的根基#^la-nondeg|整个 Cartan 子代数上的非退化性]]，即使 $A$ 奇异，也可在整个 $\mathfrak h$ 上取逆，从而 ^use-nu-form

$$
\nu(h_i)=\varepsilon_i\alpha_i,\qquad
t_{\alpha_i}=h_i/\varepsilon_i.
$$

## 2. 几何意义

泛函 $\lambda$ 的核就是与 $t_\lambda$ 正交的超平面（$\lambda\ne0$）。这个超平面可能包含 $t_\lambda$ 自身：只要 $(\lambda\mid\lambda)=0$ 即可。

## 3. 例题：怎样表示坐标函数

设 $\mathfrak h=\mathbb C^2$，$(x\mid y)=x_1y_2+x_2y_1$。要求 $(t\mid y)=y_1$ 对一切 $y$ 成立。比较两个坐标的系数，得 $t=(0,1)$。它的自配对为零，却与 $(1,0)$ 配成一。

## 4. 反例：只在余根空间上求逆

对 $A_1^{(1)}$ 取 $D=I$。余根矩阵的两行互为相反数，故 $h_1+h_2$ 在限制型的根基中。若只用余根作测试，$h_1$ 和 $h_1+(h_1+h_2)$ 给出相同的值，代表向量便不唯一。

> [!info]- 在哪些地方用到
> [[简单根的Gram矩阵与Cartan整数#^la-root-gram|简单根的 Gram 矩阵与 Cartan 整数]] · [[简单根的Gram矩阵与Cartan整数#^use-gram-eval|从哪个下标读出根长]] · [[根空间的正交性与相反根的括号#^use-opp-test|用零权空间测试括号]] · [[Cartan配对的不变延拓定理#^use-ext-unique|延拓的唯一性]]

> [!info]- 使用处 · 第十五讲
> - [[仿射型的Cartan同构与对偶配对#^la-aff-nu|21.10 计算对偶配对：陈述]]
> - [[仿射型的Cartan同构与对偶配对#^use-aff-nu-proof|21.10 计算对偶配对：推导]]
> - [[实根与虚根#^use-real-imag-proof-2|21.12 辨认实根：推导]]
> - [[仿射标数和是正虚根#^use-delta-root-proof-3|21.13 构造非零根向量：推导]]
