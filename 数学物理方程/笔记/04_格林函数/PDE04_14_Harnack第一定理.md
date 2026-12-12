---
title: "Harnack 第一定理"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定理"
source_chapter: "04　格林函数"
focus: "极限为什么仍然调和"
---

# 04.14　Harnack 第一定理

> [!important] 定理 04.14
> 有界域上调和并连续到闭域的函数列，若边界值一致收敛，则在闭域一致收敛，极限在内部调和。

^pde-hfirst

## 1. 极限为什么仍然调和

### 1.1　由边界上的一致收敛控制整个闭域

**证明：** 由[[PDE03_11_Dirichlet最大模稳定性#^pde-stab|Dirichlet 最大模稳定性]]，对任意 $m,n$ 有 $\|u_m-u_n\|_{\overline\Omega}\le\|u_m-u_n\|_{\partial\Omega}$。右侧满足一致 Cauchy 准则，故逐点极限存在；固定 $m$ 令 $n\to\infty$ 便得一致收敛，极限连续。 ^use-hfirst-step1

先看三维。任取内部小闭球，各项都满足[[PDE04_11_三维球的Poisson公式#^pde-bp|三维球的 Poisson 公式]]。边界函数之差的最大模控制积分之差，因此可在球面上取极限。极限仍是自己边值的 Poisson 积分，由核在球内的调和性即得结论。这一步没有对原函数列逐项求导。 ^use-hfirst-step2

### 1.2　一般维数改用局部平均

在任一内部小闭球上，用[[PDE03_07_球体平均值公式#^pde-ball|球体平均值公式]]并取极限，极限函数仍具有球平均性质。 ^use-hfirst-step3

取积分为一的[[PDE17_15_光滑磨光核#^pde-moll|光滑径向核]]支于小球内，对球平均等式按半径加权积分（先对球体积分等式求半径导数得到球面平均等式），由[[PDE17_16_卷积#^pde-conv|卷积]]的定义得 $u=u*\rho$ 于更小邻域。导数可转到光滑核上，故 $u$ 光滑。二阶 Taylor 展开取球平均，奇项和交叉项消失。由对称性，每个 $z_i^2$ 在 $B_r(0)$ 的平均等于 $|z|^2$ 平均的 $1/n$，即 $\int_0^r s^{n+1}ds/(n\int_0^r s^{n-1}ds)=r^2/(n+2)$。所以余下 $r^2\Delta u/(2(n+2))+o(r^2)=0$，除以 $r^2$ 得调和。 $\square$ ^use-hfirst-step4

## 2. 几何意义

边缘的最大误差控制整个图面；内部光滑性由平均重新产生。

## 3. 例题与解答

> [!example] 自拟例题
> 若调和函数列只在每个紧集上一致收敛呢？

**解：** 任一点都有一个完全包含在域内的小闭球，在该球上重复第二段即可。

## 4. 反例与条件辨析

一般光滑函数一致收敛不保证可导，$\sqrt{x^2+1/k}$ 一致趋于 $|x|$，不可直接交换二阶导数。

> [!abstract] 在哪里用到 · 1
> [[PDE04_15_Harnack第二定理#^use-hsecond-step3|Harnack 第二定理 · 证明]]

---

[[00_PDE定义与定理#04　格林函数|分篇目录 · 04]] · [[04_格林函数#^entries-hfirst|单元连读 · 4.3.1 Harnack 第一定理与第二定理]]
