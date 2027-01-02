---
title: "圆盘的 Poisson 公式"
date: 2026-12-12
tags: [partial-differential-equations, pde-structured, pde-unit-04]
note_type: "定理"
source_chapter: "04　格林函数"
focus: "角度元和弧长元怎样转换"
---

# 04.12　圆盘的 Poisson 公式

> [!important] 定理 04.12
> 半径 $R$ 的圆盘上，连续边值 $g(\phi)$ 的调和延拓在 $(r,\theta)$ 处等于
>
> $$
> \frac1{2\pi}\int_0^{2\pi}\frac{R^2-r^2}{R^2+r^2-2Rr\cos(\theta-\phi)}g(\phi)\,d\phi.
> $$

^pde-disk

## 1. 角度元和弧长元怎样转换

**证明：** 令 $q=r/R<1$，对几何级数取实部得

$$
1+2\sum_{k\ge1}q^k\cos(k\alpha)=\frac{1-q^2}{1-2q\cos\alpha+q^2}.
$$

左边各项为复单项式实部，由[[全纯函数的实部与虚部调和#^pde-cr|全纯函数的实部调和]]可知每一项都调和。在 $q\le q_0<1$ 时二阶导数由常数倍 $k^2q_0^{k-2}$ 控制，可逐项求导和积分。非零频率积分为零，故平均权重为一。若以弧长 $ds=R\,d\phi$ 积分，密度须再除 $R$。 ^use-disk-step3

核为正，远离目标角的部分随 $q\to1$ 一致趋零，近处用连续性控制边值差，故恢复边值；由[[Dirichlet问题的唯一性#^pde-uniq|唯一性定理]]排除其他解。 $\square$ ^use-disk-step4

## 2. 几何意义

记 $q=r/R$。从圆周移到半径为 $r$ 的内圆时，角频率为 $k$ 的分量的振幅变为原来的 $q^k$ 倍。频率越高，衰减越快。

## 3. 例题与解答

> [!example] 自拟例题
> 边值为 $\cos(3\phi)$ 时求解。

**解：** 用余弦差角公式及正交性，只有 $k=3$ 项留下，得 $q^3\cos(3\theta)$。

## 4. 反例与条件辨析

直接把边界的 $\cos(3\theta)$ 沿半径原样搬入，趋近圆心的值依方向而变，连连续性也不满足。

**对应题目**　[[数学物理方程/期末重点习题#02　圆盘上的多项式 Poisson 问题|期末重点习题 · 第 02 题]] · [[数学物理方程/讲义/期末速成讲义#02　圆盘内有源项，先消哪一项|速成讲义 · 第 02 题]]

---

[[格林函数#镜像、反演与 Poisson 公式|04 · 镜像、反演与 Poisson 公式]] · [[格林函数#^entries-disk|单元连读 · 4.2.3 二维圆盘的格林函数与 Poisson 公式]]
