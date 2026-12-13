---
title: "Gram–Schmidt正交化"
date: 2026-12-12
tags:
  - functional-analysis
  - fa-structured
  - fa-topic-06
note_type: theorem
source_section: "§1.6"
reference: "原书 §1.6.3 的 Gram–Schmidt 构造"
book_page: 64
exercise_range: ""
focus: "每一步怎样保留原来的线性包"
---

# 06.19　Gram–Schmidt正交化

> [!important] 原书 §1.6.3 的正交化构造 · 第 64 页（归纳证明和例题为补充）
> 设 $(x_j)$ 是内积空间中有限或可数的线性无关向量组。则可以依次构造正交规范向量 $e_j$，使对每个有限的前缀都有
>
> $$
> \operatorname{span}\{e_1,\ldots,e_n\}=\operatorname{span}\{x_1,\ldots,x_n\}.
> $$
>
> 因此正交化在每一步都保留原有的逼近空间。

^fa-06-19

## 1. 每一步怎样保留原来的线性包

**证明：** 设前 $n-1$ 步已得到正交规范向量，且两组向量的前 $n-1$ 项张成相同的空间。令 $v_n=x_n-\sum_{j<n}(x_n,e_j)e_j$，首项用空和。对 $i<n$，有 $(v_n,e_i)=(x_n,e_i)-(x_n,e_i)=0$。若 $v_n=0$，则 $x_n$ 属于前 $n-1$ 个向量的[[线性包与直和#^fa-04-02|线性包]]，与线性无关矛盾。故可令 $e_n=v_n/\|v_n\|$。 ^proof

减去的 $\sum_{j<n}(x_n,e_j)e_j$ 属于这个公共空间，所以 $v_n$ 落在前 $n$ 个 $x_j$ 的线性包内。反过来 $x_n$ 又是 $\|v_n\|e_n$ 加上这一项，故双方的包含都成立，归纳完成。 $\square$

## 2. 几何意义

每一步从当前向量中减去它在已有子空间上的正交投影，再把剩余的非零向量归一化。

## 3. 例题与解答

在 $L^2[0,1]$ 正交化 $1,t$。首项为一，次项先减 $1/2$，余项平方范数 $1/12$，故第二基向量为 $\sqrt{12}(t-1/2)$。

> [!warning] 反例与条件辨析
> 若第三项取 $2t+1$，余项为零，必须跳过而不能归一化。

> [!abstract] 哪些笔记用到了本条
> [[可分Hilbert空间的分类#^proof|可分Hilbert空间的分类]]

---

[[Hilbert空间与正交方法导读#^fa-idx-06-19|06 · Hilbert空间与正交方法 · 返回本条]]
