---
title: "Cartan 配对的不变延拓定理"
date: 2026-12-15
tags:
  - mathematics/lie-algebras
  - lie-algebra
  - lie-structured
cssclasses:
  - lie-notes
note_type: "定理"
source_volume: "李代数入门整合讲义"
source_chapter: "§20.5 · 定理 20.6"
focus: "在有括号关系时怎样保证逐层定义不依赖表示"
---

# Cartan 配对的不变延拓定理

> [!important] 定理 · 条目 20.06
> 设 $A$ 是可对称化不可分解广义 Cartan 矩阵，固定极小实现、正对角因子 $D=\operatorname{diag}(\varepsilon_i)$（$D^{-1}A$ 对称）和余根空间的补空间 $U$。给定的[[Cartan子代数上的对称双线性型#^la-form|Cartan 配对]]唯一延拓成 $\mathfrak g(A)$ 上的对称双线性型 $F$，满足：
>
> （i）$F([x,y],z)=F(x,[y,z])$；
>
> （ii）$\alpha,\beta\in\Delta\cup\{0\}$ 且 $\alpha+\beta\ne0$ 时，$F(\mathfrak g_\alpha,\mathfrak g_\beta)=0$；
>
> （iii）对 $\alpha\in\Delta$，相反根空间之间的配对非退化；若 $x\in\mathfrak g_\alpha$，$y\in\mathfrak g_{-\alpha}$，则
> $$
> [x,y]=F(x,y)\nu^{-1}(\alpha).
> $$
> 整个 $\mathfrak g(A)$ 上的型也非退化。

^la-extend

原文：[[李代数入门整合讲义#^lie-extend|讲义 20.6]] · [[李代数第十四讲课程记录#^lie-extend|第十四讲]] · [[导读 · 根的几何与标准不变型#^index-la-extend|同节条目]]

## 1. 证明

**证明：** [[根空间的正交性与相反根的括号#^la-opposite|正交性与相反根的括号公式]]已给出唯一性。要证明存在性，难点是事先并不知道 $[x,y]$ 一定落在直线 $\mathbb C t_\alpha$ 上。这里 $t_\lambda$ 是[[Cartan同构与对偶双线性型#^la-nu|代表向量]] $\nu^{-1}(\lambda)$。先在代数里证明这一点，再从括号读出配对值。 ^use-ext-unique

### 1.1 从零次和一次开始

按[[整数次数与主分次#^la-sdeg|主分次]]记 $\mathfrak g_j$ 为次数 $j$ 的部分，$e_i,f_i,h$ 的次数分别为 $1,-1,0$，根空间的次数是其根的[[根格、正锥与高度#^la-lattice|高度]]。令 ^use-ext-degree

$$
\mathfrak g(N)=\bigoplus_{j=-N}^N\mathfrak g_j
\qquad(N\ge0).
$$

由[[标准商保留的权空间#^la-ret|标准商的三角分解]]，$\mathfrak g(0)=\mathfrak h$，$\mathfrak g_{\pm1}$ 分别由 $e_i$ 和 $f_i$ 张成。在 $\mathfrak g(0)$ 上取给定的 Cartan 配对。每一步保留旧配对，权和非零的两项一律配成零。对权和为零的三元组，要求 $F([x,y],z)$ 循环不变；两项的括号与第三项次数相反，因而仍在当前范围内。 ^use-ext-ret

在 $\mathfrak g(1)$ 上由[[辅助李代数与四组关系#^la-aux|基本关系]] $[e_i,f_i]=h_i=\varepsilon_i t_{\alpha_i}$ 取 $F(e_i,f_j)=F(f_j,e_i)=\delta_{ij}\varepsilon_i$。这就给出相反根的括号公式；反过来，含一个 $h\in\mathfrak h$ 的零和三元组都满足 ^use-ext-start

$$
F([x,y],h)=\alpha(h)F(x,y)
=F([y,h],x)=F([h,x],y).
$$

这里 $x,y$ 的权分别为 $\alpha,-\alpha$。三项都在 $\mathfrak h$ 时括号为零。这个检验也适用于以后每一层。

### 1.2 两个低阶系数为什么相等

设 $m\ge2$，在 $\mathfrak g(m-1)$ 上已经得到对称配对、相反根的括号公式和上述循环等式。取根 $\alpha$，使 $|\operatorname{ht}\alpha|=m$。由[[标准商李代数#^la-std|标准商正负部的生成方式]]，同号生成元的括号字张成相应的根空间。按最外层括号拆开这些字，只需考察 ^use-ext-words

$$
x=[u,v]\in\mathfrak g_\alpha,\qquad
y=[p,q]\in\mathfrak g_{-\alpha}.
$$

设 $u,v$ 的权为 $\beta,\gamma$，$\beta+\gamma=\alpha$。两者的高度与 $\operatorname{ht}\alpha$ 同号，$p,q$ 的次数与之异号，四个次数的绝对值都小于 $m$。由[[括号使权相加#^la-sum|权相加]]和[[Jacobi恒等式的导子形式#^la-jac|Jacobi 恒等式]]， ^use-ext-jac

$$
\begin{aligned}
\bigl[ [u,v],y\bigr]&=[u,[v,y]]+[v,[y,u]]\\
&=a\,t_\beta+b\,t_\gamma,\\
a&=F(u,[v,y]),\\
b&=F(v,[y,u]).
\end{aligned}
$$

这里 $[v,y]$ 的权为 $-\beta$，$[y,u]$ 的权为 $-\gamma$，所以只用到旧配对。为比较 $a,b$，把 $y=[p,q]$ 代入。混合括号如 $[v,p]$ 的次数是两个绝对值小于 $m$ 的异号整数之和，也在旧范围内。用 Jacobi 展开，再对旧层中权和为零的三元组循环换位，得到

$$
\begin{aligned}
a&=F(u,\bigl[ [v,p],q\bigr])+F(u,[p,[v,q]])\\
 &=F([q,u],[v,p])+F([u,p],[v,q]),\\
b&=-F(v,[u,[p,q]])\\
 &=-F([q,v],[u,p])-F([v,p],[u,q])\\
 &=a .
\end{aligned}
$$

最后一步只用配对的对称性和括号的反对称性。于是 $[x,y]=a(t_\beta+t_\gamma)=a\,t_\alpha$。这里用了 $\nu^{-1}$ 的线性性，不需要假设 $\beta,\gamma$ 线性无关。 ^ext-equal

### 1.3 从括号读出配对，再检验不变性

由双线性，对所有相反根向量都有 $[x,y]\in\mathbb C t_\alpha$。因 $t_\alpha\ne0$，定义 $F(x,y)$ 为 $[x,y]$ 在这条直线上的系数。括号是代数中已经确定的向量，故系数与括号字的写法无关，且对两变量分别线性。交换 $x,y$ 时，括号与 $t_{-\alpha}=-t_\alpha$ 同时换号，所以 $F$ 对称。

含零权的情形已在第 1.1 步验证。对权和为零且三权均非零的新三元组，必有两个次数同号，另一个次数的绝对值为 $m$。把同号的两项记作 $u,v$，另一项记作 $y$。第 1.2 步对两种符号都成立。它对括号字给出的等式按三线性延至任意这样的三元组，即

$$
F([u,v],y)=F(u,[v,y])=F(v,[y,u]).
$$

因此循环等式成立，归纳完成。每个元素只有有限个齐次分量，各层定义相容，故得到全代数上的配对。若三权之和非零，不变性等式两侧按规定都为零；若为零，循环等式与对称性给出（i）。

### 1.4 用根基理想排除退化

由[[李代数上的不变对称双线性型#^la-inv|不变型的根基是理想]]，$I=\operatorname{rad}F$ 为理想。由[[整体非退化与余根空间的根基#^la-nondeg|Cartan 配对非退化]]，$I\cap\mathfrak h=0$。按[[标准商保留的权空间#^la-ret|标准商的交零理想性质]]，$I=0$。 ^use-ext-rad

若 $x\in\mathfrak g_\alpha$ 与 $\mathfrak g_{-\alpha}$ 正交，则由（ii）它还与所有其他权空间正交，故 $x=0$。另一侧同理。各根空间包含在[[标准商的整数分次定理#^la-sgrade|有限维的主分次分量]]中，所以两者互为对偶。 $\square$ ^use-ext-finite

## 2. 结构意义

主分次决定先构造哪一层，根分解则决定同一层的向量可以与谁配对。即使两个根的高度相等，它们也未必是同一个根。

## 3. 例题：第一次归纳怎样算

对 $A_2$ 取 $D=I$，令 $x=[e_1,e_2]$，$y=[f_2,f_1]$。展开得 $[e_2,y]=[h_2,f_1]=f_1$，$[y,e_1]=[f_2,-h_1]=f_2$。所以 $[x,y]=h_1+h_2$，两个系数都是一，$F(x,y)=1$。 ^ext-second

## 4. 反例：不能把截断当作子代数

上例中 $[e_1,e_2]$ 非零且次数为二，所以 $\mathfrak g(1)$ 不封闭。若在第一步就把 $F([e_1,e_2],y)$ 当成已有的配对值，便预先使用了正在构造的第二层。

> [!info]- 在哪些地方用到
> [[标准不变双线性型#^use-standard-test|标准不变双线性型]] · [[A型的标准不变型是迹型#^use-trace-two|A 型的标准不变型是迹型]]

> [!info]- 使用处 · 第十五讲
> - [[仿射型的规范化标准不变型#^use-aff-form-proof-2|21.6 确定规范化：推导]]
> - [[中心方向与标度方向的配对#^use-central-plane-proof-4|21.7 计算限制型的根基：推导]]
